import { spawn } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const harnessRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(harnessRoot, '..');
const prototypeRoot = path.join(repoRoot, 'prototype');
const prototypePublicRoot = path.join(prototypeRoot, 'public');
const audioRoot = path.join(repoRoot, 'docs', '绘本样例', '植物', '树木与灌木', '山楂树', 'story_content');
const outputAssetDir = path.join(prototypePublicRoot, 'assets', 'generated', 'story-audio-mix');
const outputAssetSrcRoot = '/assets/generated/story-audio-mix';
const runId = 'live-story-narration-mix-v1';
const smokeRoot = path.join(harnessRoot, 'output', '山楂树', 'story-audio-mix-runs', runId);
const sceneIds = Array.from({ length: 9 }, (_, index) => `story_${String(index + 1).padStart(2, '0')}`);
const narrationSpeed = 1.5;
const narrationVolume = Number(process.env.NARRATION_VOLUME ?? '0.72');
const videoVolume = Number(process.env.VIDEO_VOLUME ?? '1.0');
const limiter = Number(process.env.MIX_LIMITER ?? '0.95');
const filterGraph = `[0:a]volume=${videoVolume}[a0];[1:a]atempo=${narrationSpeed},volume=${narrationVolume}[a1];[a0][a1]amix=inputs=2:duration=first:dropout_transition=0:normalize=0,alimiter=limit=${limiter}[aout]`;

await mkdir(outputAssetDir, { recursive: true });
await mkdir(smokeRoot, { recursive: true });

const previewModuleUrl = pathToFileURL(path.join(prototypeRoot, 'src', 'wanSmokePreviewData.js')).href;
const { wanSmokePreviewData } = await import(`${previewModuleUrl}?t=${Date.now()}`);
const baseResults = (wanSmokePreviewData.results ?? [])
  .filter((item) => item?.sourceResultFile && item.providerId !== 'local-ffmpeg-audio-mix' && item.modelName !== 'ffmpeg-audio-mix');
const selected = selectLatestStoryVideos(baseResults);
const mixedResults = [];
const manifestScenes = [];

for (const uiSceneId of sceneIds) {
  const source = selected.get(uiSceneId);
  if (!source) throw new Error(`No source video found for ${uiSceneId}`);

  const sceneNumber = Number(uiSceneId.slice(-2));
  const audioFile = path.join(audioRoot, `audio_${sceneNumber}.mp3`);
  const videoFile = path.join(prototypePublicRoot, stripLeadingSlash(source.videoSrc));
  const outputFileName = `hawthorn-${uiSceneId}-narration-mix-v1.mp4`;
  const outputFile = path.join(outputAssetDir, outputFileName);
  const outputSrc = `${outputAssetSrcRoot}/${outputFileName}`;

  console.log(`MIX_START ${uiSceneId} source="${source.versionLabel}"`);
  await run('ffmpeg', [
    '-hide_banner', '-loglevel', 'error', '-y',
    '-i', videoFile,
    '-i', audioFile,
    '-filter_complex', filterGraph,
    '-map', '0:v:0',
    '-map', '[aout]',
    '-map_metadata', '-1',
    '-c:v', 'copy',
    '-c:a', 'aac',
    '-b:a', '192k',
    '-movflags', '+faststart',
    outputFile,
  ]);

  const [videoProbe, sourceVideoProbe, audioProbe, outputMeta] = await Promise.all([
    probeMedia(outputFile),
    probeMedia(videoFile),
    probeMedia(audioFile),
    fileHashMeta(outputFile),
  ]);
  const sourceDuration = readDuration(sourceVideoProbe);
  const originalAudioDuration = readDuration(audioProbe);
  const acceleratedAudioDuration = originalAudioDuration / narrationSpeed;
  const outputDuration = readDuration(videoProbe);
  const videoStream = videoProbe.streams.find((stream) => stream.codec_type === 'video') ?? {};
  const audioStream = videoProbe.streams.find((stream) => stream.codec_type === 'audio') ?? {};

  const smokeDir = path.join(smokeRoot, uiSceneId);
  await mkdir(smokeDir, { recursive: true });
  const smokeResultFile = path.join(smokeDir, 'smoke-result.json');
  const result = {
    schemaVersion: 'story-narration-mix-result/v1',
    status: 'SUCCEEDED',
    subjectName: '山楂树',
    runId,
    textRunId: source.textRunId ?? 'live-full-hawthorn-motion-v1',
    sceneId: source.sceneId,
    uiSceneId: source.uiSceneId,
    trackType: 'story',
    frameMode: source.frameMode ?? 'first_frame+last_frame',
    versionLabel: `${source.versionLabel} + 1.5x 旁白混音 v1`,
    providerId: 'local-ffmpeg-audio-mix',
    modelName: 'ffmpeg-audio-mix',
    resolution: `${videoStream.width ?? 'unknown'}x${videoStream.height ?? 'unknown'}`,
    durationSeconds: Math.round(sourceDuration),
    taskId: null,
    requestId: null,
    sourceStoryKeyframeBriefId: source.sourceStoryKeyframeBriefId ?? null,
    sourceImageSmokeResultFile: source.sourceImageSmokeResultFile ?? null,
    lastFrame: {
      prototypeImageSrc: source.posterImageSrc ?? null,
    },
    output: {
      prototypeVideoSrc: outputSrc,
      localVideoFile: path.relative(repoRoot, outputFile),
      sizeBytes: outputMeta.sizeBytes,
      sha256: outputMeta.sha256,
    },
    audioMix: {
      sourceVideoSrc: source.videoSrc,
      sourceVersionLabel: source.versionLabel,
      narrationAudioFile: path.relative(repoRoot, audioFile),
      narrationSpeed,
      narrationVolume,
      videoVolume,
      limiter,
      strategy: 'copy_video_mix_original_audio_with_1_5x_narration',
      filterGraph,
      originalAudioDurationSeconds: round(originalAudioDuration),
      acceleratedAudioDurationSeconds: round(acceleratedAudioDuration),
      sourceVideoDurationSeconds: round(sourceDuration),
      outputDurationSeconds: round(outputDuration),
      outputAudioCodec: audioStream.codec_name ?? null,
    },
    artifacts: {
      smokeDir: path.relative(repoRoot, smokeDir),
    },
  };
  await writeFile(smokeResultFile, `${JSON.stringify(result, null, 2)}\n`, 'utf8');
  mixedResults.push(smokeResultFile);
  manifestScenes.push({
    uiSceneId,
    sceneId: source.sceneId,
    sourceVersionLabel: source.versionLabel,
    mixedVersionLabel: result.versionLabel,
    sourceVideoSrc: source.videoSrc,
    mixedVideoSrc: outputSrc,
    narrationAudio: `audio_${sceneNumber}.mp3`,
    originalAudioDurationSeconds: round(originalAudioDuration),
    acceleratedAudioDurationSeconds: round(acceleratedAudioDuration),
    sourceVideoDurationSeconds: round(sourceDuration),
    outputDurationSeconds: round(outputDuration),
    width: videoStream.width ?? null,
    height: videoStream.height ?? null,
    outputSizeBytes: outputMeta.sizeBytes,
    outputSha256: outputMeta.sha256,
    smokeResultFile: path.relative(repoRoot, smokeResultFile),
  });
  console.log(`MIX_DONE ${uiSceneId} duration=${round(outputDuration)}s audio1.5x=${round(acceleratedAudioDuration)}s video=${round(sourceDuration)}s out=${outputSrc}`);
}

const concatResult = await tryConcatCopy(manifestScenes);
const manifest = {
  schemaVersion: 'story-narration-mix-manifest/v1',
  subjectName: '山楂树',
  runId,
  generatedAt: new Date().toISOString(),
  narrationSpeed,
  narrationVolume,
  videoVolume,
  limiter,
  strategy: 'Per-scene H.264 video stream copy; mix original video audio with lowered 1.5x narration; AAC output audio.',
  scenes: manifestScenes,
  concat: concatResult,
};
await writeFile(path.join(smokeRoot, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
await writeStoryNarrationMixExportData(manifest);

const resultArgs = [];
for (const item of baseResults) {
  resultArgs.push('--result', path.join(repoRoot, item.sourceResultFile));
}
for (const file of mixedResults) {
  resultArgs.push('--result', file);
}
await run(process.execPath, [path.join(harnessRoot, 'src', 'build-wan-smoke-preview-data.mjs'), ...resultArgs], { cwd: harnessRoot });

console.log(`MIX_PREVIEW_UPDATED resultCount=${baseResults.length + mixedResults.length}`);
console.log(`MIX_MANIFEST ${path.relative(repoRoot, path.join(smokeRoot, 'manifest.json'))}`);
if (concatResult?.status === 'SUCCEEDED') console.log(`MIX_CONCAT ${concatResult.prototypeVideoSrc}`);
else console.log(`MIX_CONCAT_SKIPPED ${concatResult?.reason ?? 'unknown'}`);

async function writeStoryNarrationMixExportData(manifest) {
  const concat = manifest.concat ?? {};
  const hasResult = concat.status === 'SUCCEEDED' && Boolean(concat.prototypeVideoSrc);
  const data = {
    schemaVersion: 'story-narration-mix-export/v1',
    hasResult,
    projectId: 'hawthorn',
    subjectName: manifest.subjectName,
    trackId: 'story',
    trackLabel: '故事视频',
    runId: manifest.runId,
    generatedAt: manifest.generatedAt,
    videoSrc: hasResult ? concat.prototypeVideoSrc : null,
    localVideoFile: hasResult ? concat.localVideoFile : null,
    durationSeconds: hasResult ? concat.durationSeconds : null,
    width: hasResult ? concat.width : null,
    height: hasResult ? concat.height : null,
    videoCodec: hasResult ? concat.videoCodec : null,
    audioCodec: hasResult ? concat.audioCodec : null,
    sizeBytes: hasResult ? concat.sizeBytes : null,
    sha256: hasResult ? concat.sha256 : null,
    note: concat.note ?? null,
    narrationSpeed: manifest.narrationSpeed,
    narrationVolume: manifest.narrationVolume,
    videoVolume: manifest.videoVolume,
    limiter: manifest.limiter,
    sceneCount: manifest.scenes.length,
    scenes: manifest.scenes.map((scene) => ({
      uiSceneId: scene.uiSceneId,
      sceneId: scene.sceneId,
      sourceVersionLabel: scene.sourceVersionLabel,
      mixedVersionLabel: scene.mixedVersionLabel,
      mixedVideoSrc: scene.mixedVideoSrc,
      outputDurationSeconds: scene.outputDurationSeconds,
      acceleratedAudioDurationSeconds: scene.acceleratedAudioDurationSeconds,
      width: scene.width,
      height: scene.height,
    })),
  };
  const outputFile = path.join(prototypeRoot, 'src', 'storyNarrationMixExportData.js');
  const file = `// Generated from story narration mix output. Do not edit by hand; run \`npm run build:story-narration-mix\` in mvp-harness.\n\nexport const storyNarrationMixExportData = ${JSON.stringify(data, null, 2)};\n`;
  await writeFile(outputFile, file, 'utf8');
  console.log(`MIX_EXPORT_DATA ${path.relative(repoRoot, outputFile)} hasResult=${data.hasResult}`);
}

function selectLatestStoryVideos(items) {
  const selectedItems = new Map();
  for (const item of items) {
    if (item.trackType !== 'story' || !item.uiSceneId || !item.videoSrc || item.status !== 'SUCCEEDED') continue;
    selectedItems.set(item.uiSceneId, item);
  }
  return selectedItems;
}

async function tryConcatCopy(scenes) {
  const listFile = path.join(smokeRoot, 'concat-list.txt');
  const fullOutputName = 'hawthorn-story-narration-mix-v1-full.mp4';
  const fullOutputFile = path.join(outputAssetDir, fullOutputName);
  const fullOutputSrc = `${outputAssetSrcRoot}/${fullOutputName}`;
  const listText = scenes
    .map((scene) => `file '${path.join(prototypePublicRoot, stripLeadingSlash(scene.mixedVideoSrc)).replaceAll("'", "'\\''")}'`)
    .join('\n');
  await writeFile(listFile, `${listText}\n`, 'utf8');

  try {
    await run('ffmpeg', [
      '-hide_banner', '-loglevel', 'error', '-y',
      '-f', 'concat',
      '-safe', '0',
      '-i', listFile,
      '-map_metadata', '-1',
      '-c', 'copy',
      '-movflags', '+faststart',
      fullOutputFile,
    ]);
    const [probe, meta] = await Promise.all([probeMedia(fullOutputFile), fileHashMeta(fullOutputFile)]);
    const videoStream = probe.streams.find((stream) => stream.codec_type === 'video') ?? {};
    const audioStream = probe.streams.find((stream) => stream.codec_type === 'audio') ?? {};
    return {
      status: 'SUCCEEDED',
      prototypeVideoSrc: fullOutputSrc,
      localVideoFile: path.relative(repoRoot, fullOutputFile),
      durationSeconds: round(readDuration(probe)),
      width: videoStream.width ?? null,
      height: videoStream.height ?? null,
      videoCodec: videoStream.codec_name ?? null,
      audioCodec: audioStream.codec_name ?? null,
      sizeBytes: meta.sizeBytes,
      sha256: meta.sha256,
      note: 'Concatenated with stream copy. Source scene heights differ slightly, so visual playback should be checked in browser.',
    };
  } catch (error) {
    return {
      status: 'FAILED',
      reason: String(error?.message ?? error),
      note: 'Per-scene mixed videos were still generated successfully.',
    };
  }
}

async function probeMedia(filePath) {
  const output = await run('ffprobe', [
    '-v', 'error',
    '-show_entries', 'stream=index,codec_type,codec_name,width,height,duration:format=duration',
    '-of', 'json',
    filePath,
  ], { quiet: true });
  return JSON.parse(output);
}

function readDuration(probe) {
  const value = probe?.format?.duration
    ?? probe?.streams?.find((stream) => stream.duration)?.duration
    ?? '0';
  return Number(value);
}

async function fileHashMeta(filePath) {
  const buffer = await readFile(filePath);
  return {
    sizeBytes: buffer.length,
    sha256: createHash('sha256').update(buffer).digest('hex'),
  };
}

function stripLeadingSlash(value) {
  return String(value).replace(/^\/+/, '');
}

function round(value) {
  return Math.round(Number(value) * 1000) / 1000;
}

function run(command, args, options = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd: options.cwd ?? repoRoot,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (chunk) => {
      stdout += chunk.toString();
      if (!options.quiet) process.stdout.write(chunk);
    });
    child.stderr.on('data', (chunk) => {
      stderr += chunk.toString();
      if (!options.quiet) process.stderr.write(chunk);
    });
    child.on('error', reject);
    child.on('close', (code) => {
      if (code === 0) resolve(stdout);
      else reject(new Error(`${command} exited with ${code}\n${stderr}`));
    });
  });
}
