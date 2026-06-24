import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { buildWanBailianPayload, defaultWanBailianProfile } from './wanBailianProviderAdapter.mjs';
import { readWanCredentials, submitWanTask, pollWanTask, downloadWanVideo, redactWanRequestPreview, redactWanResponse } from './wanBailianClient.mjs';
import { stableId } from './ids.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');
const harnessRoot = path.resolve(__dirname, '..');
const prototypeRoot = path.join(repoRoot, 'prototype');
const args = process.argv.slice(2);

const subjectName = getArg('--subject') ?? '山楂树';
const textRunId = getArg('--text-run-id') ?? 'live-full-hawthorn-motion-v1';
const keyframeRunId = getArg('--keyframe-run-id') ?? 'live-story-keyframe-hawthorn-v2';
const sceneId = getArg('--scene-id') ?? 'scene_fb666028ee25';
const outRoot = getArg('--out-root') ? path.resolve(getArg('--out-root')) : path.join(harnessRoot, 'output');
const keyFile = getArg('--key-file') ? path.resolve(getArg('--key-file')) : path.join(repoRoot, 'key文件', 'wan-key');
const resolution = getArg('--resolution') ?? defaultWanBailianProfile.resolution;
const pollIntervalMs = Number(getArg('--poll-interval-ms') ?? 15000);
const maxPolls = Number(getArg('--max-polls') ?? 40);
const smokeDirName = getArg('--smoke-dir-name') ?? 'wan-keyframe-smoke';
const candidateId = getArg('--candidate-id') ?? 'gemini-keyframe';
const outputStem = getArg('--output-stem') ?? `${sceneId}-keyframe-${candidateId}`;
const motionOutcome = getArg('--motion-outcome');
const motionOutcomePrompt = [buildMotionOutcomePrompt(motionOutcome), getArg('--video-prompt-append')].filter(Boolean).join('\n');
const soundDesignText = getArg('--sound-design-text') ?? buildSoundDesignText(getArg('--sound-design'));
const versionLabel = getArg('--version-label') ?? (soundDesignText ? 'Wan 首尾帧 v2' : 'Wan 首尾帧');
const imageSmokeResultFile = getArg('--image-smoke-result')
  ? path.resolve(getArg('--image-smoke-result'))
  : path.join(outRoot, subjectName, 'story-keyframe-runs', keyframeRunId, 'gemini-image-smoke', sceneId, 'smoke-result.json');
const firstFrameFileArg = getArg('--first-frame-file');
const firstFramePrototypeSrc = getArg('--first-frame-prototype-src');
const firstFrameAssetIdOverride = getArg('--first-frame-asset-id');
const firstFrameLabelOverride = getArg('--first-frame-label');
const lastFrameFileArg = getArg('--last-frame-file');
const live = args.includes('--live');
const noDownload = args.includes('--no-download');
const now = new Date().toISOString();

const source = await loadSource({ subjectName, textRunId, sceneId, outRoot });
const keyframe = await loadStoryKeyframeBrief({ subjectName, keyframeRunId, sceneId, outRoot });
const imageSmokeResult = await loadImageSmokeResult(imageSmokeResultFile);
validateImageSmokeResult({ imageSmokeResult, keyframe, sceneId });

const firstFrameSource = resolveFirstFrameSource({
  source,
  firstFrameFileArg,
  firstFramePrototypeSrc,
  firstFrameAssetIdOverride,
  firstFrameLabelOverride,
});
const firstFrame = await buildFrameDataUrl({
  filePath: firstFrameSource.filePath,
  fileName: firstFrameSource.fileName,
  dimensions: firstFrameSource.dimensions,
});
const lastFrameFile = resolveLastFrameFile({ imageSmokeResult, lastFrameFileArg });
const lastFrame = await buildFrameDataUrl({
  filePath: lastFrameFile,
  fileName: path.basename(lastFrameFile),
  dimensions: imageSmokeResult.output?.dimensions ?? null,
});
const videoRequest = buildKeyframeVideoRequest({ baseRequest: source.request, brief: keyframe.brief, imageSmokeResult, motionOutcomePrompt, soundDesignText });
const preview = buildWanBailianPayload(videoRequest, {
  now,
  imageUrl: firstFrame.dataUrl,
  lastFrameUrl: lastFrame.dataUrl,
  promptPrefix: '基于输入首帧和尾帧生成首尾帧图生视频，严格从首帧自然过渡到尾帧，保持儿童绘本插画风格、角色身份、固定环境结构和画面比例稳定。',
  providerProfile: {
    ...defaultWanBailianProfile,
    resolution,
  },
});

const smokeDir = path.join(keyframe.runDir, smokeDirName, sceneId);
const prototypeVideoDir = path.join(prototypeRoot, 'public', 'assets', 'generated', 'wan-smoke');
const localVideoFile = path.join(smokeDir, 'clip.mp4');
const prototypeVideoFile = path.join(prototypeVideoDir, `${outputStem}.mp4`);
const prototypeVideoSrc = `/assets/generated/wan-smoke/${outputStem}.mp4`;

await mkdir(smokeDir, { recursive: true });
await writeFile(path.join(smokeDir, 'request.preview.redacted.json'), JSON.stringify(redactWanRequestPreview({
  ...preview,
  frameMode: 'first_frame+last_frame',
  firstFrame: framePreview({
    frame: firstFrame,
    assetId: firstFrameSource.assetId,
    prototypeImageSrc: firstFrameSource.prototypeImageSrc,
    sourceLabel: firstFrameSource.sourceLabel,
  }),
  lastFrame: framePreview({
    frame: lastFrame,
    assetId: imageSmokeResult.outputStem ?? candidateId,
    sourceImageSmokeResultFile: path.relative(repoRoot, imageSmokeResultFile),
    prototypeImageSrc: imageSmokeResult.output?.prototypeImageSrc ?? null,
  }),
  motionOutcome: motionOutcome ?? null,
  motionOutcomePrompt: motionOutcomePrompt || null,
  soundDesign: soundDesignText ? { included: true, text: soundDesignText } : { included: false, text: null },
}), null, 2) + '\n', 'utf8');

if (!live) {
  const dryResult = buildResult({
    status: 'DRY_RUN_READY',
    source,
    keyframe,
    imageSmokeResult,
    imageSmokeResultFile,
    videoRequest,
    versionLabel,
    motionOutcome,
    motionOutcomePrompt,
    soundDesignText,
    preview,
    firstFrame,
    firstFrameSource,
    lastFrame,
    smokeDir,
    prototypeVideoSrc: null,
    localVideoFile: null,
    taskId: null,
    createResponse: null,
    pollResult: null,
    download: null,
    startedAt: now,
    completedAt: new Date().toISOString(),
  });
  await writeSmokeResult({ smokeDir, result: dryResult });
  console.log(formatSummary(dryResult));
  process.exit(0);
}

const credentials = await readWanCredentials({ keyFile, endpoint: getArg('--endpoint') });
const startedAt = new Date().toISOString();
let taskId = null;
let createResponse = null;
let pollResult = null;
let download = null;
let finalStatus = 'UNKNOWN';

try {
  createResponse = await submitWanTask({ credentials, payload: preview.payload });
  taskId = createResponse?.output?.task_id ?? null;
  await writeFile(path.join(smokeDir, 'create-response.redacted.json'), JSON.stringify(redactWanResponse(createResponse), null, 2) + '\n', 'utf8');
  if (!taskId) throw new Error('Wan keyframe task create response did not include output.task_id');

  console.log(`WAN_KEYFRAME_SMOKE_CREATED task=${taskId.slice(0, 8)}... scene=${sceneId}`);
  pollResult = await pollWanTask({
    credentials,
    taskId,
    pollIntervalMs,
    maxPolls,
    onPoll: (item) => console.log(`WAN_KEYFRAME_SMOKE_POLL attempt=${item.attempt} status=${item.status}`),
  });
  await writeFile(path.join(smokeDir, 'poll-history.redacted.json'), JSON.stringify(redactWanResponse(pollResult), null, 2) + '\n', 'utf8');
  finalStatus = pollResult.status;

  const videoUrl = pollResult.response?.output?.video_url;
  if (finalStatus === 'SUCCEEDED' && videoUrl && !noDownload) {
    download = await downloadWanVideo({ videoUrl, outputFile: localVideoFile });
    await mkdir(prototypeVideoDir, { recursive: true });
    await copyFile(localVideoFile, prototypeVideoFile);
  }
} catch (error) {
  finalStatus = 'FAILED_CLIENT';
  await writeFile(path.join(smokeDir, 'error.redacted.json'), JSON.stringify(redactWanResponse({
    message: error.message,
    status: error.status ?? null,
    response: error.response ?? null,
    history: error.history ?? null,
  }), null, 2) + '\n', 'utf8');
}

const result = buildResult({
  status: finalStatus,
  source,
  keyframe,
  imageSmokeResult,
  imageSmokeResultFile,
  videoRequest,
  versionLabel,
  motionOutcome,
  motionOutcomePrompt,
  soundDesignText,
  preview,
  firstFrame,
  firstFrameSource,
  lastFrame,
  smokeDir,
  prototypeVideoSrc: download ? prototypeVideoSrc : null,
  localVideoFile: download ? localVideoFile : null,
  taskId,
  createResponse,
  pollResult,
  download,
  startedAt,
  completedAt: new Date().toISOString(),
});
await writeSmokeResult({ smokeDir, result });
console.log(formatSummary(result));
if (finalStatus !== 'SUCCEEDED') process.exit(1);

function getArg(name) {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : null;
}


function buildMotionOutcomePrompt(value) {
  if (!value) return '';
  if (value === 'picked-one-hawthorn') {
    return [
      'v2 动作结果要求：视频不能停留在“小狐狸只是碰到山楂”。',
      '0-2秒：保持首帧构图，小狐狸看准最低垂的一颗山楂，屈膝准备起跳；小熊在旁边期待前倾。',
      '2-4秒：小狐狸轻快跳起，爪子闭合摘下最低垂的一颗红色山楂；树枝只发生轻微自然晃动，不下移，不变形。',
      '4-5秒：小狐狸落地或半落地，爪子里清楚握着一颗山楂，小熊露出惊喜表情；画面自然过渡到输入尾帧。',
      '固定环境约束：不要改变山楂树干位置、树冠轮廓、草地坡度和角色比例；只允许被摘下的那一颗山楂脱离果串。',
    ].join('\n');
  }
  if (value === 'eat-sour-hawthorn') {
    return [
      '场景二连续动作要求：首帧承接上一场景尾帧，小狐狸爪子里已经有一颗刚摘下的山楂；不要回到“还没摘到”的状态。',
      '0-1秒：从上一场景尾帧自然开始，小狐狸低头看手里的山楂，小熊仍在旁边期待。',
      '1-3秒：小狐狸把这颗山楂送到嘴边并咬下或塞进嘴里，镜头可以轻微推近小狐狸。',
      '3-5秒：小狐狸立刻被酸到，双眼紧闭、五官皱起、身体微微后倾，大尾巴笔直绷紧；画面自然过渡到输入尾帧。',
      '连续性约束：山楂必须是上一场景摘下的同一颗；不要新增多余山楂，不要让小熊抢动作，不要改变小狐狸橙红色皮毛、黑色尖耳朵和白色尾尖。',
    ].join('\n');
  }
  return value;
}

function buildSoundDesignText(value) {
  if (!value) return '';
  if (value === 'hawthorn-pick') {
    return [
      '请在生成视频时同步设计克制、清晰的儿童绘本音效，不要生成字幕或可读文字。',
      '0-2秒：轻柔秋风和树叶沙沙声，远处自然环境很安静。',
      '2-3秒：小狐狸蹬地跳起时有很轻的脚步弹跳声，不能夸张。',
      '3-4秒：山楂被摘下时出现一声轻微清脆的“啪”或“啵”的果实脱离声，随后果串轻轻晃动。',
      '4-5秒：小狐狸落地的轻响、小熊小声惊喜的气声，整体保持温暖、轻快、不吵闹。',
      '不要加入激烈音乐、恐怖音效、机械声、明显对白或旁白。',
    ].join('\n');
  }
  if (value === 'sour-hawthorn-bite') {
    return [
      '请在生成视频时同步设计克制、清晰的儿童绘本音效，不要生成字幕或可读文字。',
      '0-1秒：延续上一段的轻柔秋风和树叶沙沙声，环境安静。',
      '1-2秒：小狐狸把山楂送到嘴边时有很轻的爪子动作声。',
      '2-3秒：咬下山楂时出现短促清脆的果皮破开声，不要夸张。',
      '3-5秒：小狐狸被酸到，出现轻小滑稽的吸气声或“哎呀”气声，尾巴绷直时有细微皮毛摩擦声；整体温暖可爱、不吵闹。',
      '不要加入激烈音乐、恐怖音效、机械声、明显对白、旁白或字幕。',
    ].join('\n');
  }
  return value;
}

async function loadSource({ subjectName, textRunId, sceneId, outRoot }) {
  const snapshotFile = path.join(outRoot, subjectName, 'walking-skeleton-snapshot.json');
  const runDir = path.join(outRoot, subjectName, 'text-model-runs', textRunId);
  const requestBundleFile = path.join(runDir, 'video-generation-requests.result.json');
  const snapshot = JSON.parse(await readFile(snapshotFile, 'utf8'));
  const requestBundle = JSON.parse(await readFile(requestBundleFile, 'utf8'));
  const request = requestBundle.videoGenerationRequests.find((item) => item.sceneId === sceneId);
  if (!request) throw new Error(`VideoGenerationRequest not found for scene ${sceneId}`);
  const scene = snapshot.import.scenes.find((item) => item.id === sceneId);
  if (!scene) throw new Error(`Scene not found for ${sceneId}`);
  const asset = snapshot.import.assets.find((item) => item.id === request.inputImageAssetId);
  if (!asset) throw new Error(`Input image asset not found for ${request.inputImageAssetId}`);
  const uiSceneId = `${scene.trackType}_${String(scene.order).padStart(2, '0')}`;
  return { snapshot, requestBundle, request, scene, asset, runDir, subjectName, textRunId, uiSceneId };
}

async function loadStoryKeyframeBrief({ subjectName, keyframeRunId, sceneId, outRoot }) {
  const runDir = path.join(outRoot, subjectName, 'story-keyframe-runs', keyframeRunId);
  const briefFile = path.join(runDir, 'story-keyframe-briefs.result.json');
  const bundle = JSON.parse(await readFile(briefFile, 'utf8'));
  const briefs = bundle.storyKeyframeBriefs ?? bundle.items ?? [];
  const brief = briefs.find((item) => item.sceneId === sceneId);
  if (!brief) throw new Error(`StoryKeyframeBrief not found for scene ${sceneId}`);
  return { runDir, keyframeRunId, briefFile, bundle, brief };
}

async function loadImageSmokeResult(filePath) {
  return JSON.parse(await readFile(filePath, 'utf8'));
}

function validateImageSmokeResult({ imageSmokeResult, keyframe, sceneId }) {
  if (imageSmokeResult.status !== 'SUCCEEDED') throw new Error('Image smoke result must be SUCCEEDED');
  if (imageSmokeResult.sceneId !== sceneId) throw new Error(`Image smoke scene mismatch: ${imageSmokeResult.sceneId}`);
  if (imageSmokeResult.sourceStoryKeyframeBriefId !== keyframe.brief.id) {
    throw new Error(`Image smoke brief mismatch: ${imageSmokeResult.sourceStoryKeyframeBriefId} !== ${keyframe.brief.id}`);
  }
  if (!imageSmokeResult.output?.localImageFile && !imageSmokeResult.output?.prototypeImageSrc) {
    throw new Error('Image smoke result must include localImageFile or prototypeImageSrc');
  }
}

function resolveLastFrameFile({ imageSmokeResult, lastFrameFileArg }) {
  if (lastFrameFileArg) return path.resolve(lastFrameFileArg);
  if (imageSmokeResult.output?.localImageFile) return path.resolve(repoRoot, imageSmokeResult.output.localImageFile);
  if (imageSmokeResult.output?.prototypeImageSrc) {
    return path.join(prototypeRoot, imageSmokeResult.output.prototypeImageSrc.replace(/^\//, ''));
  }
  throw new Error('Unable to resolve last frame file from image smoke result');
}

function resolveFirstFrameSource({ source, firstFrameFileArg, firstFramePrototypeSrc, firstFrameAssetIdOverride, firstFrameLabelOverride }) {
  if (!firstFrameFileArg) {
    return {
      filePath: source.asset.absolutePath,
      fileName: source.asset.metadata.fileName,
      dimensions: source.asset.metadata.dimensions,
      assetId: source.asset.id,
      prototypeImageSrc: null,
      sourceLabel: 'source_scene_image',
    };
  }
  const filePath = path.resolve(firstFrameFileArg);
  return {
    filePath,
    fileName: path.basename(filePath),
    dimensions: null,
    assetId: firstFrameAssetIdOverride ?? 'previous_scene_end_frame',
    prototypeImageSrc: firstFramePrototypeSrc ?? null,
    sourceLabel: firstFrameLabelOverride ?? 'custom_first_frame',
  };
}

async function buildFrameDataUrl({ filePath, fileName, dimensions }) {
  const buffer = await readFile(filePath);
  const mimeType = mimeFromExt(path.extname(filePath));
  return {
    filePath,
    fileName: fileName ?? path.basename(filePath),
    dataUrl: `data:${mimeType};base64,${buffer.toString('base64')}`,
    mimeType,
    sizeBytes: buffer.byteLength,
    dimensions: dimensions ?? null,
    sha256: createHash('sha256').update(buffer).digest('hex'),
  };
}

function buildKeyframeVideoRequest({ baseRequest, brief, imageSmokeResult, motionOutcomePrompt, soundDesignText }) {
  const basePrompt = brief.keyframeVideoPrompt?.firstLastFramePrompt;
  if (!basePrompt) throw new Error('StoryKeyframeBrief keyframeVideoPrompt.firstLastFramePrompt is required');
  const prompt = [basePrompt, motionOutcomePrompt, soundDesignText ? '音效设计：\n' + soundDesignText : null].filter(Boolean).join('\n');
  const negativePrompt = brief.keyframeVideoPrompt?.negativePrompt ?? baseRequest.negativePrompt;
  return {
    ...baseRequest,
    id: stableId('video_request_keyframe', [baseRequest.id, brief.id, imageSmokeResult.output?.sha256 ?? imageSmokeResult.outputStem ?? 'last_frame', motionOutcomePrompt ?? 'no_motion_override', soundDesignText ?? 'no_sound_design']),
    capability: 'first_last_frame_video',
    prompt,
    negativePrompt,
    durationSeconds: Number(getArg('--duration') ?? brief.keyframeVideoPrompt?.durationSeconds ?? baseRequest.durationSeconds),
    aspectRatio: brief.keyframeVideoPrompt?.aspectRatio ?? baseRequest.aspectRatio,
    lastFrameImageAssetId: imageSmokeResult.outputStem ?? 'gemini_end_frame',
    sourceRefs: {
      ...(baseRequest.sourceRefs ?? {}),
      storyKeyframeBriefId: brief.id,
      lastFrameImageAssetId: imageSmokeResult.outputStem ?? 'gemini_end_frame',
      lastFrameImageUrl: imageSmokeResult.output?.prototypeImageSrc ?? null,
      lastFrameProviderId: imageSmokeResult.providerId,
      lastFrameModelName: imageSmokeResult.modelName,
    },
    providerParams: {
      ...(baseRequest.providerParams ?? {}),
      requestType: 'first_last_frame_video_from_story_keyframe',
      sourceStoryKeyframeBriefId: brief.id,
      sourceImageSmokeSchemaVersion: imageSmokeResult.schemaVersion,
      motionOutcomePrompt: motionOutcomePrompt || null,
      soundDesignText: soundDesignText || null,
    },
  };
}

function framePreview({ frame, assetId, sourceImageSmokeResultFile, prototypeImageSrc, sourceLabel }) {
  return {
    assetId,
    sourceImageSmokeResultFile,
    prototypeImageSrc,
    sourceLabel,
    fileName: frame.fileName,
    mimeType: frame.mimeType,
    sizeBytes: frame.sizeBytes,
    dimensions: frame.dimensions,
    dataUrl: frame.dataUrl,
    dataUrlLength: frame.dataUrl.length,
    sha256: frame.sha256,
  };
}

function buildResult({ status, source, keyframe, imageSmokeResult, imageSmokeResultFile, videoRequest, versionLabel, motionOutcome, motionOutcomePrompt, soundDesignText, preview, firstFrame, firstFrameSource, lastFrame, smokeDir, prototypeVideoSrc, localVideoFile, taskId, createResponse, pollResult, download, startedAt, completedAt }) {
  return {
    schemaVersion: 'wan-smoke-result/v1',
    status,
    frameMode: 'first_frame+last_frame',
    versionLabel,
    motionOutcome: motionOutcome ?? null,
    motionOutcomePrompt: motionOutcomePrompt || null,
    soundDesign: soundDesignText ? { included: true, text: soundDesignText } : { included: false, text: null },
    subjectName: source.subjectName,
    runId: keyframe.keyframeRunId,
    textRunId: source.textRunId,
    sceneId: source.scene.id,
    uiSceneId: source.uiSceneId,
    trackType: source.scene.trackType,
    sceneOrder: source.scene.order,
    providerId: preview.providerId,
    modelName: preview.modelName,
    resolution: preview.payload.parameters.resolution,
    durationSeconds: preview.payload.parameters.duration,
    startedAt,
    completedAt,
    taskId,
    requestId: createResponse?.request_id ?? pollResult?.response?.request_id ?? null,
    taskStatus: pollResult?.response?.output?.task_status ?? status,
    sourceVideoGenerationRequestId: source.request.id,
    keyframeVideoGenerationRequestId: videoRequest.id,
    sourceStoryKeyframeBriefId: keyframe.brief.id,
    sourceImageSmokeResultFile: path.relative(repoRoot, imageSmokeResultFile),
    inputImageAssetId: firstFrameSource.assetId,
    sourceSceneImageAssetId: source.asset.id,
    firstFrame: {
      fileName: firstFrame.fileName,
      mimeType: firstFrame.mimeType,
      sizeBytes: firstFrame.sizeBytes,
      sha256: firstFrame.sha256,
      prototypeImageSrc: firstFrameSource.prototypeImageSrc,
      sourceLabel: firstFrameSource.sourceLabel,
      usesCustomFirstFrame: Boolean(firstFrameSource.sourceLabel !== 'source_scene_image'),
      dataUrlRedacted: true,
    },
    lastFrame: {
      fileName: lastFrame.fileName,
      mimeType: lastFrame.mimeType,
      sizeBytes: lastFrame.sizeBytes,
      sha256: lastFrame.sha256,
      prototypeImageSrc: imageSmokeResult.output?.prototypeImageSrc ?? null,
      sourceProviderId: imageSmokeResult.providerId,
      sourceModelName: imageSmokeResult.modelName,
      dataUrlRedacted: true,
    },
    output: {
      localVideoFile: localVideoFile ? path.relative(repoRoot, localVideoFile) : null,
      prototypeVideoSrc,
      sizeBytes: download?.sizeBytes ?? null,
      sha256: download?.sha256 ?? null,
      temporaryVideoUrlRedacted: Boolean(pollResult?.response?.output?.video_url),
    },
    validation: preview.validation,
    artifacts: {
      smokeDir: path.relative(repoRoot, smokeDir),
      redactedRequest: path.relative(repoRoot, path.join(smokeDir, 'request.preview.redacted.json')),
      redactedCreateResponse: createResponse ? path.relative(repoRoot, path.join(smokeDir, 'create-response.redacted.json')) : null,
      redactedPollHistory: pollResult ? path.relative(repoRoot, path.join(smokeDir, 'poll-history.redacted.json')) : null,
    },
  };
}

async function writeSmokeResult({ smokeDir, result }) {
  await writeFile(path.join(smokeDir, 'smoke-result.json'), JSON.stringify(result, null, 2) + '\n', 'utf8');
}

function formatSummary(result) {
  return [
    `WAN_KEYFRAME_SMOKE status=${result.status}`,
    `  scene=${result.sceneId} uiScene=${result.uiSceneId}`,
    `  model=${result.modelName} frameMode=${result.frameMode} resolution=${result.resolution} duration=${result.durationSeconds}s`,
    `  task=${result.taskId ? result.taskId.slice(0, 8) + '...' : 'none'}`,
    `  video=${result.output.prototypeVideoSrc ?? 'none'}`,
    `  artifacts=${result.artifacts.smokeDir}`,
  ].join('\n');
}

function mimeFromExt(ext) {
  const normalized = ext.toLowerCase();
  if (normalized === '.jpg' || normalized === '.jpeg') return 'image/jpeg';
  if (normalized === '.png') return 'image/png';
  if (normalized === '.webp') return 'image/webp';
  if (normalized === '.bmp') return 'image/bmp';
  return 'application/octet-stream';
}
