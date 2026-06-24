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
  const filePath = path.join(harnessRoot, 'output', subject.dir, 'text-model-requests.json');
  const bundle = JSON.parse(await readFile(filePath, 'utf8'));
  check(bundle.schemaVersion === 'text-model-request-bundle/v1', subject.name, 'bundle schema version');
  check(bundle.counts.trackPromptPlanTasks === 2, subject.name, '2 track prompt plan tasks');
  check(bundle.counts.promptDraftTasks === 17, subject.name, '17 prompt draft tasks');
  check(bundle.trackPromptPlanTasks.length === 2, subject.name, 'track task array length');
  check(bundle.promptDraftTasks.length === 17, subject.name, 'prompt task array length');

  for (const task of bundle.trackPromptPlanTasks) {
    check(task.requestId && task.requestId.startsWith('track_plan_request_'), subject.name, `track task ${task.trackId} requestId`);
    check(task.request.taskType === 'track_prompt_plan_generation', subject.name, `track task ${task.trackId} type`);
    check(task.request.trackSourceCorpus.fullText.length > 20, subject.name, `track task ${task.trackId} fullText`);
    check(task.request.trackSourceCorpus.pages.length > 0, subject.name, `track task ${task.trackId} pages`);
    check(task.request.outputSchemaName === 'TrackPromptPlanResult', subject.name, `track task ${task.trackId} output schema`);
    check(Array.isArray(task.messages) && task.messages.length === 2, subject.name, `track task ${task.trackId} messages`);
    check(task.messages[0].content.includes('输出必须是合法 JSON'), subject.name, `track task ${task.trackId} system json rule`);
    check(task.messages[1].content.includes('fullText 是理解整条视频结构的主输入'), subject.name, `track task ${task.trackId} user fullText rule`);
  }

  for (const task of bundle.promptDraftTasks) {
    check(task.requestId && task.requestId.startsWith('prompt_draft_request_'), subject.name, `prompt task ${task.sceneId} requestId`);
    check(task.request.taskType === 'prompt_draft_generation', subject.name, `prompt task ${task.sceneId} type`);
    check(task.request.outputSchemaName === 'PromptDraftResult', subject.name, `prompt task ${task.sceneId} output schema`);
    check(task.request.source.referenceImageAssetId, subject.name, `prompt task ${task.sceneId} image asset`);
    check(!('referenceImagePath' in task.request.source), subject.name, `prompt task ${task.sceneId} no image path leak`);
    check(!('narrationAudioPath' in task.request.source), subject.name, `prompt task ${task.sceneId} no audio path leak`);
    check(task.request.targetVideoModelProfile.preserveInputImage === 'required', subject.name, `prompt task ${task.sceneId} video profile`);
    check(Array.isArray(task.messages) && task.messages.length === 2, subject.name, `prompt task ${task.sceneId} messages`);
    check(task.messages[0].content.includes('输入图片是主视觉事实'), subject.name, `prompt task ${task.sceneId} image fidelity rule`);
    check(task.messages[1].content.includes('positivePrompt 要面向图生视频'), subject.name, `prompt task ${task.sceneId} positive prompt rule`);
  }
}

if (failureCount > 0) {
  console.error(`FAIL ${failureCount} text model request checks failed`);
  process.exit(1);
}

console.log('PASS text model request bundle checks');

function check(condition, subjectName, label) {
  if (condition) return;
  failureCount += 1;
  console.error(`FAIL ${subjectName}: ${label}`);
}
