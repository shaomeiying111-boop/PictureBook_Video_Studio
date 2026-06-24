import { useMemo, useState } from 'react';
import { harnessConsistencyAssets, harnessConsistencyAssetTypes, harnessDefaultConsistencyAssetId, harnessDefaultProjectId, harnessGenerationJobs, harnessOverviewData, harnessProjectRecords, harnessProjects, harnessProjectsById, harnessReviewClips, harnessSceneTypeById, harnessTracks, harnessVersions } from './harnessSampleData';
import { geminiLivePreviewData } from './geminiLivePreviewData';
import { wanSmokePreviewData } from './wanSmokePreviewData';
import { storyKeyframePreviewData } from './storyKeyframePreviewData';
import { storyNarrationMixExportData } from './storyNarrationMixExportData';
import { storyMotionDirectorData } from './storyMotionDirectorData';

const asset = (name) => `/assets/${name}`;

const navGroups = [
  {
    label: '项目',
    items: [
      ['projects', 'dashboard', '项目列表'],
      ['overview', 'space_dashboard', '项目概览'],
    ],
  },
  {
    label: '内容准备',
    items: [
      ['assets', 'perm_media', '项目素材'],
      ['consistency', 'hub', '一致性资产'],
    ],
  },
  {
    label: '创作编排',
    items: [
      ['storyboard', 'view_timeline', '分镜脚本'],
      ['templateRules', 'rule', 'Prompt 规则'],
    ],
  },
  {
    label: '生产交付',
    items: [
      ['generation', 'auto_awesome_motion', '生成队列'],
      ['review', 'rate_review', '片段审看'],
      ['export', 'download', '成片导出'],
    ],
  },
  {
    label: '系统',
    items: [
      ['settings', 'settings', '模型设置'],
    ],
  },
];

const appViewIds = new Set(['projects', 'overview', 'importAnalysis', 'assets', 'consistency', 'templateRules', 'storyboard', 'generation', 'review', 'export', 'settings']);

function getInitialView() {
  if (typeof window === 'undefined') return 'projects';
  const view = new URLSearchParams(window.location.search).get('view');
  return appViewIds.has(view) ? view : 'projects';
}

const projects = harnessProjects;
const legacyProjects = [
  {
    title: '恐龙绘本视频',
    type: '绘本视频化',
    ratio: '9:16',
    status: '待审看',
    statusTone: 'yellow',
    tracks: 2,
    scenes: 14,
    clips: '5/14',
    updated: '今天 10:42',
    cover: asset('dinosaur-valley.png'),
    progressLabel: '5/14 片段',
    nextAction: '审看 2 个片段，并补传 1 段故事旁白',
    nextTarget: 'review',
    blockers: 3,
    trackProgress: [
      ['科普', '5/8'],
      ['故事', '2/6'],
    ],
  },
  {
    title: '海洋动物课程',
    type: '课程视频',
    ratio: '16:9',
    status: '草稿',
    statusTone: 'gray',
    tracks: 1,
    scenes: 6,
    clips: '0/6',
    updated: '昨天',
    cover: asset('fossil-brush.png'),
    progressLabel: '0/6 片段',
    nextAction: '补充课程图片和第一段讲解脚本',
    nextTarget: 'assets',
    blockers: 2,
    trackProgress: [
      ['主视频', '0/6'],
      ['素材', '3/9'],
    ],
  },
  {
    title: '机器人伙伴故事',
    type: '自定义视频',
    ratio: '9:16',
    status: '生成中',
    statusTone: 'blue',
    tracks: 3,
    scenes: 9,
    clips: '4/9',
    updated: '6月9日',
    cover: asset('story-forest.png'),
    progressLabel: '4/9 片段',
    nextAction: '等待 2 个生成任务完成后进入审看',
    nextTarget: 'generation',
    blockers: 1,
    trackProgress: [
      ['主线', '4/6'],
      ['短版', '0/3'],
    ],
  },
  {
    title: '山楂树绘本视频',
    type: '绘本视频化',
    ratio: '9:16',
    status: '素材整理中',
    statusTone: 'yellow',
    tracks: 2,
    scenes: 17,
    clips: '0/17',
    updated: '今天 09:18',
    cover: asset('hawthorn-story-1.jpg'),
    progressLabel: '0/17 片段',
    nextAction: '确认一致性候选并完成素材核验',
    nextTarget: 'assets',
    blockers: 7,
    trackProgress: [
      ['科普', '0/8'],
      ['故事', '0/9'],
    ],
  },
  {
    title: '商品展示短片',
    type: '商品视频',
    ratio: '1:1',
    status: '待生成',
    statusTone: 'blue',
    tracks: 1,
    scenes: 5,
    clips: '0/5',
    updated: '6月8日',
    cover: asset('footprint-clip.png'),
    progressLabel: '分镜 5/5',
    nextAction: '生成已确认的 5 个商品展示片段',
    nextTarget: 'generation',
    blockers: 0,
    trackProgress: [
      ['主视频', '0/5'],
      ['分镜', '5/5'],
    ],
  },
];

const tracks = harnessTracks;

const motionIntentLabels = {
  stable_observation: '稳定观察',
  guided_motion: '引导观察',
  character_action: '角色行动',
  process_action: '过程动作',
};

function buildStoryboardTracksFromGemini(data) {
  const result = {};
  for (const [trackId, track] of Object.entries(data.tracks || {})) {
    const promptCount = track.scenes.length;
    result[trackId] = {
      label: track.label,
      summary: track.summary,
      modelUsed: track.modelUsed,
      generatedBy: track.generatedBy,
      validationStatus: track.validationStatus,
      trackPromptPlan: {
        arc: track.arc || [],
        warnings: [],
        consistencyHints: track.consistencyHints || [],
      },
      stats: [
        ['场景', `${track.sceneCount}/${track.sceneCount}`],
        ['Prompt', `${track.validatedScenes}/${track.sceneCount}`],
        ['修复', `${track.scenes.filter((scene) => scene.attempts > 1).length}`],
        ['模型', track.modelUsed?.replace('gemini-', '') || 'Gemini'],
      ],
      assetSummary: {
        promptCount,
      },
      consistencySummary: (track.consistencyHints || track.continuityNotes || []).slice(0, 2).join(' / ') || '保持本书统一绘本风格',
      locationSummary: (track.globalStyleNotes || []).slice(0, 2).join(' / '),
      scenes: track.scenes.map((scene) => mapGeminiSceneToStoryboard(scene)),
    };
  }
  return result;
}

function mapGeminiSceneToStoryboard(scene) {
  const blockText = (id) => scene.promptBlocks?.find((block) => block.id === id)?.text || '';
  const visualAnchors = blockText('visual_anchors')
    ? blockText('visual_anchors').split(/、|，|,|；|;/).map((item) => item.trim()).filter(Boolean).slice(0, 6)
    : [];
  const duration = scene.durationSeconds || scene.videoParams?.durationSeconds || 8;
  return {
    id: scene.id,
    sourceSceneId: scene.id,
    number: scene.number,
    title: scene.title,
    summary: scene.summary,
    text: scene.text,
    imagePrompt: scene.imagePrompt,
    sourceTextSummary: scene.sourceTextSummary,
    visualBrief: scene.visualBrief,
    knowledgePoint: scene.knowledgePoint,
    storyBeat: scene.storyBeat,
    shotGoal: scene.shotGoal,
    reviewFocus: scene.reviewFocus || [],
    visualAnchors,
    riskNotes: scene.riskNotes || [],
    validationHints: scene.validationHints || [],
    durationPlan: {
      targetClipDurationSeconds: duration,
      strategy: 'model_generated_prompt',
      note: `${scene.modelUsed || 'Gemini'} 已按新契约生成 motionIntent 和 motionPlan。`,
    },
    status: '分镜就绪',
    statusTone: 'yellow',
    duration,
    durationSeconds: duration,
    aspectRatio: scene.aspectRatio,
    image: scene.image,
    intent: blockText('intent') || scene.shotGoal,
    motion: blockText('subject_motion') || scene.motionPlan?.map((step) => step.action).join(' / ') || '',
    camera: blockText('camera_motion') || scene.videoParams?.cameraMotion || '',
    keep: [blockText('source_fidelity'), blockText('style_continuity'), blockText('asset_continuity')].filter(Boolean).join('\n'),
    avoid: scene.negativePrompt || blockText('negative_rules'),
    promptBlocks: scene.promptBlocks || [],
    positivePrompt: scene.positivePrompt,
    negativePrompt: scene.negativePrompt,
    promptDraftId: scene.promptDraftId,
    promptGeneratedBy: scene.generatedBy,
    modelUsed: scene.modelUsed,
    trackPromptPlanId: scene.sourceRefs?.trackPromptPlanId,
    sceneType: scene.sceneTypeId,
    sceneTypeId: scene.sceneTypeId,
    sceneTypeLabel: scene.sceneTypeLabel,
    motionIntent: scene.motionIntent,
    motionPlan: scene.motionPlan || [],
    videoParams: scene.videoParams || {},
    sourceRefs: scene.sourceRefs || {},
    imageFile: scene.imageFile,
    audioFile: scene.audioFile,
    validationStatus: scene.validationStatus,
    attempts: scene.attempts,
    attemptErrors: scene.attemptErrors || [],
  };
}


const storyboardTimelineSlots = ['0-2s', '2-4s', '4-6s', '6-8s'];

const videoModelLabels = {
  wan27: 'Wan 2.7 I2V',
  seedance45: '豆包 Seedance 4.5',
  mock: '模拟视频服务',
};

function cloneForSnapshot(value) {
  return JSON.parse(JSON.stringify(value || {}));
}


function removeFromSet(current, id) {
  const next = new Set(current);
  next.delete(id);
  return next;
}

function addToSet(current, id) {
  const next = new Set(current);
  next.add(id);
  return next;
}

function createStoryboardWorkspace(sceneTypeById = {}) {
  return {
    scriptDrafts: {},
    savedScriptIds: new Set(Object.keys(sceneTypeById || {})),
    confirmedScriptIds: new Set(Object.keys(sceneTypeById || {})),
    queuedJobIdsByScene: {},
    regenerateNotes: {},
    scriptCandidates: {},
    audioDrivingByScene: {},
  };
}

function normalizeSet(value, fallback = []) {
  return value instanceof Set ? value : new Set(value || fallback);
}

function normalizeStoryboardWorkspace(workspace, sceneTypeById = {}) {
  const fallback = createStoryboardWorkspace(sceneTypeById);
  return {
    ...fallback,
    ...(workspace || {}),
    scriptDrafts: workspace?.scriptDrafts || fallback.scriptDrafts,
    savedScriptIds: normalizeSet(workspace?.savedScriptIds, fallback.savedScriptIds),
    confirmedScriptIds: normalizeSet(workspace?.confirmedScriptIds, fallback.confirmedScriptIds),
    queuedJobIdsByScene: workspace?.queuedJobIdsByScene || fallback.queuedJobIdsByScene,
    regenerateNotes: workspace?.regenerateNotes || fallback.regenerateNotes,
    scriptCandidates: workspace?.scriptCandidates || fallback.scriptCandidates,
    audioDrivingByScene: workspace?.audioDrivingByScene || fallback.audioDrivingByScene,
  };
}

function safeJoinList(items, fallback = '') {
  return Array.isArray(items) && items.length > 0 ? items.filter(Boolean).join('；') : fallback;
}

function formatStoryboardGoal(goal) {
  if (goal?.text) return goal.text;
  return [
    goal?.storyGoal ? `剧情目标：${goal.storyGoal}` : '',
    goal?.requiredOutcome ? `必须完成：${goal.requiredOutcome}` : '',
    goal?.emotionShift ? `情绪变化：${goal.emotionShift}` : '',
  ].filter(Boolean).join('\n');
}

function formatTimelineStepText(step) {
  if (step?.text) return step.text;
  return [
    step?.action,
    step?.camera ? `镜头：${step.camera}` : '',
    step?.sound ? `声音：${step.sound}` : '',
  ].filter(Boolean).join('\n');
}

function buildStoryboardScript(scene, keyframeBrief, motionDirectorScene) {
  const motionSteps = motionDirectorScene?.timeline?.length ? motionDirectorScene.timeline : scene.motionPlan || [];
  const soundDesign = motionDirectorScene?.soundDesign || [];
  const continuity = keyframeBrief?.sceneContinuityContract;
  const visibleOutcome = motionDirectorScene?.visibleOutcomeEvidence || [];
  const timeline = storyboardTimelineSlots.map((slot, index) => {
    const step = motionSteps[index] || {};
    const action = step.action || (index === 0 ? scene.motion || scene.summary : '');
    const camera = step.camera || scene.videoParams?.cameraMotion || scene.camera || '镜头稳定，保持原构图关系。';
    const sound = soundDesign[index] || (index === 0 ? '旁白保持清晰，背景音量偏低。' : '');
    return {
      id: `${scene.id}-slot-${index}`,
      time: step.time || slot,
      action,
      camera,
      sound,
      text: [action, camera ? `镜头：${camera}` : '', sound ? `声音：${sound}` : ''].filter(Boolean).join('\n'),
      environment: step.environment || '',
    };
  });

  const frameContinuity = [
    safeJoinList(continuity?.lockedSceneElements),
    safeJoinList(continuity?.prohibitedStructuralChanges),
    continuity?.actionFeasibilityAdjustment,
    scene.keep,
  ].filter(Boolean).join('\n');

  return {
    goal: {
      storyGoal: motionDirectorScene?.actionObjective || scene.shotGoal || scene.intent || scene.summary,
      requiredOutcome: motionDirectorScene?.mustCompleteAction || scene.storyBeat || scene.summary,
      emotionShift: motionDirectorScene?.emotionShift || scene.storyBeat || '保持本场剧情情绪清楚可见。',
      text: [
        motionDirectorScene?.actionObjective || scene.shotGoal || scene.intent || scene.summary,
        motionDirectorScene?.mustCompleteAction ? `必须完成：${motionDirectorScene.mustCompleteAction}` : '',
        motionDirectorScene?.emotionShift ? `情绪变化：${motionDirectorScene.emotionShift}` : '',
      ].filter(Boolean).join('\n'),
    },
    timeline,
    frame: {
      endFrameGoal: safeJoinList(visibleOutcome, keyframeBrief?.endFrameBrief?.endFrameTitle || scene.summary),
      nextBridge: keyframeBrief?.endFrameBrief?.nextSceneBridge || '保持尾帧可自然衔接下一场景。',
      continuity: frameContinuity || '保持输入图构图、角色外观、场景结构和主体位置稳定。',
    },
    audio: {
      narration: scene.audioFile || `audio_${scene.number}.mp3`,
      soundDesign: safeJoinList(soundDesign, '根据旁白节奏补充轻微动作音效，音量低于旁白。'),
      mixNote: '旁白按 1.5x 处理；配套绘本音频音量略低，保留原视频背景氛围。',
    },
    settings: {
      duration: String(scene.duration || scene.durationSeconds || 8),
      sceneType: scene.sceneTypeLabel || scene.sceneTypeId || '普通镜头',
      motionStrength: scene.videoParams?.motionStrength || 'medium',
      model: 'wan27',
      negative: scene.avoid || scene.negativePrompt || '不要新增主要角色，不要改变角色身份、比例和面部特征，不要生成文字、水印、字幕或 Logo。',
    },
    acceptanceChecklist: [
      ...visibleOutcome,
      ...(scene.reviewFocus || []),
      '视频内容与分镜脚本一致',
    ].filter(Boolean).slice(0, 6),
  };
}

function createStoryboardCandidate(script, note) {
  const instruction = note?.trim() || '根据修改意见强化本场动作结果。';
  return {
    ...script,
    goal: {
      ...script.goal,
      text: `${formatStoryboardGoal(script.goal)}\n重生成意见：${instruction}`,
      requiredOutcome: `${script.goal.requiredOutcome || ''}\n重生成意见：${instruction}`.trim(),
    },
    timeline: script.timeline.map((step, index) => index === 1 ? {
      ...step,
      text: `${formatTimelineStepText(step)}\n根据修改意见强化：${instruction}`,
      action: `${step.action || ''}\n根据修改意见强化：${instruction}`.trim(),
    } : step),
  };
}


function buildStoryboardScriptSnapshot(script) {
  const snapshot = cloneForSnapshot(script);
  snapshot.goalText = formatStoryboardGoal(snapshot.goal);
  snapshot.timeline = (snapshot.timeline || []).map((step) => ({
    ...step,
    text: formatTimelineStepText(step),
  }));
  return snapshot;
}

function compileStoryboardPrompt(scene, script) {
  const timelineText = (script.timeline || [])
    .map((step) => `${step.time}\n${formatTimelineStepText(step)}`)
    .join('\n\n');
  const checklistText = (script.acceptanceChecklist || []).map((item) => `- ${item}`).join('\n');
  return [
    '以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。',
    `场景：场景 ${scene.number} · ${scene.title}`,
    `分镜目标：\n${formatStoryboardGoal(script.goal)}`,
    timelineText ? `时间轴脚本：\n${timelineText}` : '',
    `画面衔接：\n尾帧目标：${script.frame?.endFrameGoal || ''}\n下一场景衔接：${script.frame?.nextBridge || ''}\n连续性约束：${script.frame?.continuity || ''}`,
    `声音与节奏：\n旁白音频：${script.audio?.narration || scene.audioFile || `audio_${scene.number}.mp3`}\n音效设计：${script.audio?.soundDesign || ''}\n混音备注：${script.audio?.mixNote || ''}`,
    `生成设置：${script.settings?.sceneType || '普通镜头'}；${script.settings?.duration || scene.duration || 8}秒；运动强度 ${script.settings?.motionStrength || 'medium'}`,
    script.settings?.negative ? `负面约束：${script.settings.negative}` : '',
    checklistText ? `验收清单：\n${checklistText}` : '',
  ].filter(Boolean).join('\n\n');
}

function buildGenerationJobPayload({ projectId, trackId, trackLabel, scene, script, keyframeBrief, audioDriving }) {
  const scriptSnapshot = buildStoryboardScriptSnapshot(script);
  const model = script.settings?.model || 'wan27';
  const durationSeconds = Number(script.settings?.duration || scene.duration || scene.durationSeconds || 8) || 8;
  const endFrameCandidate = keyframeBrief?.endFrameCandidate;
  const firstFrameFile = scene.imageFile || `image_${scene.number}.jpg`;
  const narrationFile = script.audio?.narration || scene.audioFile || `audio_${scene.number}.mp3`;
  const endFrameFile = endFrameCandidate?.imageSrc ? endFrameCandidate.imageSrc.split('/').pop() : '';

  return {
    schemaVersion: 'video-generation-job-payload/v1',
    projectId,
    trackId,
    trackLabel,
    sceneId: scene.id,
    sourceSceneId: scene.sourceSceneId || scene.id,
    sceneNumber: scene.number,
    sceneTitle: scene.title,
    createdAt: new Date().toISOString(),
    storyboardScriptSnapshot: scriptSnapshot,
    firstFrame: {
      file: firstFrameFile,
      imageSrc: scene.image,
    },
    endFrame: {
      status: endFrameCandidate?.imageSrc ? 'ready' : 'missing',
      file: endFrameFile,
      imageSrc: endFrameCandidate?.imageSrc || '',
      goal: script.frame?.endFrameGoal || '',
    },
    narrationAudio: {
      file: narrationFile,
      speed: '1.5x',
      mixNote: script.audio?.mixNote || '',
    },
    soundDesign: script.audio?.soundDesign || '',
    modelSettings: {
      provider: 'wan',
      model,
      modelLabel: videoModelLabels[model] || model,
      durationSeconds,
      motionStrength: script.settings?.motionStrength || 'medium',
      audioDriving,
    },
    negativePrompt: script.settings?.negative || '',
    acceptanceChecklist: script.acceptanceChecklist || [],
  };
}

function createFrontendGenerationJob({ projectId, trackId, trackLabel, scene, script, keyframeBrief, audioDriving }) {
  const payloadSnapshot = buildGenerationJobPayload({ projectId, trackId, trackLabel, scene, script, keyframeBrief, audioDriving });
  const endFrameReady = payloadSnapshot.endFrame.status === 'ready';
  const durationSeconds = payloadSnapshot.modelSettings.durationSeconds;
  const jobId = `frontend_job_${scene.id}_${Date.now()}`;

  return {
    id: jobId,
    frontendJob: true,
    payloadSnapshot,
    sceneId: scene.id,
    trackId,
    scene: `场景 ${scene.number} · ${scene.title}`,
    track: trackLabel,
    model: payloadSnapshot.modelSettings.modelLabel,
    status: '排队中',
    statusTone: 'gray',
    statusGroup: 'queued',
    progress: 0,
    progressLabel: '等待开始',
    next: endFrameReady ? '等待 Wan 首尾帧生成' : '等待 Gemini 尾帧生成',
    duration: `${durationSeconds} 秒`,
    ratio: scene.ratio || scene.videoParams?.ratio || '2:3',
    startedAt: '刚刚',
    eta: '等待调度',
    image: scene.image,
    prompt: compileStoryboardPrompt(scene, script),
    input: [
      payloadSnapshot.firstFrame.file,
      endFrameReady ? '尾帧已绑定' : '需生成尾帧',
      payloadSnapshot.narrationAudio.file,
      '当前分镜快照',
    ],
    params: [
      `运动强度：${payloadSnapshot.modelSettings.motionStrength}`,
      `音频驱动：${audioDriving ? '开启' : '关闭'}`,
      `时长：${durationSeconds} 秒`,
    ],
    errorReason: '',
    action: '模拟开始',
  };
}

function GenerationPayloadSnapshot({ job }) {
  const snapshot = job.payloadSnapshot;
  if (!snapshot) {
    return <p className="generation-prompt-snapshot">{job.prompt}</p>;
  }

  const script = snapshot.storyboardScriptSnapshot || {};
  const timeline = script.timeline || [];
  const checklist = snapshot.acceptanceChecklist || [];

  return (
    <div className="generation-payload-snapshot">
      <article>
        <strong>分镜目标</strong>
        <p>{formatStoryboardGoal(script.goal)}</p>
      </article>
      <article>
        <strong>时间轴脚本</strong>
        <ol>
          {timeline.map((step, index) => (
            <li key={step.id || `${snapshot.sceneId}-snapshot-step-${index}`}>
              <b>{step.time}</b>
              <span>{formatTimelineStepText(step)}</span>
            </li>
          ))}
        </ol>
      </article>
      <div className="payload-meta-grid">
        <span><small>首帧</small><strong>{snapshot.firstFrame.file}</strong></span>
        <span><small>尾帧</small><strong>{snapshot.endFrame.status === 'ready' ? snapshot.endFrame.file : '待生成'}</strong></span>
        <span><small>旁白音频</small><strong>{snapshot.narrationAudio.file} · {snapshot.narrationAudio.speed}</strong></span>
        <span><small>视频模型</small><strong>{snapshot.modelSettings.modelLabel}</strong></span>
      </div>
      <article>
        <strong>声音与负面约束</strong>
        <p>{[snapshot.soundDesign, snapshot.negativePrompt ? `负面约束：${snapshot.negativePrompt}` : ''].filter(Boolean).join('\n')}</p>
      </article>
      {checklist.length > 0 && (
        <article>
          <strong>验收清单</strong>
          <ul>{checklist.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
      )}
      <details>
        <summary>编译后的 Wan 输入文本</summary>
        <pre>{job.prompt}</pre>
      </details>
    </div>
  );
}

function buildSceneTypeByIdFromTracks(tracksById) {
  const map = {};
  for (const track of Object.values(tracksById || {})) {
    for (const scene of track.scenes || []) {
      map[scene.id] = scene.sceneTypeLabel || scene.sceneTypeId || '普通镜头';
    }
  }
  return map;
}
const legacyTracks = {
  science: {
    label: '科普视频',
    summary: '面向儿童的知识讲解视频',
    stats: [
      ['素材', '8/8'],
      ['分镜', '6/8'],
      ['片段', '3/8'],
      ['通过', '2/8'],
    ],
    scenes: [
      {
        id: 's01',
        number: '01',
        title: '强壮的后腿',
        text: '霸王龙有强壮的后腿，可以在远古平原上行走。',
        status: '已通过',
        statusTone: 'green',
        duration: 8,
        image: asset('dinosaur-valley.png'),
        intent: '介绍恐龙主体，保持清晰、友好、适合儿童理解的科普语气。',
        motion: '恐龙缓慢转头，在山谷中稳稳迈出一步。',
        camera: '从远景缓慢推进到中景，镜头稳定、柔和。',
        keep: '保持同一只恐龙的外形、友好表情、3D 绘本风格和明亮日光。',
        avoid: '不要咆哮，不要恐怖牙齿特写，不要文字、水印或突然晃动。',
      },
      {
        id: 's02',
        number: '02',
        title: '化石线索',
        text: '化石能帮助科学家了解恐龙很久以前是怎样生活的。',
        status: '生成中',
        statusTone: 'blue',
        duration: 8,
        image: asset('fossil-brush.png'),
        intent: '把化石发现表现成细致、耐心的科学工作。',
        motion: '柔软刷子轻轻扫开沙粒，细小尘土缓慢散开。',
        camera: '中近景，从左到右轻微滑动，最后停在化石细节上。',
        keep: '保持化石形状、干净博物馆光线、暖沙色和安静科普氛围。',
        avoid: '不要添加标签文字，不要畸形手指，不要让骨头移动，不要阴暗光线。',
      },
      {
        id: 's03',
        number: '03',
        title: '脚印路线',
        text: '脚印可以告诉我们恐龙前进的方向和速度。',
        status: '待审看',
        statusTone: 'yellow',
        duration: 6,
        image: asset('footprint-clip.png'),
        intent: '让脚印成为儿童可以观察的清楚线索。',
        motion: '脚印旁的水面轻轻泛起涟漪，蕨类植物微微摆动。',
        camera: '低角度缓慢推进到脚印，不旋转。',
        keep: '保持脚印居中、自然泥土质感和友好的科学纪录片气质。',
        avoid: '不要让动物进入画面，不要文字叠加，不要泥土糊成一片，不要突然缩放。',
      },
      {
        id: 's04',
        number: '04',
        title: '短短的前臂',
        text: '短短的前臂并不影响霸王龙成为强大的动物。',
        status: '提示词就绪',
        statusTone: 'gray',
        duration: 7,
        image: asset('dinosaur-valley.png'),
        intent: '解释身体比例，同时避免恐怖或攻击性。',
        motion: '恐龙调整重心，轻轻抬起短前臂，表情好奇。',
        camera: '固定镜头，身体周围有轻微视差漂移。',
        keep: '保持恐龙儿童友好、圆润、可识别的科学形态。',
        avoid: '不要追逐，不要咬合动作，不要夸张挥舞前臂，不要文字。',
      },
    ],
  },
  story: {
    label: '故事视频',
    summary: '面向情节和情绪表达的动画视频',
    stats: [
      ['素材', '7/8'],
      ['分镜', '4/6'],
      ['片段', '2/6'],
      ['通过', '1/6'],
    ],
    scenes: [
      {
        id: 't01',
        number: '01',
        title: '森林光点',
        text: '米洛和小恐龙跟着萤火虫走进安静的森林。',
        status: '已通过',
        statusTone: 'green',
        duration: 8,
        image: asset('story-forest.png'),
        intent: '营造友谊和发现感的温暖开场。',
        motion: '萤火虫缓慢漂浮，孩子和小恐龙带着惊喜向前探身。',
        camera: '从角色背后缓慢跟拍，朝发光的小路推进。',
        keep: '保持两个角色一致、黄昏暖光和柔和故事绘本质感。',
        avoid: '不要恐怖阴影，不要额外角色，不要可读文字，不要快速镜头。',
      },
      {
        id: 't02',
        number: '02',
        title: '勇敢一步',
        text: '小恐龙勇敢地跨上长满苔藓的石头。',
        status: '提示词就绪',
        statusTone: 'gray',
        duration: 7,
        image: asset('story-forest.png'),
        intent: '用一个小动作表现温柔的勇气。',
        motion: '小恐龙把一只脚放到石头上，回头露出害羞微笑。',
        camera: '低机位中景，轻轻向前推，稳定柔和。',
        keep: '保持角色比例、森林配色、萤火虫光点和友好氛围。',
        avoid: '不要滑倒，不要危险感，不要暴风雨，不要新增服饰细节。',
      },
      {
        id: 't03',
        number: '03',
        title: '共同发现',
        text: '他们发现一窝发光的叶子，并约定保护它。',
        status: '待审看',
        statusTone: 'yellow',
        duration: 8,
        image: asset('story-forest.png'),
        intent: '清楚表达情绪转折，不让画面过度复杂。',
        motion: '叶子柔和闪光，两个角色蹲在旁边认真观察。',
        camera: '围绕角色缓慢半环绕，速度非常慢。',
        keep: '保持同一个孩子、同一只小恐龙和温暖魔法森林氛围。',
        avoid: '不要可读符号，不要额外动物，不要高反差恐怖光。',
      },
    ],
  },
};

const versions = harnessVersions;
const legacyVersions = [
  { id: 'v1', label: 'V1', status: '已通过', image: asset('footprint-clip.png') },
  { id: 'v2', label: 'V2', status: '待审看', image: asset('fossil-brush.png') },
  { id: 'v3', label: 'V3', status: '草稿', image: asset('dinosaur-valley.png') },
];


const reviewClips = harnessReviewClips;
const legacyReviewClips = [
  {
    id: 'clip_s02',
    sceneId: 's02',
    trackId: 'science',
    scene: '场景 02 · 化石线索',
    track: '科普视频',
    status: '待审看',
    tone: 'yellow',
    version: 'V2',
    versionCount: 3,
    duration: '8 秒',
    ratio: '9:16',
    image: asset('fossil-brush.png'),
    prompt: '柔软刷子轻轻扫开沙粒，细小尘土缓慢散开；中近景从左到右轻微滑动，最后停在化石细节上。',
    audio: 'audio_2.mp3',
    source: 'Wan 2.7 I2V · 今天 10:46',
    checklist: ['化石主体清晰', '镜头运动轻微', '没有额外文字'],
    versions: [
      { label: 'V1', status: '已拒绝', image: asset('footprint-clip.png') },
      { label: 'V2', status: '当前', image: asset('fossil-brush.png') },
      { label: 'V3', status: '备用', image: asset('dinosaur-valley.png') },
    ],
  },
  {
    id: 'clip_t01',
    sceneId: 't01',
    trackId: 'story',
    scene: '场景 01 · 森林光点',
    track: '故事视频',
    status: '待审看',
    tone: 'yellow',
    version: 'V1',
    versionCount: 1,
    duration: '8 秒',
    ratio: '9:16',
    image: asset('story-forest.png'),
    prompt: '萤火虫缓慢漂浮，孩子和小恐龙带着惊喜向前探身；从角色背后缓慢跟拍。',
    audio: 'audio_1.mp3',
    source: 'Wan 2.7 I2V · 今天 09:58',
    checklist: ['角色一致', '情绪清楚', '光点不遮挡主体'],
    versions: [
      { label: 'V1', status: '当前', image: asset('story-forest.png') },
    ],
  },
  {
    id: 'clip_s01',
    sceneId: 's01',
    trackId: 'science',
    scene: '场景 01 · 巨大脚印',
    track: '科普视频',
    status: '已通过',
    tone: 'green',
    version: 'V1',
    versionCount: 2,
    duration: '7 秒',
    ratio: '9:16',
    image: asset('footprint-clip.png'),
    prompt: '镜头缓慢推近脚印，沙粒轻轻滑落，旁白解释恐龙脚印如何形成。',
    audio: 'audio_1.mp3',
    source: 'Wan 2.7 I2V · 昨天 16:20',
    checklist: ['主体稳定', '节奏适合旁白', '可进入导出'],
    versions: [
      { label: 'V1', status: '采用', image: asset('footprint-clip.png') },
      { label: 'V2', status: '备用', image: asset('fossil-brush.png') },
    ],
  },
];

const reviewIssueTags = ['角色漂移', '主体变形', '动作不自然', '镜头节奏不对', '音画不符', '画面多余元素'];

const generationJobs = harnessGenerationJobs;
const legacyGenerationJobs = [
  {
    id: 'job_s02',
    sceneId: 's02',
    trackId: 'science',
    scene: '场景 02 · 化石线索',
    track: '科普视频',
    model: 'Wan 2.7 I2V',
    status: '生成中',
    statusTone: 'blue',
    statusGroup: 'running',
    progress: 64,
    progressLabel: '64%',
    next: '等待生成完成',
    duration: '8 秒',
    ratio: '9:16',
    startedAt: '今天 10:42',
    eta: '约 2 分钟',
    image: asset('fossil-brush.png'),
    prompt: '柔软刷子轻轻扫开沙粒，细小尘土缓慢散开；中近景从左到右轻微滑动，最后停在化石细节上。',
    input: ['image_2.jpg', 'audio_2.mp3', '分镜快照 v3', '一致性快照 v1'],
    params: ['运动强度：中', '音频驱动：关闭', 'prompt_extend：开启'],
    errorReason: '',
    action: '查看进度',
  },
  {
    id: 'job_s04',
    sceneId: 's04',
    trackId: 'science',
    scene: '场景 04 · 短短的前臂',
    track: '科普视频',
    model: 'Wan 2.7 I2V',
    status: '排队中',
    statusTone: 'gray',
    statusGroup: 'queued',
    progress: 0,
    progressLabel: '等待中',
    next: '前方 1 个任务',
    duration: '7 秒',
    ratio: '9:16',
    startedAt: '未开始',
    eta: '约 8 分钟后',
    image: asset('dinosaur-valley.png'),
    prompt: '恐龙调整重心，轻轻抬起短前臂，表情好奇；固定镜头，身体周围有轻微视差漂移。',
    input: ['image_4.jpg', 'audio_4.mp3', '分镜快照 v2', '一致性快照 v1'],
    params: ['运动强度：中', '音频驱动：关闭', 'prompt_extend：开启'],
    errorReason: '',
    action: '等待执行',
  },
  {
    id: 'job_t03',
    sceneId: 't03',
    trackId: 'story',
    scene: '场景 03 · 共同发现',
    track: '故事视频',
    model: '模拟视频服务',
    status: '失败',
    statusTone: 'red',
    statusGroup: 'failed',
    progress: 100,
    progressLabel: '角色漂移',
    next: '退回分镜修改后重试',
    duration: '8 秒',
    ratio: '9:16',
    startedAt: '今天 10:06',
    eta: '已停止',
    image: asset('story-forest.png'),
    prompt: '叶子柔和闪光，两个角色蹲在旁边认真观察；围绕角色缓慢半环绕，速度非常慢。',
    input: ['image_3.jpg', 'audio_3.mp3', '分镜快照 v2', '一致性快照 v1'],
    params: ['运动强度：低', '音频驱动：关闭', 'prompt_extend：关闭'],
    errorReason: '小恐龙颜色漂移，尾巴变短；疑似一致性引用强度不足。',
    action: '退回分镜',
  },
  {
    id: 'job_t01',
    sceneId: 't01',
    trackId: 'story',
    scene: '场景 01 · 森林光点',
    track: '故事视频',
    model: 'Wan 2.7 I2V',
    status: '成功',
    statusTone: 'green',
    statusGroup: 'review',
    progress: 100,
    progressLabel: '待审看',
    next: '进入片段审看',
    duration: '8 秒',
    ratio: '9:16',
    startedAt: '今天 09:58',
    eta: '已完成',
    image: asset('story-forest.png'),
    prompt: '萤火虫缓慢漂浮，孩子和小恐龙带着惊喜向前探身；从角色背后缓慢跟拍。',
    input: ['image_1.jpg', 'audio_1.mp3', '分镜快照 v4', '一致性快照 v2'],
    params: ['运动强度：低', '音频驱动：关闭', 'prompt_extend：开启'],
    errorReason: '',
    action: '去审看',
  },
];

const generationFilterTabs = [
  { id: 'all', label: '全部' },
  { id: 'running', label: '生成中' },
  { id: 'queued', label: '排队中' },
  { id: 'failed', label: '失败' },
  { id: 'review', label: '待审看' },
];

const templatePackages = [
  { id: 'picturebook_v1', icon: 'auto_stories', name: '绘本视频化模板', version: 'v1.2', status: '已启用', tone: 'green', note: '科普 + 故事双轨道' },
  { id: 'course_v1', icon: 'school', name: '课程视频模板', version: '规划中', status: '占位', tone: 'gray', note: '课程段落、知识讲解、练习回顾', locked: true },
  { id: 'commerce_v1', icon: 'inventory_2', name: '商品视频模板', version: '规划中', status: '占位', tone: 'gray', note: '卖点、使用场景、对比展示', locked: true },
];

const ruleTrackTabs = [
  ['science', '科普视频'],
  ['story', '故事视频'],
  ['custom', '通用图生视频'],
];


const consistencyTabs = [
  ['project', '项目资产'],
  ['global', '全局资产'],
];

const consistencyAssetTypes = harnessConsistencyAssetTypes;
const legacyConsistencyAssetTypes = [
  { id: 'characters', icon: 'attribution', label: '角色 / 主体', projectCount: 4, globalCount: 9 },
  { id: 'locations', icon: 'landscape', label: '场景 / 地点', projectCount: 3, globalCount: 6 },
  { id: 'styles', icon: 'palette', label: '风格', projectCount: 2, globalCount: 5 },
  { id: 'props', icon: 'category', label: '道具', projectCount: 3, globalCount: 8 },
  { id: 'rules', icon: 'rule', label: '约束规则', projectCount: 5, globalCount: 12 },
];

const consistencyAssets = harnessConsistencyAssets;
const legacyConsistencyAssets = {
  project: [
    {
      id: 'project_milo',
      type: 'characters',
      typeLabel: '角色 / 主体',
      name: '米洛',
      source: '全局 v2 -> 项目副本 v1',
      status: '已锁定',
      tone: 'green',
      strength: '严格一致',
      usage: '3 个场景',
      image: asset('story-forest.png'),
      summary: '故事线里的儿童主角，负责情绪和行动推进。',
      fixed: ['深色短发', '蓝色上衣', '圆润儿童比例', '好奇温和表情'],
      variable: ['表情', '头部角度', '轻微姿态', '镜头距离'],
      forbidden: ['不要换衣服', '不要变年龄', '不要写实成人化', '不要新增帽子'],
      references: ['故事视频 场景 01', '故事视频 场景 02', '故事视频 场景 03'],
      promptPreview: '保持米洛的深色短发、蓝色上衣、儿童比例和温和好奇的表情风格。允许表情和头部角度轻微变化。不要换衣服、变年龄、成人化或新增帽子。',
      refs: [
        ['主参考', asset('story-forest.png')],
        ['表情', asset('story-forest.png')],
        ['姿态', asset('footprint-clip.png')],
      ],
    },
    {
      id: 'project_baby_dino',
      type: 'characters',
      typeLabel: '角色 / 主体',
      name: '小恐龙',
      source: '全局 v3 -> 项目副本 v1',
      status: '已锁定',
      tone: 'green',
      strength: '严格一致',
      usage: '6 个场景',
      image: asset('story-forest.png'),
      summary: '故事线核心伙伴角色，需要跨场景保持外形和性格稳定。',
      fixed: ['浅绿色皮肤', '圆润体型', '大眼睛', '短尾巴'],
      variable: ['表情', '头部角度', '轻微姿态', '步伐幅度'],
      forbidden: ['不要变成真实恐龙', '不要换颜色', '不要尖牙', '不要体型变大'],
      references: ['故事视频 场景 01', '故事视频 场景 02', '故事视频 场景 03'],
      promptPreview: '保持小恐龙的浅绿色皮肤、圆润体型、大眼睛和短尾巴，维持儿童友好的绘本质感。允许表情、头部角度和轻微姿态变化。不要变成真实恐龙，不要换颜色，不要出现尖牙或体型变大。',
      refs: [
        ['主参考', asset('story-forest.png')],
        ['表情', asset('story-forest.png')],
        ['姿态', asset('dinosaur-valley.png')],
      ],
    },
    {
      id: 'project_trex',
      type: 'characters',
      typeLabel: '角色 / 主体',
      name: '霸王龙',
      source: '项目创建',
      status: '需检查',
      tone: 'yellow',
      strength: '中等一致',
      usage: '4 个场景',
      image: asset('dinosaur-valley.png'),
      summary: '科普视频主体，强调结构稳定和儿童友好，不作为恐怖角色出现。',
      fixed: ['绿色身体', '强壮后腿', '圆润外形', '友好表情'],
      variable: ['转头', '迈步', '尾巴轻摆', '镜头远近'],
      forbidden: ['不要恐怖化', '不要攻击动作', '不要牙齿特写', '不要变成写实怪兽'],
      references: ['科普视频 场景 01', '科普视频 场景 04'],
      promptPreview: '保持同一只儿童友好的绿色霸王龙，强壮后腿、圆润外形和友好表情必须稳定。允许转头、慢步和尾巴轻摆。不要恐怖化、攻击动作、牙齿特写或写实怪兽化。',
      refs: [
        ['主参考', asset('dinosaur-valley.png')],
        ['结构', asset('dinosaur-valley.png')],
        ['动作', asset('footprint-clip.png')],
      ],
    },
    {
      id: 'project_fossil',
      type: 'characters',
      typeLabel: '角色 / 主体',
      name: '化石主体',
      source: '项目创建',
      status: '已锁定',
      tone: 'green',
      strength: '严格一致',
      usage: '2 个场景',
      image: asset('fossil-brush.png'),
      summary: '科普场景里的观察主体，重点是结构和纹理不被改写。',
      fixed: ['骨骼形状', '沙土纹理', '刷子位置', '暖色光线'],
      variable: ['尘土散开', '镜头滑动', '局部高光'],
      forbidden: ['不要让骨头移动', '不要新增标签', '不要变成完整动物', '不要阴暗恐怖光'],
      references: ['科普视频 场景 02'],
      promptPreview: '保持化石的骨骼形状、沙土纹理、刷子位置和暖色光线。允许尘土轻微散开和镜头慢滑。不要让骨头移动，不要新增标签，不要变成完整动物。',
      refs: [
        ['主参考', asset('fossil-brush.png')],
        ['纹理', asset('fossil-brush.png')],
        ['细节', asset('footprint-clip.png')],
      ],
    },
    {
      id: 'project_glowing_forest',
      type: 'locations',
      typeLabel: '场景 / 地点',
      name: '发光森林',
      source: '全局 v1 -> 项目副本 v1',
      status: '已锁定',
      tone: 'green',
      strength: '严格一致',
      usage: '3 个场景',
      image: asset('story-forest.png'),
      summary: '故事视频主场景，保持黄昏暖光、萤火虫光点和柔和森林深度。',
      fixed: ['黄昏暖光', '发光小路', '柔和树影', '萤火虫光点'],
      variable: ['镜头角度', '轻微光点漂浮', '局部景深', '角色位置'],
      forbidden: ['不要变暗黑森林', '不要现代建筑', '不要暴风雨', '不要强闪光'],
      references: ['故事视频 场景 01', '故事视频 场景 02', '故事视频 场景 03'],
      promptPreview: '保持发光森林的黄昏暖光、发光小路、柔和树影和萤火虫光点。允许镜头角度和轻微光点漂浮变化。不要变成暗黑森林，不要出现现代建筑、暴风雨或强闪光。',
      refs: [
        ['主参考', asset('story-forest.png')],
        ['光线', asset('story-forest.png')],
        ['构图', asset('story-forest.png')],
      ],
    },
    {
      id: 'project_valley',
      type: 'locations',
      typeLabel: '场景 / 地点',
      name: '远古山谷',
      source: '项目创建',
      status: '已锁定',
      tone: 'green',
      strength: '中等一致',
      usage: '4 个场景',
      image: asset('dinosaur-valley.png'),
      summary: '科普视频主体介绍场景，保持明亮日光和远古自然环境。',
      fixed: ['明亮日光', '远山', '草地', '远古植物'],
      variable: ['镜头推进', '轻微风动', '主体位置'],
      forbidden: ['不要现代物品', '不要城市建筑', '不要阴暗恐怖色调', '不要火山灾难'],
      references: ['科普视频 场景 01', '科普视频 场景 04'],
      promptPreview: '保持远古山谷的明亮日光、远山、草地和远古植物。允许镜头推进和轻微风动。不要出现现代物品、城市建筑、阴暗恐怖色调或灾难场面。',
      refs: [
        ['主参考', asset('dinosaur-valley.png')],
        ['光线', asset('dinosaur-valley.png')],
        ['环境', asset('footprint-clip.png')],
      ],
    },
    {
      id: 'project_soft3d',
      type: 'styles',
      typeLabel: '风格',
      name: '3D 柔和绘本风格',
      source: '全局 v4 -> 项目副本 v2',
      status: '已锁定',
      tone: 'green',
      strength: '严格一致',
      usage: '14 个场景',
      image: asset('dinosaur-valley.png'),
      summary: '项目统一视觉风格，控制材质、光线、饱和度和儿童友好程度。',
      fixed: ['圆润造型', '柔和材质', '明亮色彩', '低对比阴影'],
      variable: ['冷暖色倾向', '镜头景深', '局部光效'],
      forbidden: ['不要写实恐怖', '不要赛博风', '不要暗黑高反差', '不要粗糙噪点'],
      references: ['全项目'],
      promptPreview: '保持 3D 柔和绘本风格，圆润造型、柔和材质、明亮色彩和低对比阴影。不要写实恐怖、赛博风、暗黑高反差或粗糙噪点。',
      refs: [
        ['科普', asset('dinosaur-valley.png')],
        ['故事', asset('story-forest.png')],
        ['细节', asset('fossil-brush.png')],
      ],
    },
    {
      id: 'project_leaf_prop',
      type: 'props',
      typeLabel: '道具',
      name: '发光叶子',
      source: '项目创建',
      status: '需检查',
      tone: 'yellow',
      strength: '中等一致',
      usage: '1 个场景',
      image: asset('story-forest.png'),
      summary: '故事发现时刻的核心道具，控制光效和形状不要过度魔法化。',
      fixed: ['叶片形状', '柔和发光边缘', '小型尺寸', '暖绿色光'],
      variable: ['亮度轻微变化', '微弱漂浮光点'],
      forbidden: ['不要强闪光', '不要变成宝石', '不要新增符号文字', '不要刺眼霓虹'],
      references: ['故事视频 场景 03'],
      promptPreview: '保持发光叶子的叶片形状、柔和发光边缘、小型尺寸和暖绿色光。允许亮度轻微变化和微弱漂浮光点。不要强闪光、变成宝石、新增符号文字或刺眼霓虹。',
      refs: [
        ['主参考', asset('story-forest.png')],
        ['光效', asset('story-forest.png')],
        ['场景', asset('story-forest.png')],
      ],
    },
    {
      id: 'project_no_text_rule',
      type: 'rules',
      typeLabel: '约束规则',
      name: '无文字水印规则',
      source: '全局 v5 -> 项目副本 v1',
      status: '已锁定',
      tone: 'green',
      strength: '严格一致',
      usage: '所有生成',
      image: asset('footprint-clip.png'),
      summary: '所有视频片段默认禁止新增文字、logo、水印和 UI 元素。',
      fixed: ['禁止可读文字', '禁止水印', '禁止 logo', '禁止字幕被烘焙进画面'],
      variable: ['后期字幕可单独叠加'],
      forbidden: ['不要画面内文字', '不要品牌标识', '不要模型签名', '不要随机标签'],
      references: ['全项目'],
      promptPreview: '所有视频生成都禁止出现可读文字、水印、logo、随机标签或模型签名。字幕只能在后期作为独立轨道叠加，不要烘焙进画面。',
      refs: [
        ['科普', asset('dinosaur-valley.png')],
        ['故事', asset('story-forest.png')],
        ['审看', asset('footprint-clip.png')],
      ],
    },
  ],
  global: [
    {
      id: 'global_baby_dino',
      type: 'characters',
      typeLabel: '角色 / 主体',
      name: '小恐龙',
      source: '全局资产 v3',
      status: '可导入',
      tone: 'blue',
      strength: '严格一致',
      usage: '5 个项目',
      image: asset('story-forest.png'),
      summary: '可复用的儿童友好小恐龙角色母版。',
      fixed: ['浅绿色皮肤', '圆润体型', '大眼睛', '短尾巴'],
      variable: ['表情', '姿态', '镜头角度'],
      forbidden: ['不要写实化', '不要尖牙', '不要换颜色', '不要体型变大'],
      references: ['恐龙绘本视频', '森林朋友故事', '课程练习片段'],
      promptPreview: '全局母版：保持小恐龙的浅绿色皮肤、圆润体型、大眼睛和短尾巴。导入项目后创建项目副本，再参与生成。',
      refs: [
        ['主参考', asset('story-forest.png')],
        ['姿态', asset('dinosaur-valley.png')],
        ['风格', asset('story-forest.png')],
      ],
    },
    {
      id: 'global_milo',
      type: 'characters',
      typeLabel: '角色 / 主体',
      name: '米洛',
      source: '全局资产 v2',
      status: '可导入',
      tone: 'blue',
      strength: '严格一致',
      usage: '3 个项目',
      image: asset('story-forest.png'),
      summary: '儿童故事主角母版，适合探索、观察和陪伴型故事。',
      fixed: ['深色短发', '蓝色上衣', '儿童比例', '温和表情'],
      variable: ['表情', '姿态', '镜头距离'],
      forbidden: ['不要变年龄', '不要换服装', '不要成人化', '不要新增饰品'],
      references: ['恐龙绘本视频', '森林朋友故事'],
      promptPreview: '全局母版：保持米洛的深色短发、蓝色上衣、儿童比例和温和表情。导入项目后可局部调整。',
      refs: [
        ['主参考', asset('story-forest.png')],
        ['表情', asset('story-forest.png')],
        ['姿态', asset('footprint-clip.png')],
      ],
    },
    {
      id: 'global_forest',
      type: 'locations',
      typeLabel: '场景 / 地点',
      name: '发光森林',
      source: '全局资产 v1',
      status: '可导入',
      tone: 'blue',
      strength: '中等一致',
      usage: '4 个项目',
      image: asset('story-forest.png'),
      summary: '黄昏暖光和轻魔法感的森林地点母版。',
      fixed: ['黄昏暖光', '发光小路', '柔和树影', '光点'],
      variable: ['镜头角度', '角色位置', '局部景深'],
      forbidden: ['不要暗黑化', '不要现代建筑', '不要强闪烁', '不要暴风雨'],
      references: ['恐龙绘本视频', '森林朋友故事'],
      promptPreview: '全局母版：保持发光森林的黄昏暖光、发光小路、柔和树影和轻魔法光点。导入项目后锁定为项目地点。',
      refs: [
        ['主参考', asset('story-forest.png')],
        ['光线', asset('story-forest.png')],
        ['构图', asset('story-forest.png')],
      ],
    },
    {
      id: 'global_soft3d',
      type: 'styles',
      typeLabel: '风格',
      name: '3D 柔和绘本风格',
      source: '全局资产 v4',
      status: '可导入',
      tone: 'blue',
      strength: '严格一致',
      usage: '8 个项目',
      image: asset('dinosaur-valley.png'),
      summary: '通用儿童绘本视频风格母版。',
      fixed: ['圆润造型', '柔和材质', '明亮色彩', '低对比阴影'],
      variable: ['色温', '景深', '轻微光效'],
      forbidden: ['不要写实恐怖', '不要暗黑高反差', '不要赛博风', '不要噪点'],
      references: ['恐龙绘本视频', '海洋动物课程', '机器人伙伴故事'],
      promptPreview: '全局母版：保持 3D 柔和绘本风格、圆润造型、柔和材质、明亮色彩和低对比阴影。',
      refs: [
        ['科普', asset('dinosaur-valley.png')],
        ['故事', asset('story-forest.png')],
        ['细节', asset('fossil-brush.png')],
      ],
    },

    {
      id: 'global_glowing_leaf',
      type: 'props',
      typeLabel: '道具',
      name: '发光叶子',
      source: '全局资产 v1',
      status: '可导入',
      tone: 'blue',
      strength: '中等一致',
      usage: '2 个项目',
      image: asset('story-forest.png'),
      summary: '故事发现时刻常用的柔和发光道具母版。',
      fixed: ['叶片形状', '柔和发光边缘', '暖绿色光', '小型尺寸'],
      variable: ['亮度轻微变化', '漂浮光点', '镜头距离'],
      forbidden: ['不要强闪光', '不要变成宝石', '不要新增文字', '不要刺眼霓虹'],
      references: ['恐龙绘本视频', '森林朋友故事'],
      promptPreview: '全局母版：保持发光叶子的叶片形状、柔和发光边缘、暖绿色光和小型尺寸。导入项目后可作为发现时刻道具。',
      refs: [
        ['主参考', asset('story-forest.png')],
        ['光效', asset('story-forest.png')],
        ['场景', asset('story-forest.png')],
      ],
    },
    {
      id: 'global_no_text',
      type: 'rules',
      typeLabel: '约束规则',
      name: '无文字水印规则',
      source: '全局资产 v5',
      status: '可导入',
      tone: 'blue',
      strength: '严格一致',
      usage: '12 个项目',
      image: asset('footprint-clip.png'),
      summary: '通用生成安全规则，禁止画面内新增文字和水印。',
      fixed: ['禁止文字', '禁止水印', '禁止 logo', '禁止随机标签'],
      variable: ['后期字幕轨道'],
      forbidden: ['不要画面文字', '不要模型签名', '不要 UI 元素', '不要品牌标识'],
      references: ['所有视频模板'],
      promptPreview: '全局母版：禁止画面内出现文字、水印、logo、随机标签和模型签名。',
      refs: [
        ['科普', asset('dinosaur-valley.png')],
        ['故事', asset('story-forest.png')],
        ['审看', asset('footprint-clip.png')],
      ],
    },
  ],
};

const sceneTypeRules = {
  science: [
    {
      id: 'science_subject_intro',
      name: '主体介绍',
      status: '已启用',
      tone: 'green',
      duration: '6-8 秒',
      usage: '3 个场景',
      description: '介绍恐龙、动物、物体或知识主体。',
      camera: '远景到中景慢推进，或稳定中景。',
      motion: '主体轻微转头、缓慢移动，环境保持轻微动效。',
      focus: '主体清晰、动作少、结构完整、儿童友好。',
      blocks: [
        ['视频意图', '介绍主体并让儿童快速知道它是什么。'],
        ['主体运动', '主体做一个轻微、稳定、可识别的动作。'],
        ['镜头运动', '从远景缓慢推进到中景，镜头不晃动。'],
        ['保持一致', '保持首帧中的主体身份、比例、画风和光线方向。'],
      ],
      negative: ['不要恐怖化', '不要攻击动作', '不要文字水印', '不要主体变形'],
      checklist: ['主体完整清晰', '动作稳定不过度', '没有文字水印', '儿童观看安全'],
      preview: '视频意图：介绍主体并保持清晰、友好的科普语气。\n主体运动：主体轻微转头并缓慢移动一步，环境只有轻微动效。\n镜头运动：远景到中景慢推进，镜头稳定。\n保持一致：保持首帧主体身份、结构、画风和明亮光线。\n避免事项：不要恐怖化、攻击动作、文字水印或主体变形。',
    },
    {
      id: 'science_structure_observation',
      name: '结构观察',
      status: '已启用',
      tone: 'green',
      duration: '6-8 秒',
      usage: '2 个场景',
      description: '观察身体结构、物体细节、化石纹理等。',
      camera: '中近景慢推，固定镜头轻微视差。',
      motion: '细节区域轻微光影变化，主体结构不改变。',
      focus: '细节可见、画面干净、不要改变结构。',
      blocks: [
        ['视频意图', '把观察过程表现成细致、耐心的科学工作。'],
        ['主体运动', '刷子轻轻扫开沙粒，细小尘土缓慢散开。'],
        ['镜头运动', '中近景从左到右轻微滑动，最后停在细节上。'],
        ['保持一致', '保持化石形状、沙土质感、暖光和绘本风格。'],
      ],
      negative: ['不要添加标签文字', '不要让骨头移动', '不要畸形手指', '不要阴暗恐怖光线'],
      checklist: ['细节是否保真', '结构没有被改写', '画面是否干净', '科学表达是否可信'],
      preview: '视频意图：把化石发现表现成细致、耐心的科学观察过程。\n主体运动：柔软刷子轻轻扫开沙粒，细小尘土缓慢散开，化石保持稳定不移动。\n镜头运动：中近景从左到右轻微滑动，最后停在化石细节上。\n保持一致：保持首帧中的化石形状、沙土质感、刷子位置和温暖光线。\n避免事项：不要添加标签文字，不要让骨头移动，不要畸形手指，不要阴暗恐怖光线。',
    },
    {
      id: 'science_process_demo',
      name: '过程演示',
      status: '已启用',
      tone: 'green',
      duration: '8-10 秒',
      usage: '1 个场景',
      description: '展示一个动作、变化或科学过程。',
      camera: '固定镜头或平稳跟随。',
      motion: '一个清楚动作，不要多动作叠加。',
      focus: '过程连续、动作可理解、节奏慢。',
      blocks: [
        ['视频意图', '用一个连续动作解释知识点。'],
        ['主体运动', '主体缓慢完成一个动作，步骤清楚。'],
        ['镜头运动', '固定镜头观察，必要时轻微跟随。'],
        ['保持一致', '保持主体结构、场景关系和动作方向。'],
      ],
      negative: ['不要跳切', '不要动作过快', '不要突然变形', '不要步骤混乱'],
      checklist: ['过程是否清楚', '动作是否连续', '节奏是否适合儿童', '知识点是否准确'],
      preview: '视频意图：用一个缓慢连续的动作演示知识点。\n主体运动：主体按一个方向完成清楚动作，环境只做轻微响应。\n镜头运动：固定镜头观察，必要时平稳跟随。\n保持一致：保持主体结构、比例和场景关系。\n避免事项：不要跳切、动作过快、突然变形或步骤混乱。',
    },
    {
      id: 'science_comparison_explain',
      name: '对比解释',
      status: '草稿',
      tone: 'yellow',
      duration: '6-8 秒',
      usage: '0 个场景',
      description: '对比大小、速度、形状、位置或数量。',
      camera: '稳定广角或中景，不频繁移动。',
      motion: '对比主体保持相对位置，轻微强调变化。',
      focus: '构图简洁、关系清楚、避免复杂背景。',
      blocks: [
        ['视频意图', '让儿童一眼看懂两个对象的差异。'],
        ['主体运动', '两个对象保持位置关系，只做轻微强调动作。'],
        ['镜头运动', '稳定中景，不旋转，不快速推拉。'],
        ['保持一致', '保持比例关系、主体身份和背景简洁。'],
      ],
      negative: ['不要新增无关主体', '不要比例漂移', '不要文字解释乱入', '不要复杂背景'],
      checklist: ['对比关系是否清楚', '比例是否稳定', '画面是否简洁', '是否无多余主体'],
      preview: '视频意图：用简洁画面对比两个对象的差异。\n主体运动：对比对象保持相对位置，只做轻微强调变化。\n镜头运动：稳定中景观察，不频繁移动。\n保持一致：保持比例关系、主体身份和干净背景。\n避免事项：不要新增无关主体、比例漂移、文字解释或复杂背景。',
    },
    {
      id: 'science_summary_recap',
      name: '总结回顾',
      status: '已启用',
      tone: 'green',
      duration: '5-7 秒',
      usage: '1 个场景',
      description: '章节结尾或知识点回顾。',
      camera: '稳定中景，轻微拉远或固定镜头。',
      motion: '主体轻微动作，氛围明亮。',
      focus: '平稳收束、保持画风、不要引入新信息。',
      blocks: [
        ['视频意图', '用稳定画面完成知识点收束。'],
        ['主体运动', '主体轻微点头或安静停留。'],
        ['镜头运动', '轻微拉远，形成结尾感。'],
        ['保持一致', '保持前文画风、光线和主体位置。'],
      ],
      negative: ['不要新角色', '不要新知识点', '不要突然转场', '不要强烈镜头运动'],
      checklist: ['是否有结尾感', '是否与前文统一', '是否没有新信息', '画面是否稳定'],
      preview: '视频意图：用稳定、明亮的画面完成知识点回顾。\n主体运动：主体轻微点头或安静停留，环境轻微变化。\n镜头运动：稳定中景，轻微拉远形成结尾感。\n保持一致：保持前文画风、光线和主体身份。\n避免事项：不要新角色、新知识点、突然转场或强烈镜头运动。',
    },
  ],
  story: [
    {
      id: 'story_establishing_opening',
      name: '开场建立',
      status: '已启用',
      tone: 'green',
      duration: '7-9 秒',
      usage: '1 个场景',
      description: '建立场景、时间和角色关系。',
      camera: '远景到中景慢推进，或背后跟拍。',
      motion: '光影、树叶、角色轻微动作。',
      focus: '环境氛围、角色位置、温和开场。',
      blocks: [
        ['视频意图', '建立角色所在环境和温暖故事气氛。'],
        ['角色行动', '角色缓慢进入或向前探身。'],
        ['镜头运动', '从背后缓慢跟拍，朝发光路径推进。'],
        ['保持一致', '保持角色外观、服饰、比例和森林配色。'],
      ],
      negative: ['不要恐怖阴影', '不要额外角色', '不要复杂快速运动', '不要可读文字'],
      checklist: ['场景是否建立清楚', '角色是否一致', '氛围是否温暖', '镜头是否稳定'],
      preview: '视频意图：建立温暖的故事开场和角色关系。\n角色行动：孩子和小恐龙跟着光点向前探身，动作轻缓。\n镜头运动：从角色背后缓慢跟拍，朝发光小路推进。\n保持一致：保持角色外观、比例、森林配色和绘本质感。\n避免事项：不要恐怖阴影、额外角色、复杂快速运动或可读文字。',
    },
    {
      id: 'story_character_action',
      name: '角色行动',
      status: '已启用',
      tone: 'green',
      duration: '6-8 秒',
      usage: '2 个场景',
      description: '角色完成一个明确动作。',
      camera: '中景或低机位中景，平稳跟随。',
      motion: '一个主动作，辅以轻微表情变化。',
      focus: '动作明确、角色身份不变、节奏可读。',
      blocks: [
        ['视频意图', '用一个动作推进情节。'],
        ['角色行动', '角色完成一个清楚动作并有轻微表情变化。'],
        ['镜头运动', '低机位中景轻轻推进。'],
        ['保持一致', '保持角色比例、服饰、表情风格和环境关系。'],
      ],
      negative: ['不要多动作冲突', '不要角色变装', '不要肢体异常', '不要危险感'],
      checklist: ['动作是否看得懂', '角色是否漂移', '肢体是否自然', '情节是否推进'],
      preview: '视频意图：用一个明确动作推进故事。\n角色行动：角色缓慢完成动作，回头露出轻微表情变化。\n镜头运动：低机位中景，轻轻向前推进。\n保持一致：保持角色比例、服饰、表情风格和森林氛围。\n避免事项：不要多动作冲突、角色变装、肢体异常或危险感。',
    },
    {
      id: 'story_emotion_turn',
      name: '情绪转折',
      status: '草稿',
      tone: 'yellow',
      duration: '6-8 秒',
      usage: '0 个场景',
      description: '表现害怕、开心、惊讶、犹豫等情绪变化。',
      camera: '中近景，轻微推进。',
      motion: '表情和肢体小幅变化。',
      focus: '情绪变化清楚但不过度夸张。',
      blocks: [
        ['视频意图', '让观众读懂角色情绪变化。'],
        ['角色行动', '角色表情从犹豫转为安心，动作幅度小。'],
        ['镜头运动', '中近景轻微推进，聚焦表情。'],
        ['保持一致', '保持角色五官、服饰、画风和光线。'],
      ],
      negative: ['不要表情失真', '不要恐怖化', '不要夸张扭曲', '不要强闪烁'],
      checklist: ['情绪是否准确', '是否适合儿童', '表情是否自然', '是否无恐怖化'],
      preview: '视频意图：表现角色从犹豫到安心的情绪变化。\n角色行动：角色轻轻抬头，表情变得放松，肢体动作很小。\n镜头运动：中近景轻微推进，稳定聚焦表情。\n保持一致：保持角色五官、服饰、画风和光线。\n避免事项：不要表情失真、恐怖化、夸张扭曲或强闪烁。',
    },
    {
      id: 'story_discovery_moment',
      name: '发现时刻',
      status: '已启用',
      tone: 'green',
      duration: '7-9 秒',
      usage: '2 个场景',
      description: '角色发现新事物或秘密。',
      camera: '慢推进、轻微环绕、视线引导。',
      motion: '被发现物轻微发光或移动，角色靠近观察。',
      focus: '惊喜感、视线方向、画面焦点明确。',
      blocks: [
        ['视频意图', '表现温柔、有惊喜感的发现瞬间。'],
        ['角色行动', '角色慢慢靠近发光物，微微低头观察。'],
        ['镜头运动', '从角色背后缓慢推进，轻微调整焦点。'],
        ['保持一致', '保持角色外观、比例、森林配色和绘本质感。'],
      ],
      negative: ['不要新增角色', '不要可读文字', '不要恐怖阴影', '不要强闪光'],
      checklist: ['是否知道发现了什么', '视线方向是否清楚', '角色是否一致', '光效是否柔和'],
      preview: '视频意图：表现两个角色在森林里发现发光叶子的惊喜时刻。\n角色行动：孩子和小恐龙慢慢靠近发光叶子，微微低头观察，表情好奇而温柔。\n镜头运动：从角色背后缓慢推进到叶子附近，轻微调整焦点，不快速旋转。\n保持一致：保持孩子和小恐龙的外观、比例、服饰、森林配色和绘本质感。\n避免事项：不要新增角色，不要可读文字，不要恐怖阴影，不要强闪光。',
    },
    {
      id: 'story_closing_resolution',
      name: '结尾收束',
      status: '已启用',
      tone: 'green',
      duration: '6-8 秒',
      usage: '1 个场景',
      description: '故事片段或整段视频结尾。',
      camera: '稳定中景，轻微拉远。',
      motion: '角色安静互动，环境柔和变化。',
      focus: '温暖、稳定、有结束感。',
      blocks: [
        ['视频意图', '给故事一个温暖稳定的情绪落点。'],
        ['角色行动', '两个角色安静互动，表情放松。'],
        ['镜头运动', '稳定中景轻微拉远。'],
        ['保持一致', '保持角色关系、环境光线和故事氛围。'],
      ],
      negative: ['不要新冲突', '不要新角色', '不要突然情绪变化', '不要快速转场'],
      checklist: ['是否有结束感', '情绪是否稳定', '角色关系是否清楚', '是否无新冲突'],
      preview: '视频意图：用温暖稳定的画面收束故事。\n角色行动：两个角色安静互动，表情放松，环境柔和变化。\n镜头运动：稳定中景，轻微拉远。\n保持一致：保持角色关系、环境光线和故事氛围。\n避免事项：不要新冲突、新角色、突然情绪变化或快速转场。',
    },
  ],
  custom: [
    {
      id: 'custom_image_to_video',
      name: '通用图生视频',
      status: '已启用',
      tone: 'green',
      duration: '6-8 秒',
      usage: '可复用',
      description: '未归类内容的基础图生视频规则。',
      camera: '固定镜头或轻微推进。',
      motion: '轻运动，优先保持画面稳定。',
      focus: '保持首帧内容，明确一个动作。',
      blocks: [
        ['视频意图', '把静态画面转成稳定、可控的短视频片段。'],
        ['主体运动', '主体只做一个轻微动作，环境缓慢变化。'],
        ['镜头运动', '固定镜头或轻微推进。'],
        ['保持一致', '保持首帧构图、主体身份、画风和色彩。'],
      ],
      negative: ['不要大幅变形', '不要文字水印', '不要强烈晃动', '不要新增无关主体'],
      checklist: ['是否忠于素材', '动作是否单一', '镜头是否稳定', '是否没有额外文字'],
      preview: '视频意图：把首帧画面转成稳定、可控的短视频片段。\n主体运动：主体只做一个轻微动作，环境缓慢变化。\n镜头运动：固定镜头或轻微推进。\n保持一致：保持首帧构图、主体身份、画风和色彩。\n避免事项：不要大幅变形、文字水印、强烈晃动或新增无关主体。',
    },
  ],
};



const importSteps = [
  { id: 'upload', icon: 'folder_zip', title: '选择素材包', status: '已识别', tone: 'green', detail: 'manifest.json + 双轨目录' },
  { id: 'parse', icon: 'data_object', title: '结构化解析', status: '通过', tone: 'green', detail: '读取项目、分类、页数和素材引用' },
  { id: 'align', icon: 'compare_arrows', title: '素材对齐', status: '通过', tone: 'green', detail: '17 张图片、17 段音频、17 页文本' },
  { id: 'extract', icon: 'hub', title: '一致性候选', status: '需确认', tone: 'yellow', detail: '7 个候选资产等待用户确认' },
  { id: 'draft', icon: 'view_timeline', title: '分镜草稿', status: '已生成', tone: 'blue', detail: '科普 8 页、故事 9 页' },
];

const importTrackDrafts = {
  science: {
    label: '科普视频',
    pageCount: 8,
    completeness: '8/8',
    status: '素材完整',
    tone: 'green',
    summary: '从 science_content/content.json 生成知识讲解轨道，优先识别主体、结构观察、过程演示和总结回顾。',
    scenes: [
      { id: 'import_science_01', number: '01', title: '山楂树登场', type: '主体介绍', status: '可导入', tone: 'green', image: asset('hawthorn-science-1.jpg'), imageFile: 'image_1.jpg', audioFile: 'audio_1.mp3', text: '你一定吃过酸酸甜甜的冰糖葫芦吧？让我来为你介绍山楂树。', promptSeed: '高大的山楂树、红色果实、果果松鼠、明亮蓝天。' },
      { id: 'import_science_02', number: '02', title: '北方根系', type: '过程演示', status: '可导入', tone: 'green', image: asset('hawthorn-science-1.jpg'), imageFile: 'image_2.jpg', audioFile: 'audio_2.mp3', text: '山楂树大多生活在我国北方地区，把根深深扎进泥土里。', promptSeed: '泥土剖面、粗壮树根、寒风落叶、坚韧生长。' },
      { id: 'import_science_03', number: '03', title: '枝刺和叶片', type: '结构观察', status: '可导入', tone: 'green', image: asset('hawthorn-science-6.jpg'), imageFile: 'image_3.jpg', audioFile: 'audio_3.mp3', text: '枝条上有尖尖的小刺，叶子边缘像被小剪刀剪出了口子。', promptSeed: '枝条特写、小刺、深裂叶片、果果好奇观察。' },
      { id: 'import_science_06', number: '06', title: '果皮小斑点', type: '结构观察', status: '可导入', tone: 'green', image: asset('hawthorn-science-6.jpg'), imageFile: 'image_6.jpg', audioFile: 'audio_6.mp3', text: '山楂果表面的小斑点其实是皮孔，可以和外界交换气体。', promptSeed: '单颗山楂果超大特写、浅色皮孔、放大镜观察。' },
    ],
  },
  story: {
    label: '故事视频',
    pageCount: 9,
    completeness: '9/9',
    status: '素材完整',
    tone: 'green',
    summary: '从 story_content/content.json 生成情节轨道，优先识别角色、季节场景、道具和情绪转折。',
    scenes: [
      { id: 'import_story_01', number: '01', title: '满树红果', type: '开场建立', status: '可导入', tone: 'green', image: asset('hawthorn-story-1.jpg'), imageFile: 'image_1.jpg', audioFile: 'audio_1.mp3', text: '秋天到了，山坡上的山楂树结满了红彤彤的果子。', promptSeed: '小熊、小狐狸、秋天山坡、高大山楂树、红色果子。' },
      { id: 'import_story_02', number: '02', title: '小狐狸尝酸果', type: '情绪转折', status: '可导入', tone: 'green', image: asset('hawthorn-story-1.jpg'), imageFile: 'image_2.jpg', audioFile: 'audio_2.mp3', text: '小狐狸迫不及待地摘了一颗塞进嘴里，酸得闭紧了眼睛。', promptSeed: '小狐狸酸味表情、蓬松尾巴绷直、山楂树背景。' },
      { id: 'import_story_06', number: '06', title: '蜂蜜好主意', type: '角色行动', status: '可导入', tone: 'green', image: asset('hawthorn-story-7.jpg'), imageFile: 'image_6.jpg', audioFile: 'audio_6.mp3', text: '小熊跑回家抱来一大罐金黄色的蜂蜜。', promptSeed: '小熊抱蜂蜜罐、雪地奔跑、小狐狸期待回头。' },
      { id: 'import_story_07', number: '07', title: '制作红果串', type: '过程演示', status: '可导入', tone: 'green', image: asset('hawthorn-story-7.jpg'), imageFile: 'image_7.jpg', audioFile: 'audio_7.mp3', text: '他们找来细树枝，把山楂串起来，裹上一层甜甜的蜂蜜。', promptSeed: '小熊和小狐狸制作蜂蜜红果串、雪地、蜂蜜罐。' },
    ],
  },
};

const importCandidates = [
  {
    id: 'candidate_hawthorn_subject',
    type: '角色 / 主体',
    name: '山楂树',
    confidence: '96%',
    status: '建议确认',
    tone: 'green',
    image: asset('hawthorn-science-1.jpg'),
    source: 'manifest + 科普/故事 imagePrompt',
    usage: '17 个页面',
    fixed: ['棕褐色粗糙树干', '红色圆形果实', '枝条小刺', '深裂绿色叶片'],
    variable: ['春花', '秋果', '冬雪', '镜头远近'],
    promptPreview: '保持山楂树的棕褐色粗糙树干、红色圆形果实、枝条小刺和深裂叶片。允许季节、镜头远近和果实成熟度变化，不要变成其他树种。',
  },
  {
    id: 'candidate_guoguo',
    type: '角色 / 主体',
    name: '红松鼠果果',
    confidence: '88%',
    status: '需检查',
    tone: 'yellow',
    image: asset('hawthorn-science-1.jpg'),
    source: '科普 imagePrompt 多页重复出现',
    usage: '6 个科普页面',
    fixed: ['娇小红松鼠', '绿色小树叶围巾', '大眼睛', '好奇表情'],
    variable: ['挥爪', '嗅花', '抱放大镜', '蹲坐姿态'],
    promptPreview: '保持红松鼠果果的娇小体型、红色毛发、绿色小树叶围巾和好奇表情。允许姿态和表情变化，不要变成普通松鼠或移除围巾。',
  },
  {
    id: 'candidate_bear',
    type: '角色 / 主体',
    name: '小熊',
    confidence: '93%',
    status: '建议确认',
    tone: 'green',
    image: asset('hawthorn-story-1.jpg'),
    source: '故事 imagePrompt page 1,3,4,5,6,7,8,9',
    usage: '8 个故事页面',
    fixed: ['胖乎乎棕熊', '圆滚滚肚子', '红色围巾', '厚实熊掌'],
    variable: ['流口水', '打滚', '抱蜂蜜罐', '开心分享'],
    promptPreview: '保持小熊的胖乎乎棕熊体型、红色围巾、圆滚滚肚子和厚实熊掌。动作可随剧情变化，不要换围巾颜色或改变年龄比例。',
  },
  {
    id: 'candidate_fox',
    type: '角色 / 主体',
    name: '小狐狸',
    confidence: '92%',
    status: '建议确认',
    tone: 'green',
    image: asset('hawthorn-story-1.jpg'),
    source: '故事 imagePrompt page 1,2,4,6,7,8,9',
    usage: '7 个故事页面',
    fixed: ['橙红色皮毛', '黑色尖耳朵', '蓬松大尾巴', '白色尾尖'],
    variable: ['酸味表情', '期待回头', '制作红果串', '开心咬一口'],
    promptPreview: '保持小狐狸的橙红色皮毛、黑色尖耳朵、蓬松大尾巴和白色尾尖。允许表情和动作变化，不要让尾巴变短或改变毛色。',
  },
  {
    id: 'candidate_location_slope',
    type: '场景 / 地点',
    name: '秋冬山坡与山楂树下',
    confidence: '82%',
    status: '需合并',
    tone: 'yellow',
    image: asset('hawthorn-story-7.jpg'),
    source: '故事场景 + 图片视觉校验',
    usage: '9 个故事页面',
    fixed: ['山坡草地', '山楂树下', '秋季暖光', '冬季雪地'],
    variable: ['季节', '雪量', '镜头角度', '角色位置'],
    promptPreview: '保持故事主地点为山楂树下的山坡环境。秋季以暖光和绿色草地为主，冬季以雪地和红果为主。不要加入现代建筑或无关森林设施。',
  },
  {
    id: 'candidate_honey_prop',
    type: '道具',
    name: '蜂蜜罐与蜂蜜红果串',
    confidence: '86%',
    status: '建议确认',
    tone: 'green',
    image: asset('hawthorn-story-7.jpg'),
    source: '故事 imagePrompt page 6-9',
    usage: '4 个故事页面',
    fixed: ['矮胖蜂蜜罐', '金黄色蜂蜜', '细树枝串', '红色山楂果'],
    variable: ['糖壳厚度', '摆放位置', '角色手持方式'],
    promptPreview: '保持蜂蜜罐矮胖、蜂蜜金黄粘稠、红果串由细树枝串起。允许制作阶段和食用阶段变化，不要变成现代塑料包装。',
  },
  {
    id: 'candidate_style',
    type: '风格',
    name: '儿童友好 3D 绘本插画',
    confidence: '78%',
    status: '需检查',
    tone: 'yellow',
    image: asset('hawthorn-story-1.jpg'),
    source: '图片视觉分析 + prompt 共性',
    usage: '全项目',
    fixed: ['圆润角色', '明亮自然光', '低对比阴影', '全画幅无边框'],
    variable: ['季节色温', '近景/全景', '雪地反光', '食物光泽'],
    promptPreview: '保持儿童友好 3D 绘本插画风格，角色圆润、光线明亮、阴影柔和、画面全画幅无边框。不要写实恐怖、不要高反差暗黑风。',
  },
];

const iconGlyphs = {
  account_tree: '◇',
  add: '+',
  add_photo_alternate: '+',
  arrow_forward: '→',
  article: '≡',
  auto_awesome: '✦',
  auto_awesome_motion: '✦',
  auto_stories: '▤',
  block: '⊘',
  check: '✓',
  check_circle: '✓',
  close: '×',
  compare: '⇔',
  dashboard: '▦',
  document_scanner: '▤',
  download: '↓',
  drive_folder_upload: '⇧',
  edit_note: '✎',
  fact_check: '✓',
  filter_list: '≡',
  format_list_numbered: '#',
  format_quote: '"',
  graphic_eq: '≋',
  history: '↺',
  hub: '◇',
  image: '□',
  info: 'i',
  inventory_2: '▣',
  link: '↔',
  lock: '□',
  merge_type: '⇄',
  monitoring: '▥',
  more_vert: '⋮',
  movie_filter: '▣',
  network_check: '↔',
  open_in_new: '↗',
  output: '↗',
  pause: 'Ⅱ',
  perm_media: '▤',
  photo_library: '▧',
  play_arrow: '▶',
  playlist_add: '+',
  playlist_play: '▶',
  preview: '◉',
  psychology: '◌',
  rate_review: '✓',
  refresh: '↻',
  report: '!',
  rule: '{}',
  save: '□',
  schedule: '◷',
  school: '△',
  search: '⌕',
  settings: '⚙',
  space_dashboard: '▦',
  subject: '≡',
  subtitles: 'CC',
  task_alt: '✓',
  tips_and_updates: '!',
  tune: '≡',
  upload_file: '↑',
  view_timeline: '▥',
  visibility: '◉',
  visibility_off: '∅',
};

const svgIcons = {
  auto_awesome: { fill: ['M12 2l1.7 5.3L19 9l-5.3 1.7L12 16l-1.7-5.3L5 9l5.3-1.7L12 2z', 'M18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z'] },
  auto_awesome_motion: { fill: ['M7 3l1.1 3.2L11 7.3 8.1 8.4 7 11.5 5.9 8.4 3 7.3l2.9-1.1L7 3z'], stroke: ['M10 7h8v6h-8z', 'M6 11h8v6H6z', 'M3 15h8v6H3z'] },
  dashboard: { stroke: ['M4 5h7v6H4z', 'M13 5h7v6h-7z', 'M4 13h7v6H4z', 'M13 13h7v6h-7z'] },
  download: { stroke: ['M12 4v10', 'M8 10l4 4 4-4', 'M5 19h14'] },
  hub: { stroke: ['M12 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', 'M6 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', 'M18 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', 'M12 7v5', 'M12 12l-5 4', 'M12 12l5 4'] },
  perm_media: { stroke: ['M4 7h5l2 2h9v10H4z', 'M7 16l3-3 2 2 3-4 3 5'] },
  play_arrow: { fill: ['M8 5v14l11-7L8 5z'] },
  rate_review: { stroke: ['M5 5h14v10H9l-4 4V5z', 'M9 10l2 2 4-4'] },
  rule: { stroke: ['M5 7h14', 'M5 12h14', 'M5 17h14', 'M9 5v4', 'M15 10v4', 'M11 15v4'] },
  settings: { stroke: ['M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', 'M12 3v2', 'M12 19v2', 'M4.8 5.8l1.4 1.4', 'M17.8 16.8l1.4 1.4', 'M3 12h2', 'M19 12h2', 'M4.8 18.2l1.4-1.4', 'M17.8 7.2l1.4-1.4'] },
  space_dashboard: { stroke: ['M4 5h6v14H4z', 'M14 5h6v6h-6z', 'M14 13h6v6h-6z'] },
  view_timeline: { stroke: ['M5 6h14', 'M5 12h14', 'M5 18h14', 'M8 4v4', 'M15 10v4', 'M11 16v4'] },
};

function Icon({ name }) {
  const svg = svgIcons[name];

  if (svg) {
    return (
      <svg className="material-symbols-rounded svg-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        {(svg.fill || []).map((path) => <path key={path} d={path} fill="currentColor" />)}
        {(svg.stroke || []).map((path) => <path key={path} d={path} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />)}
      </svg>
    );
  }

  return <span className="material-symbols-rounded" aria-hidden="true">{iconGlyphs[name] || '•'}</span>;
}

function StatusPill({ tone, children }) {
  return <span className={`status-pill ${tone}`}>{children}</span>;
}

function Header({ eyebrow, title, children }) {
  return (
    <header className="top-bar">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
      </div>
      <div className="top-actions">{children}</div>
    </header>
  );
}


function ProjectList({ projects, selectedProjectId, onNewProject, onOpenProject, onContinueProject, onImportBook }) {
  const featuredProject = projects.find((project) => project.id === selectedProjectId) || projects[0];
  const continueMetrics = featuredProject.trackProgress.map(([label, value]) => {
    const [done, total] = value.split('/').map(Number);
    const percent = total ? Math.min(100, Math.round((done / total) * 100)) : 0;
    return { label, value, percent };
  });

  return (
    <section className="page-shell project-list-page">
      <Header eyebrow="Video Studio" title="项目列表">
        <label className="project-search" aria-label="搜索项目">
          <Icon name="search" />
          <input value="" placeholder="搜索项目" readOnly />
        </label>
        <button className="ghost-button" type="button"><Icon name="filter_list" />筛选</button>
        <div className="project-action-pair">
          <button className="ghost-button" type="button" onClick={onImportBook}><Icon name="drive_folder_upload" />导入绘本包</button>
          <button className="primary-button" type="button" onClick={onNewProject}><Icon name="add" />新建项目</button>
        </div>
      </Header>

      <div className="project-list-layout">
        <main className="project-list-main">
          <section className="continue-panel page-panel" aria-label="继续制作">
            <div className="continue-panel-head">
              <span className="continue-panel-title"><span className="continue-play-mark"><Icon name="play_arrow" /></span>继续制作</span>
              <button className="icon-button small" type="button" title="更多"><Icon name="more_vert" /></button>
            </div>
            <div className="continue-card-body">
              <img className="continue-cover" src={featuredProject.cover} alt="" />
              <div className="continue-copy">
                <div className="continue-title-row">
                  <h2>{featuredProject.title}</h2>
                  <span className="continue-type-chip">{featuredProject.type}</span>
                </div>
                <div className="continue-status-row"><span>状态：</span><StatusPill tone={featuredProject.statusTone}>{featuredProject.status}</StatusPill></div>
                <div className="continue-progress-card">
                  {continueMetrics.map((metric) => (
                    <span className="continue-track-stat" key={metric.label}>
                      <small>{metric.label}轨道</small>
                      <strong>{metric.value}</strong>
                      <em><i style={{ width: `${metric.percent}%` }} /></em>
                    </span>
                  ))}
                  <span className="continue-track-stat warning">
                    <small>阻断项</small>
                    <strong>{featuredProject.blockers}</strong>
                  </span>
                </div>
                <div className="continue-next-step"><Icon name="tips_and_updates" />下一步：{featuredProject.nextAction}</div>
              </div>
              <div className="continue-actions">
                <button className="primary-button" type="button" onClick={() => onContinueProject(featuredProject.nextTarget, featuredProject.id)}><Icon name="play_arrow" />继续制作</button>
                <button className="ghost-button" type="button" onClick={() => onOpenProject(featuredProject.id)}><Icon name="space_dashboard" />项目概览</button>
              </div>
            </div>
          </section>

          <section className="project-library page-panel" aria-label="项目库">
            <div className="project-section-head">
              <div>
                <span className="eyebrow">项目库</span>
                <h2>全部项目</h2>
              </div>
              <span className="project-library-count">共 {projects.length} 个项目</span>
            </div>

            <div className="project-library-table">
              <div className="project-library-head"><span>项目</span><span>类型</span><span>状态</span><span>进度</span><span>下一步</span><span>更新</span><span>操作</span></div>
              {projects.map((project) => (
                <article className="project-library-row" key={project.title}>
                  <span className="project-cell-main"><img src={project.cover} alt="" /><span><strong>{project.title}</strong><small>{project.ratio} · {project.tracks} 条轨道 · {project.scenes} 个场景</small></span></span>
                  <span>{project.type}</span>
                  <span><StatusPill tone={project.statusTone}>{project.status}</StatusPill></span>
                  <span>{project.progressLabel}</span>
                  <span className="project-next-cell">{project.nextAction}</span>
                  <span>{project.updated}</span>
                  <span className="project-row-actions"><button className="ghost-button compact" type="button" onClick={() => onContinueProject(project.nextTarget, project.id)}>继续</button><button className="icon-button small" type="button" title="更多"><Icon name="more_vert" /></button></span>
                </article>
              ))}
            </div>
          </section>
        </main>
      </div>
    </section>
  );
}


function NewProjectModal({ onClose, onCreate }) {
  return (
    <div className="modal-backdrop" role="presentation">
      <section className="modal" role="dialog" aria-modal="true" aria-label="新建项目">
        <div className="modal-head">
          <div>
            <span className="eyebrow">新建项目</span>
            <h2>选择一个起始模板</h2>
          </div>
          <button className="icon-button" type="button" onClick={onClose} title="关闭"><Icon name="close" /></button>
        </div>
        <div className="form-grid">
          <label className="field wide"><span>项目名称</span><input defaultValue="新的绘本视频项目" /></label>
          <label className="field"><span>默认画幅</span><select defaultValue="9:16"><option>9:16</option><option>16:9</option><option>2:3</option></select></label>
          <label className="field"><span>语言</span><select defaultValue="中文"><option>中文</option><option>英文</option></select></label>
        </div>
        <div className="template-grid">
          <button className="template-card selected" type="button"><Icon name="auto_stories" /><strong>绘本视频化</strong><small>默认创建科普视频和故事视频两个轨道。</small></button>
          <button className="template-card" type="button"><Icon name="school" /><strong>课程视频</strong><small>即将支持</small></button>
          <button className="template-card" type="button"><Icon name="inventory_2" /><strong>商品视频</strong><small>即将支持</small></button>
        </div>
        <div className="modal-actions">
          <button className="ghost-button" type="button" onClick={onClose}>取消</button>
          <button className="primary-button" type="button" onClick={onCreate}><Icon name="arrow_forward" />创建并进入导入分析</button>
        </div>
      </section>
    </div>
  );
}


function ProjectOverviewPage({ overviewData, onAssets, onStoryboard, onConsistency, onGeneration, onReview, onExport, onImportAnalysis, onSettings }) {
  const handlerMap = {
    assets: onAssets,
    storyboard: onStoryboard,
    consistency: onConsistency,
    generation: onGeneration,
    review: onReview,
    export: onExport,
  };
  const workflowSteps = overviewData.workflowSteps;
  const overviewTracks = overviewData.overviewTracks.map((track) => ({ ...track, handler: handlerMap[track.handlerKey] || onReview }));
  const blockers = overviewData.blockers.map((item) => ({ ...item, handler: handlerMap[item.handlerKey] || onReview }));
  const activities = overviewData.activities;

  return (
    <section className="page-shell project-command-page">
      <Header eyebrow="项目概览" title={overviewData.title}>
        <span className="chip">{overviewData.type}</span>
        <span className="chip">{overviewData.ratio}</span>
        <span className="chip">故事 + 科普双轨</span>
        <button className="ghost-button" type="button" onClick={onImportAnalysis}><Icon name="history" />导入记录</button>
        <button className="ghost-button" type="button" onClick={onSettings}><Icon name="tune" />项目设置</button>
        <button className="primary-button" type="button" onClick={onReview}><Icon name="arrow_forward" />继续审看</button>
      </Header>

      <div className="project-command-summary">
        {overviewData.summaryTiles.map((tile) => <div className="summary-tile" key={tile.label}><span>{tile.label}</span><strong>{tile.value}</strong><small>{tile.note}</small></div>)}
      </div>

      <div className="project-command-layout">
        <main className="project-command-main">
          <section className="page-panel workflow-map-panel">
            <div className="project-section-head">
              <div>
                <span className="eyebrow">项目流程</span>
                <h2>从导入到成片的闭环状态</h2>
              </div>
              <StatusPill tone="yellow">当前：片段审看</StatusPill>
            </div>
            <div className="workflow-map">
              {workflowSteps.map((step, index) => (
                <div className={`workflow-step ${step.tone}`} key={step.label}>
                  <span className="workflow-node"><Icon name={step.icon} /></span>
                  <strong>{step.label}</strong>
                  <small>{step.state}</small>
                  {index < workflowSteps.length - 1 && <span className="workflow-connector" />}
                </div>
              ))}
            </div>
          </section>

          <section className="track-command-grid" aria-label="双轨道进度">
            {overviewTracks.map((track) => (
              <article className="track-command-panel page-panel" key={track.id}>
                <div className="track-command-head">
                  <img src={track.image} alt="" />
                  <div><span className="eyebrow">视频轨道</span><h2>{track.label}</h2><p>{track.note}</p></div>
                  <StatusPill tone={track.tone}>{track.status}</StatusPill>
                </div>
                <div className="track-metric-grid">
                  {track.metrics.map(([label, value]) => <span key={label}><strong>{value}</strong>{label}</span>)}
                </div>
                <button className="ghost-button compact" type="button" onClick={track.handler}><Icon name="open_in_new" />{track.action}</button>
              </article>
            ))}
          </section>

          <section className="page-panel activity-panel">
            <div className="project-section-head">
              <div><span className="eyebrow">最近活动</span><h2>Harness 验证记录</h2></div>
            </div>
            <div className="activity-list">
              {activities.map(([icon, title, time, detail]) => <div className="activity-row" key={title}><Icon name={icon} /><span><strong>{title}</strong><small>{detail}</small></span><em>{time}</em></div>)}
            </div>
          </section>
        </main>

        <aside className="project-blocker-panel page-panel">
          <div className="project-section-head compact-head">
            <div><span className="eyebrow">阻断项与下一步</span><h2>先处理这些问题</h2></div>
          </div>
          <div className="blocker-list">
            {blockers.map((item) => (
              <button className="blocker-row" type="button" key={item.title} onClick={item.handler}>
                <Icon name={item.icon} />
                <span><strong>{item.title}</strong><small>{item.detail}</small></span>
                <StatusPill tone={item.tone}>{item.target}</StatusPill>
              </button>
            ))}
          </div>
          <button className="primary-button blocker-primary" type="button" onClick={onReview}><Icon name="task_alt" />进入片段审看</button>
        </aside>
      </div>
    </section>
  );
}


function AssetsPage({ tracks, activeTrack, setActiveTrack, onContinue, onAppendImport }) {
  const currentTrack = tracks[activeTrack];
  const assetSummary = currentTrack.assetSummary;
  const readiness = {
    tone: 'green',
    label: '可进入分镜',
    summary: `${currentTrack.label} 已从 Harness 快照导入，图片、旁白音频、脚本文本和 PromptSeed 均已就绪。`,
    primaryLabel: '进入分镜',
    primaryIcon: 'view_timeline',
    primaryAction: onContinue,
    canContinue: true,
  };
  const readinessChecks = [
    ['图片素材', `${assetSummary.imageCount}/${assetSummary.imageCount}`, '必需', 'green'],
    ['旁白音频', `${assetSummary.audioCount}/${assetSummary.audioCount}`, '必需', 'green'],
    ['脚本文本', `${assetSummary.textCount}/${assetSummary.textCount}`, '必需', 'green'],
    ['PromptSeed', `${assetSummary.promptCount}/${assetSummary.promptCount}`, '生成前约束', 'green'],
  ];
  const lanes = [
    ['图片素材', `${assetSummary.imageCount} 个文件`, '首帧图和图生视频主参考图', 'image', '必需'],
    ['旁白音频', `${assetSummary.audioCount} 个文件`, '已绑定场景，可作为旁白和时长参考', 'graphic_eq', '必需'],
    ['脚本文本', `${assetSummary.textCount} 条文本`, 'content.json 中的旁白文本和语义来源', 'article', '必需'],
    ['一致性候选', `${assetSummary.consistencyRefs} 个引用`, '主体、角色、风格和道具候选', 'account_tree', '约束'],
  ];
  const assetRows = currentTrack.scenes.slice(0, 4).flatMap((scene) => [
    [scene.imageFile, '图片', `场景 ${scene.number}`, 'Harness 导入', '已绑定', 'green', 'v1'],
    [scene.audioFile, '音频', `场景 ${scene.number}`, 'Harness 导入', '已绑定', 'green', 'v1'],
  ]);

  return (
    <section className="page-shell assets-library-page">
      <Header eyebrow="项目资产管理" title="项目素材库">
        <span className="chip">Harness 样例数据</span>
        <button className="ghost-button" type="button" onClick={onAppendImport}><Icon name="document_scanner" />查看导入分析</button>
        <button className="primary-button" type="button" onClick={readiness.primaryAction}><Icon name={readiness.primaryIcon} />{readiness.primaryLabel}</button>
      </Header>
      <div className="asset-page-grid">
        <section className="page-panel">
          <div className="track-header">
            <div className="segmented" role="tablist" aria-label="素材轨道切换">
              {Object.entries(tracks).map(([id, track]) => (
                <button key={id} type="button" className={activeTrack === id ? 'selected' : ''} onClick={() => setActiveTrack(id)}>{track.label}</button>
              ))}
            </div>
            <StatusPill tone={readiness.tone}>{readiness.label}</StatusPill>
          </div>

          <section className={`asset-readiness-panel ${readiness.tone}`} aria-label="进入分镜前校验">
            <div>
              <span className="eyebrow">进入分镜前校验</span>
              <h2>{readiness.label}</h2>
              <p>{readiness.summary}</p>
            </div>
            <div className="asset-readiness-checks">
              {readinessChecks.map(([label, value, note, tone]) => (
                <span className={tone} key={label}><strong>{value}</strong><small>{label} · {note}</small></span>
              ))}
            </div>
          </section>

          <div className="asset-lanes">
            {lanes.map(([title, count, note, icon, requirement]) => (
              <button className="asset-lane" type="button" key={title}>
                <Icon name={icon} />
                <span><strong>{title}</strong><small>{note}</small></span>
                <em><b>{requirement}</b>{count}</em>
              </button>
            ))}
          </div>

          <section className="asset-library-table" aria-label="项目素材列表">
            <div className="asset-library-head"><span>素材</span><span>类型</span><span>使用位置</span><span>来源</span><span>版本</span><span>状态</span></div>
            {assetRows.map(([name, type, usage, source, status, tone, version]) => (
              <div className="asset-library-row" key={`${activeTrack}-${name}-${usage}`}>
                <span><strong>{name}</strong><small>{currentTrack.label}</small></span>
                <span>{type}</span>
                <span>{usage}</span>
                <span>{source}</span>
                <span>{version}</span>
                <StatusPill tone={tone}>{status}</StatusPill>
              </div>
            ))}
          </section>

          <div className="upload-zone asset-supplement-zone">
            <Icon name="add_photo_alternate" />
            <strong>补充上传项目素材</strong>
            <span>当前样例素材完整；这里后续用于替换单个图片、补传音频、增加参考图或补充文本。</span>
          </div>
        </section>
        <aside className="side-panel asset-side-panel">
          <div className="asset-side-section">
            <h2>{currentTrack.label} 素材完整度</h2>
            {currentTrack.scenes.slice(0, 4).map((scene) => (
              <div className="asset-check" key={scene.id}>
                <img src={scene.image} alt="" />
                <span><strong>场景 {scene.number}</strong><small>{scene.title}</small></span>
                <Icon name="check_circle" />
              </div>
            ))}
          </div>

          <div className="import-record-panel">
            <div className="section-line-title"><Icon name="history" />导入记录</div>
            <div className="import-record-row"><strong>山楂树绘本素材包</strong><small>Harness 解析 · 17 个场景 · 34 个媒体文件</small><StatusPill tone="green">已确认</StatusPill></div>
            <div className="import-record-row"><strong>PromptSeed</strong><small>自动生成 · 17 条 SceneContext 输入</small><StatusPill tone="blue">可编译</StatusPill></div>
            <button className="ghost-button compact" type="button" onClick={onAppendImport}><Icon name="open_in_new" />查看导入分析</button>
          </div>
        </aside>
      </div>
    </section>
  );
}


function StoryboardPage({ projectId, tracks, sceneTypeById, activeTrack, setActiveTrack, selectedSceneId, setSelectedSceneId, storyKeyframePreview, storyMotionDirector, storyboardWorkspace, onUpdateStoryboardWorkspace, onOpenConsistency, onOpenRules, onOpenGeneration, onOpenReview, onQueueGenerationJob }) {
  const [expandedScriptSections, setExpandedScriptSections] = useState({ source: false, timeline: true, frame: false, audio: false, settings: false, consistency: false });
  const [showRegeneratePanel, setShowRegeneratePanel] = useState(false);
  const workspace = normalizeStoryboardWorkspace(storyboardWorkspace, sceneTypeById);
  const scriptDrafts = workspace.scriptDrafts;
  const savedScriptIds = workspace.savedScriptIds;
  const confirmedScriptIds = workspace.confirmedScriptIds;
  const queuedJobIdsByScene = workspace.queuedJobIdsByScene;
  const regenerateNotes = workspace.regenerateNotes;
  const scriptCandidates = workspace.scriptCandidates;
  const audioDrivingByScene = workspace.audioDrivingByScene;
  const queuedScriptIds = new Set(Object.entries(queuedJobIdsByScene).filter(([, jobId]) => Boolean(jobId)).map(([sceneId]) => sceneId));
  const updateStoryboardWorkspace = (updater) => {
    onUpdateStoryboardWorkspace((currentWorkspace) => updater(normalizeStoryboardWorkspace(currentWorkspace, sceneTypeById)));
  };
  const currentTrack = tracks[activeTrack] || Object.values(tracks)[0];
  const selectedScene = useMemo(() => currentTrack.scenes.find((item) => item.id === selectedSceneId) || currentTrack.scenes[0], [currentTrack, selectedSceneId]);
  const selectedSourceSceneId = selectedScene.sourceSceneId || selectedScene.id;
  const keyframeBrief = storyKeyframePreview?.items?.find((item) => item.sceneId === selectedScene.id || item.sceneId === selectedSourceSceneId);
  const motionDirectorScene = storyMotionDirector?.scenes?.find((item) => item.uiSceneId === selectedScene.id || item.sceneId === selectedSourceSceneId);
  const baseStoryboardScript = useMemo(() => buildStoryboardScript(selectedScene, keyframeBrief, motionDirectorScene), [selectedScene, keyframeBrief, motionDirectorScene]);
  const selectedScript = scriptDrafts[selectedScene.id] || baseStoryboardScript;
  const scriptCandidate = scriptCandidates[selectedScene.id];
  const regenerateNote = regenerateNotes[selectedScene.id] || '';
  const audioDriving = Boolean(audioDrivingByScene[selectedScene.id]);
  const trackPlan = currentTrack.trackPromptPlan || { arc: [], warnings: [], consistencyHints: [] };
  const getScriptState = (scene) => {
    if (queuedScriptIds.has(scene.id)) return { label: '已入队', tone: 'blue' };
    if (confirmedScriptIds.has(scene.id)) return { label: '已确认', tone: 'green' };
    if (savedScriptIds.has(scene.id)) return { label: '已保存', tone: 'green' };
    return { label: '未保存', tone: 'yellow' };
  };
  const getGenerationState = (scene) => {
    if (scene.status === '已通过') return { label: '已通过', tone: 'green' };
    if (scene.status === '待审看') return { label: '待审看', tone: 'yellow' };
    if (scene.status === '生成中') return { label: '生成中', tone: 'blue' };
    return { label: '待生成', tone: 'gray' };
  };
  const selectedScriptState = getScriptState(selectedScene);
  const selectedGenerationState = getGenerationState(selectedScene);
  const selectedDuration = selectedScript.settings.duration || selectedScene.duration || selectedScene.durationSeconds || 8;
  const motionIntentLabel = motionIntentLabels[selectedScene.motionIntent] || selectedScene.motionIntent || '分镜动作';
  const narrationAudio = selectedScript.audio?.narration || selectedScene.audioFile || '';
  const missingAudio = !String(narrationAudio).trim();
  const sceneBusy = selectedScene.status === '生成中';
  const needsReview = selectedScene.status === '待审看';
  const alreadyApproved = selectedScene.status === '已通过';
  const scriptSaved = savedScriptIds.has(selectedScene.id);
  const scriptConfirmed = confirmedScriptIds.has(selectedScene.id);
  const alreadyQueued = queuedScriptIds.has(selectedScene.id);
  const queuedJobId = queuedJobIdsByScene[selectedScene.id];
  const canQueue = scriptConfirmed && !alreadyQueued && !missingAudio && !sceneBusy && !needsReview && !alreadyApproved;
  const queueHint = alreadyQueued
    ? '当前分镜已加入生成队列，可以继续处理其他场景。'
    : missingAudio
      ? '当前场景缺少旁白音频，请先回到项目素材库补齐。'
      : sceneBusy
        ? '当前场景已有生成任务运行中，请在生成队列查看进度。'
        : needsReview
          ? '当前场景已有待审看片段，请进入片段审看选择采用版本。'
          : alreadyApproved
            ? '当前场景已有通过版本；如修改分镜，需要重新生成视频。'
            : !scriptSaved
              ? '请先保存分镜脚本。'
              : !scriptConfirmed
                ? '请先确认分镜脚本，再加入生成队列。'
                : '当前场景可加入生成队列。';
  const queueHintTone = canQueue || alreadyQueued ? 'green' : 'yellow';
  const sourceItems = [
    ['首帧图', selectedScene.imageFile || `image_${selectedScene.number}.jpg`, 'image', 'green'],
    ['旁白音频', missingAudio ? '缺失' : narrationAudio, 'graphic_eq', missingAudio ? 'yellow' : 'green'],
  ];
  const gateItems = [
    ['分镜状态', selectedScriptState.label, selectedScriptState.tone],
    ['素材状态', missingAudio ? '缺音频' : '已就绪', missingAudio ? 'yellow' : 'green'],
    ['片段状态', selectedGenerationState.label, selectedGenerationState.tone],
  ];
  const consistencyCards = [
    ['视觉锚点', selectedScene.visualAnchors?.join(' / ') || currentTrack.consistencySummary],
    ['风格', '儿童绘本插画风格'],
    ['风险', selectedScene.riskNotes?.join(' / ') || '保持输入图事实'],
  ];
  const clearSceneConfirmation = (current, sceneId) => {
    const nextQueuedJobIds = { ...current.queuedJobIdsByScene };
    delete nextQueuedJobIds[sceneId];
    return {
      ...current,
      savedScriptIds: removeFromSet(current.savedScriptIds, sceneId),
      confirmedScriptIds: removeFromSet(current.confirmedScriptIds, sceneId),
      queuedJobIdsByScene: nextQueuedJobIds,
    };
  };
  const updateSelectedScript = (updater) => {
    const sceneId = selectedScene.id;
    updateStoryboardWorkspace((current) => {
      const currentScript = current.scriptDrafts[sceneId] || selectedScript;
      const dirtyWorkspace = clearSceneConfirmation(current, sceneId);
      return {
        ...dirtyWorkspace,
        scriptDrafts: { ...current.scriptDrafts, [sceneId]: updater(currentScript) },
      };
    });
  };
  const updateGoalText = (value) => updateSelectedScript((script) => ({ ...script, goal: { ...script.goal, text: value, storyGoal: value } }));
  const updateTimelineText = (index, value) => updateSelectedScript((script) => ({
    ...script,
    timeline: script.timeline.map((step, stepIndex) => stepIndex === index ? { ...step, text: value, action: value } : step),
  }));
  const updateFrameField = (field, value) => updateSelectedScript((script) => ({ ...script, frame: { ...script.frame, [field]: value } }));
  const updateAudioField = (field, value) => updateSelectedScript((script) => ({ ...script, audio: { ...script.audio, [field]: value } }));
  const updateSettingField = (field, value) => updateSelectedScript((script) => ({ ...script, settings: { ...script.settings, [field]: value } }));
  const saveScript = () => updateStoryboardWorkspace((current) => ({
    ...current,
    savedScriptIds: addToSet(current.savedScriptIds, selectedScene.id),
  }));
  const confirmScript = () => updateStoryboardWorkspace((current) => ({
    ...current,
    savedScriptIds: addToSet(current.savedScriptIds, selectedScene.id),
    confirmedScriptIds: addToSet(current.confirmedScriptIds, selectedScene.id),
  }));
  const queueScript = () => {
    const job = createFrontendGenerationJob({
      projectId,
      trackId: activeTrack,
      trackLabel: currentTrack.label,
      scene: selectedScene,
      script: selectedScript,
      keyframeBrief,
      audioDriving,
    });
    onQueueGenerationJob(job);
    updateStoryboardWorkspace((current) => ({
      ...current,
      savedScriptIds: addToSet(current.savedScriptIds, selectedScene.id),
      confirmedScriptIds: addToSet(current.confirmedScriptIds, selectedScene.id),
      queuedJobIdsByScene: { ...current.queuedJobIdsByScene, [selectedScene.id]: job.id },
    }));
  };
  const generateScriptCandidate = () => {
    updateStoryboardWorkspace((current) => ({
      ...current,
      scriptCandidates: { ...current.scriptCandidates, [selectedScene.id]: createStoryboardCandidate(selectedScript, regenerateNote) },
    }));
  };
  const adoptScriptCandidate = () => {
    if (!scriptCandidate) return;
    updateStoryboardWorkspace((current) => {
      const nextCandidates = { ...current.scriptCandidates };
      delete nextCandidates[selectedScene.id];
      const dirtyWorkspace = clearSceneConfirmation(current, selectedScene.id);
      return {
        ...dirtyWorkspace,
        scriptDrafts: { ...current.scriptDrafts, [selectedScene.id]: scriptCandidate },
        scriptCandidates: nextCandidates,
      };
    });
  };
  const discardScriptCandidate = () => updateStoryboardWorkspace((current) => {
    const nextCandidates = { ...current.scriptCandidates };
    delete nextCandidates[selectedScene.id];
    return { ...current, scriptCandidates: nextCandidates };
  });
  const updateRegenerateNote = (value) => updateStoryboardWorkspace((current) => ({
    ...current,
    regenerateNotes: { ...current.regenerateNotes, [selectedScene.id]: value },
  }));
  const toggleAudioDriving = () => updateStoryboardWorkspace((current) => ({
    ...current,
    audioDrivingByScene: { ...current.audioDrivingByScene, [selectedScene.id]: !Boolean(current.audioDrivingByScene[selectedScene.id]) },
  }));
  const toggleScriptSection = (section) => setExpandedScriptSections((current) => ({ ...current, [section]: !current[section] }));
  const selectTrack = (id) => {
    setActiveTrack(id);
    setSelectedSceneId(tracks[id].scenes[0].id);
    setShowRegeneratePanel(false);
  };

  return (
    <section className="storyboard-page page-shell">
      <section className="storyboard-status-strip" aria-label="分镜阶段状态">
        <div>
          <span className="eyebrow">分镜工作台</span>
          <h2>编辑并确认分镜脚本</h2>
          <p>这里负责审看模型生成的分镜、补充时间轴描述、确认画面衔接和声音节奏；确认后再加入视频生成队列。</p>
        </div>
        <div className="storyboard-stage-metrics">
          {currentTrack.stats.map(([label, value]) => <span key={label}><strong>{value}</strong><small>{label === 'Prompt' || label === '提示词' ? '分镜' : label}</small></span>)}
        </div>
      </section>

      <div className="storyboard-layout">
        <section className="page-panel scene-planning-panel" aria-label="Scene 编排">
          <div className="track-header storyboard-track-head">
            <div className="segmented" role="tablist" aria-label="视频轨道切换">
              {Object.entries(tracks).map(([id, track]) => (
                <button key={id} type="button" className={activeTrack === id ? 'selected' : ''} onClick={() => selectTrack(id)}>{track.label}</button>
              ))}
            </div>
            <button className="text-button" type="button"><Icon name="add" />新增 Scene</button>
          </div>

          <div className="track-compact-bar" aria-label="轨道结构">
            <div>
              <span className="eyebrow">当前轨道</span>
              <strong>{currentTrack.label}</strong>
            </div>
            <div className="track-plan-arc">{(trackPlan.arc || []).map((item) => <span key={item}>{item}</span>)}</div>
            <StatusPill tone="green">分镜 {currentTrack.scenes.filter((scene) => confirmedScriptIds.has(scene.id)).length}/{currentTrack.scenes.length}</StatusPill>
          </div>

          <div className="scene-workflow-table" role="list" aria-label="Scene 状态表">
            <div className="scene-workflow-head"><span>Scene</span><span>类型</span><span>分镜状态</span><span>片段状态</span><span>时长</span></div>
            {currentTrack.scenes.map((scene) => {
              const scriptState = getScriptState(scene);
              const generationState = getGenerationState(scene);
              return (
                <button type="button" role="listitem" className={`scene-workflow-row ${scene.id === selectedScene.id ? 'active' : ''}`} key={scene.id} onClick={() => { setSelectedSceneId(scene.id); setShowRegeneratePanel(false); }}>
                  <span className="scene-meta"><img src={scene.image} alt="" /><span><strong>场景 {scene.number} · {scene.title}</strong><small>{scene.summary}</small></span></span>
                  <span>{scene.sceneTypeLabel || sceneTypeById[scene.id] || '普通镜头'}</span>
                  <StatusPill tone={scriptState.tone}>{scriptState.label}</StatusPill>
                  <StatusPill tone={generationState.tone}>{generationState.label}</StatusPill>
                  <span className="duration">{scene.duration || scene.durationSeconds || 8}秒</span>
                </button>
              );
            })}
          </div>
        </section>

        <aside className="page-panel prompt-editor-panel storyboard-script-editor" aria-label="分镜脚本编辑器">
          <div className="prompt-editor-head">
            <img src={selectedScene.image} alt="当前场景首帧图" />
            <div>
              <span className="eyebrow">当前 Scene</span>
              <h2>场景 {selectedScene.number} · {selectedScene.title}</h2>
              <p>{selectedScene.summary}</p>
              <div className="detail-chip-row"><span className="chip">{selectedScript.settings.sceneType}</span><span className="chip">{motionIntentLabel}</span><StatusPill tone={selectedScriptState.tone}>{selectedScriptState.label}</StatusPill><StatusPill tone={selectedGenerationState.tone}>{selectedGenerationState.label}</StatusPill></div>
            </div>
          </div>

          <div className="prompt-source-grid" aria-label="分镜来源素材">
            {sourceItems.map(([label, value, icon, tone]) => <span className={tone} key={label}><Icon name={icon} /><strong>{label}</strong><small>{value}</small></span>)}
          </div>

          <section className={`prompt-editor-section collapsible ${expandedScriptSections.source ? 'open' : 'collapsed'}`}>
            <button className="collapsible-section-head" type="button" aria-expanded={expandedScriptSections.source} onClick={() => toggleScriptSection('source')}>
              <span className="collapsible-title"><Icon name="article" /><span><strong>来源核对</strong><small>{expandedScriptSections.source ? '正在查看原始正文和画面描述' : `${selectedScene.sourceTextSummary} · ${selectedScene.visualBrief}`}</small></span></span>
              <Icon name={expandedScriptSections.source ? 'expand_less' : 'expand_more'} />
            </button>
            {expandedScriptSections.source && (
              <div className="collapsible-panel source-audit-panel" key={`${selectedScene.id}-source`}>
                <label><span>原始正文</span><textarea readOnly value={selectedScene.text} /></label>
                <label><span>画面描述 imagePrompt</span><textarea readOnly value={selectedScene.imagePrompt} /></label>
                <label><span>模型画面摘要</span><textarea readOnly value={selectedScene.visualBrief} /></label>
              </div>
            )}
          </section>

          <section className="storyboard-script-section script-goal-card" aria-label="分镜目标">
            <div className="section-line-title"><Icon name="psychology" />分镜目标</div>
            <label><span>剧情、动作结果和情绪变化</span><textarea className="script-large-textarea" value={formatStoryboardGoal(selectedScript.goal)} onChange={(event) => updateGoalText(event.target.value)} /></label>
          </section>

          <section className={`prompt-editor-section collapsible timeline-script-card ${expandedScriptSections.timeline ? 'open' : 'collapsed'}`} aria-label="时间轴脚本">
            <button className="collapsible-section-head" type="button" aria-expanded={expandedScriptSections.timeline} onClick={() => toggleScriptSection('timeline')}>
              <span className="collapsible-title"><Icon name="auto_awesome_motion" /><span><strong>时间轴脚本</strong><small>{expandedScriptSections.timeline ? '正在编辑 0-8 秒动作脚本' : `${selectedScript.timeline.length} 个时间段`}</small></span></span>
              <Icon name={expandedScriptSections.timeline ? 'expand_less' : 'expand_more'} />
            </button>
            {expandedScriptSections.timeline && (
              <div className="collapsible-panel timeline-script-list">
                {selectedScript.timeline.map((step, index) => (
                  <article className="timeline-script-row compact" key={step.id || `${selectedScene.id}-timeline-${index}`}>
                    <strong>{step.time}</strong>
                    <textarea aria-label={`${step.time} 本时间段脚本`} value={formatTimelineStepText(step)} onChange={(event) => updateTimelineText(index, event.target.value)} />
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className={`prompt-editor-section collapsible frame-bridge-card ${expandedScriptSections.frame ? 'open' : 'collapsed'}`} aria-label="画面衔接">
            <button className="collapsible-section-head" type="button" aria-expanded={expandedScriptSections.frame} onClick={() => toggleScriptSection('frame')}>
              <span className="collapsible-title"><Icon name="animation" /><span><strong>画面衔接</strong><small>{expandedScriptSections.frame ? '正在编辑首尾帧和连续性' : '尾帧、下一场景、连续性约束'}</small></span></span>
              <Icon name={expandedScriptSections.frame ? 'expand_less' : 'expand_more'} />
            </button>
            {expandedScriptSections.frame && (
              <div className="collapsible-panel storyboard-script-section nested-script-section">
                {keyframeBrief && (
                  <div className="keyframe-frame-row compact">
                    <article><img src={keyframeBrief.currentFirstFrame.image} alt="当前首帧" /><span>首帧</span></article>
                    {keyframeBrief.endFrameCandidate?.imageSrc ? <article><img src={keyframeBrief.endFrameCandidate.imageSrc} alt="尾帧候选" /><span>尾帧候选</span></article> : <article className="pending"><Icon name="add_photo_alternate" /><span>尾帧待生成</span></article>}
                    <article><img src={keyframeBrief.nextFirstFrame.image} alt="下一场景参考" /><span>下一场景参考</span></article>
                  </div>
                )}
                <label><span>尾帧目标</span><textarea value={selectedScript.frame.endFrameGoal} onChange={(event) => updateFrameField('endFrameGoal', event.target.value)} /></label>
                <label><span>下一场景衔接</span><textarea value={selectedScript.frame.nextBridge} onChange={(event) => updateFrameField('nextBridge', event.target.value)} /></label>
                <label><span>连续性约束</span><textarea value={selectedScript.frame.continuity} onChange={(event) => updateFrameField('continuity', event.target.value)} /></label>
              </div>
            )}
          </section>

          <section className={`prompt-editor-section collapsible audio-script-card ${expandedScriptSections.audio ? 'open' : 'collapsed'}`} aria-label="声音与节奏">
            <button className="collapsible-section-head" type="button" aria-expanded={expandedScriptSections.audio} onClick={() => toggleScriptSection('audio')}>
              <span className="collapsible-title"><Icon name="graphic_eq" /><span><strong>声音与节奏</strong><small>{expandedScriptSections.audio ? '正在编辑旁白、音效和混音' : selectedScript.audio.soundDesign}</small></span></span>
              <Icon name={expandedScriptSections.audio ? 'expand_less' : 'expand_more'} />
            </button>
            {expandedScriptSections.audio && (
              <div className="collapsible-panel storyboard-script-section nested-script-section">
                <label><span>旁白音频</span><input value={selectedScript.audio.narration} onChange={(event) => updateAudioField('narration', event.target.value)} /></label>
                <label><span>音效设计</span><textarea value={selectedScript.audio.soundDesign} onChange={(event) => updateAudioField('soundDesign', event.target.value)} /></label>
                <label><span>混音备注</span><textarea value={selectedScript.audio.mixNote} onChange={(event) => updateAudioField('mixNote', event.target.value)} /></label>
                <button className={`toggle-row ${audioDriving ? 'on' : ''}`} type="button" onClick={toggleAudioDriving}><span><strong>音频驱动</strong><small>{audioDriving ? '当前片段已启用' : '默认关闭，优先保证画面稳定'}</small></span><span className="switch"><span /></span></button>
              </div>
            )}
          </section>

          <section className={`prompt-editor-section collapsible ${expandedScriptSections.settings ? 'open' : 'collapsed'}`}>
            <button className="collapsible-section-head" type="button" aria-expanded={expandedScriptSections.settings} onClick={() => toggleScriptSection('settings')}>
              <span className="collapsible-title"><Icon name="tune" /><span><strong>生成设置</strong><small>{expandedScriptSections.settings ? '正在编辑时长、模型和负面约束' : `${selectedScript.settings.sceneType} · ${selectedDuration} 秒 · Wan 2.7 I2V`}</small></span></span>
              <Icon name={expandedScriptSections.settings ? 'expand_less' : 'expand_more'} />
            </button>
            {expandedScriptSections.settings && (
              <div className="collapsible-panel generation-settings-panel" key={`${selectedScene.id}-controls`}>
                <div className="prompt-controls-grid">
                  <label className="field"><span>分镜类型</span><select value={selectedScript.settings.sceneType} onChange={(event) => updateSettingField("sceneType", event.target.value)}><option>主体介绍</option><option>结构观察</option><option>细节特写</option><option>过程演示</option><option>角色行动</option><option>发现时刻</option><option>普通镜头</option><option>开场建立</option></select></label>
                  <label className="field"><span>默认时长</span><select value={selectedScript.settings.duration} onChange={(event) => updateSettingField("duration", event.target.value)}><option value="6">6 秒</option><option value="7">7 秒</option><option value="8">8 秒</option><option value="10">10 秒</option></select></label>
                  <label className="field"><span>模型运动参数</span><select value={selectedScript.settings.motionStrength} onChange={(event) => updateSettingField("motionStrength", event.target.value)}><option value="low">low</option><option value="medium">medium</option><option value="high">high</option></select></label>
                  <label className="field"><span>视频模型</span><select value={selectedScript.settings.model} onChange={(event) => updateSettingField("model", event.target.value)}><option value="wan27">Wan 2.7 I2V</option><option value="seedance45">豆包 Seedance 4.5</option><option value="mock">模拟视频服务</option></select></label>
                </div>
                <label className="negative-constraint-field"><span>负面约束</span><textarea value={selectedScript.settings.negative} onChange={(event) => updateSettingField("negative", event.target.value)} /></label>
              </div>
            )}
          </section>

          <section className={`prompt-editor-section collapsible storyboard-consistency-panel compact ${expandedScriptSections.consistency ? 'open' : 'collapsed'}`} aria-label="一致性与审看">
            <button className="collapsible-section-head" type="button" aria-expanded={expandedScriptSections.consistency} onClick={() => toggleScriptSection('consistency')}>
              <span className="collapsible-title"><Icon name="hub" /><span><strong>一致性与审看</strong><small>{expandedScriptSections.consistency ? '正在查看视觉锚点、风格和风险' : selectedScript.acceptanceChecklist.slice(0, 2).join(' / ')}</small></span></span>
              <Icon name={expandedScriptSections.consistency ? 'expand_less' : 'expand_more'} />
            </button>
            {expandedScriptSections.consistency && (
              <div className="collapsible-panel consistency-review-panel">
                <div className="scene-consistency-grid vertical">{consistencyCards.map(([label, value]) => <span key={label}><strong>{label}</strong><small>{value}</small></span>)}</div>
                <div className="review-focus-inline">{selectedScript.acceptanceChecklist.slice(0, 3).map((item) => <span key={item}><Icon name="task_alt" />{item}</span>)}</div>
                <button className="ghost-button compact" type="button" onClick={onOpenConsistency}><Icon name="open_in_new" />管理一致性资产</button>
              </div>
            )}
          </section>

          <div className="prompt-gate-list" aria-label="生成前检查">
            {gateItems.map(([label, value, tone]) => <span className={tone} key={label}><strong>{label}</strong><small>{value}</small></span>)}
          </div>
          <div className={`queue-hint ${queueHintTone}`}><Icon name={queueHintTone === 'green' ? 'check_circle' : 'error'} />{queueHint}</div>

          <section className="storyboard-submit-panel" aria-label="分镜提交操作">
            <div className="storyboard-revision-actions">
              <button className="ghost-button compact" type="button" onClick={() => setShowRegeneratePanel((value) => !value)}><Icon name="edit_note" />{showRegeneratePanel ? '收起修改意见' : '添加修改意见'}</button>
              <button className="ghost-button compact" type="button" onClick={generateScriptCandidate}><Icon name="refresh" />重新生成分镜</button>
            </div>
            {showRegeneratePanel && (
              <div className="regenerate-script-panel">
                <label><span>修改意见</span><textarea value={regenerateNote} onChange={(event) => updateRegenerateNote(event.target.value)} placeholder="例如：让小狐狸必须摘下一颗山楂，尾帧要看到山楂在手里。" /></label>
              </div>
            )}
            {scriptCandidate && (
              <div className="script-candidate-panel">
                <strong>候选稿已生成</strong>
                <small>{scriptCandidate.goal.requiredOutcome}</small>
                <div className="script-candidate-actions">
                  <button className="ghost-button compact" type="button" onClick={discardScriptCandidate}>放弃候选</button>
                  <button className="primary-button compact" type="button" onClick={adoptScriptCandidate}>采用候选稿</button>
                </div>
              </div>
            )}
            {alreadyQueued && (
              <div className="queue-success-row">
                <span><Icon name="check_circle" />已加入生成队列</span>
                <button className="ghost-button compact" type="button" onClick={() => onOpenGeneration(queuedJobId)}><Icon name="open_in_new" />查看队列</button>
              </div>
            )}
            <div className="prompt-actions storyboard-script-actions">
              <div className="storyboard-save-actions">
                <button className="ghost-button" type="button" onClick={saveScript}><Icon name="save" />保存修改</button>
                <button className="ghost-button" type="button" onClick={confirmScript}><Icon name="task_alt" />确认分镜</button>
              </div>
              <button className="primary-button" type="button" disabled={!canQueue} onClick={queueScript}><Icon name="playlist_add" />加入生成队列</button>
            </div>
          </section>
        </aside>

      </div>
    </section>
  );
}



function ImportAnalysisPage({ onOpenAssets, onOpenConsistency }) {
  const [activeImportStep, setActiveImportStep] = useState('extract');
  const [activeImportTrack, setActiveImportTrack] = useState('science');
  const [selectedCandidateId, setSelectedCandidateId] = useState('candidate_hawthorn_subject');
  const [candidateDecisions, setCandidateDecisions] = useState({
    candidate_hawthorn_subject: 'confirmed',
    candidate_bear: 'confirmed',
    candidate_fox: 'confirmed',
    candidate_honey_prop: 'confirmed',
  });
  const currentDraft = importTrackDrafts[activeImportTrack];
  const selectedCandidate = importCandidates.find((item) => item.id === selectedCandidateId) || importCandidates[0];
  const decisionMeta = {
    confirmed: { label: '已确认', tone: 'green' },
    merged: { label: '已合并', tone: 'blue' },
    ignored: { label: '已忽略', tone: 'gray' },
  };
  const getCandidateState = (candidate) => decisionMeta[candidateDecisions[candidate.id]] || { label: candidate.status, tone: candidate.tone };
  const unresolvedRequired = importCandidates.filter((candidate) => ['需检查', '需合并'].includes(candidate.status) && !candidateDecisions[candidate.id]).length;
  const pendingRecommended = importCandidates.filter((candidate) => candidate.status === '建议确认' && !candidateDecisions[candidate.id]).length;
  const confirmedCandidateCount = importCandidates.filter((candidate) => candidateDecisions[candidate.id] && candidateDecisions[candidate.id] !== 'ignored').length;
  const canConfirmImport = unresolvedRequired === 0;
  const markCandidate = (decision) => setCandidateDecisions((current) => ({ ...current, [selectedCandidate.id]: decision }));
  const selectedCandidateState = getCandidateState(selectedCandidate);
  const writePreview = [
    ['Project', '山楂树绘本视频', '项目草稿转正式项目'],
    ['Track', '科普 8 / 故事 9', '创建两个独立视频轨道'],
    ['Scene', '17 个场景', '写入分镜草稿和页面顺序'],
    ['Asset', '34 个媒体文件', '图片、音频、文本进入项目素材库'],
    ['PromptSeed', '17 条种子', '作为可编辑草稿，不直接生成'],
    ['ConsistencyCandidate', `${confirmedCandidateCount}/${importCandidates.length} 已处理`, '确认后进入项目一致性资产'],
  ];

  return (
    <section className="page-shell import-page">
      <Header eyebrow="项目创建流程 / 导入分析" title="绘本素材包解析确认">
        <span className="chip">山楂树 · Hawthorn</span>
        <StatusPill tone={canConfirmImport ? 'green' : 'yellow'}>{canConfirmImport ? '可写入项目' : `需处理 ${unresolvedRequired} 项`}</StatusPill>
        <button className="ghost-button" type="button"><Icon name="refresh" />重新解析</button>
        <button className="primary-button" type="button" disabled={!canConfirmImport} onClick={canConfirmImport ? onOpenAssets : undefined}><Icon name={canConfirmImport ? 'check_circle' : 'fact_check'} />{canConfirmImport ? '确认并进入素材核验' : '先处理候选资产'}</button>
      </Header>
      <div className="import-overview-grid">
        <div className="metric-card blue"><span>项目主题</span><strong>山楂树</strong><small>生物世界 / 植物 / 树木与灌木</small></div>
        <div className="metric-card green"><span>素材对齐</span><strong>17/17</strong><small>图片、文本、音频编号一致</small></div>
        <div className={canConfirmImport ? 'metric-card green' : 'metric-card yellow'}><span>一致性候选</span><strong>{confirmedCandidateCount}/{importCandidates.length}</strong><small>{unresolvedRequired} 个必须处理，{pendingRecommended} 个建议确认</small></div>
        <div className="metric-card blue"><span>输出轨道</span><strong>2</strong><small>科普视频 + 故事视频</small></div>
      </div>

      <section className={`import-readiness-panel ${canConfirmImport ? 'ready' : 'blocked'}`} aria-label="导入写入检查">
        <div>
          <span className="eyebrow">写入项目前检查</span>
          <h2>{canConfirmImport ? '可以写入项目并进入素材核验' : '还有一致性候选需要处理'}</h2>
          <p>{canConfirmImport ? '素材对齐已通过，必需候选已确认或合并。确认后会先进入项目素材库，不直接跳到分镜。' : '需检查或需合并的候选不会进入强约束 Prompt。请先确认、合并或忽略这些候选。'}</p>
        </div>
        <div className="import-gate-grid">
          <span className="green"><Icon name="check_circle" /><strong>素材对齐</strong><small>17 页全部通过</small></span>
          <span className={unresolvedRequired === 0 ? 'green' : 'yellow'}><Icon name={unresolvedRequired === 0 ? 'check_circle' : 'error'} /><strong>必需候选</strong><small>{unresolvedRequired === 0 ? '已处理' : `${unresolvedRequired} 项待处理`}</small></span>
          <span className="blue"><Icon name="inventory_2" /><strong>写入落点</strong><small>项目素材库</small></span>
        </div>
      </section>

      <div className="import-layout">
        <aside className="page-panel import-sidebar">
          <div className="rules-section-head">
            <span className="eyebrow">导入流程</span>
            <h2>分析进度</h2>
          </div>
          <div className="import-step-list">
            {importSteps.map((step) => (
              <button key={step.id} type="button" className={`import-step ${activeImportStep === step.id ? 'selected' : ''}`} onClick={() => setActiveImportStep(step.id)}>
                <Icon name={step.icon} />
                <span><strong>{step.title}</strong><small>{step.detail}</small></span>
                <StatusPill tone={step.tone}>{step.status}</StatusPill>
              </button>
            ))}
          </div>

          <div className="import-package-panel">
            <span className="eyebrow">素材包</span>
            <strong>docs/绘本样例/植物/树木与灌木/山楂树</strong>
            <div className="package-meta-grid">
              <span>manifest.json</span>
              <span>science_content</span>
              <span>story_content</span>
              <span>目标年龄 3-6岁</span>
            </div>
          </div>

          <div className="import-write-preview">
            <div className="section-line-title"><Icon name="output" />写入项目预览</div>
            {writePreview.map(([type, value, note]) => <span key={type}><strong>{type}</strong><em>{value}</em><small>{note}</small></span>)}
          </div>

          <div className="source-priority-list">
            <div className="section-line-title"><Icon name="format_list_numbered" />来源优先级</div>
            {['manifest.json', 'content.json', 'imagePrompt', '页面文本', '图片视觉校验', '音频转写兜底'].map((item, index) => <span key={item}><em>{index + 1}</em>{item}</span>)}
          </div>
        </aside>

        <section className="page-panel import-main-panel">
          <div className="track-header import-track-head">
            <div>
              <span className="eyebrow">场景草稿</span>
              <h2>{currentDraft.label}</h2>
              <p>{currentDraft.summary}</p>
            </div>
            <StatusPill tone={currentDraft.tone}>{currentDraft.status}</StatusPill>
          </div>

          <div className="segmented import-track-tabs" role="tablist" aria-label="导入轨道切换">
            {Object.entries(importTrackDrafts).map(([id, track]) => (
              <button key={id} type="button" className={activeImportTrack === id ? 'selected' : ''} onClick={() => setActiveImportTrack(id)}>{track.label}</button>
            ))}
          </div>

          <div className="alignment-strip">
            <div><span>页面</span><strong>{currentDraft.pageCount}</strong></div>
            <div><span>图片</span><strong>{currentDraft.completeness}</strong></div>
            <div><span>音频</span><strong>{currentDraft.completeness}</strong></div>
            <div><span>Prompt 种子</span><strong>已生成</strong></div>
          </div>

          <div className="import-scene-list" role="list" aria-label="导入生成的场景草稿">
            {currentDraft.scenes.map((scene) => (
              <article className="import-scene-row" key={scene.id} role="listitem">
                <img src={scene.image} alt="" />
                <div className="import-scene-copy">
                  <div className="scene-row-title"><strong>场景 {scene.number} · {scene.title}</strong><StatusPill tone={scene.tone}>{scene.status}</StatusPill></div>
                  <p>{scene.text}</p>
                  <div className="scene-file-row"><span><Icon name="image" />{scene.imageFile}</span><span><Icon name="graphic_eq" />{scene.audioFile}</span><span><Icon name="rule" />{scene.type}</span></div>
                </div>
                <div className="prompt-seed"><span>Prompt 草稿</span><small>{scene.promptSeed}</small></div>
              </article>
            ))}
          </div>

          <div className="next-step-card import-next-card">
            <Icon name="fact_check" />
            <span><strong>导入前需要确认一致性资产候选。</strong><small>确认后将创建项目资产副本，并先进入项目素材库做素材核验，再进入分镜页继续编辑。</small></span>
            <button className="ghost-button compact" type="button" onClick={onOpenAssets}>查看即将写入素材库</button>
          </div>
        </section>

        <aside className="page-panel import-candidate-panel">
          <div className="track-header candidate-head">
            <div>
              <span className="eyebrow">一致性候选</span>
              <h2>待确认资产</h2>
            </div>
            <button className="ghost-button compact" type="button" onClick={onOpenConsistency}><Icon name="hub" />资产库</button>
          </div>

          <div className="candidate-list">
            {importCandidates.map((candidate) => {
              const candidateState = getCandidateState(candidate);
              return (
                <button key={candidate.id} type="button" className={`candidate-row ${selectedCandidate.id === candidate.id ? 'selected' : ''}`} onClick={() => setSelectedCandidateId(candidate.id)}>
                  <img src={candidate.image} alt="" />
                  <span><strong>{candidate.name}</strong><small>{candidate.type} · {candidate.usage}</small></span>
                  <div><StatusPill tone={candidateState.tone}>{candidateState.label}</StatusPill><em>{candidate.confidence}</em></div>
                </button>
              );
            })}
          </div>

          <section className="candidate-detail">
            <div className="consistency-detail-head import-candidate-detail-head">
              <img src={selectedCandidate.image} alt="" />
              <div>
                <span className="eyebrow">候选详情</span>
                <h2>{selectedCandidate.name}</h2>
                <p>{selectedCandidate.source}</p>
                <div className="detail-chip-row"><span className="chip">置信度 {selectedCandidate.confidence}</span><StatusPill tone={selectedCandidateState.tone}>{selectedCandidateState.label}</StatusPill></div>
              </div>
            </div>

            <div className="asset-rule-columns">
              <section className="asset-detail-section"><div className="section-line-title"><Icon name="lock" />固定特征</div><div className="asset-token-list green-list">{selectedCandidate.fixed.map((item) => <span key={item}>{item}</span>)}</div></section>
              <section className="asset-detail-section"><div className="section-line-title"><Icon name="tune" />可变化项</div><div className="asset-token-list blue-list">{selectedCandidate.variable.map((item) => <span key={item}>{item}</span>)}</div></section>
            </div>

            <section className="final-prompt-preview consistency-preview">
              <div className="section-line-title"><Icon name="preview" />一致性提示词草稿</div>
              <pre>{selectedCandidate.promptPreview}</pre>
            </section>

            <div className="candidate-decision-note">
              <Icon name="rule" />
              <span><strong>确认后进入项目一致性资产。</strong><small>忽略的候选不会进入强约束 Prompt；合并会保留来源但归入主资产。</small></span>
            </div>

            <div className="candidate-actions">
              <button className="ghost-button" type="button" onClick={() => markCandidate('merged')}><Icon name="merge_type" />合并</button>
              <button className="ghost-button" type="button" onClick={() => markCandidate('ignored')}><Icon name="visibility_off" />忽略</button>
              <button className="primary-button" type="button" onClick={() => markCandidate('confirmed')}><Icon name="check" />确认资产</button>
            </div>
          </section>
        </aside>
      </div>
    </section>
  );
}

function GenerationPage({ generationJobs, focusedJobId, onReview, onEditPrompt, onUpdateGenerationJob }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedJobId, setSelectedJobId] = useState(focusedJobId || generationJobs[0]?.id);
  const [retriedJobIds, setRetriedJobIds] = useState([]);
  const [showTechnicalInput, setShowTechnicalInput] = useState(false);

  const jobViews = useMemo(() => generationJobs.map((job) => {
    if (!retriedJobIds.includes(job.id) || job.status !== '失败') {
      return job;
    }

    return {
      ...job,
      status: '排队中',
      statusTone: 'gray',
      statusGroup: 'queued',
      progress: 0,
      progressLabel: '已重新入队',
      next: '等待重新生成',
      eta: '约 6 分钟后',
      errorReason: '已创建重试任务，原失败快照保留。',
      action: '查看重试任务',
      retrySnapshot: true,
    };
  }), [generationJobs, retriedJobIds]);

  const counts = useMemo(() => jobViews.reduce((result, job) => {
    result[job.statusGroup] = (result[job.statusGroup] || 0) + 1;
    return result;
  }, { all: jobViews.length }), [jobViews]);

  const filteredJobs = activeFilter === 'all' ? jobViews : jobViews.filter((job) => job.statusGroup === activeFilter);
  const selectedJob = filteredJobs.find((job) => job.id === selectedJobId) || filteredJobs[0] || jobViews[0];

  const selectFilter = (filterId) => {
    const nextJobs = filterId === 'all' ? jobViews : jobViews.filter((job) => job.statusGroup === filterId);
    setActiveFilter(filterId);
    if (nextJobs[0]) {
      setSelectedJobId(nextJobs[0].id);
    }
  };

  const updateFrontendJob = (job, patch) => {
    if (!job.frontendJob) return;
    onUpdateGenerationJob(job.id, patch);
    setSelectedJobId(job.id);
  };

  const advanceFrontendJob = (job) => {
    if (job.statusGroup === 'queued') {
      updateFrontendJob(job, {
        status: '生成中',
        statusTone: 'blue',
        statusGroup: 'running',
        progress: 42,
        progressLabel: '生成中',
        next: job.payloadSnapshot?.endFrame?.status === 'ready' ? 'Wan 首尾帧生成中' : 'Gemini 尾帧生成后进入 Wan',
        eta: '约 6 分钟',
        action: '模拟完成',
        errorReason: '',
      });
      setActiveFilter('running');
      return;
    }

    if (job.statusGroup === 'running') {
      updateFrontendJob(job, {
        status: '待审看',
        statusTone: 'green',
        statusGroup: 'review',
        progress: 100,
        progressLabel: '完成',
        next: '进入片段审看',
        eta: '已完成',
        action: '去审看',
        errorReason: '',
      });
      setActiveFilter('review');
    }
  };

  const failFrontendJob = (job) => {
    updateFrontendJob(job, {
      status: '失败',
      statusTone: 'red',
      statusGroup: 'failed',
      progress: Math.max(job.progress || 0, 42),
      progressLabel: '失败',
      next: '重试或退回分镜修改',
      eta: '已停止',
      errorReason: '模拟失败：保留入队时的分镜脚本和素材快照，可按同一 payload 重试。',
      action: '退回修改',
    });
    setActiveFilter('failed');
  };

  const retryJob = (job) => {
    if (job.frontendJob) {
      updateFrontendJob(job, {
        status: '排队中',
        statusTone: 'gray',
        statusGroup: 'queued',
        progress: 0,
        progressLabel: '已重新入队',
        next: '按原输入快照重新生成',
        eta: '等待调度',
        errorReason: '',
        action: '模拟开始',
        retryCount: (job.retryCount || 0) + 1,
      });
      setActiveFilter('queued');
      return;
    }

    setRetriedJobIds((current) => current.includes(job.id) ? current : [...current, job.id]);
    setActiveFilter('queued');
    setSelectedJobId(job.id);
  };

  const runPrimaryAction = (job) => {
    if (job.frontendJob && (job.statusGroup === 'queued' || job.statusGroup === 'running')) {
      advanceFrontendJob(job);
      return;
    }

    if (job.statusGroup === 'failed') {
      onEditPrompt(job);
      return;
    }

    if (job.statusGroup === 'review') {
      onReview();
      return;
    }

    setSelectedJobId(job.id);
  };

  const summaryCards = [
    { label: '本批任务', value: jobViews.length, note: '已确认分镜', icon: 'format_list_bulleted', tone: 'blue' },
    { label: '生成中', value: counts.running || 0, note: '正在消耗模型额度', icon: 'autorenew', tone: 'blue' },
    { label: '失败', value: counts.failed || 0, note: '需要回退处理', icon: 'error', tone: 'red' },
    { label: '待审看', value: counts.review || 0, note: '完成后进入审看', icon: 'rate_review', tone: 'green' },
  ];

  return (
    <section className="page-shell generation-page">
      <Header eyebrow="生成队列" title="AI 视频任务">
        <button className="ghost-button" type="button"><Icon name="pause" />暂停队列</button>
        <button className="primary-button" type="button" onClick={onReview}><Icon name="rate_review" />查看待审看片段</button>
      </Header>
      <section className="generation-summary-grid" aria-label="生成队列摘要">
        {summaryCards.map((card) => (
          <article className={`generation-summary-card ${card.tone}`} key={card.label}>
            <Icon name={card.icon} />
            <span><strong>{card.value}</strong><small>{card.label}</small></span>
            <em>{card.note}</em>
          </article>
        ))}
      </section>

      <div className="generation-layout">
        <section className="generation-main-panel" aria-label="生成任务列表">
          <div className="generation-panel-head">
            <div>
              <h2>任务列表</h2>
              <p>从已确认分镜脚本创建视频任务，并保留失败回退路径。</p>
            </div>
            <button className="ghost-button compact" type="button"><Icon name="tune" />队列策略</button>
          </div>

          <div className="generation-filter-tabs" role="tablist" aria-label="生成任务筛选">
            {generationFilterTabs.map((tab) => (
              <button className={activeFilter === tab.id ? 'active' : ''} type="button" key={tab.id} onClick={() => selectFilter(tab.id)}>
                {tab.label}<span>{counts[tab.id] || 0}</span>
              </button>
            ))}
          </div>

          <div className="generation-table">
            <div className="generation-head"><span>任务</span><span>状态</span><span>模型</span><span>进度</span><span>下一步</span><span>操作</span></div>
            {filteredJobs.map((job) => (
              <div
                className={`generation-row ${selectedJob.id === job.id ? 'active' : ''}`}
                role="button"
                tabIndex={0}
                key={job.id}
                onClick={() => setSelectedJobId(job.id)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setSelectedJobId(job.id);
                  }
                }}
              >
                <span className="generation-task-cell"><img src={job.image} alt="" /><span><strong>{job.scene}</strong><small>{job.track} · {job.duration} · {job.ratio}</small></span></span>
                <span><StatusPill tone={job.statusTone}>{job.status}</StatusPill></span>
                <span>{job.model}</span>
                <span className="generation-progress-cell"><strong>{job.progressLabel}</strong><span className="generation-progress"><i style={{ width: `${job.progress}%` }} /></span></span>
                <span className="generation-next-cell">{job.next}</span>
                <span className="generation-action-cell"><button className="ghost-button compact" type="button" onClick={(event) => { event.stopPropagation(); runPrimaryAction(job); }}>{job.action}</button></span>
              </div>
            ))}
          </div>
        </section>

        <aside className="generation-detail-panel" aria-label="任务详情">
          <div className="generation-detail-head">
            <img src={selectedJob.image} alt="当前任务首帧" />
            <div>
              <span className="chip">{selectedJob.track}</span>
              <h2>{selectedJob.scene}</h2>
              <div className="detail-chip-row"><StatusPill tone={selectedJob.statusTone}>{selectedJob.status}</StatusPill><span className="chip">{selectedJob.ratio}</span><span className="chip">{selectedJob.duration}</span></div>
            </div>
          </div>

          <div className="generation-detail-grid">
            <span><small>模型</small><strong>{selectedJob.model}</strong></span>
            <span><small>开始</small><strong>{selectedJob.startedAt}</strong></span>
            <span><small>预计</small><strong>{selectedJob.eta}</strong></span>
            <span><small>下一步</small><strong>{selectedJob.next}</strong></span>
          </div>

          <section className="generation-detail-section">
            <div className="section-line-title"><Icon name="monitoring" />生成进度</div>
            <div className="generation-detail-progress"><span><strong>{selectedJob.progressLabel}</strong><small>{selectedJob.retrySnapshot ? '重试任务已进入排队快照' : '当前任务状态快照'}</small></span><div className="generation-progress large"><i style={{ width: `${selectedJob.progress}%` }} /></div></div>
          </section>

          <section className="generation-detail-section technical-input-section">
            <button className="technical-input-toggle" type="button" aria-expanded={showTechnicalInput} onClick={() => setShowTechnicalInput((value) => !value)}>
              <span><Icon name="code" />输入快照</span>
              <Icon name={showTechnicalInput ? 'expand_less' : 'expand_more'} />
            </button>
            {showTechnicalInput && <GenerationPayloadSnapshot job={selectedJob} />}
          </section>

          <section className="generation-detail-section">
            <div className="section-line-title"><Icon name="inventory_2" />输入素材</div>
            <div className="generation-chip-list">{selectedJob.input.map((item) => <span key={item}>{item}</span>)}</div>
          </section>

          <section className="generation-detail-section">
            <div className="section-line-title"><Icon name="tune" />生成参数</div>
            <div className="generation-chip-list muted">{selectedJob.params.map((item) => <span key={item}>{item}</span>)}</div>
          </section>

          {selectedJob.errorReason && (
            <section className={`generation-error-panel ${selectedJob.retrySnapshot ? 'muted' : ''}`}>
              <Icon name={selectedJob.retrySnapshot ? 'info' : 'error'} />
              <span><strong>{selectedJob.retrySnapshot ? '重试说明' : '失败原因'}</strong><small>{selectedJob.errorReason}</small></span>
            </section>
          )}

          <section className="generation-detail-section">
            <div className="section-line-title"><Icon name="account_tree" />任务链路</div>
            <ol className="generation-lineage">
              <li>分镜脚本确认</li>
              <li>创建 GenerationJob 并写入输入快照</li>
              <li>模型生成 ClipVersion</li>
              <li>成功后进入片段审看，失败后退回分镜或重试</li>
            </ol>
          </section>

          <div className="generation-actions">
            {selectedJob.statusGroup === 'failed' && (
              <>
                <button className="ghost-button" type="button" onClick={() => onEditPrompt(selectedJob)}><Icon name="edit_note" />退回分镜修改</button>
                <button className="primary-button" type="button" onClick={() => retryJob(selectedJob)}><Icon name="refresh" />重试任务</button>
              </>
            )}
            {selectedJob.statusGroup === 'review' && <button className="primary-button" type="button" onClick={onReview}><Icon name="rate_review" />进入片段审看</button>}
            {selectedJob.statusGroup === 'running' && (selectedJob.frontendJob ? (
              <>
                <button className="ghost-button" type="button" onClick={() => failFrontendJob(selectedJob)}><Icon name="error" />模拟失败</button>
                <button className="primary-button" type="button" onClick={() => advanceFrontendJob(selectedJob)}><Icon name="task_alt" />模拟完成</button>
              </>
            ) : <button className="ghost-button" type="button"><Icon name="subject" />查看生成日志</button>)}
            {selectedJob.statusGroup === 'queued' && (selectedJob.frontendJob ? <button className="primary-button" type="button" onClick={() => advanceFrontendJob(selectedJob)}><Icon name="play_arrow" />模拟开始</button> : <button className="ghost-button" type="button"><Icon name="schedule" />查看排队原因</button>)}
          </div>
        </aside>
      </div>

      <div className="next-step-card generation-handoff-card"><Icon name="rate_review" /><span><strong>成功任务只进入片段审看，不在队列页直接通过。</strong><small>失败任务保留输入快照，可以回到对应分镜修改脚本或重新入队。</small></span><button className="primary-button compact" type="button" onClick={onReview}>审看片段</button></div>
    </section>
  );
}


function mergeWanSmokeReviewClips(reviewClips, projectId, smokeData) {
  const smokeItems = Array.isArray(smokeData?.results) && smokeData.results.length > 0
    ? smokeData.results
    : (smokeData ? [smokeData] : []);
  const usableItems = smokeItems.filter((item) => item?.hasResult && item.projectId === projectId && item.uiSceneId && item.videoSrc);
  if (usableItems.length === 0) return reviewClips;

  return reviewClips.map((clip) => {
    const sceneItems = usableItems.filter((item) => item.uiSceneId === clip.sceneId);
    if (sceneItems.length === 0) return clip;

    const wanVersions = sceneItems.map((item) => ({
      label: item.versionLabel || (item.frameMode === 'first_frame+last_frame' ? 'Wan 首尾帧' : 'Wan V1'),
      status: item.frameMode === 'first_frame+last_frame' ? '首尾帧真实生成' : '真实生成',
      image: item.posterImageSrc || clip.image,
      videoSrc: item.videoSrc,
      source: item.sourceLabel,
      smoke: {
        status: item.status,
        frameMode: item.frameMode,
        taskIdPreview: item.taskIdPreview,
        requestId: item.requestId,
        videoSha256: item.videoSha256,
        videoSizeBytes: item.videoSizeBytes,
      },
    }));
    const primaryVersion = wanVersions.at(-1);
    const wanLabels = new Set(wanVersions.map((version) => version.label));
    const existingVersions = (clip.versions ?? []).filter((version) => !wanLabels.has(version.label));

    return {
      ...clip,
      videoSrc: primaryVersion.videoSrc,
      source: primaryVersion.source,
      provider: sceneItems.at(-1).modelName,
      version: primaryVersion.label,
      versionCount: Math.max(clip.versionCount ?? 1, existingVersions.length + wanVersions.length),
      versions: [...wanVersions].reverse().concat(existingVersions),
      smoke: primaryVersion.smoke,
    };
  });
}

function getReviewAspectValue(ratio) {
  if (ratio === '9:16') return '9 / 16';
  if (ratio === '1:1') return '1 / 1';
  return '16 / 9';
}

function getReviewAspectClass(ratio) {
  if (ratio === '9:16') return 'portrait';
  if (ratio === '1:1') return 'square';
  return 'landscape';
}

function getReviewAspectClassFromValue(aspectValue) {
  if (!aspectValue) return null;
  if (aspectValue < 0.85) return 'portrait';
  if (aspectValue > 1.15) return 'landscape';
  return 'square';
}

function getReviewAspectStyleFromMeta(meta) {
  if (!meta?.width || !meta?.height) return null;
  return `${meta.width} / ${meta.height}`;
}

function getReviewAspectLabelFromMeta(meta) {
  if (!meta?.width || !meta?.height) return null;
  const value = meta.width / meta.height;
  if (Math.abs(value - 9 / 16) < 0.035) return '9:16';
  if (Math.abs(value - 2 / 3) < 0.035) return '2:3';
  if (Math.abs(value - 1) < 0.035) return '1:1';
  if (Math.abs(value - 16 / 9) < 0.035) return '16:9';
  return `${meta.width}×${meta.height}`;
}

function getClipReviewView(clip, reviewDecisions = {}) {
  const decision = reviewDecisions[clip.id];

  if (decision === 'approved') {
    return { ...clip, status: '已通过', tone: 'green', reviewState: 'approved' };
  }

  if (decision === 'needs_regen') {
    return { ...clip, status: '需重生', tone: 'red', reviewState: 'needs_regen' };
  }

  if (clip.status === '已通过') {
    return { ...clip, reviewState: 'approved' };
  }

  if (clip.status === '需重生') {
    return { ...clip, reviewState: 'needs_regen' };
  }

  return { ...clip, reviewState: 'pending' };
}

function ReviewPage({ reviewClips, reviewDecisions, onReviewDecision, onExport, onStoryboard, onGeneration }) {
  const [selectedClipId, setSelectedClipId] = useState(reviewClips[0].id);
  const [showIssues, setShowIssues] = useState(false);
  const [showVersions, setShowVersions] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState(reviewIssueTags[0]);
  const [selectedVersionByClip, setSelectedVersionByClip] = useState({});
  const [videoMetaBySrc, setVideoMetaBySrc] = useState({});

  const clipViews = reviewClips.map((clip) => getClipReviewView(clip, reviewDecisions));

  const selectedClip = clipViews.find((clip) => clip.id === selectedClipId) || clipViews[0];
  const selectedVersionLabel = selectedVersionByClip[selectedClip.id] || selectedClip.version;
  const activeVersion = selectedClip.versions?.find((version) => version.label === selectedVersionLabel)
    || selectedClip.versions?.find((version) => version.label === selectedClip.version)
    || null;
  const activeVideoSrc = activeVersion?.videoSrc || selectedClip.videoSrc;
  const activeImage = activeVersion?.image || selectedClip.image;
  const activeVersionLabel = activeVersion?.label || selectedClip.version;
  const activeSource = activeVersion?.source || selectedClip.source;
  const activeVideoMeta = activeVideoSrc ? videoMetaBySrc[activeVideoSrc] : null;
  const activeAspectValue = activeVideoMeta ? activeVideoMeta.width / activeVideoMeta.height : null;
  const activeAspectClass = getReviewAspectClassFromValue(activeAspectValue) || getReviewAspectClass(selectedClip.ratio);
  const activeAspectStyle = getReviewAspectStyleFromMeta(activeVideoMeta) || getReviewAspectValue(selectedClip.ratio);
  const activeAspectLabel = getReviewAspectLabelFromMeta(activeVideoMeta) || selectedClip.ratio;
  const reviewCounts = clipViews.reduce((result, clip) => {
    result[clip.status] = (result[clip.status] || 0) + 1;
    return result;
  }, {});

  const approveClip = () => {
    onReviewDecision(selectedClip.id, 'approved');
    setShowIssues(false);
  };

  const markNeedsRegeneration = () => {
    onReviewDecision(selectedClip.id, 'needs_regen');
    setShowIssues(false);
  };

  return (
    <section className="page-shell review-page">
      <Header eyebrow="片段审看" title="按分镜验收片段">
        <button className="ghost-button" type="button" onClick={onGeneration}><Icon name="auto_awesome_motion" />生成队列</button>
        <button className="primary-button" type="button" onClick={onExport}><Icon name="download" />准备导出</button>
      </Header>
      <section className="review-status-strip" aria-label="审看状态摘要">
        <span><strong>{reviewCounts['待审看'] || 0}</strong><small>待审看</small></span>
        <span><strong>{reviewCounts['已通过'] || 0}</strong><small>已通过</small></span>
        <span><strong>{reviewCounts['需重生'] || 0}</strong><small>需重生</small></span>
      </section>

      <div className="review-workspace">
        <aside className="review-scene-panel" aria-label="待审看场景">
          <div className="review-panel-head"><span><Icon name="playlist_play" />场景</span><small>{clipViews.length} 个片段</small></div>
          <div className="review-scene-list">
            {clipViews.map((clip) => (
              <button className={`review-scene-row ${selectedClip.id === clip.id ? 'active' : ''}`} type="button" key={clip.id} onClick={() => { setSelectedClipId(clip.id); setShowIssues(false); setShowVersions(false); }}>
                <img src={clip.image} alt="" />
                <span><strong>{clip.scene}</strong><small>{clip.track} · {clip.versionCount} 个版本{clip.videoSrc ? ' · 真实视频' : ''}</small></span>
                <StatusPill tone={clip.tone}>{clip.status}</StatusPill>
              </button>
            ))}
          </div>
        </aside>

        <section className="review-player-panel" aria-label="片段预览">
          <div className="review-player-head">
            <div><span className="chip">{selectedClip.track}</span><h2>{selectedClip.scene}</h2></div>
            <StatusPill tone={selectedClip.tone}>{selectedClip.status}</StatusPill>
          </div>

          <div className={`review-video-frame ${activeAspectClass}`} style={{ '--review-aspect': activeAspectStyle }}>
            <div className="review-media-shell">
              {activeVideoSrc
                ? <video src={activeVideoSrc} poster={activeImage} controls preload="metadata" aria-label="当前片段视频预览" onLoadedMetadata={(event) => {
                    const { videoWidth, videoHeight } = event.currentTarget;
                    if (!videoWidth || !videoHeight) return;
                    setVideoMetaBySrc((value) => {
                      const previous = value[activeVideoSrc];
                      if (previous?.width === videoWidth && previous?.height === videoHeight) return value;
                      return { ...value, [activeVideoSrc]: { width: videoWidth, height: videoHeight } };
                    });
                  }} />
                : <img src={activeImage} alt="当前片段预览" />}
            </div>
            {!activeVideoSrc && <button className="review-play-button" type="button" aria-label="播放预览"><Icon name="play_arrow" /></button>}
            <span>{activeVideoSrc ? '真实视频' : activeVersionLabel} · {selectedClip.duration} · {activeAspectLabel}</span>
          </div>

          <div className="review-primary-actions">
            <button className="primary-button" type="button"><Icon name="play_arrow" />播放</button>
            <button className="ghost-button" type="button" onClick={approveClip}><Icon name="check_circle" />通过</button>
            <button className="ghost-button" type="button" onClick={() => setShowIssues((value) => !value)}><Icon name="report" />标记问题</button>
            <button className="ghost-button" type="button" onClick={() => setShowVersions((value) => !value)}><Icon name="compare" />对比版本</button>
          </div>

          {showVersions && (
            <div className="review-version-row">
              {selectedClip.versions.map((version) => (
                <button className={version.label === activeVersionLabel ? 'active' : ''} type="button" key={version.label} onClick={() => setSelectedVersionByClip((value) => ({ ...value, [selectedClip.id]: version.label }))}>
                  <img src={version.image} alt="" />
                  <span><strong>{version.label}</strong><small>{version.status}</small></span>
                </button>
              ))}
            </div>
          )}
        </section>

        <aside className="review-decision-panel" aria-label="审看决策">
          <div className="review-panel-head"><span><Icon name="fact_check" />决策</span><StatusPill tone={selectedClip.tone}>{selectedClip.status}</StatusPill></div>

          <section className="review-decision-section">
            <div className="section-line-title"><Icon name="info" />来源快照</div>
            <div className="review-source-grid">
              <span><small>版本</small><strong>{activeVersionLabel}</strong></span>
              <span><small>音频</small><strong>{selectedClip.audio}</strong></span>
              <span className="wide"><small>生成</small><strong>{activeSource}</strong></span>
            </div>
          </section>

          <section className="review-decision-section">
            <div className="section-line-title"><Icon name="task_alt" />分镜验收清单</div>
            <div className="review-check-list">
              {selectedClip.checklist.map((item) => <span key={item}><Icon name="check_circle" />{item}</span>)}
            </div>
          </section>

          {showIssues && (
            <section className="review-issue-box">
              <div className="section-line-title"><Icon name="report" />问题标签</div>
              <div className="review-issue-tags">
                {reviewIssueTags.map((issue) => <button className={selectedIssue === issue ? 'active' : ''} type="button" key={issue} onClick={() => setSelectedIssue(issue)}>{issue}</button>)}
              </div>
              <div className="review-issue-actions">
                <button className="ghost-button compact" type="button" onClick={() => { markNeedsRegeneration(); onGeneration(); }}><Icon name="refresh" />按当前分镜重生</button>
                <button className="primary-button compact" type="button" onClick={() => onStoryboard(selectedClip)}><Icon name="edit_note" />退回分镜修改</button>
              </div>
            </section>
          )}
        </aside>
      </div>
    </section>
  );
}

function formatExportDuration(seconds) {
  const value = Number(seconds);
  if (!Number.isFinite(value) || value <= 0) return '--';
  return `${value.toFixed(1)} 秒`;
}

function formatExportSize(bytes) {
  const value = Number(bytes);
  if (!Number.isFinite(value) || value <= 0) return '--';
  return `${(value / 1024 / 1024).toFixed(1)} MB`;
}

function ExportPage({ tracks, reviewClips, reviewDecisions, projectTitle, exportPreviewData, onReview }) {
  const clipViews = reviewClips.map((clip) => getClipReviewView(clip, reviewDecisions));
  const exportPreviewByTrack = new Map();
  if (exportPreviewData?.hasResult && exportPreviewData.trackId) {
    exportPreviewByTrack.set(exportPreviewData.trackId, exportPreviewData);
  }
  const clipsBySceneId = new Map(clipViews.map((clip) => [clip.sceneId, clip]));
  const exportTracks = Object.entries(tracks).map(([id, track], index) => {
    const sceneItems = track.scenes.map((scene) => {
      const clip = clipsBySceneId.get(scene.id);
      const reviewState = clip?.reviewState || 'missing';
      const statusMap = {
        approved: { label: '已通过', tone: 'green' },
        needs_regen: { label: '需重生', tone: 'red' },
        pending: { label: '待审看', tone: 'yellow' },
        missing: { label: '缺片段', tone: 'red' },
      };
      const status = statusMap[reviewState] || statusMap.pending;

      return {
        id: scene.id,
        number: scene.number,
        title: scene.title,
        image: scene.image,
        clipId: clip?.id,
        reviewState,
        statusLabel: status.label,
        tone: status.tone,
      };
    });
    const approvedCount = sceneItems.filter((scene) => scene.reviewState === 'approved').length;
    const pendingCount = sceneItems.filter((scene) => scene.reviewState === 'pending').length;
    const regenCount = sceneItems.filter((scene) => scene.reviewState === 'needs_regen').length;
    const missingCount = sceneItems.filter((scene) => scene.reviewState === 'missing').length;
    const audioReady = (track.assetSummary?.audioCount || 0) >= track.scenes.length;
    const exportable = approvedCount === track.scenes.length && missingCount === 0 && regenCount === 0 && audioReady;
    const blockers = sceneItems
      .filter((scene) => scene.reviewState !== 'approved')
      .map((scene) => `场景 ${scene.number} · ${scene.title}：${scene.statusLabel}`);
    if (!audioReady) {
      blockers.push('旁白音频未覆盖全部必需场景');
    }

    return {
      id,
      label: track.label,
      fullPreview: exportPreviewByTrack.get(id) ?? null,
      image: track.scenes[0].image,
      sceneItems,
      scenes: track.scenes.length,
      seconds: track.scenes.reduce((sum, scene) => sum + scene.duration, 0),
      approvedCount,
      pendingCount,
      regenCount,
      missingCount,
      exportable,
      blockers,
      exportName: `${projectTitle}_${track.label}_20260611_${index === 0 ? '1030' : '1035'}.mp4`,
      manifestId: `export_manifest_${id}_draft`,
    };
  });
  const exportableCount = exportTracks.filter((track) => track.exportable).length;
  const playableCount = exportTracks.filter((track) => track.fullPreview?.hasResult).length;

  return (
    <section className="page-shell">
      <Header eyebrow="导出" title="渲染最终轨道视频">
        <StatusPill tone={exportableCount ? 'green' : 'yellow'}>{exportableCount}/{exportTracks.length} 可导出</StatusPill>
        {playableCount > 0 && <StatusPill tone="blue">{playableCount} 个成片可预览</StatusPill>}
        <button className="ghost-button" type="button" onClick={onReview}><Icon name="rate_review" />返回审看</button>
        <button className="ghost-button" type="button"><Icon name="subtitles" />字幕关闭</button>
        <button className="primary-button" type="button" disabled={!exportableCount}><Icon name="movie_filter" />渲染选中轨道</button>
      </Header>
      <div className="export-grid">
        {exportTracks.map((track) => (
          <article className="export-card" key={track.id}>
            <div className={`export-card-media ${track.fullPreview?.hasResult ? 'full-preview portrait' : ''}`}>
              {track.fullPreview?.hasResult ? (
                <video controls preload="metadata" poster={track.image} src={track.fullPreview.videoSrc}>
                  <a href={track.fullPreview.videoSrc}>打开完整成片</a>
                </video>
              ) : (
                <img src={track.image} alt="" />
              )}
            </div>
            <div className="export-card-head">
              <span className="chip">{track.scenes} 个场景</span>
              <StatusPill tone={track.exportable ? 'green' : 'yellow'}>{track.exportable ? '可导出' : '需补审看'}</StatusPill>
            </div>
            <div>
              <h2>{track.label}</h2>
              <p>按场景顺序拼接，预计 {track.seconds} 秒；只读取已通过并采用的片段进入 FFmpeg 成片。</p>
            </div>
            <div className="export-readiness" aria-label={`${track.label} 导出前检查`}>
              <span><strong>{track.approvedCount}/{track.scenes}</strong><small>已通过</small></span>
              <span><strong>{track.pendingCount}</strong><small>待审看</small></span>
              <span><strong>{track.regenCount}</strong><small>需重生</small></span>
              <span><strong>{track.missingCount}</strong><small>缺片段</small></span>
            </div>
            <div className="export-scene-strip" aria-label={`${track.label} 场景序列`}>
              {track.sceneItems.map((scene) => (
                <span className={`export-scene-thumb ${scene.reviewState}`} key={scene.id} title={`场景 ${scene.number} · ${scene.title} · ${scene.statusLabel}`}>
                  <img src={scene.image} alt="" />
                  <small>{scene.number}</small>
                </span>
              ))}
            </div>
            <div className={`export-gate ${track.exportable ? 'ready' : 'blocked'}`}>
              <div className="section-line-title"><Icon name={track.exportable ? 'task_alt' : 'report'} />{track.exportable ? '导出条件已满足' : '导出阻断'}</div>
              {track.exportable ? (
                <p>全部必需场景已有已通过片段，导出会生成不可变的 Manifest 快照。</p>
              ) : (
                <ul>
                  {track.blockers.slice(0, 4).map((blocker) => <li key={blocker}>{blocker}</li>)}
                  {track.blockers.length > 4 && <li>还有 {track.blockers.length - 4} 个场景需要处理</li>}
                </ul>
              )}
            </div>
            <div className="export-manifest">
              <span><small>Manifest</small><strong>{track.manifestId}</strong></span>
              <span><small>输出文件</small><strong>{track.exportName}</strong></span>
              <span><small>格式</small><strong>MP4 / H.264 / AAC</strong></span>
            </div>
            <div className="export-options"><label><input type="checkbox" defaultChecked /> 包含旁白</label><label><input type="checkbox" /> 包含字幕</label><label><input type="checkbox" defaultChecked /> 柔和转场</label></div>
            {track.fullPreview?.hasResult ? (
              <a className="primary-button" href={track.fullPreview.videoSrc} download><Icon name="download" />下载完整成片</a>
            ) : track.exportable ? (
              <button className="primary-button" type="button"><Icon name="download" />导出 MP4</button>
            ) : (
              <button className="ghost-button" type="button" onClick={onReview}><Icon name="rate_review" />回审看补通过</button>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}




function ConsistencyAssetsPage({ consistencyAssets, consistencyAssetTypes, defaultAssetId, overviewData }) {
  const [assetScope, setAssetScope] = useState('project');
  const [activeAssetType, setActiveAssetType] = useState('characters');
  const [selectedAssetId, setSelectedAssetId] = useState(defaultAssetId);

  const currentAssets = consistencyAssets[assetScope].filter((item) => item.type === activeAssetType);
  const selectedAsset = currentAssets.find((item) => item.id === selectedAssetId) || currentAssets[0] || consistencyAssets[assetScope][0];

  const selectScope = (scope) => {
    const firstAsset = consistencyAssets[scope].find((item) => item.type === activeAssetType) || consistencyAssets[scope][0];
    setAssetScope(scope);
    setActiveAssetType(firstAsset.type);
    setSelectedAssetId(firstAsset.id);
  };

  const selectType = (typeId) => {
    const firstAsset = consistencyAssets[assetScope].find((item) => item.type === typeId);
    setActiveAssetType(typeId);
    if (firstAsset) setSelectedAssetId(firstAsset.id);
  };

  return (
    <section className="page-shell consistency-page">
      <Header eyebrow="一致性资产" title="项目资产与全局资产">
        <button className="ghost-button" type="button"><Icon name="upload_file" />导入全局资产</button>
        <button className="ghost-button" type="button"><Icon name="add_photo_alternate" />新建资产</button>
        <button className="primary-button" type="button"><Icon name="save" />保存快照</button>
      </Header>

      <div className="consistency-tabs segmented" role="tablist" aria-label="一致性资产范围">
        {consistencyTabs.map(([id, label]) => (
          <button key={id} type="button" className={assetScope === id ? 'selected' : ''} onClick={() => selectScope(id)}>{label}</button>
        ))}
      </div>

      <div className="consistency-layout">
        <aside className="page-panel consistency-sidebar">
          <div className="rules-section-head">
            <span className="eyebrow">资产类型</span>
            <h2>{assetScope === 'project' ? '当前项目' : '全局资产库'}</h2>
          </div>
          <div className="consistency-type-list">
            {consistencyAssetTypes.map((type) => (
              <button key={type.id} type="button" className={`consistency-type ${activeAssetType === type.id ? 'selected' : ''}`} onClick={() => selectType(type.id)}>
                <Icon name={type.icon} />
                <span><strong>{type.label}</strong><small>{assetScope === 'project' ? `${type.projectCount} 个项目资产` : `${type.globalCount} 个全局资产`}</small></span>
              </button>
            ))}
          </div>
          <div className="impact-panel consistency-impact">
            <span className="eyebrow">影响范围</span>
            <strong>{assetScope === 'project' ? `${overviewData.sceneCount} 个场景` : '全局更新需手动同步'}</strong>
            <small>{assetScope === 'project' ? '资产变更只影响下一次生成；已生成片段保留快照。' : '全局资产导入项目后创建项目副本，不直接改动旧项目。'}</small>
            <div className="impact-metrics"><span>候选 {consistencyAssets.project.length}</span><span>场景 {overviewData.sceneCount}</span><span>风格 1</span></div>
          </div>
        </aside>

        <section className="page-panel consistency-list-panel">
          <div className="track-header">
            <div>
              <span className="eyebrow">资产列表</span>
              <h2>{consistencyAssetTypes.find((type) => type.id === activeAssetType)?.label}</h2>
            </div>
            <StatusPill tone={assetScope === 'project' ? 'green' : 'blue'}>{assetScope === 'project' ? '项目副本' : '全局母版'}</StatusPill>
          </div>
          <div className="asset-search-row">
            <Icon name="search" />
            <input value="山楂树 / 小狐狸 / 儿童绘本" readOnly />
          </div>
          <div className="consistency-asset-list">
            {currentAssets.map((item) => (
              <button key={item.id} type="button" className={`consistency-asset-row ${selectedAsset.id === item.id ? 'selected' : ''}`} onClick={() => setSelectedAssetId(item.id)}>
                <img src={item.image} alt="" />
                <span><strong>{item.name}</strong><small>{item.summary}</small></span>
                <div className="asset-row-meta"><span className="chip">{item.typeLabel}</span><StatusPill tone={item.tone}>{item.status}</StatusPill><em>{item.usage}</em></div>
                <small className="asset-source">{item.source}</small>
              </button>
            ))}
          </div>
        </section>

        <aside className="page-panel consistency-detail-panel">
          <div className="consistency-detail-head">
            <img src={selectedAsset.image} alt="" />
            <div>
              <span className="eyebrow">当前资产</span>
              <h2>{selectedAsset.name}</h2>
              <p>{selectedAsset.summary}</p>
              <div className="detail-chip-row"><StatusPill tone={selectedAsset.tone}>{selectedAsset.status}</StatusPill><span className="chip">{selectedAsset.strength}</span><span className="chip">{selectedAsset.source}</span></div>
            </div>
          </div>

          <section className="asset-detail-section">
            <div className="section-line-title"><Icon name="photo_library" />参考图</div>
            <div className="reference-strip">{selectedAsset.refs.map(([label, image]) => <div key={label}><img src={image} alt="" /><span>{label}</span></div>)}</div>
          </section>

          <div className="asset-rule-columns">
            <section className="asset-detail-section"><div className="section-line-title"><Icon name="lock" />固定特征</div><div className="asset-token-list green-list">{selectedAsset.fixed.map((item) => <span key={item}>{item}</span>)}</div></section>
            <section className="asset-detail-section"><div className="section-line-title"><Icon name="tune" />可变化项</div><div className="asset-token-list blue-list">{selectedAsset.variable.map((item) => <span key={item}>{item}</span>)}</div></section>
          </div>

          <section className="asset-detail-section">
            <div className="section-line-title"><Icon name="block" />禁止变化项</div>
            <div className="negative-pills">{selectedAsset.forbidden.map((item) => <span key={item}>{item}</span>)}</div>
          </section>

          <section className="asset-detail-section">
            <div className="section-line-title"><Icon name="view_timeline" />使用位置</div>
            <div className="usage-reference-list">{selectedAsset.references.map((item) => <span key={item}><Icon name="link" />{item}</span>)}</div>
          </section>

          <section className="final-prompt-preview consistency-preview">
            <div className="section-line-title"><Icon name="preview" />一致性提示词预览</div>
            <pre>{selectedAsset.promptPreview}</pre>
          </section>

          <section className="consistency-flow-strip">
            {['场景引用', '提示词块', '生成快照', '审看问题'].map((item, index) => <span key={item}><Icon name={index === 3 ? 'rate_review' : 'arrow_forward'} />{item}</span>)}
          </section>
        </aside>
      </div>
    </section>
  );
}

function TemplateRulesPage() {
  const [activeRuleTrack, setActiveRuleTrack] = useState('science');
  const [selectedRuleId, setSelectedRuleId] = useState('science_structure_observation');
  const currentRules = sceneTypeRules[activeRuleTrack];
  const selectedRule = currentRules.find((rule) => rule.id === selectedRuleId) || currentRules[0];

  const handleTrackChange = (trackId) => {
    setActiveRuleTrack(trackId);
    setSelectedRuleId(sceneTypeRules[trackId][0].id);
  };

  return (
    <section className="page-shell template-rules-page">
      <Header eyebrow="模板规则" title="提示词模板与分镜类型">
        <span className="chip">绘本模板 v1.2</span>
        <button className="ghost-button" type="button"><Icon name="visibility" />预览变更</button>
        <button className="primary-button" type="button"><Icon name="history" />保存为新版本</button>
      </Header>

      <div className="rules-layout">
        <aside className="page-panel rules-sidebar">
          <div className="rules-section-head">
            <span className="eyebrow">模板包</span>
            <h2>当前项目规则</h2>
          </div>
          <div className="template-package-list">
            {templatePackages.map((item) => (
              <button key={item.id} className={`template-package ${item.id === 'picturebook_v1' ? 'selected' : ''}`} type="button" disabled={item.locked}>
                <Icon name={item.icon} />
                <span><strong>{item.name}</strong><small>{item.note}</small></span>
                <StatusPill tone={item.tone}>{item.status}</StatusPill>
              </button>
            ))}
          </div>

          <div className="impact-panel">
            <span className="eyebrow">影响范围</span>
            <strong>当前项目 14 个场景</strong>
            <small>规则变更只影响下一次生成；已生成片段保留原始快照。</small>
            <div className="impact-metrics"><span>2 条轨道</span><span>11 类分镜</span><span>v1.2</span></div>
          </div>
        </aside>

        <section className="page-panel rules-list-panel">
          <div className="track-header">
            <div>
              <span className="eyebrow">分镜类型</span>
              <h2>{ruleTrackTabs.find(([id]) => id === activeRuleTrack)?.[1]}</h2>
            </div>
            <StatusPill tone={activeRuleTrack === 'custom' ? 'gray' : 'green'}>{currentRules.length} 类</StatusPill>
          </div>
          <div className="segmented rules-segmented" role="tablist" aria-label="模板规则轨道切换">
            {ruleTrackTabs.map(([id, label]) => (
              <button key={id} type="button" className={activeRuleTrack === id ? 'selected' : ''} onClick={() => handleTrackChange(id)}>{label}</button>
            ))}
          </div>
          <div className="rule-type-list">
            {currentRules.map((rule) => (
              <button key={rule.id} type="button" className={`rule-type-card ${selectedRule.id === rule.id ? 'selected' : ''}`} onClick={() => setSelectedRuleId(rule.id)}>
                <span><strong>{rule.name}</strong><small>{rule.description}</small></span>
                <div className="rule-card-meta"><StatusPill tone={rule.tone}>{rule.status}</StatusPill><em>{rule.duration}</em></div>
                <small className="rule-usage">{rule.usage}</small>
              </button>
            ))}
          </div>
        </section>

        <aside className="page-panel rules-detail-panel">
          <div className="rule-detail-head">
            <div className="rule-icon"><Icon name="rule" /></div>
            <div>
              <span className="eyebrow">当前规则</span>
              <h2>{selectedRule.name}</h2>
              <p>{selectedRule.description}</p>
            </div>
            <StatusPill tone={selectedRule.tone}>{selectedRule.status}</StatusPill>
          </div>

          <div className="rule-facts">
            <div><span>默认时长</span><strong>{selectedRule.duration}</strong></div>
            <div><span>推荐镜头</span><strong>{selectedRule.camera}</strong></div>
            <div><span>推荐运动</span><strong>{selectedRule.motion}</strong></div>
          </div>

          <section className="rule-section">
            <div className="section-line-title"><Icon name="format_quote" />提示词块</div>
            <div className="prompt-block-list">
              {selectedRule.blocks.map(([label, text]) => (
                <div className="prompt-block-row" key={label}><strong>{label}</strong><p>{text}</p></div>
              ))}
            </div>
          </section>

          <section className="rule-section">
            <div className="section-line-title"><Icon name="block" />避免事项</div>
            <div className="negative-pills">{selectedRule.negative.map((item) => <span key={item}>{item}</span>)}</div>
          </section>

          <section className="rule-section">
            <div className="section-line-title"><Icon name="fact_check" />审看标准</div>
            <div className="checklist-grid">{selectedRule.checklist.map((item) => <span key={item}><Icon name="check_circle" />{item}</span>)}</div>
          </section>

          <section className="final-prompt-preview">
            <div className="section-line-title"><Icon name="preview" />最终提示词预览</div>
            <pre>{selectedRule.preview}</pre>
          </section>
        </aside>
      </div>
    </section>
  );
}

function ModelCard({ icon, title, status, children }) {
  return <section className="model-card"><div className="model-card-title"><Icon name={icon} /><div><h2>{title}</h2><small>{status}</small></div></div>{children}</section>;
}

function SettingsPage() {
  return (
    <section className="page-shell settings-page">
      <Header eyebrow="设置" title="模型与生成默认值">
        <button className="ghost-button" type="button"><Icon name="network_check" />测试连接</button>
        <button className="primary-button" type="button"><Icon name="save" />保存设置</button>
      </Header>
      <div className="settings-page-grid">
        <ModelCard icon="psychology" title="文本规划模型" status="用于分镜、视频提示词、负面词和批量改写">
          <div className="form-grid"><label className="field"><span>默认模型</span><select defaultValue="gemini-3.5-flash"><option value="gemini-3.5-flash">Gemini 3.5 Flash</option><option value="gemini-3.1-pro-preview">Gemini 3.1 Pro Preview</option><option value="custom">自定义 Gemini 模型 ID</option></select></label><label className="field"><span>复杂任务模型</span><select defaultValue="gemini-3.1-pro-preview"><option>Gemini 3.1 Pro Preview</option><option>Gemini 3.5 Flash</option></select></label><label className="field wide"><span>接口密钥</span><input defaultValue="已配置：本地凭据文件" /></label></div>
          <div className="toggle-list"><label><input type="checkbox" defaultChecked /> 启用结构化输出</label><label><input type="checkbox" defaultChecked /> 自动把页面文本转成“运动 + 运镜”提示词</label></div>
        </ModelCard>

        <ModelCard icon="movie_filter" title="视频生成模型" status="用于首帧图生视频、首尾帧、音频驱动和后续视频续写">
          <div className="model-options"><button className="model-option selected" type="button"><strong>Wan 2.7 I2V</strong><small>默认图生视频模型</small></button><button className="model-option warning" type="button"><strong>豆包 Seedance 4.5</strong><small>待核实接口地址与模型 ID</small></button><button className="model-option" type="button"><strong>模拟视频服务</strong><small>开发测试，不消耗额度</small></button></div>
          <div className="form-grid"><label className="field"><span>默认时长</span><select defaultValue="8"><option>6 秒</option><option>8 秒</option><option>10 秒</option></select></label><label className="field"><span>默认画幅</span><select defaultValue="9:16"><option>9:16</option><option>16:9</option><option>2:3</option></select></label><label className="field"><span>并发数</span><select defaultValue="2"><option>1</option><option>2</option><option>3</option></select></label><label className="field"><span>失败重试</span><select defaultValue="1"><option>0 次</option><option>1 次</option><option>2 次</option></select></label></div>
        </ModelCard>

        <ModelCard icon="record_voice_over" title="旁白音频模型" status="可选；第一版仍优先使用上传音频">
          <div className="form-grid"><label className="field"><span>音频来源</span><select defaultValue="uploaded"><option value="uploaded">上传音频优先</option><option>Gemini 3.1 Flash TTS Preview</option><option>Minimax TTS</option><option>自定义 TTS</option></select></label><label className="field"><span>默认音色</span><select defaultValue="child-friendly"><option>儿童友好女声</option><option>温和男声</option><option>故事旁白</option></select></label><label className="field"><span>语速</span><select defaultValue="1.0"><option>0.9x</option><option>1.0x</option><option>1.1x</option></select></label><label className="field"><span>音频驱动</span><select defaultValue="manual"><option>手动开启</option><option>默认开启</option><option>关闭</option></select></label></div>
        </ModelCard>

        <ModelCard icon="music_note" title="背景音乐" status="预留能力；默认关闭，避免影响第一版主链路">
          <div className="form-grid"><label className="field"><span>音乐来源</span><select defaultValue="off"><option value="off">不使用背景音乐</option><option>上传背景音乐</option><option>Lyria 3 Clip Preview</option><option>自定义音乐模型</option></select></label><label className="field"><span>混音比例</span><select defaultValue="12"><option>8%</option><option>12%</option><option>18%</option></select></label><label className="field wide"><span>自动避让旁白</span><select defaultValue="on"><option>旁白出现时自动降低音乐</option><option>关闭</option></select></label></div>
        </ModelCard>

        <ModelCard icon="tune" title="模板默认值" status="绘本模板默认创建科普视频和故事视频两个轨道">
          <div className="guardrail-list"><span>核心对象仍使用项目 / 视频轨道 / 场景 / 片段 / 素材</span><span>绘本只是模板，不写死到底层模型</span><span>科普和故事可覆盖默认模型参数</span><span>每次重生创建新的片段版本，不覆盖旧结果</span></div>
        </ModelCard>

        <ModelCard icon="fact_check" title="工程校验" status="进入真实开发前必须确认">
          <div className="guardrail-list"><span>Seedance 4.5 需要核实实际接口文档、地址和模型 ID</span><span>远程视频结果必须下载为本地素材</span><span>每次生成都创建生成任务并保存输入快照</span><span>模拟服务必须保留，支持无成本流程测试</span></div>
        </ModelCard>
      </div>
    </section>
  );
}

export function App() {
  const [activeView, setActiveView] = useState(getInitialView);
  const [selectedProjectId, setSelectedProjectId] = useState(harnessDefaultProjectId);
  const [activeTrack, setActiveTrack] = useState('science');
  const [selectedSceneId, setSelectedSceneId] = useState(harnessProjectsById[harnessDefaultProjectId].tracks.science.scenes[0].id);
  const [showNewProject, setShowNewProject] = useState(false);
  const [reviewDecisionsByProject, setReviewDecisionsByProject] = useState({});
  const [frontendGenerationJobsByProject, setFrontendGenerationJobsByProject] = useState({});
  const [storyboardWorkspacesByProject, setStoryboardWorkspacesByProject] = useState({});
  const [focusedGenerationJobId, setFocusedGenerationJobId] = useState(null);
  const projectData = harnessProjectsById[selectedProjectId] || harnessProjectsById[harnessDefaultProjectId];
  const projectSummaries = harnessProjectRecords.map((record) => record.project);
  const projectTracks = projectData.tracks;
  const storyboardTracks = useMemo(() => buildStoryboardTracksFromGemini(geminiLivePreviewData), []);
  const storyboardSceneTypeById = useMemo(() => buildSceneTypeByIdFromTracks(storyboardTracks), [storyboardTracks]);
  const storyboardWorkspace = normalizeStoryboardWorkspace(storyboardWorkspacesByProject[selectedProjectId], storyboardSceneTypeById);
  const tracks = projectTracks;
  const sceneTypeById = projectData.sceneTypeById;
  const projectFrontendGenerationJobs = frontendGenerationJobsByProject[selectedProjectId] || [];
  const generationJobs = useMemo(() => [...projectFrontendGenerationJobs, ...projectData.generationJobs], [projectFrontendGenerationJobs, projectData.generationJobs]);
  const reviewClips = useMemo(() => mergeWanSmokeReviewClips(projectData.reviewClips, selectedProjectId, wanSmokePreviewData), [projectData.reviewClips, selectedProjectId]);
  const reviewDecisions = reviewDecisionsByProject[selectedProjectId] || {};
  const consistencyAssets = projectData.consistencyAssets;
  const consistencyAssetTypes = projectData.consistencyAssetTypes;
  const defaultConsistencyAssetId = projectData.defaultConsistencyAssetId;
  const overviewData = projectData.overviewData;

  const activateProject = (projectId, targetView = 'overview') => {
    const nextProject = harnessProjectsById[projectId] || harnessProjectsById[harnessDefaultProjectId];
    setSelectedProjectId(nextProject.id);
    setActiveTrack('science');
    setSelectedSceneId(nextProject.tracks.science.scenes[0].id);
    setFocusedGenerationJobId(null);
    setActiveView(targetView);
  };

  const openProject = (projectId = selectedProjectId) => activateProject(projectId, 'overview');
  const openWorkspace = () => setActiveView('storyboard');
  const openGeneration = (jobId = null) => {
    setFocusedGenerationJobId(typeof jobId === 'string' ? jobId : null);
    setActiveView('generation');
  };
  const goAssets = () => setActiveView('assets');
  const goImportAnalysis = () => setActiveView('importAnalysis');
  const continueProject = (target = 'overview', projectId = selectedProjectId) => {
    const routeMap = {
      overview: 'overview',
      assets: 'assets',
      storyboard: 'storyboard',
      generation: 'generation',
      review: 'review',
      export: 'export',
    };
    activateProject(projectId, routeMap[target] || 'overview');
  };

  const addFrontendGenerationJob = (job) => {
    setFrontendGenerationJobsByProject((current) => {
      const projectJobs = current[selectedProjectId] || [];
      return {
        ...current,
        [selectedProjectId]: [job, ...projectJobs.filter((item) => item.id !== job.id)],
      };
    });
    setFocusedGenerationJobId(job.id);
  };

  const updateFrontendGenerationJob = (jobId, patch) => {
    setFrontendGenerationJobsByProject((current) => {
      const projectJobs = current[selectedProjectId] || [];
      return {
        ...current,
        [selectedProjectId]: projectJobs.map((job) => job.id === jobId ? { ...job, ...patch } : job),
      };
    });
    setFocusedGenerationJobId(jobId);
  };

  const updateStoryboardWorkspace = (updater) => {
    setStoryboardWorkspacesByProject((current) => {
      const currentWorkspace = normalizeStoryboardWorkspace(current[selectedProjectId], storyboardSceneTypeById);
      const nextWorkspace = normalizeStoryboardWorkspace(updater(currentWorkspace), storyboardSceneTypeById);
      return {
        ...current,
        [selectedProjectId]: nextWorkspace,
      };
    });
  };

  const updateReviewDecision = (clipId, decision) => {
    setReviewDecisionsByProject((current) => ({
      ...current,
      [selectedProjectId]: {
        ...(current[selectedProjectId] || {}),
        [clipId]: decision,
      },
    }));
  };

  return (
    <main className="app-shell">
      <aside className="nav-rail" aria-label="主导航">
        <button className="brand-lockup" type="button" aria-label="Video Studio" onClick={() => setActiveView('projects')}>
          <span className="brand-logo">
            <Icon name="play_arrow" />
            <span className="brand-logo-spark"><Icon name="auto_awesome" /></span>
          </span>
          <span className="brand-name">Video Studio</span>
        </button>
        <nav className="nav-groups">
          {navGroups.map((group) => (
            <section className="nav-group" key={group.label} aria-label={group.label}>
              <div className="nav-section-label">{group.label}</div>
              {group.items.map(([id, icon, label]) => {
                const active = activeView === id || (activeView === 'importAnalysis' && id === 'projects');
                return (
                  <button className={`nav-item ${active ? 'active' : ''}`} key={id} type="button" title={label} onClick={() => setActiveView(id)}>
                    <Icon name={icon} />
                    <span>{label}</span>
                  </button>
                );
              })}
            </section>
          ))}
        </nav>
      </aside>
      <section className="workspace">
        {activeView === 'projects' && <ProjectList projects={projectSummaries} selectedProjectId={selectedProjectId} onNewProject={() => setShowNewProject(true)} onOpenProject={openProject} onContinueProject={continueProject} onImportBook={goImportAnalysis} />}
        {activeView === 'importAnalysis' && <ImportAnalysisPage onOpenAssets={goAssets} onOpenConsistency={() => setActiveView('consistency')} />}
        {activeView === 'overview' && <ProjectOverviewPage overviewData={overviewData} onAssets={goAssets} onStoryboard={openWorkspace} onConsistency={() => setActiveView('consistency')} onGeneration={openGeneration} onReview={() => setActiveView('review')} onExport={() => setActiveView('export')} onImportAnalysis={goImportAnalysis} onSettings={() => setActiveView('settings')} />}
        {activeView === 'assets' && <AssetsPage tracks={tracks} activeTrack={activeTrack} setActiveTrack={setActiveTrack} onContinue={openWorkspace} onAppendImport={goImportAnalysis} />}
        {activeView === 'consistency' && <ConsistencyAssetsPage consistencyAssets={consistencyAssets} consistencyAssetTypes={consistencyAssetTypes} defaultAssetId={defaultConsistencyAssetId} overviewData={overviewData} />}
        {activeView === 'templateRules' && <TemplateRulesPage />}
        {activeView === 'storyboard' && <><Header eyebrow="AI 视频创作工作台" title={overviewData.title}><span className="chip">绘本视频化</span><span className="chip">9:16</span><span className="chip">{geminiLivePreviewData.provider.modelName}</span><span className="chip">分镜 {geminiLivePreviewData.counts.validatedPromptDrafts}/{geminiLivePreviewData.counts.selectedScenes}</span><button className="ghost-button" type="button" onClick={() => setActiveView('consistency')}><Icon name="hub" />一致性</button><button className="ghost-button" type="button" onClick={() => setActiveView('templateRules')}><Icon name="rule" />模板规则</button><button className="ghost-button" type="button" onClick={() => openGeneration()}><Icon name="schedule" />生成队列</button><button className="ghost-button" type="button" onClick={() => setActiveView('review')}><Icon name="rate_review" />片段审看</button><button className="primary-button" type="button" onClick={() => openGeneration()}><Icon name="auto_awesome" />打开生成队列</button></Header><StoryboardPage projectId={selectedProjectId} tracks={storyboardTracks} sceneTypeById={storyboardSceneTypeById} activeTrack={activeTrack} setActiveTrack={setActiveTrack} selectedSceneId={selectedSceneId} setSelectedSceneId={setSelectedSceneId} storyKeyframePreview={storyKeyframePreviewData} storyMotionDirector={storyMotionDirectorData} storyboardWorkspace={storyboardWorkspace} onUpdateStoryboardWorkspace={updateStoryboardWorkspace} onOpenConsistency={() => setActiveView('consistency')} onOpenRules={() => setActiveView('templateRules')} onOpenGeneration={openGeneration} onOpenReview={() => setActiveView('review')} onQueueGenerationJob={addFrontendGenerationJob} /></>}
        {activeView === 'generation' && <GenerationPage generationJobs={generationJobs} focusedJobId={focusedGenerationJobId} onReview={() => setActiveView('review')} onEditPrompt={(job) => { setActiveTrack(job.trackId); setSelectedSceneId(job.sceneId); setActiveView('storyboard'); }} onUpdateGenerationJob={updateFrontendGenerationJob} />}
        {activeView === 'review' && <ReviewPage reviewClips={reviewClips} reviewDecisions={reviewDecisions} onReviewDecision={updateReviewDecision} onExport={() => setActiveView('export')} onGeneration={openGeneration} onStoryboard={(clip) => { setActiveTrack(clip.trackId); setSelectedSceneId(clip.sceneId); setActiveView('storyboard'); }} />}
        {activeView === 'export' && <ExportPage tracks={tracks} reviewClips={reviewClips} reviewDecisions={reviewDecisions} projectTitle={overviewData.title} exportPreviewData={storyNarrationMixExportData} onReview={() => setActiveView('review')} />}
        {activeView === 'settings' && <SettingsPage />}
      </section>
      {showNewProject && <NewProjectModal onClose={() => setShowNewProject(false)} onCreate={() => { setShowNewProject(false); setActiveView('importAnalysis'); }} />}
    </main>
  );
}
