# 最小 MVP 模型接入执行计划

> 日期：2026-06-11  
> 范围：明确下一阶段最小 MVP 如何接入真实模型，尤其是 Prompt 怎么写、输入是什么、输出是什么、中间 process 如何组织、如何校验和如何回退。本文承接 `16-导入后Prompt生成与模型接入协议.md`、`17-文本模型Prompt生成契约与流程.md`，并纠正“继续做 Mock 闭环”的误判。

## 1. 当前阶段判断

Harness 和静态原型已经证明了基础闭环：

```text
绘本素材包
-> TrackSourceCorpus
-> TrackPromptPlan / SceneContext / PromptDraft
-> Mock VideoGenerationRequest / GenerationJob / ClipCandidate
-> 片段审看
-> Track 级导出门禁
```

所以下一步不应该再回到：

- 重新建立 Mock 闭环。
- 重新证明导入固定绘本素材包。
- 重新讨论页面是否能展示内嵌样例。

下一步应该进入：

```text
最小 MVP 模型接入
= 真实 TextModelProvider 生成 TrackPromptPlan 和 PromptDraft
+ 明确 VideoModelProvider 的请求输入
+ 保留 Mock Provider 作为回退和测试基线
```

## 2. MVP 模型接入分层

### 2.1 第一优先级：文本模型接入

先接真实文本模型，原因是 PromptDraft 质量决定后续视频生成质量。

目标：

```text
TrackSourceCorpus
-> real TextModelProvider
-> TrackPromptPlan JSON
-> SceneContext
-> real TextModelProvider
-> PromptDraft JSON
-> 用户确认
-> VideoGenerationRequest
```

### 2.2 第二优先级：视频模型 Adapter

视频模型接入不是先写死某个厂商，而是先让 `VideoGenerationRequest` 结构稳定。

目标：

```text
ConfirmedPromptSnapshot + referenceImage + modelConfig
-> VideoModelAdapter
-> provider-specific request
-> GenerationJob
-> ClipCandidate
```

真实图生视频 Provider 可以在文本模型链路稳定后接入。MockVideoProvider 仍保留用于无成本测试。

## 3. 必需输入

### 3.1 TrackPromptPlan 生成输入

| 输入 | 来源 | 是否必需 | 用途 |
| --- | --- | --- | --- |
| ProjectContext | manifest / project | 必需 | 主题、模板、画幅、语言、目标年龄。 |
| TrackSourceCorpus | content + import | 必需 | 整条科普或故事正文、逐页文本、逐页 imagePrompt。 |
| PageAssetRefs | import assets | 必需 | 每页图片和音频引用，不传本地绝对路径给模型。 |
| ProjectStyleProfile | 导入分析 | 推荐 | 全书统一画风、色彩、构图风格。 |
| ConsistencyCandidates | 自动提取 | 可选 | 让模型知道候选主体/角色，但不能自动锁死。 |
| ConfirmedConsistencyAssets | 用户确认 | 可选 | 对跨页主体、角色、地点形成强约束。 |
| PromptPolicy | 系统规则 | 必需 | 不新增主体、不改画风、不改构图、不伪造知识。 |
| OutputSchema | 本地定义 | 必需 | 要求模型输出可校验 JSON。 |

核心原则：`fullText` 必须输入给模型。不能只把单页 `text` 和 `imagePrompt` 发给模型，否则模型无法理解整条科普或故事结构。

### 3.2 PromptDraft 生成输入

| 输入 | 来源 | 是否必需 | 用途 |
| --- | --- | --- | --- |
| SceneContext | Scene + assets | 必需 | 当前页事实、图片、音频、文本、画面描述。 |
| TrackPromptPlan.pagePlan | 文本模型上一步输出 | 必需 | 当前页在整条视频中的作用、镜头目标和风险提示。 |
| PromptTemplateSnapshot | 模板规则页 | 必需 | 规定 Prompt blocks 和输出结构。 |
| SceneTypeRuleSnapshot | Prompt 规则 | 必需 | 主体介绍、结构观察、故事推进等分镜类型约束。 |
| TargetVideoModelProfile | 模型设置 | 必需 | 目标图生视频模型能力、参数边界、禁用项。 |
| ConfirmedConsistencyAssets | 一致性资产 | 可选 | 已确认跨页一致性约束。 |
| PreviousReviewFeedback | 审看反馈 | 重生时必需 | 根据失败原因改写 Prompt。 |

## 4. 必需输出

### 4.1 TrackPromptPlanResult

模型必须输出 JSON，不允许输出 Markdown 说明。

```ts
type TrackPromptPlanResult = {
  schemaVersion: 'track-prompt-plan/v1';
  trackId: string;
  trackType: 'science' | 'story' | 'custom';
  trackTitle: string;
  trackSummary: string;
  structure: string[];
  globalStyleNotes: string[];
  continuityNotes: string[];
  pagePlans: Array<{
    sceneId: string;
    order: number;
    sceneDisplayName: string;
    sceneOneLineSummary: string;
    sourceTextSummary: string;
    visualBrief: string;
    knowledgePoint?: string;
    storyBeat?: string;
    sceneIntent: string;
    shotGoal: string;
    suggestedSceneType: string;
    durationPlan: {
      targetSeconds: number;
      reason: string;
    };
    reviewFocus: string[];
    riskNotes: string[];
    possibleConflicts: string[];
  }>;
};
```

### 4.2 PromptDraftResult

```ts
type PromptDraftResult = {
  schemaVersion: 'prompt-draft/v1';
  sceneId: string;
  trackId: string;
  sceneType: string;
  promptBlocks: Array<{
    id: string;
    label: string;
    content: string;
  }>;
  positivePrompt: string;
  negativePrompt: string;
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
  videoParams: {
    aspectRatio: string;
    durationSeconds: number;
    // 仅作为下游视频模型 adapter 参数，不作为产品层动态策略。
    motionStrength: 'low' | 'medium' | 'high';
    cameraMotion: string;
    preserveComposition: boolean;
    audioDriven: boolean;
  };
  consistencyRefs: string[];
  sourceRefs: {
    imageAssetId: string;
    audioAssetId?: string;
    textSourceId: string;
    trackPromptPlanId: string;
  };
  validationHints: string[];
  riskNotes: string[];
};
```

### 4.3 VideoGenerationRequest

```ts
type VideoGenerationRequest = {
  requestId: string;
  providerId: string;
  modelName: string;
  sceneId: string;
  trackId: string;
  promptDraftId: string;
  promptVersion: number;
  inputImageAssetId: string;
  positivePrompt: string;
  negativePrompt: string;
  aspectRatio: string;
  durationSeconds: number;
  motionStrength: 'low' | 'medium' | 'high';
  cameraMotion: string;
  audioAssetId?: string;
  metadata: {
    projectId: string;
    consistencyRefs: string[];
    sourceSnapshotId: string;
  };
};
```

## 5. Prompt 写法

### 5.1 TrackPromptPlan 生成 Prompt

Prompt 必须包含五段：

1. 角色：你是儿童科普/故事绘本视频化的分镜规划模型。
2. 任务：基于整条 Track 的 fullText 和逐页 text/imagePrompt，生成 TrackPromptPlan。
3. 规则：不新增事实，不改变图片主体，不把单页对象自动升级为全局角色。
4. 输入：ProjectContext、TrackSourceCorpus、StyleProfile、ConsistencyAssets。
5. 输出：严格 JSON，符合 `TrackPromptPlanResult`。

示意：

```text
你需要先理解整条视频，而不是逐页孤立生成。
请根据 fullText 判断整体结构，根据每页 text 判断知识点或剧情节点，根据每页 imagePrompt 判断画面主体、场景、构图和可运动元素。
不要新增未在正文或画面描述中出现的角色、场景、知识点。
输出必须是合法 JSON，不要 Markdown，不要解释。
```

### 5.2 PromptDraft 生成 Prompt

Prompt 必须包含六段：

1. 当前 Scene 的事实：图片、正文、画面描述、音频引用。
2. TrackPromptPlan.pagePlan：当前页在整条视频中的作用。
3. SceneTypeRule：当前镜头类型的运动、运镜、时长建议。
4. 一致性约束：已确认主体、角色、地点、风格。
5. 视频模型限制：目标模型、画幅、时长、运动强度、禁用项。
6. 输出 JSON Schema：`PromptDraftResult`。

示意：

```text
请把当前绘本页转成图生视频 Prompt。输入图片是主视觉事实，必须保持构图、主体外观和画风。
Prompt 应描述可生成的视频动作编排：本镜头的动态目的、3 到 4 段动作时间线、角色/主体动作、镜头路径和环境变化。
不要只写“树叶轻晃、光影轻变、镜头轻推”这类近似静态的微动。
motionIntent 必须从 stable_observation / guided_motion / character_action / process_action 中选择。
motionPlan 必须按时间段拆分，每段包含 action、camera、environment。
不要新增角色，不要改变场景，不要制造与原图冲突的动作。
输出必须是合法 JSON。
```

## 6. 处理过程

```text
Step 1  读取导入后的 Project / Track / Scene / Asset
Step 2  为每条 Track 构建 TrackSourceCorpus
Step 3  调用 TextModelProvider.generateTrackPromptPlan
Step 4  校验 TrackPromptPlanResult
Step 5  为每个 Scene 构建 SceneContext
Step 6  调用 TextModelProvider.generatePromptDraft
Step 7  校验 PromptDraftResult
Step 8  写入 PromptDraft v1，状态为待确认
Step 9  用户在分镜脚本页审看和确认 Prompt
Step 10 ConfirmedPromptSnapshot 转成 VideoGenerationRequest
Step 11 VideoModelProvider 或 MockVideoProvider 创建 GenerationJob
```

## 7. 校验和失败回退

### 7.1 TrackPromptPlan 校验

必须校验：

- `pagePlans.length === track.pages.length`。
- 每个 `sceneId` 和 `order` 覆盖完整且不重复。
- `sceneDisplayName` 不能直接等于完整正文。
- 科普 Track 必须有 `knowledgePoint`，故事 Track 必须有 `storyBeat`。
- `suggestedSceneType` 必须来自模板规则允许列表。
- 不能出现未在 fullText、page.text、page.imagePrompt、confirmed assets 中出现的新主体。

### 7.2 PromptDraft 校验

必须校验：

- `promptBlocks` 包含必需块。
- `positivePrompt` 不为空，且不是 Markdown。
- `negativePrompt` 包含禁止新增角色、禁止改变画风、禁止重构构图等规则。
- `motionIntent` 必须来自允许列表，并优先符合当前分镜类型默认动态目的。
- `motionPlan` 至少 3 步，每步必须包含时间、主体动作、镜头运动和环境变化。
- `motionPlan` 不能只由“轻微摇动、光影变化、极慢推进”组成，必须能看出可生成的视频动作过程。
- `durationSeconds` 在视频模型允许范围内。
- `inputImageAssetId` 与 Scene 绑定图片一致。
- `consistencyRefs` 只能引用已确认资产。

### 7.3 失败回退

| 失败类型 | 处理 |
| --- | --- |
| JSON 解析失败 | 自动重试一次，Prompt 增加“只输出 JSON”。 |
| Schema 校验失败 | 标记为模型输出错误，保存原始输出供调试。 |
| 新增角色或知识点 | 阻断进入确认，提示用户修改或重生。 |
| 缺少 pagePlan | 阻断整条 Track Prompt 生成。 |
| 单 Scene Prompt 失败 | 不影响其他 Scene，允许单独重试。 |
| Provider 不可用 | 回退 MockTextProvider，但 UI 必须标记“模拟结果”。 |

## 8. 最小实现顺序

下一轮实现不要再从 Mock 闭环开始。应按以下顺序推进：

1. 定义 `TextModelProvider` 接口和请求/响应类型。
2. 把现有 MockTextProvider 改造成同一接口的 fallback。
3. 实现真实文本模型 Adapter，优先支持设置模块中已有的 Gemini 文本模型配置。
4. 先只跑 `generateTrackPromptPlan`，验证山楂树和白兰树 4 条 Track。
5. 再跑 `generatePromptDraft`，验证 34 个 Scene。
6. 把模型输出写回当前 PromptDraft 数据结构。
7. 最后再接 VideoModelProvider 请求转换，不急着真实生成视频。

## 9. 验收标准

最小模型接入完成的判断：

- 山楂树和白兰树的科普/故事 Track 都能由真实文本模型生成 TrackPromptPlan。
- 34 个 Scene 都能由真实文本模型生成 PromptDraft。
- 所有输出通过 JSON Schema 校验。
- 分镜脚本页能展示模型生成的场景名、摘要、镜头目标、Prompt blocks 和参数建议。
- 未确认 PromptDraft 不能进入视频生成队列。
- MockTextProvider 仍可一键回退，用于无成本测试。

## 10. 非目标

本阶段不以这些为完成标准：

- 完整数据库设计。
- 复杂用户系统。
- 多视频模型并行调度。
- 大规模队列和并发控制。
- FFmpeg 真实导出。
- 对所有页面做新一轮视觉重设计。

这些可以在模型 Prompt 链路稳定后再做。
