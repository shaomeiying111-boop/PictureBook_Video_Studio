import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildWanBailianPayload, defaultWanBailianProfile } from './wanBailianProviderAdapter.mjs';
import { compactSlug } from './ids.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');
const harnessRoot = path.resolve(__dirname, '..');

const args = process.argv.slice(2);
const subjectName = getArg('--subject') ?? '山楂树';
const runId = getArg('--run-id') ?? 'live-full-hawthorn-motion-v1';
const outRoot = getArg('--out-root') ? path.resolve(getArg('--out-root')) : path.join(harnessRoot, 'output');
const sceneId = getArg('--scene-id');
const requestId = getArg('--request-id');
const index = Number(getArg('--index') ?? 0);
const imageUrl = getArg('--image-url');
const audioUrl = getArg('--audio-url');
const resolution = getArg('--resolution');
const modelName = getArg('--model') ?? defaultWanBailianProfile.modelName;
const endpoint = getArg('--endpoint') ?? defaultWanBailianProfile.endpoint;
const outFileArg = getArg('--out');
const now = new Date().toISOString();

const { bundle, sourceLabel, sourceFile, defaultOutputDir } = await loadVideoRequestBundle({ subjectName, runId, outRoot });
const request = selectVideoGenerationRequest(bundle.videoGenerationRequests, { sceneId, requestId, index });
const preview = buildWanBailianPayload(request, {
  now,
  imageUrl,
  audioUrl,
  providerProfile: {
    ...defaultWanBailianProfile,
    modelName,
    endpoint,
    ...(resolution ? { resolution } : {}),
  },
});
const outputFile = outFileArg
  ? path.resolve(outFileArg)
  : path.join(defaultOutputDir, request.sceneId + '.payload.preview.json');

const output = {
  ...preview,
  subjectName,
  sourceLabel,
  sourceFile: path.relative(repoRoot, sourceFile),
  note: 'Dry-run payload preview only. It does not bind local assets, call Bailian/Wan, poll async jobs, download videos, or use API keys.',
};

await mkdir(path.dirname(outputFile), { recursive: true });
await writeFile(outputFile, JSON.stringify(output, null, 2) + '\n', 'utf8');
console.log(formatSummary({ output, outputFile }));

function getArg(name) {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : null;
}

async function loadVideoRequestBundle({ subjectName, runId, outRoot }) {
  if (runId) {
    const runDir = path.join(outRoot, subjectName, 'text-model-runs', runId);
    const sourceFile = path.join(runDir, 'video-generation-requests.result.json');
    const bundle = JSON.parse(await readFile(sourceFile, 'utf8'));
    return {
      bundle,
      sourceLabel: 'text-model-run:' + runId,
      sourceFile,
      defaultOutputDir: path.join(runDir, 'wan-bailian', compactSlug(defaultWanBailianProfile.modelName)),
    };
  }

  const subjectDir = path.join(outRoot, compactSlug(subjectName));
  const sourceFile = path.join(subjectDir, 'video-generation-requests.json');
  const bundle = JSON.parse(await readFile(sourceFile, 'utf8'));
  return {
    bundle,
    sourceLabel: 'walking-skeleton-video-generation-requests',
    sourceFile,
    defaultOutputDir: path.join(subjectDir, 'wan-bailian', compactSlug(defaultWanBailianProfile.modelName)),
  };
}

function selectVideoGenerationRequest(requests, options) {
  if (!Array.isArray(requests) || requests.length === 0) {
    throw new Error('No video generation requests found in source bundle');
  }
  if (options.requestId) {
    const found = requests.find((item) => item.id === options.requestId);
    if (!found) throw new Error('VideoGenerationRequest not found by request id: ' + options.requestId);
    return found;
  }
  if (options.sceneId) {
    const found = requests.find((item) => item.sceneId === options.sceneId);
    if (!found) throw new Error('VideoGenerationRequest not found by scene id: ' + options.sceneId);
    return found;
  }
  if (!Number.isInteger(options.index) || options.index < 0 || options.index >= requests.length) {
    throw new Error('Request index out of range: ' + options.index);
  }
  return requests[options.index];
}

function formatSummary({ output, outputFile }) {
  const hasAudio = output.payload.input.media.some((item) => item.type === 'driving_audio');
  return [
    'WAN PAYLOAD ' + output.subjectName,
    '  model=' + output.modelName,
    '  scene=' + output.sceneId,
    '  duration=' + output.payload.parameters.duration + 's resolution=' + output.payload.parameters.resolution,
    '  media=' + output.payload.input.media.map((item) => item.type).join('+'),
    '  image=' + (output.assetBinding.firstFrameProvided ? 'provided' : 'binding-required'),
    '  audio=' + (hasAudio ? 'driving-audio' : 'not-sent'),
    '  validation=' + (output.validation.ok ? 'ok' : 'failed') + ' warnings=' + output.validation.warnings.length,
    '  output=' + path.relative(repoRoot, outputFile),
  ].join('\n');
}
