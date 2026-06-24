import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');
const harnessRoot = path.resolve(__dirname, '..');
const prototypeRoot = path.join(repoRoot, 'prototype');
const args = process.argv.slice(2);

const subjectName = getArg('--subject') ?? '山楂树';
const runId = getArg('--run-id') ?? 'live-full-hawthorn-motion-v1';
const keyframeRunId = getArg('--keyframe-run-id') ?? 'live-story-keyframe-hawthorn-v2';
const sceneId = getArg('--scene-id') ?? 'scene_fb666028ee25';
const outRoot = getArg('--out-root') ? path.resolve(getArg('--out-root')) : path.join(harnessRoot, 'output');
const outputFile = path.join(prototypeRoot, 'src', 'wanSmokePreviewData.js');
const explicitResultFiles = getArgs('--result').map((item) => path.resolve(item));
const defaultResultFiles = [
  path.join(outRoot, subjectName, 'text-model-runs', runId, 'wan-smoke', sceneId, 'smoke-result.json'),
  path.join(outRoot, subjectName, 'story-keyframe-runs', keyframeRunId, 'wan-keyframe-smoke', sceneId, 'smoke-result.json'),
  path.join(outRoot, subjectName, 'story-keyframe-runs', keyframeRunId, 'wan-keyframe-smoke-v2', sceneId, 'smoke-result.json'),
];
const resultFiles = explicitResultFiles.length > 0 ? explicitResultFiles : defaultResultFiles;

const data = await loadSmokePreviewData(resultFiles);
const file = `// Generated from Wan2.7 smoke output. Do not edit by hand; run \`npm run build:wan-smoke-preview\` in mvp-harness.\n\nexport const wanSmokePreviewData = ${JSON.stringify(data, null, 2)};\n`;
await writeFile(outputFile, file, 'utf8');
console.log(`Wrote ${path.relative(repoRoot, outputFile)} hasResult=${data.hasResult} results=${data.results.length}`);

function getArg(name) {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : null;
}

function getArgs(name) {
  const values = [];
  for (let index = 0; index < args.length; index += 1) {
    if (args[index] === name && args[index + 1]) values.push(args[index + 1]);
  }
  return values;
}

async function loadSmokePreviewData(files) {
  const items = [];
  for (const filePath of files) {
    const item = await loadSmokePreviewItem(filePath);
    if (item) items.push(item);
  }
  const successful = items.filter((item) => item.hasResult);
  const primary = successful.at(-1) ?? items.at(-1) ?? buildMissingPreview(files.at(-1));
  return {
    ...primary,
    schemaVersion: 'wan-smoke-preview/v1',
    hasResult: successful.length > 0,
    generatedAt: new Date().toISOString(),
    resultCount: successful.length,
    results: items,
  };
}

async function loadSmokePreviewItem(filePath) {
  try {
    const result = JSON.parse(await readFile(filePath, 'utf8'));
    const hasResult = result.status === 'SUCCEEDED' && Boolean(result.output?.prototypeVideoSrc);
    const frameMode = result.frameMode ?? 'first_frame';
    const versionLabel = result.versionLabel ?? (frameMode === 'first_frame+last_frame' ? 'Wan 首尾帧' : 'Wan V1');
    return {
      schemaVersion: 'wan-smoke-preview-item/v1',
      hasResult,
      generatedAt: new Date().toISOString(),
      sourceResultFile: path.relative(repoRoot, filePath),
      projectId: result.subjectName === '白兰树' ? 'white-champaca' : 'hawthorn',
      subjectName: result.subjectName,
      runId: result.runId,
      textRunId: result.textRunId ?? result.runId,
      sceneId: result.sceneId,
      uiSceneId: result.uiSceneId,
      trackType: result.trackType,
      status: result.status,
      frameMode,
      versionLabel,
      providerId: result.providerId,
      modelName: result.modelName,
      resolution: result.resolution,
      durationSeconds: result.durationSeconds,
      taskIdPreview: result.taskId ? `${result.taskId.slice(0, 8)}...` : null,
      requestId: result.requestId,
      videoSrc: hasResult ? result.output.prototypeVideoSrc : null,
      videoSha256: hasResult ? result.output.sha256 : null,
      videoSizeBytes: hasResult ? result.output.sizeBytes : null,
      posterImageSrc: frameMode === 'first_frame+last_frame' ? (result.lastFrame?.prototypeImageSrc ?? null) : null,
      sourceStoryKeyframeBriefId: result.sourceStoryKeyframeBriefId ?? null,
      sourceImageSmokeResultFile: result.sourceImageSmokeResultFile ?? null,
      sourceLabel: hasResult ? `${result.modelName} · ${versionLabel}` : `${versionLabel} 未完成`,
    };
  } catch (error) {
    return null;
  }
}

function buildMissingPreview(filePath) {
  return {
    schemaVersion: 'wan-smoke-preview-item/v1',
    hasResult: false,
    generatedAt: new Date().toISOString(),
    sourceResultFile: filePath ? path.relative(repoRoot, filePath) : null,
    projectId: 'hawthorn',
    subjectName,
    runId,
    sceneId,
    uiSceneId: null,
    status: 'missing',
    frameMode: 'first_frame',
    versionLabel: 'Wan V1',
    providerId: 'aliyun-bailian-wan',
    modelName: 'wan2.7-i2v-2026-04-25',
    videoSrc: null,
    sourceLabel: 'Wan2.7 冒烟测试未运行',
  };
}
