# 文本模型 Prompt 生成契约与流程

> 日期：2026-06-11  
> 范围：定义导入绘本素材后，TextModelProvider 生成 TrackPromptPlan 和 PromptDraft 时需要接收什么、输出什么、中间如何处理、如何校验和如何失败回退。本文是 `16-导入后Prompt生成与模型接入协议.md` 的细化执行文档。

## 1. 为什么必须先定义输入、输出和 process

这是绘本视频化链路里最关键的环节。原因不是“Prompt 写得好不好”，而是它决定后面所有生成结果是否可控、可追溯、可修正。

如果不先定义输入、输出和过程，会出现这些问题：

1. 模型只看单页，无法理解整篇科普或故事结构。
2. 模型自由发挥，新增角色、改变场景或误解知识点。
3. Prompt 生成失败时，不知道是素材问题、模型问题、模板问题还是校验问题。
4. 后续切换 Gemini、豆包、其他文本模型时，每个 Provider 都各写一套临时逻辑。
5. 片段生成效果不好时，无法反向定位到 TrackPromptPlan、PromptDraft 或视频模型参数。

因此这一步必须先约束为：

```text
输入是结构化事实和规则。
过程是可审计的模型任务链。
输出是可校验的 JSON 对象。
只有校验通过并经用户确认，才允许进入视频生成。
```

## 2. 核心结论

正式链路不应该有“规则版正式 PromptDraft”。

规则、模板和默认运动建议的定位是：

```text
给 TextModelProvider 的结构约束
+ 校验 TextModelProvider 输出的依据
+ MockTextProvider 的测试数据来源
```

正式产品链路：

```text
绘本素材包导入
-> TrackSourceCorpus
-> TextModelProvider 生成 TrackPromptPlan
-> TextModelProvider 生成 PromptDraft
-> 用户审看和确认
-> VideoModelProvider 生成片段
```

开发测试链路：

```text
绘本素材包导入
-> TrackSourceCorpus
-> MockTextProvider 生成测试 TrackPromptPlan / PromptDraft
-> Mock Video Provider 生成测试任务快照
```

Mock 输出只能验证结构闭环，不能代表正式视频 Prompt 质量。

## 3. 总体 process

### 3.1 主流程

```text
Step 0  导入预检
  -> 检查 manifest/content/images/audio
  -> 创建 Project / Track / Scene / Asset / PromptSeed

Step 1  构建 TrackSourceCorpus
  -> 每条 Track 聚合 fullText
  -> 每页保留 text / imagePrompt / imageAssetId / audioAssetId

Step 2  生成 TrackPromptPlan
  -> TextModelProvider 读取整条 Track
  -> 输出轨道摘要、知识或剧情结构、每页意图、镜头类型建议、连续性提示

Step 3  校验 TrackPromptPlan
  -> JSON Schema 校验
  -> sceneId/order 覆盖校验
  -> 科普/故事规则校验
  -> 冲突和风险提示

Step 4  构建 SceneContext
  -> 当前页事实
  -> TrackPromptPlan.pagePlan
  -> ProjectStyleProfile
  -> 已确认一致性资产
  -> PromptTemplate / SceneTypeRule

Step 5  生成 PromptDraft
  -> TextModelProvider 读取 SceneContext + TrackPromptPlan
  -> 输出结构化 Prompt blocks、positivePrompt、negativePrompt、参数建议

Step 6  校验 PromptDraft
  -> 必需块校验
  -> 禁止新增主体校验
  -> 输入图约束校验
  -> 视频模型参数边界校验

Step 7  用户审看确认
  -> 用户可编辑 Prompt blocks
  -> 用户确认后保存 ConfirmedPromptSnapshot

Step 8  进入视频生成
  -> VideoModelAdapter 转换字段
  -> 创建 VideoGenerationRequest / GenerationJob
```

### 3.2 为什么先 Track 后 Scene

不能直接对每页生成 Prompt。当前素材包有完整科普正文、完整故事正文和逐页画面描述，这些信息应被模型充分使用。

TrackPromptPlan 的作用：

- 让模型先理解“这条科普视频或故事视频整体要表达什么”。
- 防止每页 Prompt 重复、割裂或互相矛盾。
- 先判断每页的镜头任务，再写具体 Prompt。
- 为角色、主体、场景和风格一致性提供上下文。
- 给用户一个早期审看点，避免生成到一半才发现模型理解错了。

### 3.3 中间对象必须同时服务模型和界面

TrackPromptPlan 不是只给 Prompt 生成使用，也必须给用户界面提供可读信息。

因此每个 `pagePlan` 至少分成四类字段：

| 类型 | 字段 | 说明 |
| --- | --- | --- |
| 展示字段 | `sceneDisplayName`、`sceneOneLineSummary` | 给分镜列表和右侧标题使用，不能直接截断正文。 |
| 来源摘要 | `sourceTextSummary`、`visualBrief` | 帮用户区分原始正文摘要和画面描述摘要。 |
| 创作理解 | `knowledgePoint` / `storyBeat`、`shotGoal`、`sceneIntent` | 表达模型对本页在整条视频中作用的理解。 |
| 审看辅助 | `reviewFocus`、`riskNotes`、`possibleConflicts` | 告诉用户应检查什么、哪里可能错。 |
| 生成计划 | `durationPlan` | 说明旁白时长、目标片段时长和默认/人工/音频驱动策略。 |

如果这些字段缺失，UI 就会被迫用 `page.text`、`positivePrompt` 或状态字段互相替代，后续很容易出现误导。

## 4. 输入总览

### 4.1 必需输入

| 输入 | 来源 | 用途 |
| --- | --- | --- |
| ProjectContext | manifest.json | 主题、类型、画幅、目标年龄、分类。 |
| TrackSourceCorpus | content.json + 导入结果 | 整篇正文、逐页正文、逐页 imagePrompt。 |
| SceneContext | Scene + Asset + TrackPromptPlan | 生成单页 PromptDraft 的核心上下文。 |
| PromptTemplateSnapshot | 模板系统 | 规定 Prompt blocks 和输出结构。 |
| SceneTypeRuleSnapshot | 分镜规则 | 规定当前镜头类型的运动、镜头和负面规则。 |
| PromptPolicy | 系统规则 | 约束不新增角色、不改画风、不改构图等。 |
| ModelConfig | 设置模块 | 文本模型、温度、最大输出长度、JSON 输出模式。 |

### 4.2 可选输入

| 输入 | 使用条件 | 用途 |
| --- | --- | --- |
| ProjectStyleProfile | 导入分析后 | 全书画风和色彩约束。 |
| ConsistencyCandidates | 自动提取后 | 提示可能跨页复用的角色、主体、地点。 |
| ConfirmedConsistencyAssets | 用户确认后 | 强约束角色、主体、地点和风格。 |
| ReferenceImageAttachment | 文本模型支持图像输入时 | 辅助模型核对画面事实。 |
| PreviousReviewFeedback | 重试或修订时 | 根据片段失败原因改写 Prompt。 |
| TargetVideoModelProfile | 已选择视频模型时 | 让 Prompt 更适配目标图生视频模型。 |

### 4.3 不应该输入给模型的内容

这些信息不应进入文本模型，或必须脱敏/裁剪后进入：

- 本地绝对路径。
- API Key、Provider Secret、内部服务地址。
- 与当前项目无关的其他项目素材。
- 未经用户选择的全局一致性资产细节。
- 不必要的大体积音频内容。

音频在 MVP 中主要作为时长和旁白存在性参考，不要求文本模型读取音频二进制。

## 5. TrackPromptPlan 生成契约

### 5.1 请求对象

```ts
type TrackPromptPlanGenerationRequest = {
  requestId: string;
  schemaVersion: 'text-prompt-contract/v1';
  taskType: 'track_prompt_plan_generation';
  providerId: string;
  modelName: string;
  project: {
    projectId: string;
    title: string;
    templateType: string;
    targetAge?: string;
    categories?: string[];
    aspectRatio: string;
    language: 'zh';
  };
  trackSourceCorpus: TrackSourceCorpus;
  styleProfile?: ProjectStyleProfile;
  consistencyCandidates?: ConsistencyCandidate[];
  confirmedConsistencyAssets?: ConsistencyAssetRef[];
  promptPolicy: PromptPolicy;
  outputSchema: 'TrackPromptPlanResult';
};
```

### 5.2 TrackSourceCorpus

```ts
type TrackSourceCorpus = {
  id: string;
  projectId: string;
  trackId: string;
  trackType: 'science' | 'story' | 'custom';
  trackName: string;
  topic: string;
  fullText: string;
  pages: Array<{
    sceneId: string;
    order: number;
    text: string;
    imagePrompt: string;
    imageAssetId: string;
    audioAssetId?: string;
  }>;
};
```

这里的 `fullText` 不是装饰字段，而是模型理解整条视频结构的主输入。

对于科普 Track：

```text
fullText -> 知识结构、先后顺序、重点和总结方式
page.text -> 当前页知识点
page.imagePrompt -> 当前页画面主体、构图、风格和可运动元素
```

对于故事 Track：

```text
fullText -> 起承转合、角色关系、情绪变化
page.text -> 当前页剧情动作或情绪
page.imagePrompt -> 当前页角色、场景、氛围和镜头基础
```

### 5.3 PromptPolicy

```ts
type PromptPolicy = {
  sourceImageFidelity: 'required';
  keepOriginalComposition: true;
  keepOriginalStyle: true;
  noNewMainCharacters: true;
  noTextOverlay: true;
  noWatermark: true;
  childSafeTone: true;
  motionIntentPolicy: 'scene_type_driven';
  defaultScienceMotionIntent: 'stable_observation_or_guided_motion';
  defaultStoryMotionIntent: 'character_action_or_process_action';
  language: 'zh';
  trackOutputMode: 'separate_video';
};
```

### 5.4 返回对象

```ts
type TrackPromptPlanResult = {
  schemaVersion: 'text-prompt-contract/v1';
  taskType: 'track_prompt_plan_generation';
  status: 'succeeded' | 'needs_user_review' | 'blocked';
  trackPromptPlan: {
    id?: string;
    trackSourceCorpusId: string;
    projectId: string;
    trackId: string;
    trackType: 'science' | 'story' | 'custom';
    generatedBy: 'textModel';
    modelUsed: string;
    trackSummary: string;
    audienceIntent: string;
    narrativeOrKnowledgeArc: string[];
    pagePlans: Array<{
      sceneId: string;
      order: number;
      sceneDisplayName: string;
      sceneOneLineSummary: string;
      sourceTextSummary: string;
      visualBrief: string;
      knowledgePoint?: string;
      storyBeat?: string;
      shotGoal: string;
      reviewFocus: string[];
      sceneIntent: string;
      recommendedSceneType: string;
      sceneTypeLabel: string;
      continuityBefore?: string | null;
      continuityAfter?: string | null;
      visualAnchors: string[];
      motionFocus: string;
      durationPlan: {
        narrationDurationSeconds?: number | null;
        targetClipDurationSeconds: number;
        strategy: 'use_audio_duration' | 'default_scene_duration' | 'manual_override' | string;
        note: string;
      };
      riskNotes: string[];
    }>;
    consistencyHints: string[];
    possibleConflicts: Array<{
      sceneId?: string;
      level: 'info' | 'warning' | 'blocking';
      message: string;
    }>;
    warnings: string[];
  };
  confidence: number;
};
```

### 5.5 TrackPromptPlan 校验规则

必须校验：

- `pagePlans.length === trackSourceCorpus.pages.length`。
- 每个 `sceneId` 必须来自当前 Track。
- `order` 必须覆盖当前 Track 的所有页，不能重复。
- `recommendedSceneType` 必须属于当前 `trackType` 允许的分镜类型。
- `sceneTypeLabel` 必须来自 `recommendedSceneType` 的稳定映射，不能由 UI 临时猜测。
- `sceneDisplayName` 必须是 8 到 16 个中文字符左右的可读场景名，不能直接截断 `page.text`。
- `sceneOneLineSummary`、`sourceTextSummary`、`visualBrief` 必须分别表达模型摘要、原文摘要和画面摘要，三者不能混用。
- `knowledgePoint` 只用于科普 Track，`storyBeat` 只用于故事 Track。
- `shotGoal` 必须说明本镜头如何服务该页视频化，而不是重复原文。
- `reviewFocus` 必须给出用户审看该页 Prompt/片段时最该检查的 2 到 4 个点。
- `durationPlan` 必须说明目标片段时长来自音频、默认值还是人工覆盖；即使 MVP 暂不解析音频时长，也要明确标记策略。
- `sceneIntent` 必须能追溯到 `page.text` 或 `fullText`，不能凭空新增主线。
- `visualAnchors` 必须来自 `imagePrompt`、项目主题或已确认一致性资产。
- 科普 Track 不能把植物、物体随意拟人化，除非原文就是拟人表达。
- 故事 Track 可以表达动作和情绪，但不能改变图片中的角色身份和场景关系。

校验失败处理：

```text
schema_invalid      -> 自动要求模型按 schema 修复一次
reference_invalid   -> 标记 blocked，不进入 PromptDraft 生成
policy_violation    -> 标记 needs_user_review 或 blocked
low_confidence      -> 标记 needs_user_review
```

## 6. PromptDraft 生成契约

### 6.1 请求对象

```ts
type PromptDraftGenerationRequest = {
  requestId: string;
  schemaVersion: 'text-prompt-contract/v1';
  taskType: 'prompt_draft_generation';
  providerId: string;
  modelName: string;
  project: ProjectPromptContext;
  track: TrackPromptContext;
  trackPromptPlan: TrackPromptPlan;
  sceneContext: SceneContext;
  pagePlan: TrackPromptPlan['pagePlans'][number];
  promptTemplate: PromptTemplateSnapshot;
  sceneTypeRule: SceneTypeRuleSnapshot;
  promptPolicy: PromptPolicy;
  targetVideoModel?: TargetVideoModelProfile;
  previousFeedback?: ClipReviewFeedback;
  outputSchema: 'PromptDraftResult';
};
```

### 6.2 SceneContext 必需内容

```ts
type SceneContext = {
  project: ProjectPromptContext;
  track: TrackPromptContext;
  scene: {
    sceneId: string;
    order: number;
    title?: string;
    scriptText: string;
    visualIntent: string;
    durationTarget?: number;
  };
  source: {
    referenceImageAssetId: string;
    narrationAudioAssetId?: string;
    originalText: string;
    originalImagePrompt: string;
  };
  visual: SceneVisualProfile;
  style: ProjectStyleProfile;
  consistencyAssets: ConsistencyAssetRef[];
  neighborScenes: NeighborSceneContext;
  constraints: PromptConstraint[];
};
```

### 6.3 返回对象

```ts
type PromptDraftResult = {
  schemaVersion: 'text-prompt-contract/v1';
  taskType: 'prompt_draft_generation';
  status: 'succeeded' | 'needs_user_review' | 'blocked';
  promptDraft: {
    sceneId: string;
    trackId: string;
    trackType: 'science' | 'story' | 'custom';
    trackPromptPlanId: string;
    templateId: string;
    templateVersion: number;
    sceneTypeId: string;
    generatedBy: 'textModel';
    modelUsed: string;
    blocks: PromptDraftBlock[];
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
    durationSeconds: number;
    aspectRatio: string;
    inputImageAssetId: string;
    inputAudioAssetId?: string;
    providerHints?: Record<string, unknown>;
    warnings: string[];
  };
  confidence: number;
};
```

### 6.4 PromptDraftBlock

```ts
type PromptDraftBlock = {
  id:
    | 'source_fidelity'
    | 'track_context'
    | 'intent'
    | 'scene_type'
    | 'visual_anchors'
    | 'subject_motion'
    | 'motion_plan'
    | 'camera_motion'
    | 'style_continuity'
    | 'asset_continuity'
    | 'audio_sync'
    | 'negative_rules'
    | string;
  label: string;
  blockType:
    | 'continuity'
    | 'intent'
    | 'subjectMotion'
    | 'motionPlan'
    | 'cameraMotion'
    | 'style'
    | 'audioSync'
    | 'negative'
    | 'modelHint';
  required: boolean;
  editable: boolean;
  text: string;
};
```

### 6.5 PromptDraft 必需块

第一版至少要求这些块：

| 块 | 必需 | 作用 |
| --- | --- | --- |
| source_fidelity | 是 | 保持输入图片事实。 |
| track_context | 是 | 说明本页在整条科普/故事中的位置。 |
| intent | 是 | 当前页要表达的知识点或剧情。 |
| scene_type | 是 | 当前分镜类型和镜头任务。 |
| visual_anchors | 是 | 来自 imagePrompt、原图和一致性资产的视觉锚点。 |
| subject_motion | 是 | 主体、角色或环境运动。 |
| motion_plan | 是 | 按 3 到 4 个时间段描述动作、镜头和环境变化。 |
| camera_motion | 是 | 镜头运动。 |
| style_continuity | 是 | 全书风格连续。 |
| asset_continuity | 是 | 已确认一致性资产约束。 |
| audio_sync | 是 | 旁白节奏或默认时长。 |
| negative_rules | 是 | 禁止事项。 |

## 7. PromptDraft 校验规则

### 7.1 结构校验

必须满足：

- 输出是可解析 JSON。
- `sceneId`、`trackId`、`trackPromptPlanId` 与请求一致。
- `inputImageAssetId` 必须存在。
- `durationSeconds` 必须在目标视频模型允许范围内。
- `aspectRatio` 必须等于项目或用户选择的画幅。
- 必需 blocks 全部存在。
- `motionIntent` 必须来自允许列表。
- `motionPlan` 至少 3 步，每步必须包含 `time`、`action`、`camera`、`environment`。
- `positivePrompt` 和 `negativePrompt` 非空。

### 7.2 内容校验

必须满足：

- `positivePrompt` 明确以输入绘本图片为主参考。
- 不能新增主要角色，除非来自原文、imagePrompt 或已确认一致性资产。
- 不能改变角色身份、外观、服装、比例和表情基调。
- 不能改变场景结构和构图关系。
- 科普内容不能制造错误知识点。
- 故事情绪不能脱离当前页正文。
- 动态设计必须服务当前页知识点或剧情节点，不能只写环境微动。
- 科普镜头可以是稳定观察、引导式观察或过程展示；故事镜头应有角色动作、情绪反应或明确的发现/推进动作。
- `positivePrompt` 应体现 motionPlan 的动作过程，而不是只依赖 `videoParams.motionStrength`。
- 不能要求生成字幕、水印、Logo 或画面文字。
- 不能把儿童绘本风格改为写实摄影、恐怖、暗黑或成人化风格。

### 7.3 风险校验

以下情况不一定阻断，但必须提示用户：

- `text` 和 `imagePrompt` 对主体描述不一致。
- 当前页提到跨页角色，但一致性资产尚未确认。
- `motionIntent` 偏离当前分镜类型默认动态目的。
- `motionPlan` 动作过弱，生成结果可能接近静态图。
- 模型建议的运动强度过高，或与 motionIntent 不一致。
- Prompt 太长，可能超过目标视频模型有效上下文。
- 当前视频模型不支持某些参数，例如 negative prompt 或首尾帧。

## 8. 模型调用策略

### 8.1 MVP 调用方式

MVP 建议采用可控方式：

```text
每个 Track 调用 1 次 TrackPromptPlan 生成
每个 Scene 调用 1 次 PromptDraft 生成
```

当前山楂树或白兰树样例：

```text
2 条 Track
17 个 Scene
= 2 次 TrackPromptPlan 调用
+ 17 次 PromptDraft 调用
```

优点：

- 每次请求小，失败容易定位。
- 用户可以先审看 TrackPromptPlan。
- 某一页 Prompt 失败时，不影响整条 Track。
- 后续可以缓存和重试单页。

### 8.2 后续优化方式

后续可以优化为：

```text
TrackPromptPlan 仍按 Track 生成。
PromptDraft 可以按 Track 批量生成，或按 3 到 5 页分块生成。
```

但这不应进入 MVP。批量生成会提高吞吐，但会降低错误定位精度。

### 8.3 模型参数建议

第一版文本模型建议：

```text
temperature: 0.2 到 0.5
outputFormat: structured_json
maxRetries: 1 次 schema 修复
language: zh
```

原则：

- 科普 Track 温度更低，优先准确。
- 故事 Track 可略高，但不能牺牲画面事实。
- JSON 无法解析时，只允许一次“按原 schema 修复”请求。
- 第二次仍失败，进入 `prompt_blocked`。

## 9. 失败状态和回退

### 9.1 TrackPromptPlan 失败

| 状态 | 说明 | 用户可做什么 |
| --- | --- | --- |
| track_plan_blocked | schema 错、sceneId 错、缺页、模型不可用 | 重试、切换文本模型、检查导入素材。 |
| track_plan_needs_review | 存在冲突或低置信度 | 人工确认或编辑计划。 |
| track_plan_ready | 校验通过 | 进入 PromptDraft 生成。 |

### 9.2 PromptDraft 失败

| 状态 | 说明 | 用户可做什么 |
| --- | --- | --- |
| prompt_blocked | 缺模型、缺图、schema 无效、严重违反规则 | 重试、切换模型、修正素材。 |
| prompt_needs_review | 有冲突或风险 | 人工编辑后确认。 |
| prompt_ready_for_review | 可审看 | 用户确认后生成视频。 |
| prompt_confirmed | 已确认 | 可进入生成队列。 |

### 9.3 不允许的回退

不允许在正式链路中因为文本模型失败，就自动用规则拼接 PromptDraft 并进入真实视频生成。

可以做的是：

```text
保留 MockTextProvider 用于开发测试。
保留基础模板用于提示用户手动填写。
但真实生成前仍必须有用户确认的 PromptDraft。
```

如果用户手动从空白模板填写 PromptDraft，也应标记：

```text
generatedBy = user
```

并保留完整版本记录。

## 10. 用户界面上的审看点

为了不让用户直接面对一堆 Prompt，界面应分成两个审看层次。

### 10.1 轨道理解审看

位置：分镜脚本页或 Prompt 规则页的 Track 折叠区。

显示内容：

- 科普/故事 Track 摘要。
- 知识结构或剧情结构。
- 每页的场景名和一句话摘要。
- 每页的知识点或故事节点。
- 每页的镜头目标和推荐分镜类型。
- 每页的审看重点。
- 模型发现的冲突或风险。

用户动作：

- 接受轨道计划。
- 修改某页意图或分镜类型。
- 要求重新生成轨道计划。

### 10.2 单页 Prompt 审看

位置：分镜脚本页右侧或单页详情抽屉。

显示内容：

- 当前页图片。
- 场景名、一句话摘要和镜头目标。
- 当前页原始正文和 imagePrompt。
- 模型提炼的 sourceTextSummary 和 visualBrief。
- 动态目的 `motionIntent`。
- 3 到 4 步动作时间线 `motionPlan`。
- Prompt blocks。
- positivePrompt / negativePrompt 折叠区。
- 目标视频模型参数。

用户动作：

- 编辑块。
- 重新生成当前页 Prompt。
- 确认当前页 Prompt。
- 批量确认低风险 Prompt。

## 11. 与视频模型的边界

TextModelProvider 生成的是业务层 PromptDraft，不直接调用视频模型。

视频模型适配发生在下一层：

```text
ConfirmedPromptSnapshot
-> VideoModelAdapter
-> VideoGenerationRequest
```

VideoModelAdapter 可以做：

- 中英文转换。
- 合并或拆分 prompt 字段。
- 处理 negative prompt 是否支持。
- 映射时长、画幅、分辨率、motionStrength。
- 将 `motionIntent` 和 `motionPlan` 转换为具体视频模型可理解的动作描述；`motionStrength` 只作为 adapter 参数提示。
- 根据模型能力裁剪 providerHints。

VideoModelAdapter 不可以做：

- 改写剧情或知识点。
- 新增角色或场景。
- 覆盖用户确认的 PromptDraft。

## 12. 当前样例的验收标准

以山楂树或白兰树为例：

```text
science Track:
  1 个 TrackSourceCorpus
  1 个 TrackPromptPlan
  8 个 PromptDraft

story Track:
  1 个 TrackSourceCorpus
  1 个 TrackPromptPlan
  9 个 PromptDraft
```

每个 PromptDraft 必须满足：

- 引用对应 `trackPromptPlanId`。
- 引用自己的 `image_N.jpg`。
- 引用自己的 `audio_N.mp3`。
- 使用当前 Track 允许的分镜类型。
- 包含 source_fidelity、intent、subject_motion、motion_plan、camera_motion、negative_rules 等必需块。
- 未确认前不进入视频生成队列。

## 13. 下一步实施建议

建议下一步不是直接接视频模型，而是先把这份契约落到 Harness：

1. 新增 TextModelProvider interface。
2. 将现有 MockTextProvider 改成接口实现。
3. 为 TrackPromptPlanResult 和 PromptDraftResult 增加 JSON Schema 校验。
4. 增加失败样例测试：缺页、sceneId 错误、模型返回非 JSON、模型新增角色。
5. 再接入一个真实文本模型，先只生成 TrackPromptPlan，不急着生成视频。

这样可以先确认模型是否真的理解整篇科普和故事，再进入高成本的视频生成环节。
