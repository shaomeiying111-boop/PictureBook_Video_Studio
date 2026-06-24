# 模型 Provider 策略与 Stable Diffusion 定位

> 日期：2026-06-11  
> 范围：定义文本、视频、图像、音频、音乐模型在系统中的职责边界。重点说明 Stable Diffusion 不进入 MVP 主链路，但需要预留可选接口。

## 1. 总体判断

当前产品核心是 AI 视频创作工作台，第一阶段先支持绘本视频化。

MVP 主链路是：

```text
绘本素材
-> Prompt
-> 图生视频片段
-> 审看
-> Track 成片拼接
-> MP4 导出
```

因此 MVP 必需模型是文本模型和视频模型。Stable Diffusion 属于图像模型能力，不应成为 MVP 必需依赖。

## 2. Provider 分层

系统应按能力域拆分 Provider，而不是按厂商硬编码。

```text
TextModelProvider
  -> Prompt 生成、分镜改写、旁白文本整理

VideoModelProvider
  -> 图生视频、首尾帧视频、视频续写

ImageModelProvider
  -> 补图、修图、扩图、风格统一、封面图

SpeechModelProvider
  -> 旁白 TTS、音色、语速、情绪

MusicModelProvider
  -> 背景音乐、音效、音乐改写
```

这样未来可以增加模型，但不会破坏 Project、Track、Scene、Clip 的核心结构。

## 3. Stable Diffusion 的正确位置

Stable Diffusion / Stability AI 应放在 `ImageModelProvider`。

它适合做：

- 图片超分。
- 扩图适配 9:16 或 16:9。
- 局部修复。
- 去除杂物。
- 补一张缺失场景图。
- 生成封面图。
- 生成过渡图。
- 辅助统一画风。
- 生成角色或场景参考候选。

它不适合在 MVP 中承担主视频生成、Track 拼接、Clip 审看、Prompt 主流程或绘本素材导入主流程。

## 4. 为什么 MVP 不强依赖 Stable Diffusion

1. 用户已经上传绘本图片，第一目标是视频化，不是重新画图。
2. Stable Diffusion 会引入额外部署、成本、许可证和质量控制问题。
3. 图像重绘可能破坏原绘本画风。
4. 一旦把图像生成放进主路径，MVP 会从“视频化链路验证”扩散成“图像创作 + 视频创作”。
5. 当前最大风险是图生视频和成片导出能否跑通，不是图片生成能力是否丰富。

## 5. Stable Video 与 Stable Diffusion 的区分

如果后续使用 Stability 的视频模型，应归入 `VideoModelProvider`。

规则：

- Stable Diffusion：图像模型能力。
- Stable Video：视频模型能力。
- Stable Audio：音频 / 音乐能力。

按能力域归类，避免厂商维度污染架构。

## 6. 设置模块建议

设置页应增加“图像模型”区块，但默认关闭。

建议字段：

```text
启用状态：关闭
Provider：Stability AI / 自定义 / 本地模型
模型：Stable Diffusion 3.5 / SDXL / 自定义模型 ID
用途：补图、修图、扩图、统一风格
默认画幅：跟随项目
默认强度：中
是否允许改动原图风格：关闭
是否保存原图备份：开启
```

第一版真实开发中可以只保留配置结构，不接真实调用。

## 7. MVP Provider 默认值

```text
TextModelProvider：选择一个可用文本模型。
VideoModelProvider：选择一个真实图生视频模型，保留 Mock Video Provider。
ImageModelProvider：默认关闭，Stable Diffusion 作为后续可选。
SpeechModelProvider：上传音频优先，TTS 预留。
MusicModelProvider：默认关闭，上传背景音乐可选。
```

## 8. 接入顺序建议

```text
第一优先级：TextModelProvider、VideoModelProvider、FFmpeg Export
第二优先级：SpeechModelProvider、ImageModelProvider
第三优先级：MusicModelProvider、多模型自动路由
```

Stable Diffusion 属于第二优先级。

## 9. 工程边界

- 任何模型调用都必须通过 Provider Adapter。
- 页面不直接调用具体厂商 API。
- GenerationJob 记录 provider、model、inputSnapshot、params、error。
- 图像模型产物也必须进入 Asset，不直接覆盖原始上传文件。
- 修图、补图、扩图生成的新图应能追溯来源。
- MVP 中未启用的 Provider 只能显示为“预留 / 未启用”，不能参与主流程判断。
