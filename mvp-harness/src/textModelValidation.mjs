import { hashJson, stableId } from './ids.mjs';
import {
  motionIntentTaxonomy,
  sceneTypeMotionIntentDefaults,
  validatePromptDraftResultShape,
  validateTrackPromptPlanResultShape,
} from './textModelContract.mjs';

export const scienceSceneTypes = [
  'science_establishing',
  'science_observation',
  'science_close_up',
  'science_process',
  'science_comparison',
  'science_summary',
];

export const storySceneTypes = [
  'story_establishing',
  'story_character_action',
  'story_emotion',
  'story_transition',
  'story_reveal',
  'story_ending',
];

export const allowedSceneTypes = [...scienceSceneTypes, ...storySceneTypes];
export const allowedMotionIntents = motionIntentTaxonomy;

const negativePromptMustMention = [
  { id: 'no_new_character', patterns: ['新增', '新角色', '额外角色'] },
  { id: 'preserve_composition', patterns: ['构图', '原图'] },
  { id: 'preserve_style', patterns: ['画风', '风格'] },
  { id: 'no_text_or_watermark', patterns: ['文字', '字幕', '水印', 'Logo'] },
  { id: 'no_subject_drift', patterns: ['漂移', '变形', '闪烁', '融化'] },
];

export function validateTrackPromptPlanResult(result, request) {
  const base = validateTrackPromptPlanResultShape(result, request);
  const errors = [...base.errors];
  const warnings = [];

  for (const field of ['trackType', 'trackTitle', 'trackSummary', 'structure', 'globalStyleNotes', 'continuityNotes']) {
    if (result?.[field] === undefined || result?.[field] === null || result?.[field] === '') errors.push(`missing top-level ${field}`);
  }
  if (result?.trackType && result.trackType !== request.trackSourceCorpus.trackType) errors.push('trackType must match request trackSourceCorpus.trackType');

  const inputPages = new Map(request.trackSourceCorpus.pages.map((page) => [page.sceneId, page]));
  const seenOrders = new Set();
  for (const pagePlan of result?.pagePlans ?? []) {
    const inputPage = inputPages.get(pagePlan.sceneId);
    if (!inputPage) continue;
    if (seenOrders.has(pagePlan.order)) errors.push(`duplicate pagePlan order ${pagePlan.order}`);
    seenOrders.add(pagePlan.order);
    if (pagePlan.order !== inputPage.order) errors.push(`pagePlan ${pagePlan.sceneId} order must match input page order`);

    const sceneType = pagePlan.suggestedSceneType || pagePlan.recommendedSceneType;
    if (!allowedSceneTypes.includes(sceneType)) errors.push(`pagePlan ${pagePlan.sceneId} has unsupported sceneType ${sceneType}`);
    if (request.trackSourceCorpus.trackType === 'science' && !scienceSceneTypes.includes(sceneType)) errors.push(`science pagePlan ${pagePlan.sceneId} cannot use story sceneType ${sceneType}`);
    if (request.trackSourceCorpus.trackType === 'story' && !storySceneTypes.includes(sceneType)) errors.push(`story pagePlan ${pagePlan.sceneId} cannot use science sceneType ${sceneType}`);

    const displayName = String(pagePlan.sceneDisplayName || '').trim();
    const inputText = normalizeText(inputPage.text);
    if (displayName.length > 18) warnings.push(`pagePlan ${pagePlan.sceneId} sceneDisplayName is long`);
    if (displayName && inputText.includes(normalizeText(displayName)) && normalizeText(displayName).length > 16) {
      errors.push(`pagePlan ${pagePlan.sceneId} sceneDisplayName appears copied from page text`);
    }
    if (normalizeText(displayName) === inputText.slice(0, normalizeText(displayName).length)) {
      errors.push(`pagePlan ${pagePlan.sceneId} sceneDisplayName must not be a direct page-text prefix`);
    }
  }

  return { ok: errors.length === 0, errors, warnings };
}

export function validatePromptDraftResult(result, request) {
  if (result && typeof result === 'object') {
    result.sourceRefs = normalizeSourceRefs(result.sourceRefs, request);
  }

  const base = validatePromptDraftResultShape(result, request);
  const errors = [...base.errors];
  const warnings = [];

  if (!allowedSceneTypes.includes(result?.sceneType)) errors.push(`unsupported sceneType ${result?.sceneType}`);
  if (!allowedMotionIntents.includes(result?.motionIntent)) errors.push(`unsupported motionIntent ${result?.motionIntent}`);

  const defaultMotionIntent = request.sceneTypeRuleSnapshot?.defaultMotionIntent ?? defaultMotionIntentForSceneType(result?.sceneType, request.track.trackType);
  if (result?.motionIntent && result.motionIntent !== defaultMotionIntent) {
    warnings.push(`motionIntent ${result.motionIntent} differs from default ${defaultMotionIntent}`);
  }

  if (!Array.isArray(result?.motionPlan) || result.motionPlan.length < 3) {
    errors.push('motionPlan must contain at least 3 timed steps');
  }
  for (const [index, step] of (result?.motionPlan ?? []).entries()) {
    for (const field of ['time', 'action', 'camera', 'environment']) {
      if (!step?.[field]) errors.push(`motionPlan step ${index + 1} missing ${field}`);
    }
    if (step?.action && !/(抬|走|跑|转|看|探|伸|拿|摘|制作|靠近|远离|眨|笑|指|移动|观察|显现|变化|飘|落|摇|跟随|推进|上移|平移)/.test(String(step.action))) {
      warnings.push(`motionPlan step ${index + 1} action may be too static`);
    }
  }

  const blockIds = new Set((result?.promptBlocks ?? []).map((block) => block.id));
  for (const blockId of request.promptTemplateSnapshot.requiredBlocks) {
    if (!blockIds.has(blockId)) errors.push(`missing required promptBlock ${blockId}`);
  }
  for (const block of result?.promptBlocks ?? []) {
    if (!block.content || typeof block.content !== 'string') errors.push(`promptBlock ${block.id ?? '?'} content is required`);
  }

  const negativePrompt = String(result?.negativePrompt || '');
  for (const rule of negativePromptMustMention) {
    if (!rule.patterns.some((pattern) => negativePrompt.includes(pattern))) errors.push(`negativePrompt missing rule ${rule.id}`);
  }

  if (typeof result?.positivePrompt === 'string') {
    if (result.positivePrompt.length < 120) warnings.push('positivePrompt is short');
    if (!/(动作|抬|走|跑|转|看|探|伸|拿|摘|制作|靠近|远离|眨|笑|指|移动|观察|显现|变化|镜头|推进|平移|上移|跟随)/.test(result.positivePrompt)) {
      warnings.push('positivePrompt may not describe visible video action clearly');
    }
  }

  const confirmedIds = new Set((request.confirmedConsistencyAssets ?? []).map((asset) => asset.id));
  for (const ref of result?.consistencyRefs ?? []) {
    const refId = typeof ref === 'string' ? ref : ref.id;
    if (refId && !confirmedIds.has(refId)) errors.push(`consistencyRef ${refId} is not a confirmed asset`);
  }

  if (result?.sourceRefs) {
    if (result.sourceRefs.audioAssetId && result.sourceRefs.audioAssetId !== request.source.narrationAudioAssetId) errors.push('sourceRefs.audioAssetId must match request narration audio');
    if (result.sourceRefs.trackPromptPlanId && result.sourceRefs.trackPromptPlanId !== request.trackPromptPlan?.trackPromptPlanId) errors.push('sourceRefs.trackPromptPlanId must match request trackPromptPlan');
  }

  return { ok: errors.length === 0, errors, warnings };
}

export function normalizeTrackPromptPlanResult(result, request, { providerId, modelName, createdAt }) {
  const trackType = request.trackSourceCorpus.trackType;
  return {
    id: stableId('track_prompt_plan', [request.trackSourceCorpus.trackId, providerId, modelName, request.requestId]),
    trackSourceCorpusId: request.trackSourceCorpus.id,
    projectId: request.trackSourceCorpus.projectId,
    trackId: request.trackSourceCorpus.trackId,
    trackType,
    generatedBy: providerId,
    modelUsed: modelName,
    status: 'generated',
    sourceRequestId: request.requestId,
    sourceResultHash: hashJson(result),
    trackTitle: result.trackTitle,
    trackSummary: result.trackSummary,
    narrativeOrKnowledgeArc: result.structure,
    globalStyleNotes: result.globalStyleNotes,
    continuityNotes: result.continuityNotes,
    consistencyHints: normalizeHints(result),
    pagePlans: (result.pagePlans ?? []).map((pagePlan) => normalizePagePlan(pagePlan, trackType)),
    rawResult: result,
    createdAt,
  };
}

export function normalizePromptDraftResult(result, request, { providerId, modelName, createdAt }) {
  const sceneTypeId = result.sceneType;
  return {
    id: stableId('prompt_draft', [request.scene.sceneId, sceneTypeId, providerId, modelName, request.requestId]),
    sceneId: result.sceneId,
    trackId: result.trackId,
    trackType: request.track.trackType,
    trackPromptPlanId: request.trackPromptPlan?.trackPromptPlanId ?? null,
    version: 1,
    status: 'draft',
    sourceContextHash: hashJson(request),
    templateId: request.promptTemplateSnapshot.templateId,
    templateVersion: request.promptTemplateSnapshot.templateVersion,
    sceneTypeId,
    sceneTypeLabel: sceneTypeLabel(sceneTypeId),
    motionIntent: result.motionIntent ?? defaultMotionIntentForSceneType(sceneTypeId, request.track.trackType),
    motionPlan: normalizeMotionPlan(result.motionPlan, request),
    display: buildPromptDraftDisplay(request),
    generatedBy: providerId,
    modelUsed: modelName,
    blocks: (result.promptBlocks ?? []).map((block) => ({
      id: block.id,
      label: block.label,
      blockType: block.blockType ?? block.id,
      required: true,
      editable: true,
      text: block.content,
    })),
    positivePrompt: result.positivePrompt,
    negativePrompt: result.negativePrompt,
    durationSeconds: result.videoParams?.durationSeconds ?? request.scene.durationTarget,
    aspectRatio: result.videoParams?.aspectRatio ?? request.project.aspectRatio,
    videoParams: result.videoParams,
    consistencyRefs: result.consistencyRefs ?? [],
    sourceRefs: normalizeSourceRefs(result.sourceRefs, request),
    validationHints: result.validationHints ?? [],
    riskNotes: result.riskNotes ?? [],
    inputImageAssetId: request.source.referenceImageAssetId,
    inputAudioAssetId: request.source.narrationAudioAssetId,
    rawResult: result,
    createdAt,
    updatedAt: createdAt,
  };
}

export function buildRepairMessages({ taskLabel, originalMessages, rawText, validationErrors, outputSchema }) {
  const originalUser = originalMessages.find((message) => message.role === 'user')?.content ?? '';
  const originalSystem = originalMessages.find((message) => message.role === 'system')?.content ?? '';
  return [
    {
      role: 'system',
      content: [
        originalSystem,
        '',
        '现在你需要修复上一次输出。必须只返回一个合法 JSON 对象，不要解释，不要 Markdown。',
      ].join('\n'),
    },
    {
      role: 'user',
      content: [
        `任务：${taskLabel}`,
        '',
        '原始任务输入：',
        originalUser,
        '',
        '上一次输出：',
        truncate(rawText, 12000),
        '',
        '校验错误：',
        JSON.stringify(validationErrors, null, 2),
        '',
        '目标输出 schema：',
        JSON.stringify(outputSchema, null, 2),
        '',
        '请修复并重新输出完整 JSON。',
      ].join('\n'),
    },
  ];
}

function normalizeMotionPlan(motionPlan, request) {
  if (Array.isArray(motionPlan) && motionPlan.length > 0) {
    return motionPlan.map((step, index) => ({
      time: step.time ?? `${index * 2}-${Math.min((index + 1) * 2, request.scene.durationTarget ?? 8)}s`,
      action: step.action ?? step.subjectAction ?? '保持输入图事实，进行可控动作。',
      camera: step.camera ?? step.cameraMotion ?? request.sceneTypeRuleSnapshot?.cameraPolicy ?? '镜头稳定。',
      environment: step.environment ?? step.environmentMotion ?? '环境保持绘本风格并有自然变化。',
    }));
  }

  return [
    { time: '0-2s', action: request.scene.scriptText, camera: '建立本页原始构图和主体关系。', environment: '保持绘本画风和自然光线。' },
    { time: '2-5s', action: request.track.trackType === 'story' ? '角色根据正文做清楚、温和的动作或表情反应。' : '镜头引导观察本页知识点或结构。', camera: '缓慢推进或跟随视线到关键对象。', environment: '允许树叶、光影、果实或局部元素自然变化。' },
    { time: '5-8s', action: '动作收束，保持主体身份、构图和风格稳定。', camera: '镜头停稳在关键对象或角色关系上。', environment: '环境动态减弱，画面自然结束。' },
  ];
}

function defaultMotionIntentForSceneType(sceneTypeId, trackType) {
  if (sceneTypeMotionIntentDefaults[sceneTypeId]) return sceneTypeMotionIntentDefaults[sceneTypeId];
  return trackType === 'science' ? 'stable_observation' : 'character_action';
}

function normalizeSourceRefs(sourceRefs, request) {
  const imageAssetId = request.source.referenceImageAssetId;
  const audioAssetId = request.source.narrationAudioAssetId;
  const trackPromptPlanId = request.trackPromptPlan?.trackPromptPlanId ?? null;

  if (Array.isArray(sourceRefs)) {
    return {
      imageAssetId: sourceRefs.includes(imageAssetId) ? imageAssetId : sourceRefs[0],
      audioAssetId: sourceRefs.includes(audioAssetId) ? audioAssetId : sourceRefs[1],
      ...(trackPromptPlanId ? { trackPromptPlanId } : {}),
    };
  }

  if (!sourceRefs || typeof sourceRefs !== 'object') {
    return {
      imageAssetId,
      audioAssetId,
      ...(trackPromptPlanId ? { trackPromptPlanId } : {}),
    };
  }

  return {
    ...sourceRefs,
    imageAssetId: sourceRefs.imageAssetId ?? sourceRefs.referenceImageAssetId ?? sourceRefs.inputImageAssetId ?? imageAssetId,
    audioAssetId: sourceRefs.audioAssetId ?? sourceRefs.narrationAudioAssetId ?? sourceRefs.inputAudioAssetId ?? audioAssetId,
    ...(trackPromptPlanId ? { trackPromptPlanId: sourceRefs.trackPromptPlanId ?? trackPromptPlanId } : {}),
  };
}

function normalizePagePlan(pagePlan, trackType) {
  const sceneType = pagePlan.suggestedSceneType || pagePlan.recommendedSceneType;
  return {
    ...pagePlan,
    recommendedSceneType: sceneType,
    suggestedSceneType: sceneType,
    sceneTypeLabel: pagePlan.sceneTypeLabel ?? sceneTypeLabel(sceneType),
    visualAnchors: pagePlan.visualAnchors ?? inferVisualAnchors(pagePlan),
    motionIntent: pagePlan.motionIntent ?? defaultMotionIntentForSceneType(sceneType, trackType),
    motionFocus: pagePlan.motionFocus ?? pagePlan.shotGoal ?? defaultMotionFocus(trackType),
    durationPlan: pagePlan.durationPlan ?? { seconds: 8, reason: '默认图生视频片段时长' },
    riskNotes: pagePlan.riskNotes ?? [],
    possibleConflicts: pagePlan.possibleConflicts ?? [],
  };
}

function buildPromptDraftDisplay(request) {
  const pagePlan = request.trackPromptPlan?.pagePlan;
  if (!pagePlan) return null;
  return {
    sceneDisplayName: pagePlan.sceneDisplayName,
    sceneOneLineSummary: pagePlan.sceneOneLineSummary,
    sourceTextSummary: pagePlan.sourceTextSummary,
    visualBrief: pagePlan.visualBrief,
    knowledgePoint: pagePlan.knowledgePoint ?? null,
    storyBeat: pagePlan.storyBeat ?? null,
    shotGoal: pagePlan.shotGoal,
    reviewFocus: pagePlan.reviewFocus,
    durationPlan: pagePlan.durationPlan,
  };
}

function normalizeHints(result) {
  const hints = [];
  for (const value of [result.globalStyleNotes, result.continuityNotes]) {
    if (Array.isArray(value)) hints.push(...value);
    else if (value) hints.push(value);
  }
  return [...new Set(hints.map((item) => String(item).trim()).filter(Boolean))];
}

function inferVisualAnchors(pagePlan) {
  return [pagePlan.visualBrief, pagePlan.sourceTextSummary, pagePlan.knowledgePoint, pagePlan.storyBeat]
    .filter(Boolean)
    .map((item) => String(item).slice(0, 32));
}

function defaultMotionFocus(trackType) {
  return trackType === 'science'
    ? '根据分镜类型选择观察路径、结构显现或过程动作，保证知识点清楚。'
    : '让角色产生清楚的动作、视线或表情变化来推进剧情，同时保持角色身份和场景关系。';
}

function sceneTypeLabel(sceneType) {
  const map = {
    science_establishing: '主体介绍',
    science_observation: '结构观察',
    science_close_up: '细节特写',
    science_process: '过程演示',
    science_comparison: '对比观察',
    science_summary: '知识总结',
    story_establishing: '开场建立',
    story_character_action: '角色行动',
    story_emotion: '情绪转折',
    story_transition: '过渡镜头',
    story_reveal: '发现时刻',
    story_ending: '结尾收束',
  };
  return map[sceneType] ?? '普通镜头';
}

function normalizeText(value) {
  return String(value || '').replace(/\s+/g, '').replace(/[，。！？、,.!?]/g, '');
}

function truncate(value, limit) {
  const text = String(value || '');
  return text.length > limit ? `${text.slice(0, limit)}\n...[truncated]` : text;
}
