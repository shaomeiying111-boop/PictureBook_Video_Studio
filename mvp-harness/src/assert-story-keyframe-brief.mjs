import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const harnessRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(harnessRoot, '..');

const options = parseArgs(process.argv.slice(2));
const runDir = path.join(options.outRoot, '山楂树', 'story-keyframe-runs', options.runId);

const manifest = await readJson(path.join(runDir, 'manifest.json'));
const resultBundle = await readJson(path.join(runDir, 'story-keyframe-briefs.result.json'));
const validationReport = await readJson(path.join(runDir, 'validation-report.json'));
const rawRequestBundle = await readJson(path.join(runDir, 'raw/story-keyframe-01.request.json'));
const request = rawRequestBundle.request;

const checks = [];
check(manifest.schemaVersion === 'story-keyframe-run/v1', 'manifest schema');
check(resultBundle.schemaVersion === 'story-keyframe-briefs-result-bundle/v1', 'result bundle schema');
check(validationReport.schemaVersion === 'story-keyframe-validation-report/v1', 'validation report schema');
check(request.schemaVersion === 'story-keyframe-contract/v1', 'request schema');
check(request.currentScene?.sceneId === 'scene_fb666028ee25', 'current scene is story_01');
check(request.nextScene?.sceneId === 'scene_5d74f06cd6a5', 'next scene is story_02');
check(request.currentScene?.referenceImageAsset?.assetId, 'current first frame asset is bound');
check(request.nextScene?.referenceImageAsset?.assetId, 'next first frame asset is bound');
check(request.tailFramePolicy?.endFrameRole?.includes('尾帧'), 'tail frame role is explicit');
check(request.targetModels?.videoProvider?.inputMode === 'first_frame+last_frame', 'video provider uses first+last frame');
check(
  ['wan2.7-image-pro', 'gemini-3-pro-image-preview', 'gemini-3-pro-image'].includes(request.targetModels?.endFrameImageProvider?.modelName),
  'image provider model is confirmed',
);
check(request.targetModels?.endFrameImageProvider?.status === 'ready_for_generation', 'image provider is ready for generation');
check(request.tailFramePolicy?.sceneContinuityPolicy?.priority === 'highest', 'scene continuity policy is highest priority');
check(Array.isArray(request.globalStoryContext?.fullPagePlan) && request.globalStoryContext.fullPagePlan.length === 9, 'full story page plan included');

if (manifest.mode === 'live') {
  check(resultBundle.items.length === 1, 'live result contains one normalized brief');
  const item = resultBundle.items[0];
  check(item.schemaVersion === 'story-keyframe-brief/v1', 'brief schema');
  check(item.sceneId === request.currentScene.sceneId, 'brief scene id');
  check(item.nextSceneId === request.nextScene.sceneId, 'brief next scene id');
  check(item.storyActionPlan?.characterBeats?.length >= 2, 'character beats');
  check(item.sceneContinuityContract?.lockedSceneElements?.length >= 2, 'scene continuity locked elements');
  check(item.sceneContinuityContract?.prohibitedStructuralChanges?.length >= 2, 'scene continuity prohibited structural changes');
  check(item.endFrameBrief?.promptForWanImagePro, 'Wan image prompt');
  check(['ready_for_generation', 'pending_provider_doc'].includes(item.endFrameImageRequestPreview?.status), 'end frame image request preview status');
  check(item.keyframeVideoPrompt?.frameBinding?.firstFrame?.role === 'first_frame', 'first frame binding');
  check(item.keyframeVideoPrompt?.frameBinding?.lastFrame?.role === 'last_frame', 'last frame binding');
  check(item.keyframeVideoPrompt?.firstLastFramePrompt, 'first+last frame video prompt');
} else {
  check(resultBundle.items.length === 0, 'dry run does not contain normalized brief');
  check(validationReport.tasks?.[0]?.status === 'dry_run', 'dry run validation status');
}

if (checks.some((item) => !item.ok)) {
  for (const item of checks) {
    console.error(`${item.ok ? 'OK' : 'FAIL'} ${item.label}`);
  }
  process.exit(1);
}

console.log([
  'STORY_KEYFRAME_BRIEF_ASSERT OK',
  `  mode=${manifest.mode}`,
  `  run=${path.relative(repoRoot, runDir)}`,
  `  scene=${request.currentScene.sceneId} -> next=${request.nextScene.sceneId}`,
].join('\n'));

function check(condition, label) {
  checks.push({ ok: Boolean(condition), label });
}

async function readJson(file) {
  return JSON.parse(await readFile(file, 'utf8'));
}

function parseArgs(argv) {
  const options = {
    outRoot: path.join(harnessRoot, 'output'),
    runId: 'dry-story-keyframe-contract',
  };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--out') options.outRoot = path.resolve(argv[++index]);
    else if (arg === '--run-id') options.runId = argv[++index];
    else if (arg.startsWith('--')) throw new Error(`Unknown option ${arg}`);
  }
  return options;
}
