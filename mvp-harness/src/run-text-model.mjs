import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { importPictureBookPackage } from './picturebookImporter.mjs';
import {
  buildConsistencyCandidates,
  buildProjectStyleProfile,
  buildSceneContext,
  buildTrackSourceCorpora,
} from './promptCompiler.mjs';
import { compactSlug } from './ids.mjs';
import {
  buildPromptDraftGenerationRequest,
  buildPromptDraftMessages,
  buildTrackPromptPlanGenerationRequest,
  buildTrackPromptPlanMessages,
  defaultTextModelConfig,
} from './textModelContract.mjs';
import { GeminiTextProvider } from './geminiTextProvider.mjs';
import {
  buildRepairMessages,
  normalizePromptDraftResult,
  normalizeTrackPromptPlanResult,
  validatePromptDraftResult,
  validateTrackPromptPlanResult,
} from './textModelValidation.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');
const harnessRoot = path.resolve(__dirname, '..');
const defaultCredentialPath = path.join(repoRoot, 'key文件/gemini-for-content-06b2e1b3159e.json');
const defaultSubjects = [
  path.join(repoRoot, 'docs/绘本样例/植物/树木与灌木/山楂树'),
  path.join(repoRoot, 'docs/绘本样例/植物/树木与灌木/白兰树'),
];

const options = parseArgs(process.argv.slice(2));
const now = new Date().toISOString();
const provider = new GeminiTextProvider({
  credentialPath: options.credentialPath,
  modelName: options.modelName,
  location: options.location,
});
const providerDescription = options.live ? await provider.describe() : {
  providerId: 'gemini',
  modelName: options.modelName,
  authType: 'not_loaded_in_dry_run',
  backend: 'dry_run',
  location: options.location,
};

for (const subjectPath of options.subjectPaths) {
  const imported = await importPictureBookPackage(subjectPath, { aspectRatio: '9:16' });
  const subjectName = imported.project?.title ?? path.basename(subjectPath);
  const runDir = path.join(options.outRoot, compactSlug(subjectName), 'text-model-runs', options.runId);
  const rawDir = path.join(runDir, 'raw');
  await mkdir(rawDir, { recursive: true });

  const projectStyleProfile = buildProjectStyleProfile(imported);
  const trackSourceCorpora = filterCorpora(buildTrackSourceCorpora(imported), options);
  const modelConfig = {
    ...defaultTextModelConfig,
    providerId: 'gemini',
    modelName: options.modelName,
    temperature: options.temperature,
  };

  const trackPromptPlanTasks = [];
  const promptDraftTasks = [];
  const normalizedPlans = [];
  const normalizedDrafts = [];
  const validationReport = {
    schemaVersion: 'text-model-validation-report/v1',
    generatedAt: now,
    subjectName,
    mode: options.live ? 'live' : 'dry_run',
    modelName: options.modelName,
    trackPromptPlans: [],
    promptDrafts: [],
  };

  for (const corpus of trackSourceCorpora) {
    const request = buildTrackPromptPlanGenerationRequest({
      importResult: imported,
      corpus,
      projectStyleProfile,
      consistencyCandidates: [],
      confirmedConsistencyAssets: [],
      modelConfig,
    });
    const label = `track-plan-${corpus.trackType}`;
    const messages = buildTrackPromptPlanMessages(request);
    const task = await executeJsonTask({
      provider,
      live: options.live,
      request,
      messages,
      label,
      rawDir,
      repairAttempts: options.repairAttempts,
      validator: validateTrackPromptPlanResult,
      normalizer: normalizeTrackPromptPlanResult,
      normalizerMeta: { providerId: 'gemini', modelName: options.modelName, createdAt: now },
    });
    trackPromptPlanTasks.push(toTaskSummary(task, { taskType: request.taskType, trackId: corpus.trackId, trackType: corpus.trackType }));
    validationReport.trackPromptPlans.push(toValidationSummary(task, { taskType: request.taskType, trackId: corpus.trackId, trackType: corpus.trackType }));
    if (task.normalized) normalizedPlans.push(task.normalized);
  }

  const plansByTrackId = new Map(normalizedPlans.map((plan) => [plan.trackId, plan]));
  const scenesForDrafts = selectScenes(imported.scenes, plansByTrackId, options);
  const sceneContexts = scenesForDrafts.map((scene) => buildSceneContext(
    imported,
    scene,
    projectStyleProfile,
    plansByTrackId.get(scene.trackId),
  ));
  const consistencyCandidates = buildConsistencyCandidates(sceneContexts, imported.project);

  if (options.live) {
    for (const sceneContext of sceneContexts) {
      sceneContext.consistencyAssets = [];
      sceneContext.consistencyCandidates = consistencyCandidates;
      const request = buildPromptDraftGenerationRequest({ sceneContext, modelConfig });
      const label = `prompt-${sceneContext.track.trackType}-scene-${String(sceneContext.scene.order).padStart(2, '0')}`;
      const messages = buildPromptDraftMessages(request);
      const task = await executeJsonTask({
        provider,
        live: options.live,
        request,
        messages,
        label,
        rawDir,
        repairAttempts: options.repairAttempts,
        validator: validatePromptDraftResult,
        normalizer: normalizePromptDraftResult,
        normalizerMeta: { providerId: 'gemini', modelName: options.modelName, createdAt: now },
      });
      promptDraftTasks.push(toTaskSummary(task, { taskType: request.taskType, trackId: request.track.trackId, sceneId: request.scene.sceneId }));
      validationReport.promptDrafts.push(toValidationSummary(task, { taskType: request.taskType, trackId: request.track.trackId, sceneId: request.scene.sceneId }));
      if (task.normalized) normalizedDrafts.push(task.normalized);
    }
  }

  const manifest = {
    schemaVersion: 'text-model-run/v1',
    generatedAt: now,
    runId: options.runId,
    mode: options.live ? 'live' : 'dry_run',
    subjectName,
    inputPath: path.relative(repoRoot, subjectPath),
    provider: providerDescription,
    note: options.live
      ? 'Live run called Gemini and saved raw model responses. Local credentials are not written to artifacts.'
      : 'Dry run generated request payloads only. It did not load credentials or call Gemini.',
    options: {
      trackType: options.trackType,
      limitScenes: options.limitScenes,
      repairAttempts: options.repairAttempts,
      location: options.location,
    },
    counts: {
      inputTracks: imported.tracks.length,
      inputScenes: imported.scenes.length,
      selectedTracks: trackSourceCorpora.length,
      selectedScenes: scenesForDrafts.length,
      validatedTrackPromptPlans: normalizedPlans.length,
      validatedPromptDrafts: normalizedDrafts.length,
      dryRunTrackPromptPlans: validationReport.trackPromptPlans.filter((item) => item.status === 'dry_run').length,
      dryRunPromptDrafts: validationReport.promptDrafts.filter((item) => item.status === 'dry_run').length,
      failedTrackPromptPlans: validationReport.trackPromptPlans.filter((item) => item.status === 'failed_validation').length,
      failedPromptDrafts: validationReport.promptDrafts.filter((item) => item.status === 'failed_validation').length,
    },
    files: {
      trackPromptPlans: 'track-prompt-plans.result.json',
      promptDrafts: 'prompt-drafts.result.json',
      validationReport: 'validation-report.json',
      rawDir: 'raw/',
    },
    trackPromptPlanTasks,
    promptDraftTasks,
  };

  await writeJson(path.join(runDir, 'manifest.json'), manifest);
  await writeJson(path.join(runDir, 'track-prompt-plans.result.json'), {
    schemaVersion: 'track-prompt-plans-result-bundle/v1',
    generatedAt: now,
    items: normalizedPlans,
  });
  await writeJson(path.join(runDir, 'prompt-drafts.result.json'), {
    schemaVersion: 'prompt-drafts-result-bundle/v1',
    generatedAt: now,
    items: normalizedDrafts,
  });
  await writeJson(path.join(runDir, 'validation-report.json'), validationReport);
  console.log(formatSummary({ subjectName, runDir, manifest }));
}

async function executeJsonTask({ provider, live, request, messages, label, rawDir, repairAttempts, validator, normalizer, normalizerMeta }) {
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
      : validator(result.parsed, request);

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
      const normalized = normalizer(result.parsed, request, normalizerMeta);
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
    credentialPath: defaultCredentialPath,
    modelName: process.env.TEXT_MODEL_PLAN_MODEL || 'gemini-3.1-pro-preview',
    location: process.env.GOOGLE_CLOUD_LOCATION || process.env.VERTEX_LOCATION || process.env.GEMINI_VERTEX_LOCATION || 'global',
    limitScenes: null,
    trackType: null,
    repairAttempts: 1,
    temperature: 0.35,
    runId: new Date().toISOString().replace(/[:.]/g, '-'),
    subjectPaths: [],
  };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--live') options.live = true;
    else if (arg === '--dry-run') options.live = false;
    else if (arg === '--out') options.outRoot = path.resolve(argv[++index]);
    else if (arg === '--credential') options.credentialPath = path.resolve(argv[++index]);
    else if (arg === '--model') options.modelName = argv[++index];
    else if (arg === '--location') options.location = argv[++index];
    else if (arg === '--limit-scenes') options.limitScenes = Number(argv[++index]);
    else if (arg === '--track-type') options.trackType = argv[++index];
    else if (arg === '--repair-attempts') options.repairAttempts = Number(argv[++index]);
    else if (arg === '--temperature') options.temperature = Number(argv[++index]);
    else if (arg === '--run-id') options.runId = argv[++index];
    else if (arg.startsWith('--')) throw new Error(`Unknown option ${arg}`);
    else options.subjectPaths.push(path.resolve(process.cwd(), arg));
  }

  if (!Number.isFinite(options.limitScenes)) options.limitScenes = null;
  if (!Number.isFinite(options.repairAttempts)) options.repairAttempts = 1;
  if (!Number.isFinite(options.temperature)) options.temperature = 0.35;
  if (options.subjectPaths.length === 0) options.subjectPaths = defaultSubjects;
  return options;
}

function filterCorpora(corpora, options) {
  return corpora.filter((corpus) => !options.trackType || corpus.trackType === options.trackType);
}

function selectScenes(scenes, plansByTrackId, options) {
  const selected = scenes
    .filter((scene) => plansByTrackId.has(scene.trackId))
    .filter((scene) => !options.trackType || plansByTrackId.get(scene.trackId)?.trackType === options.trackType)
    .sort((a, b) => a.trackId.localeCompare(b.trackId) || a.order - b.order);
  return options.limitScenes ? selected.slice(0, options.limitScenes) : selected;
}

function toTaskSummary(task, extra) {
  return {
    label: task.label,
    requestId: task.requestId,
    status: task.status,
    attempts: task.attempts.length,
    ...extra,
  };
}

function toValidationSummary(task, extra) {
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
    ...extra,
  };
}

async function writeJson(file, value) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
}

function formatSummary({ subjectName, runDir, manifest }) {
  return [
    `SUBJECT ${subjectName}`,
    `  mode=${manifest.mode} provider=${manifest.provider.providerId} model=${manifest.provider.modelName} auth=${manifest.provider.authType}`,
    `  selectedTracks=${manifest.counts.selectedTracks} selectedScenes=${manifest.counts.selectedScenes}`,
    `  validatedTrackPromptPlans=${manifest.counts.validatedTrackPromptPlans} failedTrackPromptPlans=${manifest.counts.failedTrackPromptPlans}`,
    `  validatedPromptDrafts=${manifest.counts.validatedPromptDrafts} failedPromptDrafts=${manifest.counts.failedPromptDrafts}`,
    `  output=${path.relative(repoRoot, runDir)}`,
  ].join('\n');
}
