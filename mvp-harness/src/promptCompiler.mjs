import { hashJson, stableId } from './ids.mjs';

const negativePrompt = [
  '不要新增主要角色。',
  '不要改变角色身份、服装、颜色、比例和面部特征。',
  '不要改变场景结构。',
  '不要生成文字、水印、字幕、Logo。',
  '不要写实化、恐怖化、暗黑化。',
  '不要剧烈晃动、快速变焦、强烈运动模糊。',
  '不要让主体融化、变形、漂移或闪烁。',
].join('\n');

const knownCharacters = ['红松鼠果果', '小狐狸', '小熊', '小朋友', '孩子', '女孩', '男孩'];
const knownProps = ['蜂蜜罐', '细树枝', '放大镜', '冰糖葫芦', '山楂果', '花朵', '叶子', '种子'];
const locationHints = ['山坡', '森林', '雪地', '泥土', '花园', '树下', '春天', '冬天', '秋天', '雨后'];

export function compilePromptProtocol(importResult, options = {}) {
  const projectStyleProfile = buildProjectStyleProfile(importResult);
  const trackSourceCorpora = buildTrackSourceCorpora(importResult);
  const trackPromptPlans = trackSourceCorpora.map((corpus) => buildMockTrackPromptPlan(corpus, importResult));
  const trackPromptPlansByTrackId = new Map(trackPromptPlans.map((plan) => [plan.trackId, plan]));
  const sceneContexts = importResult.scenes.map((scene) => (
    buildSceneContext(importResult, scene, projectStyleProfile, trackPromptPlansByTrackId.get(scene.trackId))
  ));
  const consistencyCandidates = buildConsistencyCandidates(sceneContexts, importResult.project);
  const promptDrafts = sceneContexts.map((context) => buildPromptDraft(context, consistencyCandidates, options));

  return {
    projectStyleProfile,
    trackSourceCorpora,
    trackPromptPlans,
    consistencyCandidates,
    sceneContexts,
    promptDrafts,
  };
}

export function buildTrackSourceCorpora(importResult) {
  const sortedTracks = [...importResult.tracks].sort((a, b) => a.order - b.order);
  return sortedTracks.map((track) => {
    const trackScenes = importResult.scenes
      .filter((scene) => scene.trackId === track.id)
      .sort((a, b) => a.order - b.order);

    return {
      id: stableId('track_corpus', [track.id]),
      projectId: importResult.project.id,
      trackId: track.id,
      trackType: track.trackType,
      trackName: track.name,
      topic: importResult.project.title,
      fullText: trackScenes.map((scene) => scene.scriptText).join('\n\n'),
      pages: trackScenes.map((scene) => ({
        sceneId: scene.id,
        order: scene.order,
        text: scene.scriptText,
        imagePrompt: scene.visualIntent,
        imageAssetId: scene.referenceImageAssetId,
        audioAssetId: scene.narrationAudioAssetId,
      })),
    };
  });
}

function buildMockTrackPromptPlan(corpus, importResult) {
  const track = importResult.tracks.find((item) => item.id === corpus.trackId);
  const scenesById = new Map(importResult.scenes.map((scene) => [scene.id, scene]));
  const trackSceneCount = corpus.pages.length;

  return {
    id: stableId('track_prompt_plan', [corpus.trackId, 'mock-text-provider', 1]),
    trackSourceCorpusId: corpus.id,
    projectId: corpus.projectId,
    trackId: corpus.trackId,
    trackType: corpus.trackType,
    generatedBy: 'mockTextProvider',
    modelUsed: 'mock-text-provider',
    status: 'mock',
    trackSummary: summarizeText(corpus.fullText, 120),
    narrativeOrKnowledgeArc: buildTrackArc(corpus),
    pagePlans: corpus.pages.map((page, index) => {
      const scene = scenesById.get(page.sceneId);
      const recommendedSceneType = scene ? chooseSceneType(scene, track, trackSceneCount) : fallbackSceneType(corpus.trackType, index, trackSceneCount);
      const display = buildPageDisplayPlan(page, corpus, recommendedSceneType);
      return {
        sceneId: page.sceneId,
        order: page.order,
        ...display,
        sceneIntent: buildSceneIntent(page, corpus, display),
        recommendedSceneType,
        sceneTypeLabel: sceneTypeLabel(recommendedSceneType),
        continuityBefore: index > 0 ? summarizeText(corpus.pages[index - 1].text, 60) : null,
        continuityAfter: index < corpus.pages.length - 1 ? summarizeText(corpus.pages[index + 1].text, 60) : null,
        visualAnchors: extractVisualAnchors(page.imagePrompt, corpus.topic),
        motionFocus: inferMotionFocus(page.text, page.imagePrompt, corpus.trackType),
        durationPlan: buildDurationPlan(page),
        riskNotes: buildRiskNotes(page),
      };
    }),
    consistencyHints: unique([
      corpus.topic,
      corpus.trackType === 'science' ? `${corpus.topic}主体连续` : null,
      '保持全书儿童绘本插画风格',
      '跨页重复角色或地点需用户确认后再锁定',
    ]),
    warnings: ['MockTextProvider 仅用于 Harness/开发测试；正式 PromptDraft 必须由 TextModelProvider 生成。'],
  };
}

export function buildProjectStyleProfile(importResult) {
  const allVisualText = importResult.scenes.map((scene) => scene.visualIntent).join('\n');
  const styleTraits = unique([
    '儿童绘本插画',
    allVisualText.includes('全画幅') ? '全画幅无边框' : null,
    allVisualText.includes('自然光') ? '温暖自然光' : '柔和自然光',
    allVisualText.includes('水彩') ? '水彩质感' : null,
    allVisualText.includes('细腻') ? '细腻画面' : null,
    '自然主题',
  ]);

  return {
    id: stableId('style', [importResult.project.id, 'project_style']),
    projectId: importResult.project.id,
    styleName: `${importResult.project.title}绘本风格`,
    status: 'candidate',
    sourcePages: importResult.scenes.map((scene) => scene.order),
    styleTraits,
    colorTraits: ['柔和但清晰的色彩', '适合儿童观看的明亮层次'],
    lineAndTextureTraits: ['绘本插画质感', '保留原图笔触和材质'],
    lightingTraits: ['自然光', '避免阴暗恐怖化'],
    compositionRules: ['保持每页原始构图', '保持主体在原图中的相对位置'],
    negativeStyleRules: ['不要写实化', '不要风格突变', '不要重新绘制成摄影风格'],
  };
}

export function buildSceneContext(importResult, scene, projectStyleProfile, trackPromptPlan) {
  const track = importResult.tracks.find((item) => item.id === scene.trackId);
  const imageAsset = importResult.assets.find((item) => item.id === scene.referenceImageAssetId);
  const audioAsset = importResult.assets.find((item) => item.id === scene.narrationAudioAssetId);
  const pagePlan = trackPromptPlan?.pagePlans.find((item) => item.sceneId === scene.id) ?? null;
  const sceneType = pagePlan?.recommendedSceneType ?? chooseSceneType(scene, track, importResult.scenes.filter((item) => item.trackId === scene.trackId).length);
  const visual = buildSceneVisualProfile(scene, importResult.project);

  return {
    id: stableId('scene_context', [scene.id, sceneType]),
    project: {
      projectId: importResult.project.id,
      title: importResult.project.title,
      templateType: importResult.project.templateType,
      targetAge: importResult.project.metadata.targetAge,
      categories: importResult.project.metadata.categories,
      aspectRatio: importResult.project.aspectRatio,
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
    scene: {
      sceneId: scene.id,
      order: scene.order,
      title: scene.title,
      scriptText: scene.scriptText,
      visualIntent: scene.visualIntent,
      durationTarget: 8,
      status: scene.status,
    },
    source: {
      referenceImageAssetId: imageAsset?.id ?? null,
      referenceImagePath: imageAsset?.relativePath ?? null,
      narrationAudioAssetId: audioAsset?.id ?? null,
      narrationAudioPath: audioAsset?.relativePath ?? null,
      originalText: scene.scriptText,
      originalImagePrompt: scene.visualIntent,
    },
    visual,
    style: projectStyleProfile,
    trackPromptPlan: trackPromptPlan ? {
      trackPromptPlanId: trackPromptPlan.id,
      trackSourceCorpusId: trackPromptPlan.trackSourceCorpusId,
      generatedBy: trackPromptPlan.generatedBy,
      modelUsed: trackPromptPlan.modelUsed,
      trackSummary: trackPromptPlan.trackSummary,
      narrativeOrKnowledgeArc: trackPromptPlan.narrativeOrKnowledgeArc,
      consistencyHints: trackPromptPlan.consistencyHints,
      pagePlan,
    } : null,
    consistencyAssets: [],
    neighborScenes: buildNeighborSummary(importResult.scenes, scene),
    selectedSceneType: sceneType,
    constraints: [
      { code: 'source_fidelity', level: 'required', text: '保持本页绘本图片的主体、构图、角色外观和场景结构。' },
      { code: 'style_continuity', level: 'required', text: '保持全书儿童绘本插画风格。' },
      { code: 'local_scene_only', level: 'required', text: '不要把单页对象自动提升为全局一致性资产。' },
    ],
  };
}

function buildSceneVisualProfile(scene, project) {
  const haystack = `${scene.scriptText}\n${scene.visualIntent}`;
  const visibleCharacters = knownCharacters.filter((name) => haystack.includes(name));
  const visibleProps = knownProps.filter((name) => haystack.includes(name));
  const visibleSubjects = unique([
    project.title,
    project.englishName,
    haystack.includes('山楂') ? '山楂果' : null,
    haystack.includes('白兰') ? '白兰花' : null,
  ]);

  const locationDescription = locationHints.filter((hint) => haystack.includes(hint)).join('、') || '根据本页图片保持原始场景';

  return {
    sceneId: scene.id,
    visibleSubjects,
    visibleCharacters,
    visibleProps,
    locationDescription,
    composition: '保持本页原始绘本构图，不重新组合画面。',
    cameraFraming: inferCameraFraming(haystack),
    lighting: haystack.includes('自然光') ? '自然光' : '柔和儿童绘本光线',
    colorPalette: ['保留原图色彩关系'],
    localStyleTraits: ['本页绘本插画风格', '完整画面参考'],
    motionOpportunities: inferMotionOpportunities(scene, haystack),
    visualRisks: ['角色漂移', '场景结构改变', '风格突变'],
    confidence: 0.72,
    source: 'mockTextProvider',
  };
}

export function buildConsistencyCandidates(sceneContexts, project) {
  const entitySources = new Map();
  for (const context of sceneContexts) {
    const entities = [
      ...context.visual.visibleSubjects.map((name) => ({ name, type: 'subject' })),
      ...context.visual.visibleCharacters.map((name) => ({ name, type: 'character' })),
    ];
    for (const entity of entities) {
      if (!entity.name) continue;
      const key = `${entity.type}:${entity.name}`;
      const current = entitySources.get(key) ?? { ...entity, sourceSceneIds: [], sourcePages: [] };
      current.sourceSceneIds.push(context.scene.sceneId);
      current.sourcePages.push(context.scene.order);
      entitySources.set(key, current);
    }
  }

  return [...entitySources.values()]
    .filter((item) => item.sourcePages.length > 1 || item.name === project.title)
    .map((item) => ({
      id: stableId('consistency_candidate', [project.id, item.type, item.name]),
      projectId: project.id,
      entityType: item.type,
      name: item.name,
      status: 'candidate',
      sourceSceneIds: unique(item.sourceSceneIds),
      sourcePages: unique(item.sourcePages).sort((a, b) => a - b),
      evidence: '由 MockTextProvider 基于 text/imagePrompt 提取，等待用户确认。',
      confidence: item.name === project.title ? 0.92 : 0.76,
    }));
}

function buildPromptDraft(context, consistencyCandidates, options) {
  const confirmedCandidates = consistencyCandidates.filter((item) => item.status === 'confirmed');
  const pagePlan = context.trackPromptPlan?.pagePlan ?? null;
  const sceneTypeId = pagePlan?.recommendedSceneType ?? context.selectedSceneType;
  const sceneTypeRule = sceneTypeRuleText(sceneTypeId);
  const sourceFidelity = '以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。';
  const trackContext = buildTrackContextText(context);
  const intent = pagePlan?.sceneIntent ?? context.scene.scriptText;
  const subjectMotion = pagePlan?.motionFocus ?? motionText(context);
  const cameraMotion = cameraText({ ...context, selectedSceneType: sceneTypeId });
  const motionIntent = pagePlan?.motionIntent ?? defaultMotionIntentForSceneType(sceneTypeId, context.track.trackType);
  const motionPlan = buildMotionPlan(context, sceneTypeId, motionIntent, subjectMotion, cameraMotion);
  const motionPlanText = motionPlan.map((step) => `${step.time}：${step.action}；镜头：${step.camera}；环境：${step.environment}`).join('\n');
  const styleContinuity = `保持${context.style.styleTraits.join('、')}，不要改成写实摄影或其他画风。`;
  const assetContinuity = confirmedCandidates.length > 0
    ? `保持已确认一致性资产：${confirmedCandidates.map((item) => item.name).join('、')}。`
    : '本镜头只使用本页画面事实；未确认的一致性候选不强制写入。';
  const audioSync = context.source.narrationAudioAssetId
    ? '根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。'
    : '使用默认 8 秒舒缓节奏。';

  const blocks = [
    block('source_fidelity', 'Source Fidelity', 'continuity', sourceFidelity),
    block('track_context', 'Track Context', 'intent', trackContext),
    block('intent', 'Intent', 'intent', intent),
    block('scene_type', 'Scene Type', 'intent', sceneTypeRule),
    block('motion_plan', 'Motion Plan', 'motionPlan', motionPlanText),
    block('visual_anchors', 'Visual Anchors', 'continuity', (pagePlan?.visualAnchors ?? []).join('、') || '以本页图片和 imagePrompt 为视觉锚点。'),
    block('subject_motion', 'Subject Motion', 'subjectMotion', subjectMotion),
    block('camera_motion', 'Camera Motion', 'cameraMotion', cameraMotion),
    block('style_continuity', 'Style Continuity', 'style', styleContinuity),
    block('asset_continuity', 'Asset Continuity', 'continuity', assetContinuity),
    block('audio_sync', 'Audio Sync', 'audioSync', audioSync),
    block('negative_rules', 'Negative Rules', 'negative', negativePrompt),
  ];

  const positivePrompt = [
    sourceFidelity,
    `轨道上下文：${trackContext}`,
    `镜头意图：${intent}`,
    `分镜类型：${sceneTypeRule}`,
    `动态目的：${motionIntent}`,
    `动作时间线：${motionPlanText}`,
    `视觉锚点：${(pagePlan?.visualAnchors ?? []).join('、') || context.scene.visualIntent}`,
    `主体和环境运动：${subjectMotion}`,
    `镜头运动：${cameraMotion}`,
    `风格约束：${styleContinuity}`,
    `一致性约束：${assetContinuity}`,
    audioSync,
  ].join('\n');

  return {
    id: stableId('prompt_draft', [context.scene.sceneId, sceneTypeId, 1]),
    sceneId: context.scene.sceneId,
    trackId: context.track.trackId,
    trackType: context.track.trackType,
    trackPromptPlanId: context.trackPromptPlan?.trackPromptPlanId ?? null,
    version: 1,
    status: options.confirmDrafts ? 'confirmed' : 'draft',
    sourceContextHash: hashJson(context),
    templateId: 'picturebook-video-default-v1',
    templateVersion: 1,
    sceneTypeId,
    sceneTypeLabel: pagePlan?.sceneTypeLabel ?? sceneTypeLabel(sceneTypeId),
    motionIntent,
    motionPlan,
    display: pagePlan ? {
      sceneDisplayName: pagePlan.sceneDisplayName,
      sceneOneLineSummary: pagePlan.sceneOneLineSummary,
      sourceTextSummary: pagePlan.sourceTextSummary,
      visualBrief: pagePlan.visualBrief,
      knowledgePoint: pagePlan.knowledgePoint ?? null,
      storyBeat: pagePlan.storyBeat ?? null,
      shotGoal: pagePlan.shotGoal,
      reviewFocus: pagePlan.reviewFocus,
      durationPlan: pagePlan.durationPlan,
    } : null,
    generatedBy: 'mockTextProvider',
    modelUsed: 'mock-text-provider',
    blocks,
    positivePrompt,
    negativePrompt,
    durationSeconds: context.scene.durationTarget,
    aspectRatio: context.project.aspectRatio,
    inputImageAssetId: context.source.referenceImageAssetId,
    inputAudioAssetId: context.source.narrationAudioAssetId,
    warnings: ['MockTextProvider 输出只用于 Harness/开发测试；产品主链路应由 TextModelProvider 生成 PromptDraft。'],
    createdAt: options.now,
    updatedAt: options.now,
  };
}

function block(id, label, blockType, text) {
  return { id, label, blockType, required: true, editable: true, text };
}

function chooseSceneType(scene, track, totalScenes) {
  const text = `${scene.scriptText}\n${scene.visualIntent}`;
  if (track.trackType === 'science') {
    if (scene.order === 1) return 'science_establishing';
    if (/特写|细节|果|花|叶|树皮|枝/.test(text)) return 'science_close_up';
    if (/过程|生长|变化|变成|从.*到/.test(text)) return 'science_process';
    if (/比较|不同|一样|区别/.test(text)) return 'science_comparison';
    if (scene.order === totalScenes) return 'science_summary';
    return 'science_observation';
  }

  if (scene.order === 1) return 'story_establishing';
  if (scene.order === totalScenes) return 'story_ending';
  if (/发现|看见|找到|突然/.test(text)) return 'story_reveal';
  if (/开心|害怕|惊讶|难过|勇敢|笑|哭|紧张/.test(text)) return 'story_emotion';
  if (/跑|跳|摘|拿|走|飞|抱|推|拉/.test(text)) return 'story_character_action';
  return 'story_transition';
}

function fallbackSceneType(trackType, index, totalScenes) {
  if (trackType === 'science') {
    if (index === 0) return 'science_establishing';
    if (index === totalScenes - 1) return 'science_summary';
    return 'science_observation';
  }
  if (index === 0) return 'story_establishing';
  if (index === totalScenes - 1) return 'story_ending';
  return 'story_transition';
}

function sceneTypeRuleText(sceneType) {
  const map = {
    science_establishing: '科普开场建立镜头，清楚介绍主体和环境。',
    science_observation: '科普观察镜头，稳定展示主体和关键知识点。',
    science_close_up: '科普细节特写，缓慢呈现局部结构。',
    science_process: '科普过程镜头，表现轻微变化但不夸张变形。',
    science_comparison: '科普对比镜头，保持构图稳定和信息清晰。',
    science_summary: '科普总结镜头，节奏平稳收束。',
    story_establishing: '故事开场建立镜头，呈现地点、气氛和角色关系。',
    story_character_action: '故事角色行动镜头，用小幅动作表达剧情。',
    story_emotion: '故事情绪镜头，突出角色表情和温柔节奏。',
    story_transition: '故事过渡镜头，平稳连接前后场景。',
    story_reveal: '故事发现镜头，通过轻微推进表现发现或转折。',
    story_ending: '故事结尾收束镜头，保持柔和稳定。',
  };
  return map[sceneType] ?? '自定义分镜，保持本页绘本图事实。';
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

function defaultMotionIntentForSceneType(sceneTypeId, trackType) {
  const map = {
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
  return map[sceneTypeId] ?? (trackType === 'science' ? 'stable_observation' : 'character_action');
}

function buildMotionPlan(context, sceneTypeId, motionIntent, subjectMotion, cameraMotion) {
  if (motionIntent === 'stable_observation') {
    return [
      { time: '0-2s', action: '建立本页主体和关键细节，保持结构清楚。', camera: '固定或极缓慢推进。', environment: '光线和局部元素自然变化。' },
      { time: '2-5s', action: subjectMotion, camera: cameraMotion, environment: '视觉锚点保持清晰，不让主体变形。' },
      { time: '5-8s', action: '收束到知识点或局部结构。', camera: '镜头停稳。', environment: '环境微动减弱。' },
    ];
  }

  if (motionIntent === 'process_action') {
    return [
      { time: '0-2s', action: '建立过程起点和关键对象。', camera: '镜头稳定对准过程区域。', environment: '背景保持绘本风格。' },
      { time: '2-5s', action: subjectMotion, camera: cameraMotion, environment: '局部元素按步骤产生可信变化。' },
      { time: '5-8s', action: '过程结果清楚呈现，动作自然收束。', camera: '镜头停在结果或知识点上。', environment: '避免夸张变形和闪烁。' },
    ];
  }

  if (motionIntent === 'character_action') {
    return [
      { time: '0-2s', action: '角色保持输入图身份并开始产生视线或姿态变化。', camera: '建立角色和目标物的关系。', environment: '光影和背景保持稳定。' },
      { time: '2-5s', action: subjectMotion, camera: cameraMotion, environment: '道具、树叶或背景元素配合角色动作自然变化。' },
      { time: '5-8s', action: '角色动作或表情完成，情绪落点清楚。', camera: '镜头停在角色反应或目标物上。', environment: '动态减弱，画面稳定收束。' },
    ];
  }

  return [
    { time: '0-2s', action: '建立画面主体和观看方向。', camera: '从原图构图开始。', environment: '保持绘本风格。' },
    { time: '2-5s', action: subjectMotion, camera: cameraMotion, environment: '关键元素产生自然变化。' },
    { time: '5-8s', action: '动作收束到镜头目标。', camera: '镜头停稳。', environment: '画面稳定结束。' },
  ];
}

function motionText(context) {
  if (context.track.trackType === 'science') {
    if (context.selectedSceneType === 'science_close_up') return '主体细节轻微显现，叶片、花朵或果实有非常轻的自然动态。';
    if (context.selectedSceneType === 'science_process') return '表现轻微、连续、可信的自然变化，不做夸张生长或变形。';
    return '主体保持稳定，环境有轻微自然动态，例如树叶轻摇、光线缓慢变化。';
  }

  if (context.selectedSceneType === 'story_character_action') return '角色做小幅、清晰、温和的动作，保持原图角色外观。';
  if (context.selectedSceneType === 'story_emotion') return '角色通过眨眼、转头、身体前倾或表情变化表达情绪，动作清楚但不夸张。';
  return '角色根据本页剧情产生可见动作，例如看向目标、探身、抬爪、移动或互动，动作温和且保持原图身份。';
}

function cameraText(context) {
  if (context.selectedSceneType.endsWith('close_up')) return '缓慢推近到细节，镜头稳定，不旋转。';
  if (context.selectedSceneType.includes('establishing')) return '从原始构图缓慢推进或上移，建立角色与目标物的空间关系。';
  if (context.selectedSceneType.includes('reveal')) return '跟随角色视线或动作缓慢推进到发现点，避免快速变焦。';
  return '固定、缓慢平移或跟随视线移动，保持原图构图关系稳定。';
}

function inferCameraFraming(text) {
  if (/特写|近景|细节/.test(text)) return '中近景或特写，遵循原图构图';
  if (/远景|全景|山坡|森林/.test(text)) return '远景或全景，遵循原图构图';
  return '遵循原图景别';
}

function inferMotionOpportunities(scene, text) {
  const options = [];
  if (/树|叶|花|果|植物|森林/.test(text)) options.push('树叶、花朵或果实轻微自然摆动');
  if (/光|阳光|自然光/.test(text)) options.push('光线缓慢变化');
  if (/跑|跳|摘|拿|走|飞|抱/.test(text)) options.push('角色做小幅动作');
  if (options.length === 0) options.push('镜头轻微推进，环境保持细微动态');
  return options;
}

function inferMotionFocus(text, imagePrompt, trackType) {
  const haystack = `${text}\n${imagePrompt}`;
  if (trackType === 'science') {
    if (/特写|细节|花|叶|果|枝|树皮/.test(haystack)) return '围绕本页知识点做极轻微细节动态，保持结构准确。';
    return '主体稳定呈现，环境有轻微自然动态，不加入拟人动作。';
  }
  if (/跑|跳|摘|拿|走|飞|抱|推|拉/.test(haystack)) return '角色做小幅、清晰、温和的动作，服务当前剧情。';
  if (/开心|害怕|惊讶|难过|勇敢|笑|哭|紧张/.test(haystack)) return '通过轻微表情和姿态变化表现情绪。';
  return '保持绘本式轻微动态，镜头节奏舒缓。';
}

function extractVisualAnchors(imagePrompt, topic) {
  const anchors = [topic];
  const candidates = [
    '儿童绘本插画', '全画幅', '自然光', '山坡', '森林', '花园', '树下', '雪地',
    '山楂果', '白兰花', '叶子', '花朵', '果实', '小狐狸', '小熊', '红松鼠果果',
    '柔和色彩', '细腻画面', '水彩质感',
  ];
  for (const candidate of candidates) {
    if (imagePrompt.includes(candidate)) anchors.push(candidate);
  }
  return unique(anchors).slice(0, 8);
}

function buildPageDisplayPlan(page, corpus, sceneType) {
  const sourceTextSummary = summarizeText(page.text, 52);
  const visualBrief = summarizeVisualBrief(page.imagePrompt, corpus.topic);
  const corePhrase = corpus.trackType === 'science'
    ? extractScienceCorePhrase(page.text, page.imagePrompt, corpus.topic)
    : extractStoryCorePhrase(page.text, page.imagePrompt);
  const sceneDisplayName = compactDisplayName(corePhrase || sourceTextSummary, corpus.trackType, page.order);
  const sceneOneLineSummary = corpus.trackType === 'science'
    ? `讲清${corePhrase || corpus.topic}，并保持本页植物科普信息准确。`
    : `表现${corePhrase || '本页剧情'}，保持角色动作和情绪连续。`;
  const shotGoal = corpus.trackType === 'science'
    ? `用${sceneTypeLabel(sceneType)}镜头把“${corePhrase || corpus.topic}”转成稳定、清楚的图生视频片段。`
    : `用${sceneTypeLabel(sceneType)}镜头推进“${corePhrase || '本页剧情'}”，动作温和且不改变原图关系。`;
  const reviewFocus = buildReviewFocus(page, corpus.trackType, corePhrase);

  return {
    sceneDisplayName,
    sceneOneLineSummary,
    sourceTextSummary,
    visualBrief,
    knowledgePoint: corpus.trackType === 'science' ? (corePhrase || sourceTextSummary) : undefined,
    storyBeat: corpus.trackType === 'story' ? (corePhrase || sourceTextSummary) : undefined,
    shotGoal,
    reviewFocus,
  };
}

function buildSceneIntent(page, corpus, display = null) {
  const base = display?.sourceTextSummary ?? summarizeText(page.text, 90);
  if (corpus.trackType === 'science') return `围绕“${corpus.topic}”准确表达本页知识点：${base}`;
  return `延续“${corpus.topic}”故事线，表现本页剧情：${base}`;
}

function summarizeVisualBrief(imagePrompt, topic) {
  const anchors = extractVisualAnchors(imagePrompt, topic);
  const brief = anchors.length > 0 ? anchors.join('、') : summarizeText(imagePrompt, 70);
  return summarizeText(brief, 72);
}

function extractScienceCorePhrase(text, imagePrompt, topic) {
  const haystack = `${text}\n${imagePrompt}`;
  const candidates = [
    ['冰糖葫芦', '冰糖葫芦从哪里来'],
    ['北方', '北方耐寒环境'],
    ['小刺', '枝条小刺与叶片结构'],
    ['叶子', '叶片结构'],
    ['小花', '春天开花与授粉'],
    ['花粉', '春天开花与授粉'],
    ['绿色变成', '果实成熟变红'],
    ['深红色', '果实成熟变红'],
    ['皮孔', '山楂果皮孔'],
    ['交换气体', '果皮小点交换气体'],
    ['糖浆', '山楂做成冰糖葫芦'],
    ['有机酸', '山楂有机酸与消化'],
    ['种子', '种子传播和发芽'],
    ['发芽', '种子传播和发芽'],
    ['香气', '白兰花香气'],
    ['常绿大乔木', '常绿大乔木特征'],
    ['大叶子', '宽大叶片遮阴'],
    ['花瓣', '白兰花细长花瓣'],
    ['挥发油', '花瓣挥发油香气'],
    ['南方', '南方温暖环境'],
    ['花手环', '白兰花用途'],
    ['净化空气', '香气与观赏价值'],
  ];
  const found = candidates.find(([needle]) => haystack.includes(needle));
  return found?.[1] ?? `${topic}主体介绍`;
}

function extractStoryCorePhrase(text, imagePrompt) {
  const haystack = `${text}\n${imagePrompt}`;
  const candidates = [
    ['直流口水', '发现红果'],
    ['好酸', '尝到酸果'],
    ['酸得', '酸味反应'],
    ['蜂蜜', '寻找甜味办法'],
    ['糖浆', '制作冰糖葫芦'],
    ['冰糖葫芦', '分享冰糖葫芦'],
    ['散步', '闻到神秘香味'],
    ['神秘的香味', '寻找香味来源'],
    ['面包店', '询问面包香味'],
    ['小熊', '小熊排除线索'],
    ['小蜜蜂', '询问蜂蜜香味'],
    ['闭上眼睛', '跟随香味前进'],
    ['躲着许多', '发现白兰花'],
    ['夏夜', '白兰树送来香气'],
  ];
  const found = candidates.find(([needle]) => haystack.includes(needle));
  return found?.[1] ?? summarizeText(text, 18);
}

function compactDisplayName(phrase, trackType, order) {
  const clean = String(phrase ?? '')
    .replace(/[“”"'，。！？、：；,.!?;:]/g, '')
    .replace(/\s+/g, '')
    .trim();
  if (!clean) return `${trackType === 'science' ? '科普' : '故事'}镜头${String(order).padStart(2, '0')}`;
  return clean.length > 16 ? clean.slice(0, 16) : clean;
}

function buildReviewFocus(page, trackType, corePhrase) {
  const focus = ['是否保持本页输入图构图和主体外观', '运动是否轻微稳定'];
  if (trackType === 'science') focus.unshift(`知识点是否准确：${corePhrase || summarizeText(page.text, 18)}`);
  if (trackType === 'story') focus.unshift(`剧情动作是否清楚：${corePhrase || summarizeText(page.text, 18)}`);
  if (/角色|小狐狸|小熊|松鼠|木木|果果/.test(`${page.text}\n${page.imagePrompt}`)) focus.push('角色身份和表情是否没有漂移');
  if (/特写|细节|小刺|皮孔|花瓣|叶子/.test(`${page.text}\n${page.imagePrompt}`)) focus.push('细节是否没有变形或闪烁');
  return unique(focus).slice(0, 4);
}

function buildDurationPlan(page) {
  return {
    narrationDurationSeconds: null,
    targetClipDurationSeconds: 8,
    strategy: page.audioAssetId ? 'default_scene_duration_until_audio_probe' : 'default_scene_duration',
    note: page.audioAssetId ? 'MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。' : '缺少旁白音频，使用默认 8 秒。',
  };
}

function buildTrackContextText(context) {
  const plan = context.trackPromptPlan;
  if (!plan) return `${context.track.trackName}，按当前页正文和画面描述生成。`;
  const arc = plan.narrativeOrKnowledgeArc.slice(0, 3).join(' / ');
  return `${context.track.trackName}：${plan.trackSummary}；轨道结构：${arc}。`;
}

function buildTrackArc(corpus) {
  if (corpus.trackType === 'science') {
    return [
      `建立${corpus.topic}的整体认识`,
      '按页观察外形、结构、环境或变化',
      '用稳定镜头突出知识点',
      '收束为清晰、可信的科普表达',
    ];
  }
  return [
    `建立${corpus.topic}故事场景和角色关系`,
    '推动发现、行动或情绪变化',
    '保持跨页角色和画风连续',
    '用柔和结尾完成故事收束',
  ];
}

function buildRiskNotes(page) {
  const risks = ['保持输入图事实，不新增主要角色'];
  if (/文字|字幕/.test(page.imagePrompt)) risks.push('避免生成画面文字或字幕烧录');
  if (/特写|细节/.test(page.imagePrompt)) risks.push('特写镜头需避免主体变形和边缘闪烁');
  return risks;
}

function buildNeighborSummary(allScenes, scene) {
  const trackScenes = allScenes.filter((item) => item.trackId === scene.trackId).sort((a, b) => a.order - b.order);
  const index = trackScenes.findIndex((item) => item.id === scene.id);
  return {
    previousSceneSummary: index > 0 ? summarizeScene(trackScenes[index - 1]) : null,
    nextSceneSummary: index < trackScenes.length - 1 ? summarizeScene(trackScenes[index + 1]) : null,
  };
}

function summarizeScene(scene) {
  return {
    sceneId: scene.id,
    order: scene.order,
    text: summarizeText(scene.scriptText, 80),
  };
}

function summarizeText(text, maxLength) {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;
  return `${clean.slice(0, maxLength)}...`;
}

function unique(values) {
  return [...new Set(values.filter(Boolean))];
}
