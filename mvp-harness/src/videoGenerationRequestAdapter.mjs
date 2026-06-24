import { hashJson, stableId } from './ids.mjs';

export const defaultVideoModelProfile = {
  providerId: 'mock-video-provider',
  modelName: 'mock-image-to-video-v1',
  capability: 'image_to_video',
  supportedAspectRatios: ['9:16', '16:9', '1:1'],
  durationSeconds: { min: 4, max: 10, default: 8 },
  motionStrength: ['low', 'medium', 'high'],
  supportsNegativePrompt: true,
  supportsAudioReference: true,
  preserveInputImage: 'required',
  providerParams: { mode: 'snapshot_only' },
};

export function buildConfirmedPromptSnapshot(promptDraft, options = {}) {
  const now = options.now ?? new Date().toISOString();
  const allowDraft = options.allowDraft ?? false;
  if (!allowDraft && promptDraft.status !== 'confirmed') {
    throw new Error(`PromptDraft ${promptDraft.id} is not confirmed`);
  }

  const sourceRefs = normalizeSourceRefsFromPrompt(promptDraft);
  const promptBlocks = normalizePromptBlocks(promptDraft.blocks ?? promptDraft.promptBlocks ?? []);
  const videoParams = normalizeVideoParams(promptDraft);
  const fingerprint = hashJson({
    promptDraftId: promptDraft.id,
    version: promptDraft.version,
    positivePrompt: promptDraft.positivePrompt,
    negativePrompt: promptDraft.negativePrompt,
    motionIntent: promptDraft.motionIntent,
    motionPlan: promptDraft.motionPlan,
    videoParams,
    sourceRefs,
  });

  return {
    schemaVersion: 'confirmed-prompt-snapshot/v1',
    id: stableId('confirmed_prompt_snapshot', [promptDraft.id, promptDraft.version ?? 1, fingerprint]),
    createdAt: now,
    confirmedAt: options.confirmedAt ?? now,
    confirmedBy: options.confirmedBy ?? 'mvp-harness',
    status: 'confirmed',
    projectId: promptDraft.projectId ?? null,
    trackId: promptDraft.trackId,
    sceneId: promptDraft.sceneId,
    trackType: promptDraft.trackType ?? null,
    promptDraftId: promptDraft.id,
    promptDraftVersion: promptDraft.version ?? 1,
    sourceContextHash: promptDraft.sourceContextHash ?? null,
    templateId: promptDraft.templateId ?? null,
    templateVersion: promptDraft.templateVersion ?? null,
    trackPromptPlanId: promptDraft.trackPromptPlanId ?? sourceRefs.trackPromptPlanId ?? null,
    sceneTypeId: promptDraft.sceneTypeId ?? promptDraft.sceneType ?? null,
    sceneTypeLabel: promptDraft.sceneTypeLabel ?? null,
    motionIntent: promptDraft.motionIntent ?? 'stable_observation',
    motionPlan: normalizeMotionPlan(promptDraft.motionPlan),
    promptBlocks,
    positivePrompt: String(promptDraft.positivePrompt ?? '').trim(),
    negativePrompt: String(promptDraft.negativePrompt ?? '').trim(),
    videoParams,
    sourceRefs,
    inputImageAssetId: sourceRefs.imageAssetId,
    inputAudioAssetId: sourceRefs.audioAssetId ?? null,
    consistencyRefs: Array.isArray(promptDraft.consistencyRefs) ? promptDraft.consistencyRefs : [],
    generatedBy: promptDraft.generatedBy ?? null,
    modelUsed: promptDraft.modelUsed ?? null,
    warnings: Array.isArray(promptDraft.warnings) ? promptDraft.warnings : [],
    fingerprint,
  };
}

export function buildVideoGenerationRequest(confirmedPromptSnapshot, options = {}) {
  const providerProfile = { ...defaultVideoModelProfile, ...(options.providerProfile ?? {}) };
  const seed = options.seed ?? stableSeed(confirmedPromptSnapshot.id);
  const prompt = buildVideoPrompt(confirmedPromptSnapshot, { includeMotionPlan: true });
  const durationSeconds = clampDuration(confirmedPromptSnapshot.videoParams.durationSeconds, providerProfile.durationSeconds);
  const aspectRatio = confirmedPromptSnapshot.videoParams.aspectRatio ?? '9:16';
  const motionStrength = normalizeMotionStrength(confirmedPromptSnapshot.videoParams.motionStrength, providerProfile.motionStrength);

  const request = {
    schemaVersion: 'video-generation-request/v1',
    id: stableId('video_request', [confirmedPromptSnapshot.id, providerProfile.providerId, providerProfile.modelName]),
    providerId: providerProfile.providerId,
    modelName: providerProfile.modelName,
    capability: providerProfile.capability,
    sceneId: confirmedPromptSnapshot.sceneId,
    trackId: confirmedPromptSnapshot.trackId,
    promptDraftId: confirmedPromptSnapshot.promptDraftId,
    promptDraftVersion: confirmedPromptSnapshot.promptDraftVersion,
    confirmedPromptSnapshotId: confirmedPromptSnapshot.id,
    inputImageAssetId: confirmedPromptSnapshot.inputImageAssetId,
    inputAudioAssetId: confirmedPromptSnapshot.inputAudioAssetId || undefined,
    prompt,
    positivePrompt: confirmedPromptSnapshot.positivePrompt,
    negativePrompt: providerProfile.supportsNegativePrompt ? confirmedPromptSnapshot.negativePrompt : undefined,
    durationSeconds,
    aspectRatio,
    seed,
    motionIntent: confirmedPromptSnapshot.motionIntent,
    motionPlan: confirmedPromptSnapshot.motionPlan,
    motionStrength,
    cameraMotion: confirmedPromptSnapshot.videoParams.cameraMotion ?? extractBlockText(confirmedPromptSnapshot.promptBlocks, 'camera_motion') ?? 'fixed_or_slow_push',
    sourceRefs: confirmedPromptSnapshot.sourceRefs,
    safetyOptions: {
      childFriendly: true,
      noTextOverlay: true,
      preserveStyle: true,
      preserveComposition: true,
    },
    providerParams: {
      ...providerProfile.providerParams,
      preserveComposition: confirmedPromptSnapshot.videoParams.preserveComposition ?? true,
      audioDriven: Boolean(confirmedPromptSnapshot.videoParams.audioDriven),
    },
    metadata: {
      requestType: 'image_to_video_from_confirmed_prompt',
      sourceSnapshotId: confirmedPromptSnapshot.id,
      sourceSnapshotHash: confirmedPromptSnapshot.fingerprint,
      trackPromptPlanId: confirmedPromptSnapshot.trackPromptPlanId,
      templateId: confirmedPromptSnapshot.templateId,
      templateVersion: confirmedPromptSnapshot.templateVersion,
      sceneTypeId: confirmedPromptSnapshot.sceneTypeId,
      promptBlockIds: confirmedPromptSnapshot.promptBlocks.map((block) => block.id),
      generatedBy: confirmedPromptSnapshot.generatedBy,
      textModelUsed: confirmedPromptSnapshot.modelUsed,
    },
  };

  const validation = validateVideoGenerationRequest(request, providerProfile);
  return { request, validation };
}

export function buildVideoGenerationRequestsFromPromptDrafts(promptDrafts, options = {}) {
  const providerProfile = { ...defaultVideoModelProfile, ...(options.providerProfile ?? {}) };
  const allowDraft = options.allowDraft ?? false;
  const now = options.now ?? new Date().toISOString();
  const confirmedPromptSnapshots = [];
  const videoGenerationRequests = [];
  const validationReport = [];

  for (const promptDraft of promptDrafts) {
    if (!allowDraft && promptDraft.status !== 'confirmed') continue;
    const snapshot = buildConfirmedPromptSnapshot(promptDraft, {
      now,
      allowDraft,
      confirmedAt: options.confirmedAt ?? now,
      confirmedBy: options.confirmedBy,
    });
    const { request, validation } = buildVideoGenerationRequest(snapshot, {
      providerProfile,
      seed: options.seedBase == null ? undefined : options.seedBase + videoGenerationRequests.length,
    });
    confirmedPromptSnapshots.push(snapshot);
    videoGenerationRequests.push(request);
    validationReport.push({
      promptDraftId: promptDraft.id,
      sceneId: promptDraft.sceneId,
      requestId: request.id,
      ok: validation.ok,
      errors: validation.errors,
      warnings: validation.warnings,
    });
  }

  return {
    schemaVersion: 'video-generation-request-bundle/v1',
    generatedAt: now,
    providerProfile,
    counts: {
      inputPromptDrafts: promptDrafts.length,
      confirmedPromptSnapshots: confirmedPromptSnapshots.length,
      videoGenerationRequests: videoGenerationRequests.length,
      failedRequests: validationReport.filter((item) => !item.ok).length,
    },
    confirmedPromptSnapshots,
    videoGenerationRequests,
    validationReport,
  };
}

export function validateVideoGenerationRequest(request, providerProfile = defaultVideoModelProfile) {
  const errors = [];
  const warnings = [];
  const supportedAspectRatios = providerProfile.supportedAspectRatios ?? [];
  const supportedMotionStrength = providerProfile.motionStrength ?? [];

  if (request.schemaVersion !== 'video-generation-request/v1') errors.push('schemaVersion must be video-generation-request/v1');
  if (!request.id) errors.push('request id is required');
  if (!request.providerId) errors.push('providerId is required');
  if (!request.modelName) errors.push('modelName is required');
  if (!request.sceneId) errors.push('sceneId is required');
  if (!request.trackId) errors.push('trackId is required');
  if (!request.promptDraftId) errors.push('promptDraftId is required');
  if (!request.confirmedPromptSnapshotId) errors.push('confirmedPromptSnapshotId is required');
  if (!request.inputImageAssetId) errors.push('inputImageAssetId is required for image_to_video');
  if (!request.prompt || request.prompt.length < 40) errors.push('prompt is too short');
  if (!request.negativePrompt) warnings.push('negativePrompt is empty or unsupported by provider');
  if (!Array.isArray(request.motionPlan) || request.motionPlan.length < 3) errors.push('motionPlan must contain at least 3 steps');
  if (!request.motionIntent) errors.push('motionIntent is required');
  if (supportedAspectRatios.length > 0 && !supportedAspectRatios.includes(request.aspectRatio)) errors.push(`aspectRatio ${request.aspectRatio} is not supported`);
  if (supportedMotionStrength.length > 0 && !supportedMotionStrength.includes(request.motionStrength)) errors.push(`motionStrength ${request.motionStrength} is not supported`);
  if (providerProfile.preserveInputImage === 'required' && request.safetyOptions?.preserveComposition !== true) errors.push('preserveComposition safety option is required');
  if (!request.sourceRefs?.imageAssetId) errors.push('sourceRefs.imageAssetId is required');
  if (!request.metadata?.sourceSnapshotId) errors.push('metadata.sourceSnapshotId is required');
  if (!request.prompt.includes('动作时间线') && !request.prompt.includes('motionPlan')) warnings.push('prompt does not explicitly include motion timeline label');

  return { ok: errors.length === 0, errors, warnings };
}

function buildVideoPrompt(snapshot, options = {}) {
  const prompt = String(snapshot.positivePrompt ?? '').trim();
  if (!options.includeMotionPlan || !snapshot.motionPlan?.length) return prompt;
  const motionText = snapshot.motionPlan
    .map((step) => `${step.time}: ${step.action}；镜头：${step.camera}；环境：${step.environment}`)
    .join('\n');
  const hasMotionPlan = prompt.includes('动作时间线') || prompt.includes(motionText.slice(0, 24));
  return hasMotionPlan
    ? prompt
    : [prompt, `动态目的：${snapshot.motionIntent}`, `动作时间线：\n${motionText}`].filter(Boolean).join('\n');
}

function normalizeSourceRefsFromPrompt(promptDraft) {
  const sourceRefs = promptDraft.sourceRefs && typeof promptDraft.sourceRefs === 'object' ? promptDraft.sourceRefs : {};
  return {
    ...sourceRefs,
    imageAssetId: sourceRefs.imageAssetId ?? promptDraft.inputImageAssetId,
    audioAssetId: sourceRefs.audioAssetId ?? promptDraft.inputAudioAssetId ?? undefined,
    trackPromptPlanId: sourceRefs.trackPromptPlanId ?? promptDraft.trackPromptPlanId ?? undefined,
  };
}

function normalizePromptBlocks(blocks) {
  return (blocks ?? []).map((block) => ({
    id: block.id,
    label: block.label ?? block.id,
    blockType: block.blockType ?? block.type ?? null,
    required: block.required ?? true,
    editable: block.editable ?? true,
    text: block.text ?? block.content ?? '',
  }));
}

function normalizeMotionPlan(motionPlan) {
  return (motionPlan ?? []).map((step) => ({
    time: String(step.time ?? '').trim(),
    action: String(step.action ?? '').trim(),
    camera: String(step.camera ?? '').trim(),
    environment: String(step.environment ?? '').trim(),
  })).filter((step) => step.time && step.action && step.camera && step.environment);
}

function normalizeVideoParams(promptDraft) {
  const videoParams = promptDraft.videoParams ?? {};
  return {
    aspectRatio: videoParams.aspectRatio ?? promptDraft.aspectRatio ?? '9:16',
    durationSeconds: videoParams.durationSeconds ?? promptDraft.durationSeconds ?? 8,
    motionStrength: videoParams.motionStrength ?? 'medium',
    cameraMotion: videoParams.cameraMotion ?? extractBlockText(promptDraft.blocks ?? promptDraft.promptBlocks ?? [], 'camera_motion') ?? 'fixed_or_slow_push',
    preserveComposition: videoParams.preserveComposition ?? true,
    audioDriven: videoParams.audioDriven ?? false,
  };
}

function extractBlockText(blocks, id) {
  const block = (blocks ?? []).find((item) => item.id === id);
  return block?.text ?? block?.content ?? null;
}

function clampDuration(value, policy = {}) {
  const duration = Number(value ?? policy.default ?? 8);
  if (Number.isFinite(policy.min) && duration < policy.min) return policy.min;
  if (Number.isFinite(policy.max) && duration > policy.max) return policy.max;
  return Number.isFinite(duration) ? duration : (policy.default ?? 8);
}

function normalizeMotionStrength(value, supported = []) {
  if (supported.includes(value)) return value;
  if (supported.includes('medium')) return 'medium';
  return supported[0] ?? 'medium';
}

function stableSeed(value) {
  const hash = hashJson(value, 8);
  return Number.parseInt(hash, 16) % 1000000;
}
