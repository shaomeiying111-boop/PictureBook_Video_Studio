# 绘本素材包 Manifest 规范

> 日期：2026-06-11  
> 范围：基于 `docs/绘本样例/植物/树木与灌木/山楂树` 与 `白兰树` 两个真实样例制定。本文定义 MVP 阶段导入绘本素材包的目录结构、`manifest.json`、Track `content.json`、校验规则和对象映射。

## 1. 设计原则

规范必须服务当前样例，而不是要求样例返工。

当前样例已经具备稳定结构：

```text
主题包根目录/
  manifest.json
  science_content/
    content.json
    image_1.jpg
    audio_1.mp3
    ...
  story_content/
    content.json
    image_1.jpg
    audio_1.mp3
    ...
```

MVP 规范采用这套结构作为 v1 标准。

## 2. 当前样例结构结论

样例目录：

```text
docs/绘本样例/植物/树木与灌木/
  山楂树/
    manifest.json
    science_content/
    story_content/
  白兰树/
    manifest.json
    science_content/
    story_content/
```

山楂树和白兰树共同特征：

- 根目录都有 `manifest.json`。
- `manifest.json` 包含中文名、英文名、分类、来源、年龄段、导出日期和 contents。
- 每个主题都有两个 Track：`science` 和 `story`。
- `science_content` 有 8 页。
- `story_content` 有 9 页。
- 每页都有 `index`、`text`、`imagePrompt`、`image`、`audio`。
- 图片文件命名为 `image_N.jpg`。
- 音频文件命名为 `audio_N.mp3`。
- 当前图片为 JPEG，样例尺寸为 482x720，接近 2:3。
- 当前音频为 MP3，32kHz，单声道。

### 2.1 样例实测校验结果

截至 2026-06-11，对当前上传样例的实测结果如下：

| 主题 | Track | manifest 页数 | content 页数 | 实际 pages | 索引范围 | 图片缺失 | 音频缺失 |
| --- | --- | ---: | ---: | ---: | --- | --- | --- |
| 山楂树 | science | 8 | 8 | 8 | 1-8 | 无 | 无 |
| 山楂树 | story | 9 | 9 | 9 | 1-9 | 无 | 无 |
| 白兰树 | science | 8 | 8 | 8 | 1-8 | 无 | 无 |
| 白兰树 | story | 9 | 9 | 9 | 1-9 | 无 | 无 |

MVP 导入器的第一条验收基准：

- 上表四条 Track 必须无阻断错误导入。
- `.DS_Store` 等系统文件必须被忽略。
- 图片画幅与项目默认视频画幅不一致时，只允许产生 warning，不阻断导入。
- 每个 page 必须能落到一个 Scene，并绑定对应图片、音频、文本和 imagePrompt。

## 3. 上传包粒度

MVP 推荐用户上传一个主题包根目录或压缩包。

例如：

```text
山楂树.zip
  manifest.json
  science_content/
  story_content/
```

也可以支持用户上传上级目录：

```text
树木与灌木/
  山楂树/
  白兰树/
```

但 MVP 中如果上传目录包含多个主题包，系统应先让用户选择其中一个主题包导入，不自动一次性创建多个 Project。

## 4. 根目录 manifest.json

### 4.1 当前样例字段

```json
{
  "chineseName": "山楂树",
  "englishName": "Hawthorn",
  "categories": ["生物世界", "植物", "树木与灌木"],
  "sourceType": "subject",
  "sourceKey": "subject:65acb595-7a8f-4847-b13d-2a98e6840023",
  "targetAge": "3-6岁",
  "exportDate": "2026-06-10",
  "contents": {
    "science": {
      "available": true,
      "pageCount": 8,
      "folder": "science_content"
    },
    "story": {
      "available": true,
      "pageCount": 9,
      "folder": "story_content"
    }
  }
}
```

### 4.2 字段规则

| 字段 | 必需 | 类型 | 说明 |
| --- | --- | --- | --- |
| `chineseName` | 是 | string | 项目中文主题名，用作 Project title 的基础。 |
| `englishName` | 否 | string | 英文名，可进入元数据和 Prompt 上下文。 |
| `categories` | 否 | string[] | 分类路径。当前样例为三级分类。 |
| `sourceType` | 否 | string | 来源类型。当前样例为 `subject`。 |
| `sourceKey` | 否 | string | 外部来源 ID。用户手动包可以为空。 |
| `targetAge` | 否 | string | 目标年龄段。 |
| `exportDate` | 否 | string | 原素材导出日期，建议 ISO 日期。 |
| `contents` | 是 | object | Track 内容声明。 |

## 5. contents 规则

`contents` 用于声明当前主题包包含哪些 Track。

MVP 支持两个内置 Track key：

```text
science -> 科普视频
story   -> 故事视频
```

每个 Track 条目结构：

```json
{
  "available": true,
  "pageCount": 8,
  "folder": "science_content"
}
```

字段规则：

| 字段 | 必需 | 类型 | 说明 |
| --- | --- | --- | --- |
| `available` | 是 | boolean | 是否导入该 Track。 |
| `pageCount` | 是 | number | 该 Track 预期页数。必须与 content.json 一致。 |
| `folder` | 是 | string | Track 内容目录，相对主题包根目录。 |

MVP 规则：

- `available: true` 的 Track 必须有 folder。
- folder 中必须有 `content.json`。
- folder 不允许使用 `../` 跳出主题包。
- `science` 和 `story` 可以只存在一个，但绘本视频化完整模板建议两个都存在。

## 6. Track content.json

### 6.1 当前样例字段

```json
{
  "type": "science",
  "topic": "山楂树",
  "englishName": "Hawthorn",
  "pageCount": 8,
  "pages": [
    {
      "index": 1,
      "text": "你一定吃过酸酸甜甜的冰糖葫芦吧？...",
      "imagePrompt": "山楂树，Hawthorn，Crataegus pinnatifida...",
      "image": "image_1.jpg",
      "audio": "audio_1.mp3"
    }
  ]
}
```

### 6.2 字段规则

| 字段 | 必需 | 类型 | 说明 |
| --- | --- | --- | --- |
| `type` | 是 | string | 必须与 manifest.contents 的 Track key 一致。 |
| `topic` | 是 | string | 当前 Track 主题，通常等于 chineseName。 |
| `englishName` | 否 | string | 英文名。 |
| `pageCount` | 是 | number | 页数。必须等于 pages.length。 |
| `pages` | 是 | array | Scene 列表。 |

## 7. pages 规则

每个 page 会导入为一个 Scene。

字段规则：

| 字段 | 必需 | 类型 | 映射对象 | 说明 |
| --- | --- | --- | --- | --- |
| `index` | 是 | number | Scene.order | 当前 Track 内顺序，从 1 开始。 |
| `text` | 是 | string | Scene.scriptText / Asset:text | 旁白或页面文本。 |
| `imagePrompt` | 是 | string | Prompt seed / Scene.visualIntent | 原图生成提示，可作为视频 Prompt 生成上下文。 |
| `image` | 是 | string | Asset:image | 页面图片文件，相对 content.json 所在目录。 |
| `audio` | MVP 是 | string | Asset:audio | 页面旁白音频，相对 content.json 所在目录。 |

MVP 采用严格规则：

- `index` 必须从 1 开始连续递增。
- `image` 文件必须存在。
- `audio` 文件必须存在。
- `imagePrompt` 不直接等于视频 Prompt，但可作为生成视频 Prompt 的输入。
- `text` 既可用于旁白校验，也可用于字幕和 Prompt 生成。

后续如果允许无音频包，应把 `audio` 改为可选，并在导入分析中生成“缺音频”阻断项。

## 8. 文件格式规则

### 8.1 图片

当前样例使用：

```text
image_N.jpg
JPEG
482x720
```

MVP 建议支持：

- `.jpg`
- `.jpeg`
- `.png`

导入校验：

- 文件存在。
- 文件能被读取。
- 宽高大于 0。
- 记录 width、height、mimeType、hash。

不要求 MVP 强制图片为 482x720，但应记录原始尺寸，并在生成或导出时按项目画幅处理。

### 8.2 音频

当前样例使用：

```text
audio_N.mp3
MP3
32kHz
mono
128kbps
```

MVP 建议支持：

- `.mp3`
- `.wav`
- `.m4a` 可后续再支持

导入校验：

- 文件存在。
- 文件能被读取。
- 记录 duration、mimeType、hash。
- 如果音频过短或过长，只给 warning，不阻断导入。

## 9. 路径和命名规则

MVP 允许当前样例命名：

```text
science_content/image_1.jpg
science_content/audio_1.mp3
story_content/image_1.jpg
story_content/audio_1.mp3
```

路径规则：

- `manifest.json` 必须位于主题包根目录。
- `content.json` 位于 Track folder 内。
- `image` 和 `audio` 是相对 Track folder 的路径。
- 不允许绝对路径。
- 不允许 `../`。
- 忽略 `.DS_Store` 等系统文件。

命名建议：

- 图片和音频建议跟 `index` 对齐。
- `image_3.jpg` 应对应 `index: 3`。
- `audio_3.mp3` 应对应 `index: 3`。

MVP 可先把命名不一致作为 warning，只要 content.json 引用的文件真实存在即可导入。

## 10. 导入到系统对象的映射

### 10.1 Project

```text
Project.title = manifest.chineseName
Project.templateType = picturebook_video
Project.aspectRatio = 根据项目默认值，建议首版使用 9:16 或读取模板默认
Project.metadata.categories = manifest.categories
Project.metadata.targetAge = manifest.targetAge
```

注意：样例图片接近 2:3，但视频 MVP 可以仍以项目默认 9:16 生成；系统应保留原图尺寸，不在导入阶段强制裁切。

### 10.2 Track

```text
contents.science -> Track(name='科普视频', trackType='science')
contents.story   -> Track(name='故事视频', trackType='story')
```

Track.order 建议：

```text
science = 1
story = 2
```

### 10.3 Scene

```text
Scene.trackId = Track.id
Scene.order = page.index
Scene.title = `${TrackName} ${index}` 或由系统生成
Scene.scriptText = page.text
Scene.visualIntent = page.imagePrompt
Scene.requiredAssetRefs = image + audio
```

### 10.4 Asset

```text
page.image -> Asset:image + AssetVersion
page.audio -> Asset:audio + AssetVersion
content text -> Scene.scriptText，必要时也可生成 Asset:text
```

### 10.5 PromptDraft

导入阶段不直接创建 confirmed Prompt。

MVP 建议：

```text
PromptDraft.status = seed
PromptDraft.createdBy = import
PromptDraft.blocks.sourceText = page.text
PromptDraft.blocks.imagePrompt = page.imagePrompt
```

用户进入分镜脚本页后，再由文本模型或用户手动确认 Prompt。

## 11. 导入校验规则

### 11.1 必需校验

导入必须阻断：

- 缺少根目录 `manifest.json`。
- `manifest.json` JSON 解析失败。
- `contents` 为空。
- `available: true` 的 Track 缺 folder。
- Track folder 缺 `content.json`。
- `content.json` JSON 解析失败。
- `content.type` 与 Track key 不一致。
- `pageCount` 与 `pages.length` 不一致。
- `pages.index` 不连续或重复。
- page 缺 `text`、`imagePrompt`、`image`。
- page 引用的 image 文件不存在。
- MVP 严格模式下 page 引用的 audio 文件不存在。

### 11.2 Warning 校验

不阻断导入，但需要提示：

- `englishName` 缺失。
- `categories` 缺失。
- `sourceKey` 缺失。
- 图片命名和 index 不一致。
- 音频命名和 index 不一致。
- 图片尺寸和项目默认画幅差异较大。
- 音频时长和预估视频时长差异较大。
- `science` 或 `story` 只有一个 Track 可用。

## 12. 导入分析输出

导入分析应生成：

```text
ImportJob
ImportReport
ProjectDraft
TrackDraft[]
SceneDraft[]
AssetDraft[]
PromptSeedDraft[]
ConsistencyCandidate[]
ImportConflict[]
```

MVP 可以先简化为：

- ProjectDraft
- TrackDraft
- SceneDraft
- AssetDraft
- PromptSeedDraft
- ImportReport

一致性候选可以先保留为后续增强。

## 13. 示例：山楂树主题包

```text
山楂树/
  manifest.json
  science_content/
    content.json
    image_1.jpg ... image_8.jpg
    audio_1.mp3 ... audio_8.mp3
  story_content/
    content.json
    image_1.jpg ... image_9.jpg
    audio_1.mp3 ... audio_9.mp3
```

导入结果：

```text
Project: 山楂树
Track 1: 科普视频, 8 Scenes
Track 2: 故事视频, 9 Scenes
Scene.order: pages.index
Scene.scriptText: pages.text
Scene.visualIntent: pages.imagePrompt
Scene required assets: image + audio
```

## 14. 示例：白兰树主题包

```text
白兰树/
  manifest.json
  science_content/
    content.json
    image_1.jpg ... image_8.jpg
    audio_1.mp3 ... audio_8.mp3
  story_content/
    content.json
    image_1.jpg ... image_9.jpg
    audio_1.mp3 ... audio_9.mp3
```

导入结果与山楂树一致，但主题、英文名、sourceKey 和文本内容不同。

## 15. 推荐 v1 JSON Schema 草案

```ts
type PictureBookPackageManifest = {
  chineseName: string;
  englishName?: string;
  categories?: string[];
  sourceType?: string;
  sourceKey?: string;
  targetAge?: string;
  exportDate?: string;
  contents: Record<'science' | 'story' | string, TrackContentRef>;
};

type TrackContentRef = {
  available: boolean;
  pageCount: number;
  folder: string;
};

type TrackContentJson = {
  type: string;
  topic: string;
  englishName?: string;
  pageCount: number;
  pages: PageContent[];
};

type PageContent = {
  index: number;
  text: string;
  imagePrompt: string;
  image: string;
  audio: string;
};
```

## 16. 与成片导出的关系

成片导出要求 Track 内 Scene 顺序稳定，因此素材包必须提供稳定的 `pages.index`。

导出规则见 `14-成片拼接与导出规则.md`。

关键关联：

- `pages.index` -> `Scene.order` -> Track 拼接顺序。
- `pages.audio` -> 可选旁白策略。
- `pages.text` -> 可选字幕来源。
- `pages.image` + `pages.imagePrompt` -> PromptDraft seed 和图生视频输入。

## 17. MVP 决策

MVP 采用当前样例结构作为正式 v1：

```text
根 manifest.json
+ science_content/content.json
+ story_content/content.json
+ image_N.jpg
+ audio_N.mp3
```

暂不要求：

- 顶层统一列出每个 page 的所有文件。
- 单独的角色资产目录。
- 单独的场景资产目录。
- 单独的字幕目录。
- 多语言目录。
- 复杂媒体校验清单。

这些可以在 v2 规范中扩展。
