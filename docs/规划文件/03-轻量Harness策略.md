# 轻量 Harness 策略

## 1. 当前结论

本项目需要 harness 思维，但不需要马上实现完整 harness 框架。

第一阶段采用 Harness-lite：

- 文档化对象模型
- 文档化状态机
- 文档化生成约束
- 文档化 provider 适配规则
- 准备模拟 provider
- 准备测试夹具
- 准备 trace 记录规范

等真实图生视频链路跑通后，再决定是否实现完整 harness runtime。

## 2. Harness-lite 管什么

### 2.1 任务阶段

定义项目从草稿到导出的阶段：

```text
draft
-> preparing_assets
-> prompt_ready
-> generating
-> reviewing
-> exporting
-> exported
```

### 2.2 上下文边界

每次生成 Clip 时，只允许进入上下文的内容：

- Project 基础信息
- Track 生成配置
- Scene 文本和视觉意图
- 关联首帧 Asset
- 可选尾帧 Asset
- 可选音频 Asset
- PromptTemplate 结果
- GenerationProfile

不允许把整个项目所有素材无差别塞给模型。

### 2.3 工具边界

第一阶段工具分四类：

| 工具 | 第一阶段策略 |
| --- | --- |
| storage | 真实实现 |
| database | 真实实现或本地轻量实现 |
| video provider | 同时提供真实 adapter 和 mock adapter |
| export | 可后置，先定义接口 |

### 2.4 反馈边界

Clip 审看结果必须结构化：

- approved
- rejected
- rejectionReason
- userNotes

不要只靠自由文本保存反馈。

## 3. 为什么需要 mock provider

AI 视频生成成本高、耗时长、失败不稳定。

如果没有 mock provider，前端和业务流程开发会被真实模型拖慢。

Mock provider 第一阶段能力：

- 接收和真实 provider 一样的输入。
- 创建 GenerationJob。
- 等待短时间后返回一个固定测试视频或占位视频。
- 写入 Clip。
- 支持模拟失败。
- 支持模拟超时。

这样可以在不消耗真实额度的情况下验证：

- 队列状态
- 任务状态
- Clip 版本
- 审看流程
- 重生流程
- UI 刷新

## 4. 测试夹具计划

第一阶段至少需要三类 fixture。

### 4.1 最小项目

一个 Project，一个 Track，一个 Scene，一个首帧图片。

用于验证 walking skeleton。

### 4.2 绘本项目

一个 Project，两个 Track：

- Science Track：3 个 Scene
- Story Track：3 个 Scene

每个 Scene 有图片、文本、音频。

用于验证绘本模板。

### 4.3 失败项目

包含：

- 缺图片的 Scene
- prompt 未确认的 Scene
- 生成失败的 Clip
- 被拒绝的 Clip

用于验证状态提示和恢复路径。

## 5. Trace 记录规范

每次生成 Clip 应记录 trace。

trace 至少包含：

- traceId
- projectId
- trackId
- sceneId
- clipId
- generationJobId
- provider
- model
- startedAt
- completedAt
- status
- inputSnapshot
- outputSnapshot
- errorMessage

Trace 第一阶段可以存在数据库或 JSON 文件中。关键是从第一版开始保留追溯意识。

## 6. 何时升级为完整 harness

满足以下任意条件，再考虑实现完整 harness runtime：

1. 生成流程超过 3 个 provider。
2. 一个项目同时有多个复杂模板。
3. 自动恢复、跳过、重试逻辑开始变复杂。
4. 需要自动判断下一步操作。
5. 需要跨项目沉淀质量反馈和经验。
6. 需要批量生产和自动诊断。

在这之前，Harness-lite 足够。

## 7. 第一阶段不做什么

- 不做复杂 DSL。
- 不做自动任务规划大脑。
- 不做跨项目长期记忆。
- 不做自动执行高风险操作。
- 不做完整工具注册中心。
- 不替代业务服务。

## 8. 第一阶段要做什么

1. ProviderAdapter 接口。
2. MockVideoProvider。
3. GenerationJob 记录。
4. Clip 版本记录。
5. 结构化审看反馈。
6. 状态机守卫。
7. 基础 trace。

这些是轻量 harness 的工程入口，也是后续完整 harness 的基础。
