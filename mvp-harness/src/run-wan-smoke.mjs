import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { buildWanBailianPayload, defaultWanBailianProfile } from './wanBailianProviderAdapter.mjs';
import { readWanCredentials, submitWanTask, pollWanTask, downloadWanVideo, redactWanRequestPreview, redactWanResponse } from './wanBailianClient.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');
const harnessRoot = path.resolve(__dirname, '..');
const prototypeRoot = path.join(repoRoot, 'prototype');
const args = process.argv.slice(2);

const subjectName = getArg('--subject') ?? '山楂树';
const runId = getArg('--run-id') ?? 'live-full-hawthorn-motion-v1';
const sceneId = getArg('--scene-id') ?? 'scene_fb666028ee25';
const outRoot = getArg('--out-root') ? path.resolve(getArg('--out-root')) : path.join(harnessRoot, 'output');
const keyFile = getArg('--key-file') ? path.resolve(getArg('--key-file')) : path.join(repoRoot, 'key文件', 'wan-key');
const resolution = getArg('--resolution') ?? defaultWanBailianProfile.resolution;
const pollIntervalMs = Number(getArg('--poll-interval-ms') ?? 15000);
const maxPolls = Number(getArg('--max-polls') ?? 40);
const live = args.includes('--live');
const noDownload = args.includes('--no-download');
const now = new Date().toISOString();

const source = await loadSource({ subjectName, runId, sceneId, outRoot });
const firstFrame = await buildFirstFrameDataUrl(source.asset);
const preview = buildWanBailianPayload(source.request, {
  now,
  imageUrl: firstFrame.dataUrl,
  providerProfile: {
    ...defaultWanBailianProfile,
    resolution,
  },
});

const smokeDir = path.join(source.runDir, 'wan-smoke', sceneId);
const prototypeVideoDir = path.join(prototypeRoot, 'public', 'assets', 'generated', 'wan-smoke');
const localVideoFile = path.join(smokeDir, 'clip.mp4');
const prototypeVideoFile = path.join(prototypeVideoDir, `${sceneId}.mp4`);
const prototypeVideoSrc = `/assets/generated/wan-smoke/${sceneId}.mp4`;

await mkdir(smokeDir, { recursive: true });
await writeFile(path.join(smokeDir, 'request.preview.redacted.json'), JSON.stringify(redactWanRequestPreview({
  ...preview,
  firstFrame: {
    assetId: source.asset.id,
    fileName: source.asset.metadata.fileName,
    mimeType: source.asset.metadata.mimeType,
    sizeBytes: source.asset.metadata.sizeBytes,
    dimensions: source.asset.metadata.dimensions,
    dataUrl: firstFrame.dataUrl,
    dataUrlLength: firstFrame.dataUrl.length,
    sha256: firstFrame.sha256,
  },
}), null, 2) + '\n', 'utf8');

if (!live) {
  const dryResult = buildResult({
    status: 'DRY_RUN_READY',
    source,
    preview,
    firstFrame,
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
  if (!taskId) throw new Error('Wan task create response did not include output.task_id');

  console.log(`WAN_SMOKE_CREATED task=${taskId.slice(0, 8)}... scene=${sceneId}`);
  pollResult = await pollWanTask({
    credentials,
    taskId,
    pollIntervalMs,
    maxPolls,
    onPoll: (item) => console.log(`WAN_SMOKE_POLL attempt=${item.attempt} status=${item.status}`),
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
  preview,
  firstFrame,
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

async function loadSource({ subjectName, runId, sceneId, outRoot }) {
  const snapshotFile = path.join(outRoot, subjectName, 'walking-skeleton-snapshot.json');
  const runDir = path.join(outRoot, subjectName, 'text-model-runs', runId);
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
  return { snapshot, requestBundle, request, scene, asset, runDir, subjectName, runId, uiSceneId };
}

async function buildFirstFrameDataUrl(asset) {
  const buffer = await readFile(asset.absolutePath);
  const mimeType = asset.metadata?.mimeType ?? mimeFromExt(path.extname(asset.absolutePath));
  return {
    dataUrl: `data:${mimeType};base64,${buffer.toString('base64')}`,
    mimeType,
    sizeBytes: buffer.byteLength,
    sha256: createHash('sha256').update(buffer).digest('hex'),
  };
}

function buildResult({ status, source, preview, firstFrame, smokeDir, prototypeVideoSrc, localVideoFile, taskId, createResponse, pollResult, download, startedAt, completedAt }) {
  return {
    schemaVersion: 'wan-smoke-result/v1',
    status,
    subjectName: source.subjectName,
    runId: source.runId,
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
    inputImageAssetId: source.asset.id,
    firstFrame: {
      fileName: source.asset.metadata.fileName,
      mimeType: firstFrame.mimeType,
      sizeBytes: firstFrame.sizeBytes,
      sha256: firstFrame.sha256,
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
    `WAN_SMOKE status=${result.status}`,
    `  scene=${result.sceneId} uiScene=${result.uiSceneId}`,
    `  model=${result.modelName} resolution=${result.resolution} duration=${result.durationSeconds}s`,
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
