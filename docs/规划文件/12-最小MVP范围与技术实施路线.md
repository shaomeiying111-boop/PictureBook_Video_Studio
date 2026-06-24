# 最小 MVP 范围与技术实施路线

> 日期：2026-06-11  
> 范围：从静态原型进入可跑通产品前的 MVP 定义。本文只定义第一版真实链路，不覆盖完整商业化版本。

## 1. MVP 目标

最小 MVP 只验证一件事：

```text
用户上传绘本素材包
-> 系统创建项目、Track、Scene
-> 生成每个 Scene 的视频 Prompt
-> 调用一个图生视频模型生成片段
-> 用户审看并通过片段
-> 按 Track 拼接成完整视频并导出 MP4
```

MVP 不追求模型多、模板多、自动化强。它只证明“绘本视频化”这条纵向链路能真实跑通。

## 2. 第一版必须做

### 2.1 项目与导入

- 支持手动上传一个绘本素材包。
- 素材包使用固定规范，建议包含 `manifest.json`、图片、文本、音频。
- 导入后创建一个 Project。
- 绘本模板默认创建两个 Track：科普视频、故事视频。
- 每个 Track 下创建一组 Scene。

### 2.2 Prompt 与分镜

- 使用文本模型先生成 Track 级分镜计划，再生成 Scene 级视频 Prompt 草稿。
- 正式 PromptDraft 必须来自 TextModelProvider；MockTextProvider 只用于 Harness、开发测试和无额度联调。
- 用户可以编辑并确认 Prompt。
- 只有已确认 Prompt 才能加入生成队列。
- Prompt 生成先支持基础模板，不做复杂 Prompt 模板市场。

### 2.3 视频生成

- 第一版只接一个真实图生视频 Provider。
- 保留 Mock Video Provider，用于开发和无额度测试。
- 每个 Scene 生成一个 ClipVersion。
- 生成失败需要记录失败原因，并允许回到 Prompt 修改或重试。

### 2.4 片段审看

- 支持播放或预览 Clip。
- 支持通过。
- 支持标记问题。
- 支持直接重生。
- 支持回分镜改 Prompt。
- 通过后的 Clip 写入 Scene 的采用版本。

### 2.5 成片拼接与导出

- 按 Track 独立导出，而不是把所有 Track 混在一起。
- 科普视频导出为一个 MP4。
- 故事视频导出为一个 MP4。
- Track 内 Scene 按 `order` 顺序拼接。
- 默认要求 Track 内每个必需 Scene 都有已通过 Clip。
- 使用 FFmpeg 完成基础拼接。详细规则见 `14-成片拼接与导出规则.md`。

## 3. 第一版不做

- 不做多模板开放。
- 不做 Stable Diffusion 强依赖。
- 不做自动角色一致性训练。
- 不做复杂多版本对比工作台。
- 不做团队协作、权限、登录。
- 不做完整计费系统。
- 不做复杂音乐生成。
- 不做时间线剪辑器。
- 不做所有模型 Provider 同时接入。
- 不做全自动无人工确认生成。

这些能力可以预留接口，但不能进入 MVP 主路径。

## 4. MVP 默认模型策略

```text
文本模型：
  默认使用一个可用文本模型生成 TrackPromptPlan 和 PromptDraft。
  未配置文本模型时，正式链路阻断在 prompt_blocked。

视频模型：
  默认接一个图生视频模型。
  保留 Mock Video Provider。

音频：
  优先使用用户上传旁白。
  AI 旁白生成暂不作为 MVP 必需能力。

音乐：
  默认关闭。
  可选上传背景音乐。

图像模型：
  默认不启用。
  Stable Diffusion / Stability AI 作为后续可选能力。
```

## 5. MVP 数据闭环

```text
Project
  -> Track
    -> Scene
      -> PromptDraft
      -> GenerationJob
      -> ClipVersion
      -> ClipReviewEvent
    -> FinalVideoExport
```

关键约束：

- Project 是工作台容器，不等于最终视频。
- Track 是独立成片线。
- Scene 是内容单元。
- PromptDraft 必须确认后才能生成。
- ClipVersion 是实际生成结果。
- 审看通过后，Scene 才能指向采用版本。
- Track 导出时只读取已采用 Clip。

## 6. 建议开发顺序

### Step 1：后端最小数据结构

建立 Project、Track、Scene、Asset、PromptDraft、GenerationJob、Clip、ClipReviewEvent、FinalVideoExport 的最小表或文件结构。

完成标准：能创建项目、创建 Track 和 Scene、保存上传素材，并查询一个项目完整结构。

### Step 2：素材包导入

支持固定素材包格式。

完成标准：读取 `manifest.json`，绑定图片、文本、音频，创建双 Track 和 Scene，导入失败有可读错误。素材包结构遵循 `15-绘本素材包Manifest规范.md`。

### Step 3：Prompt 生成与确认

接入一个文本模型生成 TrackPromptPlan 和 PromptDraft。MockTextProvider 仅用于 Harness/开发测试，不能作为正式产品主路径。

完成标准：每个 Track 能得到 TrackPromptPlan，每个 Scene 能得到 Prompt 草稿，用户能确认 Prompt，确认状态能驱动生成队列。导入后 Prompt 编译和模型请求结构遵循 `16-导入后Prompt生成与模型接入协议.md`。

### Step 4：图生视频生成

接入一个真实视频 Provider。

完成标准：单 Scene 能生成真实视频片段，生成任务有排队中、生成中、成功、失败状态，Clip 保存到项目资产。

### Step 5：片段审看

实现最小审看动作。

完成标准：用户能播放或预览片段，能通过片段，能标记问题并触发重生，Scene 能记录采用 Clip。

### Step 6：Track 成片导出

用 FFmpeg 拼接已通过片段。

完成标准：科普 Track 和故事 Track 都可以导出 MP4，缺失 Clip 时给出阻断原因。导出实现遵循 `14-成片拼接与导出规则.md`。

## 7. MVP 成功标准

MVP 成功不是“生成效果完美”，而是：

- 一套绘本素材能完整导入。
- 至少一个 Track 能从 Scene 生成到最终 MP4。
- 生成失败能回退。
- 审看通过能进入导出。
- 导出的 MP4 能追溯到 Project、Track、Scene、Prompt 和模型。

## 8. MVP 后再做

MVP 跑通后，再考虑：Stable Diffusion 图像修复、扩图、补图，一致性资产自动提取增强，多视频模型切换，AI 旁白生成，背景音乐生成，批量生成和批量审看，多项目队列，模板市场。


## 9. 当前实现进展

截至 2026-06-11，已新增 `mvp-harness/`，并用当前山楂树、白兰树样例跑通 Mock Walking Skeleton。验证记录见 `../实现记录/01-MVPHarness验证记录.md`。
