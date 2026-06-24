import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { importPictureBookPackage } from './picturebookImporter.mjs';
import { compilePromptProtocol } from './promptCompiler.mjs';
import { compactSlug } from './ids.mjs';
import {
  buildPromptDraftGenerationRequest,
  buildPromptDraftMessages,
  buildTrackPromptPlanGenerationRequest,
  buildTrackPromptPlanMessages,
  defaultTextModelConfig,
} from './textModelContract.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');
const harnessRoot = path.resolve(__dirname, '..');

const defaultSubjects = [
  path.join(repoRoot, 'docs/绘本样例/植物/树木与灌木/山楂树'),
  path.join(repoRoot, 'docs/绘本样例/植物/树木与灌木/白兰树'),
];

const args = process.argv.slice(2);
const outIndex = args.indexOf('--out');
const providerIndex = args.indexOf('--provider');
const modelIndex = args.indexOf('--model');
const outRoot = outIndex >= 0 ? path.resolve(args[outIndex + 1]) : path.join(harnessRoot, 'output');
const modelConfig = {
  ...defaultTextModelConfig,
  providerId: providerIndex >= 0 ? args[providerIndex + 1] : defaultTextModelConfig.providerId,
  modelName: modelIndex >= 0 ? args[modelIndex + 1] : defaultTextModelConfig.modelName,
};
const subjectArgs = args.filter((arg, index) => {
  if (['--out', '--provider', '--model'].includes(arg)) return false;
  if (['--out', '--provider', '--model'].includes(args[index - 1])) return false;
  return true;
});
const subjectPaths = subjectArgs.length > 0 ? subjectArgs.map((item) => path.resolve(process.cwd(), item)) : defaultSubjects;
const now = new Date().toISOString();

for (const subjectPath of subjectPaths) {
  const imported = await importPictureBookPackage(subjectPath, { aspectRatio: '9:16' });
  const promptProtocol = imported.project
    ? compilePromptProtocol(imported, { confirmDrafts: false, now })
    : { projectStyleProfile: null, trackSourceCorpora: [], consistencyCandidates: [], sceneContexts: [] };

  const trackPromptPlanTasks = promptProtocol.trackSourceCorpora.map((corpus) => {
    const request = buildTrackPromptPlanGenerationRequest({
      importResult: imported,
      corpus,
      projectStyleProfile: promptProtocol.projectStyleProfile,
      consistencyCandidates: promptProtocol.consistencyCandidates,
      modelConfig,
    });
    return {
      requestId: request.requestId,
      taskType: request.taskType,
      trackId: request.trackSourceCorpus.trackId,
      trackType: request.trackSourceCorpus.trackType,
      modelName: request.modelName,
      request,
      messages: buildTrackPromptPlanMessages(request),
    };
  });

  const promptDraftTasks = promptProtocol.sceneContexts.map((sceneContext) => {
    const request = buildPromptDraftGenerationRequest({ sceneContext, modelConfig });
    return {
      requestId: request.requestId,
      taskType: request.taskType,
      sceneId: request.scene.sceneId,
      trackId: request.track.trackId,
      sceneType: request.sceneTypeRuleSnapshot.sceneTypeId,
      modelName: request.modelName,
      request,
      messages: buildPromptDraftMessages(request),
    };
  });

  const subjectName = imported.project?.title ?? path.basename(subjectPath);
  const outputDir = path.join(outRoot, compactSlug(subjectName));
  await mkdir(outputDir, { recursive: true });
  const outputFile = path.join(outputDir, 'text-model-requests.json');
  const bundle = {
    schemaVersion: 'text-model-request-bundle/v1',
    generatedAt: now,
    inputPath: subjectPath,
    providerId: modelConfig.providerId,
    modelName: modelConfig.modelName,
    note: 'This bundle contains real TextModelProvider request payloads and prompt messages. It does not call a model API.',
    counts: {
      tracks: imported.tracks.length,
      scenes: imported.scenes.length,
      trackPromptPlanTasks: trackPromptPlanTasks.length,
      promptDraftTasks: promptDraftTasks.length,
    },
    trackPromptPlanTasks,
    promptDraftTasks,
  };
  await writeFile(outputFile, JSON.stringify(bundle, null, 2), 'utf8');
  console.log(formatSummary({ subjectName, bundle, outputFile }));
}

function formatSummary({ subjectName, bundle, outputFile }) {
  return [
    `SUBJECT ${subjectName}`,
    `  provider=${bundle.providerId} model=${bundle.modelName}`,
    `  trackPromptPlanTasks=${bundle.counts.trackPromptPlanTasks} promptDraftTasks=${bundle.counts.promptDraftTasks}`,
    `  output=${path.relative(repoRoot, outputFile)}`,
  ].join('\n');
}
