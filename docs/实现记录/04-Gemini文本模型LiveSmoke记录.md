# Gemini 文本模型 Live Smoke 记录

> 日期：2026-06-12  
> 对应规划：`../规划文件/19-最小MVP模型接入执行计划.md`、`../规划文件/20-关键链路设计Review检查清单.md`。  
> 目的：验证 mvp-harness 不只是构建请求包，而是能真实调用 Gemini 3.1 Pro Preview，完成 TrackPromptPlan -> PromptDraft 的最小文本模型执行闭环。

## 1. 安全处理

用户提供的 Gemini 凭据位于本地 `key文件/` 目录。该目录已加入 Git 忽略规则。

本次实现遵守以下约束：

- 不在代码中硬编码 key、private key、token 或 client email。
- 不在 console 输出凭据内容。
- 不在 manifest、validation report 或 raw 产物中写入凭据字段。
- Provider 输出只记录 `authType=service_account`、`backend=vertex_ai`、`location=global` 和模型名。
- 已扫描 live smoke 输出目录，未发现 `private_key`、`client_email`、`access_token`、`refresh_token`、API key 或 private key block。

## 2. 已落地代码

新增文件：

```text
mvp-harness/src/geminiTextProvider.mjs
mvp-harness/src/run-text-model.mjs
mvp-harness/src/textModelValidation.mjs
```

修改文件：

```text
.gitignore
mvp-harness/package.json
mvp-harness/src/promptCompiler.mjs
mvp-harness/src/textModelContract.mjs
```

关键能力：

- `GeminiTextProvider` 支持 service account OAuth 调用 Vertex Gemini。
- `run-text-model.mjs` 支持 `--dry-run` 和 `--live`。
- 默认文本模型统一为 `gemini-3.1-pro-preview`。
- 文本模型执行顺序为真实两阶段：先生成 TrackPromptPlan，再用真实 TrackPromptPlan 生成 PromptDraft。
- raw response、parsed result、validation report、manifest 均落盘。
- JSON parse 失败或业务校验失败时，保留 raw output 并触发一次 repair retry。

## 3. 第一次 Live Smoke 发现的问题

命令范围：

```bash
npm run run:text-model -- --live --track-type science --limit-scenes 1 --run-id live-smoke-gemini31 ../docs/绘本样例/植物/树木与灌木/山楂树
```

结果：

```text
validatedTrackPromptPlans=0
failedTrackPromptPlans=1
validatedPromptDrafts=0
```

原因：Gemini 生成了系统外的 `sceneType`，例如 `establishing_shot`、`phenomenon_display`、`mechanism_explanation`。

判断：这不是模型不可用，也不是认证失败，而是 Prompt/schema 对枚举约束不够硬。

修正：

- 在 `textModelContract.mjs` 中新增 `sceneTypeTaxonomy`。
- 在 TrackPromptPlan schema 中加入 `suggestedSceneTypeAllowedValues`。
- 在 TrackPromptPlan Prompt 中明确：`suggestedSceneType` 必须从白名单复制，不能创造新类型。
- 在 PromptDraft Prompt 中明确：`sceneType` 必须等于输入的 `sceneTypeRuleSnapshot.sceneTypeId`。

## 4. 第二次 Live Smoke 结果

命令范围：

```bash
npm run run:text-model -- --live --track-type science --limit-scenes 1 --run-id live-smoke-gemini31-v2 ../docs/绘本样例/植物/树木与灌木/山楂树
```

结果：

```text
mode=live
provider=gemini
model=gemini-3.1-pro-preview
auth=service_account
selectedTracks=1
selectedScenes=1
validatedTrackPromptPlans=1
failedTrackPromptPlans=0
validatedPromptDrafts=1
failedPromptDrafts=0
```

输出目录：

```text
mvp-harness/output/山楂树/text-model-runs/live-smoke-gemini31-v2/
```

关键观察：

- TrackPromptPlan 第一次输出即通过校验。
- PromptDraft 第一次输出中 `sourceRefs.imageAssetId` 与输入不一致。
- repair retry 后 `sourceRefs` 被修正，PromptDraft 通过校验。

这说明失败回退链路真实生效，不只是文档策略。

通过后的摘要：

```text
trackSummary: 通过红松鼠果果的视角，生动科普山楂树的生长环境、形态特征、花果特点、食用价值及生命循环过程。
first sceneDisplayName: 认识山楂树
first suggestedSceneType: science_establishing
first knowledgePoint: 山楂树是结出红彤彤小果子的植物。
promptDraft sceneTypeId: science_establishing
promptDraft blockCount: 11
promptDraft durationSeconds: 8
```

## 5. 验证命令

```bash
cd /mnt/meiying/PictureBook_Video_Studio/mvp-harness
npm run dry:text-model -- --track-type science --limit-scenes 1 --run-id dry-check-v2 ../docs/绘本样例/植物/树木与灌木/山楂树
npm run run:text-model -- --live --track-type science --limit-scenes 1 --run-id live-smoke-gemini31-v2 ../docs/绘本样例/植物/树木与灌木/山楂树
npm run test:text-model-requests
npm test
```

验证结果：

- dry-run 通过，不加载凭据，不调用模型。
- live smoke 通过，完成 1 个 TrackPromptPlan 和 1 个 PromptDraft。
- `npm run test:text-model-requests` 通过。
- `npm test` 通过。

## 6. 当前阶段判断

当前已经从“请求闭环”推进到“最小执行闭环 smoke 通过”。

准确说法：

```text
已完成：山楂树 / 科普轨 / 1 个 Scene 的 Gemini 3.1 Pro Preview live smoke。
未完成：山楂树全量 2 条 Track、白兰树全量 2 条 Track、34 个 Scene 的完整 live-full 验证。
```

因此下一步不应回到 Mock 或重新搭骨架，而应扩大真实模型验证范围。

## 7. 建议下一步

优先顺序：

1. 对山楂树跑完整 live-full：科普 + 故事，17 个 Scene。
2. 检查 `validation-report.json` 中是否有可归纳的模型错误模式。
3. 再对白兰树跑完整 live-full，确认不同绘本样例是否稳定。
4. 稳定后再做 `ConfirmedPromptSnapshot -> VideoGenerationRequest` adapter。

## 8. 山楂树完整 Live Full 记录

### 8.1 第一轮完整运行

命令范围：

```bash
npm run run:text-model -- --live --run-id live-full-hawthorn-gemini31 ../docs/绘本样例/植物/树木与灌木/山楂树
```

结果：

```text
selectedTracks=2
selectedScenes=17
validatedTrackPromptPlans=2
failedTrackPromptPlans=0
validatedPromptDrafts=14
failedPromptDrafts=3
```

失败模式：

- TrackPromptPlan 稳定，科普轨和故事轨均一次通过。
- PromptDraft 的主要问题集中在 `sourceRefs`：Gemini 常把输出写成 `referenceImageAssetId` / `narrationAudioAssetId`，或写成数组，而不是标准 `{ imageAssetId, audioAssetId }`。
- 个别 repair 输出在合法 JSON 后多输出一个额外 `}`，导致解析失败。

判断：这不是模型理解整本绘本失败，而是输出规范和执行器鲁棒性不足。

### 8.2 修复点

代码修复：

- `geminiTextProvider.mjs`：JSON 解析改为提取第一个完整平衡 JSON 对象，容忍模型在 JSON 后追加额外闭合符号。
- `textModelValidation.mjs`：增加 `sourceRefs` 规范化，只要模型输出能明确映射回当前请求图片/音频，就统一转成标准 `{ imageAssetId, audioAssetId, trackPromptPlanId }`。
- `textModelContract.mjs`：PromptDraft Prompt 明确要求 `sourceRefs` 使用标准字段，禁止数组和别名字段。

注意：这不是放松校验。最终输出仍必须回到标准字段，后续 UI 和视频模型不需要兼容多种 sourceRefs 形态。

### 8.3 第二轮完整运行

命令范围：

```bash
npm run run:text-model -- --live --run-id live-full-hawthorn-gemini31-v2 ../docs/绘本样例/植物/树木与灌木/山楂树
```

结果：

```text
selectedTracks=2
selectedScenes=17
validatedTrackPromptPlans=2
failedTrackPromptPlans=0
validatedPromptDrafts=17
failedPromptDrafts=0
```

补充统计：

```text
TrackPromptPlan: 2/2 validated, both attempt=1
PromptDraft: 17/17 validated
PromptDraft repair: 1/17, prompt-science-scene-06
```

输出目录：

```text
mvp-harness/output/山楂树/text-model-runs/live-full-hawthorn-gemini31-v2/
```

安全检查：

- 已扫描第二轮 live-full 输出目录，未发现 `private_key`、`client_email`、`access_token`、`refresh_token`、API key 或 private key block。
- `key文件/` 仍被 `.gitignore` 命中。

回归测试：

```text
npm run test:text-model-requests: PASS
npm test: PASS
```

### 8.4 阶段判断更新

当前准确状态：

```text
山楂树完整文本模型 live-full 已通过。
白兰树完整文本模型 live-full 未验证。
ConfirmedPromptSnapshot -> VideoGenerationRequest adapter 未实现。
```

下一步建议：

1. 跑白兰树完整 live-full，确认不同绘本样例是否同样稳定。
2. 如果白兰树也通过，再把 Gemini 输出结果转成可供 UI 审看的真实 PromptDraft 数据包。
3. 然后实现 `ConfirmedPromptSnapshot -> VideoGenerationRequest` adapter。

## 9. 前端预览接入

本次已把山楂树 `live-full-hawthorn-gemini31-v2` 的真实 Gemini 输出接入静态原型，方便直接查看模型生成结果。

新增文件：

```text
mvp-harness/src/build-gemini-preview-data.mjs
prototype/src/geminiLivePreviewData.js
```

修改文件：

```text
mvp-harness/package.json
prototype/src/App.jsx
prototype/src/styles.css
```

新增能力：

- `npm run build:gemini-preview` 可把 live-full 结果转换为前端数据。
- 原型侧边栏新增 `Gemini 结果` 页面。
- 页面可查看 run 摘要、TrackPromptPlan 轨道理解、Scene 列表、Prompt 块、正向 Prompt、反向 Prompt、视频参数和 sourceRefs。
- 不覆盖原有 Mock 原型数据，便于对比真实模型输出和原型主流程。

安全处理：

- 前端数据不包含 `rawResult`。
- 已扫描 `prototype/src/geminiLivePreviewData.js`、`prototype/src/App.jsx` 和 `prototype/dist`，未发现 private key、client email、access token、API key 或 private key block。
- 原型设置页的 API key 形态占位字符串已改为 `已配置：本地凭据文件`，避免误判。

本地预览：

```text
http://127.0.0.1:5174/?view=geminiPreview&fresh=gemini-live
```

## 9. 动态 Prompt 契约更新

用户审看山楂树 live-full 结果后发现：Prompt 虽然稳定，但多数镜头只描述“树叶轻摇、光影微变、镜头极慢推进、角色轻微眨眼”等微动，生成出来的视频容易接近静态绘本。

因此本次调整不再把 `low / medium / high` 作为产品层动态设计的核心。新的 PromptDraft 必须显式输出：

```ts
motionIntent:
  | 'stable_observation'
  | 'guided_motion'
  | 'character_action'
  | 'process_action';

motionPlan: Array<{
  time: string;
  action: string;
  camera: string;
  environment: string;
}>;
```

设计判断：

- `motionIntent` 表示本镜头为什么要动，以及应该以什么方式动。
- `motionPlan` 表示 8 秒片段内的 3 到 4 段动作时间线。
- 科普镜头不一定都要大动作，但必须有观察路径、结构展示或过程表达。
- 故事镜头应优先有角色动作、情绪反应、发现、靠近、递交、品尝等可见动作。
- `videoParams.motionStrength` 仍保留，但只作为下游视频模型 adapter 参数，不再替代动态设计。

同步修改：

- `textModelContract.mjs`：PromptDraft schema 新增 `motionIntent`、`motionPlan`，并把 `motion_plan` 加入必需 Prompt block。
- `textModelValidation.mjs`：校验 motionIntent 白名单、motionPlan 步骤数量和字段完整性，并提示过静态动作。
- `promptCompiler.mjs`：Mock/Harness 输出也包含 motionIntent、motionPlan 和动作时间线块。
- `build-gemini-preview-data.mjs`、`App.jsx`、`styles.css`：Gemini 结果页支持展示动态目的和动作时间线。

当前状态：

```text
代码和文档已更新为新的动态 Prompt 契约。
本节记录的是契约变更原因；新契约 live-full 结果见下一节 live-full-hawthorn-motion-v1。
```

## 10. 新契约 Live Full 与分镜脚本合并

本次按新的动态 Prompt 契约重新运行山楂树 full live：

```bash
npm run run:text-model -- --live --run-id live-full-hawthorn-motion-v1 ../docs/绘本样例/植物/树木与灌木/山楂树
```

结果：

```text
selectedTracks=2
selectedScenes=17
validatedTrackPromptPlans=2
failedTrackPromptPlans=0
validatedPromptDrafts=17
failedPromptDrafts=0
```

新结果已生成前端数据：

```bash
npm run build:gemini-preview -- --run-id live-full-hawthorn-motion-v1 --subject 山楂树
```

关键观察：

- `motionIntent` 分布为 `character_action=8`、`stable_observation=5`、`guided_motion=3`、`process_action=1`。
- 新 PromptDraft 已能输出更明确的动作时间线，例如角色抬爪、探身、打滚、表情变化、镜头跟随视线等。
- `motionStrength` 仍保留在 `videoParams`，但只作为视频模型 adapter 参数，不再作为主界面的动态策略。

前端调整：

- 删除主导航中的 `Gemini 结果` 入口。
- 移除独立 `GeminiPreviewPage` 页面组件。
- 将 `geminiLivePreviewData` 转换为分镜脚本页可用的 `tracks/scenes` 数据结构。
- 分镜脚本页现在直接展示真实文本模型结果：场景名、镜头目标、Prompt 状态、动作时间线、Prompt blocks、生成参数和审看门禁。
- 页面文案使用“文本模型结果”，避免把正式产品流程绑定到 Gemini 品牌；Gemini 只作为当前默认 TextModelProvider。

验证：

```text
prototype npm run build: PASS
本地静态预览 http://127.0.0.1:5174/?view=storyboard 可访问
敏感字段扫描：未发现 private_key / client_email / access_token / refresh_token / API key / private key block
```

