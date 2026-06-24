import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { importPictureBookPackage } from './picturebookImporter.mjs';
import { compactSlug } from './ids.mjs';
import { GeminiTextProvider } from './geminiTextProvider.mjs';
import { buildRepairMessages } from './textModelValidation.mjs';
import {
  buildStoryKeyframeBriefMessages,
  buildStoryKeyframeBriefRequest,
  normalizeStoryKeyframeBrief,
  validateStoryKeyframeBrief,
} from './storyKeyframeContract.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const harnessRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(harnessRoot, '..');
const defaultSubjectPath = path.join(repoRoot, 'docs/绘本样例/植物/树木与灌木/山楂树');
const defaultTextRunPath = path.join(harnessRoot, 'output/山楂树/text-model-runs/live-full-hawthorn-motion-v1');
const defaultCredentialPath = path.join(repoRoot, 'key文件/gemini-for-content-06b2e1b3159e.json');

const options = parseArgs(process.argv.slice(2));
const provider = new GeminiTextProvider({
  credentialPath: options.credentialPath,
  modelName: options.modelName,
  location: options.location,
});
const providerDescription = options.live ? await provider.describe() : {
  providerId: 'gemini',
  modelName: options.modelName,
  authType: 'dry_run',
  backend: 'none',
  location: options.location,
};

for (const subjectPath of options.subjectPaths) {
  await runSubject(subjectPath);
}

async function runSubject(subjectPath) {
  const imported = await importPictureBookPackage(subjectPath, { aspectRatio: options.aspectRatio });
  if (imported.importReport.status === 'blocked') {
    throw new Error(`Import blocked for ${subjectPath}: ${JSON.stringify(imported.importReport.blockers)}`);
  }

  const subjectName = imported.project.title;
  const runDir = path.join(options.outRoot, subjectName, 'story-keyframe-runs', options.runId);
  const rawDir = path.join(runDir, 'raw');
  await mkdir(rawDir, { recursive: true });

  const textRun = await readTextRun(options.textRunPath);
  const track = imported.tracks.find((item) => item.trackType === 'story');
  if (!track) throw new Error('No story track found in imported package.');

  const storyScenes = imported.scenes
    .filter((scene) => scene.trackId === track.id)
    .sort((a, b) => a.order - b.order);
  const currentScene = storyScenes.find((scene) => scene.id === options.sceneId || `story_${String(scene.order).padStart(2, '0')}` === options.sceneId);
  if (!currentScene) throw new Error(`Scene not found: ${options.sceneId}`);

  const naturalNextScene = storyScenes.find((scene) => scene.order === currentScene.order + 1);
  if (!naturalNextScene && !options.allowFinalScene) throw new Error(`Scene ${currentScene.id} has no next story scene.`);
  const isFinalScene = !naturalNextScene;
  const nextScene = naturalNextScene ?? currentScene;

  const trackPromptPlan = findTrackPromptPlan(textRun.trackPromptPlans.items, track);
  const currentPagePlan = findPagePlan(trackPromptPlan, currentScene);
  const nextPagePlan = naturalNextScene ? findPagePlan(trackPromptPlan, naturalNextScene) : currentPagePlan;
  const currentPromptDraft = findPromptDraft(textRun.promptDrafts.items, currentScene);

  const currentAsset = imported.assets.find((asset) => asset.id === currentScene.referenceImageAssetId);
  const nextAsset = naturalNextScene
    ? imported.assets.find((asset) => asset.id === naturalNextScene.referenceImageAssetId)
    : currentAsset;

  const request = buildStoryKeyframeBriefRequest({
    project: imported.project,
    track,
    currentScene,
    nextScene,
    currentAsset,
    nextAsset,
    trackPromptPlan,
    currentPagePlan,
    nextPagePlan,
    currentPromptDraft,
    modelConfig: {
      modelName: options.modelName,
      temperature: options.temperature,
    },
  });
  if (isFinalScene) applyFinalScenePolicy(request);
  if (options.constraintText) applyConstraintText(request, options.constraintText);
  request.globalStoryContext.trackPromptPlanId = trackPromptPlan?.id ?? trackPromptPlan?.trackPromptPlanId ?? null;

  const messages = buildStoryKeyframeBriefMessages(request);
  const task = await executeJsonTask({
    provider,
    live: options.live,
    request,
    messages,
    label: `story-keyframe-${String(currentScene.order).padStart(2, '0')}`,
    rawDir,
    repairAttempts: options.repairAttempts,
  });

  const validationReport = {
    schemaVersion: 'story-keyframe-validation-report/v1',
    generatedAt: new Date().toISOString(),
    mode: options.live ? 'live' : 'dry_run',
    tasks: [toValidationSummary(task)],
  };

  const resultItems = task.normalized ? [task.normalized] : [];
  const manifest = {
    schemaVersion: 'story-keyframe-run/v1',
    generatedAt: validationReport.generatedAt,
    runId: options.runId,
    mode: options.live ? 'live' : 'dry_run',
    subjectName,
    inputPath: path.relative(repoRoot, subjectPath),
    textRunPath: path.relative(repoRoot, options.textRunPath),
    provider: providerDescription,
    note: options.live
      ? 'Live run called Gemini for StoryKeyframeBrief. Local credentials are not written to artifacts.'
      : 'Dry run generated StoryKeyframeBrief request payload only. It did not load credentials or call Gemini.',
    scene: {
      sceneId: currentScene.id,
      order: currentScene.order,
      title: currentPagePlan?.sceneDisplayName ?? currentScene.title,
      nextSceneId: naturalNextScene?.id ?? null,
      nextOrder: naturalNextScene?.order ?? null,
      nextTitle: naturalNextScene ? (nextPagePlan?.sceneDisplayName ?? naturalNextScene.title) : null,
      finalScene: isFinalScene,
    },
    counts: {
      tasks: 1,
      validatedStoryKeyframeBriefs: resultItems.length,
      failedStoryKeyframeBriefs: task.status === 'failed_validation' ? 1 : 0,
      dryRunStoryKeyframeBriefs: task.status === 'dry_run' ? 1 : 0,
    },
    files: {
      storyKeyframeBriefs: 'story-keyframe-briefs.result.json',
      validationReport: 'validation-report.json',
      rawDir: 'raw/',
    },
  };

  await writeJson(path.join(runDir, 'manifest.json'), manifest);
  await writeJson(path.join(runDir, 'story-keyframe-briefs.result.json'), {
    schemaVersion: 'story-keyframe-briefs-result-bundle/v1',
    generatedAt: validationReport.generatedAt,
    items: resultItems,
  });
  await writeJson(path.join(runDir, 'validation-report.json'), validationReport);
  console.log(formatSummary({ subjectName, runDir, manifest }));
}

async function executeJsonTask({ provider, live, request, messages, label, rawDir, repairAttempts }) {
  const requestFile = path.join(rawDir, `${label}.request.json`);
  await writeJson(requestFile, { request, messages });

  if (!live) {
    return {
      label,
      requestId: request.requestId,
      status: 'dry_run',
      requestFile,
      attempts: [],
      validation: { ok: false, errors: ['dry_run: model was not called'], warnings: [] },
      normalized: null,
    };
  }

  const attempts = [];
  let messagesForAttempt = messages;
  let lastValidation = null;
  let lastResult = null;
  const maxAttempts = 1 + repairAttempts;

  for (let attemptIndex = 1; attemptIndex <= maxAttempts; attemptIndex += 1) {
    const attemptLabel = attemptIndex === 1 ? label : `${label}-repair-${attemptIndex - 1}`;
    if (attemptIndex > 1) {
      await writeJson(path.join(rawDir, `${attemptLabel}.request.json`), { request, messages: messagesForAttempt });
    }

    const result = await provider.generateJson({
      messages: messagesForAttempt,
      modelName: request.modelName,
      temperature: request.modelConfig.temperature,
      requestLabel: attemptLabel,
    });
    await writeJson(path.join(rawDir, `${attemptLabel}.raw.json`), {
      providerId: result.providerId,
      modelName: result.modelName,
      backend: result.backend,
      requestLabel: result.requestLabel,
      startedAt: result.startedAt,
      completedAt: result.completedAt,
      responseMeta: result.responseMeta,
      text: result.text,
      parseError: result.parseError,
      raw: result.raw,
    });

    const validation = result.parseError
      ? { ok: false, errors: [result.parseError], warnings: [] }
      : validateStoryKeyframeBrief(result.parsed, request);

    attempts.push({
      attempt: attemptIndex,
      requestLabel: attemptLabel,
      rawFile: path.join(rawDir, `${attemptLabel}.raw.json`),
      parseOk: !result.parseError,
      validation,
    });
    lastValidation = validation;
    lastResult = result;

    if (validation.ok) {
      const normalized = normalizeStoryKeyframeBrief(result.parsed, request, {
        providerId: 'gemini',
        modelName: request.modelName,
        createdAt: new Date().toISOString(),
      });
      await writeJson(path.join(rawDir, `${attemptLabel}.parsed.json`), result.parsed);
      return {
        label,
        requestId: request.requestId,
        status: 'validated',
        requestFile,
        attempts,
        validation,
        parsed: result.parsed,
        normalized,
      };
    }

    if (attemptIndex < maxAttempts) {
      messagesForAttempt = buildRepairMessages({
        taskLabel: label,
        originalMessages: messages,
        rawText: result.text,
        validationErrors: validation.errors,
        outputSchema: request.outputSchema,
      });
    }
  }

  return {
    label,
    requestId: request.requestId,
    status: 'failed_validation',
    requestFile,
    attempts,
    validation: lastValidation,
    parsed: lastResult?.parsed ?? null,
    normalized: null,
  };
}

function parseArgs(argv) {
  const options = {
    live: false,
    outRoot: path.join(harnessRoot, 'output'),
    textRunPath: defaultTextRunPath,
    credentialPath: defaultCredentialPath,
    modelName: process.env.TEXT_MODEL_PLAN_MODEL || 'gemini-3.1-pro-preview',
    location: process.env.GOOGLE_CLOUD_LOCATION || process.env.VERTEX_LOCATION || process.env.GEMINI_VERTEX_LOCATION || 'global',
    sceneId: 'scene_fb666028ee25',
    allowFinalScene: false,
    constraintText: '',
    repairAttempts: 1,
    temperature: 0.25,
    aspectRatio: '9:16',
    runId: new Date().toISOString().replace(/[:.]/g, '-'),
    subjectPaths: [],
  };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--live') options.live = true;
    else if (arg === '--dry-run') options.live = false;
    else if (arg === '--out') options.outRoot = path.resolve(argv[++index]);
    else if (arg === '--text-run') options.textRunPath = path.resolve(argv[++index]);
    else if (arg === '--credential') options.credentialPath = path.resolve(argv[++index]);
    else if (arg === '--model') options.modelName = argv[++index];
    else if (arg === '--location') options.location = argv[++index];
    else if (arg === '--scene-id') options.sceneId = argv[++index];
    else if (arg === '--allow-final-scene') options.allowFinalScene = true;
    else if (arg === '--constraint-text') options.constraintText = argv[++index];
    else if (arg === '--repair-attempts') options.repairAttempts = Number(argv[++index]);
    else if (arg === '--temperature') options.temperature = Number(argv[++index]);
    else if (arg === '--aspect-ratio') options.aspectRatio = argv[++index];
    else if (arg === '--run-id') options.runId = argv[++index];
    else if (arg.startsWith('--')) throw new Error(`Unknown option ${arg}`);
    else options.subjectPaths.push(path.resolve(process.cwd(), arg));
  }

  if (!Number.isFinite(options.repairAttempts)) options.repairAttempts = 1;
  if (!Number.isFinite(options.temperature)) options.temperature = 0.25;
  if (options.subjectPaths.length === 0) options.subjectPaths = [defaultSubjectPath];
  return options;
}

function applyConstraintText(request, constraintText) {
  request.extraConstraint = {
    instruction: constraintText,
  };
  request.tailFramePolicy.mustDo = [
    ...request.tailFramePolicy.mustDo,
    constraintText,
  ];
}

function applyFinalScenePolicy(request) {
  request.finalScene = {
    isFinalScene: true,
    instruction: '这是故事视频最后一场。nextScene 只是为了保持契约结构的自引用占位；尾帧应完成故事收束，不需要引出新的下一场景。',
  };
  request.tailFramePolicy.endFrameRole = '当前场景尾帧：应表现最后一个故事片段完成后的温暖收束状态。';
  request.tailFramePolicy.nextFrameRole = '没有真实下一场景；nextScene 为当前场景自引用占位，只用于说明这是最终收束。';
  request.tailFramePolicy.mustDo = [
    ...request.tailFramePolicy.mustDo,
    '这是最后一场，尾帧必须完成故事收束，不要制造新的悬念或引出未定义场景。',
    'transitionCheck 应说明当前片段如何自然结束整条故事视频。',
  ];
  request.tailFramePolicy.mustNotDo = [
    ...request.tailFramePolicy.mustNotDo,
    '不要在最后一场尾帧中引入新的剧情冲突。',
  ];
}

async function readTextRun(textRunPath) {
  return {
    trackPromptPlans: await readJson(path.join(textRunPath, 'track-prompt-plans.result.json')),
    promptDrafts: await readJson(path.join(textRunPath, 'prompt-drafts.result.json')),
  };
}

function findTrackPromptPlan(items, track) {
  const item = items.find((plan) => plan.trackId === track.id || plan.trackType === track.trackType);
  if (!item) throw new Error(`No track prompt plan found for ${track.trackType}`);
  return item;
}

function findPagePlan(trackPromptPlan, scene) {
  const pagePlan = (trackPromptPlan.pagePlans ?? []).find((item) => item.sceneId === scene.id || item.order === scene.order);
  if (!pagePlan) throw new Error(`No page plan found for scene ${scene.id}`);
  return pagePlan;
}

function findPromptDraft(items, scene) {
  const promptDraft = items.find((item) => item.sceneId === scene.id);
  if (!promptDraft) throw new Error(`No prompt draft found for scene ${scene.id}`);
  return promptDraft;
}

async function readJson(file) {
  return JSON.parse(await readFile(file, 'utf8'));
}

async function writeJson(file, value) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
}

function toValidationSummary(task) {
  return {
    label: task.label,
    requestId: task.requestId,
    status: task.status,
    validation: task.validation,
    attempts: task.attempts.map((attempt) => ({
      attempt: attempt.attempt,
      requestLabel: attempt.requestLabel,
      parseOk: attempt.parseOk,
      validation: attempt.validation,
    })),
  };
}

function formatSummary({ subjectName, runDir, manifest }) {
  return [
    `SUBJECT ${subjectName}`,
    `  mode=${manifest.mode} provider=${manifest.provider.providerId} model=${manifest.provider.modelName} auth=${manifest.provider.authType}`,
    `  scene=${manifest.scene.sceneId} -> next=${manifest.scene.nextSceneId}`,
    `  validatedStoryKeyframeBriefs=${manifest.counts.validatedStoryKeyframeBriefs} failedStoryKeyframeBriefs=${manifest.counts.failedStoryKeyframeBriefs}`,
    `  output=${path.relative(repoRoot, runDir)}`,
  ].join('\n');
}
