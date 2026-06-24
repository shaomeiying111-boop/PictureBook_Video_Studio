# VideoGenerationRequest Adapter 准备记录

> 日期：2026-06-12  
> 范围：在接入真实图生视频模型前，先落地 `ConfirmedPromptSnapshot -> VideoGenerationRequest` adapter，确保视频模型接入边界稳定、可校验、可回退。

## 1. 本次目标

本次不调用真实视频模型，不消耗视频额度。

目标是把已确认的 PromptDraft 变成统一的视频生成请求：

```text
PromptDraft.confirmed
-> ConfirmedPromptSnapshot
-> VideoGenerationRequest
-> VideoModelAdapter / MockVideoProvider
-> GenerationJob.inputSnapshot
```

这样后续接 Wan、Seedance 或其他图生视频模型时，只需要写 Provider Adapter，不需要重写分镜脚本、生成队列或 PromptDraft 结构。

## 2. 已新增代码

```text
mvp-harness/src/videoGenerationRequestAdapter.mjs
mvp-harness/src/build-video-generation-requests.mjs
mvp-harness/src/assert-video-generation-requests.mjs
```

已修改：

```text
mvp-harness/src/mockVideoProvider.mjs
mvp-harness/src/assert-sample-output.mjs
mvp-harness/package.json
```

## 3. 核心对象

### 3.1 ConfirmedPromptSnapshot

`ConfirmedPromptSnapshot` 是用户确认后的 Prompt 快照，不等同于编辑中的 PromptDraft。

它保存：

- `promptDraftId`、`promptDraftVersion`
- `positivePrompt`、`negativePrompt`
- `motionIntent`
- `motionPlan`
- `promptBlocks`
- `videoParams`
- `sourceRefs`
- `inputImageAssetId`
- `inputAudioAssetId`
- `sceneTypeId`
- `trackPromptPlanId`
- `fingerprint`

设计目的：

- 后续用户编辑 Prompt 后，旧生成任务仍能追溯当时使用的快照。
- 重试或切换模型时，不覆盖旧输入。
- 视频模型 Provider 不直接读取 UI 状态。

### 3.2 VideoGenerationRequest

统一请求结构为：

```ts
type VideoGenerationRequest = {
  schemaVersion: 'video-generation-request/v1';
  id: string;
  providerId: string;
  modelName: string;
  capability: 'image_to_video';
  sceneId: string;
  trackId: string;
  promptDraftId: string;
  promptDraftVersion: number;
  confirmedPromptSnapshotId: string;
  inputImageAssetId: string;
  inputAudioAssetId?: string;
  prompt: string;
  positivePrompt: string;
  negativePrompt?: string;
  durationSeconds: number;
  aspectRatio: string;
  seed: number;
  motionIntent: string;
  motionPlan: Array<{
    time: string;
    action: string;
    camera: string;
    environment: string;
  }>;
  motionStrength: 'low' | 'medium' | 'high';
  cameraMotion: string;
  sourceRefs: Record<string, string>;
  safetyOptions: Record<string, unknown>;
  providerParams: Record<string, unknown>;
  metadata: Record<string, unknown>;
};
```

其中 `prompt` 是实际准备交给视频模型 adapter 的正向文本，已确保包含动作时间线；`positivePrompt` 保留原始文本模型输出，便于追溯和对比。

## 4. 与 Prompt 块的关系

Prompt 块仍是用户可审看、可编辑的结构化层。

视频模型不会直接收到 UI 中的一组块，而会收到 adapter 组装后的 `VideoGenerationRequest.prompt`。

当前 adapter 会保留：

- `motion_plan` 转为显式“动作时间线”。
- `subject_motion`、`camera_motion` 已体现在 positivePrompt 或 provider prompt 中。
- `negative_rules` 转为 `negativePrompt`。
- `source_fidelity`、`style_continuity`、`asset_continuity` 通过 prompt 和 safetyOptions 保留。

## 5. MockVideoProvider 已改造

`MockVideoProvider` 不再自行拼接请求字段，而是调用统一 adapter：

```text
buildVideoGenerationRequestsFromPromptDrafts
-> confirmedPromptSnapshots
-> videoGenerationRequests
-> generationJobs
-> clipCandidates
```

这保证 Mock 链路和未来真实视频 Provider 使用同一份 `VideoGenerationRequest` 契约。

## 6. 构建和验证命令

构建 mock 样例的视频请求包：

```bash
cd /mnt/meiying/PictureBook_Video_Studio/mvp-harness
npm run test:video-requests
```

结果：

```text
山楂树 snapshots=17 requests=17 failed=0
白兰树 snapshots=17 requests=17 failed=0
PASS video generation request bundle checks
```

基于真实 Gemini 新契约 run 构建请求包：

```bash
npm run build:video-requests -- --run-id live-full-hawthorn-motion-v1 --subject 山楂树
```

结果：

```text
snapshots=17
requests=17
failed=0
output=mvp-harness/output/山楂树/text-model-runs/live-full-hawthorn-motion-v1/video-generation-requests.result.json
```

## 7. 已验证内容

已验证每个请求：

- 有 `confirmedPromptSnapshotId`。
- 有 `inputImageAssetId`。
- 有 `negativePrompt`。
- 有 `motionIntent`。
- 有至少 3 步 `motionPlan`。
- `prompt` 包含“动作时间线”。
- 时长在 4 到 10 秒范围内。
- 画幅属于允许列表。
- `GenerationJob.inputSnapshot` 保存完整 `VideoGenerationRequest`。

回归：

```text
npm run test:video-requests: PASS
npm test: PASS
npm run test:text-model-requests: PASS
```

## 8. 当前边界

已完成：

```text
ConfirmedPromptSnapshot -> VideoGenerationRequest adapter
MockVideoProvider 走统一请求契约
视频请求包构建与断言
真实 Gemini run 输出可转成视频请求包
```

未完成：

```text
真实视频 Provider Adapter
真实上传首帧图 / 调用图生视频 API
远程视频下载为本地 Asset
GenerationJob 异步轮询
ClipCandidate 使用真实视频文件
```

## 9. 下一步建议

下一步可以选择一个真实图生视频 Provider 做单 Scene smoke。

推荐顺序：

1. 选定第一个 Provider：Wan 或 Seedance，不要同时接多个。
2. 写 Provider Adapter，把 `VideoGenerationRequest` 转成厂商 API payload。
3. 只跑山楂树一个 Scene，例如科普 01 或故事 01。
4. 保存 raw request / raw response / remote video url / downloaded asset。
5. 成功后再接生成队列真实任务状态。
