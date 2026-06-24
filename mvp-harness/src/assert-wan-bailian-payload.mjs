import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const harnessRoot = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const fileArg = getArg('--file');
const payloadFile = fileArg
  ? path.resolve(fileArg)
  : path.join(
    harnessRoot,
    'output',
    '山楂树',
    'text-model-runs',
    'live-full-hawthorn-motion-v1',
    'wan-bailian',
    'wan2.7-i2v-2026-04-25',
    'scene_fb666028ee25.payload.preview.json',
  );

const payloadPreview = JSON.parse(await readFile(payloadFile, 'utf8'));
let failureCount = 0;
const media = payloadPreview.payload?.input?.media ?? [];
const firstFrame = media.find((item) => item.type === 'first_frame');
const drivingAudio = media.find((item) => item.type === 'driving_audio');
const serialized = JSON.stringify(payloadPreview);

check(payloadPreview.schemaVersion === 'wan-bailian-payload-preview/v1', 'schema version');
check(payloadPreview.providerId === 'aliyun-bailian-wan', 'provider id');
check(payloadPreview.modelName === 'wan2.7-i2v-2026-04-25', 'model name');
check(payloadPreview.capability === 'image_to_video', 'capability');
check(payloadPreview.transport === 'async_task', 'transport');
check(payloadPreview.payloadVersion === 'wan-bailian-i2v/v1', 'payload version');
check(payloadPreview.httpRequestPreview?.method === 'POST', 'http method');
check(Boolean(payloadPreview.httpRequestPreview?.headers?.['X-DashScope-Async']), 'async header preview');
check(payloadPreview.payload?.model === payloadPreview.modelName, 'payload model');
check(payloadPreview.payload?.input?.prompt?.includes('动作时间线'), 'prompt contains motion timeline');
check(payloadPreview.payload?.input?.prompt?.includes('基于输入图片生成图生视频'), 'prompt contains image-to-video prefix');
check(!('img_url' in (payloadPreview.payload?.input ?? {})), 'does not use legacy input.img_url');
check(Array.isArray(media), 'media array');
check(Boolean(firstFrame?.url), 'first_frame media url');
check(firstFrame?.url?.startsWith('UPLOAD_REQUIRED:'), 'first_frame binding placeholder is explicit');
check(!drivingAudio, 'driving_audio is not sent without audio-url');
check(payloadPreview.assetBinding?.firstFrameRequiresBinding === true, 'first frame binding is required without image-url');
check(payloadPreview.assetBinding?.drivingAudioProvided === false, 'driving audio is not provided by default');
check(Boolean(payloadPreview.payload?.input?.negative_prompt), 'negative prompt');
check(payloadPreview.payload?.parameters?.duration === 8, 'duration');
check(payloadPreview.payload?.parameters?.resolution === '720P', 'resolution');
check(payloadPreview.payload?.parameters?.watermark === false, 'watermark disabled');
check(payloadPreview.payload?.parameters?.prompt_extend === false, 'prompt extend disabled');
check(Number.isFinite(Number(payloadPreview.payload?.parameters?.seed)), 'seed');
check(payloadPreview.validation?.ok === true, 'validation ok');
check(payloadPreview.validation?.warnings?.some((item) => item.includes('first_frame')), 'first frame binding warning');
check(payloadPreview.metadata?.dryRun === true, 'dry-run metadata');
check(payloadPreview.metadata?.docsNeedVerification === false, 'docs verified from local doc metadata');
check(!serialized.includes('gemini-for-content'), 'no Gemini key file reference');
check(!serialized.includes('private_key'), 'no private key');
check(!serialized.includes('BEGIN PRIVATE KEY'), 'no private key body');
check(!serialized.includes('sk-'), 'no Bailian API key');

if (failureCount > 0) {
  console.error('FAIL ' + failureCount + ' Wan Bailian payload checks failed');
  process.exit(1);
}

console.log('PASS Wan Bailian payload preview checks');

function getArg(name) {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : null;
}

function check(condition, label) {
  if (condition) return;
  failureCount += 1;
  console.error('FAIL ' + label);
}
