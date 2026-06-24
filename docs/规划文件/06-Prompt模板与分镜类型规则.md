# Prompt 模板与分镜类型规则

## 1. 定位

Prompt 模板系统是 AI 视频创作工作台的核心能力之一。

它解决的问题不是“帮用户写一段好看的 prompt”，而是把不同类型视频、不同分镜、不同模型需要的生成规则结构化管理起来。

第一版先服务绘本视频化，但底层规则必须能扩展到课程视频、商品视频、角色口播、图文资讯视频等其他模板。

核心目标：

1. 不把 prompt 文案写死在 UI 或生成服务里。
2. 不把绘本的科普/故事规则写进通用底座。
3. 每个 Scene 的最终 prompt 可以追溯到模板、分镜类型、素材、用户编辑和模型参数。
4. 支持不同视频模型对 prompt 格式和能力边界的差异。
5. 支持后续从审看失败原因反向优化 prompt 模板。

## 2. 总体结构

Prompt 生成链路分为三层：

```text
Prompt 模板包
-> 分镜类型规则
-> 单场景 Prompt 编辑
```

实际生成时的组合关系：

```text
项目模板
-> 视频轨道类型
-> 分镜类型
-> Prompt 模板块
-> 场景素材与文本
-> 模型适配修正
-> 用户编辑确认
-> 最终生成 Prompt
```

对应职责：

| 层级 | 负责什么 | 不负责什么 |
|---|---|---|
| 通用底座 | Prompt 对象、版本、渲染流程、快照 | 绘本专用文案 |
| 项目模板 | 定义默认轨道、默认分镜类型、默认 prompt 结构 | 调用具体视频模型 |
| 分镜类型 | 定义这一镜怎么表达、怎么运动、怎么审看 | 保存最终视频文件 |
| 模型适配层 | 把通用 prompt 转成模型更适合的输入 | 改写业务语义 |
| 场景编辑 | 用户确认当前场景最终生成意图 | 修改全局模板 |

## 3. 核心原则

### 3.1 Prompt 是一等对象

Prompt 不能只是临时字符串。

至少要保存：

- prompt 模板 ID
- prompt 模板版本
- 分镜类型 ID
- 原始素材引用
- 自动生成草稿
- 用户编辑后的最终 prompt
- negative prompt
- 使用的模型 ID
- 使用的模型参数
- 生成时的 inputSnapshot

### 3.2 模板和场景分离

模板负责默认规则。

场景负责当前内容。

用户在场景里编辑 prompt，不应该直接改全局模板。用户确实想复用某次编辑结果时，可以选择“保存为模板变体”。

### 3.3 规则按优先级覆盖

Prompt 规则的优先级从低到高：

```text
全局基础规则
< 项目模板规则
< 视频轨道规则
< 分镜类型规则
< 模型适配规则
< 场景局部覆盖
< 用户最终编辑
```

高优先级可以补充或覆盖低优先级，但不能破坏必需字段。

### 3.4 模型适配不能污染业务层

不同视频模型需要的措辞、参数、限制，放在模型适配层。

例如：

- 某模型更适合英文 prompt。
- 某模型支持首尾帧。
- 某模型不支持 negative prompt，只能合并到主 prompt。
- 某模型对时长、画幅、分辨率有固定枚举。

这些都不应该写进绘本模板本身。

### 3.5 每次生成都保存快照

只要触发视频生成，就必须保存当时完整输入。

模板后续改变，不影响已生成片段的追溯。

## 4. 数据对象建议

### 4.1 PromptTemplate

PromptTemplate 是可复用的 prompt 结构。

```ts
type PromptTemplate = {
  id: string;
  name: string;
  scope: 'global' | 'projectTemplate' | 'track' | 'sceneType' | 'model';
  projectTemplateType?: string;
  trackType?: string;
  sceneType?: string;
  modelFamily?: string;
  version: number;
  language: 'zh' | 'en' | 'auto';
  outputMode: 'structured' | 'plain';
  blocks: PromptBlock[];
  negativeBlocks: PromptBlock[];
  createdAt: string;
  updatedAt: string;
};
```

### 4.2 PromptBlock

PromptBlock 是 prompt 的最小可管理块。

```ts
type PromptBlock = {
  id: string;
  label: string;
  blockType:
    | 'intent'
    | 'subjectMotion'
    | 'cameraMotion'
    | 'emotionPace'
    | 'continuity'
    | 'style'
    | 'composition'
    | 'audioSync'
    | 'negative'
    | 'modelHint';
  required: boolean;
  editable: boolean;
  order: number;
  templateText: string;
  variables: string[];
};
```

建议第一版固定这些块：

| 块 | 说明 |
|---|---|
| 视频意图 | 这一镜要表达什么 |
| 主体运动 | 角色、物体、环境怎么动 |
| 镜头运动 | 推、拉、摇、移、固定、跟拍等 |
| 情绪节奏 | 科普清晰、故事温暖、惊喜、舒缓等 |
| 保持一致 | 角色外观、画风、主体身份、场景结构 |
| 避免事项 | 不要文字、水印、角色漂移、恐怖化、突然晃动 |
| 模型补充 | 某个视频模型需要的额外提示或限制 |

### 4.3 SceneTypeRule

SceneTypeRule 定义一类分镜的默认表达方式。

```ts
type SceneTypeRule = {
  id: string;
  label: string;
  trackType: 'science' | 'story' | 'custom';
  description: string;
  defaultDuration: number;
  recommendedCamera: string[];
  recommendedMotion: string[];
  requiredPromptBlocks: string[];
  defaultNegativeRules: string[];
  reviewChecklist: string[];
};
```

### 4.4 PromptDraft

PromptDraft 是系统根据模板和素材生成的草稿。

```ts
type PromptDraft = {
  id: string;
  sceneId: string;
  templateId: string;
  templateVersion: number;
  sceneTypeId: string;
  blocks: PromptDraftBlock[];
  negativePrompt: string;
  status: 'draft' | 'edited' | 'confirmed';
  generatedBy: 'system' | 'textModel' | 'user';
  createdAt: string;
  updatedAt: string;
};
```

### 4.5 PromptRenderResult

PromptRenderResult 是生成视频前真正传给模型的结果。

```ts
type PromptRenderResult = {
  finalPrompt: string;
  negativePrompt?: string;
  promptTemplateId: string;
  promptTemplateVersion: number;
  sceneTypeId: string;
  modelId: string;
  modelParams: Record<string, unknown>;
  inputSnapshot: Record<string, unknown>;
};
```

## 5. Prompt 生成流程

第一版流程建议：

```text
1. 用户导入绘本素材
2. 系统创建科普视频轨道和故事视频轨道
3. 每个场景选择或自动推断分镜类型
4. 系统读取模板规则和分镜类型规则
5. 文本模型生成结构化 prompt 草稿
6. 用户在分镜页编辑并确认 prompt
7. 视频模型生成 Clip
8. Clip 保存 promptSnapshot 和 inputSnapshot
9. 审看结果反向记录到 ReviewRule
```

其中第 5 步可以先用规则生成，不一定第一版就调用文本模型。真实接入 Gemini 后，再让文本模型把结构化字段润色成更自然的最终 prompt。

## 6. 绘本模板默认分镜类型

绘本模板第一版默认包含两个视频轨道：

- 科普视频
- 故事视频

两个轨道共享素材，但分镜类型、prompt 规则、审看重点不同。

## 7. 科普视频分镜类型

科普视频的目标是清楚、稳定、可信、儿童友好。

### 7.1 主体介绍

| 项 | 规则 |
|---|---|
| ID | science_subject_intro |
| 用途 | 介绍恐龙、动物、物体或知识主体 |
| 默认时长 | 6-8 秒 |
| 推荐镜头 | 远景到中景慢推进，或稳定中景 |
| 推荐运动 | 主体轻微转头、缓慢移动、环境轻微动效 |
| Prompt 重点 | 主体清晰、动作少、结构完整、儿童友好 |
| 避免事项 | 恐怖化、攻击动作、主体变形、文字水印 |
| 审看重点 | 主体是否清楚，动作是否稳定，是否适合儿童 |

### 7.2 结构观察

| 项 | 规则 |
|---|---|
| ID | science_structure_observation |
| 用途 | 观察身体结构、物体细节、化石纹理等 |
| 默认时长 | 6-8 秒 |
| 推荐镜头 | 中近景慢推，固定镜头轻微视差 |
| 推荐运动 | 细节区域轻微光影变化，环境缓慢运动 |
| Prompt 重点 | 细节可见、画面干净、不要改变结构 |
| 避免事项 | 主体融合、细节糊掉、额外标签文字 |
| 审看重点 | 细节是否保真，是否出现错误结构 |

### 7.3 过程演示

| 项 | 规则 |
|---|---|
| ID | science_process_demo |
| 用途 | 展示一个动作、变化或科学过程 |
| 默认时长 | 8-10 秒 |
| 推荐镜头 | 固定镜头或平稳跟随 |
| 推荐运动 | 一个清楚动作，不要多动作叠加 |
| Prompt 重点 | 过程连续、动作可理解、节奏慢 |
| 避免事项 | 跳切、突然变形、动作过快、步骤混乱 |
| 审看重点 | 过程是否清楚，是否符合知识表达 |

### 7.4 对比解释

| 项 | 规则 |
|---|---|
| ID | science_comparison_explain |
| 用途 | 对比大小、速度、形状、位置或数量 |
| 默认时长 | 6-8 秒 |
| 推荐镜头 | 稳定广角或中景，不频繁移动 |
| 推荐运动 | 对比主体保持相对位置，轻微强调变化 |
| Prompt 重点 | 构图简洁、关系清楚、避免复杂背景 |
| 避免事项 | 新增无关主体、比例漂移、文字解释乱入 |
| 审看重点 | 对比关系是否一眼能看懂 |

### 7.5 总结回顾

| 项 | 规则 |
|---|---|
| ID | science_summary_recap |
| 用途 | 章节结尾或知识点回顾 |
| 默认时长 | 5-7 秒 |
| 推荐镜头 | 稳定中景，轻微拉远或固定镜头 |
| 推荐运动 | 主体轻微动作，氛围明亮 |
| Prompt 重点 | 平稳收束、保持画风、不要引入新信息 |
| 避免事项 | 新角色、新知识点、突然转场 |
| 审看重点 | 是否有结尾感，是否与前文统一 |

## 8. 故事视频分镜类型

故事视频的目标是情绪清楚、角色一致、动作有叙事意义。

### 8.1 开场建立

| 项 | 规则 |
|---|---|
| ID | story_establishing_opening |
| 用途 | 建立场景、时间、角色关系 |
| 默认时长 | 7-9 秒 |
| 推荐镜头 | 远景到中景慢推进，或背后跟拍 |
| 推荐运动 | 光影、树叶、角色轻微动作 |
| Prompt 重点 | 环境氛围、角色位置、温和开场 |
| 避免事项 | 恐怖阴影、额外角色、复杂快速运动 |
| 审看重点 | 是否清楚建立场景，角色是否一致 |

### 8.2 角色行动

| 项 | 规则 |
|---|---|
| ID | story_character_action |
| 用途 | 角色完成一个明确动作 |
| 默认时长 | 6-8 秒 |
| 推荐镜头 | 中景或低机位中景，平稳跟随 |
| 推荐运动 | 一个主动作，辅以轻微表情变化 |
| Prompt 重点 | 动作明确、角色身份不变、节奏可读 |
| 避免事项 | 多动作冲突、角色变装、肢体异常 |
| 审看重点 | 动作是否看得懂，角色是否漂移 |

### 8.3 情绪转折

| 项 | 规则 |
|---|---|
| ID | story_emotion_turn |
| 用途 | 表现害怕、开心、惊讶、犹豫等情绪变化 |
| 默认时长 | 6-8 秒 |
| 推荐镜头 | 中近景，轻微推进 |
| 推荐运动 | 表情和肢体小幅变化 |
| Prompt 重点 | 情绪变化清楚但不过度夸张 |
| 避免事项 | 表情失真、恐怖化、夸张扭曲 |
| 审看重点 | 情绪是否准确，是否适合儿童 |

### 8.4 发现时刻

| 项 | 规则 |
|---|---|
| ID | story_discovery_moment |
| 用途 | 角色发现新事物或秘密 |
| 默认时长 | 7-9 秒 |
| 推荐镜头 | 慢推进、轻微环绕、视线引导 |
| 推荐运动 | 被发现物轻微发光或移动，角色靠近观察 |
| Prompt 重点 | 惊喜感、视线方向、画面焦点明确 |
| 避免事项 | 新增无关物体、强闪光、复杂魔法效果 |
| 审看重点 | 观众是否知道角色发现了什么 |

### 8.5 结尾收束

| 项 | 规则 |
|---|---|
| ID | story_closing_resolution |
| 用途 | 故事片段或整段视频结尾 |
| 默认时长 | 6-8 秒 |
| 推荐镜头 | 稳定中景，轻微拉远 |
| 推荐运动 | 角色安静互动，环境柔和变化 |
| Prompt 重点 | 温暖、稳定、有结束感 |
| 避免事项 | 新冲突、新角色、突然情绪变化 |
| 审看重点 | 是否形成情绪落点 |

## 9. 通用分镜类型

为了后续扩展，第一版可以保留一个通用类型：

| 项 | 规则 |
|---|---|
| ID | custom_image_to_video |
| 用途 | 未归类的图生视频场景 |
| 默认时长 | 6-8 秒 |
| 推荐镜头 | 固定镜头或轻微推进 |
| 推荐运动 | 轻运动，优先保持画面稳定 |
| Prompt 重点 | 保持首帧内容，明确一个动作 |
| 避免事项 | 大幅变形、文字、水印、强烈镜头晃动 |
| 审看重点 | 是否忠于素材，是否生成稳定 |

## 10. Prompt 模板包建议

第一版建议内置一个 `picturebook_v1` 模板包。

```ts
type PromptTemplatePackage = {
  id: 'picturebook_v1';
  name: '绘本视频化模板';
  version: 1;
  tracks: ['science', 'story'];
  sceneTypes: string[];
  promptTemplates: string[];
  negativeRuleSets: string[];
  reviewRuleSets: string[];
};
```

### 10.1 科普视频基础模板

科普模板的主 prompt 结构：

```text
视频意图：{{scene.intent}}
主体运动：{{scene.subjectMotion}}
镜头运动：{{scene.cameraMotion}}
情绪节奏：清晰、稳定、明亮、儿童友好。
保持一致：保持首帧中的主体身份、结构、画风、场景关系和光线方向。
避免事项：{{negativeRules}}
```

默认 negative rules：

```text
不要出现可读文字、水印、logo、恐怖化表情、攻击动作、主体变形、突然镜头晃动、额外角色、错误结构。
```

### 10.2 故事视频基础模板

故事模板的主 prompt 结构：

```text
视频意图：{{scene.intent}}
角色行动：{{scene.subjectMotion}}
镜头运动：{{scene.cameraMotion}}
情绪氛围：{{scene.emotionPace}}
保持一致：保持角色外观、服饰、比例、画风、场景色彩和故事氛围。
避免事项：{{negativeRules}}
```

默认 negative rules：

```text
不要出现可读文字、水印、logo、额外角色、角色漂移、肢体异常、恐怖阴影、强烈闪烁、突然快速运镜。
```

## 11. 示例

### 11.1 科普场景输入

```text
轨道：科普视频
分镜类型：结构观察
脚本文本：化石能帮助科学家了解恐龙很久以前是怎样生活的。
首帧图片：刷子清理沙土中的恐龙化石
用户意图：表现科学家耐心观察化石线索
```

生成草稿：

```text
视频意图：把化石发现表现成细致、耐心的科学观察过程。
主体运动：柔软刷子轻轻扫开沙粒，细小尘土缓慢散开，化石保持稳定不移动。
镜头运动：中近景，从左到右轻微滑动，最后停在化石细节上。
情绪节奏：安静、清晰、明亮，适合儿童理解的科普语气。
保持一致：保持首帧中的化石形状、沙土质感、刷子位置、温暖光线和绘本风格。
避免事项：不要添加标签文字，不要让骨头移动，不要出现畸形手指，不要阴暗恐怖光线，不要水印。
```

### 11.2 故事场景输入

```text
轨道：故事视频
分镜类型：发现时刻
脚本文本：米洛和小恐龙发现一窝发光的叶子。
首帧图片：孩子和小恐龙站在森林小路旁
用户意图：表现惊喜和温柔的发现感
```

生成草稿：

```text
视频意图：表现两个角色在森林里发现发光叶子的惊喜时刻。
角色行动：孩子和小恐龙慢慢靠近发光叶子，微微低头观察，表情好奇而温柔。
镜头运动：从角色背后缓慢推进到叶子附近，轻微调整焦点，不快速旋转。
情绪氛围：温暖、安静、有发现感，萤火虫般的柔和光点轻轻漂浮。
保持一致：保持孩子和小恐龙的外观、比例、服饰、森林配色和绘本质感。
避免事项：不要新增角色，不要出现可读文字，不要恐怖阴影，不要强闪光，不要让角色外形漂移。
```

## 12. 界面管理入口

Prompt 模板系统不应该全部塞进设置页。

建议有三个入口：

### 12.1 设置页

设置页只管理：

- 文本模型
- 视频模型
- 音频模型
- 音乐模型
- 默认画幅、时长、并发、重试

设置页不直接管理具体 prompt 文案。

### 12.2 模板规则页

模板规则页管理：

- 项目模板列表
- 轨道规则
- 分镜类型列表
- Prompt 模板块
- Negative rules
- Review checklist
- 模板版本
- 预览最终 prompt

第一版即使不实现完整编辑，也应该在原型里展示这个信息架构。

### 12.3 分镜页

分镜页管理单个场景：

- 选择分镜类型
- 查看自动生成的 prompt 草稿
- 编辑 prompt 块
- 编辑 negative prompt
- 确认 prompt
- 生成片段
- 查看 promptSnapshot

## 13. 校验规则

进入视频生成前，必须做 prompt 校验。

### 13.1 必填校验

- Scene 必须有关联图片。
- Scene 必须有分镜类型。
- Prompt 必须包含视频意图、主体运动、镜头运动、保持一致、避免事项。
- 视频模型必须可用。
- 时长和画幅必须符合模型能力。

### 13.2 质量校验

系统可以提示但不强制阻断：

- 主体运动是否过多。
- 镜头运动是否过快。
- 是否同时出现互相冲突的动作。
- 是否缺少角色一致性描述。
- 是否缺少儿童安全和无文字约束。
- negative prompt 是否为空。

### 13.3 模型能力校验

不同模型适配器需要声明能力：

```ts
type VideoModelCapability = {
  supportsImageToVideo: boolean;
  supportsFirstLastFrame: boolean;
  supportsAudioDriven: boolean;
  supportsNegativePrompt: boolean;
  supportedDurations: number[];
  supportedAspectRatios: string[];
  maxPromptLength: number;
};
```

渲染最终 prompt 前，系统要根据模型能力做适配。

## 14. 审看反馈闭环

审看失败原因应该结构化保存。

建议第一版 ReviewRule：

| 问题 | 可能原因 | 后续优化方向 |
|---|---|---|
| 角色漂移 | 保持一致描述不足 | 强化 continuity block |
| 主体变形 | 动作过大或模型不稳定 | 降低运动强度 |
| 镜头乱晃 | 镜头规则不明确 | 改成固定镜头或慢推进 |
| 多出文字 | negative rules 不足 | 强化无文字约束 |
| 风格不一致 | 首帧约束不足 | 增加画风和光线约束 |
| 科普错误 | 分镜类型或脚本表达错误 | 回到场景意图修正 |
| 情绪不对 | 情绪节奏描述不足 | 调整 emotionPace block |

后续可以根据审看失败标签，自动给出 prompt 修改建议。

## 15. Harness-lite 验证建议

Prompt 系统第一阶段不需要完整测试框架，但需要最小验证用例。

建议准备三个 fixtures：

### 15.1 单场景图生视频

验证：

- 一个 Scene 可以选择分镜类型。
- 可以生成结构化 prompt 草稿。
- 可以保存 promptSnapshot。

### 15.2 绘本双轨道

验证：

- 同一页素材能分别生成科普 prompt 和故事 prompt。
- 两个轨道使用不同分镜类型和 negative rules。
- 导出时两个轨道互不影响。

### 15.3 模型能力差异

验证：

- 支持 negative prompt 的模型单独传 negativePrompt。
- 不支持 negative prompt 的模型把禁止事项合并进 finalPrompt。
- 超过模型 prompt 长度时能提示用户精简。

## 16. 第一版落地范围

第一版应该实现或原型化：

1. 内置 `picturebook_v1` 模板包。
2. 科普视频 5 个分镜类型。
3. 故事视频 5 个分镜类型。
4. 通用图生视频分镜类型。
5. 分镜页可选择分镜类型。
6. 分镜页显示结构化 prompt 块。
7. 生成片段时保存 promptSnapshot。
8. 模板规则页展示分镜类型和模板块。
9. Mock Provider 能使用同一套 prompt 渲染结果。

暂不做：

- 完整在线模板市场。
- 自动学习并改写模板。
- 多人协作审批模板。
- 复杂规则脚本语言。
- 自动生成整本视频的一键黑盒流程。

## 17. 与现有架构的关系

这个设计不改变当前核心对象关系。

```text
Project
-> Track
-> Scene
-> PromptDraft
-> GenerationJob
-> Clip
-> ReviewRule
-> Export
```

PromptTemplate、SceneTypeRule 属于模板层和配置层。

它们可以被 Project、Track、Scene 引用，但不应该反向依赖具体项目数据。

## 18. 下一步

建议下一步在静态原型里增加一个“模板规则”页面。

页面至少展示：

- 绘本视频化模板包
- 科普视频分镜类型列表
- 故事视频分镜类型列表
- 当前选中分镜类型的 prompt 块
- negative rules
- 审看 checklist
- 最终 prompt 预览

这样可以验证：

1. 用户是否能理解“分镜类型”是什么。
2. Prompt 模板是否足够清晰。
3. 科普和故事是否真的能用不同规则生成视频。
4. 这套设计是否能扩展到非绘本视频。
