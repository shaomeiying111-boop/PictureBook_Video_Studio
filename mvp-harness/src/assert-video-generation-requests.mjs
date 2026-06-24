import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const harnessRoot = path.resolve(__dirname, '..');

const expectedSubjects = [
  { name: '山楂树', dir: '山楂树' },
  { name: '白兰树', dir: '白兰树' },
];

let failureCount = 0;

for (const subject of expectedSubjects) {
  const filePath = path.join(harnessRoot, 'output', subject.dir, 'video-generation-requests.json');
  const bundle = JSON.parse(await readFile(filePath, 'utf8'));
  check(bundle.schemaVersion === 'video-generation-request-bundle/v1', subject.name, 'bundle schema version');
  check(bundle.counts.confirmedPromptSnapshots === 17, subject.name, '17 confirmed prompt snapshots');
  check(bundle.counts.videoGenerationRequests === 17, subject.name, '17 video requests');
  check(bundle.counts.failedRequests === 0, subject.name, '0 failed requests');
  check(bundle.confirmedPromptSnapshots.length === 17, subject.name, 'snapshot array length');
  check(bundle.videoGenerationRequests.length === 17, subject.name, 'request array length');

  for (const [index, request] of bundle.videoGenerationRequests.entries()) {
    const snapshot = bundle.confirmedPromptSnapshots[index];
    check(request.schemaVersion === 'video-generation-request/v1', subject.name, `request ${index + 1} schema`);
    check(request.providerId === bundle.providerProfile.providerId, subject.name, `request ${index + 1} provider`);
    check(request.modelName === bundle.providerProfile.modelName, subject.name, `request ${index + 1} model`);
    check(request.capability === 'image_to_video', subject.name, `request ${index + 1} capability`);
    check(Boolean(request.inputImageAssetId), subject.name, `request ${index + 1} input image`);
    check(request.inputImageAssetId === snapshot.inputImageAssetId, subject.name, `request ${index + 1} image matches snapshot`);
    check(Boolean(request.confirmedPromptSnapshotId), subject.name, `request ${index + 1} snapshot id`);
    check(request.confirmedPromptSnapshotId === snapshot.id, subject.name, `request ${index + 1} snapshot link`);
    check(Boolean(request.promptDraftId), subject.name, `request ${index + 1} prompt draft id`);
    check(request.durationSeconds >= 4 && request.durationSeconds <= 10, subject.name, `request ${index + 1} duration range`);
    check(['9:16', '16:9', '1:1'].includes(request.aspectRatio), subject.name, `request ${index + 1} aspect ratio`);
    check(['low', 'medium', 'high'].includes(request.motionStrength), subject.name, `request ${index + 1} motion strength`);
    check(Boolean(request.motionIntent), subject.name, `request ${index + 1} motion intent`);
    check(Array.isArray(request.motionPlan) && request.motionPlan.length >= 3, subject.name, `request ${index + 1} motion plan`);
    check(request.prompt.includes('动作时间线'), subject.name, `request ${index + 1} prompt contains motion timeline`);
    check(Boolean(request.negativePrompt), subject.name, `request ${index + 1} negative prompt`);
    check(request.sourceRefs?.imageAssetId === request.inputImageAssetId, subject.name, `request ${index + 1} source image ref`);
    check(request.metadata?.sourceSnapshotId === snapshot.id, subject.name, `request ${index + 1} metadata snapshot`);
  }

  for (const item of bundle.validationReport) {
    check(item.ok === true, subject.name, `validation ${item.sceneId}`);
  }
}

if (failureCount > 0) {
  console.error(`FAIL ${failureCount} video generation request checks failed`);
  process.exit(1);
}

console.log('PASS video generation request bundle checks');

function check(condition, subjectName, label) {
  if (condition) return;
  failureCount += 1;
  console.error(`FAIL ${subjectName}: ${label}`);
}
