import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const harnessRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(harnessRoot, '..');
const defaultRunDir = path.join(harnessRoot, 'output/山楂树/story-keyframe-runs/live-story-keyframe-hawthorn-v1');
const defaultPrototypeFile = path.join(repoRoot, 'prototype/src/storyKeyframePreviewData.js');

const options = parseArgs(process.argv.slice(2));
const resultBundle = await readJson(path.join(options.runDir, 'story-keyframe-briefs.result.json'));
const manifest = await readJson(path.join(options.runDir, 'manifest.json'));
const rawRequest = await readJson(path.join(options.runDir, 'raw/story-keyframe-01.request.json'));
const request = rawRequest.request;
const imageSmokeResultFile = options.imageSmokeResult ?? path.join(options.runDir, 'wan-image-smoke', resultBundle.items[0]?.sceneId ?? 'scene_fb666028ee25', 'smoke-result.json');
const imageSmokeResult = await readOptionalJson(imageSmokeResultFile);

const items = resultBundle.items.map((item) => ({
  id: item.id,
  schemaVersion: item.schemaVersion,
  createdAt: item.createdAt,
  provider: item.provider,
  sceneId: item.sceneId,
  trackId: 'story',
  nextSceneId: item.nextSceneId,
  currentSceneDisplayName: item.currentSceneDisplayName,
  nextSceneDisplayName: item.nextSceneDisplayName,
  currentFirstFrame: {
    label: '当前首帧',
    image: '/assets/harness/hawthorn/story/' + request.currentScene.sourcePage.image,
    fileName: request.currentScene.sourcePage.image,
  },
  nextFirstFrame: {
    label: '下一场景参考',
    image: '/assets/harness/hawthorn/story/' + request.nextScene.sourcePage.image,
    fileName: request.nextScene.sourcePage.image,
  },
  storyActionPlan: {
    actionObjective: item.storyActionPlan.actionObjective,
    characterBeats: item.storyActionPlan.characterBeats,
    emotionShift: item.storyActionPlan.emotionShift,
    actionRisk: item.storyActionPlan.actionRisk,
  },
  sceneContinuityContract: normalizeSceneContinuityContract(item),
  endFrameBrief: {
    endFrameTitle: item.endFrameBrief.endFrameTitle,
    purpose: item.endFrameBrief.purpose,
    currentSceneCompletion: item.endFrameBrief.currentSceneCompletion,
    nextSceneBridge: item.endFrameBrief.nextSceneBridge,
    composition: item.endFrameBrief.composition,
    cameraFraming: item.endFrameBrief.cameraFraming,
    lightingColor: item.endFrameBrief.lightingColor,
    promptForWanImagePro: item.endFrameBrief.promptForWanImagePro,
    negativePrompt: item.endFrameBrief.negativePrompt,
    requiredVisibleElements: item.endFrameBrief.requiredVisibleElements,
    allowedChanges: item.endFrameBrief.allowedChanges,
    forbiddenChanges: item.endFrameBrief.forbiddenChanges,
    transitionNotes: item.endFrameBrief.transitionNotes,
  },
  transitionCheck: item.transitionCheck,
  endFrameCandidate: buildEndFrameCandidate({ item, imageSmokeResult, imageSmokeResultFile }),
  keyframeVideoPrompt: {
    firstLastFramePrompt: item.keyframeVideoPrompt.firstLastFramePrompt,
    negativePrompt: item.keyframeVideoPrompt.negativePrompt,
    durationSeconds: item.keyframeVideoPrompt.durationSeconds,
    aspectRatio: item.keyframeVideoPrompt.aspectRatio,
    frameBinding: item.keyframeVideoPrompt.frameBinding,
  },
  endFrameImageRequestPreview: buildEndFrameImageRequestPreview({
    item,
    imageSmokeResult,
    sceneContinuityContract: normalizeSceneContinuityContract(item),
  }),
}));

const data = {
  schemaVersion: 'story-keyframe-preview/v1',
  generatedAt: new Date().toISOString(),
  sourceRun: path.relative(repoRoot, options.runDir),
  provider: manifest.provider,
  count: items.length,
  items,
};

const file = '// Generated from StoryKeyframeBrief output. Do not edit by hand; run npm run build:story-keyframe-preview in mvp-harness.\n\nexport const storyKeyframePreviewData = ' + JSON.stringify(data, null, 2) + ';\n';
await mkdir(path.dirname(options.outFile), { recursive: true });
await writeFile(options.outFile, file, 'utf8');

console.log([
  'STORY_KEYFRAME_PREVIEW_BUILT',
  '  items=' + items.length,
  '  output=' + path.relative(repoRoot, options.outFile),
].join('\n'));

async function readJson(file) {
  return JSON.parse(await readFile(file, 'utf8'));
}

async function readOptionalJson(file) {
  try {
    return JSON.parse(await readFile(file, 'utf8'));
  } catch {
    return null;
  }
}

function normalizeSceneContinuityContract(item) {
  const contract = item.sceneContinuityContract ?? {};
  return {
    lockedSceneElements: mergeStringArrays([
      '当前首帧中的固定环境结构和主要空间布局',
      '大型固定物、背景轮廓、地面/天空/墙面等空间关系',
    ], contract.lockedSceneElements),
    naturalMotionElements: normalizeStringArray(contract.naturalMotionElements, [
      '光影、风、水波、云雾、叶片等轻微自然变化',
    ]),
    mutableSubjectElements: normalizeStringArray(contract.mutableSubjectElements, [
      '角色姿态、表情、视线、肢体和随身局部细节',
    ]),
    storyAuthorizedChanges: normalizeStringArray(contract.storyAuthorizedChanges, item.endFrameBrief?.allowedChanges ?? [
      '正文、画面描述或动作目标明确授权的可移动物体变化',
    ]),
    prohibitedStructuralChanges: mergeStringArrays([
      '不要新增、删除、移动或重绘当前场景中的固定环境结构',
      '不要为了让角色动作成立而改变环境几何或固定物位置',
      '不要新增、移动或重绘动作目标所在的固定支撑结构；如果动作不可达，表现为接近但未触碰',
    ], [
      ...(contract.prohibitedStructuralChanges ?? []),
      ...(item.endFrameBrief?.forbiddenChanges ?? []),
    ]),
    actionFeasibilityAdjustment: normalizeString(contract.actionFeasibilityAdjustment)
      || '如果首帧空间关系不支持动作完全完成，将动作改为努力接近、准备或未触碰的合理过渡。',
    nextSceneReferencePolicy: normalizeString(contract.nextSceneReferencePolicy)
      || '下一场景只用于理解剧情过渡，不作为当前尾帧的背景结构或构图参考。',
    reviewChecklist: normalizeStringArray(contract.reviewChecklist, [
      '固定环境结构是否仍与当前首帧一致',
      '角色动作是否在不改变场景几何的前提下成立',
      '尾帧是否仍属于当前场景',
    ]),
  };
}

function buildEndFrameImageRequestPreview({ item, imageSmokeResult, sceneContinuityContract }) {
  return {
    providerId: imageSmokeResult?.providerId ?? item.endFrameImageRequestPreview?.providerId ?? 'gemini-native-image',
    modelName: imageSmokeResult?.modelName ?? normalizeEndFrameImageModelName(item.endFrameImageRequestPreview?.modelName),
    status: item.endFrameImageRequestPreview?.status === 'pending_provider_doc'
      ? 'ready_for_generation'
      : (item.endFrameImageRequestPreview?.status ?? 'ready_for_generation'),
    inputRefs: item.endFrameImageRequestPreview?.inputRefs ?? ['current_first_frame'],
    referenceMode: item.endFrameImageRequestPreview?.referenceMode ?? 'current-only',
    prompt: item.endFrameImageRequestPreview?.prompt ?? item.endFrameBrief?.promptForWanImagePro ?? item.endFrameBrief?.imageGenerationPrompt,
    negativePrompt: item.endFrameImageRequestPreview?.negativePrompt ?? item.endFrameBrief?.negativePrompt,
    sceneContinuityContract: item.endFrameImageRequestPreview?.sceneContinuityContract ?? sceneContinuityContract,
  };
}

function normalizeStringArray(value, fallback) {
  const items = Array.isArray(value) ? value : [];
  const normalized = items.map((entry) => normalizeString(entry)).filter(Boolean);
  return normalized.length > 0 ? normalized : fallback.map((entry) => normalizeString(entry)).filter(Boolean);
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

function buildEndFrameCandidate({ item, imageSmokeResult, imageSmokeResultFile }) {
  if (
    imageSmokeResult?.status === 'SUCCEEDED'
    && imageSmokeResult.sceneId === item.sceneId
    && imageSmokeResult.sourceStoryKeyframeBriefId === item.id
    && imageSmokeResult.output?.prototypeImageSrc
  ) {
    return {
      status: 'generated',
      providerId: imageSmokeResult.providerId,
      modelName: imageSmokeResult.modelName,
      imageSrc: imageSmokeResult.output.prototypeImageSrc,
      sizeBytes: imageSmokeResult.output.sizeBytes,
      sha256: imageSmokeResult.output.sha256,
      generatedAt: imageSmokeResult.completedAt,
      sourceResultFile: path.relative(repoRoot, imageSmokeResultFile),
    };
  }
  return {
    status: 'pending',
    providerId: item.endFrameImageRequestPreview?.providerId ?? 'gemini-native-image',
    modelName: normalizeEndFrameImageModelName(item.endFrameImageRequestPreview?.modelName),
    imageSrc: null,
  };
}

function normalizeEndFrameImageModelName(modelName) {
  if (!modelName || modelName === 'WAN_IMAGE_PRO_MODEL_ID_REQUIRED') return 'gemini-3-pro-image-preview';
  return modelName;
}

function parseArgs(argv) {
  const options = {
    runDir: defaultRunDir,
    outFile: defaultPrototypeFile,
    imageSmokeResult: null,
  };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--run-dir') options.runDir = path.resolve(argv[++index]);
    else if (arg === '--out') options.outFile = path.resolve(argv[++index]);
    else if (arg === '--image-smoke-result') options.imageSmokeResult = path.resolve(argv[++index]);
    else if (arg.startsWith('--')) throw new Error('Unknown option ' + arg);
  }
  return options;
}

