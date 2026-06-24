# Gemini 3 Pro Image Preview 尾帧生成记录

> 日期：2026-06-12  
> 范围：将 `story_01 / scene_fb666028ee25` 的尾帧候选生成从 Wan2.7 Image Pro 切换到 `gemini-3-pro-image-preview`，完成真实生成、前端预览接入和验证。

## 1. 背景

Wan2.7 Image Pro v2 已接入场景连续性契约，但当前尾帧结果仍不满足审看要求。因此尾帧图片 Provider 切换为 Gemini 原生图像生成：

- Provider：`gemini-native-image`
- 默认模型：`gemini-3-pro-image-preview`
- 官方当前公开模型 ID：`gemini-3-pro-image`
- Harness 支持通过 `GEMINI_IMAGE_MODEL` 或 `--model` 覆盖模型名

参考文档：`https://ai.google.dev/gemini-api/docs/image-generation`

## 2. 请求策略

新增 `run-gemini-image-smoke.mjs`，复用现有 `GeminiTextProvider` 的 service account / Vertex AI 鉴权和 endpoint 构建能力。

本次生成策略：

- `referenceMode = current-only`
- 只有当前首帧作为 Gemini payload 的图像参考。
- 下一场景只作为文字过渡上下文，不作为图像几何或构图参考。
- Prompt 合并 `StoryKeyframeBrief` 的尾帧意图、通用场景连续性契约和负向约束。
- 输出规格：`aspectRatio = 9:16`，`imageSize = 2K`。

协议差异：

- 普通 Gemini API 路径保留 `generationConfig.responseFormat.image`。
- Vertex AI live 调用实测不接受 `responseFormat`，因此 Vertex 路径使用 `generationConfig.imageConfig`。
- 请求仍保留 `responseModalities: ['TEXT', 'IMAGE']`。

安全处理：

- 请求中的 inline image base64 写入前会替换为 `[REDACTED_BASE64]`。
- 响应中的 inline image base64 写入前会替换为 `[REDACTED_BASE64]`。
- 响应里的 `thoughtSignature` 字段会从 redacted response 中删除。
- token、API key、secret、private key 字段统一脱敏。

## 3. 本次生成结果

- StoryKeyframeBrief：`mvp-harness/output/山楂树/story-keyframe-runs/live-story-keyframe-hawthorn-v2`
- Gemini Image Smoke：`mvp-harness/output/山楂树/story-keyframe-runs/live-story-keyframe-hawthorn-v2/gemini-image-smoke/scene_fb666028ee25`
- 前端图片路径：`prototype/public/assets/generated/gemini-keyframes/scene_fb666028ee25-end-frame-gemini-preview.png`
- 前端访问路径：`/assets/generated/gemini-keyframes/scene_fb666028ee25-end-frame-gemini-preview.png`
- 图片规格：`1536 x 2752 PNG`
- 文件大小：`5449099 bytes`
- SHA256：`3a1e4c58ae97981627e0b64a263526f6a14e33ca1cd33403fb8debdc3e07ee06`
- 状态：`SUCCEEDED`

`prototype/src/storyKeyframePreviewData.js` 已基于 Gemini `smoke-result.json` 重建，分镜页的尾帧候选和尾帧生成请求预览均指向 `gemini-native-image / gemini-3-pro-image-preview`。

## 4. 已验证命令

```bash
npm run test:gemini-image-smoke
node src/assert-gemini-image-smoke.mjs --smoke-dir-name gemini-image-smoke
npm run test:story-keyframe
npm run build
```

结果：

- Gemini dry-run smoke 通过。
- Gemini live smoke result 断言通过。
- StoryKeyframeBrief 契约 dry-run 通过。
- Prototype Vite build 通过；仅保留现有大 chunk 警告。
- `gemini-image-smoke` 目录已扫描确认无 `thoughtSignature` 字段和长 base64 泄漏。

## 5. 后续审看重点

1. 固定环境结构是否比 Wan2.7 v2 更稳定。
2. 小熊和小狐狸动作是否更接近“若干秒后的同一场景”。
3. 尾帧是否没有提前跳到下一场景构图。
4. 若人工审看通过，再把该图作为 `last_frame` 接入 Wan2.7 首尾帧图生视频。
