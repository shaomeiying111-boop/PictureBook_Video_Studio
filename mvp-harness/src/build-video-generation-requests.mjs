import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildVideoGenerationRequestsFromPromptDrafts, defaultVideoModelProfile } from './videoGenerationRequestAdapter.mjs';
import { compactSlug } from './ids.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');
const harnessRoot = path.resolve(__dirname, '..');

const args = process.argv.slice(2);
const runIndex = args.indexOf('--run-id');
const subjectIndex = args.indexOf('--subject');
const providerIndex = args.indexOf('--provider');
const modelIndex = args.indexOf('--model');
const outIndex = args.indexOf('--out');
const runId = runIndex >= 0 ? args[runIndex + 1] : null;
const subjectNames = subjectIndex >= 0 ? [args[subjectIndex + 1]] : ['山楂树', '白兰树'];
const outRoot = outIndex >= 0 ? path.resolve(args[outIndex + 1]) : path.join(harnessRoot, 'output');
const providerProfile = {
  ...defaultVideoModelProfile,
  providerId: providerIndex >= 0 ? args[providerIndex + 1] : defaultVideoModelProfile.providerId,
  modelName: modelIndex >= 0 ? args[modelIndex + 1] : defaultVideoModelProfile.modelName,
};
const now = new Date().toISOString();

for (const subjectName of subjectNames) {
  const { promptDrafts, sourceLabel, outputFile } = await loadPromptDrafts({ subjectName, runId, outRoot });
  const bundle = buildVideoGenerationRequestsFromPromptDrafts(promptDrafts, {
    now,
    allowDraft: Boolean(runId),
    confirmedBy: runId ? 'live-text-model-run-assumed-confirmed-for-request-build' : 'mvp-harness',
    providerProfile,
    seedBase: 2000,
  });
  const output = {
    ...bundle,
    subjectName,
    sourceLabel,
    note: runId
      ? 'Built from a live text-model run. PromptDrafts are treated as confirmed only for adapter validation; product UI still requires user confirmation.'
      : 'Built from walking-skeleton confirmed PromptDrafts. This does not call a video model API.',
  };
  await mkdir(path.dirname(outputFile), { recursive: true });
  await writeFile(outputFile, `${JSON.stringify(output, null, 2)}\n`, 'utf8');
  console.log(formatSummary({ subjectName, output, outputFile }));
}

async function loadPromptDrafts({ subjectName, runId, outRoot }) {
  if (runId) {
    const runDir = path.join(outRoot, subjectName, 'text-model-runs', runId);
    const promptDrafts = JSON.parse(await readFile(path.join(runDir, 'prompt-drafts.result.json'), 'utf8'));
    return {
      promptDrafts: promptDrafts.items,
      sourceLabel: `text-model-run:${runId}`,
      outputFile: path.join(runDir, 'video-generation-requests.result.json'),
    };
  }

  const subjectDir = path.join(outRoot, compactSlug(subjectName));
  const snapshot = JSON.parse(await readFile(path.join(subjectDir, 'walking-skeleton-snapshot.json'), 'utf8'));
  return {
    promptDrafts: snapshot.promptProtocol.promptDrafts,
    sourceLabel: 'walking-skeleton-snapshot',
    outputFile: path.join(subjectDir, 'video-generation-requests.json'),
  };
}

function formatSummary({ subjectName, output, outputFile }) {
  return [
    `SUBJECT ${subjectName}`,
    `  provider=${output.providerProfile.providerId} model=${output.providerProfile.modelName}`,
    `  snapshots=${output.counts.confirmedPromptSnapshots} requests=${output.counts.videoGenerationRequests} failed=${output.counts.failedRequests}`,
    `  output=${path.relative(repoRoot, outputFile)}`,
  ].join('\n');
}
