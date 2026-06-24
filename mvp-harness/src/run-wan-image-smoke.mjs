import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import {
  downloadWanImage,
  pollWanTask,
  readWanCredentials,
  redactWanRequestPreview,
  redactWanResponse,
  submitWanTask,
} from './wanBailianClient.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');
const harnessRoot = path.resolve(__dirname, '..');
const prototypeRoot = path.join(repoRoot, 'prototype');
const args = process.argv.slice(2);

const subjectName = getArg('--subject') ?? '山楂树';
const keyframeRunId = getArg('--keyframe-run-id') ?? 'live-story-keyframe-hawthorn-v1';
const sceneId = getArg('--scene-id') ?? 'scene_fb666028ee25';
const outRoot = getArg('--out-root') ? path.resolve(getArg('--out-root')) : path.join(harnessRoot, 'output');
const keyFile = getArg('--key-file') ? path.resolve(getArg('--key-file')) : path.join(repoRoot, 'key文件', 'wan-key');
const size = getArg('--size') ?? '2K';
const candidateId = getArg('--candidate-id') ?? null;
const outputStem = candidateId ? sceneId + '-end-frame-' + candidateId : sceneId + '-end-frame';
const smokeDirName = getArg('--smoke-dir-name') ?? 'wan-image-smoke';
const referenceMode = getArg('--reference-mode') ?? 'current-only';
if (!['current-only', 'current-and-next'].includes(referenceMode)) {
  throw new Error('--reference-mode must be current-only or current-and-next');
}
const pollIntervalMs = Number(getArg('--poll-interval-ms') ?? 15000);
const maxPolls = Number(getArg('--max-polls') ?? 40);
const live = args.includes('--live');
const noDownload = args.includes('--no-download');
const now = new Date().toISOString();

const source = await loadSource({ subjectName, keyframeRunId, sceneId, outRoot });
const currentFrame = await buildImageDataUrl(source.currentAsset);
const nextFrame = await buildImageDataUrl(source.nextAsset);
const sceneContinuityContract = buildSceneContinuityContract(source.brief);
const payload = buildWanImagePayload({
  brief: source.brief,
  currentFrame,
  nextFrame,
  size,
  referenceMode,
  sceneContinuityContract,
});
const smokeDir = path.join(source.keyframeRunDir, smokeDirName, sceneId);
const prototypeImageDir = path.join(prototypeRoot, 'public', 'assets', 'generated', 'wan-keyframes');
const localImageFile = path.join(smokeDir, candidateId ? 'end-frame-' + candidateId + '.png' : 'end-frame.png');
const prototypeImageFile = path.join(prototypeImageDir, outputStem + '.png');
const prototypeImageSrc = '/assets/generated/wan-keyframes/' + outputStem + '.png';

await mkdir(smokeDir, { recursive: true });
await writeFile(path.join(smokeDir, 'request.preview.redacted.json'), JSON.stringify(redactWanRequestPreview({
  schemaVersion: 'wan-image-request-preview/v1',
  providerId: 'aliyun-bailian-wan-image',
  modelName: 'wan2.7-image-pro',
  sceneId,
  nextSceneId: source.brief.nextSceneId,
  payload,
  referenceMode,
  sceneContinuityContract,
  currentFrame: {
    assetId: source.currentAsset.id,
    fileName: source.currentAsset.metadata.fileName,
    mimeType: source.currentAsset.metadata.mimeType,
    sizeBytes: source.currentAsset.metadata.sizeBytes,
    dimensions: source.currentAsset.metadata.dimensions,
    dataUrl: currentFrame.dataUrl,
    dataUrlLength: currentFrame.dataUrl.length,
    sha256: currentFrame.sha256,
  },
  nextFrame: {
    usedAsImageReference: referenceMode === 'current-and-next',
    assetId: source.nextAsset.id,
    fileName: source.nextAsset.metadata.fileName,
    mimeType: source.nextAsset.metadata.mimeType,
    sizeBytes: source.nextAsset.metadata.sizeBytes,
    dimensions: source.nextAsset.metadata.dimensions,
    dataUrl: nextFrame.dataUrl,
    dataUrlLength: nextFrame.dataUrl.length,
    sha256: nextFrame.sha256,
  },
}), null, 2) + '\n', 'utf8');

if (!live) {
  const dryResult = buildResult({
    status: 'DRY_RUN_READY',
    source,
    payload,
    candidateId,
    outputStem,
    referenceMode,
    sceneContinuityContract,
    currentFrame,
    nextFrame,
    smokeDir,
    prototypeImageSrc: null,
    localImageFile: null,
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

const credentials = await readWanCredentials({ keyFile, endpoint: getArg('--endpoint'), service: 'image' });
const startedAt = new Date().toISOString();
let taskId = null;
let createResponse = null;
let pollResult = null;
let download = null;
let finalStatus = 'UNKNOWN';

try {
  createResponse = await submitWanTask({ credentials, payload });
  taskId = createResponse?.output?.task_id ?? null;
  await writeFile(path.join(smokeDir, 'create-response.redacted.json'), JSON.stringify(redactWanResponse(createResponse), null, 2) + '\n', 'utf8');
  if (!taskId) throw new Error('Wan image task create response did not include output.task_id');

  console.log(`WAN_IMAGE_SMOKE_CREATED task=${taskId.slice(0, 8)}... scene=${sceneId}`);
  pollResult = await pollWanTask({
    credentials,
    taskId,
    pollIntervalMs,
    maxPolls,
    onPoll: (item) => console.log(`WAN_IMAGE_SMOKE_POLL attempt=${item.attempt} status=${item.status}`),
  });
  await writeFile(path.join(smokeDir, 'poll-history.redacted.json'), JSON.stringify(redactWanResponse(pollResult), null, 2) + '\n', 'utf8');
  finalStatus = pollResult.status;

  const imageUrl = extractFirstImageUrl(pollResult.response);
  if (finalStatus === 'SUCCEEDED' && imageUrl && !noDownload) {
    download = await downloadWanImage({ imageUrl, outputFile: localImageFile });
    await mkdir(prototypeImageDir, { recursive: true });
    await copyFile(localImageFile, prototypeImageFile);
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
  payload,
  candidateId,
  outputStem,
  referenceMode,
  sceneContinuityContract,
  currentFrame,
  nextFrame,
  smokeDir,
  prototypeImageSrc: download ? prototypeImageSrc : null,
  localImageFile: download ? localImageFile : null,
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

async function loadSource({ subjectName, keyframeRunId, sceneId, outRoot }) {
  const snapshotFile = path.join(outRoot, subjectName, 'walking-skeleton-snapshot.json');
  const keyframeRunDir = path.join(outRoot, subjectName, 'story-keyframe-runs', keyframeRunId);
  const briefFile = path.join(keyframeRunDir, 'story-keyframe-briefs.result.json');
  const snapshot = JSON.parse(await readFile(snapshotFile, 'utf8'));
  const briefBundle = JSON.parse(await readFile(briefFile, 'utf8'));
  const brief = briefBundle.items.find((item) => item.sceneId === sceneId);
  if (!brief) throw new Error(`StoryKeyframeBrief not found for scene ${sceneId}`);

  const currentAssetId = brief.sourceRefs?.currentImageAssetId ?? brief.keyframeVideoPrompt?.frameBinding?.firstFrame?.assetId;
  const nextAssetId = brief.sourceRefs?.nextImageAssetId;
  const currentAsset = snapshot.import.assets.find((asset) => asset.id === currentAssetId);
  const nextAsset = snapshot.import.assets.find((asset) => asset.id === nextAssetId);
  if (!currentAsset) throw new Error(`Current image asset not found for ${currentAssetId}`);
  if (!nextAsset) throw new Error(`Next image asset not found for ${nextAssetId}`);

  return { snapshot, briefBundle, brief, currentAsset, nextAsset, keyframeRunDir, subjectName, keyframeRunId };
}

async function buildImageDataUrl(asset) {
  const buffer = await readFile(asset.absolutePath);
  const mimeType = asset.metadata?.mimeType ?? mimeFromExt(path.extname(asset.absolutePath));
  return {
    dataUrl: `data:${mimeType};base64,${buffer.toString('base64')}`,
    mimeType,
    sizeBytes: buffer.byteLength,
    sha256: createHash('sha256').update(buffer).digest('hex'),
  };
}

function buildWanImagePayload({ brief, currentFrame, nextFrame, size, referenceMode, sceneContinuityContract }) {
  const referenceInstruction = referenceMode === 'current-and-next'
    ? '图2是下一场景首帧，只用于理解过渡方向；不要复制图2的构图、背景结构或固定物到当前尾帧。'
    : '下一场景只通过文字过渡意图参与；不要把下一场景的构图、背景结构或固定物混入当前尾帧。';
  const prompt = [
    '任务：生成故事视频当前片段的尾帧候选图。',
    '图1是当前场景首帧，必须作为唯一几何基准和主要角色一致性参考。',
    referenceInstruction,
    '尾帧仍然属于当前场景，应表现当前动作完成后的状态，并自然引向下一场景。',
    brief.endFrameBrief.promptForWanImagePro || brief.endFrameBrief.imageGenerationPrompt,
    buildSceneContinuityPrompt(sceneContinuityContract),
    '保持儿童绘本插画风格、9:16 竖屏画幅、角色身份和当前场景环境一致。',
    '不要生成文字、字幕、水印、Logo，不要写实摄影化，不要新增主要角色。',
  ].filter(Boolean).join('\n');

  const content = referenceMode === 'current-and-next'
    ? [
        { image: currentFrame.dataUrl },
        { image: nextFrame.dataUrl },
        { text: prompt },
      ]
    : [
        { image: currentFrame.dataUrl },
        { text: prompt },
      ];

  return {
    model: 'wan2.7-image-pro',
    input: {
      messages: [
        {
          role: 'user',
          content,
        },
      ],
    },
    parameters: {
      size,
      n: 1,
      watermark: false,
    },
  };
}

function buildSceneContinuityContract(brief) {
  const contract = brief.sceneContinuityContract ?? {};
  return {
    lockedSceneElements: mergeStringArrays([
      '当前首帧中的固定环境结构和主要空间布局',
      '画面中的大型固定物、背景轮廓、地面/天空/墙面等空间关系',
    ], contract.lockedSceneElements),
    naturalMotionElements: normalizeStringArray(contract.naturalMotionElements, [
      '光影、风、水波、云雾、叶片等只允许轻微自然变化的环境状态',
    ]),
    mutableSubjectElements: normalizeStringArray(contract.mutableSubjectElements, [
      '角色或主体的姿态、表情、视线、肢体和随身局部细节',
    ]),
    storyAuthorizedChanges: normalizeStringArray(contract.storyAuthorizedChanges, brief.endFrameBrief?.allowedChanges ?? [
      '只有正文、画面描述或动作目标明确授权的可移动物体变化',
    ]),
    prohibitedStructuralChanges: mergeStringArrays([
      '不要新增、删除、移动或重绘当前场景中的固定环境结构',
      '不要为了让角色够到、拿到或接近目标而改变环境几何或固定物位置',
      '不要新增、移动或重绘动作目标所在的固定支撑结构；如果动作不可达，表现为接近但未触碰',
    ], [
      ...(contract.prohibitedStructuralChanges ?? []),
      ...(brief.endFrameBrief?.forbiddenChanges ?? []),
    ]),
    actionFeasibilityAdjustment: normalizeString(contract.actionFeasibilityAdjustment)
      || '如果首帧空间关系不支持动作完全完成，将动作改为努力接近、准备、伸手但未触碰或自然过渡，不要修改固定环境结构来让动作成立。',
    nextSceneReferencePolicy: normalizeString(contract.nextSceneReferencePolicy)
      || '下一场景只用于理解剧情过渡和情绪方向，不作为当前尾帧的背景结构、构图或固定物参考。',
    reviewChecklist: normalizeStringArray(contract.reviewChecklist, [
      '固定环境结构是否仍与当前首帧一致',
      '角色动作是否在不改变场景几何的前提下成立',
      '尾帧是否仍属于当前场景而不是跳到下一场景',
    ]),
  };
}

function buildSceneContinuityPrompt(contract) {
  return [
    '场景连续性契约（通用硬约束，优先级高于动作完成）：',
    formatList('必须锁定的环境结构', contract.lockedSceneElements),
    formatList('可自然变化的环境状态', contract.naturalMotionElements),
    formatList('允许变化的主体/角色', contract.mutableSubjectElements),
    formatList('剧情明确授权才可变化的物体', contract.storyAuthorizedChanges),
    formatList('禁止的结构变化', contract.prohibitedStructuralChanges),
    '动作可行性修正：' + contract.actionFeasibilityAdjustment,
    '下一场景参考策略：' + contract.nextSceneReferencePolicy,
  ].join('\n');
}

function formatList(label, items) {
  return label + '：' + items.map((item) => '【' + item + '】').join('；');
}

function normalizeStringArray(value, fallback) {
  const items = Array.isArray(value) ? value : [];
  const normalized = items.map((item) => normalizeString(item)).filter(Boolean);
  if (normalized.length > 0) return normalized;
  return fallback.map((item) => normalizeString(item)).filter(Boolean);
}

function mergeStringArrays(requiredItems, optionalItems) {
  return Array.from(new Set([
    ...normalizeStringArray(requiredItems, []),
    ...normalizeStringArray(optionalItems, []),
  ]));
}

function normalizeString(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function extractFirstImageUrl(response) {
  const choices = response?.output?.choices ?? [];
  for (const choice of choices) {
    for (const content of choice?.message?.content ?? []) {
      if (content?.type === 'image' && content.image) return content.image;
    }
  }
  return null;
}

function buildResult({ status, source, payload, candidateId, outputStem, referenceMode, sceneContinuityContract, currentFrame, nextFrame, smokeDir, prototypeImageSrc, localImageFile, taskId, createResponse, pollResult, download, startedAt, completedAt }) {
  return {
    schemaVersion: 'wan-image-smoke-result/v1',
    status,
    subjectName: source.subjectName,
    keyframeRunId: source.keyframeRunId,
    sceneId: source.brief.sceneId,
    nextSceneId: source.brief.nextSceneId,
    providerId: 'aliyun-bailian-wan-image',
    modelName: payload.model,
    candidateId,
    outputStem,
    referenceMode,
    sceneContinuityContract,
    size: payload.parameters.size,
    startedAt,
    completedAt,
    taskId,
    requestId: createResponse?.request_id ?? pollResult?.response?.request_id ?? null,
    taskStatus: pollResult?.response?.output?.task_status ?? status,
    sourceStoryKeyframeBriefId: source.brief.id,
    inputImageAssetIds: {
      currentFrame: source.currentAsset.id,
      nextFrame: source.nextAsset.id,
    },
    inputFrames: {
      currentFrame: {
        fileName: source.currentAsset.metadata.fileName,
        mimeType: currentFrame.mimeType,
        sizeBytes: currentFrame.sizeBytes,
        sha256: currentFrame.sha256,
        dataUrlRedacted: true,
      },
      nextFrame: {
        fileName: source.nextAsset.metadata.fileName,
        mimeType: nextFrame.mimeType,
        sizeBytes: nextFrame.sizeBytes,
        sha256: nextFrame.sha256,
        dataUrlRedacted: true,
      },
    },
    output: {
      localImageFile: localImageFile ? path.relative(repoRoot, localImageFile) : null,
      prototypeImageSrc,
      sizeBytes: download?.sizeBytes ?? null,
      sha256: download?.sha256 ?? null,
      temporaryImageUrlRedacted: Boolean(extractFirstImageUrl(pollResult?.response)),
      usage: pollResult?.response?.usage ?? null,
    },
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
    `WAN_IMAGE_SMOKE status=${result.status}`,
    `  scene=${result.sceneId} next=${result.nextSceneId}`,
    `  model=${result.modelName} size=${result.size}`,
    `  task=${result.taskId ? result.taskId.slice(0, 8) + '...' : 'none'}`,
    `  image=${result.output.prototypeImageSrc ?? 'none'}`,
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
