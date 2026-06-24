import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const harnessRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(harnessRoot, '..');
const options = parseArgs(process.argv.slice(2));
const smokeDir = path.join(options.outRoot, '山楂树', 'story-keyframe-runs', options.keyframeRunId, options.smokeDirName, options.sceneId);

const result = await readJson(path.join(smokeDir, 'smoke-result.json'));
const requestPreview = await readJson(path.join(smokeDir, 'request.preview.redacted.json'));
const checks = [];

check(result.schemaVersion === 'gemini-image-smoke-result/v1', 'result schema');
check(result.sceneId === options.sceneId, 'scene id');
check(Boolean(result.nextSceneId), 'next scene id');
check(requestPreview.nextSceneId === result.nextSceneId, 'request preview next scene id');
check(result.providerId === 'gemini-native-image', 'provider id');
check(/^gemini-3-pro-image/.test(result.modelName), 'model name');
check(result.imageSize === options.imageSize, 'image size');
check(result.aspectRatio === '9:16', 'aspect ratio');
check(result.referenceMode === 'current-only', 'default reference mode is current-only');
check(requestPreview.providerId === 'gemini-native-image', 'request provider id');
check(/^gemini-3-pro-image/.test(requestPreview.modelName), 'request model name');
check(requestPreview.payload?.contents?.[0]?.role === 'user', 'payload user role');
check(requestPreview.payload?.generationConfig?.responseModalities?.includes('IMAGE'), 'image response modality');
const responseImageConfig = requestPreview.payload?.generationConfig?.responseFormat?.image
  ?? requestPreview.payload?.generationConfig?.imageConfig;
check(responseImageConfig?.aspectRatio === '9:16', 'response image aspect ratio');
check(responseImageConfig?.imageSize === options.imageSize, 'response image size');
check(requestPreview.referenceMode === 'current-only', 'request preview reference mode');
check(countInlineImageParts(requestPreview.payload?.contents?.[0]?.parts) === 1, 'one geometry reference image by default');
check(requestPreview.payload?.contents?.[0]?.parts?.some((item) => item.text?.includes('尾帧候选图')), 'tail frame prompt');
check(requestPreview.payload?.contents?.[0]?.parts?.some((item) => item.text?.includes('场景连续性契约')), 'scene continuity prompt');
check(requestPreview.sceneContinuityContract?.prohibitedStructuralChanges?.length >= 2, 'scene continuity contract in request preview');
check(requestPreview.currentFrame?.inlineData?.data === '[REDACTED_BASE64]', 'current frame data redacted');
check(requestPreview.nextFrame?.inlineData?.data === '[REDACTED_BASE64]', 'next frame data redacted');
check(requestPreview.nextFrame?.usedAsImageReference === false, 'next frame is not used as image reference by default');

if (result.status === 'SUCCEEDED') {
  check(Boolean(result.output?.prototypeImageSrc), 'prototype image src');
  check(Boolean(result.output?.sha256), 'output sha256');
  check(result.output?.inlineImageDataRedacted === true, 'inline image data redacted');
} else {
  check(result.status === 'DRY_RUN_READY', 'dry run ready or succeeded');
}

if (checks.some((item) => !item.ok)) {
  for (const item of checks) console.error(`${item.ok ? 'OK' : 'FAIL'} ${item.label}`);
  process.exit(1);
}

console.log([
  'GEMINI_IMAGE_SMOKE_ASSERT OK',
  `  status=${result.status}`,
  `  run=${path.relative(repoRoot, smokeDir)}`,
  `  scene=${result.sceneId} -> next=${result.nextSceneId}`,
].join('\n'));

async function readJson(file) {
  return JSON.parse(await readFile(file, 'utf8'));
}

function countInlineImageParts(parts = []) {
  return parts.filter((part) => part.inlineData?.data).length;
}

function check(condition, label) {
  checks.push({ ok: Boolean(condition), label });
}

function parseArgs(argv) {
  const options = {
    outRoot: path.join(harnessRoot, 'output'),
    keyframeRunId: 'live-story-keyframe-hawthorn-v2',
    sceneId: 'scene_fb666028ee25',
    smokeDirName: 'gemini-image-smoke',
    imageSize: '2K',
  };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--out-root') options.outRoot = path.resolve(argv[++index]);
    else if (arg === '--keyframe-run-id') options.keyframeRunId = argv[++index];
    else if (arg === '--scene-id') options.sceneId = argv[++index];
    else if (arg === '--smoke-dir-name') options.smokeDirName = argv[++index];
    else if (arg === '--image-size') options.imageSize = argv[++index];
    else if (arg.startsWith('--')) throw new Error(`Unknown option ${arg}`);
  }
  return options;
}
