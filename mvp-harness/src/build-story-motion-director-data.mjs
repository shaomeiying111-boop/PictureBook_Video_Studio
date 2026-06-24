import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { hawthornStoryMotionDirectorPlan } from './hawthornStoryMotionDirectorPlan.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const harnessRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(harnessRoot, '..');

const options = parseArgs(process.argv.slice(2));
const scenes = hawthornStoryMotionDirectorPlan.scenes;
validateScenes(scenes);

const data = {
  ...hawthornStoryMotionDirectorPlan,
  generatedAt: new Date().toISOString(),
  counts: {
    scenes: scenes.length,
    shouldRegenerate: scenes.filter((scene) => scene.shouldRegenerate).length,
    highPriority: scenes.filter((scene) => scene.priority === 'high').length,
    references: scenes.filter((scene) => scene.priority === 'reference').length,
  },
  firstBatchSceneIds: scenes.filter((scene) => scene.shouldRegenerate).map((scene) => scene.uiSceneId),
};

await writeText(
  options.outFile,
  '// Generated from hawthornStoryMotionDirectorPlan. Do not edit by hand; run `npm run build:story-motion-director` in mvp-harness.\n\n'
    + 'export const storyMotionDirectorData = '
    + JSON.stringify(data, null, 2)
    + ';\n',
);

await writeText(options.docFile, buildMarkdown(data));

console.log([
  'STORY_MOTION_DIRECTOR_BUILT',
  '  scenes=' + data.counts.scenes,
  '  shouldRegenerate=' + data.counts.shouldRegenerate,
  '  output=' + path.relative(repoRoot, options.outFile),
  '  doc=' + path.relative(repoRoot, options.docFile),
].join('\n'));

function parseArgs(argv) {
  const opts = {
    outFile: path.join(repoRoot, 'prototype/src/storyMotionDirectorData.js'),
    docFile: path.join(repoRoot, 'docs/实现记录/17-山楂树故事动态强化导演案.md'),
  };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--out-file') opts.outFile = path.resolve(argv[++index]);
    else if (arg === '--doc-file') opts.docFile = path.resolve(argv[++index]);
  }
  return opts;
}

function validateScenes(items) {
  if (!Array.isArray(items) || items.length !== 9) {
    throw new Error('hawthorn story motion director plan must contain 9 scenes');
  }

  const ids = new Set();
  for (const scene of items) {
    if (!scene.uiSceneId || ids.has(scene.uiSceneId)) throw new Error(`duplicate or missing uiSceneId: ${scene.uiSceneId}`);
    ids.add(scene.uiSceneId);
    if (!scene.sceneId?.startsWith('scene_')) throw new Error(`${scene.uiSceneId} missing source sceneId`);
    if (!scene.actionObjective || !scene.mustCompleteAction || !scene.emotionShift) {
      throw new Error(`${scene.uiSceneId} missing action objective fields`);
    }
    if (!Array.isArray(scene.visibleOutcomeEvidence) || scene.visibleOutcomeEvidence.length < 3) {
      throw new Error(`${scene.uiSceneId} needs at least 3 visible outcome evidence items`);
    }
    if (!Array.isArray(scene.timeline) || scene.timeline.length !== 4) {
      throw new Error(`${scene.uiSceneId} needs exactly 4 timeline beats`);
    }
    if (!Array.isArray(scene.soundDesign) || scene.soundDesign.length < 3) {
      throw new Error(`${scene.uiSceneId} needs at least 3 sound design beats`);
    }
    if (!scene.geminiEndFramePrompt || !scene.wanMotionPrompt) {
      throw new Error(`${scene.uiSceneId} missing generation prompts`);
    }
  }
}

function buildMarkdown(plan) {
  const lines = [
    '# 山楂树故事动态强化导演案',
    '',
    `生成时间：${plan.generatedAt}`,
    '',
    '本文件由 `npm run build:story-motion-director` 生成，用于把山楂树故事视频从“轻微动态”升级为“动作闭环”。',
    '',
    '## 汇总',
    '',
    `- 场景数：${plan.counts.scenes}`,
    `- 第一批建议重跑：${plan.firstBatchSceneIds.join(', ')}`,
    `- 策略：${plan.strategy}`,
    '',
    '## 场景表',
    '',
    '| 场景 | 优先级 | 必须完成动作 | 结果证据 |',
    '| --- | --- | --- | --- |',
    ...plan.scenes.map((scene) => `| ${scene.number} ${scene.title} | ${scene.priorityLabel} | ${scene.mustCompleteAction} | ${scene.visibleOutcomeEvidence.join('；')} |`),
    '',
    '## 详细导演案',
    '',
  ];

  for (const scene of plan.scenes) {
    lines.push(
      `### 场景 ${scene.number} · ${scene.title}`,
      '',
      `- 优先级：${scene.priorityLabel}`,
      `- 动作目标：${scene.actionObjective}`,
      `- 必须完成动作：${scene.mustCompleteAction}`,
      `- 情绪变化：${scene.emotionShift}`,
      `- 结果证据：${scene.visibleOutcomeEvidence.join('；')}`,
      '',
      '动作时间线：',
      '',
      ...scene.timeline.map((beat) => `- ${beat.time}：${beat.action} 镜头：${beat.camera} 环境：${beat.environment}`),
      '',
      '音效设计：',
      '',
      ...scene.soundDesign.map((item) => `- ${item}`),
      '',
      'Gemini 尾帧提示词：',
      '',
      scene.geminiEndFramePrompt,
      '',
      'Wan 强化提示词：',
      '',
      scene.wanMotionPrompt,
      '',
      '审看清单：',
      '',
      ...scene.reviewChecklist.map((item) => `- ${item}`),
      '',
    );
  }

  return lines.join('\n');
}

async function writeText(file, text) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, text, 'utf8');
}
