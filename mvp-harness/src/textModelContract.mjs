import { hashJson, stableId } from './ids.mjs';

export const textPromptContractVersion = 'text-prompt-contract/v1';

export const defaultTextModelConfig = {
  providerId: 'gemini',
  modelName: 'gemini-3.1-pro-preview',
  temperature: 0.4,
  responseFormat: 'json_object',
  language: 'zh',
};

export const defaultPromptPolicy = {
  sourceImageFidelity: 'required',
  keepOriginalComposition: true,
  keepOriginalStyle: true,
  noNewMainCharacters: true,
  noTextOverlay: true,
  noWatermark: true,
  childSafeTone: true,
  motionIntentPolicy: 'scene_type_driven',
  defaultScienceMotionIntent: 'stable_observation_or_guided_motion',
  defaultStoryMotionIntent: 'character_action_or_process_action',
  trackOutputMode: 'separate_video',
  outputLanguage: 'zh',
};

export const defaultTargetVideoModelProfile = {
  providerId: 'video-provider-adapter',
  modelName: 'Wan 2.7 I2V',
  inputMode: 'image_to_video',
  aspectRatios: ['9:16', '16:9', '1:1'],
  durationSeconds: { min: 5, max: 10, default: 8 },
  motionStrength: ['low', 'medium', 'high'],
  preserveInputImage: 'required',
  negativeRules: [
    '不要新增主要角色',
    '不要改变输入图构图',
    '不要改变绘本画风',
    '不要生成文字、水印、字幕或 Logo',
    '不要剧烈变形、漂移、闪烁或融化',
  ],
};

export const sceneTypeTaxonomy = {
  science: [
    'science_establishing',
    'science_observation',
    'science_close_up',
    'science_process',
    'science_comparison',
    'science_summary',
  ],
  story: [
    'story_establishing',
    'story_character_action',
    'story_emotion',
    'story_transition',
    'story_reveal',
    'story_ending',
  ],
};

export const motionIntentTaxonomy = [
  'stable_observation',
  'guided_motion',
  'character_action',
  'process_action',
];

export const sceneTypeMotionIntentDefaults = {
  science_establishing: 'guided_motion',
  science_observation: 'stable_observation',
  science_close_up: 'stable_observation',
  science_process: 'process_action',
  science_comparison: 'guided_motion',
  science_summary: 'guided_motion',
  story_establishing: 'character_action',
  story_character_action: 'character_action',
  story_emotion: 'character_action',
  story_transition: 'guided_motion',
  story_reveal: 'character_action',
  story_ending: 'character_action',
};


export const trackPromptPlanResultSchema = {
  schemaVersion: 'track-prompt-plan/v1',
  required: [
    'schemaVersion',
    'trackId',
    'trackType',
    'trackTitle',
    'trackSummary',
    'structure',
    'globalStyleNotes',
    'continuityNotes',
    'pagePlans',
  ],
  pagePlanRequired: [
    'sceneId',
    'order',
    'sceneDisplayName',
    'sceneOneLineSummary',
    'sourceTextSummary',
    'visualBrief',
    'sceneIntent',
    'shotGoal',
    'suggestedSceneType',
    'durationPlan',
    'reviewFocus',
    'riskNotes',
    'possibleConflicts',
  ],
  suggestedSceneTypeAllowedValues: sceneTypeTaxonomy,
  notes: [
    'science track pagePlans must include knowledgePoint.',
    'story track pagePlans must include storyBeat.',
    'pagePlans must cover every input page exactly once.',
    'sceneDisplayName must be concise and must not be the full page text.',
    'suggestedSceneType must be copied exactly from suggestedSceneTypeAllowedValues for the current trackType.',
  ],
};

export const promptDraftResultSchema = {
  schemaVersion: 'prompt-draft/v1',
  required: [
    'schemaVersion',
    'sceneId',
    'trackId',
    'sceneType',
    'motionIntent',
    'motionPlan',
    'promptBlocks',
    'positivePrompt',
    'negativePrompt',
    'videoParams',
    'consistencyRefs',
    'sourceRefs',
    'validationHints',
    'riskNotes',
  ],
  promptBlockRequired: ['id', 'label', 'content'],
  motionIntentAllowedValues: motionIntentTaxonomy,
  motionPlanRequired: ['time', 'action', 'camera', 'environment'],
  videoParamsRequired: ['aspectRatio', 'durationSeconds', 'motionStrength', 'cameraMotion', 'preserveComposition', 'audioDriven'],
  notes: [
    'positivePrompt describes image-to-video motion, not image regeneration.',
    'motionIntent is the primary product-level motion strategy; videoParams.motionStrength is only a downstream adapter hint.',
    'motionPlan must describe a visible time-based action sequence, not only ambient micro-motion.',
    'negativePrompt must include no-new-character and preserve-style rules.',
    'input image is the primary visual fact source.',
    'sourceRefs must use imageAssetId and audioAssetId keys, not referenceImageAssetId or narrationAudioAssetId.',
  ],
};

export function buildTrackPromptPlanGenerationRequest({
  importResult,
  corpus,
  projectStyleProfile,
  consistencyCandidates = [],
  confirmedConsistencyAssets = [],
  modelConfig = defaultTextModelConfig,
  promptPolicy = defaultPromptPolicy,
}) {
  const project = importResult.project;
  const payload = {
    schemaVersion: textPromptContractVersion,
    taskType: 'track_prompt_plan_generation',
    providerId: modelConfig.providerId,
    modelName: modelConfig.modelName,
    modelConfig: pickModelConfig(modelConfig),
    project: {
      projectId: project.id,
      title: project.title,
      templateType: project.templateType,
      targetAge: project.metadata?.targetAge ?? null,
      categories: project.metadata?.categories ?? [],
      aspectRatio: project.aspectRatio,
      language: 'zh',
    },
    trackSourceCorpus: corpus,
    styleProfile: projectStyleProfile,
    consistencyCandidates: consistencyCandidates.map(toConsistencyCandidateInput),
    confirmedConsistencyAssets,
    promptPolicy,
    outputSchemaName: 'TrackPromptPlanResult',
    outputSchema: trackPromptPlanResultSchema,
  };

  return {
    requestId: stableId('track_plan_request', [corpus.id, modelConfig.providerId, modelConfig.modelName, hashJson(payload)]),
    ...payload,
  };
}

export function buildPromptDraftGenerationRequest({
  sceneContext,
  modelConfig = defaultTextModelConfig,
  promptPolicy = defaultPromptPolicy,
  targetVideoModelProfile = defaultTargetVideoModelProfile,
  promptTemplateSnapshot = buildDefaultPromptTemplateSnapshot(),
}) {
  const pagePlan = sceneContext.trackPromptPlan?.pagePlan ?? null;
  const payload = {
    schemaVersion: textPromptContractVersion,
    taskType: 'prompt_draft_generation',
    providerId: modelConfig.providerId,
    modelName: modelConfig.modelName,
    modelConfig: pickModelConfig(modelConfig),
    project: sceneContext.project,
    track: sceneContext.track,
    scene: sceneContext.scene,
    source: sanitizeSceneSource(sceneContext.source),
    sceneVisualProfile: sceneContext.visual,
    projectStyleProfile: sceneContext.style,
    trackPromptPlan: sceneContext.trackPromptPlan ? {
      trackPromptPlanId: sceneContext.trackPromptPlan.trackPromptPlanId,
      trackSourceCorpusId: sceneContext.trackPromptPlan.trackSourceCorpusId,
      trackSummary: sceneContext.trackPromptPlan.trackSummary,
      narrativeOrKnowledgeArc: sceneContext.trackPromptPlan.narrativeOrKnowledgeArc,
      consistencyHints: sceneContext.trackPromptPlan.consistencyHints,
      pagePlan,
    } : null,
    promptTemplateSnapshot,
    sceneTypeRuleSnapshot: buildSceneTypeRuleSnapshot(sceneContext.selectedSceneType, sceneContext.track.trackType),
    confirmedConsistencyAssets: sceneContext.consistencyAssets ?? [],
    neighborScenes: sceneContext.neighborScenes,
    promptPolicy,
    targetVideoModelProfile,
    outputSchemaName: 'PromptDraftResult',
    outputSchema: promptDraftResultSchema,
  };

  return {
    requestId: stableId('prompt_draft_request', [sceneContext.id, modelConfig.providerId, modelConfig.modelName, hashJson(payload)]),
    ...payload,
  };
}

export function buildTrackPromptPlanMessages(request) {
  return [
    {
      role: 'system',
      content: [
        '你是儿童科普/故事绘本视频化的分镜规划模型。',
        '你必须先理解整条 Track，再规划每一页 Scene。',
        '只能基于输入事实生成，不要新增正文、画面描述或已确认资产中不存在的角色、场景、知识点。',
        '输出必须是合法 JSON，不能输出 Markdown、解释、注释、代码块或额外闭合符号。',
      ].join('\n'),
    },
    {
      role: 'user',
      content: [
        '请根据下面的结构化输入生成 TrackPromptPlanResult。',
        '',
        '关键要求：',
        '- fullText 是理解整条视频结构的主输入，不能只看单页。',
        '- page.text 决定当前页知识点或剧情节点。',
        '- page.imagePrompt 决定画面主体、构图、场景、风格和可运动元素。',
        '- 不要把只出现在单页的对象自动升级为全局一致性资产。',
        '- sceneDisplayName 必须是简短场景名，不要直接复制整页正文。',
        '- suggestedSceneType 必须严格从下面白名单复制，不要创造新类型：',
        `  science: ${sceneTypeTaxonomy.science.join(', ')}`,
        `  story: ${sceneTypeTaxonomy.story.join(', ')}`,
        '- 如果 trackType 是 science，只能使用 science 白名单；如果 trackType 是 story，只能使用 story 白名单。',
        '',
        '输入 JSON：',
        JSON.stringify(request, null, 2),
      ].join('\n'),
    },
  ];
}

export function buildPromptDraftMessages(request) {
  return [
    {
      role: 'system',
      content: [
        '你是绘本图生视频 Prompt 生成模型。',
        '你的任务是把当前绘本页转成可审看、可追溯、可校验的 PromptDraft JSON。',
        '输入图片是主视觉事实，必须保持原始构图、主体外观、角色身份、场景结构和绘本画风。',
        'Prompt 应描述可生成的视频动作编排：角色/主体动作、镜头路径、环境变化和时间节奏，不要只写静态图的轻微微动。',
        '输出必须是合法 JSON，不能输出 Markdown、解释、注释、代码块或额外闭合符号。',
      ].join('\n'),
    },
    {
      role: 'user',
      content: [
        '请根据下面的结构化输入生成 PromptDraftResult。',
        '',
        '关键要求：',
        '- positivePrompt 要面向图生视频，必须写出可见的动作过程、镜头路径和时间变化；不要只写树叶轻晃、光影轻变、镜头轻推。',
        '- motionIntent 必须从 motionIntent 白名单中选择，用来说明本镜头的动态目的：stable_observation / guided_motion / character_action / process_action。',
        '- motionPlan 必须按时间段拆成 3-4 步，每步包含 time、action、camera、environment；故事镜头要有角色动作或情绪反应，科普镜头要有观察路径或结构/过程呈现。',
        '- 允许在输入图事实和正文允许范围内增加连续动作，例如抬爪、探身、转头、眨眼、拿取、制作、观察路径、镜头上移或跟随视线；禁止新增主要角色或改变身份。',
        '- negativePrompt 必须包含禁止新增角色、禁止改变构图、禁止改变画风、禁止文字水印和禁止主体漂移。',
        '- promptBlocks 必须能被用户逐块审看和编辑，且必须包含 motion_plan 块。',
        '- videoParams 必须遵守 targetVideoModelProfile；motionStrength 只是视频模型适配参数，不要用它替代 motionIntent。',
        '- consistencyRefs 只能引用已确认资产。',
        '- sceneType 必须等于输入 sceneTypeRuleSnapshot.sceneTypeId，不要创造新类型。',
        '- motionIntent 应优先参考输入 sceneTypeRuleSnapshot.defaultMotionIntent；除非正文和画面描述明显需要过程动作，否则不要偏离。',
        '- sourceRefs 必须使用标准字段：{ imageAssetId, audioAssetId, trackPromptPlanId }。',
        '- sourceRefs.imageAssetId 必须等于输入 source.referenceImageAssetId；sourceRefs.audioAssetId 必须等于输入 source.narrationAudioAssetId。',
        '- 不要把 sourceRefs 写成数组，也不要使用 referenceImageAssetId / narrationAudioAssetId 作为输出字段名。',
        '- 最终输出只能有一个 JSON 对象；JSON 结束后不要追加任何文字、Markdown 或额外闭合符号。',
        '',
        '输入 JSON：',
        JSON.stringify(request, null, 2),
      ].join('\n'),
    },
  ];
}

export function validateTrackPromptPlanResultShape(result, request) {
  const errors = [];
  if (!result || typeof result !== 'object') errors.push('result must be an object');
  if (result?.schemaVersion !== 'track-prompt-plan/v1') errors.push('schemaVersion must be track-prompt-plan/v1');
  if (result?.trackId !== request.trackSourceCorpus.trackId) errors.push('trackId must match request trackSourceCorpus.trackId');
  if (!Array.isArray(result?.pagePlans)) errors.push('pagePlans must be an array');
  if (Array.isArray(result?.pagePlans)) {
    const inputSceneIds = new Set(request.trackSourceCorpus.pages.map((page) => page.sceneId));
    const outputSceneIds = new Set(result.pagePlans.map((page) => page.sceneId));
    if (inputSceneIds.size !== outputSceneIds.size) errors.push('pagePlans sceneId count must match input pages');
    for (const sceneId of inputSceneIds) {
      if (!outputSceneIds.has(sceneId)) errors.push(`missing pagePlan for sceneId ${sceneId}`);
    }
    for (const pagePlan of result.pagePlans) {
      for (const field of trackPromptPlanResultSchema.pagePlanRequired) {
        if (pagePlan[field] === undefined || pagePlan[field] === null || pagePlan[field] === '') errors.push(`pagePlan ${pagePlan.sceneId ?? '?'} missing ${field}`);
      }
      if (request.trackSourceCorpus.trackType === 'science' && !pagePlan.knowledgePoint) errors.push(`science pagePlan ${pagePlan.sceneId ?? '?'} missing knowledgePoint`);
      if (request.trackSourceCorpus.trackType === 'story' && !pagePlan.storyBeat) errors.push(`story pagePlan ${pagePlan.sceneId ?? '?'} missing storyBeat`);
    }
  }
  return { ok: errors.length === 0, errors };
}

export function validatePromptDraftResultShape(result, request) {
  const errors = [];
  if (!result || typeof result !== 'object') errors.push('result must be an object');
  if (result?.schemaVersion !== 'prompt-draft/v1') errors.push('schemaVersion must be prompt-draft/v1');
  if (result?.sceneId !== request.scene.sceneId) errors.push('sceneId must match request scene.sceneId');
  if (result?.trackId !== request.track.trackId) errors.push('trackId must match request track.trackId');
  if (!Array.isArray(result?.promptBlocks) || result.promptBlocks.length === 0) errors.push('promptBlocks must be a non-empty array');
  if (!result?.positivePrompt) errors.push('positivePrompt is required');
  if (!result?.negativePrompt) errors.push('negativePrompt is required');
  if (!result?.videoParams) errors.push('videoParams is required');
  if (result?.videoParams) {
    const { durationSeconds, aspectRatio, motionStrength } = result.videoParams;
    const duration = request.targetVideoModelProfile.durationSeconds;
    if (durationSeconds < duration.min || durationSeconds > duration.max) errors.push('durationSeconds outside target video model range');
    if (!request.targetVideoModelProfile.aspectRatios.includes(aspectRatio)) errors.push('aspectRatio not supported by target video model');
    if (!request.targetVideoModelProfile.motionStrength.includes(motionStrength)) errors.push('motionStrength not supported by target video model');
  }
  if (result?.sourceRefs?.imageAssetId !== request.source.referenceImageAssetId) errors.push('sourceRefs.imageAssetId must match request source reference image');
  return { ok: errors.length === 0, errors };
}

function pickModelConfig(modelConfig) {
  return {
    temperature: modelConfig.temperature,
    responseFormat: modelConfig.responseFormat,
    language: modelConfig.language,
  };
}

function toConsistencyCandidateInput(candidate) {
  return {
    id: candidate.id,
    entityType: candidate.entityType,
    name: candidate.name,
    status: candidate.status,
    sourceSceneIds: candidate.sourceSceneIds,
    sourcePages: candidate.sourcePages,
    evidence: candidate.evidence,
    confidence: candidate.confidence,
  };
}

function sanitizeSceneSource(source) {
  return {
    referenceImageAssetId: source.referenceImageAssetId,
    narrationAudioAssetId: source.narrationAudioAssetId,
    originalText: source.originalText,
    originalImagePrompt: source.originalImagePrompt,
  };
}

function buildDefaultPromptTemplateSnapshot() {
  return {
    templateId: 'picturebook-video-default-v1',
    templateVersion: 1,
    requiredBlocks: [
      'source_fidelity',
      'track_context',
      'intent',
      'scene_type',
      'motion_plan',
      'visual_anchors',
      'subject_motion',
      'camera_motion',
      'style_continuity',
      'asset_continuity',
      'audio_sync',
      'negative_rules',
    ],
    outputLanguage: 'zh',
  };
}

function buildSceneTypeRuleSnapshot(sceneTypeId, trackType) {
  const defaultMotionIntent = defaultMotionIntentForSceneType(sceneTypeId, trackType);
  return {
    sceneTypeId,
    trackType,
    defaultMotionIntent,
    motionIntentAllowedValues: motionIntentTaxonomy,
    motionPolicy: trackType === 'science'
      ? '以清楚观察和知识表达为主；开场/对比/总结可使用引导式镜头运动，过程镜头可表现可信的步骤变化，细节特写保持结构稳定。'
      : '以角色动作、视线、表情、互动和情绪推进为主；动作应比环境微动更明确，但不得新增主要角色或改写剧情。',
    cameraPolicy: '镜头可以固定、缓慢推进、轻微上移、跟随视线或平移到关键对象；禁止快速变焦、旋转和剧烈晃动。',
    durationPolicy: '默认 8 秒；motionPlan 应拆成 3-4 个时间段，形成开始、发展、收束。',
  };
}

function defaultMotionIntentForSceneType(sceneTypeId, trackType) {
  if (sceneTypeMotionIntentDefaults[sceneTypeId]) return sceneTypeMotionIntentDefaults[sceneTypeId];
  return trackType === 'science' ? 'stable_observation' : 'character_action';
}
