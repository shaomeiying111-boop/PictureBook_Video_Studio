# 导入后 Prompt 生成与模型接入协议

> 日期：2026-06-11  
> 范围：定义绘本素材包导入完成后，如何从 Project、Track、Scene、图片、文本、音频和一致性资产生成可审看的 PromptDraft，并通过模型 Provider Adapter 进入图生视频生成。本文承接 `15-绘本素材包Manifest规范.md`，并与 `06-Prompt模板与分镜类型规则.md`、`13-模型Provider策略与StableDiffusion定位.md` 配合使用。

## 1. 定位

导入后 Prompt 生成与模型接入协议位于三条链路之间：

```text
绘本素材包导入
-> SceneContext 构建
-> PromptDraft 编译与确认
-> VideoGenerationRequest
-> 生成任务与片段审看
```

它解决的问题不是“怎么写一句好看的 Prompt”，而是：

1. 如何把导入后的事实数据稳定转成每个 Scene 的创作上下文。
2. 如何处理每页绘本图片都是完整画面的情况。
3. 如何区分全书风格一致、跨页角色一致、单页场景独立。
4. 如何让 Prompt 成为可审看、可追溯、可复用的一等对象。
5. 如何让不同文本模型和视频模型通过统一协议接入，而不是污染业务流程。

## 2. 核心结论

### 2.1 导入层不直接负责创作

导入层只做事实还原：

```text
manifest.json
content.json
page.text
page.imagePrompt
page.image
page.audio
```

导入完成后生成 Project、Track、Scene、Asset 和 PromptSeed。导入层不直接生成最终视频 Prompt，也不直接调用视频模型。

### 2.2 每页图片是 Scene 的视觉事实源

绘本图片通常已经是一页完整画面，包含角色、场景、构图、色彩、光线和画风。

因此系统默认规则是：

```text
一页图片
= 一个 Scene 的主视觉参考
= 图生视频的输入图
= 本 Scene 的构图和角色外观锚点
```

不能默认把一页图拆成角色、背景、道具后重新组合。拆分只能作为分析和标注，不作为默认生成策略。

### 2.3 一致性分三层处理

| 层级 | 说明 | 默认范围 |
| --- | --- | --- |
| StyleProfile | 画风、色彩、笔触、光线、儿童绘本质感 | 全 Project |
| ConsistencyAsset | 跨页复用的角色、主体、地点、重要道具 | 用户确认后跨 Scene 使用 |
| SceneVisualProfile | 单页画面的角色、场景、构图、运动建议 | 当前 Scene |

系统必须避免把所有单页对象都提升为全局资产。否则会让用户维护过多无意义资产，也会让 Prompt 变得僵硬。

### 2.4 Prompt 是中间资产，不是临时字符串

每个 Scene 的 Prompt 生成结果必须保存为 PromptDraft：

```text
PromptSeed
-> PromptDraft v1
-> 用户编辑
-> PromptDraft v2
-> 用户确认
-> 生成快照
```

未确认的 PromptDraft 不允许进入真实视频生成队列。

### 2.5 模型只通过 Provider Adapter 接入

页面、导入器、Prompt 模板和生成队列不直接调用厂商 API。

统一流程：

```text
PromptDraft.confirmed
-> ModelAdapter.buildRequest()
-> VideoGenerationRequest
-> GenerationJob
-> ClipCandidate
```

模型差异由 Adapter 处理，业务对象不绑定某个厂商。

## 3. 基于当前绘本样例的输入事实

当前样例目录：

```text
docs/绘本样例/植物/树木与灌木/
  山楂树/
  白兰树/
```

两个主题包的结构一致：

| 主题 | Track | Scene 数 | 图片 | 音频 | 文本 | imagePrompt |
| --- | --- | ---: | --- | --- | --- | --- |
| 山楂树 | science | 8 | 8 | 8 | 8 | 8 |
| 山楂树 | story | 9 | 9 | 9 | 9 | 9 |
| 白兰树 | science | 8 | 8 | 8 | 8 | 8 |
| 白兰树 | story | 9 | 9 | 9 | 9 | 9 |

每个 page 导入后至少形成：

```text
Scene.order = page.index
Scene.scriptText = page.text
Scene.visualIntent = page.imagePrompt
Scene.referenceImage = page.image
Scene.narrationAudio = page.audio
```

这意味着山楂树主题包导入后应产生：

```text
Project: 山楂树
Track: science, 8 Scenes
Track: story, 9 Scenes
Asset: 17 images + 17 audios
PromptSeed: 17
```

科普 Track 和故事 Track 是两个独立成片线。默认导出时分别生成两个视频，不自动拼成一个总视频。

## 4. 端到端数据流

```text
素材包导入
  -> ImportReport
  -> ProjectDraft / TrackDraft / SceneDraft / AssetDraft
  -> PromptSeedDraft

SceneContext 构建
  -> ProjectStyleProfile
  -> SceneVisualProfile
  -> ConsistencyCandidate
  -> NeighborSceneContext

TrackPromptPlan 生成
  -> TextModelProvider 读取整条 Track 正文
  -> TextModelProvider 读取每页 text + imagePrompt
  -> 输出轨道结构、每页意图、镜头建议和连续性锚点

Scene Prompt 生成
  -> TrackPromptPlan + SceneContext + PromptTemplate
  -> TextModelProvider 输出 PromptDraft

用户确认
  -> ConfirmedPromptSnapshot

模型适配
  -> VideoGenerationRequest
  -> GenerationJob
  -> ClipCandidate

审看反馈
  -> ClipReviewEvent
  -> PromptRevision 或 AcceptedClip
```

## 5. 完整页面图片的处理规则

### 5.1 不默认拆图

对于导入的 `image_N.jpg`，系统默认只做三件事：

1. 保存为原始图片 Asset。
2. 作为当前 Scene 的图生视频输入。
3. 生成分析用的 SceneVisualProfile。

系统不默认做：

- 抠出角色。
- 去掉背景。
- 重绘场景。
- 用角色和背景重新合成一张图。
- 把单页角色静默加入全局角色库。

### 5.2 视觉事实优先级

当图片、text、imagePrompt 三者不完全一致时：

| 信息类型 | 优先来源 | 说明 |
| --- | --- | --- |
| 画面中实际出现什么 | 图片 | 视频生成必须保持当前图像事实。 |
| 旁白和知识点 | text | 科普信息、剧情语义以文本为准。 |
| 原始视觉意图 | imagePrompt | 用于补足风格、主体和镜头描述。 |
| 跨页一致性 | 用户确认后的资产 | 候选不能自动锁定。 |

如果冲突影响生成，应进入导入分析或 Prompt 审看提示。例如：text 提到小狐狸，但图片里没有小狐狸，系统应提示“文本角色与画面不一致”，而不是自动新增小狐狸。

### 5.3 本页对象和全局对象的判断

| 情况 | 处理方式 |
| --- | --- |
| 只在一页出现的角色或道具 | SceneLocalEntity，不进入全局一致性资产。 |
| 多页出现且名称、外观、行为连续 | ConsistencyCandidate，等待用户确认。 |
| 多页出现但外观差异大 | 生成冲突提示，不自动合并。 |
| 每页场景都不同但风格一致 | 只生成全书 StyleProfile。 |
| 连续多页发生在同一地点 | LocationCandidate，等待用户确认。 |
| 科普主体贯穿多页，如山楂树、白兰树 | SubjectProfile 候选，优先推荐确认。 |

### 5.4 图生视频的默认策略

视频 Prompt 的默认方向不是“重新创作一张画”，而是：

```text
保持原始绘本图的主体、构图、角色外观和场景结构。
只添加轻微、合理、适合儿童绘本视频的运动。
```

默认运动建议：

- 树叶轻轻摇动。
- 光线缓慢变化。
- 镜头轻微推进或轻微横移。
- 角色做小幅动作。
- 背景有细微环境动态。

默认禁止：

- 新增主要角色。
- 改变角色身份或外观。
- 改变场景结构。
- 出现文字、水印、字幕烧录。
- 恐怖化、写实化、风格突变。
- 大幅旋转、剧烈晃动、快速剪辑。

## 6. SceneContext 协议

SceneContext 是 Prompt 生成的核心输入。

```ts
type SceneContext = {
  project: ProjectPromptContext;
  track: TrackPromptContext;
  scene: ScenePromptContext;
  source: SceneSourceInput;
  visual: SceneVisualProfile;
  style: ProjectStyleProfile;
  consistencyAssets: ConsistencyAssetRef[];
  neighborScenes: NeighborSceneContext;
  selectedSceneType?: string;
  constraints: PromptConstraint[];
};
```

### 6.1 ProjectPromptContext

```ts
type ProjectPromptContext = {
  projectId: string;
  title: string;
  templateType: 'picturebook_video' | string;
  targetAge?: string;
  categories?: string[];
  aspectRatio: '9:16' | '16:9' | '1:1' | string;
  language: 'zh' | 'en' | 'auto';
};
```

### 6.2 TrackPromptContext

```ts
type TrackPromptContext = {
  trackId: string;
  trackType: 'science' | 'story' | 'custom';
  trackName: string;
  order: number;
  totalScenes: number;
  outputMode: 'separate_video' | 'combined_video';
};
```

MVP 中：

```text
science -> separate_video
story   -> separate_video
```

### 6.3 ScenePromptContext

```ts
type ScenePromptContext = {
  sceneId: string;
  order: number;
  title?: string;
  scriptText: string;
  visualIntent: string;
  durationTarget?: number;
  status: 'imported' | 'promptDrafted' | 'promptConfirmed' | 'generating' | 'reviewing' | 'accepted';
};
```

### 6.4 SceneSourceInput

```ts
type SceneSourceInput = {
  referenceImageAssetId: string;
  referenceImagePath: string;
  narrationAudioAssetId?: string;
  narrationAudioPath?: string;
  originalText: string;
  originalImagePrompt: string;
};
```

### 6.5 SceneVisualProfile

SceneVisualProfile 可以由文本模型、imagePrompt、人工编辑或多模态模型共同产生；Harness 中可由 MockTextProvider 生成测试资料。

```ts
type SceneVisualProfile = {
  sceneId: string;
  visibleSubjects: string[];
  visibleCharacters: string[];
  visibleProps: string[];
  locationDescription?: string;
  composition?: string;
  cameraFraming?: string;
  lighting?: string;
  colorPalette?: string[];
  localStyleTraits?: string[];
  motionOpportunities: string[];
  visualRisks: string[];
  confidence: number;
  source: 'textModel' | 'visionModel' | 'mockTextProvider' | 'user';
};
```

### 6.6 ProjectStyleProfile

```ts
type ProjectStyleProfile = {
  projectId: string;
  styleName: string;
  styleTraits: string[];
  colorTraits: string[];
  lineAndTextureTraits: string[];
  lightingTraits: string[];
  compositionRules: string[];
  negativeStyleRules: string[];
  sourcePages: number[];
  status: 'candidate' | 'confirmed' | 'rejected';
};
```

对于当前样例，ProjectStyleProfile 至少应能表达：

```text
儿童绘本插画
温暖自然光
全画幅无边框
自然主题
柔和但清晰的色彩
```

## 7. Prompt 生成层：文本模型必需，Mock 只用于测试

### 7.1 正式链路不接受规则版 PromptDraft

导入后的 `page.text`、`page.imagePrompt`、图片和音频能提供非常好的创作信息，但这些信息必须经过文本模型组织成可审看的分镜 Prompt。

正式产品链路中：

```text
TextModelProvider configured
-> TrackPromptPlan
-> PromptDraft
-> 用户确认
-> VideoGenerationRequest
```

如果没有配置可用文本模型，系统可以完成导入和 SceneContext 构建，但不能创建正式 PromptDraft，也不能进入真实视频生成。界面应显示：

```text
status = prompt_blocked
reason = model_not_configured
```

规则、模板和默认运动建议仍然重要，但它们只是文本模型的结构化输入和约束，不是正式 PromptDraft 的替代品。

### 7.2 Harness / 开发测试允许 MockTextProvider

为了让 MVP Walking Skeleton 在没有模型额度时仍能验证数据闭环，Harness 可以使用 MockTextProvider 生成测试快照：

```text
generatedBy = mockTextProvider
modelUsed = mock-text-provider
```

这类输出只能用于开发、页面联调和测试验收。它不能被产品逻辑解释为“规则版 Prompt 已经合理”。

### 7.3 TrackSourceCorpus：先整理整条轨道语料

科普和故事是两个独立 Track。模型生成每页分镜前，必须先看到整条 Track 的上下文。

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

`fullText` 的价值：

- 科普 Track：帮助模型理解知识顺序，避免每页 Prompt 割裂或重复。
- 故事 Track：帮助模型理解剧情起承转合，避免角色动作和情绪断裂。
- 两类 Track：帮助判断哪些角色、主体、地点只是单页出现，哪些可能是跨页连续对象。

`page.imagePrompt` 的价值：

- 补足图片中的主体、场景、光线、构图和风格描述。
- 帮助模型把本页画面转成适合图生视频的运动和镜头语言。
- 在图片事实与正文语义之间建立可审看的解释层。

### 7.4 TrackPromptPlan：轨道级分镜计划

TextModelProvider 应先基于 TrackSourceCorpus 生成 TrackPromptPlan，再逐页生成 PromptDraft。

```ts
type TrackPromptPlan = {
  id: string;
  trackSourceCorpusId: string;
  projectId: string;
  trackId: string;
  trackType: 'science' | 'story' | 'custom';
  generatedBy: 'textModel' | 'mockTextProvider';
  modelUsed: string;
  status: 'draft' | 'confirmed' | 'mock';
  trackSummary: string;
  narrativeOrKnowledgeArc: string[];
  pagePlans: Array<{
    sceneId: string;
    order: number;
    sceneIntent: string;
    recommendedSceneType: string;
    continuityBefore?: string | null;
    continuityAfter?: string | null;
    visualAnchors: string[];
    motionFocus: string;
    riskNotes: string[];
  }>;
  consistencyHints: string[];
  warnings: string[];
};
```

TrackPromptPlan 不等于最终 Prompt。它是“整条科普视频或故事视频应该如何展开”的结构化中间层，便于用户检查模型是否理解了整篇内容。

### 7.5 PromptDraft 生成职责

PromptDraft 必须由 TextModelProvider 基于以下输入生成：

```text
TrackPromptPlan
+ 当前 SceneContext
+ 当前页图片 Asset
+ 当前页 text
+ 当前页 imagePrompt
+ 已确认一致性资产
+ PromptTemplate / SceneTypeRule / Provider 约束
```

这能避免只看单页导致的问题：

- 科普镜头重复解释同一个知识点。
- 故事镜头不知道前后剧情和角色状态。
- 分镜类型只按关键词粗糙判断。
- 每页图片风格统一但镜头运动不统一。

### 7.6 多模态/视觉模型的职责

多模态或视觉模型用于：

- 检查图片里实际可见的角色、主体、场景。
- 生成或校正 SceneVisualProfile。
- 辅助判断跨页角色是否相似。
- 识别 text / imagePrompt / image 的冲突。

MVP 可以先不把视觉模型放进阻断路径。视觉分析失败时，系统仍能使用 `imagePrompt`、原图和用户审看继续。

### 7.7 一致性候选不能自动锁定

模型输出的角色、主体、场景、风格都先进入候选状态：

```text
candidate
-> 用户确认
-> confirmed
-> Prompt 生成时使用
```

未确认候选只能作为提示，不应强制写入 Prompt。

## 8. SceneTypeRule 选择

SceneTypeRule 由 `trackType + sceneText + imagePrompt + order + 用户选择` 共同决定。

### 8.1 科普 Track 常用分镜类型

| 类型 | 适用场景 | 默认运动 |
| --- | --- | --- |
| science_establishing | 介绍主体或环境 | 轻微推进、环境微动 |
| science_observation | 观察植物、动物、物体 | 稳定镜头、主体轻微动态 |
| science_close_up | 特写细节 | 慢速推近、细节显现 |
| science_process | 展示生长、变化、过程 | 轻微时序变化，不做夸张变形 |
| science_comparison | 对比两种状态或对象 | 稳定构图，避免快速切换 |
| science_summary | 总结知识点 | 平稳收束、柔和光线 |

科普 Prompt 要优先保证：

- 知识表达准确。
- 不新增误导性结构。
- 不把植物或物体随意拟人化，除非原图或文本就是拟人故事。
- 镜头清晰、节奏稳定。

### 8.2 故事 Track 常用分镜类型

| 类型 | 适用场景 | 默认运动 |
| --- | --- | --- |
| story_establishing | 建立地点和气氛 | 缓慢推进、环境微动 |
| story_character_action | 角色做动作 | 小幅动作、表情变化 |
| story_emotion | 情绪变化 | 轻微推近、角色表情突出 |
| story_transition | 场景过渡 | 平稳移动，避免剧烈切换 |
| story_reveal | 发现或转折 | 轻微镜头推进、光线变化 |
| story_ending | 结尾收束 | 柔和节奏、稳定构图 |

故事 Prompt 可以更强调角色动作和情绪，但仍必须保持本页图片中角色外观和场景结构。

## 9. PromptDraft 生成协议

PromptDraft 由 TextModelProvider 基于 TrackPromptPlan、SceneContext、PromptTemplate、SceneTypeRule 和模型适配规则共同生成。模板和规则负责约束结构，文本模型负责正式生成。

```ts
type PromptDraft = {
  id: string;
  sceneId: string;
  trackId: string;
  trackType: 'science' | 'story' | 'custom';
  trackPromptPlanId: string;
  version: number;
  status: 'draft' | 'edited' | 'confirmed' | 'archived';
  sourceContextHash: string;
  templateId: string;
  templateVersion: number;
  sceneTypeId: string;
  generatedBy: 'textModel' | 'mockTextProvider' | 'user';
  modelUsed: string;
  blocks: PromptDraftBlock[];
  positivePrompt: string;
  negativePrompt: string;
  durationSeconds: number;
  aspectRatio: string;
  inputImageAssetId: string;
  inputAudioAssetId?: string;
  warnings?: string[];
  createdAt: string;
  updatedAt: string;
};
```

### 9.1 推荐 Prompt 块

| 块 | 内容 |
| --- | --- |
| Source Fidelity | 保持本页绘本图的主体、构图、角色、场景。 |
| Intent | 本 Scene 的知识点或剧情目标。 |
| Subject Motion | 主体、角色、环境的轻微运动。 |
| Camera Motion | 镜头推进、平移、固定等。 |
| Style Continuity | 使用全书 StyleProfile。 |
| Asset Continuity | 使用已确认的一致性资产。 |
| Audio Sync | 根据音频时长和旁白节奏控制画面。 |
| Negative Rules | 禁止新增角色、风格突变、文字水印等。 |
| Model Hints | 针对具体视频模型的格式补充。 |

### 9.2 默认 Positive Prompt 结构

```text
以输入绘本图片作为唯一主参考画面。
保持原始构图、角色外观、场景结构、儿童绘本插画风格。
根据旁白内容表达本镜头意图。
加入轻微自然的主体运动和环境运动。
镜头运动保持缓慢、稳定、适合儿童绘本视频。
```

### 9.3 默认 Negative Prompt 结构

```text
不要新增主要角色。
不要改变角色身份、服装、颜色、比例和面部特征。
不要改变场景结构。
不要生成文字、水印、字幕、Logo。
不要写实化、恐怖化、暗黑化。
不要剧烈晃动、快速变焦、强烈运动模糊。
不要让主体融化、变形、漂移或闪烁。
```

### 9.4 Prompt 语言

业务层 PromptDraft 可以保存中文结构化内容。

模型适配层可以根据模型需要：

- 保持中文。
- 翻译成英文。
- 输出中英混合。
- 拆分为多个字段。
- 合并 negative prompt 到主 prompt。

翻译和字段格式化属于 Adapter 工作，不应改变 Scene 的业务语义。

## 10. 用户确认规则

PromptDraft 进入视频生成前必须满足：

```text
status = confirmed
inputImageAssetId exists
sceneTypeId exists
durationSeconds exists
modelProvider selected
```

用户可以在 Prompt 页面执行：

- 接受系统生成的 Prompt。
- 修改 Prompt 块。
- 替换分镜类型。
- 选择不同视频模型。
- 调整时长、画幅、运动强度。
- 标记一致性资产是否启用。

每次确认都应保存版本。生成任务必须记录当时使用的 PromptDraft version。

## 11. 模型接入协议

### 11.1 文本模型请求

```ts
type TextPromptGenerationRequest = {
  providerId: string;
  modelName: string;
  taskType:
    | 'track_prompt_plan_generation'
    | 'scene_context_analysis'
    | 'prompt_draft_generation'
    | 'prompt_revision'
    | 'failure_rewrite';
  trackSourceCorpus?: TrackSourceCorpus;
  trackPromptPlan?: TrackPromptPlan;
  sceneContext?: SceneContext;
  template?: PromptTemplateSnapshot;
  sceneTypeRule?: SceneTypeRuleSnapshot;
  outputFormat: 'structured_json';
};
```

返回：

```ts
type TextPromptGenerationResult =
  | {
      taskType: 'track_prompt_plan_generation';
      trackPromptPlan: TrackPromptPlan;
      warnings: string[];
      confidence: number;
    }
  | {
      taskType: 'prompt_draft_generation' | 'prompt_revision' | 'failure_rewrite';
      promptDraftBlocks: PromptDraftBlock[];
      positivePrompt: string;
      negativePrompt: string;
      suggestedDurationSeconds?: number;
      warnings: string[];
      confidence: number;
    };
```

### 11.2 视频模型请求

```ts
type VideoGenerationRequest = {
  providerId: string;
  modelName: string;
  capability: 'image_to_video' | 'first_last_frame_video' | 'text_to_video';
  sceneId: string;
  promptDraftId: string;
  promptDraftVersion: number;
  inputImageAssetId: string;
  prompt: string;
  negativePrompt?: string;
  durationSeconds: number;
  aspectRatio: string;
  seed?: number;
  motionStrength?: 'low' | 'medium' | 'high';
  cameraMotion?: string;
  safetyOptions?: Record<string, unknown>;
  providerParams?: Record<string, unknown>;
};
```

MVP 真实主链路优先使用图生视频能力：

```text
inputImage + confirmedPrompt -> video clip
```

可配置视频模型包括：

```text
Wan 系列图生视频模型
豆包 Seedance 4.5
Mock Video Provider
```

具体模型名称、时长、分辨率和参数枚举以设置模块和 Provider Adapter 为准。

### 11.3 音频与音乐模型

当前样例已有 `audio_N.mp3`，所以 MVP 主链路不强依赖 TTS。

音频在 Prompt 和视频生成中的作用：

- 作为片段时长参考。
- 作为旁白对齐来源。
- 作为最终成片音轨来源。

后续扩展：

```text
SpeechModelProvider -> 缺音频时生成旁白
MusicModelProvider  -> 生成背景音乐或氛围音
```

MVP 不应因为没有音乐模型而阻断视频生成。

## 12. Adapter 职责边界

Model Adapter 可以做：

- 参数格式转换。
- Prompt 字段拆分或合并。
- 语言转换。
- 根据模型能力裁剪 unsupported fields。
- 注入模型必要的安全参数。
- 记录 provider 原始请求和响应。

Model Adapter 不可以做：

- 擅自新增角色。
- 擅自改变 Scene 语义。
- 擅自把科普分镜改成故事分镜。
- 擅自覆盖用户确认的 Prompt。
- 擅自修改原始图片 Asset。

## 13. 生成任务和回写

```ts
type GenerationJob = {
  id: string;
  sceneId: string;
  trackId: string;
  promptDraftId: string;
  promptDraftVersion: number;
  providerId: string;
  modelName: string;
  status: 'queued' | 'running' | 'succeeded' | 'failed' | 'cancelled';
  inputSnapshot: GenerationInputSnapshot;
  outputClipAssetId?: string;
  errorCode?: string;
  errorMessage?: string;
  startedAt?: string;
  finishedAt?: string;
};
```

生成成功后：

```text
GenerationJob.succeeded
-> ClipCandidate created
-> Scene enters review
```

生成失败后：

```text
GenerationJob.failed
-> 保留失败快照
-> 用户可修改 Prompt 后重试
-> 或切换模型后重试
```

## 14. 审看反馈回流

片段审看不能只保存“通过 / 不通过”。需要保存失败原因，反向改善 Prompt 和模板。

```ts
type ClipReviewFeedback = {
  clipId: string;
  sceneId: string;
  decision: 'accept' | 'retry' | 'reject';
  issueTags: Array<
    | 'character_drift'
    | 'style_drift'
    | 'scene_changed'
    | 'motion_too_strong'
    | 'motion_too_weak'
    | 'bad_camera'
    | 'audio_mismatch'
    | 'model_artifact'
    | 'other'
  >;
  note?: string;
  createPromptRevision: boolean;
};
```

常见回流路径：

```text
角色漂移
-> 加强 Asset Continuity 和 Negative Rules

场景结构改变
-> 加强 Source Fidelity

运动太强
-> 降低 motionStrength，改写 motion prompt

风格漂移
-> 加强 Style Continuity

生成失败
-> 使用 failure_rewrite 任务生成修正版 Prompt
```

## 15. MVP 范围

MVP 必做：

1. 从当前样例导入 Project、Track、Scene、图片、音频、PromptSeed。
2. 为每个 Scene 构建 SceneContext。
3. 生成 ProjectStyleProfile 候选。
4. 每个 Scene 的图片作为唯一主参考图进入图生视频。
5. 基于 `trackType` 选择科普或故事分镜类型。
6. 通过 TextModelProvider 先生成 TrackPromptPlan，再生成 PromptDraft，并要求用户确认。
7. 通过 VideoModelProvider 创建 GenerationJob。
8. 生成 ClipCandidate 并进入片段审看。
9. 审看反馈可回到 PromptDraft 修改。

MVP 可先简化：

- 视觉分析可以先依赖 imagePrompt 和人工审看，不强制接真实多模态模型。
- Harness/开发测试可以使用 MockTextProvider，但正式产品主链路必须接入 TextModelProvider。
- 一致性资产可以先做候选展示，不强制自动合并。
- 音频直接使用上传文件，不强制接 TTS。
- 音乐模型默认不进入主流程。
- Stable Diffusion 不进入主链路，仅作为后续 ImageModelProvider。

MVP 不做：

- 自动抠图。
- 自动重绘页面。
- 自动把所有角色加入全局库。
- 自动跨 Track 合并科普和故事视频。
- 未确认 Prompt 直接生成视频。

## 16. 当前样例验收标准

以 `山楂树` 为例，导入后 Prompt 链路必须满足：

```text
science: 1 TrackPromptPlan + 8 SceneContext + 8 PromptDraft
story: 1 TrackPromptPlan + 9 SceneContext + 9 PromptDraft
每个 TrackPromptPlan 都读取该 Track 的 fullText 和每页 imagePrompt
每个 PromptDraft 都引用自己的 TrackPromptPlan
每个 PromptDraft 都绑定自己的 image_N.jpg 和 audio_N.mp3
每个 PromptDraft 都继承同一个 ProjectStyleProfile 候选
每个 PromptDraft 都根据 science/story 使用不同 SceneTypeRule
每个视频生成任务都记录 PromptDraft version 和 inputSnapshot
```

以 `白兰树` 为例，系统不能把山楂树的一致性资产自动串到白兰树项目里。跨项目复用必须来自全局一致性资产库或用户显式选择。

## 17. 与其他规划文档的关系

| 文档 | 关系 |
| --- | --- |
| `06-Prompt模板与分镜类型规则.md` | 定义模板、分镜规则和 Prompt 对象。本文定义导入后的 SceneContext 如何喂给模板。 |
| `07-绘本导入与一致性资产自动提取.md` | 定义导入分析和一致性候选。本文定义这些候选如何进入 Prompt。 |
| `13-模型Provider策略与StableDiffusion定位.md` | 定义 Provider 能力域。本文定义文本模型和视频模型的请求协议。 |
| `14-成片拼接与导出规则.md` | 导出只读取审看通过的 Clip。本文负责 Clip 生成前的 Prompt 和模型任务。 |
| `15-绘本素材包Manifest规范.md` | 定义导入输入。本文承接导入输出。 |

## 18. 关键原则复述

```text
页面图片是 Scene 的视觉事实源。
全书风格是 Project 级统一约束。
跨页重复对象才进入一致性资产候选。
TrackPromptPlan 先理解整条科普或故事轨道。
PromptDraft 是文本模型生成、用户确认后的中间资产。
模型接入只走 Provider Adapter。
视频生成结果必须回写到 Clip 和审看反馈。
```
