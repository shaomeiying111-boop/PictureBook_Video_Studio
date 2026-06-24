# 关键链路设计 Review 检查清单

> 日期：2026-06-12  
> 目的：把本轮交接误判和模型接入闭环 review 中暴露的问题固化为长期检查清单，避免后续再次出现“阶段判断不准、文档写了但工程没闭环、校验遗漏、失败回退不可执行”等问题。  
> 适用范围：模型接入、Prompt 生成、视频生成、片段审看、导出、导入分析、一致性资产和任何跨页面/跨对象的关键链路。

## 1. 本次暴露的问题

本轮问题不是单个文档写错，而是 review 方法需要更严格。

已经暴露的典型问题：

- 交接文档保留了旧阶段判断，导致新对话把已完成的 Mock/Harness 闭环误认为下一步。
- 把“规划文档里定义了闭环”误认为“工程上已经可执行闭环”。
- 文本模型请求包一次性生成 TrackPromptPlan 请求和 PromptDraft 请求，但 PromptDraft 仍基于 Mock TrackPromptPlan，尚未形成真实两阶段链路。
- 校验函数偏字段形状校验，没有完全覆盖业务规则、幻觉检测、必需块、sceneType 白名单、consistencyRefs 等关键约束。
- 失败回退在文档中定义了，但还没有执行器保存 raw output、解析错误、重试记录和回退状态。
- VideoGenerationRequest adapter 已落地，当前 MockVideoProvider 已改为走统一请求契约；真实视频 Provider Adapter 尚未接入。

因此以后不能只问“有没有写”，必须问“是否可运行、可校验、可回放、可回退、可继续进入下一环”。

## 2. Review 的基本原则

### 2.1 先判断阶段，再判断方案

每次推进前必须先回答：

```text
当前已经完成什么？
当前真正缺什么？
下一步是不是重复已完成工作？
下一步是不是跳过了必要前置条件？
```

不能因为文档里出现过“Mock”“骨架”“Harness”，就把它们自动当成下一步。必须结合当前实现状态判断。

### 2.2 区分四种闭环

| 闭环类型 | 判断标准 | 是否足够进入下一步 |
| --- | --- | --- |
| 文档闭环 | 文档写清楚输入、输出、流程和规则 | 不够，只能作为设计依据。 |
| 请求闭环 | 能构造请求包和 Prompt messages | 不够，只能说明可调用模型。 |
| 执行闭环 | 能调用模型、解析输出、校验、保存、失败回退 | 可以进入真实模型试跑。 |
| 产品闭环 | 用户能审看、修改、确认，并进入下一页面状态 | 可以进入 MVP 用户流程验证。 |

以后说“闭环”时必须说明是哪一种闭环。

### 2.3 文档和代码必须双向核对

- 文档中定义的关键对象，代码里必须能找到对应构建或转换点。
- 代码中已有的对象，文档里必须说明它在流程中的角色。
- 文档写了失败回退，代码里必须有执行器或明确标记“未实现”。
- 文档写了校验规则，测试里必须至少覆盖关键规则。

## 3. 关键链路 Review 顺序

以后 review 关键链路时，必须按以下顺序执行。

### Step 1 阶段状态核对

检查：

- 当前是规划、原型、Harness、模型接入、真实 MVP，还是生产化阶段？
- 上一阶段的验收是否已经完成？
- 文档和交接记录有没有旧阶段判断残留？
- 下一步是否重复了已完成任务？

输出：

```text
已完成：...
未完成：...
下一步主线：...
明确不做：...
```

### Step 2 输入完整性核对

检查每个模型或流程任务是否明确输入：

- 来源是什么。
- 是否必需。
- 是否可以为空。
- 是否需要脱敏。
- 是否会引入其他项目数据。
- 是否包含本步骤必须理解的全局上下文。

模型接入中特别检查：

- TrackPromptPlan 必须输入 `fullText`，不能只看单页。
- PromptDraft 必须输入当前 Scene、TrackPromptPlan.pagePlan、模板规则、视频模型限制。
- 不传本地绝对路径、API Key、内部服务地址给模型。

### Step 3 输出对象核对

检查输出是否满足：

- 有 schemaVersion。
- 有稳定 ID 或能生成稳定 ID。
- 有 sourceRefs，能追溯输入。
- 有 status，能进入状态机。
- 有 validationErrors 或 riskNotes，能表达失败/风险。
- 有 createdAt / modelUsed / providerId 等审计信息。
- 能被 UI 展示，不需要 UI 用正文或 prompt 临时替代。

### Step 4 Process 依赖核对

不要只画直线流程，要检查依赖是否真实存在。

例如文本模型链路必须是：

```text
TrackSourceCorpus
-> 真实 TrackPromptPlan 输出
-> 校验通过
-> 用真实 TrackPromptPlan 重建 SceneContext
-> PromptDraft 请求
-> 真实 PromptDraft 输出
-> 校验通过
-> 用户确认
-> ConfirmedPromptSnapshot
-> VideoGenerationRequest
```

如果 PromptDraft 请求仍使用 Mock TrackPromptPlan，就不能声称真实二阶段闭环完成。

### Step 5 校验层核对

校验必须至少分四层：

| 校验层 | 目的 | 示例 |
| --- | --- | --- |
| 结构校验 | 输出是不是合法对象 | JSON parse、必需字段、数组长度。 |
| 引用校验 | 输出是否引用正确输入 | sceneId、trackId、imageAssetId、trackPromptPlanId。 |
| 业务校验 | 是否符合产品规则 | sceneType 白名单、必需 promptBlocks、未确认资产不可引用。 |
| 幻觉校验 | 是否新增不应新增的信息 | 新角色、新知识点、新场景、改画风、改构图。 |

只做结构校验不够。

### Step 6 失败回退核对

每个关键步骤必须回答：

- 失败在哪里记录？
- raw output 是否保存？
- 解析失败是否可重试？
- 重试 prompt 如何变化？
- 校验失败是否阻断下一步？
- 单 Scene 失败是否影响整条 Track？
- Provider 不可用时是否能回退 Mock？
- 回退结果在 UI 是否明确标记为模拟结果？

如果这些没有工程实现，只能写“策略已定义，执行器未实现”。

### Step 7 状态和门禁核对

每个页面动作必须有状态门禁：

- 未确认 PromptDraft 不能进入视频生成。
- 生成失败不能进入通过状态。
- 需重生片段不能进入可导出状态。
- Track 中仍有待审看或缺片段时不能导出。
- Mock 结果不能伪装成真实模型结果。

### Step 8 可回放和可审计核对

关键对象必须能回放：

- request payload。
- prompt messages。
- model raw output。
- parsed result。
- validation result。
- retry history。
- final accepted snapshot。

没有这些，后续问题无法定位是输入、Prompt、模型、校验还是用户修改导致。

### Step 9 UI 映射核对

所有模型输出字段都要回答：

- 用户在哪里看到？
- 用户是否需要编辑？
- 用户是否需要确认？
- 如果字段失败或缺失，UI 如何提示？
- UI 是否会误用其他字段顶替它？

例如：`sceneDisplayName` 缺失时，不能让 UI 直接截断正文当场景名而不提示。

### Step 10 交接文档核对

每次新建或更新交接文档，必须检查：

- 是否保留旧阶段判断。
- 是否把已完成工作写成下一步。
- 是否明确下一步主线。
- 是否明确不要做什么。
- 是否指向最新的关键文档。
- 是否会让新对话回到已完成任务。

## 4. 模型接入专项检查清单

### 4.1 TextModelProvider 接入前必须满足

- 已有 TrackPromptPlan 请求构建器。
- 已有 PromptDraft 请求构建器。
- 已有 system/user messages 构建器。
- 已有输出 schema 或严格 validator。
- 已有 raw output 保存位置。
- 已有 JSON parse 和错误记录。
- 已有自动重试策略。
- 已有 MockTextProvider fallback。
- 已有二阶段执行顺序，不是一次性并行生成所有请求。

### 4.2 TrackPromptPlan 必查项

- 输入包含整条 Track 的 `fullText`。
- 每页包含 `text`、`imagePrompt`、`imageAssetId`、`audioAssetId`。
- 输出 pagePlans 覆盖所有 sceneId，且不重复。
- 科普 Track 有 `knowledgePoint`。
- 故事 Track 有 `storyBeat`。
- `sceneDisplayName` 是简短场景名，不是正文截断。
- `suggestedSceneType` 来自允许列表。
- 风格和连续性是建议，不自动锁定未确认资产。

### 4.3 PromptDraft 必查项

- 输入包含 SceneContext 和真实 TrackPromptPlan.pagePlan。
- 输出包含所有必需 promptBlocks。
- positivePrompt 面向图生视频，不是重新生成图片。
- negativePrompt 包含禁止新增角色、禁止改构图、禁止改画风、禁止文字水印、禁止主体漂移。
- videoParams 符合目标视频模型能力。
- consistencyRefs 只能引用已确认资产。
- sourceRefs 完整指向 imageAssetId、audioAssetId、textSourceId、trackPromptPlanId。

### 4.4 VideoModelProvider 接入前必须满足

- PromptDraft 已确认并形成 ConfirmedPromptSnapshot。
- VideoGenerationRequest 字段和视频模型 Adapter 对齐。
- provider-specific request 不改写剧情或知识点。
- 生成任务保存 inputSnapshot。
- 失败能回到 PromptDraft 或重新生成任务。
- 成功只进入片段审看，不自动通过。

## 5. Review 输出格式

以后用户要求 review 关键部分时，回答必须按这个结构：

```text
结论：能否进入下一步。

P0 阻断：不解决会导致链路不可执行的问题。
P1 高风险：会导致模型输出不可控、不可追溯或 UI 误导的问题。
P2 改进：不阻断，但会影响质量或维护性的问题。

闭环推演：从输入到输出逐步走一遍，指出断点。

建议下一步：只列 1-3 个最应该先做的动作。
```

不要只给泛泛的“还需要注意”。必须指出具体断点和文件/对象。

## 6. 本项目当前已知断点

截至 2026-06-12，最小 MVP 模型接入不能被描述为“已经闭环”。准确状态如下。

已完成：

- 已经定义 TextModelProvider 需要承担的两类任务：TrackPromptPlan 和 PromptDraft。
- 已经能从山楂树、白兰树样例生成文本模型请求包。
- 已经能输出每个 Track 的请求 messages 和 schema 描述。
- 已经能用测试确认请求包数量、输入来源和基础字段存在。

未完成：

- PromptDraft 请求仍然基于 Mock TrackPromptPlan，不是基于真实模型返回的 TrackPromptPlan。
- 当前 validator 仍偏结构校验，缺少业务校验、幻觉校验、引用校验和一致性校验。
- 还没有真实 TextModelProvider runner，不能保存 raw output、解析结果、重试记录和失败状态。
- ConfirmedPromptSnapshot 到 VideoGenerationRequest 的 adapter 已落地。
- MockVideoProvider 已对齐最新 VideoGenerationRequest 契约。
- 真实视频 Provider Adapter、远程视频下载和异步任务轮询尚未落地。

因此下一步应该优先补“真实两阶段执行器 + 严格校验 + 失败记录”，而不是继续扩展 UI 或重复 Mock 导入。

## 7. 下次继续时的默认动作

如果新的上下文继续推进最小 MVP 模型接入，应默认按以下顺序处理：

1. 读取 `19-最小MVP模型接入执行计划.md`、`17-文本模型Prompt生成契约与流程.md` 和本文件。
2. 先确认当前阶段是“请求闭环已完成，执行闭环未完成”。
3. 实现 TextModelProvider runner 的最小接口：调用、保存 raw、解析、校验、重试、回退。
4. 让 PromptDraft 的输入来自真实 TrackPromptPlan 输出，而不是 Mock TrackPromptPlan。
5. 补齐关键 validator 和测试，再进入真实模型试跑。

除非用户明确要求，否则不要把下一步重新定义为“搭骨架、迁移 importer、Mock 跑通”。这些已经不是当前主线。

## 8. 禁止模糊表述

后续讨论和文档中避免使用容易误导的说法。

| 不准确说法 | 应改为 |
| --- | --- |
| MVP 已经闭环 | 说明是文档闭环、请求闭环、执行闭环还是产品闭环。 |
| Prompt 已经生成 | 说明是 Mock 生成、请求包生成，还是由真实模型生成并通过校验。 |
| 模型接入已经完成 | 说明是否已经有 provider runner、raw output 保存、重试、fallback 和 UI 状态。 |
| 已支持导出 | 说明是原型状态演示、Mock Manifest，还是真实 FFmpeg 产物。 |
| 一致性资产已支持 | 说明是 UI 原型、候选资产、已确认资产，还是生成请求中真实引用。 |

## 9. 经验总结

本轮最重要的经验是：越关键的链路，越不能只看“文档是否写清楚”，必须继续追问“代码是否按这个顺序运行”“失败时是否能停住”“用户是否能看见并修正”“下一环是否真的消费了上一环的产物”。

以后推进复杂链路时，必须保持三个习惯：

- 先做阶段判断，再做方案设计。
- 先推演端到端数据流，再补页面和交互。
- 每次交接都写清楚“下一步做什么”和“明确不再做什么”。

