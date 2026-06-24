import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { importPictureBookPackage } from './picturebookImporter.mjs';
import { compilePromptProtocol } from './promptCompiler.mjs';
import { buildMockVideoGeneration } from './mockVideoProvider.mjs';
import { compactSlug } from './ids.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');
const harnessRoot = path.resolve(__dirname, '..');

const defaultSubjects = [
  path.join(repoRoot, 'docs/绘本样例/植物/树木与灌木/山楂树'),
  path.join(repoRoot, 'docs/绘本样例/植物/树木与灌木/白兰树'),
];

const args = process.argv.slice(2);
const confirmDrafts = args.includes('--confirm-mock');
const outIndex = args.indexOf('--out');
const outRoot = outIndex >= 0 ? path.resolve(args[outIndex + 1]) : path.join(harnessRoot, 'output');
const subjectArgs = args.filter((arg, index) => {
  if (arg === '--confirm-mock' || arg === '--out') return false;
  if (args[index - 1] === '--out') return false;
  return true;
});
const subjectPaths = subjectArgs.length > 0 ? subjectArgs.map((item) => path.resolve(process.cwd(), item)) : defaultSubjects;
const now = new Date().toISOString();
let blockedCount = 0;

for (const subjectPath of subjectPaths) {
  const imported = await importPictureBookPackage(subjectPath, { aspectRatio: '9:16' });
  const promptProtocol = imported.project
    ? compilePromptProtocol(imported, { confirmDrafts, now })
    : { projectStyleProfile: null, trackSourceCorpora: [], trackPromptPlans: [], consistencyCandidates: [], sceneContexts: [], promptDrafts: [] };
  const generation = confirmDrafts
    ? buildMockVideoGeneration(promptProtocol, { now })
    : { provider: 'mock-video-provider', status: 'skipped_prompt_not_confirmed', videoGenerationRequests: [], generationJobs: [], clipCandidates: [] };

  const snapshot = {
    schemaVersion: 'picturebook-video-mvp-harness/v0',
    generatedAt: now,
    inputPath: subjectPath,
    confirmDrafts,
    import: imported,
    promptProtocol,
    generation,
    checks: buildChecks(imported, promptProtocol, generation),
  };

  const subjectName = imported.project?.title ?? path.basename(subjectPath);
  const outputDir = path.join(outRoot, compactSlug(subjectName));
  await mkdir(outputDir, { recursive: true });
  const outputFile = path.join(outputDir, 'walking-skeleton-snapshot.json');
  await writeFile(outputFile, JSON.stringify(snapshot, null, 2), 'utf8');

  const blockers = imported.importReport.blockers.length;
  blockedCount += blockers;
  console.log(formatSummary({ subjectName, imported, promptProtocol, generation, outputFile }));
}

if (blockedCount > 0) process.exitCode = 1;

function buildChecks(imported, promptProtocol, generation) {
  return {
    importReady: imported.importReport.status === 'ready',
    sceneCountMatchesPromptDrafts: imported.scenes.length === promptProtocol.promptDrafts.length,
    trackCountMatchesPromptPlans: imported.tracks.length === promptProtocol.trackPromptPlans.length,
    everyPromptDraftHasTrackPromptPlan: promptProtocol.promptDrafts.every((item) => Boolean(item.trackPromptPlanId)),
    everyPagePlanHasDisplayFields: promptProtocol.trackPromptPlans.every((plan) => (plan.pagePlans ?? []).every((pagePlan) => (
      pagePlan.sceneDisplayName
      && pagePlan.sceneOneLineSummary
      && pagePlan.sourceTextSummary
      && pagePlan.visualBrief
      && pagePlan.shotGoal
      && Array.isArray(pagePlan.reviewFocus)
      && pagePlan.reviewFocus.length > 0
      && pagePlan.durationPlan
    ))),
    everyPromptDraftHasDisplaySnapshot: promptProtocol.promptDrafts.every((item) => Boolean(item.display?.sceneDisplayName && item.display?.shotGoal)),
    everySceneHasImage: imported.scenes.every((scene) => Boolean(scene.referenceImageAssetId)),
    everySceneHasAudio: imported.scenes.every((scene) => Boolean(scene.narrationAudioAssetId)),
    confirmedPromptsCreateJobs: generation.generationJobs.length === promptProtocol.promptDrafts.filter((item) => item.status === 'confirmed').length,
    draftPromptsDoNotCreateJobs: promptProtocol.promptDrafts.some((item) => item.status === 'draft') ? generation.generationJobs.length === 0 : true,
  };
}

function formatSummary({ subjectName, imported, promptProtocol, generation, outputFile }) {
  return [
    `SUBJECT ${subjectName}`,
    `  import=${imported.importReport.status} tracks=${imported.tracks.length} scenes=${imported.scenes.length} assets=${imported.assets.length} blockers=${imported.importReport.blockers.length} warnings=${imported.importReport.warnings.length}`,
    `  trackPromptPlans=${promptProtocol.trackPromptPlans.length} sceneContexts=${promptProtocol.sceneContexts.length} promptDrafts=${promptProtocol.promptDrafts.length} consistencyCandidates=${promptProtocol.consistencyCandidates.length}`,
    `  mockRequests=${generation.videoGenerationRequests.length} jobs=${generation.generationJobs.length} clips=${generation.clipCandidates.length}`,
    `  output=${path.relative(repoRoot, outputFile)}`,
  ].join('\n');
}
