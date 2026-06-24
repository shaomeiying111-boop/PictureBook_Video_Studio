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

check(result.schemaVersion === 'wan-image-smoke-result/v1', 'result schema');
check(result.sceneId === options.sceneId, 'scene id');
check(result.nextSceneId === 'scene_5d74f06cd6a5', 'next scene id');
check(result.modelName === 'wan2.7-image-pro', 'model name');
check(result.size === '2K', 'size');
check(requestPreview.payload?.model === 'wan2.7-image-pro', 'payload model');
check(requestPreview.payload?.input?.messages?.[0]?.role === 'user', 'payload user role');
check(requestPreview.payload?.parameters?.watermark === false, 'watermark disabled');
check(requestPreview.payload?.parameters?.n === 1, 'single image output');
check(result.referenceMode === 'current-only', 'default reference mode is current-only');
check(requestPreview.referenceMode === 'current-only', 'request preview reference mode');
check(requestPreview.payload?.input?.messages?.[0]?.content?.filter((item) => item.image).length === 1, 'one geometry reference image by default');
check(requestPreview.payload?.input?.messages?.[0]?.content?.some((item) => item.text?.includes('尾帧候选图')), 'tail frame prompt');
check(requestPreview.payload?.input?.messages?.[0]?.content?.some((item) => item.text?.includes('场景连续性契约')), 'scene continuity prompt');
check(requestPreview.sceneContinuityContract?.prohibitedStructuralChanges?.length >= 2, 'scene continuity contract in request preview');
check(requestPreview.currentFrame?.dataUrl === 'data:image/[REDACTED];base64,[REDACTED]', 'current frame data url redacted');
check(requestPreview.nextFrame?.dataUrl === 'data:image/[REDACTED];base64,[REDACTED]', 'next frame data url redacted');
check(requestPreview.nextFrame?.usedAsImageReference === false, 'next frame is not used as image reference by default');

if (result.status === 'SUCCEEDED') {
  check(Boolean(result.output?.prototypeImageSrc), 'prototype image src');
  check(Boolean(result.output?.sha256), 'download sha256');
  check(result.output?.temporaryImageUrlRedacted === true, 'temporary image url redacted');
} else {
  check(result.status === 'DRY_RUN_READY', 'dry run ready or succeeded');
}

if (checks.some((item) => !item.ok)) {
  for (const item of checks) console.error(`${item.ok ? 'OK' : 'FAIL'} ${item.label}`);
  process.exit(1);
}

console.log([
  'WAN_IMAGE_SMOKE_ASSERT OK',
  `  status=${result.status}`,
  `  run=${path.relative(repoRoot, smokeDir)}`,
  `  scene=${result.sceneId} -> next=${result.nextSceneId}`,
].join('\n'));

async function readJson(file) {
  return JSON.parse(await readFile(file, 'utf8'));
}

function check(condition, label) {
  checks.push({ ok: Boolean(condition), label });
}

function parseArgs(argv) {
  const options = {
    outRoot: path.join(harnessRoot, 'output'),
    keyframeRunId: 'live-story-keyframe-hawthorn-v1',
    sceneId: 'scene_fb666028ee25',
    smokeDirName: 'wan-image-smoke',
  };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--out-root') options.outRoot = path.resolve(argv[++index]);
    else if (arg === '--keyframe-run-id') options.keyframeRunId = argv[++index];
    else if (arg === '--scene-id') options.sceneId = argv[++index];
    else if (arg === '--smoke-dir-name') options.smokeDirName = argv[++index];
    else if (arg.startsWith('--')) throw new Error(`Unknown option ${arg}`);
  }
  return options;
}
