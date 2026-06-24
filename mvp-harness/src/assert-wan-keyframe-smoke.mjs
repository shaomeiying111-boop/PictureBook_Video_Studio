import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');
const harnessRoot = path.resolve(__dirname, '..');
const args = process.argv.slice(2);

const subjectName = getArg('--subject') ?? '山楂树';
const keyframeRunId = getArg('--keyframe-run-id') ?? 'live-story-keyframe-hawthorn-v2';
const sceneId = getArg('--scene-id') ?? 'scene_fb666028ee25';
const smokeDirName = getArg('--smoke-dir-name') ?? 'wan-keyframe-smoke-dry';
const outRoot = getArg('--out-root') ? path.resolve(getArg('--out-root')) : path.join(harnessRoot, 'output');
const resultFile = getArg('--result')
  ? path.resolve(getArg('--result'))
  : path.join(outRoot, subjectName, 'story-keyframe-runs', keyframeRunId, smokeDirName, sceneId, 'smoke-result.json');

const expectSoundDesign = args.includes('--expect-sound-design');
const expectSoundCue = getArg('--expect-sound-cue');
const result = JSON.parse(await readFile(resultFile, 'utf8'));
const requestPreviewFile = path.join(repoRoot, result.artifacts.redactedRequest);
const requestPreviewText = await readFile(requestPreviewFile, 'utf8');
const requestPreview = JSON.parse(requestPreviewText);
const media = requestPreview.payload?.input?.media ?? [];
const firstFrame = media.find((item) => item.type === 'first_frame');
const lastFrame = media.find((item) => item.type === 'last_frame');
let failureCount = 0;

check(result.schemaVersion === 'wan-smoke-result/v1', 'schema version');
check(['DRY_RUN_READY', 'SUCCEEDED'].includes(result.status), 'status');
check(result.frameMode === 'first_frame+last_frame', 'frame mode');
check(result.versionLabel?.includes('首尾帧'), 'version label');
check(result.providerId === 'aliyun-bailian-wan', 'provider id');
check(result.modelName === 'wan2.7-i2v-2026-04-25', 'model name');
check(result.sceneId === sceneId, 'scene id');
check(result.sourceStoryKeyframeBriefId?.startsWith('story_keyframe_brief_'), 'source story keyframe brief id');
check(result.sourceImageSmokeResultFile?.includes('gemini-image-smoke'), 'source image smoke result file');
check(result.lastFrame?.sourceProviderId === 'gemini-native-image', 'last frame source provider');
check(result.lastFrame?.sourceModelName?.startsWith('gemini-3-pro-image'), 'last frame source model');
check(result.lastFrame?.prototypeImageSrc?.includes('/assets/generated/gemini-keyframes/'), 'last frame prototype image src');
check(result.firstFrame?.dataUrlRedacted === true, 'first frame data redacted flag');
check(result.lastFrame?.dataUrlRedacted === true, 'last frame data redacted flag');
check(requestPreview.frameMode === 'first_frame+last_frame', 'request frame mode');
check(requestPreview.capability === 'first_last_frame_video', 'request capability');
check(requestPreview.payload?.model === 'wan2.7-i2v-2026-04-25', 'payload model');
check(Array.isArray(media), 'media array');
check(Boolean(firstFrame?.url), 'first_frame media url');
check(Boolean(lastFrame?.url), 'last_frame media url');
check(firstFrame.url === 'data:image/[REDACTED];base64,[REDACTED]', 'first_frame url redacted');
check(lastFrame.url === 'data:image/[REDACTED];base64,[REDACTED]', 'last_frame url redacted');
check(requestPreview.payload?.input?.prompt?.includes('首尾帧图生视频'), 'prompt contains keyframe prefix');
check(String(requestPreview.payload?.input?.prompt ?? '').length > 80, 'prompt contains story action');
if (expectSoundDesign) {
  check(result.soundDesign?.included === true, 'sound design result flag');
  check(requestPreview.soundDesign?.included === true, 'sound design request flag');
  check(requestPreview.payload?.input?.prompt?.includes('音效设计'), 'prompt contains sound design section');
  if (expectSoundCue) {
    check(requestPreview.payload?.input?.prompt?.includes(expectSoundCue), 'sound design includes expected cue');
  } else {
    check(/山楂被摘下|咬下山楂|被酸到/.test(requestPreview.payload?.input?.prompt ?? ''), 'sound design includes story sound cue');
  }
}
check(String(requestPreview.payload?.input?.negative_prompt ?? '').trim().length > 0, 'negative prompt');
check(Number(requestPreview.payload?.parameters?.duration) >= 5 && Number(requestPreview.payload?.parameters?.duration) <= 10, 'duration');
check(requestPreview.payload?.parameters?.resolution === '720P', 'resolution');
check(requestPreview.validation?.ok === true, 'validation ok');
check(!requestPreviewText.includes('sk-'), 'no Bailian API key');
check(!/[A-Za-z0-9+/]{200,}={0,2}/.test(requestPreviewText), 'no long base64 in request preview');

if (result.status === 'SUCCEEDED') {
  check(Boolean(result.output?.prototypeVideoSrc), 'prototype video src');
  check(Boolean(result.output?.sha256), 'video sha256');
  check(Number(result.output?.sizeBytes) > 0, 'video size');
}

if (failureCount > 0) {
  console.error('FAIL ' + failureCount + ' Wan keyframe smoke checks failed');
  process.exit(1);
}

console.log('WAN_KEYFRAME_SMOKE_ASSERT OK');
console.log(`  status=${result.status}`);
console.log(`  run=${path.relative(repoRoot, path.dirname(resultFile))}`);
console.log(`  video=${result.output?.prototypeVideoSrc ?? 'none'}`);

function getArg(name) {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : null;
}

function check(condition, label) {
  if (condition) return;
  failureCount += 1;
  console.error('FAIL ' + label);
}
