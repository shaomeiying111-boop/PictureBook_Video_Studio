import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { GeminiTextProvider } from './geminiTextProvider.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');
const harnessRoot = path.resolve(__dirname, '..');
const prototypeRoot = path.join(repoRoot, 'prototype');
const args = process.argv.slice(2);

const subjectName = getArg('--subject') ?? '山楂树';
const keyframeRunId = getArg('--keyframe-run-id') ?? 'live-story-keyframe-hawthorn-v2';
const sceneId = getArg('--scene-id') ?? 'scene_fb666028ee25';
const outRoot = getArg('--out-root') ? path.resolve(getArg('--out-root')) : path.join(harnessRoot, 'output');
const credentialPath = getArg('--credential') ? path.resolve(getArg('--credential')) : path.join(repoRoot, 'key文件', 'gemini-for-content-06b2e1b3159e.json');
const modelName = getArg('--model') ?? process.env.GEMINI_IMAGE_MODEL ?? 'gemini-3-pro-image-preview';
const location = getArg('--location') ?? process.env.GOOGLE_CLOUD_LOCATION ?? process.env.VERTEX_LOCATION ?? process.env.GEMINI_VERTEX_LOCATION ?? 'global';
const imageSize = getArg('--image-size') ?? '2K';
const aspectRatio = getArg('--aspect-ratio') ?? '9:16';
const candidateId = getArg('--candidate-id') ?? 'gemini-preview';
const outputStem = sceneId + '-end-frame-' + candidateId;
const smokeDirName = getArg('--smoke-dir-name') ?? 'gemini-image-smoke';
const referenceMode = getArg('--reference-mode') ?? 'current-only';
const temperature = Number(getArg('--temperature') ?? 0.2);
const actionOutcome = getArg('--action-outcome');
const promptAppend = [buildActionOutcomePrompt(actionOutcome), getArg('--prompt-append')].filter(Boolean).join('\n');
const imagePromptOverride = buildActionOutcomeImagePrompt(actionOutcome);
const live = args.includes('--live');
if (!['current-only', 'current-and-next'].includes(referenceMode)) {
  throw new Error('--reference-mode must be current-only or current-and-next');
}
if (!['512', '1K', '2K', '4K'].includes(imageSize)) {
  throw new Error('--image-size must be one of 512, 1K, 2K, 4K');
}

const provider = new GeminiTextProvider({ credentialPath, modelName, location });
const providerDescription = live ? await provider.describe() : {
  providerId: 'gemini-native-image',
  modelName,
  authType: 'not_loaded_in_dry_run',
  backend: 'dry_run',
  location,
};
const source = await loadSource({ subjectName, keyframeRunId, sceneId, outRoot });
const currentFrame = await buildInlineImagePart(source.currentAsset);
const nextFrame = await buildInlineImagePart(source.nextAsset);
const sceneContinuityContract = buildSceneContinuityContract(source.brief, { actionOutcome });
const payload = buildGeminiImagePayload({
  brief: source.brief,
  currentFrame,
  nextFrame,
  referenceMode,
  sceneContinuityContract,
  imageSize,
  aspectRatio,
  temperature,
  promptAppend,
  imagePromptOverride,
  useVertexImageConfig: providerDescription.backend === 'vertex_ai',
});
const smokeDir = path.join(source.keyframeRunDir, smokeDirName, sceneId);
const prototypeImageDir = path.join(prototypeRoot, 'public', 'assets', 'generated', 'gemini-keyframes');
const localImageFile = path.join(smokeDir, 'end-frame-' + candidateId + '.png');
const prototypeImageFile = path.join(prototypeImageDir, outputStem + '.png');
const prototypeImageSrc = '/assets/generated/gemini-keyframes/' + outputStem + '.png';

await mkdir(smokeDir, { recursive: true });
await writeJson(path.join(smokeDir, 'request.preview.redacted.json'), redactGeminiImagePayload({
  schemaVersion: 'gemini-image-request-preview/v1',
  providerId: 'gemini-native-image',
  modelName,
  sceneId,
  nextSceneId: source.brief.nextSceneId,
  payload,
  referenceMode,
  sceneContinuityContract,
  actionOutcome: actionOutcome ?? null,
  promptAppend: promptAppend || null,
  imagePromptOverride: imagePromptOverride || null,
  currentFrame: framePreview(source.currentAsset, currentFrame, true),
  nextFrame: framePreview(source.nextAsset, nextFrame, referenceMode === 'current-and-next'),
}));

if (!live) {
  const dryResult = buildResult({
    status: 'DRY_RUN_READY',
    source,
    providerDescription,
    modelName,
    candidateId,
    outputStem,
    referenceMode,
    actionOutcome: actionOutcome ?? null,
    promptAppend: promptAppend || null,
    sceneContinuityContract,
    actionOutcome,
    promptAppend,
    currentFrame,
    nextFrame,
    smokeDir,
    prototypeImageSrc: null,
    localImageFile: null,
    response: null,
    imageWrite: null,
    startedAt: new Date().toISOString(),
    completedAt: new Date().toISOString(),
  });
  await writeSmokeResult({ smokeDir, result: dryResult });
  console.log(formatSummary(dryResult));
  process.exit(0);
}

const startedAt = new Date().toISOString();
let finalStatus = 'UNKNOWN';
let response = null;
let imageWrite = null;
try {
  const credential = await provider.loadCredential();
  response = await provider.callGenerateContent({
    credential,
    modelName,
    body: payload,
    requestLabel: 'gemini-image-' + sceneId,
  });
  await writeJson(path.join(smokeDir, 'response.redacted.json'), redactGeminiImageResponse(response));
  const imagePart = extractFirstInlineImage(response.raw);
  if (!imagePart) throw new Error('Gemini image response did not include inline image data');
  imageWrite = await writeInlineImage({ imagePart, localImageFile, prototypeImageFile });
  finalStatus = 'SUCCEEDED';
} catch (error) {
  finalStatus = 'FAILED_CLIENT';
  await writeJson(path.join(smokeDir, 'error.redacted.json'), redactGeminiImageResponse({
    message: error.message,
    status: error.status ?? null,
    response: error.response ?? null,
    raw: error.raw ?? null,
  }));
}

const result = buildResult({
  status: finalStatus,
  source,
  providerDescription,
  modelName,
  candidateId,
  outputStem,
  referenceMode,
  sceneContinuityContract,
  actionOutcome,
  promptAppend,
  currentFrame,
  nextFrame,
  smokeDir,
  prototypeImageSrc: imageWrite ? prototypeImageSrc : null,
  localImageFile: imageWrite ? localImageFile : null,
  response,
  imageWrite,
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

async function buildInlineImagePart(asset) {
  const buffer = await readFile(asset.absolutePath);
  const mimeType = asset.metadata?.mimeType ?? mimeFromExt(path.extname(asset.absolutePath));
  return {
    inlineData: {
      mimeType,
      data: buffer.toString('base64'),
    },
    mimeType,
    sizeBytes: buffer.byteLength,
    sha256: createHash('sha256').update(buffer).digest('hex'),
  };
}

function buildGeminiImagePayload({ brief, currentFrame, nextFrame, referenceMode, sceneContinuityContract, imageSize, aspectRatio, temperature, promptAppend, imagePromptOverride, useVertexImageConfig }) {
  const prompt = buildGeminiImagePrompt({ brief, referenceMode, sceneContinuityContract, promptAppend, imagePromptOverride });
  const parts = referenceMode === 'current-and-next'
    ? [currentFramePart(currentFrame), nextFramePart(nextFrame), { text: prompt }]
    : [currentFramePart(currentFrame), { text: prompt }];
  const imageConfig = {
    aspectRatio,
    imageSize,
  };
  return {
    contents: [
      {
        role: 'user',
        parts,
      },
    ],
    generationConfig: {
      temperature,
      responseModalities: ['TEXT', 'IMAGE'],
      ...(useVertexImageConfig
        ? { imageConfig }
        : { responseFormat: { image: imageConfig } }),
    },
  };
}



function buildActionOutcomeImagePrompt(value) {
  if (value !== 'picked-one-hawthorn') return '';
  return [
    'v2 尾帧主画面目标：请严格参考输入首帧的儿童绘本插画风格、全景仰视构图、高大山楂树、绿色山坡草地、小熊红围巾和小狐狸橙红色大尾巴。',
    '同一场景若干秒后，小狐狸已经通过一次轻快小跳摘到最低垂的一颗红色山楂。',
    '画面必须清楚看到：小狐狸一只爪子握着一颗刚摘下的红色山楂，身体处于刚跳起或刚落地的动态姿态；小熊在旁边惊喜前倾或抬爪回应。',
    '最低垂的果串上可以出现一颗刚被摘下的小空位，果串轻微晃动；其他果子、树枝、树干、树冠和草地结构保持原首帧稳定。',
    '不要表现为只是伸手、只是碰到、即将摘到或尚未摘下。',
  ].join('\n');
}

function buildActionOutcomePrompt(value) {
  if (!value) return '';
  if (value === 'picked-one-hawthorn') {
    return [
      'v2 动作结果修正（必须执行，覆盖旧的“尚未摘下/即将触碰”保守约束）：剧情因果要求小狐狸在本场景尾帧已经摘到一颗山楂，而不是只碰到、即将碰到或准备摘。',
      '尾帧必须清楚显示：小狐狸通过一次小跳或刚落地的动作完成摘取，一只爪子握着一颗红色山楂；最低垂的果串上出现一颗刚被摘下的空位或轻微摆动。',
      '小熊在旁边惊喜前倾或抬爪回应，强化“摘到了”的动作结果。',
      '物理可行性修正：不要降低剧情完成度；如果首帧距离较高，通过小狐狸跳起、摘最低垂的一颗、爪子闭合来完成，不要降低树枝、不要放大角色、不要改变树干和草地结构。',
      '禁止只表现“努力够”“即将触碰”“尚未摘下”。',
    ].join('\n');
  }
  return value;
}

function currentFramePart(frame) {
  return { inlineData: frame.inlineData };
}

function nextFramePart(frame) {
  return { inlineData: frame.inlineData };
}

function buildGeminiImagePrompt({ brief, referenceMode, sceneContinuityContract, promptAppend, imagePromptOverride }) {
  const referenceInstruction = referenceMode === 'current-and-next'
    ? '图2是下一场景首帧，只用于理解过渡方向；不要复制图2的构图、背景结构或固定物到当前尾帧。'
    : '下一场景只通过文字过渡意图参与；不要把下一场景的构图、背景结构或固定物混入当前尾帧。';
  const endFrame = brief.endFrameBrief ?? {};
  return [
    '任务：基于输入绘本首帧，生成当前故事片段的尾帧候选图。',
    '这是一张同一场景若干秒后的关键帧，不是新插图、不是下一场景、不是风格重绘。',
    '图1是当前场景首帧，必须作为唯一几何基准和主要角色一致性参考。',
    referenceInstruction,
    '请像“保持首帧结构的图像编辑”一样处理：锁定固定环境结构，只改变角色姿态、表情、视线和被剧情允许变化的局部。',
    imagePromptOverride || endFrame.promptForGeminiImagePro || endFrame.promptForWanImagePro || endFrame.imageGenerationPrompt,
    buildSceneContinuityPrompt(sceneContinuityContract),
    promptAppend,
    '负向约束：' + (endFrame.negativePrompt || '不要新增角色，不要改变构图，不要改变画风，不要生成文字、水印、字幕或 Logo。'),
    '保持儿童绘本插画风格、9:16 竖屏画幅、角色身份和当前场景环境一致。',
    '输出只需要图像；如果返回文本，只允许极短说明。',
  ].filter(Boolean).join('\n');
}

function buildSceneContinuityContract(brief, options = {}) {
  const contract = brief.sceneContinuityContract ?? {};
  const pickedOneHawthorn = options.actionOutcome === 'picked-one-hawthorn';
  const prohibitedStructuralChanges = mergeStringArrays([
    '不要新增、删除、移动或重绘当前场景中的固定环境结构',
    '不要为了让角色够到、拿到或接近目标而改变环境几何或固定物位置',
    pickedOneHawthorn
      ? '不要新增、移动或重绘动作目标所在的固定支撑结构；只允许最低垂的一颗山楂脱离果串'
      : '不要新增、移动或重绘动作目标所在的固定支撑结构；如果动作不可达，表现为接近但未触碰',
  ], [
    ...(contract.prohibitedStructuralChanges ?? []),
    ...(brief.endFrameBrief?.forbiddenChanges ?? []),
  ]).filter((item) => !(pickedOneHawthorn && /未触碰|尚未摘下|只是接近|接近但未/.test(item)));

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
    storyAuthorizedChanges: pickedOneHawthorn
      ? mergeStringArrays([
        '剧情因果明确授权：最低垂的一颗山楂可以被小狐狸摘下并握在爪中',
        '被摘下的那一颗山楂可以脱离果串，果串只允许轻微自然晃动',
      ], [])
      : normalizeStringArray(contract.storyAuthorizedChanges, brief.endFrameBrief?.allowedChanges ?? [
        '只有正文、画面描述或动作目标明确授权的可移动物体变化',
      ]),
    prohibitedStructuralChanges,
    actionFeasibilityAdjustment: pickedOneHawthorn
      ? '剧情因果要求小狐狸摘到一颗山楂；不要取消该结果。通过小狐狸小跳、摘最低垂的一颗、爪子闭合来完成，禁止降低树枝、放大角色或改变树干、树冠、草地等固定环境结构。'
      : (normalizeString(contract.actionFeasibilityAdjustment)
        || '如果首帧空间关系不支持动作完全完成，将动作改为努力接近、准备、伸手但未触碰或自然过渡，不要修改固定环境结构来让动作成立。'),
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
    '场景连续性契约（最高优先级，优先于动作完成）：',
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

function framePreview(asset, frame, usedAsImageReference) {
  return {
    usedAsImageReference,
    assetId: asset.id,
    fileName: asset.metadata.fileName,
    mimeType: frame.mimeType,
    sizeBytes: frame.sizeBytes,
    dimensions: asset.metadata.dimensions,
    inlineData: {
      mimeType: frame.mimeType,
      data: frame.inlineData.data,
    },
    sha256: frame.sha256,
  };
}

function extractFirstInlineImage(raw) {
  const candidates = raw?.candidates ?? [];
  for (const candidate of candidates) {
    for (const part of candidate?.content?.parts ?? []) {
      const inlineData = part.inlineData ?? part.inline_data;
      if (inlineData?.data) {
        return {
          mimeType: inlineData.mimeType ?? inlineData.mime_type ?? 'image/png',
          data: inlineData.data,
        };
      }
    }
  }
  return null;
}

async function writeInlineImage({ imagePart, localImageFile, prototypeImageFile }) {
  const buffer = Buffer.from(imagePart.data, 'base64');
  await mkdir(path.dirname(localImageFile), { recursive: true });
  await writeFile(localImageFile, buffer);
  await mkdir(path.dirname(prototypeImageFile), { recursive: true });
  await copyFile(localImageFile, prototypeImageFile);
  return {
    localImageFile,
    prototypeImageFile,
    mimeType: imagePart.mimeType,
    sizeBytes: buffer.byteLength,
    sha256: createHash('sha256').update(buffer).digest('hex'),
  };
}

function buildResult({ status, source, providerDescription, modelName, candidateId, outputStem, referenceMode, actionOutcome, promptAppend, sceneContinuityContract, currentFrame, nextFrame, smokeDir, prototypeImageSrc, localImageFile, response, imageWrite, startedAt, completedAt }) {
  return {
    schemaVersion: 'gemini-image-smoke-result/v1',
    status,
    subjectName: source.subjectName,
    keyframeRunId: source.keyframeRunId,
    sceneId: source.brief.sceneId,
    nextSceneId: source.brief.nextSceneId,
    providerId: 'gemini-native-image',
    modelName,
    backend: providerDescription.backend,
    authType: providerDescription.authType,
    location: providerDescription.location,
    candidateId,
    outputStem,
    referenceMode,
    actionOutcome: actionOutcome ?? null,
    promptAppend: promptAppend || null,
    sceneContinuityContract,
    imageSize,
    aspectRatio,
    startedAt,
    completedAt,
    responseMeta: response ? {
      status: response.status,
      usageMetadata: response.raw?.usageMetadata ?? null,
      finishReason: response.raw?.candidates?.[0]?.finishReason ?? null,
    } : null,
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
        inlineDataRedacted: true,
      },
      nextFrame: {
        fileName: source.nextAsset.metadata.fileName,
        mimeType: nextFrame.mimeType,
        sizeBytes: nextFrame.sizeBytes,
        sha256: nextFrame.sha256,
        inlineDataRedacted: true,
      },
    },
    output: {
      localImageFile: localImageFile ? path.relative(repoRoot, localImageFile) : null,
      prototypeImageSrc,
      mimeType: imageWrite?.mimeType ?? null,
      sizeBytes: imageWrite?.sizeBytes ?? null,
      sha256: imageWrite?.sha256 ?? null,
      inlineImageDataRedacted: Boolean(imageWrite),
    },
    artifacts: {
      smokeDir: path.relative(repoRoot, smokeDir),
      redactedRequest: path.relative(repoRoot, path.join(smokeDir, 'request.preview.redacted.json')),
      redactedResponse: response ? path.relative(repoRoot, path.join(smokeDir, 'response.redacted.json')) : null,
    },
  };
}

function redactGeminiImagePayload(value) {
  return redactSecrets(value);
}

function redactGeminiImageResponse(value) {
  return redactSecrets(value);
}

function redactSecrets(value) {
  if (Array.isArray(value)) return value.map(redactSecrets);
  if (!value || typeof value !== 'object') {
    if (typeof value === 'string') return redactString(value);
    return value;
  }
  return Object.fromEntries(Object.entries(value).map(([key, item]) => {
    if (/thoughtSignature/i.test(key)) return null;
    if (/authorization|api[_-]?key|token|secret|private_key/i.test(key)) return [key, '[REDACTED]'];
    if ((key === 'data' || key === 'Data') && typeof item === 'string' && item.length > 256) return [key, '[REDACTED_BASE64]'];
    return [key, redactSecrets(item)];
  }).filter(Boolean));
}

function redactString(value) {
  return String(value || '')
    .replace(/ya29\.[A-Za-z0-9._-]+/g, '[REDACTED_TOKEN]')
    .replace(/AIza[0-9A-Za-z_-]{20,}/g, '[REDACTED_API_KEY]')
    .replace(/-----BEGIN PRIVATE KEY-----[\s\S]*?-----END PRIVATE KEY-----/g, '[REDACTED_PRIVATE_KEY]');
}

async function writeSmokeResult({ smokeDir, result }) {
  await writeJson(path.join(smokeDir, 'smoke-result.json'), result);
}

async function writeJson(file, value) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, JSON.stringify(value, null, 2) + '\n', 'utf8');
}

function formatSummary(result) {
  return [
    `GEMINI_IMAGE_SMOKE status=${result.status}`,
    `  scene=${result.sceneId} next=${result.nextSceneId}`,
    `  model=${result.modelName} size=${result.imageSize} aspect=${result.aspectRatio}`,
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
