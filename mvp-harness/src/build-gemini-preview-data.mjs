import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');
const harnessRoot = path.resolve(__dirname, '..');
const prototypeRoot = path.join(repoRoot, 'prototype');

const args = process.argv.slice(2);
const runIndex = args.indexOf('--run-id');
const subjectIndex = args.indexOf('--subject');
const runId = runIndex >= 0 ? args[runIndex + 1] : 'live-full-hawthorn-gemini31-v2';
const subjectDir = subjectIndex >= 0 ? args[subjectIndex + 1] : '山楂树';
const subjectSlug = subjectDir === '白兰树' ? 'white-champaca' : 'hawthorn';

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
  source_fidelity: ['来源保真', 'image'],
  track_context: ['轨道上下文', 'account_tree'],
  intent: ['镜头意图', 'fact_check'],
  scene_type: ['分镜类型', 'view_timeline'],
  motion_plan: ['动作时间线', 'auto_awesome_motion'],
  visual_anchors: ['视觉锚点', 'preview'],
  subject_motion: ['主体运动', 'auto_awesome_motion'],
  camera_motion: ['镜头运动', 'movie_filter'],
  style_continuity: ['风格一致', 'palette'],
  asset_continuity: ['资产一致', 'hub'],
  audio_sync: ['音频节奏', 'graphic_eq'],
  negative_rules: ['避免事项', 'block'],
};

const snapshotPath = path.join(harnessRoot, 'output', subjectDir, 'walking-skeleton-snapshot.json');
const runDir = path.join(harnessRoot, 'output', subjectDir, 'text-model-runs', runId);

const snapshot = JSON.parse(await readFile(snapshotPath, 'utf8'));
const manifest = JSON.parse(await readFile(path.join(runDir, 'manifest.json'), 'utf8'));
const trackPlans = JSON.parse(await readFile(path.join(runDir, 'track-prompt-plans.result.json'), 'utf8'));
const promptDrafts = JSON.parse(await readFile(path.join(runDir, 'prompt-drafts.result.json'), 'utf8'));
const validationReport = JSON.parse(await readFile(path.join(runDir, 'validation-report.json'), 'utf8'));

const previewData = buildPreviewData({ snapshot, manifest, trackPlans, promptDrafts, validationReport, subjectDir, subjectSlug, runId });
const file = `// Generated from Gemini live-full text model run. Do not edit by hand; run \`npm run build:gemini-preview\` in mvp-harness.\n\nexport const geminiLivePreviewData = ${JSON.stringify(previewData, null, 2)};\n`;

await writeFile(path.join(prototypeRoot, 'src', 'geminiLivePreviewData.js'), file, 'utf8');
console.log(`Wrote ${path.relative(repoRoot, path.join(prototypeRoot, 'src', 'geminiLivePreviewData.js'))}`);

function buildPreviewData({ snapshot, manifest, trackPlans, promptDrafts, validationReport, subjectDir, subjectSlug, runId }) {
  const imported = snapshot.import;
  const trackPlanByTrackId = new Map(trackPlans.items.map((plan) => [plan.trackId, plan]));
  const promptBySceneId = new Map(promptDrafts.items.map((prompt) => [prompt.sceneId, prompt]));
  const validationBySceneId = new Map(validationReport.promptDrafts.map((item) => [item.sceneId, item]));
  const validationByTrackId = new Map(validationReport.trackPromptPlans.map((item) => [item.trackId, item]));

  const tracks = {};
  for (const track of [...imported.tracks].sort((a, b) => a.order - b.order)) {
    const plan = trackPlanByTrackId.get(track.id);
    const validation = validationByTrackId.get(track.id);
    const scenes = imported.scenes
      .filter((scene) => scene.trackId === track.id)
      .sort((a, b) => a.order - b.order)
      .map((scene) => buildScene({ scene, track, plan, prompt: promptBySceneId.get(scene.id), validation: validationBySceneId.get(scene.id), subjectSlug }));

    tracks[track.trackType] = {
      id: track.id,
      trackType: track.trackType,
      label: track.name,
      sceneCount: scenes.length,
      validatedScenes: scenes.filter((scene) => scene.validationStatus === 'validated').length,
      modelUsed: plan?.modelUsed ?? manifest.provider.modelName,
      generatedBy: plan?.generatedBy ?? manifest.provider.providerId,
      validationStatus: validation?.status ?? 'unknown',
      attempts: validation?.attempts?.length ?? 0,
      summary: plan?.trackSummary ?? '',
      arc: normalizeList(plan?.narrativeOrKnowledgeArc),
      globalStyleNotes: normalizeList(plan?.globalStyleNotes),
      continuityNotes: normalizeList(plan?.continuityNotes),
      consistencyHints: normalizeList(plan?.consistencyHints),
      scenes,
    };
  }

  return {
    schemaVersion: 'gemini-live-preview/v1',
    subjectName: subjectDir,
    projectTitle: `${imported.project.title}绘本视频`,
    runId,
    runMode: manifest.mode,
    generatedAt: manifest.generatedAt,
    provider: manifest.provider,
    counts: manifest.counts,
    outputDir: `mvp-harness/output/${subjectDir}/text-model-runs/${runId}`,
    validationSummary: {
      trackPromptPlans: validationReport.trackPromptPlans.map((item) => compactValidation(item)),
      promptDrafts: validationReport.promptDrafts.map((item) => compactValidation(item)),
      retryPromptDrafts: validationReport.promptDrafts.filter((item) => item.attempts.length > 1).map((item) => item.label),
    },
    tracks,
  };
}

function buildScene({ scene, track, plan, prompt, validation, subjectSlug }) {
  const pagePlan = plan?.pagePlans?.find((item) => item.sceneId === scene.id) ?? prompt?.display ?? {};
  const promptBlocks = (prompt?.blocks ?? []).map((block) => {
    const meta = promptBlockLabels[block.id] ?? [block.label || block.id, 'notes'];
    return {
      id: block.id,
      label: meta[0],
      icon: meta[1],
      text: block.text,
    };
  });

  return {
    id: scene.id,
    trackId: track.id,
    trackType: track.trackType,
    number: String(scene.order).padStart(2, '0'),
    title: pagePlan.sceneDisplayName ?? scene.title,
    summary: pagePlan.sceneOneLineSummary ?? summarizeText(scene.scriptText, 52),
    sourceTextSummary: pagePlan.sourceTextSummary ?? summarizeText(scene.scriptText, 64),
    visualBrief: pagePlan.visualBrief ?? summarizeText(scene.visualIntent, 80),
    text: scene.scriptText,
    imagePrompt: scene.visualIntent,
    image: `/assets/harness/${subjectSlug}/${track.trackType}/${scene.sourcePage.image}`,
    imageFile: scene.sourcePage.image,
    audioFile: scene.sourcePage.audio,
    sceneTypeId: prompt?.sceneTypeId ?? pagePlan.suggestedSceneType ?? pagePlan.recommendedSceneType ?? 'custom_basic',
    sceneTypeLabel: prompt?.sceneTypeLabel ?? pagePlan.sceneTypeLabel ?? sceneTypeLabelById[prompt?.sceneTypeId] ?? '普通镜头',
    knowledgePoint: pagePlan.knowledgePoint ?? null,
    storyBeat: pagePlan.storyBeat ?? null,
    shotGoal: pagePlan.shotGoal ?? '',
    reviewFocus: normalizeList(pagePlan.reviewFocus),
    riskNotes: normalizeList(prompt?.riskNotes ?? pagePlan.riskNotes),
    validationHints: normalizeList(prompt?.validationHints),
    motionIntent: prompt?.motionIntent ?? pagePlan.motionIntent ?? null,
    motionPlan: prompt?.motionPlan ?? [],
    durationSeconds: prompt?.durationSeconds ?? prompt?.videoParams?.durationSeconds ?? 8,
    aspectRatio: prompt?.aspectRatio ?? prompt?.videoParams?.aspectRatio ?? '9:16',
    videoParams: prompt?.videoParams ?? {},
    sourceRefs: prompt?.sourceRefs ?? {},
    promptDraftId: prompt?.id ?? null,
    generatedBy: prompt?.generatedBy ?? 'gemini',
    modelUsed: prompt?.modelUsed ?? 'gemini-3.1-pro-preview',
    positivePrompt: prompt?.positivePrompt ?? '',
    negativePrompt: prompt?.negativePrompt ?? '',
    promptBlocks,
    validationStatus: validation?.status ?? 'missing',
    attempts: validation?.attempts?.length ?? 0,
    attemptErrors: (validation?.attempts ?? []).flatMap((attempt) => attempt.validation?.errors ?? []),
  };
}

function compactValidation(item) {
  return {
    label: item.label,
    status: item.status,
    attempts: item.attempts.length,
    errors: item.validation.errors,
    warnings: item.validation.warnings,
  };
}

function normalizeList(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value.map((item) => String(item)).filter(Boolean);
  return String(value).split(/\n|；|;/).map((item) => item.trim()).filter(Boolean);
}

function summarizeText(text, limit) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  return clean.length > limit ? `${clean.slice(0, limit)}...` : clean;
}
