import { mkdir, copyFile, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');
const harnessRoot = path.resolve(__dirname, '..');
const prototypeRoot = path.join(repoRoot, 'prototype');

const subjects = [
  { id: 'hawthorn', outputDir: '山楂树', assetSlug: 'hawthorn', updated: '今天 10:42' },
  { id: 'white-champaca', outputDir: '白兰树', assetSlug: 'white-champaca', updated: '今天 10:36' },
];

const sceneTypeLabelById = {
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

const promptBlockLabels = {
  source_fidelity: ['来源保真', 'image_search'],
  track_context: ['轨道上下文', 'account_tree'],
  intent: ['镜头意图', 'fact_check'],
  scene_type: ['分镜类型', 'view_timeline'],
  visual_anchors: ['视觉锚点', 'center_focus_strong'],
  subject_motion: ['主体运动', 'directions_run'],
  camera_motion: ['镜头运动', 'videocam'],
  style_continuity: ['风格一致', 'palette'],
  asset_continuity: ['资产一致', 'hub'],
  audio_sync: ['音频节奏', 'graphic_eq'],
  negative_rules: ['避免事项', 'block'],
};

const records = [];

for (const subject of subjects) {
  const snapshotPath = path.join(harnessRoot, 'output', subject.outputDir, 'walking-skeleton-snapshot.json');
  const snapshot = JSON.parse(await readFile(snapshotPath, 'utf8'));
  records.push(await buildProjectRecord(subject, snapshot));
}

const projectsById = Object.fromEntries(records.map((record) => [record.id, record]));
const defaultProject = records[0];
const file = `// Generated from mvp-harness/output snapshots. Do not edit by hand; run \`npm run build:prototype-data\` in mvp-harness.\n\n${exportConst('harnessDefaultProjectId', defaultProject.id)}\n\n${exportConst('harnessProjectRecords', records.map((record) => ({ id: record.id, subjectName: record.subjectName, project: record.project })))}\n\n${exportConst('harnessProjectsById', projectsById)}\n\n${exportConst('harnessProjects', records.map((record) => record.project))}\n\n${exportConst('harnessTracks', defaultProject.tracks)}\n\n${exportConst('harnessSceneTypeById', defaultProject.sceneTypeById)}\n\n${exportConst('harnessVersions', defaultProject.versions)}\n\n${exportConst('harnessGenerationJobs', defaultProject.generationJobs)}\n\n${exportConst('harnessReviewClips', defaultProject.reviewClips)}\n\n${exportConst('harnessConsistencyAssets', defaultProject.consistencyAssets)}\n\n${exportConst('harnessConsistencyAssetTypes', defaultProject.consistencyAssetTypes)}\n\n${exportConst('harnessDefaultConsistencyAssetId', defaultProject.defaultConsistencyAssetId)}\n\n${exportConst('harnessOverviewData', defaultProject.overviewData)}\n`;

await writeFile(path.join(prototypeRoot, 'src', 'harnessSampleData.js'), file, 'utf8');
console.log(`Wrote ${path.relative(repoRoot, path.join(prototypeRoot, 'src', 'harnessSampleData.js'))}`);

async function buildProjectRecord(subject, snapshot) {
  const imported = snapshot.import;
  const promptProtocol = snapshot.promptProtocol;
  const generation = snapshot.generation;
  const projectTitle = `${imported.project.title}绘本视频`;
  const sceneById = new Map(imported.scenes.map((scene) => [scene.id, scene]));
  const assetById = new Map(imported.assets.map((asset) => [asset.id, asset]));
  const promptBySceneId = new Map(promptProtocol.promptDrafts.map((prompt) => [prompt.sceneId, prompt]));
  const planByTrackId = new Map(promptProtocol.trackPromptPlans.map((plan) => [plan.trackId, plan]));
  const uiSceneIdBySourceId = new Map();
  const uiSceneBySourceId = new Map();
  const tracks = {};
  const sceneTypeById = {};

  for (const track of [...imported.tracks].sort((a, b) => a.order - b.order)) {
    const trackPlan = planByTrackId.get(track.id);
    const trackScenes = imported.scenes
      .filter((scene) => scene.trackId === track.id)
      .sort((a, b) => a.order - b.order);
    const scenes = [];

    for (const scene of trackScenes) {
      const prompt = promptBySceneId.get(scene.id);
      const pagePlan = trackPlan?.pagePlans.find((item) => item.sceneId === scene.id) ?? prompt?.display ?? {};
      const uiSceneId = `${track.trackType}_${String(scene.order).padStart(2, '0')}`;
      const imagePath = await ensurePrototypeImage(subject, scene, track.trackType, assetById.get(scene.referenceImageAssetId));
      const promptBlocks = (prompt?.blocks ?? []).map((block) => {
        const [label, icon] = promptBlockLabels[block.id] ?? [block.label, 'notes'];
        return {
          id: block.id,
          label,
          icon,
          blockType: block.blockType,
          required: block.required,
          editable: block.editable,
          text: block.text,
        };
      });
      const blockText = Object.fromEntries(promptBlocks.map((block) => [block.id, block.text]));
      const duration = pagePlan.durationPlan?.targetClipDurationSeconds ?? prompt?.durationSeconds ?? 8;
      const sceneTypeId = pagePlan.recommendedSceneType ?? prompt?.sceneTypeId ?? 'custom_basic';
      const sceneTypeLabel = pagePlan.sceneTypeLabel ?? prompt?.sceneTypeLabel ?? sceneTypeLabelById[sceneTypeId] ?? '普通镜头';

      const uiScene = {
        id: uiSceneId,
        sourceSceneId: scene.id,
        number: String(scene.order).padStart(2, '0'),
        title: pagePlan.sceneDisplayName ?? scene.title,
        summary: pagePlan.sceneOneLineSummary ?? summarizeText(scene.scriptText, 42),
        text: scene.scriptText,
        imagePrompt: scene.visualIntent,
        sourceTextSummary: pagePlan.sourceTextSummary ?? summarizeText(scene.scriptText, 48),
        visualBrief: pagePlan.visualBrief ?? summarizeText(scene.visualIntent, 64),
        knowledgePoint: pagePlan.knowledgePoint ?? null,
        storyBeat: pagePlan.storyBeat ?? null,
        shotGoal: pagePlan.shotGoal ?? blockText.intent ?? scene.scriptText,
        reviewFocus: pagePlan.reviewFocus ?? ['保持输入图事实', '运动轻微稳定'],
        visualAnchors: pagePlan.visualAnchors ?? [],
        riskNotes: pagePlan.riskNotes ?? [],
        durationPlan: pagePlan.durationPlan ?? { narrationDurationSeconds: null, targetClipDurationSeconds: duration, strategy: 'default_scene_duration', note: '使用默认时长。' },
        status: '待审看',
        statusTone: 'yellow',
        duration,
        image: imagePath,
        intent: blockText.intent ?? pagePlan.sceneIntent ?? scene.scriptText,
        motion: blockText.subject_motion ?? pagePlan.motionFocus ?? '',
        camera: blockText.camera_motion ?? '',
        keep: [blockText.source_fidelity, blockText.style_continuity, blockText.asset_continuity].filter(Boolean).join('\n'),
        avoid: blockText.negative_rules ?? '',
        promptBlocks,
        positivePrompt: prompt?.positivePrompt ?? '',
        negativePrompt: prompt?.negativePrompt ?? '',
        promptDraftId: prompt?.id ?? null,
        promptGeneratedBy: prompt?.generatedBy ?? 'mockTextProvider',
        trackPromptPlanId: trackPlan?.id ?? null,
        sceneType: sceneTypeLabel,
        sceneTypeId,
        sceneTypeLabel,
        imageFile: scene.sourcePage.image ?? `image_${scene.order}.jpg`,
        audioFile: scene.sourcePage.audio ?? `audio_${scene.order}.mp3`,
      };

      scenes.push(uiScene);
      uiSceneIdBySourceId.set(scene.id, uiSceneId);
      uiSceneBySourceId.set(scene.id, uiScene);
      sceneTypeById[uiSceneId] = sceneTypeLabel;
    }

    tracks[track.trackType] = {
      label: track.name,
      summary: `${track.name}已生成轨道理解计划：${trackPlan?.trackSummary ?? '等待模型理解。'}`,
      trackPromptPlan: {
        id: trackPlan?.id ?? null,
        modelUsed: trackPlan?.modelUsed ?? null,
        generatedBy: trackPlan?.generatedBy ?? null,
        summary: trackPlan?.trackSummary ?? '',
        arc: trackPlan?.narrativeOrKnowledgeArc ?? [],
        warnings: trackPlan?.warnings ?? [],
        consistencyHints: trackPlan?.consistencyHints ?? [],
      },
      stats: [
        ['素材', `${scenes.length}/${scenes.length}`],
        ['提示词', `${scenes.length}/${scenes.length}`],
        ['片段', `${scenes.length}/${scenes.length}`],
        ['通过', `0/${scenes.length}`],
      ],
      assetSummary: {
        imageCount: scenes.length,
        audioCount: scenes.length,
        textCount: scenes.length,
        promptCount: scenes.length,
        consistencyRefs: promptProtocol.consistencyCandidates.length,
      },
      consistencySummary: consistencySummary(promptProtocol.consistencyCandidates, track.trackType, imported.project.title),
      locationSummary: track.trackType === 'science' ? '自然环境 / 局部细节' : `${imported.project.title}相关故事场景`,
      scenes,
    };
  }

  const generationJobs = generation.generationJobs.map((job, index) => {
    const sourceScene = sceneById.get(job.sceneId);
    const scene = uiSceneBySourceId.get(job.sceneId);
    const prompt = promptBySceneId.get(job.sceneId);
    return {
      id: job.id,
      sceneId: uiSceneIdBySourceId.get(job.sceneId),
      trackId: sourceScene?.trackType ?? 'science',
      scene: sceneLabel(scene),
      track: tracks[sourceScene?.trackType]?.label ?? '视频轨道',
      model: 'Wan 2.7 I2V',
      status: '待审看',
      statusTone: 'green',
      statusGroup: 'review',
      progress: 100,
      progressLabel: '完成',
      next: '进入片段审看',
      duration: `${prompt?.durationSeconds ?? scene?.duration ?? 8} 秒`,
      ratio: prompt?.aspectRatio ?? imported.project.aspectRatio,
      startedAt: index < 8 ? '今天 10:42' : '今天 10:36',
      eta: '已完成',
      image: scene?.image ?? '',
      prompt: prompt?.positivePrompt ?? '',
      input: [scene?.imageFile ?? 'image.jpg', scene?.audioFile ?? 'audio.mp3', `Prompt v${prompt?.version ?? 1}`, `TrackPlan ${prompt?.trackPromptPlanId ? '已绑定' : '缺失'}`],
      params: ['运动强度：中', '音频驱动：关闭', 'prompt_extend：开启'],
      errorReason: '',
      action: '去审看',
    };
  });

  const reviewClips = generation.clipCandidates.map((clip) => {
    const sourceScene = sceneById.get(clip.sceneId);
    const scene = uiSceneBySourceId.get(clip.sceneId);
    const prompt = promptBySceneId.get(clip.sceneId);
    return {
      id: clip.id,
      sceneId: uiSceneIdBySourceId.get(clip.sceneId),
      trackId: sourceScene?.trackType ?? 'science',
      scene: sceneLabel(scene),
      track: tracks[sourceScene?.trackType]?.label ?? '视频轨道',
      status: '待审看',
      tone: 'yellow',
      version: 'V1',
      versionCount: 1,
      duration: `${clip.durationSeconds ?? scene?.duration ?? 8} 秒`,
      ratio: prompt?.aspectRatio ?? imported.project.aspectRatio,
      image: scene?.image ?? '',
      prompt: prompt?.positivePrompt ?? '',
      audio: scene?.audioFile ?? 'audio.mp3',
      source: 'Mock Video Provider · 今天 10:42',
      checklist: scene?.reviewFocus ?? ['主体稳定', '镜头运动轻微', '没有额外文字'],
      versions: [{ label: 'V1', status: '当前', image: scene?.image ?? '' }],
    };
  });

  const consistencyAssets = buildConsistencyAssets(subject, imported, promptProtocol, uiSceneBySourceId);
  const overviewData = buildOverviewData(imported, tracks, consistencyAssets.project.length, subject.updated);
  const project = {
    id: subject.id,
    title: projectTitle,
    type: '绘本视频化',
    ratio: imported.project.aspectRatio,
    status: '待审看',
    statusTone: 'yellow',
    tracks: imported.tracks.length,
    scenes: imported.scenes.length,
    clips: `${generation.clipCandidates.length}/${imported.scenes.length}`,
    updated: subject.updated,
    cover: tracks.story?.scenes[0]?.image ?? tracks.science?.scenes[0]?.image,
    progressLabel: `${generation.clipCandidates.length}/${imported.scenes.length} Mock 片段`,
    nextAction: `审看${imported.project.title}样例的 Mock 片段，并确认分镜理解是否准确。`,
    nextTarget: 'review',
    blockers: consistencyAssets.project.length,
    trackProgress: [
      ['科普', `${tracks.science?.scenes.length ?? 0}/${tracks.science?.scenes.length ?? 0}`],
      ['故事', `${tracks.story?.scenes.length ?? 0}/${tracks.story?.scenes.length ?? 0}`],
    ],
  };

  return {
    id: subject.id,
    subjectName: imported.project.title,
    project,
    tracks,
    sceneTypeById,
    versions: reviewClips.slice(0, 3).map((clip, index) => ({ id: `v${index + 1}`, label: `V${index + 1}`, status: clip.status, image: clip.image })),
    generationJobs,
    reviewClips,
    consistencyAssets,
    consistencyAssetTypes: buildConsistencyAssetTypes(consistencyAssets),
    defaultConsistencyAssetId: consistencyAssets.project[0]?.id ?? consistencyAssets.global[0].id,
    overviewData,
  };
}

async function ensurePrototypeImage(subject, scene, trackType, asset) {
  const relativePath = `/assets/harness/${subject.assetSlug}/${trackType}/${scene.sourcePage.image}`;
  if (!asset?.absolutePath) return relativePath;
  const targetDir = path.join(prototypeRoot, 'public', 'assets', 'harness', subject.assetSlug, trackType);
  await mkdir(targetDir, { recursive: true });
  await copyFile(asset.absolutePath, path.join(targetDir, scene.sourcePage.image));
  return relativePath;
}

function buildConsistencyAssets(subject, imported, promptProtocol, uiSceneBySourceId) {
  const sceneById = new Map(imported.scenes.map((scene) => [scene.id, scene]));
  const projectAssets = promptProtocol.consistencyCandidates.map((candidate) => {
    const firstScene = sceneById.get(candidate.sourceSceneIds[0]);
    const trackType = firstScene?.trackType ?? 'science';
    const image = firstScene ? `/assets/harness/${subject.assetSlug}/${trackType}/${firstScene.sourcePage.image}` : `/assets/harness/${subject.assetSlug}/science/image_1.jpg`;
    const type = candidate.entityType === 'subject' || candidate.entityType === 'character' ? 'characters' : 'props';
    return {
      id: candidate.id,
      type,
      typeLabel: type === 'characters' ? '角色 / 主体' : '道具',
      name: candidate.name,
      summary: `${candidate.sourcePages.length} 个场景中出现，等待用户确认是否作为一致性资产。`,
      status: candidate.status === 'confirmed' ? '已确认' : '候选',
      tone: candidate.status === 'confirmed' ? 'green' : 'yellow',
      usage: `${candidate.sourcePages.length} 个场景`,
      source: 'Harness 候选',
      strength: candidate.confidence > 0.9 ? '强约束候选' : '普通候选',
      image,
      fixed: ['主体身份', '主要外观', '儿童绘本风格'],
      variable: ['轻微表情', '姿态小幅变化', '环境光线'],
      forbidden: ['不要改变身份', '不要新增主要角色', '不要写实化'],
      references: candidate.sourceSceneIds.map((sceneId) => {
        const scene = uiSceneBySourceId.get(sceneId);
        return scene ? `场景 ${scene.number} · ${scene.title}` : '来源场景';
      }),
      promptPreview: `保持${candidate.name}在相关场景中的身份、外观和风格连续，遵循本页输入图，不要擅自新增或改写主体。`,
      refs: [
        ['主参考', image],
        ['来源页', image],
        ['同风格', `/assets/harness/${subject.assetSlug}/story/image_1.jpg`],
      ],
    };
  });

  const styleAsset = {
    id: `${subject.id}_style_asset`,
    type: 'styles',
    typeLabel: '风格',
    name: `${imported.project.title}儿童绘本风格`,
    summary: '由全项目图片和 imagePrompt 归纳，保持全书统一风格。',
    status: '候选',
    tone: 'yellow',
    usage: `${imported.scenes.length} 个场景`,
    source: 'ProjectStyleProfile',
    strength: '项目级候选',
    image: `/assets/harness/${subject.assetSlug}/science/image_1.jpg`,
    fixed: ['儿童绘本插画', '自然光', '柔和但清晰的色彩'],
    variable: ['局部季节', '镜头距离', '轻微环境动态'],
    forbidden: ['不要写实摄影', '不要暗黑恐怖', '不要风格突变'],
    references: ['全项目'],
    promptPreview: '保持全书儿童绘本插画风格、自然光和柔和色彩，不要切换到写实摄影。',
    refs: [
      ['科普风格', `/assets/harness/${subject.assetSlug}/science/image_1.jpg`],
      ['故事风格', `/assets/harness/${subject.assetSlug}/story/image_1.jpg`],
      ['细节页', `/assets/harness/${subject.assetSlug}/science/image_4.jpg`],
    ],
  };

  const ruleAsset = {
    id: `${subject.id}_rule_asset`,
    type: 'rules',
    typeLabel: '约束规则',
    name: '图生视频来源保真',
    summary: '每页完整绘本图是主视觉事实源，禁止重绘成新画面。',
    status: '已确认',
    tone: 'green',
    usage: `${imported.scenes.length} 个场景`,
    source: 'PromptPolicy',
    strength: '强约束',
    image: `/assets/harness/${subject.assetSlug}/science/image_1.jpg`,
    fixed: ['保持构图', '保持主体外观', '保持场景结构'],
    variable: ['轻微镜头推进', '树叶光线微动', '角色小幅动作'],
    forbidden: ['新增主角', '改变场景', '生成文字水印'],
    references: ['全部 PromptDraft'],
    promptPreview: '以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。',
    refs: [
      ['主参考', `/assets/harness/${subject.assetSlug}/science/image_1.jpg`],
      ['故事页', `/assets/harness/${subject.assetSlug}/story/image_1.jpg`],
      ['细节页', `/assets/harness/${subject.assetSlug}/science/image_6.jpg`],
    ],
  };

  return {
    project: [...projectAssets, styleAsset, ruleAsset],
    global: [{ ...styleAsset, id: 'global_picturebook_style', name: '全局儿童绘本风格母版', source: '全局资产库', status: '全局母版', tone: 'blue', usage: '可复用' }],
  };
}

function buildConsistencyAssetTypes(consistencyAssets) {
  const types = [
    ['characters', 'attribution', '角色 / 主体'],
    ['locations', 'landscape', '场景 / 地点'],
    ['styles', 'palette', '风格'],
    ['props', 'category', '道具'],
    ['rules', 'rule', '约束规则'],
  ];
  return types.map(([id, icon, label]) => ({
    id,
    icon,
    label,
    projectCount: consistencyAssets.project.filter((item) => item.type === id).length,
    globalCount: consistencyAssets.global.filter((item) => item.type === id).length,
  }));
}

function buildOverviewData(imported, tracks, consistencyCount, updated) {
  const sceneCount = imported.scenes.length;
  return {
    title: `${imported.project.title}绘本视频`,
    type: '绘本视频化',
    ratio: imported.project.aspectRatio,
    sceneCount,
    summaryTiles: [
      { label: '项目阶段', value: '片段审看', note: `${sceneCount} 个 Mock 片段等待确认` },
      { label: '素材完整度', value: '100%', note: `${sceneCount} 图 + ${sceneCount} 音频已绑定` },
      { label: 'Prompt 确认', value: `${sceneCount}/${sceneCount}`, note: '由 Harness 生成并模拟确认' },
      { label: '导出状态', value: '未就绪', note: '等待审看通过后导出' },
    ],
    workflowSteps: [
      { icon: 'drive_folder_upload', label: '导入分析', state: '已完成', tone: 'green' },
      { icon: 'perm_media', label: '素材核验', state: '已完成', tone: 'green' },
      { icon: 'hub', label: '一致性确认', state: '需确认', tone: 'yellow' },
      { icon: 'view_timeline', label: '分镜 Prompt', state: `${sceneCount}/${sceneCount}`, tone: 'green' },
      { icon: 'auto_awesome_motion', label: '生成队列', state: 'Mock 完成', tone: 'green' },
      { icon: 'rate_review', label: '片段审看', state: '当前阶段', tone: 'yellow' },
      { icon: 'download', label: '成片导出', state: '未就绪', tone: 'gray' },
    ],
    overviewTracks: Object.entries(tracks).map(([id, track]) => ({
      id,
      label: track.label,
      status: '待审看',
      tone: 'yellow',
      image: track.scenes[0].image,
      note: `${track.scenes.length} 个${track.label.replace('视频', '')}片段已由 Mock Provider 生成，等待审看采用。`,
      action: '去审看',
      handlerKey: 'review',
      metrics: [['场景', String(track.scenes.length)], ['素材', `${track.scenes.length}/${track.scenes.length}`], ['音频', `${track.scenes.length}/${track.scenes.length}`], ['Prompt', `${track.scenes.length}/${track.scenes.length}`], ['片段', `${track.scenes.length}/${track.scenes.length}`], ['通过', `0/${track.scenes.length}`]],
    })),
    blockers: [
      { icon: 'rate_review', title: `审看 ${sceneCount} 个片段`, detail: 'Mock 生成已完成，需要选择可采用版本。', target: '片段审看', tone: 'blue', handlerKey: 'review' },
      { icon: 'hub', title: `确认 ${consistencyCount} 个一致性候选`, detail: '跨页主体和风格候选需要用户确认后再进入真实生成。', target: '一致性资产', tone: 'yellow', handlerKey: 'consistency' },
      { icon: 'download', title: '导出前通过片段', detail: 'Track 导出只读取审看通过的 Clip。', target: '成片导出', tone: 'gray', handlerKey: 'export' },
    ],
    activities: [
      ['drive_folder_upload', '样例包导入', updated, `${imported.project.title} manifest/content 已解析为 ${sceneCount} 个 Scene。`],
      ['account_tree', 'TrackPromptPlan 生成', updated, '科普和故事轨道已分别生成轨道理解计划。'],
      ['article', 'PromptDraft 生成', updated, `${sceneCount} 个 SceneContext 已编译为 PromptDraft。`],
      ['movie', 'Mock ClipCandidate', updated, `${sceneCount} 个 Mock 视频任务已创建并进入待审看。`],
    ],
  };
}

function consistencySummary(candidates, trackType, subject) {
  const names = candidates.map((item) => item.name).filter(Boolean).slice(0, 3);
  if (trackType === 'science') return names.length ? names.join(' / ') : `${subject} / 儿童绘本风格`;
  return names.length ? `${names.join(' / ')} / 故事连续性` : `${subject} / 故事情节道具`;
}

function sceneLabel(scene) {
  if (!scene) return '场景';
  return `场景 ${scene.number} · ${scene.title}`;
}

function summarizeText(text, maxLength) {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;
  return `${clean.slice(0, maxLength)}...`;
}

function exportConst(name, value) {
  return `export const ${name} = ${JSON.stringify(value, null, 2)};`;
}
