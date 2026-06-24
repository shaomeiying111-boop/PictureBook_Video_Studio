# 实现记录目录定位

本目录记录已经落地的工程验证、Harness、脚本、原型实现和本地测试结果。

适合放在这里的内容：

- MVP Harness 或 Walking Skeleton 的实现记录。
- 本地验证命令和结果摘要。
- 已落地工程模块的边界说明。
- 和规划文件之间的对应关系。

不放在这里的内容：

- 长期产品规划，放到 `../规划文件/`。
- 页面优化过程，放到 `../优化记录/`。
- 界面设计图，放到 `../界面设计图/`。
- 流程图，放到 `../逻辑图/`。

## 当前文件索引

- `01-MVPHarness验证记录.md`：记录 Harness 验证、静态原型接入、多项目样例和 Prompt 链路调整。
- `02-新对话交接记录.md`：记录新对话需要恢复的项目状态、运行方式、近期修复和下一步建议。
- `03-文本模型请求构建层记录.md`：记录最小 MVP 文本模型请求构建层、Prompt 消息、输出校验和验证命令。
- `04-Gemini文本模型LiveSmoke记录.md`：记录 Gemini 3.1 Pro Preview 真实调用、两阶段执行、校验 repair 和安全处理。
- `05-VideoGenerationRequestAdapter准备记录.md`：记录 `ConfirmedPromptSnapshot -> VideoGenerationRequest` 统一视频请求适配层。
- `06-Wan2.7ProviderAdapterDryRun记录.md`：记录 Wan2.7 / 百炼图生视频 payload dry-run、字段映射、校验和真实调用前置条件。
- `07-Wan2.7LiveSmoke与前端审看接入记录.md`：记录 Wan2.7 单场景真实生成、mp4 下载、前端片段审看 videoSrc 接入和竖屏比例验证。
- `08-故事关键帧Brief与前端预览记录.md`：记录 story_01 的 StoryKeyframeBrief 生成、Gemini live 校验、前端分镜页关键帧设计区接入和后续 Image Pro 缺口。
- `09-Wan2.7ImagePro尾帧候选生成记录.md`：记录 Wan2.7 image pro 文档确认、尾帧候选图生成、前端接入和安全脱敏。
- `10-场景连续性契约接入记录.md`：记录通用场景连续性契约接入 StoryKeyframeBrief、Wan Image Pro 请求编译和前端预览。
- `11-Wan2.7ImagePro尾帧v2生成记录.md`：记录应用新契约重新生成 v2 尾帧候选、前端接入和验证结果。
- `12-Gemini3ProImagePreview尾帧生成记录.md`：记录 Gemini 3 Pro Image Preview 尾帧候选生成、Vertex imageConfig 差异、前端接入和安全脱敏。
- `13-Wan2.7首尾帧关键帧视频生成记录.md`：记录 Gemini 尾帧作为 last_frame 接入 Wan2.7 首尾帧视频、前端对比接入和验证结果。
- `14-Wan2.7首尾帧v2音效生成记录.md`：记录“摘到一颗山楂”的动作结果修正、Wan v2 音效设计 Prompt、AAC 音频流验证和三版本审看接入。
- `15-场景二承接场景一尾帧生成记录.md`：记录 `story_02` 承接场景一 Gemini v2 尾帧作为 first_frame、酸味反应尾帧生成、Wan 场景二视频和前端审看接入。
- `16-山楂树故事3到9批量生成记录.md`：记录 `story_03` 到 `story_09` 批量生成、Gemini 尾帧、Wan 首尾帧视频、安全音效重跑、完整故事审看接入和验证结果。
