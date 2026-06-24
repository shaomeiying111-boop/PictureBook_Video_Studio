# MVP Harness 验证记录

> 日期：2026-06-11  
> 对应规划：`../规划文件/12-最小MVP范围与技术实施路线.md`、`../规划文件/15-绘本素材包Manifest规范.md`、`../规划文件/16-导入后Prompt生成与模型接入协议.md`。

## 1. 实现位置

```text
mvp-harness/
  package.json
  README.md
  src/
    picturebookImporter.mjs
    promptCompiler.mjs
    mockVideoProvider.mjs
    run-sample.mjs
    assert-sample-output.mjs
```

该 Harness 不属于正式后端，不写数据库，不接真实模型，不修改现有静态原型代码。

## 2. 当前跑通范围

已基于当前上传样例跑通：

```text
绘本样例
-> manifest/content 校验
-> Project / Track / Scene / Asset / PromptSeed
-> SceneContext
-> PromptDraft
-> Mock VideoGenerationRequest
-> Mock GenerationJob
-> Mock ClipCandidate
```

## 3. 样例验证结果

命令：

```bash
cd mvp-harness
npm test
```

结果摘要：

| 主题 | Track | Scene | Asset | PromptDraft | Mock Request | Mock Job | Mock Clip | 阻断 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 山楂树 | 2 | 17 | 34 | 17 | 17 | 17 | 17 | 0 |
| 白兰树 | 2 | 17 | 34 | 17 | 17 | 17 | 17 | 0 |

输出快照：

```text
mvp-harness/output/山楂树/walking-skeleton-snapshot.json
mvp-harness/output/白兰树/walking-skeleton-snapshot.json
```

## 4. 关键约束已验证

- 未确认 PromptDraft 时不创建生成任务。
- `--confirm-mock` 后每个 Scene 创建一个 Mock 视频请求、一个 GenerationJob、一个 ClipCandidate。
- 每个 Scene 都绑定图片和音频。
- 每个 PromptDraft 继承 SceneContext 和 ProjectStyleProfile。
- GenerationJob 保存 PromptDraft version 和 inputSnapshot。
- `trackId` 从 PromptDraft 回写到 VideoGenerationRequest 和 GenerationJob。

## 5. 还没有做

- 没有接真实文本模型。
- 没有接真实视频模型。
- 没有生成真实 MP4 片段。
- 没有接 FFmpeg 导出。
- 没有接入静态原型界面。

## 6. 下一步

建议下一步从两条路径中选一条：

1. 技术闭环优先：把 Mock Text Provider 换成真实文本模型，先验证 PromptDraft 质量。
2. 产品体验优先：把 Harness 输出接入静态原型，让导入、Prompt、生成队列页面展示真实样例数据。

当前更建议先做第 2 条，因为它能更快暴露页面交互和数据结构之间的问题，同时仍然不需要真实模型成本。

## 7. 静态原型接入进展

截至 2026-06-11，Harness 输出已接入 `prototype/` 静态原型。

新增/更新：

```text
prototype/src/harnessSampleData.js
prototype/src/App.jsx
prototype/public/assets/harness/
```

当前接入范围：

- 项目列表：展示山楂树、白兰树两个真实样例项目。
- 项目概览：展示山楂树的导入、素材、Prompt、Mock 生成和审看状态。
- 项目素材：展示山楂树科普/故事双轨素材完整度。
- 分镜脚本：使用山楂树 8 个科普 Scene 和 9 个故事 Scene。
- 生成队列：展示 17 个 Mock VideoGenerationRequest / GenerationJob。
- 片段审看：展示 17 个 Mock ClipCandidate。
- 成片导出：按科普、故事两个 Track 展示导出入口。

验证命令：

```bash
cd mvp-harness
npm test

cd ../prototype
npm run build
npm run dev -- --port 5174
```

本地预览：

```text
http://127.0.0.1:5174/
```

仍未接入：

- 白兰树项目切换后的完整工作区数据。
- 真实文本模型。
- 真实视频模型。
- 真实视频文件播放。
- FFmpeg 成片导出。

## 8. 多项目切换接入

截至 2026-06-11，静态原型已支持在项目列表中切换山楂树和白兰树两个 Harness 样例项目。

新增/更新：

```text
prototype/src/harnessSampleData.js
prototype/src/App.jsx
prototype/public/assets/harness/white-champaca/
```

当前行为：

- `harnessSampleData.js` 输出 `harnessProjectRecords`、`harnessProjectsById` 和 `harnessDefaultProjectId`。
- App 使用 `selectedProjectId` 驱动当前项目数据。
- 点击项目列表中的项目继续按钮，会切换当前项目并重置到该项目的科普轨道第一个 Scene。
- 项目概览、项目素材、分镜脚本、生成队列、片段审看、成片导出和一致性资产页均读取当前项目数据。
- 白兰树已复制完整 8 张科普图和 9 张故事图到 `prototype/public/assets/harness/white-champaca/`。

验证结果：

```text
山楂树：science 8 scenes, story 9 scenes, 17 jobs, 17 clips
白兰树：science 8 scenes, story 9 scenes, 17 jobs, 17 clips
```

构建说明：

`npm run build` 通过。当前静态原型会出现 Vite chunk size warning，因为两套真实样例的长文本和 Prompt 快照都被打进前端 bundle。真实开发时应改为按项目接口加载数据。


## 9. TrackPromptPlan 与文本模型边界更新

截至 2026-06-11，已将导入后 Prompt 链路调整为：

```text
TrackSourceCorpus
-> TrackPromptPlan
-> SceneContext
-> PromptDraft
-> Mock VideoGenerationRequest
```

本次调整确认：

- 每条 Track 会先整理整篇正文 `fullText` 和每页 `text/imagePrompt`。
- 科普 Track 与故事 Track 分别生成独立 TrackPromptPlan。
- 每个 PromptDraft 都引用对应 `trackPromptPlanId`。
- Harness 中的 PromptDraft `generatedBy` 改为 `mockTextProvider`。
- 正式产品主链路必须由 TextModelProvider 生成 TrackPromptPlan 和 PromptDraft；MockTextProvider 只用于开发测试与页面联调。

验证结果：

```text
山楂树：2 TrackPromptPlan, 17 SceneContext, 17 PromptDraft, 17 jobs, 17 clips
白兰树：2 TrackPromptPlan, 17 SceneContext, 17 PromptDraft, 17 jobs, 17 clips
```

验证命令：

```bash
cd mvp-harness
npm test
```


## 10. 分镜展示对象与原型信息结构更新

截至 2026-06-11，已补齐 TrackPromptPlan 的产品展示字段，并让分镜脚本页不再用正文截断代替场景名。

新增/更新：

```text
docs/规划文件/17-文本模型Prompt生成契约与流程.md
mvp-harness/src/promptCompiler.mjs
mvp-harness/src/run-sample.mjs
mvp-harness/src/assert-sample-output.mjs
mvp-harness/src/build-prototype-data.mjs
mvp-harness/package.json
mvp-harness/README.md
prototype/src/harnessSampleData.js
prototype/src/App.jsx
prototype/src/styles.css
```

本次确认的 pagePlan 展示字段：

- `sceneDisplayName`：场景名，不再直接截断正文。
- `sceneOneLineSummary`：列表副标题。
- `sourceTextSummary`：原始正文摘要。
- `visualBrief`：画面描述摘要。
- `knowledgePoint` / `storyBeat`：科普知识点或故事节点。
- `shotGoal`：本镜头视频化目标。
- `reviewFocus`：用户审看重点。
- `durationPlan`：目标时长和时长策略。

原型分镜页已调整：

- 左侧列表展示“场景编号 + 场景名 + 一句话摘要”。
- 顶部显示 TrackPromptPlan 的轨道理解和结构。
- 右侧显示模型理解、来源核对、完整 Prompt 块、生成参数、一致性引用和审看重点。
- Prompt 块从 5 个展示项改为读取 Harness 输出的 11 个结构化块。
- 状态列改为 `Prompt 状态`、`片段状态`，减少概念混淆。

验证命令：

```bash
cd mvp-harness
npm test
npm run build:prototype-data

cd ../prototype
npm run build
```

验证结果：

```text
山楂树：2 TrackPromptPlan, 17 SceneContext, 17 PromptDraft, 17 jobs, 17 clips
白兰树：2 TrackPromptPlan, 17 SceneContext, 17 PromptDraft, 17 jobs, 17 clips
prototype build: passed
```

构建说明：

`npm run build` 仍有 Vite chunk size warning，原因是静态原型内嵌两套真实样例长文本和 Prompt 快照。真实开发时应改为按项目接口加载数据。
