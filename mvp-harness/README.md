# MVP Harness

这个目录用于验证 AI 视频工作台的第一段 Walking Skeleton，不是正式后端，也不改变现有静态原型代码。

当前能力：

1. 读取 `docs/绘本样例` 中的主题包。
2. 校验 `manifest.json`、`content.json`、图片和音频引用。
3. 生成 Project、Track、Scene、Asset 和 PromptSeed。
4. 为每条 Track 生成 TrackSourceCorpus 和 Mock TrackPromptPlan。
5. 为每个 Scene 生成 SceneContext 和 Mock PromptDraft。
6. 在 `--confirm-mock` 模式下，用 Mock Video Provider 生成模型请求、GenerationJob 和 ClipCandidate 快照。

运行：

```bash
npm run sample:all
```

输出位置：

```text
mvp-harness/output/<主题名>/walking-skeleton-snapshot.json
```

设计边界：

- 不接真实模型。MockTextProvider 只用于开发验证，不代表正式产品可以跳过文本模型生成 PromptDraft。
- 不写数据库。
- 不生成真实视频。
- 不修改上传的绘本素材。
- 不把单页角色自动加入全局一致性资产。

这一步的目标是先验证协议能否用真实绘本样例跑通：

```text
绘本样例 -> 导入事实 -> TrackPromptPlan -> SceneContext -> Mock PromptDraft -> Mock VideoGenerationRequest -> Mock ClipCandidate
```

生成静态原型数据：

```bash
npm run build:prototype-data
```

该命令读取 `mvp-harness/output/*/walking-skeleton-snapshot.json`，重建 `prototype/src/harnessSampleData.js`，并复制样例图片到 `prototype/public/assets/harness/`。

