# 故事关键帧 Brief 与前端预览记录

> 范围：围绕 `story_01 / scene_fb666028ee25`，用 Gemini 3.1 Pro Preview 生成故事关键帧设计结果，并把结果接入静态原型分镜脚本页。

## 1. 背景

Wan2.7 首帧图生视频 smoke 已能跑通，但用户确认效果仍偏“原图局部活化”，角色像是在原图里轻微动起来，而不是在场景中完成动作。

因此故事视频进入“关键帧驱动专项”：先为当前片段设计尾帧，再用 Wan2.7 `first_frame + last_frame` 生成更明确的角色行动。

## 2. 本次完成

新增 MVP Harness 文件：

- `mvp-harness/src/storyKeyframeContract.mjs`
- `mvp-harness/src/run-story-keyframe-brief.mjs`
- `mvp-harness/src/assert-story-keyframe-brief.mjs`
- `mvp-harness/src/build-story-keyframe-preview-data.mjs`

更新脚本：

- `npm run dry:story-keyframe`
- `npm run test:story-keyframe`
- `npm run run:story-keyframe`
- `npm run build:story-keyframe-preview`

生成前端数据：

- `prototype/src/storyKeyframePreviewData.js`

更新静态原型：

- `prototype/src/App.jsx`
- `prototype/src/styles.css`

## 3. 真实模型结果

已用 Gemini 3.1 Pro Preview 生成 `story_01` 的 `StoryKeyframeBrief`。

输出目录：

```text
mvp-harness/output/山楂树/story-keyframe-runs/live-story-keyframe-hawthorn-v1
```

结果概要：

- 当前场景：`scene_fb666028ee25`，故事场景 01。
- 下一场景：`scene_5d74f06cd6a5`，故事场景 02。
- 尾帧标题：`迫不及待的采摘`。
- 动作目标：让小熊和小狐狸从“仰头流口水”推进到“主动伸手/跃起摘果”，为下一场景小狐狸尝果被酸到做铺垫。
- 尾帧图片 Provider：暂时标记为 `wan-image-pro / WAN_IMAGE_PRO_MODEL_ID_REQUIRED / pending_provider_doc`。
- 视频 Provider：`wan2.7-i2v-2026-04-25`，输入模式 `first_frame+last_frame`。

## 4. 前端展示

分镜脚本页在选中 `story_01` 时，会展示轻量“关键帧设计”模块：

- 当前首帧。
- 尾帧候选占位。
- 下一场景参考首帧。
- 尾帧目标。
- 角色动作节拍。
- 当前收束与过渡入口。
- 首尾帧视频 Prompt。
- `等待 Image Pro 文档` 状态。

该模块只展示关键决策，不把完整原始 JSON 堆进页面。

## 5. 验证

Dry-run 契约测试：

```text
npm run test:story-keyframe
```

结果：

```text
STORY_KEYFRAME_BRIEF_ASSERT OK
mode=dry_run
scene=scene_fb666028ee25 -> next=scene_5d74f06cd6a5
```

Live 结果断言：

```text
node src/assert-story-keyframe-brief.mjs --run-id live-story-keyframe-hawthorn-v1
```

结果：

```text
STORY_KEYFRAME_BRIEF_ASSERT OK
mode=live
scene=scene_fb666028ee25 -> next=scene_5d74f06cd6a5
```

前端构建：

```text
npm run build
```

结果：通过。

## 6. 仍未完成

还没有接入真实尾帧图像生成，因为当前本地 Wan2.7 文档只确认了图生视频协议，没有确认 `Wan2.7 image pro` 的模型 ID、接口地址和输入输出字段。

下一步需要：

1. 补充或确认 `Wan2.7 image pro` 官方模型 ID 与 API 文档。
2. 基于 `StoryKeyframeBrief.endFrameBrief.promptForWanImagePro` 生成尾帧候选图。
3. 将尾帧候选作为 `last_frame` 接入 Wan2.7 `first_frame+last_frame` 视频生成。
4. 在片段审看页对比首帧版和首尾帧关键帧版。
