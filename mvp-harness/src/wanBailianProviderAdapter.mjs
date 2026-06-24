import { stableId } from './ids.mjs';

export const defaultWanBailianProfile = {
  providerId: 'aliyun-bailian-wan',
  modelName: 'wan2.7-i2v-2026-04-25',
  capability: 'image_to_video',
  endpoint: 'https://dashscope.aliyuncs.com/api/v1/services/aigc/video-generation/video-synthesis',
  taskEndpointBase: 'https://dashscope.aliyuncs.com/api/v1/tasks',
  transport: 'async_task',
  payloadVersion: 'wan-bailian-i2v/v1',
  docsUrl: 'https://bailian.console.aliyun.com/cn-beijing?tab=api#/api/?type=model&url=3025059',
  supportedAspectRatios: ['9:16', '16:9', '1:1'],
  supportedResolutions: ['720P', '1080P'],
  resolution: '720P',
  durationSeconds: { min: 2, max: 15, default: 8 },
  supportsNegativePrompt: true,
  supportsDrivingAudio: true,
  requiresFirstFrameMedia: true,
  promptExtend: false,
  watermark: false,
  fieldVerificationStatus: 'verified_from_local_wan2_7_doc',
};

export function buildWanBailianPayload(videoGenerationRequest, options = {}) {
  const now = options.now ?? new Date().toISOString();
  const profile = {
    ...defaultWanBailianProfile,
    ...(options.providerProfile ?? {}),
  };
  const imageBinding = resolveImageBinding(videoGenerationRequest, options);
  const lastFrameBinding = resolveLastFrameBinding(videoGenerationRequest, options);
  const audioBinding = resolveAudioBinding(videoGenerationRequest, options);
  const prompt = buildWanPrompt(videoGenerationRequest, options);
  const media = buildMediaList({ imageBinding, lastFrameBinding, audioBinding });
  const payload = removeUndefined({
    model: profile.modelName,
    input: removeUndefined({
      prompt,
      negative_prompt: profile.supportsNegativePrompt ? videoGenerationRequest.negativePrompt : undefined,
      media,
    }),
    parameters: removeUndefined({
      resolution: profile.resolution,
      duration: videoGenerationRequest.durationSeconds ?? profile.durationSeconds.default,
      prompt_extend: profile.promptExtend,
      watermark: profile.watermark,
      seed: videoGenerationRequest.seed,
    }),
  });
  const validation = validateWanBailianPayloadPreview({
    payload,
    profile,
    videoGenerationRequest,
    imageBinding,
    lastFrameBinding,
    audioBinding,
  });

  return {
    schemaVersion: 'wan-bailian-payload-preview/v1',
    id: stableId('wan_payload_preview', [videoGenerationRequest.id, profile.providerId, profile.modelName, imageBinding.url, lastFrameBinding.url ?? 'no_last_frame', audioBinding.url ?? 'no_audio']),
    createdAt: now,
    providerId: profile.providerId,
    modelName: profile.modelName,
    capability: videoGenerationRequest.capability ?? profile.capability,
    transport: profile.transport,
    payloadVersion: profile.payloadVersion,
    sourceVideoGenerationRequestId: videoGenerationRequest.id,
    sceneId: videoGenerationRequest.sceneId,
    trackId: videoGenerationRequest.trackId,
    promptDraftId: videoGenerationRequest.promptDraftId,
    confirmedPromptSnapshotId: videoGenerationRequest.confirmedPromptSnapshotId,
    endpoint: profile.endpoint,
    taskEndpoint: profile.taskEndpointBase + '/{task_id}',
    httpRequestPreview: {
      method: 'POST',
      endpoint: profile.endpoint,
      headers: {
        Authorization: 'Bearer ${BAILIAN_API_KEY}',
        'Content-Type': 'application/json',
        'X-DashScope-Async': 'enable',
      },
      body: payload,
    },
    payload,
    assetBinding: {
      inputImageAssetId: videoGenerationRequest.inputImageAssetId,
      firstFrameUrl: imageBinding.url,
      firstFrameProvided: imageBinding.provided,
      firstFrameRequiresBinding: imageBinding.requiresBinding,
      lastFrameImageAssetId: videoGenerationRequest.lastFrameImageAssetId ?? videoGenerationRequest.sourceRefs?.lastFrameImageAssetId ?? null,
      lastFrameUrl: lastFrameBinding.url,
      lastFrameProvided: lastFrameBinding.provided,
      lastFrameRequiresBinding: lastFrameBinding.requiresBinding,
      inputAudioAssetId: videoGenerationRequest.inputAudioAssetId ?? null,
      drivingAudioUrl: audioBinding.url,
      drivingAudioProvided: audioBinding.provided,
      drivingAudioRequiresBinding: audioBinding.requiresBinding,
      audioHandling: audioBinding.provided
        ? 'sent_as_driving_audio'
        : 'retained_for_later_edit_or_export_not_sent_by_default',
    },
    providerMapping: {
      prompt: 'VideoGenerationRequest.prompt with first-frame preservation prefix',
      image: 'VideoGenerationRequest.inputImageAssetId -> public/oss/base64 URL -> input.media[{type:first_frame,url}]',
      lastFrame: 'optional VideoGenerationRequest.lastFrameImageAssetId/sourceRefs.lastFrameImageUrl -> input.media[{type:last_frame,url}]',
      negativePrompt: 'VideoGenerationRequest.negativePrompt -> input.negative_prompt',
      resolution: 'Target Wan profile -> parameters.resolution',
      duration: 'VideoGenerationRequest.durationSeconds -> parameters.duration',
      seed: 'VideoGenerationRequest.seed -> parameters.seed',
      audio: 'optional audio URL -> input.media[{type:driving_audio,url}]; local narration asset is not sent unless a URL is bound',
    },
    validation,
    metadata: {
      localOnly: true,
      dryRun: true,
      docsUrl: profile.docsUrl,
      fieldVerificationStatus: profile.fieldVerificationStatus,
      docsNeedVerification: false,
      sourceSnapshotHash: videoGenerationRequest.metadata?.sourceSnapshotHash ?? null,
      textModelUsed: videoGenerationRequest.metadata?.textModelUsed ?? null,
      requestType: 'wan_bailian_i2v_payload_preview',
    },
  };
}

export function validateWanBailianPayloadPreview({ payload, profile, videoGenerationRequest, imageBinding, lastFrameBinding, audioBinding }) {
  const errors = [];
  const warnings = [];

  if (!videoGenerationRequest?.id) errors.push('source video generation request id is required');
  if (!['image_to_video', 'first_last_frame_video'].includes(videoGenerationRequest?.capability)) errors.push('source request capability must be image_to_video or first_last_frame_video');
  if (!payload?.model) errors.push('payload.model is required');
  if (payload?.model !== profile.modelName) errors.push('payload.model must match Wan profile modelName');
  if (!payload?.input?.prompt || payload.input.prompt.length < 80) errors.push('input.prompt is missing or too short');
  if (payload?.input?.prompt?.length > 5000) errors.push('input.prompt must be 5000 characters or fewer');
  if (payload?.input?.negative_prompt?.length > 500) errors.push('input.negative_prompt must be 500 characters or fewer');
  if (!Array.isArray(payload?.input?.media)) errors.push('input.media is required');
  if (!payload?.input?.media?.some((item) => item.type === 'first_frame' && item.url)) errors.push('input.media must include first_frame url');
  if (videoGenerationRequest?.capability === 'first_last_frame_video' && !payload?.input?.media?.some((item) => item.type === 'last_frame' && item.url)) errors.push('input.media must include last_frame url for first_last_frame_video');
  if (!payload?.parameters?.resolution) errors.push('parameters.resolution is required');
  if (!profile.supportedResolutions.includes(payload?.parameters?.resolution)) errors.push('resolution ' + payload?.parameters?.resolution + ' is not supported');
  if (!Number.isFinite(Number(payload?.parameters?.duration))) errors.push('parameters.duration must be numeric');
  if (!profile.supportedAspectRatios.includes(videoGenerationRequest.aspectRatio)) {
    warnings.push('aspectRatio ' + videoGenerationRequest.aspectRatio + ' is not passed directly; Wan keeps output close to first frame aspect ratio');
  }

  const duration = Number(payload?.parameters?.duration);
  const durationPolicy = profile.durationSeconds ?? {};
  if (Number.isFinite(durationPolicy.min) && duration < durationPolicy.min) {
    errors.push('duration ' + duration + ' is below current Wan minimum ' + durationPolicy.min);
  }
  if (Number.isFinite(durationPolicy.max) && duration > durationPolicy.max) {
    errors.push('duration ' + duration + ' is above current Wan maximum ' + durationPolicy.max);
  }
  if (!payload?.input?.negative_prompt) warnings.push('negative_prompt is empty or disabled');
  if (imageBinding.requiresBinding) warnings.push('first_frame still needs public URL, OSS URL, or base64 binding before live call');
  if (lastFrameBinding.requiresBinding) warnings.push('last_frame still needs public URL, OSS URL, or base64 binding before live call');
  if (videoGenerationRequest.inputAudioAssetId && !audioBinding.provided) warnings.push('audio asset is retained for later edit/export, but not sent as driving_audio without an audio URL');
  if (audioBinding.requiresBinding) warnings.push('driving_audio asset exists but still needs public URL or OSS URL before it can be sent');

  return { ok: errors.length === 0, errors, warnings };
}

function resolveImageBinding(videoGenerationRequest, options) {
  const assetId = videoGenerationRequest.inputImageAssetId;
  const explicitUrl = options.imageUrl ?? options.assetUrlMap?.[assetId] ?? videoGenerationRequest.sourceRefs?.imageUrl;
  if (explicitUrl) {
    return { assetId, url: explicitUrl, provided: true, requiresBinding: false };
  }
  return {
    assetId,
    url: 'UPLOAD_REQUIRED:' + assetId,
    provided: false,
    requiresBinding: true,
  };
}

function resolveLastFrameBinding(videoGenerationRequest, options) {
  const assetId = videoGenerationRequest.lastFrameImageAssetId ?? videoGenerationRequest.sourceRefs?.lastFrameImageAssetId ?? null;
  const explicitUrl = options.lastFrameUrl ?? (assetId ? options.assetUrlMap?.[assetId] : undefined) ?? videoGenerationRequest.sourceRefs?.lastFrameImageUrl;
  if (explicitUrl) {
    return { assetId, url: explicitUrl, provided: true, requiresBinding: false };
  }
  if (videoGenerationRequest.capability === 'first_last_frame_video') {
    return {
      assetId,
      url: 'UPLOAD_REQUIRED:last_frame' + (assetId ? ':' + assetId : ''),
      provided: false,
      requiresBinding: true,
    };
  }
  return { assetId, url: undefined, provided: false, requiresBinding: false };
}

function resolveAudioBinding(videoGenerationRequest, options) {
  const assetId = videoGenerationRequest.inputAudioAssetId;
  if (!assetId) {
    return { assetId: null, url: undefined, provided: false, requiresBinding: false };
  }
  const explicitUrl = options.audioUrl ?? options.assetUrlMap?.[assetId] ?? videoGenerationRequest.sourceRefs?.audioUrl;
  if (explicitUrl) {
    return { assetId, url: explicitUrl, provided: true, requiresBinding: false };
  }
  return { assetId, url: undefined, provided: false, requiresBinding: true };
}

function buildMediaList({ imageBinding, lastFrameBinding, audioBinding }) {
  return [
    { type: 'first_frame', url: imageBinding.url },
    lastFrameBinding.url ? { type: 'last_frame', url: lastFrameBinding.url } : undefined,
    audioBinding.provided ? { type: 'driving_audio', url: audioBinding.url } : undefined,
  ].filter(Boolean);
}

function buildWanPrompt(videoGenerationRequest, options) {
  const prompt = String(videoGenerationRequest.prompt ?? '').trim();
  const prefix = options.promptPrefix ?? '基于输入图片生成图生视频，严格保留原始绘本插画风格、角色身份、主体位置、画面构图和色彩关系。';
  if (prompt.startsWith(prefix)) return prompt;
  return [prefix, prompt].filter(Boolean).join('\n');
}

function removeUndefined(value) {
  if (Array.isArray(value)) return value.map(removeUndefined);
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(
    Object.entries(value)
      .filter(([, item]) => item !== undefined)
      .map(([key, item]) => [key, removeUndefined(item)]),
  );
}
