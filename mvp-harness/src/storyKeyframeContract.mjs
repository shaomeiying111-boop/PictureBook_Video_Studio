import { stableId } from './ids.mjs';

export const storyKeyframeBriefSchema = {
  schemaVersion: 'story-keyframe-brief/v1',
  required: [
    'schemaVersion',
    'sceneId',
    'trackId',
    'nextSceneId',
    'storyActionPlan',
    'sceneContinuityContract',
    'endFrameBrief',
    'transitionCheck',
    'keyframeVideoPrompt',
    'validationHints',
  ],
  storyActionPlanRequired: [
    'actionObjective',
    'characterBeats',
    'spatialContinuity',
    'cameraPath',
    'emotionShift',
    'actionRisk',
  ],
  sceneContinuityContractRequired: [
    'lockedSceneElements',
    'naturalMotionElements',
    'mutableSubjectElements',
    'storyAuthorizedChanges',
    'prohibitedStructuralChanges',
    'actionFeasibilityAdjustment',
    'nextSceneReferencePolicy',
    'reviewChecklist',
  ],
  endFrameBriefRequired: [
    'endFrameTitle',
    'purpose',
    'imageGenerationPrompt',
    'negativePrompt',
    'currentSceneCompletion',
    'nextSceneBridge',
    'requiredVisibleElements',
    'allowedChanges',
    'forbiddenChanges',
    'composition',
    'characterContinuity',
    'styleContinuity',
    'cameraFraming',
    'lightingColor',
    'transitionNotes',
    'promptForWanImagePro',
    'imageModelInputRefs',
  ],
  transitionCheckRequired: [
    'continuityWithCurrentFirstFrame',
    'continuityWithNextFirstFrame',
    'riskWarnings',
    'mustReview',
  ],
  keyframeVideoPromptRequired: [
    'firstLastFramePrompt',
    'negativePrompt',
    'durationSeconds',
    'aspectRatio',
    'frameBinding',
  ],
};

export function buildStoryKeyframeBriefRequest(ctx) {
  const {
    project,
    track,
    currentScene,
    nextScene,
    currentAsset,
    nextAsset,
    trackPromptPlan,
    currentPagePlan,
    nextPagePlan,
    currentPromptDraft,
    modelConfig,
  } = ctx;

  return {
    requestId: stableId('story_keyframe_request', [currentScene.id, nextScene.id, modelConfig.modelName]),
    schemaVersion: 'story-keyframe-contract/v1',
    taskType: 'story_keyframe_brief_generation',
    providerId: 'gemini',
    modelName: modelConfig.modelName,
    modelConfig: {
      temperature: modelConfig.temperature ?? 0.25,
      responseFormat: 'json_object',
      language: 'zh',
    },
    project: {
      projectId: project.id,
      title: project.title,
      templateType: project.templateType,
      targetAge: project.metadata?.targetAge ?? null,
      categories: project.metadata?.categories ?? [],
      aspectRatio: project.aspectRatio ?? '9:16',
      language: 'zh',
    },
    track: {
      trackId: track.id,
      trackType: track.trackType,
      trackName: track.name,
      order: track.order,
      totalScenes: track.expectedSceneCount,
      outputMode: 'separate_video',
    },
    globalStoryContext: {
      trackSummary: trackPromptPlan?.trackSummary ?? '',
      narrativeOrKnowledgeArc: trackPromptPlan?.narrativeOrKnowledgeArc ?? trackPromptPlan?.structure ?? '',
      consistencyHints: trackPromptPlan?.consistencyHints ?? [],
      globalStyleNotes: trackPromptPlan?.globalStyleNotes ?? '',
      continuityNotes: trackPromptPlan?.continuityNotes ?? '',
      fullPagePlan: (trackPromptPlan?.pagePlans ?? []).map((pagePlan) => ({
        sceneId: pagePlan.sceneId,
        order: pagePlan.order,
        sceneDisplayName: pagePlan.sceneDisplayName,
        sceneOneLineSummary: pagePlan.sceneOneLineSummary,
        storyBeat: pagePlan.storyBeat,
      })),
    },
    currentScene: buildSceneInput(currentScene, currentPagePlan, currentAsset),
    nextScene: buildSceneInput(nextScene, nextPagePlan, nextAsset),
    currentPromptDraft: {
      promptDraftId: currentPromptDraft?.id ?? null,
      sceneTypeId: currentPromptDraft?.sceneTypeId ?? null,
      sceneTypeLabel: currentPromptDraft?.sceneTypeLabel ?? null,
      motionIntent: currentPromptDraft?.motionIntent ?? null,
      positivePrompt: currentPromptDraft?.positivePrompt ?? '',
      negativePrompt: currentPromptDraft?.negativePrompt ?? '',
      motionPlan: currentPromptDraft?.motionPlan ?? [],
      videoParams: currentPromptDraft?.videoParams ?? {},
      riskNotes: currentPromptDraft?.riskNotes ?? [],
      validationHints: currentPromptDraft?.validationHints ?? [],
    },
    tailFramePolicy: {
      purpose: '生成当前故事片段的尾帧，用于 Wan2.7 首尾帧图生视频。',
      currentFrameRole: '当前场景首帧：来自用户上传绘本原图，是第一个视频片段的起点。',
      endFrameRole: '当前场景尾帧：应表现当前片段动作完成后的状态，同时为下一场景建立自然过渡。',
      nextFrameRole: '下一场景首帧：只用于过渡理解和连续性检查，不要直接复制成当前尾帧。',
      sceneContinuityPolicy: {
        priority: 'highest',
        summary: '尾帧是同一场景内若干秒后的画面；角色、可移动道具和自然状态可以变化，但固定环境结构不能为了满足动作而新增、删除、移动或变形。',
        elementClasses: [
          'lockedSceneElements: 固定环境结构和主要空间布局，例如树干/粗枝/树冠轮廓、墙面、窗户、家具位置、建筑、道路、海岸线、山体、实验台布局等。',
          'naturalMotionElements: 可以轻微自然变化的环境状态，例如光影、水波、云、烟雾、叶片、雨雪、火焰等。',
          'mutableSubjectElements: 角色、主体、表情、姿态、视线、肢体、衣物和可随角色运动的局部细节。',
          'storyAuthorizedChanges: 只有剧情文本或当前动作明确授权才可变化的物体，例如果子被摘下、门被打开、杯子被拿起、书页被翻开。',
          'prohibitedStructuralChanges: 不允许出现的物理连续性破坏，例如新增固定物、背景重排、主体结构变形、空间关系突变。',
        ],
        actionFeasibilityRule: '如果角色动作目标与首帧空间关系冲突，必须降低动作完成度，例如改成“努力接近/伸手但未触碰”，不能通过修改固定环境结构来让动作成立。',
      },
      mustDo: [
        '让角色完成一个明确可见的动作变化，而不是只让树叶、光影或镜头轻微变化。',
        '尾帧必须仍属于当前场景，不能直接跳到下一场景画面。',
        '尾帧需要让观众相信下一段会自然进入 nextScene。',
        '保持角色、核心主体、绘本风格和画幅比例一致。',
        '先区分锁定环境、自然可变环境、可动主体和剧情授权变化，再生成尾帧 Prompt。',
        '不要为了让角色动作完成而改变固定环境结构；如果动作不可达，必须调整为合理的接近动作。',
        '为图像模型输出一段可直接使用的尾帧生成 Prompt。',
      ],
      mustNotDo: [
        '不要新增主要角色。',
        '不要生成文字、字幕、水印或 Logo。',
        '不要把绘本插画改成写实摄影。',
        '不要改变角色身份、服装关键特征或核心道具。',
        '不要新增、删除、移动或重绘当前场景中的固定环境结构。',
        '不要让尾帧成为完全独立的新场景。',
      ],
    },
    targetModels: {
      textPlanner: modelConfig.modelName,
      endFrameImageProvider: {
        providerId: 'gemini-native-image',
        modelName: 'gemini-3-pro-image-preview',
        inputMode: 'reference_image+text_to_image',
        status: 'ready_for_generation',
      },
      videoProvider: {
        providerId: 'wan-bailian',
        modelName: 'wan2.7-i2v-2026-04-25',
        inputMode: 'first_frame+last_frame',
      },
    },
    outputSchemaName: 'StoryKeyframeBrief',
    outputSchema: storyKeyframeBriefSchema,
  };
}

export function buildStoryKeyframeBriefMessages(request) {
  return [
    {
      role: 'system',
      content: [
        '你是 AI 视频创作工作台的故事关键帧设计器。',
        '你需要把绘本故事场景从“首帧轻微活化”升级为“首帧到尾帧的角色表演”。',
        '你只输出 JSON，不输出 Markdown，不解释，不追加额外文字。',
        '所有内容使用中文。',
      ].join('\n'),
    },
    {
      role: 'user',
      content: [
        '请根据下面结构化输入生成 StoryKeyframeBrief。',
        '',
        '关键要求：',
        '- 这不是重新写故事，也不是普通视频 Prompt；这是为当前场景设计尾帧和首尾帧视频 Prompt。',
        '- storyActionPlan 要说明当前片段中角色应该完成什么动作，以及情绪如何变化。',
        '- sceneContinuityContract 必须先抽象出通用连续性约束：锁定环境、自然可变环境、可动主体、剧情授权变化、禁止结构变化、动作可行性修正、下一场景参考策略和人工审看清单。',
        '- endFrameBrief.imageGenerationPrompt 必须能交给图像模型生成尾帧。',
        '- promptForWanImagePro 是兼容旧字段名，内容必须适合 Gemini 3 Pro Image / Wan Image Pro 这类参考图生图模型：包含参考当前首帧、保持绘本风格、角色一致性、构图、过渡意图和 sceneContinuityContract 中的锁定规则。',
        '- endFrameBrief.imageModelInputRefs 默认只应包含 current_first_frame；下一场景应作为文字过渡上下文，除非用户明确要求做双图参考对比。',
        '- keyframeVideoPrompt.firstLastFramePrompt 必须面向 Wan2.7 首尾帧图生视频，描述从当前首帧过渡到尾帧的动作过程。',
        '- 尾帧可以让角色位置、姿态、表情发生合理变化，但必须保留当前场景的空间、画风和角色身份。',
        '- 如果角色动作目标与首帧空间关系冲突，必须先判断剧情因果是否要求动作结果成立；若结果必须成立，只能调整实现方式（例如跳起、摘最低的一颗、只移动可动主体），不能取消关键结果，也不能为了动作成立而改变固定环境结构。',
        '- keyframeVideoPrompt.firstLastFramePrompt 应包含简短音效设计：环境声、角色动作声、关键物体变化声和禁止的音频类型，方便支持音频的 Provider 尝试同步生成音效。',
        '- 尾帧不能直接等于下一场景首帧；它只能为下一场景做入口。',
        '- 如果当前场景和下一场景之间有明显视角变化，transitionCheck.riskWarnings 必须指出。',
        '- 输出字段必须符合 outputSchema；数组字段不能省略。',
        '- 最终输出只能有一个 JSON 对象。',
        '',
        '输入 JSON：',
        JSON.stringify(request, null, 2),
      ].join('\n'),
    },
  ];
}

export function validateStoryKeyframeBrief(result, request) {
  const errors = [];
  const warnings = [];
  if (!result || typeof result !== 'object' || Array.isArray(result)) {
    return { ok: false, errors: ['result must be a JSON object'], warnings };
  }

  for (const field of storyKeyframeBriefSchema.required) {
    if (result[field] === undefined || result[field] === null) errors.push(`missing required field ${field}`);
  }

  if (result.schemaVersion !== storyKeyframeBriefSchema.schemaVersion) {
    errors.push(`schemaVersion must be ${storyKeyframeBriefSchema.schemaVersion}`);
  }
  if (result.sceneId !== request.currentScene.sceneId) errors.push('sceneId does not match currentScene.sceneId');
  if (result.trackId !== request.track.trackId) errors.push('trackId does not match request.track.trackId');
  if (result.nextSceneId !== request.nextScene.sceneId) errors.push('nextSceneId does not match request.nextScene.sceneId');

  validateRequiredObject(result.storyActionPlan, storyKeyframeBriefSchema.storyActionPlanRequired, 'storyActionPlan', errors);
  validateRequiredObject(result.sceneContinuityContract, storyKeyframeBriefSchema.sceneContinuityContractRequired, 'sceneContinuityContract', errors);
  validateRequiredObject(result.endFrameBrief, storyKeyframeBriefSchema.endFrameBriefRequired, 'endFrameBrief', errors);
  validateRequiredObject(result.transitionCheck, storyKeyframeBriefSchema.transitionCheckRequired, 'transitionCheck', errors);
  validateRequiredObject(result.keyframeVideoPrompt, storyKeyframeBriefSchema.keyframeVideoPromptRequired, 'keyframeVideoPrompt', errors);

  if (!isNonEmptyString(result.endFrameBrief?.imageGenerationPrompt)) errors.push('endFrameBrief.imageGenerationPrompt must be non-empty');
  if (!isNonEmptyString(result.endFrameBrief?.promptForWanImagePro)) errors.push('endFrameBrief.promptForWanImagePro must be non-empty');
  if (!isNonEmptyString(result.keyframeVideoPrompt?.firstLastFramePrompt)) errors.push('keyframeVideoPrompt.firstLastFramePrompt must be non-empty');
  if (!Array.isArray(result.endFrameBrief?.requiredVisibleElements) || result.endFrameBrief.requiredVisibleElements.length < 3) {
    errors.push('endFrameBrief.requiredVisibleElements must contain at least 3 items');
  }
  if (!Array.isArray(result.endFrameBrief?.forbiddenChanges) || result.endFrameBrief.forbiddenChanges.length < 3) {
    errors.push('endFrameBrief.forbiddenChanges must contain at least 3 items');
  }
  if (!Array.isArray(result.storyActionPlan?.characterBeats) || result.storyActionPlan.characterBeats.length < 2) {
    errors.push('storyActionPlan.characterBeats must contain at least 2 beats');
  }
  if (!Array.isArray(result.sceneContinuityContract?.lockedSceneElements) || result.sceneContinuityContract.lockedSceneElements.length < 2) {
    errors.push('sceneContinuityContract.lockedSceneElements must contain at least 2 items');
  }
  if (!Array.isArray(result.sceneContinuityContract?.prohibitedStructuralChanges) || result.sceneContinuityContract.prohibitedStructuralChanges.length < 2) {
    errors.push('sceneContinuityContract.prohibitedStructuralChanges must contain at least 2 items');
  }
  if (!Array.isArray(result.sceneContinuityContract?.reviewChecklist) || result.sceneContinuityContract.reviewChecklist.length < 2) {
    errors.push('sceneContinuityContract.reviewChecklist must contain at least 2 items');
  }
  if (!Array.isArray(result.validationHints) || result.validationHints.length === 0) {
    errors.push('validationHints must contain at least 1 item');
  }
  if (!String(result.endFrameBrief?.negativePrompt ?? '').includes('文字')) warnings.push('negativePrompt should explicitly forbid text overlays');
  if (!String(result.keyframeVideoPrompt?.negativePrompt ?? '').includes('水印')) warnings.push('video negativePrompt should explicitly forbid watermark');

  return { ok: errors.length === 0, errors, warnings };
}

export function normalizeStoryKeyframeBrief(result, request, { providerId, modelName, createdAt }) {
  return {
    id: stableId('story_keyframe_brief', [request.currentScene.sceneId, request.nextScene.sceneId, providerId, modelName, request.requestId]),
    schemaVersion: storyKeyframeBriefSchema.schemaVersion,
    createdAt,
    provider: { providerId, modelName },
    sceneId: request.currentScene.sceneId,
    trackId: request.track.trackId,
    nextSceneId: request.nextScene.sceneId,
    currentSceneDisplayName: request.currentScene.pagePlan?.sceneDisplayName ?? request.currentScene.title,
    nextSceneDisplayName: request.nextScene.pagePlan?.sceneDisplayName ?? request.nextScene.title,
    sourceRefs: {
      currentImageAssetId: request.currentScene.referenceImageAsset?.assetId ?? null,
      nextImageAssetId: request.nextScene.referenceImageAsset?.assetId ?? null,
      currentPromptDraftId: request.currentPromptDraft.promptDraftId ?? null,
      trackPromptPlanId: request.globalStoryContext.trackPromptPlanId ?? null,
    },
    storyActionPlan: result.storyActionPlan,
    sceneContinuityContract: result.sceneContinuityContract,
    endFrameBrief: result.endFrameBrief,
    transitionCheck: result.transitionCheck,
    keyframeVideoPrompt: {
      ...result.keyframeVideoPrompt,
      frameBinding: {
        firstFrame: {
          assetId: request.currentScene.referenceImageAsset?.assetId ?? null,
          role: 'first_frame',
          status: 'available',
        },
        lastFrame: {
          role: 'last_frame',
          sourceEndFrameBriefId: stableId('story_keyframe_brief', [request.currentScene.sceneId, request.nextScene.sceneId, providerId, modelName, request.requestId]),
          status: 'pending_image_generation',
        },
      },
    },
    endFrameImageRequestPreview: {
      providerId: 'gemini-native-image',
      modelName: 'gemini-3-pro-image-preview',
      status: 'ready_for_generation',
      inputRefs: result.endFrameBrief.imageModelInputRefs ?? ['current_first_frame'],
      referenceMode: 'current-only',
      prompt: result.endFrameBrief.promptForWanImagePro || result.endFrameBrief.imageGenerationPrompt,
      negativePrompt: result.endFrameBrief.negativePrompt,
      sceneContinuityContract: result.sceneContinuityContract,
    },
    validationHints: result.validationHints,
    rawModelResult: result,
  };
}

function buildSceneInput(scene, pagePlan, asset) {
  return {
    sceneId: scene.id,
    order: scene.order,
    title: scene.title,
    scriptText: scene.scriptText,
    visualIntent: scene.visualIntent,
    sourcePage: scene.sourcePage,
    pagePlan: pagePlan ?? null,
    referenceImageAsset: asset ? {
      assetId: asset.id,
      relativePath: asset.relativePath,
      fileName: asset.metadata?.fileName ?? null,
      mimeType: asset.metadata?.mimeType ?? null,
      width: asset.metadata?.width ?? null,
      height: asset.metadata?.height ?? null,
    } : null,
  };
}

function validateRequiredObject(value, fields, label, errors) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    errors.push(`${label} must be an object`);
    return;
  }
  for (const field of fields) {
    if (value[field] === undefined || value[field] === null) errors.push(`${label}.${field} is required`);
  }
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}
