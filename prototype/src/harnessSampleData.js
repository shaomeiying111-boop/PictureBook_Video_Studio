// Generated from mvp-harness/output snapshots. Do not edit by hand; run `npm run build:prototype-data` in mvp-harness.

export const harnessDefaultProjectId = "hawthorn";

export const harnessProjectRecords = [
  {
    "id": "hawthorn",
    "subjectName": "山楂树",
    "project": {
      "id": "hawthorn",
      "title": "山楂树绘本视频",
      "type": "绘本视频化",
      "ratio": "9:16",
      "status": "待审看",
      "statusTone": "yellow",
      "tracks": 2,
      "scenes": 17,
      "clips": "17/17",
      "updated": "今天 10:42",
      "cover": "/assets/harness/hawthorn/story/image_1.jpg",
      "progressLabel": "17/17 Mock 片段",
      "nextAction": "审看山楂树样例的 Mock 片段，并确认分镜理解是否准确。",
      "nextTarget": "review",
      "blockers": 8,
      "trackProgress": [
        [
          "科普",
          "8/8"
        ],
        [
          "故事",
          "9/9"
        ]
      ]
    }
  },
  {
    "id": "white-champaca",
    "subjectName": "白兰树",
    "project": {
      "id": "white-champaca",
      "title": "白兰树绘本视频",
      "type": "绘本视频化",
      "ratio": "9:16",
      "status": "待审看",
      "statusTone": "yellow",
      "tracks": 2,
      "scenes": 17,
      "clips": "17/17",
      "updated": "今天 10:36",
      "cover": "/assets/harness/white-champaca/story/image_1.jpg",
      "progressLabel": "17/17 Mock 片段",
      "nextAction": "审看白兰树样例的 Mock 片段，并确认分镜理解是否准确。",
      "nextTarget": "review",
      "blockers": 7,
      "trackProgress": [
        [
          "科普",
          "8/8"
        ],
        [
          "故事",
          "9/9"
        ]
      ]
    }
  }
];

export const harnessProjectsById = {
  "hawthorn": {
    "id": "hawthorn",
    "subjectName": "山楂树",
    "project": {
      "id": "hawthorn",
      "title": "山楂树绘本视频",
      "type": "绘本视频化",
      "ratio": "9:16",
      "status": "待审看",
      "statusTone": "yellow",
      "tracks": 2,
      "scenes": 17,
      "clips": "17/17",
      "updated": "今天 10:42",
      "cover": "/assets/harness/hawthorn/story/image_1.jpg",
      "progressLabel": "17/17 Mock 片段",
      "nextAction": "审看山楂树样例的 Mock 片段，并确认分镜理解是否准确。",
      "nextTarget": "review",
      "blockers": 8,
      "trackProgress": [
        [
          "科普",
          "8/8"
        ],
        [
          "故事",
          "9/9"
        ]
      ]
    },
    "tracks": {
      "science": {
        "label": "科普视频",
        "summary": "科普视频已生成轨道理解计划：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...",
        "trackPromptPlan": {
          "id": "track_prompt_plan_166243e25fd1",
          "modelUsed": "mock-text-provider",
          "generatedBy": "mockTextProvider",
          "summary": "你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...",
          "arc": [
            "建立山楂树的整体认识",
            "按页观察外形、结构、环境或变化",
            "用稳定镜头突出知识点",
            "收束为清晰、可信的科普表达"
          ],
          "warnings": [
            "MockTextProvider 仅用于 Harness/开发测试；正式 PromptDraft 必须由 TextModelProvider 生成。"
          ],
          "consistencyHints": [
            "山楂树",
            "山楂树主体连续",
            "保持全书儿童绘本插画风格",
            "跨页重复角色或地点需用户确认后再锁定"
          ]
        },
        "stats": [
          [
            "素材",
            "8/8"
          ],
          [
            "提示词",
            "8/8"
          ],
          [
            "片段",
            "8/8"
          ],
          [
            "通过",
            "0/8"
          ]
        ],
        "assetSummary": {
          "imageCount": 8,
          "audioCount": 8,
          "textCount": 8,
          "promptCount": 8,
          "consistencyRefs": 6
        },
        "consistencySummary": "山楂树 / Hawthorn / 山楂果",
        "locationSummary": "自然环境 / 局部细节",
        "scenes": [
          {
            "id": "science_01",
            "sourceSceneId": "scene_18d5619897d8",
            "number": "01",
            "title": "冰糖葫芦从哪里来",
            "summary": "讲清冰糖葫芦从哪里来，并保持本页植物科普信息准确。",
            "text": "你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。",
            "imagePrompt": "山楂树，Hawthorn，Crataegus pinnatifida，棕褐色的树干，树冠繁茂，枝头挂满一簇簇红彤彤的圆形小果子。娇小的红松鼠果果站在树下的草地上，脖子围着绿色小树叶，兴奋地挥动前爪，向镜头展示这棵高大的山楂树。背景是蓝天白云和明媚的阳光。",
            "sourceTextSummary": "你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物...",
            "visualBrief": "山楂树、树下、红松鼠果果",
            "knowledgePoint": "冰糖葫芦从哪里来",
            "storyBeat": null,
            "shotGoal": "用主体介绍镜头把“冰糖葫芦从哪里来”转成稳定、清楚的图生视频片段。",
            "reviewFocus": [
              "知识点是否准确：冰糖葫芦从哪里来",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "角色身份和表情是否没有漂移"
            ],
            "visualAnchors": [
              "山楂树",
              "树下",
              "红松鼠果果"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/hawthorn/science/image_1.jpg",
            "intent": "围绕“山楂树”准确表达本页知识点：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物...",
            "motion": "围绕本页知识点做极轻微细节动态，保持结构准确。",
            "camera": "从原始构图轻微推进，保留完整场景关系。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "围绕“山楂树”准确表达本页知识点：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物..."
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普开场建立镜头，清楚介绍主体和环境。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "山楂树、树下、红松鼠果果"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "围绕本页知识点做极轻微细节动态，保持结构准确。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "从原始构图轻微推进，保留完整场景关系。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物...\n分镜类型：科普开场建立镜头，清楚介绍主体和环境。\n视觉锚点：山楂树、树下、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：从原始构图轻微推进，保留完整场景关系。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_90537f5ce3f8",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_166243e25fd1",
            "sceneType": "主体介绍",
            "sceneTypeId": "science_establishing",
            "sceneTypeLabel": "主体介绍",
            "imageFile": "image_1.jpg",
            "audioFile": "audio_1.mp3"
          },
          {
            "id": "science_02",
            "sourceSceneId": "scene_d079bb881fe6",
            "number": "02",
            "title": "北方耐寒环境",
            "summary": "讲清北方耐寒环境，并保持本页植物科普信息准确。",
            "text": "山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因为北方分明的四季变化，反而能让它的果实积攒更多香甜的养分。",
            "imagePrompt": "山楂树全景，Hawthorn，深棕色的树干粗壮结实，枝条上挂着鲜红的果实，画面下半部分展示泥土剖面，粗壮的树根深深扎进坚硬的深褐色泥土中。画面上方有几片落叶在寒冷的大风中横向飞舞，背景是北方初冬萧瑟却广阔的风景，展现出山楂树不怕冷、坚韧生长的姿态。",
            "sourceTextSummary": "山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的...",
            "visualBrief": "山楂树、果实",
            "knowledgePoint": "北方耐寒环境",
            "storyBeat": null,
            "shotGoal": "用细节特写镜头把“北方耐寒环境”转成稳定、清楚的图生视频片段。",
            "reviewFocus": [
              "知识点是否准确：北方耐寒环境",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定"
            ],
            "visualAnchors": [
              "山楂树",
              "果实"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/hawthorn/science/image_2.jpg",
            "intent": "围绕“山楂树”准确表达本页知识点：山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的...",
            "motion": "围绕本页知识点做极轻微细节动态，保持结构准确。",
            "camera": "缓慢推近到细节，镜头稳定，不旋转。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "围绕“山楂树”准确表达本页知识点：山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的..."
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普细节特写，缓慢呈现局部结构。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "山楂树、果实"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "围绕本页知识点做极轻微细节动态，保持结构准确。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "缓慢推近到细节，镜头稳定，不旋转。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、果实\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_1a96fa67b23f",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_166243e25fd1",
            "sceneType": "细节特写",
            "sceneTypeId": "science_close_up",
            "sceneTypeLabel": "细节特写",
            "imageFile": "image_2.jpg",
            "audioFile": "audio_2.mp3"
          },
          {
            "id": "science_03",
            "sourceSceneId": "scene_a6c6e6f368b9",
            "number": "03",
            "title": "枝条小刺与叶片结构",
            "summary": "讲清枝条小刺与叶片结构，并保持本页植物科普信息准确。",
            "text": "如果你凑近观察山楂树的树枝，一定要小心哦！它的枝条上长着尖尖的小刺。这些刺就像它拿在手里的防身武器，可以保护自己不被调皮的大型动物啃咬。你再看看它的叶子，边缘是不是像被小剪刀剪出了一个个深深的口子？",
            "imagePrompt": "山楂树的树枝特写，Hawthorn branch，灰褐色的枝条上长着坚硬尖锐的小刺，旁边长着深绿色的叶子，叶子边缘有像被小剪刀剪出的深深裂口（羽状深裂）。娇小的红松鼠果果蹲在旁边的粗树枝上，脖子围着绿色小树叶，小心翼翼地探出头，好奇地盯着枝条上尖尖的小刺看，表情专注。",
            "sourceTextSummary": "如果你凑近观察山楂树的树枝，一定要小心哦！它的枝条上长着尖尖的小刺。这些刺就像它拿在手里的防身武器，可以...",
            "visualBrief": "山楂树、叶子、红松鼠果果",
            "knowledgePoint": "枝条小刺与叶片结构",
            "storyBeat": null,
            "shotGoal": "用细节特写镜头把“枝条小刺与叶片结构”转成稳定、清楚的图生视频片段。",
            "reviewFocus": [
              "知识点是否准确：枝条小刺与叶片结构",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "角色身份和表情是否没有漂移"
            ],
            "visualAnchors": [
              "山楂树",
              "叶子",
              "红松鼠果果"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色",
              "特写镜头需避免主体变形和边缘闪烁"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/hawthorn/science/image_3.jpg",
            "intent": "围绕“山楂树”准确表达本页知识点：如果你凑近观察山楂树的树枝，一定要小心哦！它的枝条上长着尖尖的小刺。这些刺就像它拿在手里的防身武器，可以...",
            "motion": "围绕本页知识点做极轻微细节动态，保持结构准确。",
            "camera": "缓慢推近到细节，镜头稳定，不旋转。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "围绕“山楂树”准确表达本页知识点：如果你凑近观察山楂树的树枝，一定要小心哦！它的枝条上长着尖尖的小刺。这些刺就像它拿在手里的防身武器，可以..."
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普细节特写，缓慢呈现局部结构。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "山楂树、叶子、红松鼠果果"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "围绕本页知识点做极轻微细节动态，保持结构准确。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "缓慢推近到细节，镜头稳定，不旋转。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：如果你凑近观察山楂树的树枝，一定要小心哦！它的枝条上长着尖尖的小刺。这些刺就像它拿在手里的防身武器，可以...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、叶子、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_deafba7eceec",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_166243e25fd1",
            "sceneType": "细节特写",
            "sceneTypeId": "science_close_up",
            "sceneTypeLabel": "细节特写",
            "imageFile": "image_3.jpg",
            "audioFile": "audio_3.mp3"
          },
          {
            "id": "science_04",
            "sourceSceneId": "scene_21117624df6a",
            "number": "04",
            "title": "春天开花与授粉",
            "summary": "讲清春天开花与授粉，并保持本页植物科普信息准确。",
            "text": "到了温暖的春天，山楂树会开出一簇簇雪白的小花。不过，如果你凑过去闻一闻，会发现它并没有浓郁的香气，反而有一股淡淡的特殊味道。这可是它专门用来吸引特定昆虫来帮它传授花粉的绝招呢。",
            "imagePrompt": "山楂树的花朵特写，Hawthorn flowers，一簇簇雪白色的五瓣小花紧凑地开在枝头，花蕊带有淡淡的黄色和红色，周围是嫩绿的新叶，几只小蜜蜂在花朵周围飞舞。娇小的红松鼠果果踮起脚尖，前爪搭在树枝上，闭着大大的眼睛，小鼻子凑近一朵白花轻轻嗅着，表情显得有些意外。",
            "sourceTextSummary": "到了温暖的春天，山楂树会开出一簇簇雪白的小花。不过，如果你凑过去闻一闻，会发现它并没有浓郁的香气，反而有...",
            "visualBrief": "山楂树、花朵、红松鼠果果",
            "knowledgePoint": "春天开花与授粉",
            "storyBeat": null,
            "shotGoal": "用细节特写镜头把“春天开花与授粉”转成稳定、清楚的图生视频片段。",
            "reviewFocus": [
              "知识点是否准确：春天开花与授粉",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "角色身份和表情是否没有漂移"
            ],
            "visualAnchors": [
              "山楂树",
              "花朵",
              "红松鼠果果"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色",
              "特写镜头需避免主体变形和边缘闪烁"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/hawthorn/science/image_4.jpg",
            "intent": "围绕“山楂树”准确表达本页知识点：到了温暖的春天，山楂树会开出一簇簇雪白的小花。不过，如果你凑过去闻一闻，会发现它并没有浓郁的香气，反而有...",
            "motion": "围绕本页知识点做极轻微细节动态，保持结构准确。",
            "camera": "缓慢推近到细节，镜头稳定，不旋转。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "围绕“山楂树”准确表达本页知识点：到了温暖的春天，山楂树会开出一簇簇雪白的小花。不过，如果你凑过去闻一闻，会发现它并没有浓郁的香气，反而有..."
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普细节特写，缓慢呈现局部结构。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "山楂树、花朵、红松鼠果果"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "围绕本页知识点做极轻微细节动态，保持结构准确。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "缓慢推近到细节，镜头稳定，不旋转。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：到了温暖的春天，山楂树会开出一簇簇雪白的小花。不过，如果你凑过去闻一闻，会发现它并没有浓郁的香气，反而有...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、花朵、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_f635fc64d25e",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_166243e25fd1",
            "sceneType": "细节特写",
            "sceneTypeId": "science_close_up",
            "sceneTypeLabel": "细节特写",
            "imageFile": "image_4.jpg",
            "audioFile": "audio_4.mp3"
          },
          {
            "id": "science_05",
            "sourceSceneId": "scene_8442e942d450",
            "number": "05",
            "title": "果实成熟变红",
            "summary": "讲清果实成熟变红，并保持本页植物科普信息准确。",
            "text": "秋天一到，神奇的魔法出现了。山楂树上的果子从绿色变成了鲜艳的深红色。为什么要变成这么显眼的红色呢？原来，这是它在向大自然发信号，告诉小鸟和小松鼠们，果子已经成熟，快来品尝吧。",
            "imagePrompt": "山楂树的秋季枝条，枝头挂着一串串从青绿色渐变成鲜艳深红色的圆润山楂果，果实饱满诱人，阳光透过秋天的树叶洒下温暖的金光。娇小的红松鼠果果坐在粗大的树枝上，大大的眼睛盯着眼前一颗红彤彤的山楂果，开心地咧嘴笑着，两只前爪正伸出去准备摘果子，旁边还有一只小蓝鸟飞来凑热闹。",
            "sourceTextSummary": "秋天一到，神奇的魔法出现了。山楂树上的果子从绿色变成了鲜艳的深红色。为什么要变成这么显眼的红色呢？原来，...",
            "visualBrief": "山楂树、山楂果、果实、红松鼠果果",
            "knowledgePoint": "果实成熟变红",
            "storyBeat": null,
            "shotGoal": "用细节特写镜头把“果实成熟变红”转成稳定、清楚的图生视频片段。",
            "reviewFocus": [
              "知识点是否准确：果实成熟变红",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "角色身份和表情是否没有漂移"
            ],
            "visualAnchors": [
              "山楂树",
              "山楂果",
              "果实",
              "红松鼠果果"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/hawthorn/science/image_5.jpg",
            "intent": "围绕“山楂树”准确表达本页知识点：秋天一到，神奇的魔法出现了。山楂树上的果子从绿色变成了鲜艳的深红色。为什么要变成这么显眼的红色呢？原来，...",
            "motion": "围绕本页知识点做极轻微细节动态，保持结构准确。",
            "camera": "缓慢推近到细节，镜头稳定，不旋转。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "围绕“山楂树”准确表达本页知识点：秋天一到，神奇的魔法出现了。山楂树上的果子从绿色变成了鲜艳的深红色。为什么要变成这么显眼的红色呢？原来，..."
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普细节特写，缓慢呈现局部结构。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "山楂树、山楂果、果实、红松鼠果果"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "围绕本页知识点做极轻微细节动态，保持结构准确。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "缓慢推近到细节，镜头稳定，不旋转。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：秋天一到，神奇的魔法出现了。山楂树上的果子从绿色变成了鲜艳的深红色。为什么要变成这么显眼的红色呢？原来，...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、山楂果、果实、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_a2b9e0401cd9",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_166243e25fd1",
            "sceneType": "细节特写",
            "sceneTypeId": "science_close_up",
            "sceneTypeLabel": "细节特写",
            "imageFile": "image_5.jpg",
            "audioFile": "audio_5.mp3"
          },
          {
            "id": "science_06",
            "sourceSceneId": "scene_a5b2dc3c83eb",
            "number": "06",
            "title": "山楂果皮孔",
            "summary": "讲清山楂果皮孔，并保持本页植物科普信息准确。",
            "text": "仔细观察一颗红红的山楂果，你能发现它表面散布着许多浅色的小斑点吗？千万别以为这是果子生病了，这其实是果皮上的皮孔。就像我们有鼻子一样，山楂果也是靠这些小点点来和外界交换气体的。",
            "imagePrompt": "单颗鲜红色山楂果的超大特写，Hawthorn fruit，表面光滑且散布着许多清晰可见的浅黄褐色小斑点（皮孔），果顶有凹陷。娇小的红松鼠果果两只前爪抱着一个圆圆的放大镜，透过放大镜认真地观察着果皮上的小斑点，大大的眼睛因为惊讶而睁得圆圆的。",
            "sourceTextSummary": "仔细观察一颗红红的山楂果，你能发现它表面散布着许多浅色的小斑点吗？千万别以为这是果子生病了，这其实是果皮...",
            "visualBrief": "山楂树、山楂果、红松鼠果果",
            "knowledgePoint": "山楂果皮孔",
            "storyBeat": null,
            "shotGoal": "用细节特写镜头把“山楂果皮孔”转成稳定、清楚的图生视频片段。",
            "reviewFocus": [
              "知识点是否准确：山楂果皮孔",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "角色身份和表情是否没有漂移"
            ],
            "visualAnchors": [
              "山楂树",
              "山楂果",
              "红松鼠果果"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色",
              "特写镜头需避免主体变形和边缘闪烁"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/hawthorn/science/image_6.jpg",
            "intent": "围绕“山楂树”准确表达本页知识点：仔细观察一颗红红的山楂果，你能发现它表面散布着许多浅色的小斑点吗？千万别以为这是果子生病了，这其实是果皮...",
            "motion": "围绕本页知识点做极轻微细节动态，保持结构准确。",
            "camera": "缓慢推近到细节，镜头稳定，不旋转。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "围绕“山楂树”准确表达本页知识点：仔细观察一颗红红的山楂果，你能发现它表面散布着许多浅色的小斑点吗？千万别以为这是果子生病了，这其实是果皮..."
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普细节特写，缓慢呈现局部结构。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "山楂树、山楂果、红松鼠果果"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "围绕本页知识点做极轻微细节动态，保持结构准确。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "缓慢推近到细节，镜头稳定，不旋转。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：仔细观察一颗红红的山楂果，你能发现它表面散布着许多浅色的小斑点吗？千万别以为这是果子生病了，这其实是果皮...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、山楂果、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_dbabc108a720",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_166243e25fd1",
            "sceneType": "细节特写",
            "sceneTypeId": "science_close_up",
            "sceneTypeLabel": "细节特写",
            "imageFile": "image_6.jpg",
            "audioFile": "audio_6.mp3"
          },
          {
            "id": "science_07",
            "sourceSceneId": "scene_155fb8fc34f9",
            "number": "07",
            "title": "冰糖葫芦从哪里来",
            "summary": "讲清冰糖葫芦从哪里来，并保持本页植物科普信息准确。",
            "text": "人们把这些红果子摘下来，串在竹签上，裹上一层熬好的糖浆，就变成了大家最爱吃的冰糖葫芦！山楂不仅吃起来酸甜可口，里面还含有特别的有机酸。当你吃得太饱肚皮圆滚滚的时候，吃几颗山楂还能帮你的肠胃快速消化食物。",
            "imagePrompt": "山楂果制成的冰糖葫芦特写，几串鲜红圆润的山楂果被串在细长的竹签上，每一颗果子表面都均匀地裹着一层晶莹剔透、金黄闪亮的糖浆，糖衣在阳光下折射出诱人的光泽。冰糖葫芦被放置在一个充满中国传统风情的木质餐盘中，旁边散落着几颗新鲜带叶子的山楂果，画面充满温暖的美食氛围。",
            "sourceTextSummary": "人们把这些红果子摘下来，串在竹签上，裹上一层熬好的糖浆，就变成了大家最爱吃的冰糖葫芦！山楂不仅吃起来酸甜...",
            "visualBrief": "山楂树、山楂果、叶子",
            "knowledgePoint": "冰糖葫芦从哪里来",
            "storyBeat": null,
            "shotGoal": "用细节特写镜头把“冰糖葫芦从哪里来”转成稳定、清楚的图生视频片段。",
            "reviewFocus": [
              "知识点是否准确：冰糖葫芦从哪里来",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "细节是否没有变形或闪烁"
            ],
            "visualAnchors": [
              "山楂树",
              "山楂果",
              "叶子"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色",
              "特写镜头需避免主体变形和边缘闪烁"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/hawthorn/science/image_7.jpg",
            "intent": "围绕“山楂树”准确表达本页知识点：人们把这些红果子摘下来，串在竹签上，裹上一层熬好的糖浆，就变成了大家最爱吃的冰糖葫芦！山楂不仅吃起来酸甜...",
            "motion": "围绕本页知识点做极轻微细节动态，保持结构准确。",
            "camera": "缓慢推近到细节，镜头稳定，不旋转。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "围绕“山楂树”准确表达本页知识点：人们把这些红果子摘下来，串在竹签上，裹上一层熬好的糖浆，就变成了大家最爱吃的冰糖葫芦！山楂不仅吃起来酸甜..."
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普细节特写，缓慢呈现局部结构。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "山楂树、山楂果、叶子"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "围绕本页知识点做极轻微细节动态，保持结构准确。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "缓慢推近到细节，镜头稳定，不旋转。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：人们把这些红果子摘下来，串在竹签上，裹上一层熬好的糖浆，就变成了大家最爱吃的冰糖葫芦！山楂不仅吃起来酸甜...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、山楂果、叶子\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_cf306d36f14b",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_166243e25fd1",
            "sceneType": "细节特写",
            "sceneTypeId": "science_close_up",
            "sceneTypeLabel": "细节特写",
            "imageFile": "image_7.jpg",
            "audioFile": "audio_7.mp3"
          },
          {
            "id": "science_08",
            "sourceSceneId": "scene_f952583c7aaa",
            "number": "08",
            "title": "冰糖葫芦从哪里来",
            "summary": "讲清冰糖葫芦从哪里来，并保持本页植物科普信息准确。",
            "text": "当小动物们吃掉大自然里的山楂后，果肉里那几颗坚硬的种子会随着它们的便便落在新的土地上。经过春雨的滋润，这些种子又会发芽，长成新的山楂树。下次吃冰糖葫芦吐出小籽的时候，你可以把它们埋在土里试试看哦。",
            "imagePrompt": "山楂树的新生命，Hawthorn seedling，温暖的春日泥土剖面里，几颗坚硬浅褐色的山楂种子静静躺在土中，其中一颗种子已经破壳发芽，长出了一棵娇嫩翠绿的山楂小树苗。娇小的红松鼠果果蹲在松软的泥土旁，两只前爪托着毛茸茸的下巴，满脸期待又温柔地看着这株刚刚破土而出的小树苗，背景是春雨过后湿润明亮的大自然环境。",
            "sourceTextSummary": "当小动物们吃掉大自然里的山楂后，果肉里那几颗坚硬的种子会随着它们的便便落在新的土地上。经过春雨的滋润，这...",
            "visualBrief": "山楂树、红松鼠果果",
            "knowledgePoint": "冰糖葫芦从哪里来",
            "storyBeat": null,
            "shotGoal": "用细节特写镜头把“冰糖葫芦从哪里来”转成稳定、清楚的图生视频片段。",
            "reviewFocus": [
              "知识点是否准确：冰糖葫芦从哪里来",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "角色身份和表情是否没有漂移"
            ],
            "visualAnchors": [
              "山楂树",
              "红松鼠果果"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/hawthorn/science/image_8.jpg",
            "intent": "围绕“山楂树”准确表达本页知识点：当小动物们吃掉大自然里的山楂后，果肉里那几颗坚硬的种子会随着它们的便便落在新的土地上。经过春雨的滋润，这...",
            "motion": "围绕本页知识点做极轻微细节动态，保持结构准确。",
            "camera": "缓慢推近到细节，镜头稳定，不旋转。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "围绕“山楂树”准确表达本页知识点：当小动物们吃掉大自然里的山楂后，果肉里那几颗坚硬的种子会随着它们的便便落在新的土地上。经过春雨的滋润，这..."
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普细节特写，缓慢呈现局部结构。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "山楂树、红松鼠果果"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "围绕本页知识点做极轻微细节动态，保持结构准确。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "缓慢推近到细节，镜头稳定，不旋转。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：当小动物们吃掉大自然里的山楂后，果肉里那几颗坚硬的种子会随着它们的便便落在新的土地上。经过春雨的滋润，这...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_5475a09666ef",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_166243e25fd1",
            "sceneType": "细节特写",
            "sceneTypeId": "science_close_up",
            "sceneTypeLabel": "细节特写",
            "imageFile": "image_8.jpg",
            "audioFile": "audio_8.mp3"
          }
        ]
      },
      "story": {
        "label": "故事视频",
        "summary": "故事视频已生成轨道理解计划：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...",
        "trackPromptPlan": {
          "id": "track_prompt_plan_5f98a7c00b04",
          "modelUsed": "mock-text-provider",
          "generatedBy": "mockTextProvider",
          "summary": "秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...",
          "arc": [
            "建立山楂树故事场景和角色关系",
            "推动发现、行动或情绪变化",
            "保持跨页角色和画风连续",
            "用柔和结尾完成故事收束"
          ],
          "warnings": [
            "MockTextProvider 仅用于 Harness/开发测试；正式 PromptDraft 必须由 TextModelProvider 生成。"
          ],
          "consistencyHints": [
            "山楂树",
            "保持全书儿童绘本插画风格",
            "跨页重复角色或地点需用户确认后再锁定"
          ]
        },
        "stats": [
          [
            "素材",
            "9/9"
          ],
          [
            "提示词",
            "9/9"
          ],
          [
            "片段",
            "9/9"
          ],
          [
            "通过",
            "0/9"
          ]
        ],
        "assetSummary": {
          "imageCount": 9,
          "audioCount": 9,
          "textCount": 9,
          "promptCount": 9,
          "consistencyRefs": 6
        },
        "consistencySummary": "山楂树 / Hawthorn / 山楂果 / 故事连续性",
        "locationSummary": "山楂树相关故事场景",
        "scenes": [
          {
            "id": "story_01",
            "sourceSceneId": "scene_fb666028ee25",
            "number": "01",
            "title": "发现红果",
            "summary": "表现发现红果，保持角色动作和情绪连续。",
            "text": "秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。",
            "imagePrompt": "小熊，胖乎乎有着圆滚滚大肚子和红色围巾，正张大嘴巴流着口水，仰起头；小狐狸，体态轻盈有着橙红色皮毛和极其蓬松的大尾巴，也仰着头，眼睛闪闪发亮地盯着上方。小熊和小狐狸站在秋天阳光明媚的绿色山坡草地上。画面中央是一棵高大的山楂树，深褐色带有粗糙裂纹的树干，细长的枝条上挂满了一簇簇带有细小斑点的亮红色圆果。全景，仰视角度，秋季明亮的阳光透过树叶洒下。全画幅，无边框，场景延伸到画面所有边缘。",
            "sourceTextSummary": "秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。",
            "visualBrief": "山楂树、全画幅、山坡、小狐狸、小熊",
            "knowledgePoint": null,
            "storyBeat": "发现红果",
            "shotGoal": "用开场建立镜头推进“发现红果”，动作温和且不改变原图关系。",
            "reviewFocus": [
              "剧情动作是否清楚：发现红果",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "角色身份和表情是否没有漂移"
            ],
            "visualAnchors": [
              "山楂树",
              "全画幅",
              "山坡",
              "小狐狸",
              "小熊"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/hawthorn/story/image_1.jpg",
            "intent": "延续“山楂树”故事线，表现本页剧情：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。",
            "motion": "保持绘本式轻微动态，镜头节奏舒缓。",
            "camera": "从原始构图轻微推进，保留完整场景关系。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "延续“山楂树”故事线，表现本页剧情：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。"
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事开场建立镜头，呈现地点、气氛和角色关系。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "山楂树、全画幅、山坡、小狐狸、小熊"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "保持绘本式轻微动态，镜头节奏舒缓。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "从原始构图轻微推进，保留完整场景关系。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。\n分镜类型：故事开场建立镜头，呈现地点、气氛和角色关系。\n视觉锚点：山楂树、全画幅、山坡、小狐狸、小熊\n主体和环境运动：保持绘本式轻微动态，镜头节奏舒缓。\n镜头运动：从原始构图轻微推进，保留完整场景关系。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_437da8486a0a",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_5f98a7c00b04",
            "sceneType": "开场建立",
            "sceneTypeId": "story_establishing",
            "sceneTypeLabel": "开场建立",
            "imageFile": "image_1.jpg",
            "audioFile": "audio_1.mp3"
          },
          {
            "id": "story_02",
            "sourceSceneId": "scene_5d74f06cd6a5",
            "number": "02",
            "title": "尝到酸果",
            "summary": "表现尝到酸果，保持角色动作和情绪连续。",
            "text": "小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。",
            "imagePrompt": "小狐狸，有着橙红色皮毛和黑色尖耳朵，此刻五官因为惊讶和极度的酸味而皱在一起，双眼紧闭，身后那条末端亮白色的大尾巴笔直地绷紧着，一只爪子还停留在嘴边。背景是山楂树深褐色的粗糙树干和几串亮红色圆果，红色的果实表面分布着细小斑点。近景，平视角度，温暖的秋日自然光。全画幅，无边框，场景延伸到画面所有边缘。",
            "sourceTextSummary": "小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。",
            "visualBrief": "山楂树、全画幅、自然光、果实、小狐狸",
            "knowledgePoint": null,
            "storyBeat": "尝到酸果",
            "shotGoal": "用情绪转折镜头推进“尝到酸果”，动作温和且不改变原图关系。",
            "reviewFocus": [
              "剧情动作是否清楚：尝到酸果",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "角色身份和表情是否没有漂移"
            ],
            "visualAnchors": [
              "山楂树",
              "全画幅",
              "自然光",
              "果实",
              "小狐狸"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/hawthorn/story/image_2.jpg",
            "intent": "延续“山楂树”故事线，表现本页剧情：小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。",
            "motion": "角色做小幅、清晰、温和的动作，服务当前剧情。",
            "camera": "固定或极轻微平移，保持原图构图稳定。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "延续“山楂树”故事线，表现本页剧情：小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。"
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事情绪镜头，突出角色表情和温柔节奏。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "山楂树、全画幅、自然光、果实、小狐狸"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "角色做小幅、清晰、温和的动作，服务当前剧情。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "固定或极轻微平移，保持原图构图稳定。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：山楂树、全画幅、自然光、果实、小狐狸\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_226b5e7d16e0",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_5f98a7c00b04",
            "sceneType": "情绪转折",
            "sceneTypeId": "story_emotion",
            "sceneTypeLabel": "情绪转折",
            "imageFile": "image_2.jpg",
            "audioFile": "audio_2.mp3"
          },
          {
            "id": "story_03",
            "sourceSceneId": "scene_f023636ab476",
            "number": "03",
            "title": "酸味反应",
            "summary": "表现酸味反应，保持角色动作和情绪连续。",
            "text": "小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊酸得舌头打结，捂着毛茸茸的脸颊在草地上直打滚。",
            "imagePrompt": "小熊，胖乎乎长着厚实棕色皮毛和红色围巾，正躺在绿色的草地上四脚朝天打滚，嘴巴大大张开，舌头夸张地歪向一边，两只厚实的熊掌紧紧捂着毛茸茸的脸颊，表情滑稽好笑。旁边草地上散落着几颗红色的果子，背景是山楂树垂下的细长枝条和一簇簇带有细小斑点的亮红色圆果。中景，俯视角度，秋季温暖明亮的光线。全画幅，无边框，场景延伸到画面所有边缘。",
            "sourceTextSummary": "小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊酸得舌头打结，捂着毛茸茸的脸颊在草地上直打滚。",
            "visualBrief": "山楂树、全画幅、小熊",
            "knowledgePoint": null,
            "storyBeat": "酸味反应",
            "shotGoal": "用情绪转折镜头推进“酸味反应”，动作温和且不改变原图关系。",
            "reviewFocus": [
              "剧情动作是否清楚：酸味反应",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "角色身份和表情是否没有漂移"
            ],
            "visualAnchors": [
              "山楂树",
              "全画幅",
              "小熊"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/hawthorn/story/image_3.jpg",
            "intent": "延续“山楂树”故事线，表现本页剧情：小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊酸得舌头打结，捂着毛茸茸的脸颊在草地上直打滚。",
            "motion": "通过轻微表情和姿态变化表现情绪。",
            "camera": "固定或极轻微平移，保持原图构图稳定。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "延续“山楂树”故事线，表现本页剧情：小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊酸得舌头打结，捂着毛茸茸的脸颊在草地上直打滚。"
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事情绪镜头，突出角色表情和温柔节奏。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "山楂树、全画幅、小熊"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "通过轻微表情和姿态变化表现情绪。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "固定或极轻微平移，保持原图构图稳定。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊酸得舌头打结，捂着毛茸茸的脸颊在草地上直打滚。\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：山楂树、全画幅、小熊\n主体和环境运动：通过轻微表情和姿态变化表现情绪。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_b869c85e2f0b",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_5f98a7c00b04",
            "sceneType": "情绪转折",
            "sceneTypeId": "story_emotion",
            "sceneTypeLabel": "情绪转折",
            "imageFile": "image_3.jpg",
            "audioFile": "audio_3.mp3"
          },
          {
            "id": "story_04",
            "sourceSceneId": "scene_91c1cb7fd162",
            "number": "04",
            "title": "小熊排除线索",
            "summary": "表现小熊排除线索，保持角色动作和情绪连续。",
            "text": "这红红的果子虽然好看，但实在太酸啦！小动物们只能望着满树的果实叹气，谁也不敢再去偷偷尝一口。",
            "imagePrompt": "小熊，带着红色围巾的胖乎乎棕熊，和小狐狸，有着蓬松大尾巴的橙红色赤狐，并排坐在山坡的草地上，小熊和小狐狸都用前爪托着下巴，垂头丧气，眼神无奈地望着上方。在小熊和小狐狸头顶是一棵高大的山楂树，深褐色的粗糙树干静静伫立，枝条上依然挂满一簇簇带有细小斑点的亮红色圆果。中远景，平视角度，夕阳柔和的暖色调光线。全画幅，无边框，场景延伸到画面所有边缘。",
            "sourceTextSummary": "这红红的果子虽然好看，但实在太酸啦！小动物们只能望着满树的果实叹气，谁也不敢再去偷偷尝一口。",
            "visualBrief": "山楂树、全画幅、山坡、小狐狸、小熊",
            "knowledgePoint": null,
            "storyBeat": "小熊排除线索",
            "shotGoal": "用过渡镜头镜头推进“小熊排除线索”，动作温和且不改变原图关系。",
            "reviewFocus": [
              "剧情动作是否清楚：小熊排除线索",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "角色身份和表情是否没有漂移"
            ],
            "visualAnchors": [
              "山楂树",
              "全画幅",
              "山坡",
              "小狐狸",
              "小熊"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/hawthorn/story/image_4.jpg",
            "intent": "延续“山楂树”故事线，表现本页剧情：这红红的果子虽然好看，但实在太酸啦！小动物们只能望着满树的果实叹气，谁也不敢再去偷偷尝一口。",
            "motion": "保持绘本式轻微动态，镜头节奏舒缓。",
            "camera": "固定或极轻微平移，保持原图构图稳定。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "延续“山楂树”故事线，表现本页剧情：这红红的果子虽然好看，但实在太酸啦！小动物们只能望着满树的果实叹气，谁也不敢再去偷偷尝一口。"
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事过渡镜头，平稳连接前后场景。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "山楂树、全画幅、山坡、小狐狸、小熊"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "保持绘本式轻微动态，镜头节奏舒缓。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "固定或极轻微平移，保持原图构图稳定。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：这红红的果子虽然好看，但实在太酸啦！小动物们只能望着满树的果实叹气，谁也不敢再去偷偷尝一口。\n分镜类型：故事过渡镜头，平稳连接前后场景。\n视觉锚点：山楂树、全画幅、山坡、小狐狸、小熊\n主体和环境运动：保持绘本式轻微动态，镜头节奏舒缓。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_4a60398b8954",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_5f98a7c00b04",
            "sceneType": "过渡镜头",
            "sceneTypeId": "story_transition",
            "sceneTypeLabel": "过渡镜头",
            "imageFile": "image_4.jpg",
            "audioFile": "audio_4.mp3"
          },
          {
            "id": "story_05",
            "sourceSceneId": "scene_0d4985598021",
            "number": "05",
            "title": "小熊排除线索",
            "summary": "表现小熊排除线索，保持角色动作和情绪连续。",
            "text": "冬天来了，大雪覆盖了森林。红红的山楂果顶着白白的厚雪，看起来诱人极了。小熊的肚子咕噜噜叫了起来。",
            "imagePrompt": "小熊，戴着红色围巾的胖乎乎棕熊，站在厚厚的白雪中，一只手摸着自己圆滚滚的大肚子，微微张开嘴巴，好奇地望着上方。画面主体是一棵高大的山楂树，深褐色的粗糙树干笔直挺立，枝条上挂满了带有细小斑点的亮红色圆果，红彤彤的果实顶部覆盖着厚厚的白雪。周围是冬季被大雪覆盖的白色森林。中远景，略带仰视的角度，冬季清冷的柔和光线，天空飘着雪花。全画幅，无边框，场景延伸到画面所有边缘。",
            "sourceTextSummary": "冬天来了，大雪覆盖了森林。红红的山楂果顶着白白的厚雪，看起来诱人极了。小熊的肚子咕噜噜叫了起来。",
            "visualBrief": "山楂树、全画幅、森林、果实、小熊",
            "knowledgePoint": null,
            "storyBeat": "小熊排除线索",
            "shotGoal": "用过渡镜头镜头推进“小熊排除线索”，动作温和且不改变原图关系。",
            "reviewFocus": [
              "剧情动作是否清楚：小熊排除线索",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "角色身份和表情是否没有漂移"
            ],
            "visualAnchors": [
              "山楂树",
              "全画幅",
              "森林",
              "果实",
              "小熊"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/hawthorn/story/image_5.jpg",
            "intent": "延续“山楂树”故事线，表现本页剧情：冬天来了，大雪覆盖了森林。红红的山楂果顶着白白的厚雪，看起来诱人极了。小熊的肚子咕噜噜叫了起来。",
            "motion": "保持绘本式轻微动态，镜头节奏舒缓。",
            "camera": "固定或极轻微平移，保持原图构图稳定。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "延续“山楂树”故事线，表现本页剧情：冬天来了，大雪覆盖了森林。红红的山楂果顶着白白的厚雪，看起来诱人极了。小熊的肚子咕噜噜叫了起来。"
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事过渡镜头，平稳连接前后场景。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "山楂树、全画幅、森林、果实、小熊"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "保持绘本式轻微动态，镜头节奏舒缓。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "固定或极轻微平移，保持原图构图稳定。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：冬天来了，大雪覆盖了森林。红红的山楂果顶着白白的厚雪，看起来诱人极了。小熊的肚子咕噜噜叫了起来。\n分镜类型：故事过渡镜头，平稳连接前后场景。\n视觉锚点：山楂树、全画幅、森林、果实、小熊\n主体和环境运动：保持绘本式轻微动态，镜头节奏舒缓。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_893fdf3e5257",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_5f98a7c00b04",
            "sceneType": "过渡镜头",
            "sceneTypeId": "story_transition",
            "sceneTypeLabel": "过渡镜头",
            "imageFile": "image_5.jpg",
            "audioFile": "audio_5.mp3"
          },
          {
            "id": "story_06",
            "sourceSceneId": "scene_910b4f64388e",
            "number": "06",
            "title": "寻找甜味办法",
            "summary": "表现寻找甜味办法，保持角色动作和情绪连续。",
            "text": "小熊灵机一动，跑回家抱来了一大罐金黄色的蜂蜜！他兴奋地招呼小狐狸：“我有一个绝妙的好主意！”",
            "imagePrompt": "小熊，戴着红色围巾的厚实棕熊，双臂紧紧抱着一个矮胖的蜂蜜罐，脸上洋溢着极其兴奋的笑容，正迈着大步在雪地里跑动。蜂蜜罐表面粗糙呈黄褐色，罐口边缘溢出了几滴金黄色的半透明粘稠液体。前方是小狐狸，体态轻盈有着橙红色皮毛和黑色尖耳朵，正转过身子，蓬松的大尾巴在身后扬起，满眼期待地看着小熊。背景是白雪覆盖的冬季森林。中景，平视角度，冬季明亮的雪地反光。全画幅，无边框，场景延伸到画面所有边缘。",
            "sourceTextSummary": "小熊灵机一动，跑回家抱来了一大罐金黄色的蜂蜜！他兴奋地招呼小狐狸：“我有一个绝妙的好主意！”",
            "visualBrief": "山楂树、全画幅、森林、雪地、小狐狸、小熊",
            "knowledgePoint": null,
            "storyBeat": "寻找甜味办法",
            "shotGoal": "用情绪转折镜头推进“寻找甜味办法”，动作温和且不改变原图关系。",
            "reviewFocus": [
              "剧情动作是否清楚：寻找甜味办法",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "角色身份和表情是否没有漂移"
            ],
            "visualAnchors": [
              "山楂树",
              "全画幅",
              "森林",
              "雪地",
              "小狐狸",
              "小熊"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/hawthorn/story/image_6.jpg",
            "intent": "延续“山楂树”故事线，表现本页剧情：小熊灵机一动，跑回家抱来了一大罐金黄色的蜂蜜！他兴奋地招呼小狐狸：“我有一个绝妙的好主意！”",
            "motion": "角色做小幅、清晰、温和的动作，服务当前剧情。",
            "camera": "固定或极轻微平移，保持原图构图稳定。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "延续“山楂树”故事线，表现本页剧情：小熊灵机一动，跑回家抱来了一大罐金黄色的蜂蜜！他兴奋地招呼小狐狸：“我有一个绝妙的好主意！”"
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事情绪镜头，突出角色表情和温柔节奏。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "山楂树、全画幅、森林、雪地、小狐狸、小熊"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "角色做小幅、清晰、温和的动作，服务当前剧情。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "固定或极轻微平移，保持原图构图稳定。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：小熊灵机一动，跑回家抱来了一大罐金黄色的蜂蜜！他兴奋地招呼小狐狸：“我有一个绝妙的好主意！”\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：山楂树、全画幅、森林、雪地、小狐狸、小熊\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_906564fd71cd",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_5f98a7c00b04",
            "sceneType": "情绪转折",
            "sceneTypeId": "story_emotion",
            "sceneTypeLabel": "情绪转折",
            "imageFile": "image_6.jpg",
            "audioFile": "audio_6.mp3"
          },
          {
            "id": "story_07",
            "sourceSceneId": "scene_a910ff7462d1",
            "number": "07",
            "title": "寻找甜味办法",
            "summary": "表现寻找甜味办法，保持角色动作和情绪连续。",
            "text": "他们找来细树枝，把山楂串起来，厚厚地裹上一层甜甜的蜂蜜，然后整整齐齐地插在雪地里，让寒风吹拂。",
            "imagePrompt": "小熊，脖子上围着红色围巾的胖乎乎棕熊，正低着头专注地用一根细树枝将红色的果实串起来。旁边的小狐狸，有着黑色鼻头和橙红色皮毛，正小心翼翼地拿着一串果子伸进矮胖黄褐色的蜂蜜罐里，蜂蜜罐表面是粗糙的黄褐色，罐口有金黄色粘稠液体溢出。雪地里已经整整齐齐地插着几串裹着金黄色蜂蜜的红色果子串。背景是一棵粗壮的山楂树，露出深褐色的带有粗糙裂纹的树干。近景，略带俯视的角度，展现制作过程的专注细节。全画幅，无边框，场景延伸到画面所有边缘。",
            "sourceTextSummary": "他们找来细树枝，把山楂串起来，厚厚地裹上一层甜甜的蜂蜜，然后整整齐齐地插在雪地里，让寒风吹拂。",
            "visualBrief": "山楂树、全画幅、雪地、果实、小狐狸、小熊",
            "knowledgePoint": null,
            "storyBeat": "寻找甜味办法",
            "shotGoal": "用角色行动镜头推进“寻找甜味办法”，动作温和且不改变原图关系。",
            "reviewFocus": [
              "剧情动作是否清楚：寻找甜味办法",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "角色身份和表情是否没有漂移"
            ],
            "visualAnchors": [
              "山楂树",
              "全画幅",
              "雪地",
              "果实",
              "小狐狸",
              "小熊"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色",
              "特写镜头需避免主体变形和边缘闪烁"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/hawthorn/story/image_7.jpg",
            "intent": "延续“山楂树”故事线，表现本页剧情：他们找来细树枝，把山楂串起来，厚厚地裹上一层甜甜的蜂蜜，然后整整齐齐地插在雪地里，让寒风吹拂。",
            "motion": "角色做小幅、清晰、温和的动作，服务当前剧情。",
            "camera": "固定或极轻微平移，保持原图构图稳定。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "延续“山楂树”故事线，表现本页剧情：他们找来细树枝，把山楂串起来，厚厚地裹上一层甜甜的蜂蜜，然后整整齐齐地插在雪地里，让寒风吹拂。"
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事角色行动镜头，用小幅动作表达剧情。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "山楂树、全画幅、雪地、果实、小狐狸、小熊"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "角色做小幅、清晰、温和的动作，服务当前剧情。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "固定或极轻微平移，保持原图构图稳定。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：他们找来细树枝，把山楂串起来，厚厚地裹上一层甜甜的蜂蜜，然后整整齐齐地插在雪地里，让寒风吹拂。\n分镜类型：故事角色行动镜头，用小幅动作表达剧情。\n视觉锚点：山楂树、全画幅、雪地、果实、小狐狸、小熊\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_be87700f300f",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_5f98a7c00b04",
            "sceneType": "角色行动",
            "sceneTypeId": "story_character_action",
            "sceneTypeLabel": "角色行动",
            "imageFile": "image_7.jpg",
            "audioFile": "audio_7.mp3"
          },
          {
            "id": "story_08",
            "sourceSceneId": "scene_5edf47404267",
            "number": "08",
            "title": "寻找甜味办法",
            "summary": "表现寻找甜味办法，保持角色动作和情绪连续。",
            "text": "等蜂蜜冻成了脆硬的糖壳，小狐狸咬了一口。“咔嚓！”脆甜的糖衣配上酸软的果肉，味道简直太棒啦！",
            "imagePrompt": "小狐狸，有着极其蓬松带有亮白色尖端的大尾巴和橙红色皮毛，正开心地闭着眼睛，两只前爪捧着一串裹着透明冰硬蜂蜜糖壳的红果子，嘴巴刚刚咬下一口。旁边的小熊，戴着红色围巾的胖乎乎棕熊，站在一旁咧开嘴开心地笑，手里也举着一串蜂蜜红果。背景是山楂树深褐色的粗糙树干和挂着积雪的带有细小斑点的亮红色圆果。特写，平视角度，晶莹剔透的糖壳在冬季阳光下闪烁着蜂蜜金色的微光。全画幅，无边框，场景延伸到画面所有边缘。",
            "sourceTextSummary": "等蜂蜜冻成了脆硬的糖壳，小狐狸咬了一口。“咔嚓！”脆甜的糖衣配上酸软的果肉，味道简直太棒啦！",
            "visualBrief": "山楂树、全画幅、小狐狸、小熊",
            "knowledgePoint": null,
            "storyBeat": "寻找甜味办法",
            "shotGoal": "用情绪转折镜头推进“寻找甜味办法”，动作温和且不改变原图关系。",
            "reviewFocus": [
              "剧情动作是否清楚：寻找甜味办法",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "角色身份和表情是否没有漂移"
            ],
            "visualAnchors": [
              "山楂树",
              "全画幅",
              "小狐狸",
              "小熊"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色",
              "特写镜头需避免主体变形和边缘闪烁"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/hawthorn/story/image_8.jpg",
            "intent": "延续“山楂树”故事线，表现本页剧情：等蜂蜜冻成了脆硬的糖壳，小狐狸咬了一口。“咔嚓！”脆甜的糖衣配上酸软的果肉，味道简直太棒啦！",
            "motion": "通过轻微表情和姿态变化表现情绪。",
            "camera": "固定或极轻微平移，保持原图构图稳定。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "延续“山楂树”故事线，表现本页剧情：等蜂蜜冻成了脆硬的糖壳，小狐狸咬了一口。“咔嚓！”脆甜的糖衣配上酸软的果肉，味道简直太棒啦！"
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事情绪镜头，突出角色表情和温柔节奏。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "山楂树、全画幅、小狐狸、小熊"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "通过轻微表情和姿态变化表现情绪。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "固定或极轻微平移，保持原图构图稳定。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：等蜂蜜冻成了脆硬的糖壳，小狐狸咬了一口。“咔嚓！”脆甜的糖衣配上酸软的果肉，味道简直太棒啦！\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：山楂树、全画幅、小狐狸、小熊\n主体和环境运动：通过轻微表情和姿态变化表现情绪。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_3c6440857e1f",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_5f98a7c00b04",
            "sceneType": "情绪转折",
            "sceneTypeId": "story_emotion",
            "sceneTypeLabel": "情绪转折",
            "imageFile": "image_8.jpg",
            "audioFile": "audio_8.mp3"
          },
          {
            "id": "story_09",
            "sourceSceneId": "scene_553cc044b031",
            "number": "09",
            "title": "寻找甜味办法",
            "summary": "表现寻找甜味办法，保持角色动作和情绪连续。",
            "text": "从那以后，森林里多了一个新传统。每到大雪纷飞的冬天，大家都会聚在山楂树下，一起分享美味的蜂蜜红果串！",
            "imagePrompt": "小熊，系着红色围巾的圆滚滚棕熊，和小狐狸，有着明亮橙红色皮毛的赤狐，愉快地并肩坐在雪地里，各自手里拿着一串裹着晶莹糖壳的蜂蜜红果串，脸上洋溢着温馨满足的微笑。小熊和小狐狸身后是一棵巨大的山楂树，深褐色粗糙的树干如巨大的保护伞般展开，细长的枝条上落满了洁白的积雪和一簇簇带有细小斑点的亮红色圆果。全景，平视角度，大雪纷飞的冬季傍晚，周围弥漫着柔和温暖的光晕。全画幅，无边框，场景延伸到画面所有边缘。",
            "sourceTextSummary": "从那以后，森林里多了一个新传统。每到大雪纷飞的冬天，大家都会聚在山楂树下，一起分享美味的蜂蜜红果串！",
            "visualBrief": "山楂树、全画幅、雪地、小狐狸、小熊",
            "knowledgePoint": null,
            "storyBeat": "寻找甜味办法",
            "shotGoal": "用结尾收束镜头推进“寻找甜味办法”，动作温和且不改变原图关系。",
            "reviewFocus": [
              "剧情动作是否清楚：寻找甜味办法",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "角色身份和表情是否没有漂移"
            ],
            "visualAnchors": [
              "山楂树",
              "全画幅",
              "雪地",
              "小狐狸",
              "小熊"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/hawthorn/story/image_9.jpg",
            "intent": "延续“山楂树”故事线，表现本页剧情：从那以后，森林里多了一个新传统。每到大雪纷飞的冬天，大家都会聚在山楂树下，一起分享美味的蜂蜜红果串！",
            "motion": "角色做小幅、清晰、温和的动作，服务当前剧情。",
            "camera": "固定或极轻微平移，保持原图构图稳定。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "延续“山楂树”故事线，表现本页剧情：从那以后，森林里多了一个新传统。每到大雪纷飞的冬天，大家都会聚在山楂树下，一起分享美味的蜂蜜红果串！"
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事结尾收束镜头，保持柔和稳定。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "山楂树、全画幅、雪地、小狐狸、小熊"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "角色做小幅、清晰、温和的动作，服务当前剧情。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "固定或极轻微平移，保持原图构图稳定。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：从那以后，森林里多了一个新传统。每到大雪纷飞的冬天，大家都会聚在山楂树下，一起分享美味的蜂蜜红果串！\n分镜类型：故事结尾收束镜头，保持柔和稳定。\n视觉锚点：山楂树、全画幅、雪地、小狐狸、小熊\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_b0f9726b31c6",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_5f98a7c00b04",
            "sceneType": "结尾收束",
            "sceneTypeId": "story_ending",
            "sceneTypeLabel": "结尾收束",
            "imageFile": "image_9.jpg",
            "audioFile": "audio_9.mp3"
          }
        ]
      }
    },
    "sceneTypeById": {
      "science_01": "主体介绍",
      "science_02": "细节特写",
      "science_03": "细节特写",
      "science_04": "细节特写",
      "science_05": "细节特写",
      "science_06": "细节特写",
      "science_07": "细节特写",
      "science_08": "细节特写",
      "story_01": "开场建立",
      "story_02": "情绪转折",
      "story_03": "情绪转折",
      "story_04": "过渡镜头",
      "story_05": "过渡镜头",
      "story_06": "情绪转折",
      "story_07": "角色行动",
      "story_08": "情绪转折",
      "story_09": "结尾收束"
    },
    "versions": [
      {
        "id": "v1",
        "label": "V1",
        "status": "待审看",
        "image": "/assets/harness/hawthorn/science/image_1.jpg"
      },
      {
        "id": "v2",
        "label": "V2",
        "status": "待审看",
        "image": "/assets/harness/hawthorn/science/image_2.jpg"
      },
      {
        "id": "v3",
        "label": "V3",
        "status": "待审看",
        "image": "/assets/harness/hawthorn/science/image_3.jpg"
      }
    ],
    "generationJobs": [
      {
        "id": "generation_job_c23fce93fed1",
        "sceneId": "science_01",
        "trackId": "science",
        "scene": "场景 01 · 冰糖葫芦从哪里来",
        "track": "科普视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:42",
        "eta": "已完成",
        "image": "/assets/harness/hawthorn/science/image_1.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物...\n分镜类型：科普开场建立镜头，清楚介绍主体和环境。\n视觉锚点：山楂树、树下、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：从原始构图轻微推进，保留完整场景关系。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_1.jpg",
          "audio_1.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_cbcd4b136f44",
        "sceneId": "science_02",
        "trackId": "science",
        "scene": "场景 02 · 北方耐寒环境",
        "track": "科普视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:42",
        "eta": "已完成",
        "image": "/assets/harness/hawthorn/science/image_2.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、果实\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_2.jpg",
          "audio_2.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_e182d4dea979",
        "sceneId": "science_03",
        "trackId": "science",
        "scene": "场景 03 · 枝条小刺与叶片结构",
        "track": "科普视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:42",
        "eta": "已完成",
        "image": "/assets/harness/hawthorn/science/image_3.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：如果你凑近观察山楂树的树枝，一定要小心哦！它的枝条上长着尖尖的小刺。这些刺就像它拿在手里的防身武器，可以...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、叶子、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_3.jpg",
          "audio_3.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_96e3cf08e6f5",
        "sceneId": "science_04",
        "trackId": "science",
        "scene": "场景 04 · 春天开花与授粉",
        "track": "科普视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:42",
        "eta": "已完成",
        "image": "/assets/harness/hawthorn/science/image_4.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：到了温暖的春天，山楂树会开出一簇簇雪白的小花。不过，如果你凑过去闻一闻，会发现它并没有浓郁的香气，反而有...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、花朵、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_4.jpg",
          "audio_4.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_d9dc7a33d9a1",
        "sceneId": "science_05",
        "trackId": "science",
        "scene": "场景 05 · 果实成熟变红",
        "track": "科普视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:42",
        "eta": "已完成",
        "image": "/assets/harness/hawthorn/science/image_5.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：秋天一到，神奇的魔法出现了。山楂树上的果子从绿色变成了鲜艳的深红色。为什么要变成这么显眼的红色呢？原来，...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、山楂果、果实、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_5.jpg",
          "audio_5.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_76bc76f5bd15",
        "sceneId": "science_06",
        "trackId": "science",
        "scene": "场景 06 · 山楂果皮孔",
        "track": "科普视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:42",
        "eta": "已完成",
        "image": "/assets/harness/hawthorn/science/image_6.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：仔细观察一颗红红的山楂果，你能发现它表面散布着许多浅色的小斑点吗？千万别以为这是果子生病了，这其实是果皮...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、山楂果、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_6.jpg",
          "audio_6.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_4b6c019177aa",
        "sceneId": "science_07",
        "trackId": "science",
        "scene": "场景 07 · 冰糖葫芦从哪里来",
        "track": "科普视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:42",
        "eta": "已完成",
        "image": "/assets/harness/hawthorn/science/image_7.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：人们把这些红果子摘下来，串在竹签上，裹上一层熬好的糖浆，就变成了大家最爱吃的冰糖葫芦！山楂不仅吃起来酸甜...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、山楂果、叶子\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_7.jpg",
          "audio_7.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_a4cc9106c857",
        "sceneId": "science_08",
        "trackId": "science",
        "scene": "场景 08 · 冰糖葫芦从哪里来",
        "track": "科普视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:42",
        "eta": "已完成",
        "image": "/assets/harness/hawthorn/science/image_8.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：当小动物们吃掉大自然里的山楂后，果肉里那几颗坚硬的种子会随着它们的便便落在新的土地上。经过春雨的滋润，这...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_8.jpg",
          "audio_8.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_569442447d01",
        "sceneId": "story_01",
        "trackId": "story",
        "scene": "场景 01 · 发现红果",
        "track": "故事视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:36",
        "eta": "已完成",
        "image": "/assets/harness/hawthorn/story/image_1.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。\n分镜类型：故事开场建立镜头，呈现地点、气氛和角色关系。\n视觉锚点：山楂树、全画幅、山坡、小狐狸、小熊\n主体和环境运动：保持绘本式轻微动态，镜头节奏舒缓。\n镜头运动：从原始构图轻微推进，保留完整场景关系。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_1.jpg",
          "audio_1.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_c134f5a21499",
        "sceneId": "story_02",
        "trackId": "story",
        "scene": "场景 02 · 尝到酸果",
        "track": "故事视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:36",
        "eta": "已完成",
        "image": "/assets/harness/hawthorn/story/image_2.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：山楂树、全画幅、自然光、果实、小狐狸\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_2.jpg",
          "audio_2.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_160f35c5a070",
        "sceneId": "story_03",
        "trackId": "story",
        "scene": "场景 03 · 酸味反应",
        "track": "故事视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:36",
        "eta": "已完成",
        "image": "/assets/harness/hawthorn/story/image_3.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊酸得舌头打结，捂着毛茸茸的脸颊在草地上直打滚。\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：山楂树、全画幅、小熊\n主体和环境运动：通过轻微表情和姿态变化表现情绪。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_3.jpg",
          "audio_3.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_3a8f74189849",
        "sceneId": "story_04",
        "trackId": "story",
        "scene": "场景 04 · 小熊排除线索",
        "track": "故事视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:36",
        "eta": "已完成",
        "image": "/assets/harness/hawthorn/story/image_4.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：这红红的果子虽然好看，但实在太酸啦！小动物们只能望着满树的果实叹气，谁也不敢再去偷偷尝一口。\n分镜类型：故事过渡镜头，平稳连接前后场景。\n视觉锚点：山楂树、全画幅、山坡、小狐狸、小熊\n主体和环境运动：保持绘本式轻微动态，镜头节奏舒缓。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_4.jpg",
          "audio_4.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_5186601363a8",
        "sceneId": "story_05",
        "trackId": "story",
        "scene": "场景 05 · 小熊排除线索",
        "track": "故事视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:36",
        "eta": "已完成",
        "image": "/assets/harness/hawthorn/story/image_5.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：冬天来了，大雪覆盖了森林。红红的山楂果顶着白白的厚雪，看起来诱人极了。小熊的肚子咕噜噜叫了起来。\n分镜类型：故事过渡镜头，平稳连接前后场景。\n视觉锚点：山楂树、全画幅、森林、果实、小熊\n主体和环境运动：保持绘本式轻微动态，镜头节奏舒缓。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_5.jpg",
          "audio_5.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_a2cae83be7aa",
        "sceneId": "story_06",
        "trackId": "story",
        "scene": "场景 06 · 寻找甜味办法",
        "track": "故事视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:36",
        "eta": "已完成",
        "image": "/assets/harness/hawthorn/story/image_6.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：小熊灵机一动，跑回家抱来了一大罐金黄色的蜂蜜！他兴奋地招呼小狐狸：“我有一个绝妙的好主意！”\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：山楂树、全画幅、森林、雪地、小狐狸、小熊\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_6.jpg",
          "audio_6.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_9173048fe17a",
        "sceneId": "story_07",
        "trackId": "story",
        "scene": "场景 07 · 寻找甜味办法",
        "track": "故事视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:36",
        "eta": "已完成",
        "image": "/assets/harness/hawthorn/story/image_7.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：他们找来细树枝，把山楂串起来，厚厚地裹上一层甜甜的蜂蜜，然后整整齐齐地插在雪地里，让寒风吹拂。\n分镜类型：故事角色行动镜头，用小幅动作表达剧情。\n视觉锚点：山楂树、全画幅、雪地、果实、小狐狸、小熊\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_7.jpg",
          "audio_7.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_fd61992bd8d1",
        "sceneId": "story_08",
        "trackId": "story",
        "scene": "场景 08 · 寻找甜味办法",
        "track": "故事视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:36",
        "eta": "已完成",
        "image": "/assets/harness/hawthorn/story/image_8.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：等蜂蜜冻成了脆硬的糖壳，小狐狸咬了一口。“咔嚓！”脆甜的糖衣配上酸软的果肉，味道简直太棒啦！\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：山楂树、全画幅、小狐狸、小熊\n主体和环境运动：通过轻微表情和姿态变化表现情绪。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_8.jpg",
          "audio_8.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_f125906a04b7",
        "sceneId": "story_09",
        "trackId": "story",
        "scene": "场景 09 · 寻找甜味办法",
        "track": "故事视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:36",
        "eta": "已完成",
        "image": "/assets/harness/hawthorn/story/image_9.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：从那以后，森林里多了一个新传统。每到大雪纷飞的冬天，大家都会聚在山楂树下，一起分享美味的蜂蜜红果串！\n分镜类型：故事结尾收束镜头，保持柔和稳定。\n视觉锚点：山楂树、全画幅、雪地、小狐狸、小熊\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_9.jpg",
          "audio_9.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      }
    ],
    "reviewClips": [
      {
        "id": "clip_3cf50cf810cc",
        "sceneId": "science_01",
        "trackId": "science",
        "scene": "场景 01 · 冰糖葫芦从哪里来",
        "track": "科普视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/hawthorn/science/image_1.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物...\n分镜类型：科普开场建立镜头，清楚介绍主体和环境。\n视觉锚点：山楂树、树下、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：从原始构图轻微推进，保留完整场景关系。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_1.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "知识点是否准确：冰糖葫芦从哪里来",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/hawthorn/science/image_1.jpg"
          }
        ]
      },
      {
        "id": "clip_a70359575c95",
        "sceneId": "science_02",
        "trackId": "science",
        "scene": "场景 02 · 北方耐寒环境",
        "track": "科普视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/hawthorn/science/image_2.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、果实\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_2.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "知识点是否准确：北方耐寒环境",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/hawthorn/science/image_2.jpg"
          }
        ]
      },
      {
        "id": "clip_8cc2f2ade31f",
        "sceneId": "science_03",
        "trackId": "science",
        "scene": "场景 03 · 枝条小刺与叶片结构",
        "track": "科普视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/hawthorn/science/image_3.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：如果你凑近观察山楂树的树枝，一定要小心哦！它的枝条上长着尖尖的小刺。这些刺就像它拿在手里的防身武器，可以...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、叶子、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_3.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "知识点是否准确：枝条小刺与叶片结构",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/hawthorn/science/image_3.jpg"
          }
        ]
      },
      {
        "id": "clip_8a34f06c2e19",
        "sceneId": "science_04",
        "trackId": "science",
        "scene": "场景 04 · 春天开花与授粉",
        "track": "科普视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/hawthorn/science/image_4.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：到了温暖的春天，山楂树会开出一簇簇雪白的小花。不过，如果你凑过去闻一闻，会发现它并没有浓郁的香气，反而有...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、花朵、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_4.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "知识点是否准确：春天开花与授粉",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/hawthorn/science/image_4.jpg"
          }
        ]
      },
      {
        "id": "clip_5f8aeb0aefb9",
        "sceneId": "science_05",
        "trackId": "science",
        "scene": "场景 05 · 果实成熟变红",
        "track": "科普视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/hawthorn/science/image_5.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：秋天一到，神奇的魔法出现了。山楂树上的果子从绿色变成了鲜艳的深红色。为什么要变成这么显眼的红色呢？原来，...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、山楂果、果实、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_5.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "知识点是否准确：果实成熟变红",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/hawthorn/science/image_5.jpg"
          }
        ]
      },
      {
        "id": "clip_1ebea6f8b5a2",
        "sceneId": "science_06",
        "trackId": "science",
        "scene": "场景 06 · 山楂果皮孔",
        "track": "科普视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/hawthorn/science/image_6.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：仔细观察一颗红红的山楂果，你能发现它表面散布着许多浅色的小斑点吗？千万别以为这是果子生病了，这其实是果皮...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、山楂果、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_6.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "知识点是否准确：山楂果皮孔",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/hawthorn/science/image_6.jpg"
          }
        ]
      },
      {
        "id": "clip_a63cf8020c2f",
        "sceneId": "science_07",
        "trackId": "science",
        "scene": "场景 07 · 冰糖葫芦从哪里来",
        "track": "科普视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/hawthorn/science/image_7.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：人们把这些红果子摘下来，串在竹签上，裹上一层熬好的糖浆，就变成了大家最爱吃的冰糖葫芦！山楂不仅吃起来酸甜...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、山楂果、叶子\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_7.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "知识点是否准确：冰糖葫芦从哪里来",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "细节是否没有变形或闪烁"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/hawthorn/science/image_7.jpg"
          }
        ]
      },
      {
        "id": "clip_3fb0974a4cc5",
        "sceneId": "science_08",
        "trackId": "science",
        "scene": "场景 08 · 冰糖葫芦从哪里来",
        "track": "科普视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/hawthorn/science/image_8.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：当小动物们吃掉大自然里的山楂后，果肉里那几颗坚硬的种子会随着它们的便便落在新的土地上。经过春雨的滋润，这...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_8.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "知识点是否准确：冰糖葫芦从哪里来",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/hawthorn/science/image_8.jpg"
          }
        ]
      },
      {
        "id": "clip_5f792eea3caf",
        "sceneId": "story_01",
        "trackId": "story",
        "scene": "场景 01 · 发现红果",
        "track": "故事视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/hawthorn/story/image_1.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。\n分镜类型：故事开场建立镜头，呈现地点、气氛和角色关系。\n视觉锚点：山楂树、全画幅、山坡、小狐狸、小熊\n主体和环境运动：保持绘本式轻微动态，镜头节奏舒缓。\n镜头运动：从原始构图轻微推进，保留完整场景关系。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_1.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "剧情动作是否清楚：发现红果",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/hawthorn/story/image_1.jpg"
          }
        ]
      },
      {
        "id": "clip_9e9098b87879",
        "sceneId": "story_02",
        "trackId": "story",
        "scene": "场景 02 · 尝到酸果",
        "track": "故事视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/hawthorn/story/image_2.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：山楂树、全画幅、自然光、果实、小狐狸\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_2.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "剧情动作是否清楚：尝到酸果",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/hawthorn/story/image_2.jpg"
          }
        ]
      },
      {
        "id": "clip_3a863ff7778d",
        "sceneId": "story_03",
        "trackId": "story",
        "scene": "场景 03 · 酸味反应",
        "track": "故事视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/hawthorn/story/image_3.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊酸得舌头打结，捂着毛茸茸的脸颊在草地上直打滚。\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：山楂树、全画幅、小熊\n主体和环境运动：通过轻微表情和姿态变化表现情绪。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_3.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "剧情动作是否清楚：酸味反应",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/hawthorn/story/image_3.jpg"
          }
        ]
      },
      {
        "id": "clip_8bec1359a385",
        "sceneId": "story_04",
        "trackId": "story",
        "scene": "场景 04 · 小熊排除线索",
        "track": "故事视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/hawthorn/story/image_4.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：这红红的果子虽然好看，但实在太酸啦！小动物们只能望着满树的果实叹气，谁也不敢再去偷偷尝一口。\n分镜类型：故事过渡镜头，平稳连接前后场景。\n视觉锚点：山楂树、全画幅、山坡、小狐狸、小熊\n主体和环境运动：保持绘本式轻微动态，镜头节奏舒缓。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_4.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "剧情动作是否清楚：小熊排除线索",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/hawthorn/story/image_4.jpg"
          }
        ]
      },
      {
        "id": "clip_b5aac1d0db87",
        "sceneId": "story_05",
        "trackId": "story",
        "scene": "场景 05 · 小熊排除线索",
        "track": "故事视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/hawthorn/story/image_5.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：冬天来了，大雪覆盖了森林。红红的山楂果顶着白白的厚雪，看起来诱人极了。小熊的肚子咕噜噜叫了起来。\n分镜类型：故事过渡镜头，平稳连接前后场景。\n视觉锚点：山楂树、全画幅、森林、果实、小熊\n主体和环境运动：保持绘本式轻微动态，镜头节奏舒缓。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_5.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "剧情动作是否清楚：小熊排除线索",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/hawthorn/story/image_5.jpg"
          }
        ]
      },
      {
        "id": "clip_9be8126bc92b",
        "sceneId": "story_06",
        "trackId": "story",
        "scene": "场景 06 · 寻找甜味办法",
        "track": "故事视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/hawthorn/story/image_6.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：小熊灵机一动，跑回家抱来了一大罐金黄色的蜂蜜！他兴奋地招呼小狐狸：“我有一个绝妙的好主意！”\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：山楂树、全画幅、森林、雪地、小狐狸、小熊\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_6.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "剧情动作是否清楚：寻找甜味办法",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/hawthorn/story/image_6.jpg"
          }
        ]
      },
      {
        "id": "clip_a34c7f213de0",
        "sceneId": "story_07",
        "trackId": "story",
        "scene": "场景 07 · 寻找甜味办法",
        "track": "故事视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/hawthorn/story/image_7.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：他们找来细树枝，把山楂串起来，厚厚地裹上一层甜甜的蜂蜜，然后整整齐齐地插在雪地里，让寒风吹拂。\n分镜类型：故事角色行动镜头，用小幅动作表达剧情。\n视觉锚点：山楂树、全画幅、雪地、果实、小狐狸、小熊\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_7.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "剧情动作是否清楚：寻找甜味办法",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/hawthorn/story/image_7.jpg"
          }
        ]
      },
      {
        "id": "clip_caea8b98970a",
        "sceneId": "story_08",
        "trackId": "story",
        "scene": "场景 08 · 寻找甜味办法",
        "track": "故事视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/hawthorn/story/image_8.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：等蜂蜜冻成了脆硬的糖壳，小狐狸咬了一口。“咔嚓！”脆甜的糖衣配上酸软的果肉，味道简直太棒啦！\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：山楂树、全画幅、小狐狸、小熊\n主体和环境运动：通过轻微表情和姿态变化表现情绪。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_8.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "剧情动作是否清楚：寻找甜味办法",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/hawthorn/story/image_8.jpg"
          }
        ]
      },
      {
        "id": "clip_130022a3faa9",
        "sceneId": "story_09",
        "trackId": "story",
        "scene": "场景 09 · 寻找甜味办法",
        "track": "故事视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/hawthorn/story/image_9.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：从那以后，森林里多了一个新传统。每到大雪纷飞的冬天，大家都会聚在山楂树下，一起分享美味的蜂蜜红果串！\n分镜类型：故事结尾收束镜头，保持柔和稳定。\n视觉锚点：山楂树、全画幅、雪地、小狐狸、小熊\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_9.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "剧情动作是否清楚：寻找甜味办法",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/hawthorn/story/image_9.jpg"
          }
        ]
      }
    ],
    "consistencyAssets": {
      "project": [
        {
          "id": "consistency_candidate_0d931dd1f8f4",
          "type": "characters",
          "typeLabel": "角色 / 主体",
          "name": "山楂树",
          "summary": "9 个场景中出现，等待用户确认是否作为一致性资产。",
          "status": "候选",
          "tone": "yellow",
          "usage": "9 个场景",
          "source": "Harness 候选",
          "strength": "强约束候选",
          "image": "/assets/harness/hawthorn/science/image_1.jpg",
          "fixed": [
            "主体身份",
            "主要外观",
            "儿童绘本风格"
          ],
          "variable": [
            "轻微表情",
            "姿态小幅变化",
            "环境光线"
          ],
          "forbidden": [
            "不要改变身份",
            "不要新增主要角色",
            "不要写实化"
          ],
          "references": [
            "场景 01 · 冰糖葫芦从哪里来",
            "场景 02 · 北方耐寒环境",
            "场景 03 · 枝条小刺与叶片结构",
            "场景 04 · 春天开花与授粉",
            "场景 05 · 果实成熟变红",
            "场景 06 · 山楂果皮孔",
            "场景 07 · 冰糖葫芦从哪里来",
            "场景 08 · 冰糖葫芦从哪里来",
            "场景 01 · 发现红果",
            "场景 02 · 尝到酸果",
            "场景 03 · 酸味反应",
            "场景 04 · 小熊排除线索",
            "场景 05 · 小熊排除线索",
            "场景 06 · 寻找甜味办法",
            "场景 07 · 寻找甜味办法",
            "场景 08 · 寻找甜味办法",
            "场景 09 · 寻找甜味办法"
          ],
          "promptPreview": "保持山楂树在相关场景中的身份、外观和风格连续，遵循本页输入图，不要擅自新增或改写主体。",
          "refs": [
            [
              "主参考",
              "/assets/harness/hawthorn/science/image_1.jpg"
            ],
            [
              "来源页",
              "/assets/harness/hawthorn/science/image_1.jpg"
            ],
            [
              "同风格",
              "/assets/harness/hawthorn/story/image_1.jpg"
            ]
          ]
        },
        {
          "id": "consistency_candidate_c0ea25a6515e",
          "type": "characters",
          "typeLabel": "角色 / 主体",
          "name": "Hawthorn",
          "summary": "9 个场景中出现，等待用户确认是否作为一致性资产。",
          "status": "候选",
          "tone": "yellow",
          "usage": "9 个场景",
          "source": "Harness 候选",
          "strength": "普通候选",
          "image": "/assets/harness/hawthorn/science/image_1.jpg",
          "fixed": [
            "主体身份",
            "主要外观",
            "儿童绘本风格"
          ],
          "variable": [
            "轻微表情",
            "姿态小幅变化",
            "环境光线"
          ],
          "forbidden": [
            "不要改变身份",
            "不要新增主要角色",
            "不要写实化"
          ],
          "references": [
            "场景 01 · 冰糖葫芦从哪里来",
            "场景 02 · 北方耐寒环境",
            "场景 03 · 枝条小刺与叶片结构",
            "场景 04 · 春天开花与授粉",
            "场景 05 · 果实成熟变红",
            "场景 06 · 山楂果皮孔",
            "场景 07 · 冰糖葫芦从哪里来",
            "场景 08 · 冰糖葫芦从哪里来",
            "场景 01 · 发现红果",
            "场景 02 · 尝到酸果",
            "场景 03 · 酸味反应",
            "场景 04 · 小熊排除线索",
            "场景 05 · 小熊排除线索",
            "场景 06 · 寻找甜味办法",
            "场景 07 · 寻找甜味办法",
            "场景 08 · 寻找甜味办法",
            "场景 09 · 寻找甜味办法"
          ],
          "promptPreview": "保持Hawthorn在相关场景中的身份、外观和风格连续，遵循本页输入图，不要擅自新增或改写主体。",
          "refs": [
            [
              "主参考",
              "/assets/harness/hawthorn/science/image_1.jpg"
            ],
            [
              "来源页",
              "/assets/harness/hawthorn/science/image_1.jpg"
            ],
            [
              "同风格",
              "/assets/harness/hawthorn/story/image_1.jpg"
            ]
          ]
        },
        {
          "id": "consistency_candidate_1c5ac2a35b74",
          "type": "characters",
          "typeLabel": "角色 / 主体",
          "name": "山楂果",
          "summary": "9 个场景中出现，等待用户确认是否作为一致性资产。",
          "status": "候选",
          "tone": "yellow",
          "usage": "9 个场景",
          "source": "Harness 候选",
          "strength": "普通候选",
          "image": "/assets/harness/hawthorn/science/image_1.jpg",
          "fixed": [
            "主体身份",
            "主要外观",
            "儿童绘本风格"
          ],
          "variable": [
            "轻微表情",
            "姿态小幅变化",
            "环境光线"
          ],
          "forbidden": [
            "不要改变身份",
            "不要新增主要角色",
            "不要写实化"
          ],
          "references": [
            "场景 01 · 冰糖葫芦从哪里来",
            "场景 02 · 北方耐寒环境",
            "场景 03 · 枝条小刺与叶片结构",
            "场景 04 · 春天开花与授粉",
            "场景 05 · 果实成熟变红",
            "场景 06 · 山楂果皮孔",
            "场景 07 · 冰糖葫芦从哪里来",
            "场景 08 · 冰糖葫芦从哪里来",
            "场景 01 · 发现红果",
            "场景 02 · 尝到酸果",
            "场景 03 · 酸味反应",
            "场景 04 · 小熊排除线索",
            "场景 05 · 小熊排除线索",
            "场景 07 · 寻找甜味办法",
            "场景 08 · 寻找甜味办法",
            "场景 09 · 寻找甜味办法"
          ],
          "promptPreview": "保持山楂果在相关场景中的身份、外观和风格连续，遵循本页输入图，不要擅自新增或改写主体。",
          "refs": [
            [
              "主参考",
              "/assets/harness/hawthorn/science/image_1.jpg"
            ],
            [
              "来源页",
              "/assets/harness/hawthorn/science/image_1.jpg"
            ],
            [
              "同风格",
              "/assets/harness/hawthorn/story/image_1.jpg"
            ]
          ]
        },
        {
          "id": "consistency_candidate_725dfdd89fc5",
          "type": "characters",
          "typeLabel": "角色 / 主体",
          "name": "红松鼠果果",
          "summary": "6 个场景中出现，等待用户确认是否作为一致性资产。",
          "status": "候选",
          "tone": "yellow",
          "usage": "6 个场景",
          "source": "Harness 候选",
          "strength": "普通候选",
          "image": "/assets/harness/hawthorn/science/image_1.jpg",
          "fixed": [
            "主体身份",
            "主要外观",
            "儿童绘本风格"
          ],
          "variable": [
            "轻微表情",
            "姿态小幅变化",
            "环境光线"
          ],
          "forbidden": [
            "不要改变身份",
            "不要新增主要角色",
            "不要写实化"
          ],
          "references": [
            "场景 01 · 冰糖葫芦从哪里来",
            "场景 03 · 枝条小刺与叶片结构",
            "场景 04 · 春天开花与授粉",
            "场景 05 · 果实成熟变红",
            "场景 06 · 山楂果皮孔",
            "场景 08 · 冰糖葫芦从哪里来"
          ],
          "promptPreview": "保持红松鼠果果在相关场景中的身份、外观和风格连续，遵循本页输入图，不要擅自新增或改写主体。",
          "refs": [
            [
              "主参考",
              "/assets/harness/hawthorn/science/image_1.jpg"
            ],
            [
              "来源页",
              "/assets/harness/hawthorn/science/image_1.jpg"
            ],
            [
              "同风格",
              "/assets/harness/hawthorn/story/image_1.jpg"
            ]
          ]
        },
        {
          "id": "consistency_candidate_d932eb7063aa",
          "type": "characters",
          "typeLabel": "角色 / 主体",
          "name": "小狐狸",
          "summary": "7 个场景中出现，等待用户确认是否作为一致性资产。",
          "status": "候选",
          "tone": "yellow",
          "usage": "7 个场景",
          "source": "Harness 候选",
          "strength": "普通候选",
          "image": "/assets/harness/hawthorn/story/image_1.jpg",
          "fixed": [
            "主体身份",
            "主要外观",
            "儿童绘本风格"
          ],
          "variable": [
            "轻微表情",
            "姿态小幅变化",
            "环境光线"
          ],
          "forbidden": [
            "不要改变身份",
            "不要新增主要角色",
            "不要写实化"
          ],
          "references": [
            "场景 01 · 发现红果",
            "场景 02 · 尝到酸果",
            "场景 04 · 小熊排除线索",
            "场景 06 · 寻找甜味办法",
            "场景 07 · 寻找甜味办法",
            "场景 08 · 寻找甜味办法",
            "场景 09 · 寻找甜味办法"
          ],
          "promptPreview": "保持小狐狸在相关场景中的身份、外观和风格连续，遵循本页输入图，不要擅自新增或改写主体。",
          "refs": [
            [
              "主参考",
              "/assets/harness/hawthorn/story/image_1.jpg"
            ],
            [
              "来源页",
              "/assets/harness/hawthorn/story/image_1.jpg"
            ],
            [
              "同风格",
              "/assets/harness/hawthorn/story/image_1.jpg"
            ]
          ]
        },
        {
          "id": "consistency_candidate_c91a27740c78",
          "type": "characters",
          "typeLabel": "角色 / 主体",
          "name": "小熊",
          "summary": "8 个场景中出现，等待用户确认是否作为一致性资产。",
          "status": "候选",
          "tone": "yellow",
          "usage": "8 个场景",
          "source": "Harness 候选",
          "strength": "普通候选",
          "image": "/assets/harness/hawthorn/story/image_1.jpg",
          "fixed": [
            "主体身份",
            "主要外观",
            "儿童绘本风格"
          ],
          "variable": [
            "轻微表情",
            "姿态小幅变化",
            "环境光线"
          ],
          "forbidden": [
            "不要改变身份",
            "不要新增主要角色",
            "不要写实化"
          ],
          "references": [
            "场景 01 · 发现红果",
            "场景 03 · 酸味反应",
            "场景 04 · 小熊排除线索",
            "场景 05 · 小熊排除线索",
            "场景 06 · 寻找甜味办法",
            "场景 07 · 寻找甜味办法",
            "场景 08 · 寻找甜味办法",
            "场景 09 · 寻找甜味办法"
          ],
          "promptPreview": "保持小熊在相关场景中的身份、外观和风格连续，遵循本页输入图，不要擅自新增或改写主体。",
          "refs": [
            [
              "主参考",
              "/assets/harness/hawthorn/story/image_1.jpg"
            ],
            [
              "来源页",
              "/assets/harness/hawthorn/story/image_1.jpg"
            ],
            [
              "同风格",
              "/assets/harness/hawthorn/story/image_1.jpg"
            ]
          ]
        },
        {
          "id": "hawthorn_style_asset",
          "type": "styles",
          "typeLabel": "风格",
          "name": "山楂树儿童绘本风格",
          "summary": "由全项目图片和 imagePrompt 归纳，保持全书统一风格。",
          "status": "候选",
          "tone": "yellow",
          "usage": "17 个场景",
          "source": "ProjectStyleProfile",
          "strength": "项目级候选",
          "image": "/assets/harness/hawthorn/science/image_1.jpg",
          "fixed": [
            "儿童绘本插画",
            "自然光",
            "柔和但清晰的色彩"
          ],
          "variable": [
            "局部季节",
            "镜头距离",
            "轻微环境动态"
          ],
          "forbidden": [
            "不要写实摄影",
            "不要暗黑恐怖",
            "不要风格突变"
          ],
          "references": [
            "全项目"
          ],
          "promptPreview": "保持全书儿童绘本插画风格、自然光和柔和色彩，不要切换到写实摄影。",
          "refs": [
            [
              "科普风格",
              "/assets/harness/hawthorn/science/image_1.jpg"
            ],
            [
              "故事风格",
              "/assets/harness/hawthorn/story/image_1.jpg"
            ],
            [
              "细节页",
              "/assets/harness/hawthorn/science/image_4.jpg"
            ]
          ]
        },
        {
          "id": "hawthorn_rule_asset",
          "type": "rules",
          "typeLabel": "约束规则",
          "name": "图生视频来源保真",
          "summary": "每页完整绘本图是主视觉事实源，禁止重绘成新画面。",
          "status": "已确认",
          "tone": "green",
          "usage": "17 个场景",
          "source": "PromptPolicy",
          "strength": "强约束",
          "image": "/assets/harness/hawthorn/science/image_1.jpg",
          "fixed": [
            "保持构图",
            "保持主体外观",
            "保持场景结构"
          ],
          "variable": [
            "轻微镜头推进",
            "树叶光线微动",
            "角色小幅动作"
          ],
          "forbidden": [
            "新增主角",
            "改变场景",
            "生成文字水印"
          ],
          "references": [
            "全部 PromptDraft"
          ],
          "promptPreview": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。",
          "refs": [
            [
              "主参考",
              "/assets/harness/hawthorn/science/image_1.jpg"
            ],
            [
              "故事页",
              "/assets/harness/hawthorn/story/image_1.jpg"
            ],
            [
              "细节页",
              "/assets/harness/hawthorn/science/image_6.jpg"
            ]
          ]
        }
      ],
      "global": [
        {
          "id": "global_picturebook_style",
          "type": "styles",
          "typeLabel": "风格",
          "name": "全局儿童绘本风格母版",
          "summary": "由全项目图片和 imagePrompt 归纳，保持全书统一风格。",
          "status": "全局母版",
          "tone": "blue",
          "usage": "可复用",
          "source": "全局资产库",
          "strength": "项目级候选",
          "image": "/assets/harness/hawthorn/science/image_1.jpg",
          "fixed": [
            "儿童绘本插画",
            "自然光",
            "柔和但清晰的色彩"
          ],
          "variable": [
            "局部季节",
            "镜头距离",
            "轻微环境动态"
          ],
          "forbidden": [
            "不要写实摄影",
            "不要暗黑恐怖",
            "不要风格突变"
          ],
          "references": [
            "全项目"
          ],
          "promptPreview": "保持全书儿童绘本插画风格、自然光和柔和色彩，不要切换到写实摄影。",
          "refs": [
            [
              "科普风格",
              "/assets/harness/hawthorn/science/image_1.jpg"
            ],
            [
              "故事风格",
              "/assets/harness/hawthorn/story/image_1.jpg"
            ],
            [
              "细节页",
              "/assets/harness/hawthorn/science/image_4.jpg"
            ]
          ]
        }
      ]
    },
    "consistencyAssetTypes": [
      {
        "id": "characters",
        "icon": "attribution",
        "label": "角色 / 主体",
        "projectCount": 6,
        "globalCount": 0
      },
      {
        "id": "locations",
        "icon": "landscape",
        "label": "场景 / 地点",
        "projectCount": 0,
        "globalCount": 0
      },
      {
        "id": "styles",
        "icon": "palette",
        "label": "风格",
        "projectCount": 1,
        "globalCount": 1
      },
      {
        "id": "props",
        "icon": "category",
        "label": "道具",
        "projectCount": 0,
        "globalCount": 0
      },
      {
        "id": "rules",
        "icon": "rule",
        "label": "约束规则",
        "projectCount": 1,
        "globalCount": 0
      }
    ],
    "defaultConsistencyAssetId": "consistency_candidate_0d931dd1f8f4",
    "overviewData": {
      "title": "山楂树绘本视频",
      "type": "绘本视频化",
      "ratio": "9:16",
      "sceneCount": 17,
      "summaryTiles": [
        {
          "label": "项目阶段",
          "value": "片段审看",
          "note": "17 个 Mock 片段等待确认"
        },
        {
          "label": "素材完整度",
          "value": "100%",
          "note": "17 图 + 17 音频已绑定"
        },
        {
          "label": "Prompt 确认",
          "value": "17/17",
          "note": "由 Harness 生成并模拟确认"
        },
        {
          "label": "导出状态",
          "value": "未就绪",
          "note": "等待审看通过后导出"
        }
      ],
      "workflowSteps": [
        {
          "icon": "drive_folder_upload",
          "label": "导入分析",
          "state": "已完成",
          "tone": "green"
        },
        {
          "icon": "perm_media",
          "label": "素材核验",
          "state": "已完成",
          "tone": "green"
        },
        {
          "icon": "hub",
          "label": "一致性确认",
          "state": "需确认",
          "tone": "yellow"
        },
        {
          "icon": "view_timeline",
          "label": "分镜 Prompt",
          "state": "17/17",
          "tone": "green"
        },
        {
          "icon": "auto_awesome_motion",
          "label": "生成队列",
          "state": "Mock 完成",
          "tone": "green"
        },
        {
          "icon": "rate_review",
          "label": "片段审看",
          "state": "当前阶段",
          "tone": "yellow"
        },
        {
          "icon": "download",
          "label": "成片导出",
          "state": "未就绪",
          "tone": "gray"
        }
      ],
      "overviewTracks": [
        {
          "id": "science",
          "label": "科普视频",
          "status": "待审看",
          "tone": "yellow",
          "image": "/assets/harness/hawthorn/science/image_1.jpg",
          "note": "8 个科普片段已由 Mock Provider 生成，等待审看采用。",
          "action": "去审看",
          "handlerKey": "review",
          "metrics": [
            [
              "场景",
              "8"
            ],
            [
              "素材",
              "8/8"
            ],
            [
              "音频",
              "8/8"
            ],
            [
              "Prompt",
              "8/8"
            ],
            [
              "片段",
              "8/8"
            ],
            [
              "通过",
              "0/8"
            ]
          ]
        },
        {
          "id": "story",
          "label": "故事视频",
          "status": "待审看",
          "tone": "yellow",
          "image": "/assets/harness/hawthorn/story/image_1.jpg",
          "note": "9 个故事片段已由 Mock Provider 生成，等待审看采用。",
          "action": "去审看",
          "handlerKey": "review",
          "metrics": [
            [
              "场景",
              "9"
            ],
            [
              "素材",
              "9/9"
            ],
            [
              "音频",
              "9/9"
            ],
            [
              "Prompt",
              "9/9"
            ],
            [
              "片段",
              "9/9"
            ],
            [
              "通过",
              "0/9"
            ]
          ]
        }
      ],
      "blockers": [
        {
          "icon": "rate_review",
          "title": "审看 17 个片段",
          "detail": "Mock 生成已完成，需要选择可采用版本。",
          "target": "片段审看",
          "tone": "blue",
          "handlerKey": "review"
        },
        {
          "icon": "hub",
          "title": "确认 8 个一致性候选",
          "detail": "跨页主体和风格候选需要用户确认后再进入真实生成。",
          "target": "一致性资产",
          "tone": "yellow",
          "handlerKey": "consistency"
        },
        {
          "icon": "download",
          "title": "导出前通过片段",
          "detail": "Track 导出只读取审看通过的 Clip。",
          "target": "成片导出",
          "tone": "gray",
          "handlerKey": "export"
        }
      ],
      "activities": [
        [
          "drive_folder_upload",
          "样例包导入",
          "今天 10:42",
          "山楂树 manifest/content 已解析为 17 个 Scene。"
        ],
        [
          "account_tree",
          "TrackPromptPlan 生成",
          "今天 10:42",
          "科普和故事轨道已分别生成轨道理解计划。"
        ],
        [
          "article",
          "PromptDraft 生成",
          "今天 10:42",
          "17 个 SceneContext 已编译为 PromptDraft。"
        ],
        [
          "movie",
          "Mock ClipCandidate",
          "今天 10:42",
          "17 个 Mock 视频任务已创建并进入待审看。"
        ]
      ]
    }
  },
  "white-champaca": {
    "id": "white-champaca",
    "subjectName": "白兰树",
    "project": {
      "id": "white-champaca",
      "title": "白兰树绘本视频",
      "type": "绘本视频化",
      "ratio": "9:16",
      "status": "待审看",
      "statusTone": "yellow",
      "tracks": 2,
      "scenes": 17,
      "clips": "17/17",
      "updated": "今天 10:36",
      "cover": "/assets/harness/white-champaca/story/image_1.jpg",
      "progressLabel": "17/17 Mock 片段",
      "nextAction": "审看白兰树样例的 Mock 片段，并确认分镜理解是否准确。",
      "nextTarget": "review",
      "blockers": 7,
      "trackProgress": [
        [
          "科普",
          "8/8"
        ],
        [
          "故事",
          "9/9"
        ]
      ]
    },
    "tracks": {
      "science": {
        "label": "科普视频",
        "summary": "科普视频已生成轨道理解计划：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...",
        "trackPromptPlan": {
          "id": "track_prompt_plan_fc914dfb2456",
          "modelUsed": "mock-text-provider",
          "generatedBy": "mockTextProvider",
          "summary": "你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...",
          "arc": [
            "建立白兰树的整体认识",
            "按页观察外形、结构、环境或变化",
            "用稳定镜头突出知识点",
            "收束为清晰、可信的科普表达"
          ],
          "warnings": [
            "MockTextProvider 仅用于 Harness/开发测试；正式 PromptDraft 必须由 TextModelProvider 生成。"
          ],
          "consistencyHints": [
            "白兰树",
            "白兰树主体连续",
            "保持全书儿童绘本插画风格",
            "跨页重复角色或地点需用户确认后再锁定"
          ]
        },
        "stats": [
          [
            "素材",
            "8/8"
          ],
          [
            "提示词",
            "8/8"
          ],
          [
            "片段",
            "8/8"
          ],
          [
            "通过",
            "0/8"
          ]
        ],
        "assetSummary": {
          "imageCount": 8,
          "audioCount": 8,
          "textCount": 8,
          "promptCount": 8,
          "consistencyRefs": 5
        },
        "consistencySummary": "白兰树 / White Champaca / 白兰花",
        "locationSummary": "自然环境 / 局部细节",
        "scenes": [
          {
            "id": "science_01",
            "sourceSceneId": "scene_42fd20dba557",
            "number": "01",
            "title": "叶片结构",
            "summary": "讲清叶片结构，并保持本页植物科普信息准确。",
            "text": "你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。",
            "imagePrompt": "白兰树（Michelia alba），高大的常绿大乔木，树冠茂密，长着翠绿色的大叶子，枝头点缀着细长的白色花朵。场景是南方温暖阳光明媚的街道边。5岁男孩小博（短发，戴黄色探险帽，穿浅绿背带裤和白T恤，背棕挎包）站在街道边，闭着眼睛，鼻子微微上扬做深呼吸状，脸上露出陶醉开心的笑容，手里拿着一本小笔记本。阳光穿透树叶洒下温暖的光影，氛围明快。",
            "sourceTextSummary": "你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白...",
            "visualBrief": "白兰树、叶子、花朵",
            "knowledgePoint": "叶片结构",
            "storyBeat": null,
            "shotGoal": "用主体介绍镜头把“叶片结构”转成稳定、清楚的图生视频片段。",
            "reviewFocus": [
              "知识点是否准确：叶片结构",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "细节是否没有变形或闪烁"
            ],
            "visualAnchors": [
              "白兰树",
              "叶子",
              "花朵"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/white-champaca/science/image_1.jpg",
            "intent": "围绕“白兰树”准确表达本页知识点：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白...",
            "motion": "围绕本页知识点做极轻微细节动态，保持结构准确。",
            "camera": "从原始构图轻微推进，保留完整场景关系。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "围绕“白兰树”准确表达本页知识点：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白..."
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普开场建立镜头，清楚介绍主体和环境。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "白兰树、叶子、花朵"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "围绕本页知识点做极轻微细节动态，保持结构准确。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "从原始构图轻微推进，保留完整场景关系。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“白兰树”准确表达本页知识点：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白...\n分镜类型：科普开场建立镜头，清楚介绍主体和环境。\n视觉锚点：白兰树、叶子、花朵\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：从原始构图轻微推进，保留完整场景关系。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_2e0ecb9e7524",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_fc914dfb2456",
            "sceneType": "主体介绍",
            "sceneTypeId": "science_establishing",
            "sceneTypeLabel": "主体介绍",
            "imageFile": "image_1.jpg",
            "audioFile": "audio_1.mp3"
          },
          {
            "id": "science_02",
            "sourceSceneId": "scene_7154b8d1ab9f",
            "number": "02",
            "title": "常绿大乔木特征",
            "summary": "讲清常绿大乔木特征，并保持本页植物科普信息准确。",
            "text": "哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色的树叶衣裳。你觉得这么高的树，它的花朵会藏在哪里呢？",
            "imagePrompt": "白兰树（Michelia alba），高大挺拔的常绿大乔木，粗壮的棕褐色树干，树冠直插云霄，枝叶繁茂翠绿。场景是蓝天白云下，白兰树旁边有一栋四五层楼高的卡通风格彩色小楼，白兰树的树顶超过了楼顶，形成巨大的大小对比。男孩小博（戴黄色探险帽，穿浅绿背带裤，背棕挎包）站在树底，双手搭在额头上遮挡阳光，头部高高仰起，睁大圆圆的眼睛惊讶地仰望这棵巨大的树木。",
            "sourceTextSummary": "哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色的树叶...",
            "visualBrief": "白兰树",
            "knowledgePoint": "常绿大乔木特征",
            "storyBeat": null,
            "shotGoal": "用细节特写镜头把“常绿大乔木特征”转成稳定、清楚的图生视频片段。",
            "reviewFocus": [
              "知识点是否准确：常绿大乔木特征",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定"
            ],
            "visualAnchors": [
              "白兰树"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/white-champaca/science/image_2.jpg",
            "intent": "围绕“白兰树”准确表达本页知识点：哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色的树叶...",
            "motion": "围绕本页知识点做极轻微细节动态，保持结构准确。",
            "camera": "缓慢推近到细节，镜头稳定，不旋转。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "围绕“白兰树”准确表达本页知识点：哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色的树叶..."
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普细节特写，缓慢呈现局部结构。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "白兰树"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "围绕本页知识点做极轻微细节动态，保持结构准确。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "缓慢推近到细节，镜头稳定，不旋转。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“白兰树”准确表达本页知识点：哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色的树叶...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：白兰树\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_c1795dd8dab3",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_fc914dfb2456",
            "sceneType": "细节特写",
            "sceneTypeId": "science_close_up",
            "sceneTypeLabel": "细节特写",
            "imageFile": "image_2.jpg",
            "audioFile": "audio_2.mp3"
          },
          {
            "id": "science_03",
            "sourceSceneId": "scene_d817e5f5384c",
            "number": "03",
            "title": "叶片结构",
            "summary": "讲清叶片结构，并保持本页植物科普信息准确。",
            "text": "走近抬头看，它的叶子又大又长，就像一把把翠绿色的芭蕉扇。夏天的时候，这些大叶子密密麻麻地挤在一起，为我们撑开了一把巨大的绿色遮阳伞。",
            "imagePrompt": "白兰树（Michelia alba）的枝叶特写，叶片又大又长，呈翠绿色的椭圆披针形，像芭蕉扇一样，表面光滑，叶脉清晰可见，茂密的叶子层层叠叠宛如一把巨大的绿色遮阳伞。阳光透过密集的叶片缝隙洒下星星点点的光斑。男孩小博（戴黄色探险帽，穿浅绿背带裤）站在巨大的树荫下，单手举着放大镜对准一片垂下来的巨大叶片，好奇地仔细观察，微笑着看向叶片的纹理。",
            "sourceTextSummary": "走近抬头看，它的叶子又大又长，就像一把把翠绿色的芭蕉扇。夏天的时候，这些大叶子密密麻麻地挤在一起，为我们...",
            "visualBrief": "白兰树、叶子",
            "knowledgePoint": "叶片结构",
            "storyBeat": null,
            "shotGoal": "用细节特写镜头把“叶片结构”转成稳定、清楚的图生视频片段。",
            "reviewFocus": [
              "知识点是否准确：叶片结构",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "细节是否没有变形或闪烁"
            ],
            "visualAnchors": [
              "白兰树",
              "叶子"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色",
              "特写镜头需避免主体变形和边缘闪烁"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/white-champaca/science/image_3.jpg",
            "intent": "围绕“白兰树”准确表达本页知识点：走近抬头看，它的叶子又大又长，就像一把把翠绿色的芭蕉扇。夏天的时候，这些大叶子密密麻麻地挤在一起，为我们...",
            "motion": "围绕本页知识点做极轻微细节动态，保持结构准确。",
            "camera": "缓慢推近到细节，镜头稳定，不旋转。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "围绕“白兰树”准确表达本页知识点：走近抬头看，它的叶子又大又长，就像一把把翠绿色的芭蕉扇。夏天的时候，这些大叶子密密麻麻地挤在一起，为我们..."
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普细节特写，缓慢呈现局部结构。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "白兰树、叶子"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "围绕本页知识点做极轻微细节动态，保持结构准确。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "缓慢推近到细节，镜头稳定，不旋转。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“白兰树”准确表达本页知识点：走近抬头看，它的叶子又大又长，就像一把把翠绿色的芭蕉扇。夏天的时候，这些大叶子密密麻麻地挤在一起，为我们...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：白兰树、叶子\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_204671f1e65c",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_fc914dfb2456",
            "sceneType": "细节特写",
            "sceneTypeId": "science_close_up",
            "sceneTypeLabel": "细节特写",
            "imageFile": "image_3.jpg",
            "audioFile": "audio_3.mp3"
          },
          {
            "id": "science_04",
            "sourceSceneId": "scene_64d8e976b437",
            "number": "04",
            "title": "叶片结构",
            "summary": "讲清叶片结构，并保持本页植物科普信息准确。",
            "text": "躲在叶子里的白兰花终于露出来了！和圆圆的花朵不同，它的花瓣是雪白细长的，尖尖的，就像一支沾满了白色颜料的小毛笔。仔细看看，是不是很特别？",
            "imagePrompt": "白兰树（Michelia alba）的花朵微距特写，花朵从翠绿色的宽大叶片中探出，花瓣纯白无瑕，形状细长且顶端尖尖的，微微聚拢的形态就像一支沾满白色颜料的毛笔头，花瓣质感柔软细腻。男孩小博（戴黄色探险帽，穿浅绿背带裤）从巨大叶片旁边探出半个身子，眼睛睁得圆圆的，伸出一根手指轻轻指向这朵特别的白色细长花朵，表情充满惊奇发现的喜悦。",
            "sourceTextSummary": "躲在叶子里的白兰花终于露出来了！和圆圆的花朵不同，它的花瓣是雪白细长的，尖尖的，就像一支沾满了白色颜料的...",
            "visualBrief": "白兰树、花朵",
            "knowledgePoint": "叶片结构",
            "storyBeat": null,
            "shotGoal": "用细节特写镜头把“叶片结构”转成稳定、清楚的图生视频片段。",
            "reviewFocus": [
              "知识点是否准确：叶片结构",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "细节是否没有变形或闪烁"
            ],
            "visualAnchors": [
              "白兰树",
              "花朵"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色",
              "特写镜头需避免主体变形和边缘闪烁"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/white-champaca/science/image_4.jpg",
            "intent": "围绕“白兰树”准确表达本页知识点：躲在叶子里的白兰花终于露出来了！和圆圆的花朵不同，它的花瓣是雪白细长的，尖尖的，就像一支沾满了白色颜料的...",
            "motion": "围绕本页知识点做极轻微细节动态，保持结构准确。",
            "camera": "缓慢推近到细节，镜头稳定，不旋转。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "围绕“白兰树”准确表达本页知识点：躲在叶子里的白兰花终于露出来了！和圆圆的花朵不同，它的花瓣是雪白细长的，尖尖的，就像一支沾满了白色颜料的..."
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普细节特写，缓慢呈现局部结构。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "白兰树、花朵"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "围绕本页知识点做极轻微细节动态，保持结构准确。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "缓慢推近到细节，镜头稳定，不旋转。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“白兰树”准确表达本页知识点：躲在叶子里的白兰花终于露出来了！和圆圆的花朵不同，它的花瓣是雪白细长的，尖尖的，就像一支沾满了白色颜料的...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：白兰树、花朵\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_e114067d17d4",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_fc914dfb2456",
            "sceneType": "细节特写",
            "sceneTypeId": "science_close_up",
            "sceneTypeLabel": "细节特写",
            "imageFile": "image_4.jpg",
            "audioFile": "audio_4.mp3"
          },
          {
            "id": "science_05",
            "sourceSceneId": "scene_c2207cef9f39",
            "number": "05",
            "title": "白兰花香气",
            "summary": "讲清白兰花香气，并保持本页植物科普信息准确。",
            "text": "为什么它会这么香呢？原来，白兰花的花瓣里藏着神奇的香气工厂，里面装满了挥发油。太阳一晒，这些精油小精灵就会跑到空气中，让你隔着很远就能闻到浓郁的香味。",
            "imagePrompt": "白兰树（Michelia alba）的一朵纯白色长花瓣的极近微距特写，展示植物局部。温暖明亮的阳光直射在柔软洁白的花瓣上，花瓣表面呈现出细腻的植物纹理。花瓣周围飘浮着许多闪闪发光、半透明的暖黄色光点和微小气泡，用视觉化的方式表现挥发精油受热正在散发到空气中，形成梦幻、香气四溢的视觉效果。画面不包含任何人物角色。",
            "sourceTextSummary": "为什么它会这么香呢？原来，白兰花的花瓣里藏着神奇的香气工厂，里面装满了挥发油。太阳一晒，这些精油小精灵就...",
            "visualBrief": "白兰树",
            "knowledgePoint": "白兰花香气",
            "storyBeat": null,
            "shotGoal": "用细节特写镜头把“白兰花香气”转成稳定、清楚的图生视频片段。",
            "reviewFocus": [
              "知识点是否准确：白兰花香气",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "角色身份和表情是否没有漂移"
            ],
            "visualAnchors": [
              "白兰树"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色",
              "特写镜头需避免主体变形和边缘闪烁"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/white-champaca/science/image_5.jpg",
            "intent": "围绕“白兰树”准确表达本页知识点：为什么它会这么香呢？原来，白兰花的花瓣里藏着神奇的香气工厂，里面装满了挥发油。太阳一晒，这些精油小精灵就...",
            "motion": "围绕本页知识点做极轻微细节动态，保持结构准确。",
            "camera": "缓慢推近到细节，镜头稳定，不旋转。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "围绕“白兰树”准确表达本页知识点：为什么它会这么香呢？原来，白兰花的花瓣里藏着神奇的香气工厂，里面装满了挥发油。太阳一晒，这些精油小精灵就..."
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普细节特写，缓慢呈现局部结构。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "白兰树"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "围绕本页知识点做极轻微细节动态，保持结构准确。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "缓慢推近到细节，镜头稳定，不旋转。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“白兰树”准确表达本页知识点：为什么它会这么香呢？原来，白兰花的花瓣里藏着神奇的香气工厂，里面装满了挥发油。太阳一晒，这些精油小精灵就...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：白兰树\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_bde8e7e1eb8d",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_fc914dfb2456",
            "sceneType": "细节特写",
            "sceneTypeId": "science_close_up",
            "sceneTypeLabel": "细节特写",
            "imageFile": "image_5.jpg",
            "audioFile": "audio_5.mp3"
          },
          {
            "id": "science_06",
            "sourceSceneId": "scene_1466018398bd",
            "number": "06",
            "title": "南方温暖环境",
            "summary": "讲清南方温暖环境，并保持本页植物科普信息准确。",
            "text": "白兰树非常怕冷，它特别喜欢阳光充足和温暖的环境。所以在我国的广东、福建这些南方地区，它常常被种在路边当行道树，或者是庭院里的观赏树。",
            "imagePrompt": "白兰树（Michelia alba），枝繁叶茂，翠绿的大叶间开着点点白花，种植在一个阳光充足、充满南方风情的庭院正中央。庭院有暖黄色的墙壁和绿油油的草地。男孩小博（戴黄色探险帽，穿浅绿背带裤，背棕挎包）在白兰树旁的草地上开心地蹦跳，双臂大大张开，脸朝向天空，沐浴在温暖明媚的阳光里，享受着阳光和树荫带来的舒适感，笑容灿烂。",
            "sourceTextSummary": "白兰树非常怕冷，它特别喜欢阳光充足和温暖的环境。所以在我国的广东、福建这些南方地区，它常常被种在路边当行...",
            "visualBrief": "白兰树",
            "knowledgePoint": "南方温暖环境",
            "storyBeat": null,
            "shotGoal": "用细节特写镜头把“南方温暖环境”转成稳定、清楚的图生视频片段。",
            "reviewFocus": [
              "知识点是否准确：南方温暖环境",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定"
            ],
            "visualAnchors": [
              "白兰树"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/white-champaca/science/image_6.jpg",
            "intent": "围绕“白兰树”准确表达本页知识点：白兰树非常怕冷，它特别喜欢阳光充足和温暖的环境。所以在我国的广东、福建这些南方地区，它常常被种在路边当行...",
            "motion": "围绕本页知识点做极轻微细节动态，保持结构准确。",
            "camera": "缓慢推近到细节，镜头稳定，不旋转。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "围绕“白兰树”准确表达本页知识点：白兰树非常怕冷，它特别喜欢阳光充足和温暖的环境。所以在我国的广东、福建这些南方地区，它常常被种在路边当行..."
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普细节特写，缓慢呈现局部结构。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "白兰树"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "围绕本页知识点做极轻微细节动态，保持结构准确。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "缓慢推近到细节，镜头稳定，不旋转。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“白兰树”准确表达本页知识点：白兰树非常怕冷，它特别喜欢阳光充足和温暖的环境。所以在我国的广东、福建这些南方地区，它常常被种在路边当行...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：白兰树\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_cced122fb932",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_fc914dfb2456",
            "sceneType": "细节特写",
            "sceneTypeId": "science_close_up",
            "sceneTypeLabel": "细节特写",
            "imageFile": "image_6.jpg",
            "audioFile": "audio_6.mp3"
          },
          {
            "id": "science_07",
            "sourceSceneId": "scene_648c420f6ff6",
            "number": "07",
            "title": "白兰花用途",
            "summary": "讲清白兰花用途，并保持本页植物科普信息准确。",
            "text": "白兰花不仅好看好闻，还有很多奇妙的用处！人们会把还没完全开放的花苞采下来，用细线串成漂亮的花手环或者小胸针。戴在身上，就像喷了天然香水一样，一整天都是香香的。",
            "imagePrompt": "尚未完全开放的白兰树（Michelia alba）花苞，呈现紧凑细长的纯白色小毛笔状。几个白兰花苞被一条红色的细线串联在一起，做成了一个精美的天然花胸针，别在白色衣物上。男孩小博（戴黄色探险帽，穿浅绿背带裤和白T恤）低着头，双手轻轻捏着别在自己白T恤胸前的白兰花胸针，认真端详，嘴角上扬露出满足快乐的微笑。画面突出胸针上洁白细长的花苞细节。",
            "sourceTextSummary": "白兰花不仅好看好闻，还有很多奇妙的用处！人们会把还没完全开放的花苞采下来，用细线串成漂亮的花手环或者小胸...",
            "visualBrief": "白兰树、白兰花",
            "knowledgePoint": "白兰花用途",
            "storyBeat": null,
            "shotGoal": "用细节特写镜头把“白兰花用途”转成稳定、清楚的图生视频片段。",
            "reviewFocus": [
              "知识点是否准确：白兰花用途",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "细节是否没有变形或闪烁"
            ],
            "visualAnchors": [
              "白兰树",
              "白兰花"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色",
              "特写镜头需避免主体变形和边缘闪烁"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/white-champaca/science/image_7.jpg",
            "intent": "围绕“白兰树”准确表达本页知识点：白兰花不仅好看好闻，还有很多奇妙的用处！人们会把还没完全开放的花苞采下来，用细线串成漂亮的花手环或者小胸...",
            "motion": "围绕本页知识点做极轻微细节动态，保持结构准确。",
            "camera": "缓慢推近到细节，镜头稳定，不旋转。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "围绕“白兰树”准确表达本页知识点：白兰花不仅好看好闻，还有很多奇妙的用处！人们会把还没完全开放的花苞采下来，用细线串成漂亮的花手环或者小胸..."
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普细节特写，缓慢呈现局部结构。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "白兰树、白兰花"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "围绕本页知识点做极轻微细节动态，保持结构准确。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "缓慢推近到细节，镜头稳定，不旋转。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“白兰树”准确表达本页知识点：白兰花不仅好看好闻，还有很多奇妙的用处！人们会把还没完全开放的花苞采下来，用细线串成漂亮的花手环或者小胸...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：白兰树、白兰花\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_1742a88ae589",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_fc914dfb2456",
            "sceneType": "细节特写",
            "sceneTypeId": "science_close_up",
            "sceneTypeLabel": "细节特写",
            "imageFile": "image_7.jpg",
            "audioFile": "audio_7.mp3"
          },
          {
            "id": "science_08",
            "sourceSceneId": "scene_045cc47f2889",
            "number": "08",
            "title": "叶片结构",
            "summary": "讲清叶片结构，并保持本页植物科普信息准确。",
            "text": "白兰树就像大自然送给我们的巨型香薰，不仅净化空气，还带给我们美好的心情。下次如果你在路边遇到了这棵会散发香气的大树，记得在树下深深吸一口气，把它的芬芳装进记忆里吧！",
            "imagePrompt": "巨大的白兰树（Michelia alba）全景，翠绿的大叶子和洁白细长的花朵交织在宽广的树冠中，宛如大自然巨大的香薰机，在微风中摇曳。男孩小博（戴黄色探险帽，穿浅绿背带裤和白T恤）双手背在身后，悠闲地靠在白兰树粗壮的棕色树干上，闭着眼睛，深深吸气，脸上洋溢着无比陶醉和宁静的表情。明亮的暖黄色阳光穿透枝叶洒在小博身上，整个画面充满温馨与芬芳的氛围。",
            "sourceTextSummary": "白兰树就像大自然送给我们的巨型香薰，不仅净化空气，还带给我们美好的心情。下次如果你在路边遇到了这棵会散发...",
            "visualBrief": "白兰树、叶子、花朵",
            "knowledgePoint": "叶片结构",
            "storyBeat": null,
            "shotGoal": "用细节特写镜头把“叶片结构”转成稳定、清楚的图生视频片段。",
            "reviewFocus": [
              "知识点是否准确：叶片结构",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "细节是否没有变形或闪烁"
            ],
            "visualAnchors": [
              "白兰树",
              "叶子",
              "花朵"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/white-champaca/science/image_8.jpg",
            "intent": "围绕“白兰树”准确表达本页知识点：白兰树就像大自然送给我们的巨型香薰，不仅净化空气，还带给我们美好的心情。下次如果你在路边遇到了这棵会散发...",
            "motion": "围绕本页知识点做极轻微细节动态，保持结构准确。",
            "camera": "缓慢推近到细节，镜头稳定，不旋转。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "围绕“白兰树”准确表达本页知识点：白兰树就像大自然送给我们的巨型香薰，不仅净化空气，还带给我们美好的心情。下次如果你在路边遇到了这棵会散发..."
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "科普细节特写，缓慢呈现局部结构。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "白兰树、叶子、花朵"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "围绕本页知识点做极轻微细节动态，保持结构准确。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "缓慢推近到细节，镜头稳定，不旋转。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“白兰树”准确表达本页知识点：白兰树就像大自然送给我们的巨型香薰，不仅净化空气，还带给我们美好的心情。下次如果你在路边遇到了这棵会散发...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：白兰树、叶子、花朵\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_b2c9863c9a9f",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_fc914dfb2456",
            "sceneType": "细节特写",
            "sceneTypeId": "science_close_up",
            "sceneTypeLabel": "细节特写",
            "imageFile": "image_8.jpg",
            "audioFile": "audio_8.mp3"
          }
        ]
      },
      "story": {
        "label": "故事视频",
        "summary": "故事视频已生成轨道理解计划：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...",
        "trackPromptPlan": {
          "id": "track_prompt_plan_9db42754d93e",
          "modelUsed": "mock-text-provider",
          "generatedBy": "mockTextProvider",
          "summary": "夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...",
          "arc": [
            "建立白兰树故事场景和角色关系",
            "推动发现、行动或情绪变化",
            "保持跨页角色和画风连续",
            "用柔和结尾完成故事收束"
          ],
          "warnings": [
            "MockTextProvider 仅用于 Harness/开发测试；正式 PromptDraft 必须由 TextModelProvider 生成。"
          ],
          "consistencyHints": [
            "白兰树",
            "保持全书儿童绘本插画风格",
            "跨页重复角色或地点需用户确认后再锁定"
          ]
        },
        "stats": [
          [
            "素材",
            "9/9"
          ],
          [
            "提示词",
            "9/9"
          ],
          [
            "片段",
            "9/9"
          ],
          [
            "通过",
            "0/9"
          ]
        ],
        "assetSummary": {
          "imageCount": 9,
          "audioCount": 9,
          "textCount": 9,
          "promptCount": 9,
          "consistencyRefs": 5
        },
        "consistencySummary": "白兰树 / White Champaca / 白兰花 / 故事连续性",
        "locationSummary": "白兰树相关故事场景",
        "scenes": [
          {
            "id": "story_01",
            "sourceSceneId": "scene_61344cbac360",
            "number": "01",
            "title": "闻到神秘香味",
            "summary": "表现闻到神秘香味，保持角色动作和情绪连续。",
            "text": "夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。",
            "imagePrompt": "木木，一只小赤狐，红棕色短毛，白色肚皮，三角形大耳朵，蓬松的红棕色长尾巴，好奇的表情。木木正走在夏日傍晚的森林小路上，突然停下脚步，身体前倾，头部微微抬起，黑色的圆鼻头向上翘起，似乎在嗅着微风中的气息。背景是深蓝色的暮光透过茂密的树林，地面是葱郁的绿草，点缀着暖黄色的光点。中景。全画幅，无边框，场景延伸到画面所有边缘。",
            "sourceTextSummary": "夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。",
            "visualBrief": "白兰树、全画幅、森林",
            "knowledgePoint": null,
            "storyBeat": "闻到神秘香味",
            "shotGoal": "用开场建立镜头推进“闻到神秘香味”，动作温和且不改变原图关系。",
            "reviewFocus": [
              "剧情动作是否清楚：闻到神秘香味",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "角色身份和表情是否没有漂移"
            ],
            "visualAnchors": [
              "白兰树",
              "全画幅",
              "森林"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/white-champaca/story/image_1.jpg",
            "intent": "延续“白兰树”故事线，表现本页剧情：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。",
            "motion": "角色做小幅、清晰、温和的动作，服务当前剧情。",
            "camera": "从原始构图轻微推进，保留完整场景关系。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "延续“白兰树”故事线，表现本页剧情：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。"
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事开场建立镜头，呈现地点、气氛和角色关系。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "白兰树、全画幅、森林"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "角色做小幅、清晰、温和的动作，服务当前剧情。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "从原始构图轻微推进，保留完整场景关系。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。\n分镜类型：故事开场建立镜头，呈现地点、气氛和角色关系。\n视觉锚点：白兰树、全画幅、森林\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：从原始构图轻微推进，保留完整场景关系。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_2fee389cfe09",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_9db42754d93e",
            "sceneType": "开场建立",
            "sceneTypeId": "story_establishing",
            "sceneTypeLabel": "开场建立",
            "imageFile": "image_1.jpg",
            "audioFile": "audio_1.mp3"
          },
          {
            "id": "story_02",
            "sourceSceneId": "scene_3fac6602aad7",
            "number": "02",
            "title": "寻找香味来源",
            "summary": "表现寻找香味来源，保持角色动作和情绪连续。",
            "text": "这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。",
            "imagePrompt": "木木，一只小赤狐，红棕色短毛，白色肚皮，三角形大耳朵，蓬松的红棕色长尾巴，惊喜的表情。木木站在夏夜微风的森林小路上，眼睛闪闪发亮，一只细长的前爪兴奋地抬起指着前方，尾巴高高翘起，正准备顺着风的方向奔跑。周围有几缕肉眼可见的淡白色发光气流，象征着清凉甜美的香气在空气中飘荡。近景。全画幅，无边框，场景延伸到画面所有边缘。",
            "sourceTextSummary": "这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。",
            "visualBrief": "白兰树、全画幅、森林",
            "knowledgePoint": null,
            "storyBeat": "寻找香味来源",
            "shotGoal": "用角色行动镜头推进“寻找香味来源”，动作温和且不改变原图关系。",
            "reviewFocus": [
              "剧情动作是否清楚：寻找香味来源",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "角色身份和表情是否没有漂移"
            ],
            "visualAnchors": [
              "白兰树",
              "全画幅",
              "森林"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/white-champaca/story/image_2.jpg",
            "intent": "延续“白兰树”故事线，表现本页剧情：这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。",
            "motion": "角色做小幅、清晰、温和的动作，服务当前剧情。",
            "camera": "固定或极轻微平移，保持原图构图稳定。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "延续“白兰树”故事线，表现本页剧情：这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。"
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事角色行动镜头，用小幅动作表达剧情。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "白兰树、全画幅、森林"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "角色做小幅、清晰、温和的动作，服务当前剧情。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "固定或极轻微平移，保持原图构图稳定。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。\n分镜类型：故事角色行动镜头，用小幅动作表达剧情。\n视觉锚点：白兰树、全画幅、森林\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_19763a21c08b",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_9db42754d93e",
            "sceneType": "角色行动",
            "sceneTypeId": "story_character_action",
            "sceneTypeLabel": "角色行动",
            "imageFile": "image_2.jpg",
            "audioFile": "audio_2.mp3"
          },
          {
            "id": "story_03",
            "sourceSceneId": "scene_e9c3e8b48d5d",
            "number": "03",
            "title": "询问面包香味",
            "summary": "表现询问面包香味，保持角色动作和情绪连续。",
            "text": "他一路小跑，来到了森林面包店，小熊师傅刚推开门。“小熊，是你烤了带有神奇香味的面包吗？”木木大声问。",
            "imagePrompt": "木木，一只小赤狐，红棕色短毛，蓬松长尾巴，充满期待地仰起头；小熊，一只胖乎乎的棕熊，覆盖着深棕色的厚毛，头上戴着白色的布制圆顶高帽，身前系着一条白色的帆布围裙。木木一路小跑到森林面包店的门口，前腿微微屈起，仰望着刚推开木门的小熊师傅。小熊手握门把手，正低头看着木木。面包店的窗户里透出温暖的金色灯光，照亮了夏夜的森林。中景。全画幅，无边框，场景延伸到画面所有边缘。",
            "sourceTextSummary": "他一路小跑，来到了森林面包店，小熊师傅刚推开门。“小熊，是你烤了带有神奇香味的面包吗？”木木大声问。",
            "visualBrief": "白兰树、全画幅、森林、小熊",
            "knowledgePoint": null,
            "storyBeat": "询问面包香味",
            "shotGoal": "用角色行动镜头推进“询问面包香味”，动作温和且不改变原图关系。",
            "reviewFocus": [
              "剧情动作是否清楚：询问面包香味",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "角色身份和表情是否没有漂移"
            ],
            "visualAnchors": [
              "白兰树",
              "全画幅",
              "森林",
              "小熊"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/white-champaca/story/image_3.jpg",
            "intent": "延续“白兰树”故事线，表现本页剧情：他一路小跑，来到了森林面包店，小熊师傅刚推开门。“小熊，是你烤了带有神奇香味的面包吗？”木木大声问。",
            "motion": "角色做小幅、清晰、温和的动作，服务当前剧情。",
            "camera": "固定或极轻微平移，保持原图构图稳定。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "延续“白兰树”故事线，表现本页剧情：他一路小跑，来到了森林面包店，小熊师傅刚推开门。“小熊，是你烤了带有神奇香味的面包吗？”木木大声问。"
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事角色行动镜头，用小幅动作表达剧情。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "白兰树、全画幅、森林、小熊"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "角色做小幅、清晰、温和的动作，服务当前剧情。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "固定或极轻微平移，保持原图构图稳定。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：他一路小跑，来到了森林面包店，小熊师傅刚推开门。“小熊，是你烤了带有神奇香味的面包吗？”木木大声问。\n分镜类型：故事角色行动镜头，用小幅动作表达剧情。\n视觉锚点：白兰树、全画幅、森林、小熊\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_7f61e6b1bfa1",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_9db42754d93e",
            "sceneType": "角色行动",
            "sceneTypeId": "story_character_action",
            "sceneTypeLabel": "角色行动",
            "imageFile": "image_3.jpg",
            "audioFile": "audio_3.mp3"
          },
          {
            "id": "story_04",
            "sourceSceneId": "scene_97e2388fbe18",
            "number": "04",
            "title": "询问面包香味",
            "summary": "表现询问面包香味，保持角色动作和情绪连续。",
            "text": "小熊仰起头闻了闻空气，摇摇头说：“这香味比麦子轻盈多啦，一定不是从我的烤炉里跑出来的。”",
            "imagePrompt": "小熊，一只胖乎乎的棕熊，深棕色厚毛，戴着白色圆顶高帽，系着白色帆布围裙，神情疑惑；木木，一只小赤狐，红棕色短毛，白色肚皮。小熊站在面包店门外的石阶上，闭上眼睛仰起头，用鼻子努力闻着半空中的微风，宽大的手掌摊开摇了摇。木木站在台阶下方，歪着头，一只耳朵耷拉着，疑惑地看着小熊。背景是夜晚幽蓝色的森林和透着暖光的木质面包店。低角度中景。全画幅，无边框，场景延伸到画面所有边缘。",
            "sourceTextSummary": "小熊仰起头闻了闻空气，摇摇头说：“这香味比麦子轻盈多啦，一定不是从我的烤炉里跑出来的。”",
            "visualBrief": "白兰树、全画幅、森林、小熊",
            "knowledgePoint": null,
            "storyBeat": "询问面包香味",
            "shotGoal": "用角色行动镜头推进“询问面包香味”，动作温和且不改变原图关系。",
            "reviewFocus": [
              "剧情动作是否清楚：询问面包香味",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "角色身份和表情是否没有漂移"
            ],
            "visualAnchors": [
              "白兰树",
              "全画幅",
              "森林",
              "小熊"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/white-champaca/story/image_4.jpg",
            "intent": "延续“白兰树”故事线，表现本页剧情：小熊仰起头闻了闻空气，摇摇头说：“这香味比麦子轻盈多啦，一定不是从我的烤炉里跑出来的。”",
            "motion": "角色做小幅、清晰、温和的动作，服务当前剧情。",
            "camera": "固定或极轻微平移，保持原图构图稳定。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "延续“白兰树”故事线，表现本页剧情：小熊仰起头闻了闻空气，摇摇头说：“这香味比麦子轻盈多啦，一定不是从我的烤炉里跑出来的。”"
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事角色行动镜头，用小幅动作表达剧情。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "白兰树、全画幅、森林、小熊"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "角色做小幅、清晰、温和的动作，服务当前剧情。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "固定或极轻微平移，保持原图构图稳定。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：小熊仰起头闻了闻空气，摇摇头说：“这香味比麦子轻盈多啦，一定不是从我的烤炉里跑出来的。”\n分镜类型：故事角色行动镜头，用小幅动作表达剧情。\n视觉锚点：白兰树、全画幅、森林、小熊\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_f6c202cd911b",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_9db42754d93e",
            "sceneType": "角色行动",
            "sceneTypeId": "story_character_action",
            "sceneTypeLabel": "角色行动",
            "imageFile": "image_4.jpg",
            "audioFile": "audio_4.mp3"
          },
          {
            "id": "story_05",
            "sourceSceneId": "scene_4434514ef713",
            "number": "05",
            "title": "寻找甜味办法",
            "summary": "表现寻找甜味办法，保持角色动作和情绪连续。",
            "text": "木木继续往前跑，在草地上遇到正在花丛里忙碌的小蜜蜂。“小蜜蜂，是你们在酿造新口味的蜂蜜吗？”",
            "imagePrompt": "木木，一只小赤狐，红棕色短毛，四肢细长，眼神好奇；蜜蜂，一只圆润的小蜜蜂，黄黑相间条纹，两对透明薄翅膀，黑色短触角。木木跑到了开满野花的森林草地上，身体低伏，前爪搭在花茎旁，仰起脸好奇地看着半空中。小蜜蜂正在一朵盛开的紫色小花上方盘旋忙碌。夏夜晚风吹过草地，带来深蓝与暖黄交织的梦幻光影。全景。全画幅，无边框，场景延伸到画面所有边缘。",
            "sourceTextSummary": "木木继续往前跑，在草地上遇到正在花丛里忙碌的小蜜蜂。“小蜜蜂，是你们在酿造新口味的蜂蜜吗？”",
            "visualBrief": "白兰树、全画幅、森林",
            "knowledgePoint": null,
            "storyBeat": "寻找甜味办法",
            "shotGoal": "用角色行动镜头推进“寻找甜味办法”，动作温和且不改变原图关系。",
            "reviewFocus": [
              "剧情动作是否清楚：寻找甜味办法",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "角色身份和表情是否没有漂移"
            ],
            "visualAnchors": [
              "白兰树",
              "全画幅",
              "森林"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/white-champaca/story/image_5.jpg",
            "intent": "延续“白兰树”故事线，表现本页剧情：木木继续往前跑，在草地上遇到正在花丛里忙碌的小蜜蜂。“小蜜蜂，是你们在酿造新口味的蜂蜜吗？”",
            "motion": "角色做小幅、清晰、温和的动作，服务当前剧情。",
            "camera": "固定或极轻微平移，保持原图构图稳定。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "延续“白兰树”故事线，表现本页剧情：木木继续往前跑，在草地上遇到正在花丛里忙碌的小蜜蜂。“小蜜蜂，是你们在酿造新口味的蜂蜜吗？”"
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事角色行动镜头，用小幅动作表达剧情。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "白兰树、全画幅、森林"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "角色做小幅、清晰、温和的动作，服务当前剧情。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "固定或极轻微平移，保持原图构图稳定。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：木木继续往前跑，在草地上遇到正在花丛里忙碌的小蜜蜂。“小蜜蜂，是你们在酿造新口味的蜂蜜吗？”\n分镜类型：故事角色行动镜头，用小幅动作表达剧情。\n视觉锚点：白兰树、全画幅、森林\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_1354b5b60c7b",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_9db42754d93e",
            "sceneType": "角色行动",
            "sceneTypeId": "story_character_action",
            "sceneTypeLabel": "角色行动",
            "imageFile": "image_5.jpg",
            "audioFile": "audio_5.mp3"
          },
          {
            "id": "story_06",
            "sourceSceneId": "scene_4ccd64bcfc2b",
            "number": "06",
            "title": "询问蜂蜜香味",
            "summary": "表现询问蜂蜜香味，保持角色动作和情绪连续。",
            "text": "小蜜蜂飞舞着回答：“不是呀，我们的蜜带着浓浓的甜味，但这股香气却透着夏夜独有的清凉。”",
            "imagePrompt": "蜜蜂，一只圆润的小蜜蜂，身体呈黄黑相间的条纹，背部两对透明薄翅膀快速扇动，黑色短触角微微翘起；木木，一只小赤狐，红棕色短毛，白色肚皮。小蜜蜂在画面前方近处悬停飞舞，似乎正在说话。木木坐在后方的草地上，眼睛睁得圆圆的，黑鼻头微微颤动，嘴巴微张，露出惊讶的表情。周围是微距视角下的巨大花瓣和草叶，背景是虚化的深蓝色夏夜森林。特写。全画幅，无边框，场景延伸到画面所有边缘。",
            "sourceTextSummary": "小蜜蜂飞舞着回答：“不是呀，我们的蜜带着浓浓的甜味，但这股香气却透着夏夜独有的清凉。”",
            "visualBrief": "白兰树、全画幅、森林",
            "knowledgePoint": null,
            "storyBeat": "询问蜂蜜香味",
            "shotGoal": "用情绪转折镜头推进“询问蜂蜜香味”，动作温和且不改变原图关系。",
            "reviewFocus": [
              "剧情动作是否清楚：询问蜂蜜香味",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "角色身份和表情是否没有漂移"
            ],
            "visualAnchors": [
              "白兰树",
              "全画幅",
              "森林"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色",
              "特写镜头需避免主体变形和边缘闪烁"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/white-champaca/story/image_6.jpg",
            "intent": "延续“白兰树”故事线，表现本页剧情：小蜜蜂飞舞着回答：“不是呀，我们的蜜带着浓浓的甜味，但这股香气却透着夏夜独有的清凉。”",
            "motion": "角色做小幅、清晰、温和的动作，服务当前剧情。",
            "camera": "固定或极轻微平移，保持原图构图稳定。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "延续“白兰树”故事线，表现本页剧情：小蜜蜂飞舞着回答：“不是呀，我们的蜜带着浓浓的甜味，但这股香气却透着夏夜独有的清凉。”"
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事情绪镜头，突出角色表情和温柔节奏。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "白兰树、全画幅、森林"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "角色做小幅、清晰、温和的动作，服务当前剧情。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "固定或极轻微平移，保持原图构图稳定。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：小蜜蜂飞舞着回答：“不是呀，我们的蜜带着浓浓的甜味，但这股香气却透着夏夜独有的清凉。”\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：白兰树、全画幅、森林\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_480a5c88ab97",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_9db42754d93e",
            "sceneType": "情绪转折",
            "sceneTypeId": "story_emotion",
            "sceneTypeLabel": "情绪转折",
            "imageFile": "image_6.jpg",
            "audioFile": "audio_6.mp3"
          },
          {
            "id": "story_07",
            "sourceSceneId": "scene_59da4098af96",
            "number": "07",
            "title": "跟随香味前进",
            "summary": "表现跟随香味前进，保持角色动作和情绪连续。",
            "text": "木木索性闭上眼睛，只跟着微风的指引。香味越来越浓郁，最后，他停在了一棵高高的大树下。",
            "imagePrompt": "木木，一只小赤狐，红棕色短毛，蓬松长尾巴，神情期待；白兰树，一棵高大的常绿乔木，灰褐色的粗壮树干，树冠宽大茂密，长椭圆形的亮绿色叶片。木木闭着眼睛，四肢放松，沿着草地缓缓走到画面中央，停在了高大雄伟的白兰树下。白兰树巨大的树冠像一把大伞向四周展开，长椭圆形的亮绿色叶片在深蓝色的夜空中轻轻摇摆。晚风拂过，树叶间散发出淡淡的白光，香气萦绕。仰视远景。全画幅，无边框，场景延伸到画面所有边缘。",
            "sourceTextSummary": "木木索性闭上眼睛，只跟着微风的指引。香味越来越浓郁，最后，他停在了一棵高高的大树下。",
            "visualBrief": "白兰树、全画幅、树下",
            "knowledgePoint": null,
            "storyBeat": "跟随香味前进",
            "shotGoal": "用角色行动镜头推进“跟随香味前进”，动作温和且不改变原图关系。",
            "reviewFocus": [
              "剧情动作是否清楚：跟随香味前进",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "角色身份和表情是否没有漂移"
            ],
            "visualAnchors": [
              "白兰树",
              "全画幅",
              "树下"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/white-champaca/story/image_7.jpg",
            "intent": "延续“白兰树”故事线，表现本页剧情：木木索性闭上眼睛，只跟着微风的指引。香味越来越浓郁，最后，他停在了一棵高高的大树下。",
            "motion": "角色做小幅、清晰、温和的动作，服务当前剧情。",
            "camera": "固定或极轻微平移，保持原图构图稳定。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "延续“白兰树”故事线，表现本页剧情：木木索性闭上眼睛，只跟着微风的指引。香味越来越浓郁，最后，他停在了一棵高高的大树下。"
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事角色行动镜头，用小幅动作表达剧情。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "白兰树、全画幅、树下"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "角色做小幅、清晰、温和的动作，服务当前剧情。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "固定或极轻微平移，保持原图构图稳定。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：木木索性闭上眼睛，只跟着微风的指引。香味越来越浓郁，最后，他停在了一棵高高的大树下。\n分镜类型：故事角色行动镜头，用小幅动作表达剧情。\n视觉锚点：白兰树、全画幅、树下\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_852ccc24913b",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_9db42754d93e",
            "sceneType": "角色行动",
            "sceneTypeId": "story_character_action",
            "sceneTypeLabel": "角色行动",
            "imageFile": "image_7.jpg",
            "audioFile": "audio_7.mp3"
          },
          {
            "id": "story_08",
            "sourceSceneId": "scene_c4d55f83a14c",
            "number": "08",
            "title": "发现白兰花",
            "summary": "表现发现白兰花，保持角色动作和情绪连续。",
            "text": "木木睁大眼睛仔细看。原来，在密密麻麻的绿叶中间，躲着许多细长、洁白的小花。浓郁的香味正是从这里飘出来的！",
            "imagePrompt": "木木，一只小赤狐，红棕色短毛，白色肚皮，眼神充满惊喜；白兰树，一棵常绿乔木，长椭圆形的亮绿色叶片，纯白色的花朵，花瓣狭长笔直，从底部向上微微散开。木木后腿站立，前爪轻轻搭在一根低垂的树枝上，睁大眼睛仔细观察。在密密麻麻的亮绿色叶片之间，隐藏着几朵刚绽放的细长洁白的白兰树花朵，花朵周围散发着梦幻般的淡白光晕，浓郁的香气正从中溢出。近景。全画幅，无边框，场景延伸到画面所有边缘。不要画成普通花朵，必须保留花瓣细长笔直的白兰花特征。",
            "sourceTextSummary": "木木睁大眼睛仔细看。原来，在密密麻麻的绿叶中间，躲着许多细长、洁白的小花。浓郁的香味正是从这里飘出来的！",
            "visualBrief": "白兰树、全画幅、白兰花、花朵",
            "knowledgePoint": null,
            "storyBeat": "发现白兰花",
            "shotGoal": "用过渡镜头镜头推进“发现白兰花”，动作温和且不改变原图关系。",
            "reviewFocus": [
              "剧情动作是否清楚：发现白兰花",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "角色身份和表情是否没有漂移"
            ],
            "visualAnchors": [
              "白兰树",
              "全画幅",
              "白兰花",
              "花朵"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/white-champaca/story/image_8.jpg",
            "intent": "延续“白兰树”故事线，表现本页剧情：木木睁大眼睛仔细看。原来，在密密麻麻的绿叶中间，躲着许多细长、洁白的小花。浓郁的香味正是从这里飘出来的！",
            "motion": "保持绘本式轻微动态，镜头节奏舒缓。",
            "camera": "固定或极轻微平移，保持原图构图稳定。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "延续“白兰树”故事线，表现本页剧情：木木睁大眼睛仔细看。原来，在密密麻麻的绿叶中间，躲着许多细长、洁白的小花。浓郁的香味正是从这里飘出来的！"
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事过渡镜头，平稳连接前后场景。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "白兰树、全画幅、白兰花、花朵"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "保持绘本式轻微动态，镜头节奏舒缓。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "固定或极轻微平移，保持原图构图稳定。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：木木睁大眼睛仔细看。原来，在密密麻麻的绿叶中间，躲着许多细长、洁白的小花。浓郁的香味正是从这里飘出来的！\n分镜类型：故事过渡镜头，平稳连接前后场景。\n视觉锚点：白兰树、全画幅、白兰花、花朵\n主体和环境运动：保持绘本式轻微动态，镜头节奏舒缓。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_38c64147e762",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_9db42754d93e",
            "sceneType": "过渡镜头",
            "sceneTypeId": "story_transition",
            "sceneTypeLabel": "过渡镜头",
            "imageFile": "image_8.jpg",
            "audioFile": "audio_8.mp3"
          },
          {
            "id": "story_09",
            "sourceSceneId": "scene_68a0339226cf",
            "number": "09",
            "title": "白兰树送来香气",
            "summary": "表现白兰树送来香气，保持角色动作和情绪连续。",
            "text": "这就是白兰树呀！它静静地站在夏夜里，不用鲜艳的颜色，只用风里的香气，就给木木送来了一个甜美的夜晚。",
            "imagePrompt": "白兰树，一棵高大的常绿乔木，灰褐色的粗壮树干，宽大茂密的树冠，绿叶间点缀着纯白色狭长笔直的花朵；木木，一只小赤狐，红棕色短毛，蓬松的红棕色长尾巴，表情温馨安详。在深蓝色的夏夜星空下，高大的白兰树静静矗立，绿叶与白花交织出柔和的层次。木木舒服地蜷缩趴在白兰树灰褐色的粗壮树根旁，闭着眼睛，长尾巴裹住身体，享受着被花香包围的甜美夜晚。暖黄色的萤火虫在周围飞舞。广角大全景。全画幅，无边框，场景延伸到画面所有边缘。",
            "sourceTextSummary": "这就是白兰树呀！它静静地站在夏夜里，不用鲜艳的颜色，只用风里的香气，就给木木送来了一个甜美的夜晚。",
            "visualBrief": "白兰树、全画幅、花朵",
            "knowledgePoint": null,
            "storyBeat": "白兰树送来香气",
            "shotGoal": "用结尾收束镜头推进“白兰树送来香气”，动作温和且不改变原图关系。",
            "reviewFocus": [
              "剧情动作是否清楚：白兰树送来香气",
              "是否保持本页输入图构图和主体外观",
              "运动是否轻微稳定",
              "角色身份和表情是否没有漂移"
            ],
            "visualAnchors": [
              "白兰树",
              "全画幅",
              "花朵"
            ],
            "riskNotes": [
              "保持输入图事实，不新增主要角色"
            ],
            "durationPlan": {
              "narrationDurationSeconds": null,
              "targetClipDurationSeconds": 8,
              "strategy": "default_scene_duration_until_audio_probe",
              "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
            },
            "status": "待审看",
            "statusTone": "yellow",
            "duration": 8,
            "image": "/assets/harness/white-champaca/story/image_9.jpg",
            "intent": "延续“白兰树”故事线，表现本页剧情：这就是白兰树呀！它静静地站在夏夜里，不用鲜艳的颜色，只用风里的香气，就给木木送来了一个甜美的夜晚。",
            "motion": "角色做小幅、清晰、温和的动作，服务当前剧情。",
            "camera": "固定或极轻微平移，保持原图构图稳定。",
            "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
            "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptBlocks": [
              {
                "id": "source_fidelity",
                "label": "来源保真",
                "icon": "image_search",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
              },
              {
                "id": "track_context",
                "label": "轨道上下文",
                "icon": "account_tree",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
              },
              {
                "id": "intent",
                "label": "镜头意图",
                "icon": "fact_check",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "延续“白兰树”故事线，表现本页剧情：这就是白兰树呀！它静静地站在夏夜里，不用鲜艳的颜色，只用风里的香气，就给木木送来了一个甜美的夜晚。"
              },
              {
                "id": "scene_type",
                "label": "分镜类型",
                "icon": "view_timeline",
                "blockType": "intent",
                "required": true,
                "editable": true,
                "text": "故事结尾收束镜头，保持柔和稳定。"
              },
              {
                "id": "visual_anchors",
                "label": "视觉锚点",
                "icon": "center_focus_strong",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "白兰树、全画幅、花朵"
              },
              {
                "id": "subject_motion",
                "label": "主体运动",
                "icon": "directions_run",
                "blockType": "subjectMotion",
                "required": true,
                "editable": true,
                "text": "角色做小幅、清晰、温和的动作，服务当前剧情。"
              },
              {
                "id": "camera_motion",
                "label": "镜头运动",
                "icon": "videocam",
                "blockType": "cameraMotion",
                "required": true,
                "editable": true,
                "text": "固定或极轻微平移，保持原图构图稳定。"
              },
              {
                "id": "style_continuity",
                "label": "风格一致",
                "icon": "palette",
                "blockType": "style",
                "required": true,
                "editable": true,
                "text": "保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。"
              },
              {
                "id": "asset_continuity",
                "label": "资产一致",
                "icon": "hub",
                "blockType": "continuity",
                "required": true,
                "editable": true,
                "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
              },
              {
                "id": "audio_sync",
                "label": "音频节奏",
                "icon": "graphic_eq",
                "blockType": "audioSync",
                "required": true,
                "editable": true,
                "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
              },
              {
                "id": "negative_rules",
                "label": "避免事项",
                "icon": "block",
                "blockType": "negative",
                "required": true,
                "editable": true,
                "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
              }
            ],
            "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：这就是白兰树呀！它静静地站在夏夜里，不用鲜艳的颜色，只用风里的香气，就给木木送来了一个甜美的夜晚。\n分镜类型：故事结尾收束镜头，保持柔和稳定。\n视觉锚点：白兰树、全画幅、花朵\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
            "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
            "promptDraftId": "prompt_draft_46a6b4e209fb",
            "promptGeneratedBy": "mockTextProvider",
            "trackPromptPlanId": "track_prompt_plan_9db42754d93e",
            "sceneType": "结尾收束",
            "sceneTypeId": "story_ending",
            "sceneTypeLabel": "结尾收束",
            "imageFile": "image_9.jpg",
            "audioFile": "audio_9.mp3"
          }
        ]
      }
    },
    "sceneTypeById": {
      "science_01": "主体介绍",
      "science_02": "细节特写",
      "science_03": "细节特写",
      "science_04": "细节特写",
      "science_05": "细节特写",
      "science_06": "细节特写",
      "science_07": "细节特写",
      "science_08": "细节特写",
      "story_01": "开场建立",
      "story_02": "角色行动",
      "story_03": "角色行动",
      "story_04": "角色行动",
      "story_05": "角色行动",
      "story_06": "情绪转折",
      "story_07": "角色行动",
      "story_08": "过渡镜头",
      "story_09": "结尾收束"
    },
    "versions": [
      {
        "id": "v1",
        "label": "V1",
        "status": "待审看",
        "image": "/assets/harness/white-champaca/science/image_1.jpg"
      },
      {
        "id": "v2",
        "label": "V2",
        "status": "待审看",
        "image": "/assets/harness/white-champaca/science/image_2.jpg"
      },
      {
        "id": "v3",
        "label": "V3",
        "status": "待审看",
        "image": "/assets/harness/white-champaca/science/image_3.jpg"
      }
    ],
    "generationJobs": [
      {
        "id": "generation_job_1f62f9e8587c",
        "sceneId": "science_01",
        "trackId": "science",
        "scene": "场景 01 · 叶片结构",
        "track": "科普视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:42",
        "eta": "已完成",
        "image": "/assets/harness/white-champaca/science/image_1.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“白兰树”准确表达本页知识点：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白...\n分镜类型：科普开场建立镜头，清楚介绍主体和环境。\n视觉锚点：白兰树、叶子、花朵\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：从原始构图轻微推进，保留完整场景关系。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_1.jpg",
          "audio_1.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_4cada42948f8",
        "sceneId": "science_02",
        "trackId": "science",
        "scene": "场景 02 · 常绿大乔木特征",
        "track": "科普视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:42",
        "eta": "已完成",
        "image": "/assets/harness/white-champaca/science/image_2.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“白兰树”准确表达本页知识点：哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色的树叶...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：白兰树\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_2.jpg",
          "audio_2.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_51f13571a268",
        "sceneId": "science_03",
        "trackId": "science",
        "scene": "场景 03 · 叶片结构",
        "track": "科普视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:42",
        "eta": "已完成",
        "image": "/assets/harness/white-champaca/science/image_3.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“白兰树”准确表达本页知识点：走近抬头看，它的叶子又大又长，就像一把把翠绿色的芭蕉扇。夏天的时候，这些大叶子密密麻麻地挤在一起，为我们...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：白兰树、叶子\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_3.jpg",
          "audio_3.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_7b336a862d21",
        "sceneId": "science_04",
        "trackId": "science",
        "scene": "场景 04 · 叶片结构",
        "track": "科普视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:42",
        "eta": "已完成",
        "image": "/assets/harness/white-champaca/science/image_4.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“白兰树”准确表达本页知识点：躲在叶子里的白兰花终于露出来了！和圆圆的花朵不同，它的花瓣是雪白细长的，尖尖的，就像一支沾满了白色颜料的...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：白兰树、花朵\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_4.jpg",
          "audio_4.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_3b1c828225aa",
        "sceneId": "science_05",
        "trackId": "science",
        "scene": "场景 05 · 白兰花香气",
        "track": "科普视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:42",
        "eta": "已完成",
        "image": "/assets/harness/white-champaca/science/image_5.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“白兰树”准确表达本页知识点：为什么它会这么香呢？原来，白兰花的花瓣里藏着神奇的香气工厂，里面装满了挥发油。太阳一晒，这些精油小精灵就...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：白兰树\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_5.jpg",
          "audio_5.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_edda905540f8",
        "sceneId": "science_06",
        "trackId": "science",
        "scene": "场景 06 · 南方温暖环境",
        "track": "科普视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:42",
        "eta": "已完成",
        "image": "/assets/harness/white-champaca/science/image_6.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“白兰树”准确表达本页知识点：白兰树非常怕冷，它特别喜欢阳光充足和温暖的环境。所以在我国的广东、福建这些南方地区，它常常被种在路边当行...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：白兰树\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_6.jpg",
          "audio_6.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_f00a40056fb3",
        "sceneId": "science_07",
        "trackId": "science",
        "scene": "场景 07 · 白兰花用途",
        "track": "科普视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:42",
        "eta": "已完成",
        "image": "/assets/harness/white-champaca/science/image_7.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“白兰树”准确表达本页知识点：白兰花不仅好看好闻，还有很多奇妙的用处！人们会把还没完全开放的花苞采下来，用细线串成漂亮的花手环或者小胸...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：白兰树、白兰花\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_7.jpg",
          "audio_7.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_434246a63044",
        "sceneId": "science_08",
        "trackId": "science",
        "scene": "场景 08 · 叶片结构",
        "track": "科普视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:42",
        "eta": "已完成",
        "image": "/assets/harness/white-champaca/science/image_8.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“白兰树”准确表达本页知识点：白兰树就像大自然送给我们的巨型香薰，不仅净化空气，还带给我们美好的心情。下次如果你在路边遇到了这棵会散发...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：白兰树、叶子、花朵\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_8.jpg",
          "audio_8.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_71d9dd91f44b",
        "sceneId": "story_01",
        "trackId": "story",
        "scene": "场景 01 · 闻到神秘香味",
        "track": "故事视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:36",
        "eta": "已完成",
        "image": "/assets/harness/white-champaca/story/image_1.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。\n分镜类型：故事开场建立镜头，呈现地点、气氛和角色关系。\n视觉锚点：白兰树、全画幅、森林\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：从原始构图轻微推进，保留完整场景关系。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_1.jpg",
          "audio_1.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_d235d65c9f60",
        "sceneId": "story_02",
        "trackId": "story",
        "scene": "场景 02 · 寻找香味来源",
        "track": "故事视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:36",
        "eta": "已完成",
        "image": "/assets/harness/white-champaca/story/image_2.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。\n分镜类型：故事角色行动镜头，用小幅动作表达剧情。\n视觉锚点：白兰树、全画幅、森林\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_2.jpg",
          "audio_2.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_c6f5dedb62fc",
        "sceneId": "story_03",
        "trackId": "story",
        "scene": "场景 03 · 询问面包香味",
        "track": "故事视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:36",
        "eta": "已完成",
        "image": "/assets/harness/white-champaca/story/image_3.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：他一路小跑，来到了森林面包店，小熊师傅刚推开门。“小熊，是你烤了带有神奇香味的面包吗？”木木大声问。\n分镜类型：故事角色行动镜头，用小幅动作表达剧情。\n视觉锚点：白兰树、全画幅、森林、小熊\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_3.jpg",
          "audio_3.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_3804bf7d8731",
        "sceneId": "story_04",
        "trackId": "story",
        "scene": "场景 04 · 询问面包香味",
        "track": "故事视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:36",
        "eta": "已完成",
        "image": "/assets/harness/white-champaca/story/image_4.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：小熊仰起头闻了闻空气，摇摇头说：“这香味比麦子轻盈多啦，一定不是从我的烤炉里跑出来的。”\n分镜类型：故事角色行动镜头，用小幅动作表达剧情。\n视觉锚点：白兰树、全画幅、森林、小熊\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_4.jpg",
          "audio_4.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_08867c3da390",
        "sceneId": "story_05",
        "trackId": "story",
        "scene": "场景 05 · 寻找甜味办法",
        "track": "故事视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:36",
        "eta": "已完成",
        "image": "/assets/harness/white-champaca/story/image_5.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：木木继续往前跑，在草地上遇到正在花丛里忙碌的小蜜蜂。“小蜜蜂，是你们在酿造新口味的蜂蜜吗？”\n分镜类型：故事角色行动镜头，用小幅动作表达剧情。\n视觉锚点：白兰树、全画幅、森林\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_5.jpg",
          "audio_5.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_30738f90db2b",
        "sceneId": "story_06",
        "trackId": "story",
        "scene": "场景 06 · 询问蜂蜜香味",
        "track": "故事视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:36",
        "eta": "已完成",
        "image": "/assets/harness/white-champaca/story/image_6.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：小蜜蜂飞舞着回答：“不是呀，我们的蜜带着浓浓的甜味，但这股香气却透着夏夜独有的清凉。”\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：白兰树、全画幅、森林\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_6.jpg",
          "audio_6.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_88a45881b57b",
        "sceneId": "story_07",
        "trackId": "story",
        "scene": "场景 07 · 跟随香味前进",
        "track": "故事视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:36",
        "eta": "已完成",
        "image": "/assets/harness/white-champaca/story/image_7.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：木木索性闭上眼睛，只跟着微风的指引。香味越来越浓郁，最后，他停在了一棵高高的大树下。\n分镜类型：故事角色行动镜头，用小幅动作表达剧情。\n视觉锚点：白兰树、全画幅、树下\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_7.jpg",
          "audio_7.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_42e7ea434ff7",
        "sceneId": "story_08",
        "trackId": "story",
        "scene": "场景 08 · 发现白兰花",
        "track": "故事视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:36",
        "eta": "已完成",
        "image": "/assets/harness/white-champaca/story/image_8.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：木木睁大眼睛仔细看。原来，在密密麻麻的绿叶中间，躲着许多细长、洁白的小花。浓郁的香味正是从这里飘出来的！\n分镜类型：故事过渡镜头，平稳连接前后场景。\n视觉锚点：白兰树、全画幅、白兰花、花朵\n主体和环境运动：保持绘本式轻微动态，镜头节奏舒缓。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_8.jpg",
          "audio_8.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      },
      {
        "id": "generation_job_521e30a1da87",
        "sceneId": "story_09",
        "trackId": "story",
        "scene": "场景 09 · 白兰树送来香气",
        "track": "故事视频",
        "model": "Wan 2.7 I2V",
        "status": "待审看",
        "statusTone": "green",
        "statusGroup": "review",
        "progress": 100,
        "progressLabel": "完成",
        "next": "进入片段审看",
        "duration": "8 秒",
        "ratio": "9:16",
        "startedAt": "今天 10:36",
        "eta": "已完成",
        "image": "/assets/harness/white-champaca/story/image_9.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：这就是白兰树呀！它静静地站在夏夜里，不用鲜艳的颜色，只用风里的香气，就给木木送来了一个甜美的夜晚。\n分镜类型：故事结尾收束镜头，保持柔和稳定。\n视觉锚点：白兰树、全画幅、花朵\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "input": [
          "image_9.jpg",
          "audio_9.mp3",
          "Prompt v1",
          "TrackPlan 已绑定"
        ],
        "params": [
          "运动强度：中",
          "音频驱动：关闭",
          "prompt_extend：开启"
        ],
        "errorReason": "",
        "action": "去审看"
      }
    ],
    "reviewClips": [
      {
        "id": "clip_aa446a1c7432",
        "sceneId": "science_01",
        "trackId": "science",
        "scene": "场景 01 · 叶片结构",
        "track": "科普视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/white-champaca/science/image_1.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“白兰树”准确表达本页知识点：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白...\n分镜类型：科普开场建立镜头，清楚介绍主体和环境。\n视觉锚点：白兰树、叶子、花朵\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：从原始构图轻微推进，保留完整场景关系。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_1.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "知识点是否准确：叶片结构",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "细节是否没有变形或闪烁"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/white-champaca/science/image_1.jpg"
          }
        ]
      },
      {
        "id": "clip_e5bd02344e6a",
        "sceneId": "science_02",
        "trackId": "science",
        "scene": "场景 02 · 常绿大乔木特征",
        "track": "科普视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/white-champaca/science/image_2.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“白兰树”准确表达本页知识点：哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色的树叶...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：白兰树\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_2.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "知识点是否准确：常绿大乔木特征",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/white-champaca/science/image_2.jpg"
          }
        ]
      },
      {
        "id": "clip_03e7af9c2714",
        "sceneId": "science_03",
        "trackId": "science",
        "scene": "场景 03 · 叶片结构",
        "track": "科普视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/white-champaca/science/image_3.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“白兰树”准确表达本页知识点：走近抬头看，它的叶子又大又长，就像一把把翠绿色的芭蕉扇。夏天的时候，这些大叶子密密麻麻地挤在一起，为我们...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：白兰树、叶子\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_3.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "知识点是否准确：叶片结构",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "细节是否没有变形或闪烁"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/white-champaca/science/image_3.jpg"
          }
        ]
      },
      {
        "id": "clip_590b643c4d95",
        "sceneId": "science_04",
        "trackId": "science",
        "scene": "场景 04 · 叶片结构",
        "track": "科普视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/white-champaca/science/image_4.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“白兰树”准确表达本页知识点：躲在叶子里的白兰花终于露出来了！和圆圆的花朵不同，它的花瓣是雪白细长的，尖尖的，就像一支沾满了白色颜料的...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：白兰树、花朵\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_4.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "知识点是否准确：叶片结构",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "细节是否没有变形或闪烁"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/white-champaca/science/image_4.jpg"
          }
        ]
      },
      {
        "id": "clip_167adda934dc",
        "sceneId": "science_05",
        "trackId": "science",
        "scene": "场景 05 · 白兰花香气",
        "track": "科普视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/white-champaca/science/image_5.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“白兰树”准确表达本页知识点：为什么它会这么香呢？原来，白兰花的花瓣里藏着神奇的香气工厂，里面装满了挥发油。太阳一晒，这些精油小精灵就...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：白兰树\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_5.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "知识点是否准确：白兰花香气",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/white-champaca/science/image_5.jpg"
          }
        ]
      },
      {
        "id": "clip_f61a529e99db",
        "sceneId": "science_06",
        "trackId": "science",
        "scene": "场景 06 · 南方温暖环境",
        "track": "科普视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/white-champaca/science/image_6.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“白兰树”准确表达本页知识点：白兰树非常怕冷，它特别喜欢阳光充足和温暖的环境。所以在我国的广东、福建这些南方地区，它常常被种在路边当行...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：白兰树\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_6.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "知识点是否准确：南方温暖环境",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/white-champaca/science/image_6.jpg"
          }
        ]
      },
      {
        "id": "clip_1db0e7bfbf55",
        "sceneId": "science_07",
        "trackId": "science",
        "scene": "场景 07 · 白兰花用途",
        "track": "科普视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/white-champaca/science/image_7.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“白兰树”准确表达本页知识点：白兰花不仅好看好闻，还有很多奇妙的用处！人们会把还没完全开放的花苞采下来，用细线串成漂亮的花手环或者小胸...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：白兰树、白兰花\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_7.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "知识点是否准确：白兰花用途",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "细节是否没有变形或闪烁"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/white-champaca/science/image_7.jpg"
          }
        ]
      },
      {
        "id": "clip_2c8351d27a8c",
        "sceneId": "science_08",
        "trackId": "science",
        "scene": "场景 08 · 叶片结构",
        "track": "科普视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/white-champaca/science/image_8.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你闻到过一种像奶油和新鲜水果混合在一起的香气吗？在南方温暖的街道边，经常站着一位香气扑鼻的朋友，它就是白兰树！顺着香味，我们一起去找找它吧。 哇，白兰树长得可真高！它是一棵常绿大乔木，能长到四五层楼那么高呢。即使到了冬天，它也会穿着一身绿色...；轨道结构：建立白兰树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“白兰树”准确表达本页知识点：白兰树就像大自然送给我们的巨型香薰，不仅净化空气，还带给我们美好的心情。下次如果你在路边遇到了这棵会散发...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：白兰树、叶子、花朵\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_8.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "知识点是否准确：叶片结构",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "细节是否没有变形或闪烁"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/white-champaca/science/image_8.jpg"
          }
        ]
      },
      {
        "id": "clip_30fd3d7f5400",
        "sceneId": "story_01",
        "trackId": "story",
        "scene": "场景 01 · 闻到神秘香味",
        "track": "故事视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/white-champaca/story/image_1.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。\n分镜类型：故事开场建立镜头，呈现地点、气氛和角色关系。\n视觉锚点：白兰树、全画幅、森林\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：从原始构图轻微推进，保留完整场景关系。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_1.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "剧情动作是否清楚：闻到神秘香味",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/white-champaca/story/image_1.jpg"
          }
        ]
      },
      {
        "id": "clip_6b250f0e054b",
        "sceneId": "story_02",
        "trackId": "story",
        "scene": "场景 02 · 寻找香味来源",
        "track": "故事视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/white-champaca/story/image_2.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。\n分镜类型：故事角色行动镜头，用小幅动作表达剧情。\n视觉锚点：白兰树、全画幅、森林\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_2.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "剧情动作是否清楚：寻找香味来源",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/white-champaca/story/image_2.jpg"
          }
        ]
      },
      {
        "id": "clip_3cf9bf675244",
        "sceneId": "story_03",
        "trackId": "story",
        "scene": "场景 03 · 询问面包香味",
        "track": "故事视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/white-champaca/story/image_3.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：他一路小跑，来到了森林面包店，小熊师傅刚推开门。“小熊，是你烤了带有神奇香味的面包吗？”木木大声问。\n分镜类型：故事角色行动镜头，用小幅动作表达剧情。\n视觉锚点：白兰树、全画幅、森林、小熊\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_3.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "剧情动作是否清楚：询问面包香味",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/white-champaca/story/image_3.jpg"
          }
        ]
      },
      {
        "id": "clip_8723bc2b5580",
        "sceneId": "story_04",
        "trackId": "story",
        "scene": "场景 04 · 询问面包香味",
        "track": "故事视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/white-champaca/story/image_4.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：小熊仰起头闻了闻空气，摇摇头说：“这香味比麦子轻盈多啦，一定不是从我的烤炉里跑出来的。”\n分镜类型：故事角色行动镜头，用小幅动作表达剧情。\n视觉锚点：白兰树、全画幅、森林、小熊\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_4.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "剧情动作是否清楚：询问面包香味",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/white-champaca/story/image_4.jpg"
          }
        ]
      },
      {
        "id": "clip_f8950b906945",
        "sceneId": "story_05",
        "trackId": "story",
        "scene": "场景 05 · 寻找甜味办法",
        "track": "故事视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/white-champaca/story/image_5.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：木木继续往前跑，在草地上遇到正在花丛里忙碌的小蜜蜂。“小蜜蜂，是你们在酿造新口味的蜂蜜吗？”\n分镜类型：故事角色行动镜头，用小幅动作表达剧情。\n视觉锚点：白兰树、全画幅、森林\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_5.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "剧情动作是否清楚：寻找甜味办法",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/white-champaca/story/image_5.jpg"
          }
        ]
      },
      {
        "id": "clip_2db37f8518c4",
        "sceneId": "story_06",
        "trackId": "story",
        "scene": "场景 06 · 询问蜂蜜香味",
        "track": "故事视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/white-champaca/story/image_6.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：小蜜蜂飞舞着回答：“不是呀，我们的蜜带着浓浓的甜味，但这股香气却透着夏夜独有的清凉。”\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：白兰树、全画幅、森林\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_6.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "剧情动作是否清楚：询问蜂蜜香味",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/white-champaca/story/image_6.jpg"
          }
        ]
      },
      {
        "id": "clip_12646a21a232",
        "sceneId": "story_07",
        "trackId": "story",
        "scene": "场景 07 · 跟随香味前进",
        "track": "故事视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/white-champaca/story/image_7.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：木木索性闭上眼睛，只跟着微风的指引。香味越来越浓郁，最后，他停在了一棵高高的大树下。\n分镜类型：故事角色行动镜头，用小幅动作表达剧情。\n视觉锚点：白兰树、全画幅、树下\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_7.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "剧情动作是否清楚：跟随香味前进",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/white-champaca/story/image_7.jpg"
          }
        ]
      },
      {
        "id": "clip_2cb3b80f49a0",
        "sceneId": "story_08",
        "trackId": "story",
        "scene": "场景 08 · 发现白兰花",
        "track": "故事视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/white-champaca/story/image_8.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：木木睁大眼睛仔细看。原来，在密密麻麻的绿叶中间，躲着许多细长、洁白的小花。浓郁的香味正是从这里飘出来的！\n分镜类型：故事过渡镜头，平稳连接前后场景。\n视觉锚点：白兰树、全画幅、白兰花、花朵\n主体和环境运动：保持绘本式轻微动态，镜头节奏舒缓。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_8.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "剧情动作是否清楚：发现白兰花",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/white-champaca/story/image_8.jpg"
          }
        ]
      },
      {
        "id": "clip_52d20e583d41",
        "sceneId": "story_09",
        "trackId": "story",
        "scene": "场景 09 · 白兰树送来香气",
        "track": "故事视频",
        "status": "待审看",
        "tone": "yellow",
        "version": "V1",
        "versionCount": 1,
        "duration": "8 秒",
        "ratio": "9:16",
        "image": "/assets/harness/white-champaca/story/image_9.jpg",
        "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：夏天的傍晚，风渐渐凉快了。小狐狸木木正在森林里散步，突然，他的黑鼻头闻到了一股特别的香味。 这味道甜甜的，又很清凉，随着风飘在空气中。木木抽了抽鼻子，决定去找出这团神秘的香味到底从哪里来。 他一路小跑，来到了森林面包店，小熊师傅刚推开门。“...；轨道结构：建立白兰树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“白兰树”故事线，表现本页剧情：这就是白兰树呀！它静静地站在夏夜里，不用鲜艳的颜色，只用风里的香气，就给木木送来了一个甜美的夜晚。\n分镜类型：故事结尾收束镜头，保持柔和稳定。\n视觉锚点：白兰树、全画幅、花朵\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、柔和自然光、细腻画面、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "audio": "audio_9.mp3",
        "source": "Mock Video Provider · 今天 10:42",
        "checklist": [
          "剧情动作是否清楚：白兰树送来香气",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "versions": [
          {
            "label": "V1",
            "status": "当前",
            "image": "/assets/harness/white-champaca/story/image_9.jpg"
          }
        ]
      }
    ],
    "consistencyAssets": {
      "project": [
        {
          "id": "consistency_candidate_1fd2d114bdec",
          "type": "characters",
          "typeLabel": "角色 / 主体",
          "name": "白兰树",
          "summary": "9 个场景中出现，等待用户确认是否作为一致性资产。",
          "status": "候选",
          "tone": "yellow",
          "usage": "9 个场景",
          "source": "Harness 候选",
          "strength": "强约束候选",
          "image": "/assets/harness/white-champaca/science/image_1.jpg",
          "fixed": [
            "主体身份",
            "主要外观",
            "儿童绘本风格"
          ],
          "variable": [
            "轻微表情",
            "姿态小幅变化",
            "环境光线"
          ],
          "forbidden": [
            "不要改变身份",
            "不要新增主要角色",
            "不要写实化"
          ],
          "references": [
            "场景 01 · 叶片结构",
            "场景 02 · 常绿大乔木特征",
            "场景 03 · 叶片结构",
            "场景 04 · 叶片结构",
            "场景 05 · 白兰花香气",
            "场景 06 · 南方温暖环境",
            "场景 07 · 白兰花用途",
            "场景 08 · 叶片结构",
            "场景 01 · 闻到神秘香味",
            "场景 02 · 寻找香味来源",
            "场景 03 · 询问面包香味",
            "场景 04 · 询问面包香味",
            "场景 05 · 寻找甜味办法",
            "场景 06 · 询问蜂蜜香味",
            "场景 07 · 跟随香味前进",
            "场景 08 · 发现白兰花",
            "场景 09 · 白兰树送来香气"
          ],
          "promptPreview": "保持白兰树在相关场景中的身份、外观和风格连续，遵循本页输入图，不要擅自新增或改写主体。",
          "refs": [
            [
              "主参考",
              "/assets/harness/white-champaca/science/image_1.jpg"
            ],
            [
              "来源页",
              "/assets/harness/white-champaca/science/image_1.jpg"
            ],
            [
              "同风格",
              "/assets/harness/white-champaca/story/image_1.jpg"
            ]
          ]
        },
        {
          "id": "consistency_candidate_c805190ca92c",
          "type": "characters",
          "typeLabel": "角色 / 主体",
          "name": "White Champaca",
          "summary": "9 个场景中出现，等待用户确认是否作为一致性资产。",
          "status": "候选",
          "tone": "yellow",
          "usage": "9 个场景",
          "source": "Harness 候选",
          "strength": "普通候选",
          "image": "/assets/harness/white-champaca/science/image_1.jpg",
          "fixed": [
            "主体身份",
            "主要外观",
            "儿童绘本风格"
          ],
          "variable": [
            "轻微表情",
            "姿态小幅变化",
            "环境光线"
          ],
          "forbidden": [
            "不要改变身份",
            "不要新增主要角色",
            "不要写实化"
          ],
          "references": [
            "场景 01 · 叶片结构",
            "场景 02 · 常绿大乔木特征",
            "场景 03 · 叶片结构",
            "场景 04 · 叶片结构",
            "场景 05 · 白兰花香气",
            "场景 06 · 南方温暖环境",
            "场景 07 · 白兰花用途",
            "场景 08 · 叶片结构",
            "场景 01 · 闻到神秘香味",
            "场景 02 · 寻找香味来源",
            "场景 03 · 询问面包香味",
            "场景 04 · 询问面包香味",
            "场景 05 · 寻找甜味办法",
            "场景 06 · 询问蜂蜜香味",
            "场景 07 · 跟随香味前进",
            "场景 08 · 发现白兰花",
            "场景 09 · 白兰树送来香气"
          ],
          "promptPreview": "保持White Champaca在相关场景中的身份、外观和风格连续，遵循本页输入图，不要擅自新增或改写主体。",
          "refs": [
            [
              "主参考",
              "/assets/harness/white-champaca/science/image_1.jpg"
            ],
            [
              "来源页",
              "/assets/harness/white-champaca/science/image_1.jpg"
            ],
            [
              "同风格",
              "/assets/harness/white-champaca/story/image_1.jpg"
            ]
          ]
        },
        {
          "id": "consistency_candidate_2e81958de8d7",
          "type": "characters",
          "typeLabel": "角色 / 主体",
          "name": "白兰花",
          "summary": "9 个场景中出现，等待用户确认是否作为一致性资产。",
          "status": "候选",
          "tone": "yellow",
          "usage": "9 个场景",
          "source": "Harness 候选",
          "strength": "普通候选",
          "image": "/assets/harness/white-champaca/science/image_1.jpg",
          "fixed": [
            "主体身份",
            "主要外观",
            "儿童绘本风格"
          ],
          "variable": [
            "轻微表情",
            "姿态小幅变化",
            "环境光线"
          ],
          "forbidden": [
            "不要改变身份",
            "不要新增主要角色",
            "不要写实化"
          ],
          "references": [
            "场景 01 · 叶片结构",
            "场景 02 · 常绿大乔木特征",
            "场景 03 · 叶片结构",
            "场景 04 · 叶片结构",
            "场景 05 · 白兰花香气",
            "场景 06 · 南方温暖环境",
            "场景 07 · 白兰花用途",
            "场景 08 · 叶片结构",
            "场景 07 · 跟随香味前进",
            "场景 08 · 发现白兰花",
            "场景 09 · 白兰树送来香气"
          ],
          "promptPreview": "保持白兰花在相关场景中的身份、外观和风格连续，遵循本页输入图，不要擅自新增或改写主体。",
          "refs": [
            [
              "主参考",
              "/assets/harness/white-champaca/science/image_1.jpg"
            ],
            [
              "来源页",
              "/assets/harness/white-champaca/science/image_1.jpg"
            ],
            [
              "同风格",
              "/assets/harness/white-champaca/story/image_1.jpg"
            ]
          ]
        },
        {
          "id": "consistency_candidate_11f74bef2d2b",
          "type": "characters",
          "typeLabel": "角色 / 主体",
          "name": "男孩",
          "summary": "7 个场景中出现，等待用户确认是否作为一致性资产。",
          "status": "候选",
          "tone": "yellow",
          "usage": "7 个场景",
          "source": "Harness 候选",
          "strength": "普通候选",
          "image": "/assets/harness/white-champaca/science/image_1.jpg",
          "fixed": [
            "主体身份",
            "主要外观",
            "儿童绘本风格"
          ],
          "variable": [
            "轻微表情",
            "姿态小幅变化",
            "环境光线"
          ],
          "forbidden": [
            "不要改变身份",
            "不要新增主要角色",
            "不要写实化"
          ],
          "references": [
            "场景 01 · 叶片结构",
            "场景 02 · 常绿大乔木特征",
            "场景 03 · 叶片结构",
            "场景 04 · 叶片结构",
            "场景 06 · 南方温暖环境",
            "场景 07 · 白兰花用途",
            "场景 08 · 叶片结构"
          ],
          "promptPreview": "保持男孩在相关场景中的身份、外观和风格连续，遵循本页输入图，不要擅自新增或改写主体。",
          "refs": [
            [
              "主参考",
              "/assets/harness/white-champaca/science/image_1.jpg"
            ],
            [
              "来源页",
              "/assets/harness/white-champaca/science/image_1.jpg"
            ],
            [
              "同风格",
              "/assets/harness/white-champaca/story/image_1.jpg"
            ]
          ]
        },
        {
          "id": "consistency_candidate_55da5d016279",
          "type": "characters",
          "typeLabel": "角色 / 主体",
          "name": "小熊",
          "summary": "2 个场景中出现，等待用户确认是否作为一致性资产。",
          "status": "候选",
          "tone": "yellow",
          "usage": "2 个场景",
          "source": "Harness 候选",
          "strength": "普通候选",
          "image": "/assets/harness/white-champaca/story/image_3.jpg",
          "fixed": [
            "主体身份",
            "主要外观",
            "儿童绘本风格"
          ],
          "variable": [
            "轻微表情",
            "姿态小幅变化",
            "环境光线"
          ],
          "forbidden": [
            "不要改变身份",
            "不要新增主要角色",
            "不要写实化"
          ],
          "references": [
            "场景 03 · 询问面包香味",
            "场景 04 · 询问面包香味"
          ],
          "promptPreview": "保持小熊在相关场景中的身份、外观和风格连续，遵循本页输入图，不要擅自新增或改写主体。",
          "refs": [
            [
              "主参考",
              "/assets/harness/white-champaca/story/image_3.jpg"
            ],
            [
              "来源页",
              "/assets/harness/white-champaca/story/image_3.jpg"
            ],
            [
              "同风格",
              "/assets/harness/white-champaca/story/image_1.jpg"
            ]
          ]
        },
        {
          "id": "white-champaca_style_asset",
          "type": "styles",
          "typeLabel": "风格",
          "name": "白兰树儿童绘本风格",
          "summary": "由全项目图片和 imagePrompt 归纳，保持全书统一风格。",
          "status": "候选",
          "tone": "yellow",
          "usage": "17 个场景",
          "source": "ProjectStyleProfile",
          "strength": "项目级候选",
          "image": "/assets/harness/white-champaca/science/image_1.jpg",
          "fixed": [
            "儿童绘本插画",
            "自然光",
            "柔和但清晰的色彩"
          ],
          "variable": [
            "局部季节",
            "镜头距离",
            "轻微环境动态"
          ],
          "forbidden": [
            "不要写实摄影",
            "不要暗黑恐怖",
            "不要风格突变"
          ],
          "references": [
            "全项目"
          ],
          "promptPreview": "保持全书儿童绘本插画风格、自然光和柔和色彩，不要切换到写实摄影。",
          "refs": [
            [
              "科普风格",
              "/assets/harness/white-champaca/science/image_1.jpg"
            ],
            [
              "故事风格",
              "/assets/harness/white-champaca/story/image_1.jpg"
            ],
            [
              "细节页",
              "/assets/harness/white-champaca/science/image_4.jpg"
            ]
          ]
        },
        {
          "id": "white-champaca_rule_asset",
          "type": "rules",
          "typeLabel": "约束规则",
          "name": "图生视频来源保真",
          "summary": "每页完整绘本图是主视觉事实源，禁止重绘成新画面。",
          "status": "已确认",
          "tone": "green",
          "usage": "17 个场景",
          "source": "PromptPolicy",
          "strength": "强约束",
          "image": "/assets/harness/white-champaca/science/image_1.jpg",
          "fixed": [
            "保持构图",
            "保持主体外观",
            "保持场景结构"
          ],
          "variable": [
            "轻微镜头推进",
            "树叶光线微动",
            "角色小幅动作"
          ],
          "forbidden": [
            "新增主角",
            "改变场景",
            "生成文字水印"
          ],
          "references": [
            "全部 PromptDraft"
          ],
          "promptPreview": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。",
          "refs": [
            [
              "主参考",
              "/assets/harness/white-champaca/science/image_1.jpg"
            ],
            [
              "故事页",
              "/assets/harness/white-champaca/story/image_1.jpg"
            ],
            [
              "细节页",
              "/assets/harness/white-champaca/science/image_6.jpg"
            ]
          ]
        }
      ],
      "global": [
        {
          "id": "global_picturebook_style",
          "type": "styles",
          "typeLabel": "风格",
          "name": "全局儿童绘本风格母版",
          "summary": "由全项目图片和 imagePrompt 归纳，保持全书统一风格。",
          "status": "全局母版",
          "tone": "blue",
          "usage": "可复用",
          "source": "全局资产库",
          "strength": "项目级候选",
          "image": "/assets/harness/white-champaca/science/image_1.jpg",
          "fixed": [
            "儿童绘本插画",
            "自然光",
            "柔和但清晰的色彩"
          ],
          "variable": [
            "局部季节",
            "镜头距离",
            "轻微环境动态"
          ],
          "forbidden": [
            "不要写实摄影",
            "不要暗黑恐怖",
            "不要风格突变"
          ],
          "references": [
            "全项目"
          ],
          "promptPreview": "保持全书儿童绘本插画风格、自然光和柔和色彩，不要切换到写实摄影。",
          "refs": [
            [
              "科普风格",
              "/assets/harness/white-champaca/science/image_1.jpg"
            ],
            [
              "故事风格",
              "/assets/harness/white-champaca/story/image_1.jpg"
            ],
            [
              "细节页",
              "/assets/harness/white-champaca/science/image_4.jpg"
            ]
          ]
        }
      ]
    },
    "consistencyAssetTypes": [
      {
        "id": "characters",
        "icon": "attribution",
        "label": "角色 / 主体",
        "projectCount": 5,
        "globalCount": 0
      },
      {
        "id": "locations",
        "icon": "landscape",
        "label": "场景 / 地点",
        "projectCount": 0,
        "globalCount": 0
      },
      {
        "id": "styles",
        "icon": "palette",
        "label": "风格",
        "projectCount": 1,
        "globalCount": 1
      },
      {
        "id": "props",
        "icon": "category",
        "label": "道具",
        "projectCount": 0,
        "globalCount": 0
      },
      {
        "id": "rules",
        "icon": "rule",
        "label": "约束规则",
        "projectCount": 1,
        "globalCount": 0
      }
    ],
    "defaultConsistencyAssetId": "consistency_candidate_1fd2d114bdec",
    "overviewData": {
      "title": "白兰树绘本视频",
      "type": "绘本视频化",
      "ratio": "9:16",
      "sceneCount": 17,
      "summaryTiles": [
        {
          "label": "项目阶段",
          "value": "片段审看",
          "note": "17 个 Mock 片段等待确认"
        },
        {
          "label": "素材完整度",
          "value": "100%",
          "note": "17 图 + 17 音频已绑定"
        },
        {
          "label": "Prompt 确认",
          "value": "17/17",
          "note": "由 Harness 生成并模拟确认"
        },
        {
          "label": "导出状态",
          "value": "未就绪",
          "note": "等待审看通过后导出"
        }
      ],
      "workflowSteps": [
        {
          "icon": "drive_folder_upload",
          "label": "导入分析",
          "state": "已完成",
          "tone": "green"
        },
        {
          "icon": "perm_media",
          "label": "素材核验",
          "state": "已完成",
          "tone": "green"
        },
        {
          "icon": "hub",
          "label": "一致性确认",
          "state": "需确认",
          "tone": "yellow"
        },
        {
          "icon": "view_timeline",
          "label": "分镜 Prompt",
          "state": "17/17",
          "tone": "green"
        },
        {
          "icon": "auto_awesome_motion",
          "label": "生成队列",
          "state": "Mock 完成",
          "tone": "green"
        },
        {
          "icon": "rate_review",
          "label": "片段审看",
          "state": "当前阶段",
          "tone": "yellow"
        },
        {
          "icon": "download",
          "label": "成片导出",
          "state": "未就绪",
          "tone": "gray"
        }
      ],
      "overviewTracks": [
        {
          "id": "science",
          "label": "科普视频",
          "status": "待审看",
          "tone": "yellow",
          "image": "/assets/harness/white-champaca/science/image_1.jpg",
          "note": "8 个科普片段已由 Mock Provider 生成，等待审看采用。",
          "action": "去审看",
          "handlerKey": "review",
          "metrics": [
            [
              "场景",
              "8"
            ],
            [
              "素材",
              "8/8"
            ],
            [
              "音频",
              "8/8"
            ],
            [
              "Prompt",
              "8/8"
            ],
            [
              "片段",
              "8/8"
            ],
            [
              "通过",
              "0/8"
            ]
          ]
        },
        {
          "id": "story",
          "label": "故事视频",
          "status": "待审看",
          "tone": "yellow",
          "image": "/assets/harness/white-champaca/story/image_1.jpg",
          "note": "9 个故事片段已由 Mock Provider 生成，等待审看采用。",
          "action": "去审看",
          "handlerKey": "review",
          "metrics": [
            [
              "场景",
              "9"
            ],
            [
              "素材",
              "9/9"
            ],
            [
              "音频",
              "9/9"
            ],
            [
              "Prompt",
              "9/9"
            ],
            [
              "片段",
              "9/9"
            ],
            [
              "通过",
              "0/9"
            ]
          ]
        }
      ],
      "blockers": [
        {
          "icon": "rate_review",
          "title": "审看 17 个片段",
          "detail": "Mock 生成已完成，需要选择可采用版本。",
          "target": "片段审看",
          "tone": "blue",
          "handlerKey": "review"
        },
        {
          "icon": "hub",
          "title": "确认 7 个一致性候选",
          "detail": "跨页主体和风格候选需要用户确认后再进入真实生成。",
          "target": "一致性资产",
          "tone": "yellow",
          "handlerKey": "consistency"
        },
        {
          "icon": "download",
          "title": "导出前通过片段",
          "detail": "Track 导出只读取审看通过的 Clip。",
          "target": "成片导出",
          "tone": "gray",
          "handlerKey": "export"
        }
      ],
      "activities": [
        [
          "drive_folder_upload",
          "样例包导入",
          "今天 10:36",
          "白兰树 manifest/content 已解析为 17 个 Scene。"
        ],
        [
          "account_tree",
          "TrackPromptPlan 生成",
          "今天 10:36",
          "科普和故事轨道已分别生成轨道理解计划。"
        ],
        [
          "article",
          "PromptDraft 生成",
          "今天 10:36",
          "17 个 SceneContext 已编译为 PromptDraft。"
        ],
        [
          "movie",
          "Mock ClipCandidate",
          "今天 10:36",
          "17 个 Mock 视频任务已创建并进入待审看。"
        ]
      ]
    }
  }
};

export const harnessProjects = [
  {
    "id": "hawthorn",
    "title": "山楂树绘本视频",
    "type": "绘本视频化",
    "ratio": "9:16",
    "status": "待审看",
    "statusTone": "yellow",
    "tracks": 2,
    "scenes": 17,
    "clips": "17/17",
    "updated": "今天 10:42",
    "cover": "/assets/harness/hawthorn/story/image_1.jpg",
    "progressLabel": "17/17 Mock 片段",
    "nextAction": "审看山楂树样例的 Mock 片段，并确认分镜理解是否准确。",
    "nextTarget": "review",
    "blockers": 8,
    "trackProgress": [
      [
        "科普",
        "8/8"
      ],
      [
        "故事",
        "9/9"
      ]
    ]
  },
  {
    "id": "white-champaca",
    "title": "白兰树绘本视频",
    "type": "绘本视频化",
    "ratio": "9:16",
    "status": "待审看",
    "statusTone": "yellow",
    "tracks": 2,
    "scenes": 17,
    "clips": "17/17",
    "updated": "今天 10:36",
    "cover": "/assets/harness/white-champaca/story/image_1.jpg",
    "progressLabel": "17/17 Mock 片段",
    "nextAction": "审看白兰树样例的 Mock 片段，并确认分镜理解是否准确。",
    "nextTarget": "review",
    "blockers": 7,
    "trackProgress": [
      [
        "科普",
        "8/8"
      ],
      [
        "故事",
        "9/9"
      ]
    ]
  }
];

export const harnessTracks = {
  "science": {
    "label": "科普视频",
    "summary": "科普视频已生成轨道理解计划：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...",
    "trackPromptPlan": {
      "id": "track_prompt_plan_166243e25fd1",
      "modelUsed": "mock-text-provider",
      "generatedBy": "mockTextProvider",
      "summary": "你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...",
      "arc": [
        "建立山楂树的整体认识",
        "按页观察外形、结构、环境或变化",
        "用稳定镜头突出知识点",
        "收束为清晰、可信的科普表达"
      ],
      "warnings": [
        "MockTextProvider 仅用于 Harness/开发测试；正式 PromptDraft 必须由 TextModelProvider 生成。"
      ],
      "consistencyHints": [
        "山楂树",
        "山楂树主体连续",
        "保持全书儿童绘本插画风格",
        "跨页重复角色或地点需用户确认后再锁定"
      ]
    },
    "stats": [
      [
        "素材",
        "8/8"
      ],
      [
        "提示词",
        "8/8"
      ],
      [
        "片段",
        "8/8"
      ],
      [
        "通过",
        "0/8"
      ]
    ],
    "assetSummary": {
      "imageCount": 8,
      "audioCount": 8,
      "textCount": 8,
      "promptCount": 8,
      "consistencyRefs": 6
    },
    "consistencySummary": "山楂树 / Hawthorn / 山楂果",
    "locationSummary": "自然环境 / 局部细节",
    "scenes": [
      {
        "id": "science_01",
        "sourceSceneId": "scene_18d5619897d8",
        "number": "01",
        "title": "冰糖葫芦从哪里来",
        "summary": "讲清冰糖葫芦从哪里来，并保持本页植物科普信息准确。",
        "text": "你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。",
        "imagePrompt": "山楂树，Hawthorn，Crataegus pinnatifida，棕褐色的树干，树冠繁茂，枝头挂满一簇簇红彤彤的圆形小果子。娇小的红松鼠果果站在树下的草地上，脖子围着绿色小树叶，兴奋地挥动前爪，向镜头展示这棵高大的山楂树。背景是蓝天白云和明媚的阳光。",
        "sourceTextSummary": "你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物...",
        "visualBrief": "山楂树、树下、红松鼠果果",
        "knowledgePoint": "冰糖葫芦从哪里来",
        "storyBeat": null,
        "shotGoal": "用主体介绍镜头把“冰糖葫芦从哪里来”转成稳定、清楚的图生视频片段。",
        "reviewFocus": [
          "知识点是否准确：冰糖葫芦从哪里来",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "visualAnchors": [
          "山楂树",
          "树下",
          "红松鼠果果"
        ],
        "riskNotes": [
          "保持输入图事实，不新增主要角色"
        ],
        "durationPlan": {
          "narrationDurationSeconds": null,
          "targetClipDurationSeconds": 8,
          "strategy": "default_scene_duration_until_audio_probe",
          "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
        },
        "status": "待审看",
        "statusTone": "yellow",
        "duration": 8,
        "image": "/assets/harness/hawthorn/science/image_1.jpg",
        "intent": "围绕“山楂树”准确表达本页知识点：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物...",
        "motion": "围绕本页知识点做极轻微细节动态，保持结构准确。",
        "camera": "从原始构图轻微推进，保留完整场景关系。",
        "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
        "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptBlocks": [
          {
            "id": "source_fidelity",
            "label": "来源保真",
            "icon": "image_search",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
          },
          {
            "id": "track_context",
            "label": "轨道上下文",
            "icon": "account_tree",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。"
          },
          {
            "id": "intent",
            "label": "镜头意图",
            "icon": "fact_check",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "围绕“山楂树”准确表达本页知识点：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物..."
          },
          {
            "id": "scene_type",
            "label": "分镜类型",
            "icon": "view_timeline",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "科普开场建立镜头，清楚介绍主体和环境。"
          },
          {
            "id": "visual_anchors",
            "label": "视觉锚点",
            "icon": "center_focus_strong",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "山楂树、树下、红松鼠果果"
          },
          {
            "id": "subject_motion",
            "label": "主体运动",
            "icon": "directions_run",
            "blockType": "subjectMotion",
            "required": true,
            "editable": true,
            "text": "围绕本页知识点做极轻微细节动态，保持结构准确。"
          },
          {
            "id": "camera_motion",
            "label": "镜头运动",
            "icon": "videocam",
            "blockType": "cameraMotion",
            "required": true,
            "editable": true,
            "text": "从原始构图轻微推进，保留完整场景关系。"
          },
          {
            "id": "style_continuity",
            "label": "风格一致",
            "icon": "palette",
            "blockType": "style",
            "required": true,
            "editable": true,
            "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
          },
          {
            "id": "asset_continuity",
            "label": "资产一致",
            "icon": "hub",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
          },
          {
            "id": "audio_sync",
            "label": "音频节奏",
            "icon": "graphic_eq",
            "blockType": "audioSync",
            "required": true,
            "editable": true,
            "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
          },
          {
            "id": "negative_rules",
            "label": "避免事项",
            "icon": "block",
            "blockType": "negative",
            "required": true,
            "editable": true,
            "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
          }
        ],
        "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物...\n分镜类型：科普开场建立镜头，清楚介绍主体和环境。\n视觉锚点：山楂树、树下、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：从原始构图轻微推进，保留完整场景关系。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptDraftId": "prompt_draft_90537f5ce3f8",
        "promptGeneratedBy": "mockTextProvider",
        "trackPromptPlanId": "track_prompt_plan_166243e25fd1",
        "sceneType": "主体介绍",
        "sceneTypeId": "science_establishing",
        "sceneTypeLabel": "主体介绍",
        "imageFile": "image_1.jpg",
        "audioFile": "audio_1.mp3"
      },
      {
        "id": "science_02",
        "sourceSceneId": "scene_d079bb881fe6",
        "number": "02",
        "title": "北方耐寒环境",
        "summary": "讲清北方耐寒环境，并保持本页植物科普信息准确。",
        "text": "山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因为北方分明的四季变化，反而能让它的果实积攒更多香甜的养分。",
        "imagePrompt": "山楂树全景，Hawthorn，深棕色的树干粗壮结实，枝条上挂着鲜红的果实，画面下半部分展示泥土剖面，粗壮的树根深深扎进坚硬的深褐色泥土中。画面上方有几片落叶在寒冷的大风中横向飞舞，背景是北方初冬萧瑟却广阔的风景，展现出山楂树不怕冷、坚韧生长的姿态。",
        "sourceTextSummary": "山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的...",
        "visualBrief": "山楂树、果实",
        "knowledgePoint": "北方耐寒环境",
        "storyBeat": null,
        "shotGoal": "用细节特写镜头把“北方耐寒环境”转成稳定、清楚的图生视频片段。",
        "reviewFocus": [
          "知识点是否准确：北方耐寒环境",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定"
        ],
        "visualAnchors": [
          "山楂树",
          "果实"
        ],
        "riskNotes": [
          "保持输入图事实，不新增主要角色"
        ],
        "durationPlan": {
          "narrationDurationSeconds": null,
          "targetClipDurationSeconds": 8,
          "strategy": "default_scene_duration_until_audio_probe",
          "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
        },
        "status": "待审看",
        "statusTone": "yellow",
        "duration": 8,
        "image": "/assets/harness/hawthorn/science/image_2.jpg",
        "intent": "围绕“山楂树”准确表达本页知识点：山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的...",
        "motion": "围绕本页知识点做极轻微细节动态，保持结构准确。",
        "camera": "缓慢推近到细节，镜头稳定，不旋转。",
        "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
        "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptBlocks": [
          {
            "id": "source_fidelity",
            "label": "来源保真",
            "icon": "image_search",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
          },
          {
            "id": "track_context",
            "label": "轨道上下文",
            "icon": "account_tree",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。"
          },
          {
            "id": "intent",
            "label": "镜头意图",
            "icon": "fact_check",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "围绕“山楂树”准确表达本页知识点：山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的..."
          },
          {
            "id": "scene_type",
            "label": "分镜类型",
            "icon": "view_timeline",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "科普细节特写，缓慢呈现局部结构。"
          },
          {
            "id": "visual_anchors",
            "label": "视觉锚点",
            "icon": "center_focus_strong",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "山楂树、果实"
          },
          {
            "id": "subject_motion",
            "label": "主体运动",
            "icon": "directions_run",
            "blockType": "subjectMotion",
            "required": true,
            "editable": true,
            "text": "围绕本页知识点做极轻微细节动态，保持结构准确。"
          },
          {
            "id": "camera_motion",
            "label": "镜头运动",
            "icon": "videocam",
            "blockType": "cameraMotion",
            "required": true,
            "editable": true,
            "text": "缓慢推近到细节，镜头稳定，不旋转。"
          },
          {
            "id": "style_continuity",
            "label": "风格一致",
            "icon": "palette",
            "blockType": "style",
            "required": true,
            "editable": true,
            "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
          },
          {
            "id": "asset_continuity",
            "label": "资产一致",
            "icon": "hub",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
          },
          {
            "id": "audio_sync",
            "label": "音频节奏",
            "icon": "graphic_eq",
            "blockType": "audioSync",
            "required": true,
            "editable": true,
            "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
          },
          {
            "id": "negative_rules",
            "label": "避免事项",
            "icon": "block",
            "blockType": "negative",
            "required": true,
            "editable": true,
            "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
          }
        ],
        "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、果实\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptDraftId": "prompt_draft_1a96fa67b23f",
        "promptGeneratedBy": "mockTextProvider",
        "trackPromptPlanId": "track_prompt_plan_166243e25fd1",
        "sceneType": "细节特写",
        "sceneTypeId": "science_close_up",
        "sceneTypeLabel": "细节特写",
        "imageFile": "image_2.jpg",
        "audioFile": "audio_2.mp3"
      },
      {
        "id": "science_03",
        "sourceSceneId": "scene_a6c6e6f368b9",
        "number": "03",
        "title": "枝条小刺与叶片结构",
        "summary": "讲清枝条小刺与叶片结构，并保持本页植物科普信息准确。",
        "text": "如果你凑近观察山楂树的树枝，一定要小心哦！它的枝条上长着尖尖的小刺。这些刺就像它拿在手里的防身武器，可以保护自己不被调皮的大型动物啃咬。你再看看它的叶子，边缘是不是像被小剪刀剪出了一个个深深的口子？",
        "imagePrompt": "山楂树的树枝特写，Hawthorn branch，灰褐色的枝条上长着坚硬尖锐的小刺，旁边长着深绿色的叶子，叶子边缘有像被小剪刀剪出的深深裂口（羽状深裂）。娇小的红松鼠果果蹲在旁边的粗树枝上，脖子围着绿色小树叶，小心翼翼地探出头，好奇地盯着枝条上尖尖的小刺看，表情专注。",
        "sourceTextSummary": "如果你凑近观察山楂树的树枝，一定要小心哦！它的枝条上长着尖尖的小刺。这些刺就像它拿在手里的防身武器，可以...",
        "visualBrief": "山楂树、叶子、红松鼠果果",
        "knowledgePoint": "枝条小刺与叶片结构",
        "storyBeat": null,
        "shotGoal": "用细节特写镜头把“枝条小刺与叶片结构”转成稳定、清楚的图生视频片段。",
        "reviewFocus": [
          "知识点是否准确：枝条小刺与叶片结构",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "visualAnchors": [
          "山楂树",
          "叶子",
          "红松鼠果果"
        ],
        "riskNotes": [
          "保持输入图事实，不新增主要角色",
          "特写镜头需避免主体变形和边缘闪烁"
        ],
        "durationPlan": {
          "narrationDurationSeconds": null,
          "targetClipDurationSeconds": 8,
          "strategy": "default_scene_duration_until_audio_probe",
          "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
        },
        "status": "待审看",
        "statusTone": "yellow",
        "duration": 8,
        "image": "/assets/harness/hawthorn/science/image_3.jpg",
        "intent": "围绕“山楂树”准确表达本页知识点：如果你凑近观察山楂树的树枝，一定要小心哦！它的枝条上长着尖尖的小刺。这些刺就像它拿在手里的防身武器，可以...",
        "motion": "围绕本页知识点做极轻微细节动态，保持结构准确。",
        "camera": "缓慢推近到细节，镜头稳定，不旋转。",
        "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
        "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptBlocks": [
          {
            "id": "source_fidelity",
            "label": "来源保真",
            "icon": "image_search",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
          },
          {
            "id": "track_context",
            "label": "轨道上下文",
            "icon": "account_tree",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。"
          },
          {
            "id": "intent",
            "label": "镜头意图",
            "icon": "fact_check",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "围绕“山楂树”准确表达本页知识点：如果你凑近观察山楂树的树枝，一定要小心哦！它的枝条上长着尖尖的小刺。这些刺就像它拿在手里的防身武器，可以..."
          },
          {
            "id": "scene_type",
            "label": "分镜类型",
            "icon": "view_timeline",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "科普细节特写，缓慢呈现局部结构。"
          },
          {
            "id": "visual_anchors",
            "label": "视觉锚点",
            "icon": "center_focus_strong",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "山楂树、叶子、红松鼠果果"
          },
          {
            "id": "subject_motion",
            "label": "主体运动",
            "icon": "directions_run",
            "blockType": "subjectMotion",
            "required": true,
            "editable": true,
            "text": "围绕本页知识点做极轻微细节动态，保持结构准确。"
          },
          {
            "id": "camera_motion",
            "label": "镜头运动",
            "icon": "videocam",
            "blockType": "cameraMotion",
            "required": true,
            "editable": true,
            "text": "缓慢推近到细节，镜头稳定，不旋转。"
          },
          {
            "id": "style_continuity",
            "label": "风格一致",
            "icon": "palette",
            "blockType": "style",
            "required": true,
            "editable": true,
            "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
          },
          {
            "id": "asset_continuity",
            "label": "资产一致",
            "icon": "hub",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
          },
          {
            "id": "audio_sync",
            "label": "音频节奏",
            "icon": "graphic_eq",
            "blockType": "audioSync",
            "required": true,
            "editable": true,
            "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
          },
          {
            "id": "negative_rules",
            "label": "避免事项",
            "icon": "block",
            "blockType": "negative",
            "required": true,
            "editable": true,
            "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
          }
        ],
        "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：如果你凑近观察山楂树的树枝，一定要小心哦！它的枝条上长着尖尖的小刺。这些刺就像它拿在手里的防身武器，可以...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、叶子、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptDraftId": "prompt_draft_deafba7eceec",
        "promptGeneratedBy": "mockTextProvider",
        "trackPromptPlanId": "track_prompt_plan_166243e25fd1",
        "sceneType": "细节特写",
        "sceneTypeId": "science_close_up",
        "sceneTypeLabel": "细节特写",
        "imageFile": "image_3.jpg",
        "audioFile": "audio_3.mp3"
      },
      {
        "id": "science_04",
        "sourceSceneId": "scene_21117624df6a",
        "number": "04",
        "title": "春天开花与授粉",
        "summary": "讲清春天开花与授粉，并保持本页植物科普信息准确。",
        "text": "到了温暖的春天，山楂树会开出一簇簇雪白的小花。不过，如果你凑过去闻一闻，会发现它并没有浓郁的香气，反而有一股淡淡的特殊味道。这可是它专门用来吸引特定昆虫来帮它传授花粉的绝招呢。",
        "imagePrompt": "山楂树的花朵特写，Hawthorn flowers，一簇簇雪白色的五瓣小花紧凑地开在枝头，花蕊带有淡淡的黄色和红色，周围是嫩绿的新叶，几只小蜜蜂在花朵周围飞舞。娇小的红松鼠果果踮起脚尖，前爪搭在树枝上，闭着大大的眼睛，小鼻子凑近一朵白花轻轻嗅着，表情显得有些意外。",
        "sourceTextSummary": "到了温暖的春天，山楂树会开出一簇簇雪白的小花。不过，如果你凑过去闻一闻，会发现它并没有浓郁的香气，反而有...",
        "visualBrief": "山楂树、花朵、红松鼠果果",
        "knowledgePoint": "春天开花与授粉",
        "storyBeat": null,
        "shotGoal": "用细节特写镜头把“春天开花与授粉”转成稳定、清楚的图生视频片段。",
        "reviewFocus": [
          "知识点是否准确：春天开花与授粉",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "visualAnchors": [
          "山楂树",
          "花朵",
          "红松鼠果果"
        ],
        "riskNotes": [
          "保持输入图事实，不新增主要角色",
          "特写镜头需避免主体变形和边缘闪烁"
        ],
        "durationPlan": {
          "narrationDurationSeconds": null,
          "targetClipDurationSeconds": 8,
          "strategy": "default_scene_duration_until_audio_probe",
          "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
        },
        "status": "待审看",
        "statusTone": "yellow",
        "duration": 8,
        "image": "/assets/harness/hawthorn/science/image_4.jpg",
        "intent": "围绕“山楂树”准确表达本页知识点：到了温暖的春天，山楂树会开出一簇簇雪白的小花。不过，如果你凑过去闻一闻，会发现它并没有浓郁的香气，反而有...",
        "motion": "围绕本页知识点做极轻微细节动态，保持结构准确。",
        "camera": "缓慢推近到细节，镜头稳定，不旋转。",
        "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
        "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptBlocks": [
          {
            "id": "source_fidelity",
            "label": "来源保真",
            "icon": "image_search",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
          },
          {
            "id": "track_context",
            "label": "轨道上下文",
            "icon": "account_tree",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。"
          },
          {
            "id": "intent",
            "label": "镜头意图",
            "icon": "fact_check",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "围绕“山楂树”准确表达本页知识点：到了温暖的春天，山楂树会开出一簇簇雪白的小花。不过，如果你凑过去闻一闻，会发现它并没有浓郁的香气，反而有..."
          },
          {
            "id": "scene_type",
            "label": "分镜类型",
            "icon": "view_timeline",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "科普细节特写，缓慢呈现局部结构。"
          },
          {
            "id": "visual_anchors",
            "label": "视觉锚点",
            "icon": "center_focus_strong",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "山楂树、花朵、红松鼠果果"
          },
          {
            "id": "subject_motion",
            "label": "主体运动",
            "icon": "directions_run",
            "blockType": "subjectMotion",
            "required": true,
            "editable": true,
            "text": "围绕本页知识点做极轻微细节动态，保持结构准确。"
          },
          {
            "id": "camera_motion",
            "label": "镜头运动",
            "icon": "videocam",
            "blockType": "cameraMotion",
            "required": true,
            "editable": true,
            "text": "缓慢推近到细节，镜头稳定，不旋转。"
          },
          {
            "id": "style_continuity",
            "label": "风格一致",
            "icon": "palette",
            "blockType": "style",
            "required": true,
            "editable": true,
            "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
          },
          {
            "id": "asset_continuity",
            "label": "资产一致",
            "icon": "hub",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
          },
          {
            "id": "audio_sync",
            "label": "音频节奏",
            "icon": "graphic_eq",
            "blockType": "audioSync",
            "required": true,
            "editable": true,
            "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
          },
          {
            "id": "negative_rules",
            "label": "避免事项",
            "icon": "block",
            "blockType": "negative",
            "required": true,
            "editable": true,
            "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
          }
        ],
        "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：到了温暖的春天，山楂树会开出一簇簇雪白的小花。不过，如果你凑过去闻一闻，会发现它并没有浓郁的香气，反而有...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、花朵、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptDraftId": "prompt_draft_f635fc64d25e",
        "promptGeneratedBy": "mockTextProvider",
        "trackPromptPlanId": "track_prompt_plan_166243e25fd1",
        "sceneType": "细节特写",
        "sceneTypeId": "science_close_up",
        "sceneTypeLabel": "细节特写",
        "imageFile": "image_4.jpg",
        "audioFile": "audio_4.mp3"
      },
      {
        "id": "science_05",
        "sourceSceneId": "scene_8442e942d450",
        "number": "05",
        "title": "果实成熟变红",
        "summary": "讲清果实成熟变红，并保持本页植物科普信息准确。",
        "text": "秋天一到，神奇的魔法出现了。山楂树上的果子从绿色变成了鲜艳的深红色。为什么要变成这么显眼的红色呢？原来，这是它在向大自然发信号，告诉小鸟和小松鼠们，果子已经成熟，快来品尝吧。",
        "imagePrompt": "山楂树的秋季枝条，枝头挂着一串串从青绿色渐变成鲜艳深红色的圆润山楂果，果实饱满诱人，阳光透过秋天的树叶洒下温暖的金光。娇小的红松鼠果果坐在粗大的树枝上，大大的眼睛盯着眼前一颗红彤彤的山楂果，开心地咧嘴笑着，两只前爪正伸出去准备摘果子，旁边还有一只小蓝鸟飞来凑热闹。",
        "sourceTextSummary": "秋天一到，神奇的魔法出现了。山楂树上的果子从绿色变成了鲜艳的深红色。为什么要变成这么显眼的红色呢？原来，...",
        "visualBrief": "山楂树、山楂果、果实、红松鼠果果",
        "knowledgePoint": "果实成熟变红",
        "storyBeat": null,
        "shotGoal": "用细节特写镜头把“果实成熟变红”转成稳定、清楚的图生视频片段。",
        "reviewFocus": [
          "知识点是否准确：果实成熟变红",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "visualAnchors": [
          "山楂树",
          "山楂果",
          "果实",
          "红松鼠果果"
        ],
        "riskNotes": [
          "保持输入图事实，不新增主要角色"
        ],
        "durationPlan": {
          "narrationDurationSeconds": null,
          "targetClipDurationSeconds": 8,
          "strategy": "default_scene_duration_until_audio_probe",
          "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
        },
        "status": "待审看",
        "statusTone": "yellow",
        "duration": 8,
        "image": "/assets/harness/hawthorn/science/image_5.jpg",
        "intent": "围绕“山楂树”准确表达本页知识点：秋天一到，神奇的魔法出现了。山楂树上的果子从绿色变成了鲜艳的深红色。为什么要变成这么显眼的红色呢？原来，...",
        "motion": "围绕本页知识点做极轻微细节动态，保持结构准确。",
        "camera": "缓慢推近到细节，镜头稳定，不旋转。",
        "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
        "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptBlocks": [
          {
            "id": "source_fidelity",
            "label": "来源保真",
            "icon": "image_search",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
          },
          {
            "id": "track_context",
            "label": "轨道上下文",
            "icon": "account_tree",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。"
          },
          {
            "id": "intent",
            "label": "镜头意图",
            "icon": "fact_check",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "围绕“山楂树”准确表达本页知识点：秋天一到，神奇的魔法出现了。山楂树上的果子从绿色变成了鲜艳的深红色。为什么要变成这么显眼的红色呢？原来，..."
          },
          {
            "id": "scene_type",
            "label": "分镜类型",
            "icon": "view_timeline",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "科普细节特写，缓慢呈现局部结构。"
          },
          {
            "id": "visual_anchors",
            "label": "视觉锚点",
            "icon": "center_focus_strong",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "山楂树、山楂果、果实、红松鼠果果"
          },
          {
            "id": "subject_motion",
            "label": "主体运动",
            "icon": "directions_run",
            "blockType": "subjectMotion",
            "required": true,
            "editable": true,
            "text": "围绕本页知识点做极轻微细节动态，保持结构准确。"
          },
          {
            "id": "camera_motion",
            "label": "镜头运动",
            "icon": "videocam",
            "blockType": "cameraMotion",
            "required": true,
            "editable": true,
            "text": "缓慢推近到细节，镜头稳定，不旋转。"
          },
          {
            "id": "style_continuity",
            "label": "风格一致",
            "icon": "palette",
            "blockType": "style",
            "required": true,
            "editable": true,
            "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
          },
          {
            "id": "asset_continuity",
            "label": "资产一致",
            "icon": "hub",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
          },
          {
            "id": "audio_sync",
            "label": "音频节奏",
            "icon": "graphic_eq",
            "blockType": "audioSync",
            "required": true,
            "editable": true,
            "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
          },
          {
            "id": "negative_rules",
            "label": "避免事项",
            "icon": "block",
            "blockType": "negative",
            "required": true,
            "editable": true,
            "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
          }
        ],
        "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：秋天一到，神奇的魔法出现了。山楂树上的果子从绿色变成了鲜艳的深红色。为什么要变成这么显眼的红色呢？原来，...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、山楂果、果实、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptDraftId": "prompt_draft_a2b9e0401cd9",
        "promptGeneratedBy": "mockTextProvider",
        "trackPromptPlanId": "track_prompt_plan_166243e25fd1",
        "sceneType": "细节特写",
        "sceneTypeId": "science_close_up",
        "sceneTypeLabel": "细节特写",
        "imageFile": "image_5.jpg",
        "audioFile": "audio_5.mp3"
      },
      {
        "id": "science_06",
        "sourceSceneId": "scene_a5b2dc3c83eb",
        "number": "06",
        "title": "山楂果皮孔",
        "summary": "讲清山楂果皮孔，并保持本页植物科普信息准确。",
        "text": "仔细观察一颗红红的山楂果，你能发现它表面散布着许多浅色的小斑点吗？千万别以为这是果子生病了，这其实是果皮上的皮孔。就像我们有鼻子一样，山楂果也是靠这些小点点来和外界交换气体的。",
        "imagePrompt": "单颗鲜红色山楂果的超大特写，Hawthorn fruit，表面光滑且散布着许多清晰可见的浅黄褐色小斑点（皮孔），果顶有凹陷。娇小的红松鼠果果两只前爪抱着一个圆圆的放大镜，透过放大镜认真地观察着果皮上的小斑点，大大的眼睛因为惊讶而睁得圆圆的。",
        "sourceTextSummary": "仔细观察一颗红红的山楂果，你能发现它表面散布着许多浅色的小斑点吗？千万别以为这是果子生病了，这其实是果皮...",
        "visualBrief": "山楂树、山楂果、红松鼠果果",
        "knowledgePoint": "山楂果皮孔",
        "storyBeat": null,
        "shotGoal": "用细节特写镜头把“山楂果皮孔”转成稳定、清楚的图生视频片段。",
        "reviewFocus": [
          "知识点是否准确：山楂果皮孔",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "visualAnchors": [
          "山楂树",
          "山楂果",
          "红松鼠果果"
        ],
        "riskNotes": [
          "保持输入图事实，不新增主要角色",
          "特写镜头需避免主体变形和边缘闪烁"
        ],
        "durationPlan": {
          "narrationDurationSeconds": null,
          "targetClipDurationSeconds": 8,
          "strategy": "default_scene_duration_until_audio_probe",
          "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
        },
        "status": "待审看",
        "statusTone": "yellow",
        "duration": 8,
        "image": "/assets/harness/hawthorn/science/image_6.jpg",
        "intent": "围绕“山楂树”准确表达本页知识点：仔细观察一颗红红的山楂果，你能发现它表面散布着许多浅色的小斑点吗？千万别以为这是果子生病了，这其实是果皮...",
        "motion": "围绕本页知识点做极轻微细节动态，保持结构准确。",
        "camera": "缓慢推近到细节，镜头稳定，不旋转。",
        "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
        "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptBlocks": [
          {
            "id": "source_fidelity",
            "label": "来源保真",
            "icon": "image_search",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
          },
          {
            "id": "track_context",
            "label": "轨道上下文",
            "icon": "account_tree",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。"
          },
          {
            "id": "intent",
            "label": "镜头意图",
            "icon": "fact_check",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "围绕“山楂树”准确表达本页知识点：仔细观察一颗红红的山楂果，你能发现它表面散布着许多浅色的小斑点吗？千万别以为这是果子生病了，这其实是果皮..."
          },
          {
            "id": "scene_type",
            "label": "分镜类型",
            "icon": "view_timeline",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "科普细节特写，缓慢呈现局部结构。"
          },
          {
            "id": "visual_anchors",
            "label": "视觉锚点",
            "icon": "center_focus_strong",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "山楂树、山楂果、红松鼠果果"
          },
          {
            "id": "subject_motion",
            "label": "主体运动",
            "icon": "directions_run",
            "blockType": "subjectMotion",
            "required": true,
            "editable": true,
            "text": "围绕本页知识点做极轻微细节动态，保持结构准确。"
          },
          {
            "id": "camera_motion",
            "label": "镜头运动",
            "icon": "videocam",
            "blockType": "cameraMotion",
            "required": true,
            "editable": true,
            "text": "缓慢推近到细节，镜头稳定，不旋转。"
          },
          {
            "id": "style_continuity",
            "label": "风格一致",
            "icon": "palette",
            "blockType": "style",
            "required": true,
            "editable": true,
            "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
          },
          {
            "id": "asset_continuity",
            "label": "资产一致",
            "icon": "hub",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
          },
          {
            "id": "audio_sync",
            "label": "音频节奏",
            "icon": "graphic_eq",
            "blockType": "audioSync",
            "required": true,
            "editable": true,
            "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
          },
          {
            "id": "negative_rules",
            "label": "避免事项",
            "icon": "block",
            "blockType": "negative",
            "required": true,
            "editable": true,
            "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
          }
        ],
        "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：仔细观察一颗红红的山楂果，你能发现它表面散布着许多浅色的小斑点吗？千万别以为这是果子生病了，这其实是果皮...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、山楂果、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptDraftId": "prompt_draft_dbabc108a720",
        "promptGeneratedBy": "mockTextProvider",
        "trackPromptPlanId": "track_prompt_plan_166243e25fd1",
        "sceneType": "细节特写",
        "sceneTypeId": "science_close_up",
        "sceneTypeLabel": "细节特写",
        "imageFile": "image_6.jpg",
        "audioFile": "audio_6.mp3"
      },
      {
        "id": "science_07",
        "sourceSceneId": "scene_155fb8fc34f9",
        "number": "07",
        "title": "冰糖葫芦从哪里来",
        "summary": "讲清冰糖葫芦从哪里来，并保持本页植物科普信息准确。",
        "text": "人们把这些红果子摘下来，串在竹签上，裹上一层熬好的糖浆，就变成了大家最爱吃的冰糖葫芦！山楂不仅吃起来酸甜可口，里面还含有特别的有机酸。当你吃得太饱肚皮圆滚滚的时候，吃几颗山楂还能帮你的肠胃快速消化食物。",
        "imagePrompt": "山楂果制成的冰糖葫芦特写，几串鲜红圆润的山楂果被串在细长的竹签上，每一颗果子表面都均匀地裹着一层晶莹剔透、金黄闪亮的糖浆，糖衣在阳光下折射出诱人的光泽。冰糖葫芦被放置在一个充满中国传统风情的木质餐盘中，旁边散落着几颗新鲜带叶子的山楂果，画面充满温暖的美食氛围。",
        "sourceTextSummary": "人们把这些红果子摘下来，串在竹签上，裹上一层熬好的糖浆，就变成了大家最爱吃的冰糖葫芦！山楂不仅吃起来酸甜...",
        "visualBrief": "山楂树、山楂果、叶子",
        "knowledgePoint": "冰糖葫芦从哪里来",
        "storyBeat": null,
        "shotGoal": "用细节特写镜头把“冰糖葫芦从哪里来”转成稳定、清楚的图生视频片段。",
        "reviewFocus": [
          "知识点是否准确：冰糖葫芦从哪里来",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "细节是否没有变形或闪烁"
        ],
        "visualAnchors": [
          "山楂树",
          "山楂果",
          "叶子"
        ],
        "riskNotes": [
          "保持输入图事实，不新增主要角色",
          "特写镜头需避免主体变形和边缘闪烁"
        ],
        "durationPlan": {
          "narrationDurationSeconds": null,
          "targetClipDurationSeconds": 8,
          "strategy": "default_scene_duration_until_audio_probe",
          "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
        },
        "status": "待审看",
        "statusTone": "yellow",
        "duration": 8,
        "image": "/assets/harness/hawthorn/science/image_7.jpg",
        "intent": "围绕“山楂树”准确表达本页知识点：人们把这些红果子摘下来，串在竹签上，裹上一层熬好的糖浆，就变成了大家最爱吃的冰糖葫芦！山楂不仅吃起来酸甜...",
        "motion": "围绕本页知识点做极轻微细节动态，保持结构准确。",
        "camera": "缓慢推近到细节，镜头稳定，不旋转。",
        "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
        "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptBlocks": [
          {
            "id": "source_fidelity",
            "label": "来源保真",
            "icon": "image_search",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
          },
          {
            "id": "track_context",
            "label": "轨道上下文",
            "icon": "account_tree",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。"
          },
          {
            "id": "intent",
            "label": "镜头意图",
            "icon": "fact_check",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "围绕“山楂树”准确表达本页知识点：人们把这些红果子摘下来，串在竹签上，裹上一层熬好的糖浆，就变成了大家最爱吃的冰糖葫芦！山楂不仅吃起来酸甜..."
          },
          {
            "id": "scene_type",
            "label": "分镜类型",
            "icon": "view_timeline",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "科普细节特写，缓慢呈现局部结构。"
          },
          {
            "id": "visual_anchors",
            "label": "视觉锚点",
            "icon": "center_focus_strong",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "山楂树、山楂果、叶子"
          },
          {
            "id": "subject_motion",
            "label": "主体运动",
            "icon": "directions_run",
            "blockType": "subjectMotion",
            "required": true,
            "editable": true,
            "text": "围绕本页知识点做极轻微细节动态，保持结构准确。"
          },
          {
            "id": "camera_motion",
            "label": "镜头运动",
            "icon": "videocam",
            "blockType": "cameraMotion",
            "required": true,
            "editable": true,
            "text": "缓慢推近到细节，镜头稳定，不旋转。"
          },
          {
            "id": "style_continuity",
            "label": "风格一致",
            "icon": "palette",
            "blockType": "style",
            "required": true,
            "editable": true,
            "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
          },
          {
            "id": "asset_continuity",
            "label": "资产一致",
            "icon": "hub",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
          },
          {
            "id": "audio_sync",
            "label": "音频节奏",
            "icon": "graphic_eq",
            "blockType": "audioSync",
            "required": true,
            "editable": true,
            "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
          },
          {
            "id": "negative_rules",
            "label": "避免事项",
            "icon": "block",
            "blockType": "negative",
            "required": true,
            "editable": true,
            "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
          }
        ],
        "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：人们把这些红果子摘下来，串在竹签上，裹上一层熬好的糖浆，就变成了大家最爱吃的冰糖葫芦！山楂不仅吃起来酸甜...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、山楂果、叶子\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptDraftId": "prompt_draft_cf306d36f14b",
        "promptGeneratedBy": "mockTextProvider",
        "trackPromptPlanId": "track_prompt_plan_166243e25fd1",
        "sceneType": "细节特写",
        "sceneTypeId": "science_close_up",
        "sceneTypeLabel": "细节特写",
        "imageFile": "image_7.jpg",
        "audioFile": "audio_7.mp3"
      },
      {
        "id": "science_08",
        "sourceSceneId": "scene_f952583c7aaa",
        "number": "08",
        "title": "冰糖葫芦从哪里来",
        "summary": "讲清冰糖葫芦从哪里来，并保持本页植物科普信息准确。",
        "text": "当小动物们吃掉大自然里的山楂后，果肉里那几颗坚硬的种子会随着它们的便便落在新的土地上。经过春雨的滋润，这些种子又会发芽，长成新的山楂树。下次吃冰糖葫芦吐出小籽的时候，你可以把它们埋在土里试试看哦。",
        "imagePrompt": "山楂树的新生命，Hawthorn seedling，温暖的春日泥土剖面里，几颗坚硬浅褐色的山楂种子静静躺在土中，其中一颗种子已经破壳发芽，长出了一棵娇嫩翠绿的山楂小树苗。娇小的红松鼠果果蹲在松软的泥土旁，两只前爪托着毛茸茸的下巴，满脸期待又温柔地看着这株刚刚破土而出的小树苗，背景是春雨过后湿润明亮的大自然环境。",
        "sourceTextSummary": "当小动物们吃掉大自然里的山楂后，果肉里那几颗坚硬的种子会随着它们的便便落在新的土地上。经过春雨的滋润，这...",
        "visualBrief": "山楂树、红松鼠果果",
        "knowledgePoint": "冰糖葫芦从哪里来",
        "storyBeat": null,
        "shotGoal": "用细节特写镜头把“冰糖葫芦从哪里来”转成稳定、清楚的图生视频片段。",
        "reviewFocus": [
          "知识点是否准确：冰糖葫芦从哪里来",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "visualAnchors": [
          "山楂树",
          "红松鼠果果"
        ],
        "riskNotes": [
          "保持输入图事实，不新增主要角色"
        ],
        "durationPlan": {
          "narrationDurationSeconds": null,
          "targetClipDurationSeconds": 8,
          "strategy": "default_scene_duration_until_audio_probe",
          "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
        },
        "status": "待审看",
        "statusTone": "yellow",
        "duration": 8,
        "image": "/assets/harness/hawthorn/science/image_8.jpg",
        "intent": "围绕“山楂树”准确表达本页知识点：当小动物们吃掉大自然里的山楂后，果肉里那几颗坚硬的种子会随着它们的便便落在新的土地上。经过春雨的滋润，这...",
        "motion": "围绕本页知识点做极轻微细节动态，保持结构准确。",
        "camera": "缓慢推近到细节，镜头稳定，不旋转。",
        "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
        "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptBlocks": [
          {
            "id": "source_fidelity",
            "label": "来源保真",
            "icon": "image_search",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
          },
          {
            "id": "track_context",
            "label": "轨道上下文",
            "icon": "account_tree",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。"
          },
          {
            "id": "intent",
            "label": "镜头意图",
            "icon": "fact_check",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "围绕“山楂树”准确表达本页知识点：当小动物们吃掉大自然里的山楂后，果肉里那几颗坚硬的种子会随着它们的便便落在新的土地上。经过春雨的滋润，这..."
          },
          {
            "id": "scene_type",
            "label": "分镜类型",
            "icon": "view_timeline",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "科普细节特写，缓慢呈现局部结构。"
          },
          {
            "id": "visual_anchors",
            "label": "视觉锚点",
            "icon": "center_focus_strong",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "山楂树、红松鼠果果"
          },
          {
            "id": "subject_motion",
            "label": "主体运动",
            "icon": "directions_run",
            "blockType": "subjectMotion",
            "required": true,
            "editable": true,
            "text": "围绕本页知识点做极轻微细节动态，保持结构准确。"
          },
          {
            "id": "camera_motion",
            "label": "镜头运动",
            "icon": "videocam",
            "blockType": "cameraMotion",
            "required": true,
            "editable": true,
            "text": "缓慢推近到细节，镜头稳定，不旋转。"
          },
          {
            "id": "style_continuity",
            "label": "风格一致",
            "icon": "palette",
            "blockType": "style",
            "required": true,
            "editable": true,
            "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
          },
          {
            "id": "asset_continuity",
            "label": "资产一致",
            "icon": "hub",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
          },
          {
            "id": "audio_sync",
            "label": "音频节奏",
            "icon": "graphic_eq",
            "blockType": "audioSync",
            "required": true,
            "editable": true,
            "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
          },
          {
            "id": "negative_rules",
            "label": "避免事项",
            "icon": "block",
            "blockType": "negative",
            "required": true,
            "editable": true,
            "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
          }
        ],
        "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：当小动物们吃掉大自然里的山楂后，果肉里那几颗坚硬的种子会随着它们的便便落在新的土地上。经过春雨的滋润，这...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptDraftId": "prompt_draft_5475a09666ef",
        "promptGeneratedBy": "mockTextProvider",
        "trackPromptPlanId": "track_prompt_plan_166243e25fd1",
        "sceneType": "细节特写",
        "sceneTypeId": "science_close_up",
        "sceneTypeLabel": "细节特写",
        "imageFile": "image_8.jpg",
        "audioFile": "audio_8.mp3"
      }
    ]
  },
  "story": {
    "label": "故事视频",
    "summary": "故事视频已生成轨道理解计划：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...",
    "trackPromptPlan": {
      "id": "track_prompt_plan_5f98a7c00b04",
      "modelUsed": "mock-text-provider",
      "generatedBy": "mockTextProvider",
      "summary": "秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...",
      "arc": [
        "建立山楂树故事场景和角色关系",
        "推动发现、行动或情绪变化",
        "保持跨页角色和画风连续",
        "用柔和结尾完成故事收束"
      ],
      "warnings": [
        "MockTextProvider 仅用于 Harness/开发测试；正式 PromptDraft 必须由 TextModelProvider 生成。"
      ],
      "consistencyHints": [
        "山楂树",
        "保持全书儿童绘本插画风格",
        "跨页重复角色或地点需用户确认后再锁定"
      ]
    },
    "stats": [
      [
        "素材",
        "9/9"
      ],
      [
        "提示词",
        "9/9"
      ],
      [
        "片段",
        "9/9"
      ],
      [
        "通过",
        "0/9"
      ]
    ],
    "assetSummary": {
      "imageCount": 9,
      "audioCount": 9,
      "textCount": 9,
      "promptCount": 9,
      "consistencyRefs": 6
    },
    "consistencySummary": "山楂树 / Hawthorn / 山楂果 / 故事连续性",
    "locationSummary": "山楂树相关故事场景",
    "scenes": [
      {
        "id": "story_01",
        "sourceSceneId": "scene_fb666028ee25",
        "number": "01",
        "title": "发现红果",
        "summary": "表现发现红果，保持角色动作和情绪连续。",
        "text": "秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。",
        "imagePrompt": "小熊，胖乎乎有着圆滚滚大肚子和红色围巾，正张大嘴巴流着口水，仰起头；小狐狸，体态轻盈有着橙红色皮毛和极其蓬松的大尾巴，也仰着头，眼睛闪闪发亮地盯着上方。小熊和小狐狸站在秋天阳光明媚的绿色山坡草地上。画面中央是一棵高大的山楂树，深褐色带有粗糙裂纹的树干，细长的枝条上挂满了一簇簇带有细小斑点的亮红色圆果。全景，仰视角度，秋季明亮的阳光透过树叶洒下。全画幅，无边框，场景延伸到画面所有边缘。",
        "sourceTextSummary": "秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。",
        "visualBrief": "山楂树、全画幅、山坡、小狐狸、小熊",
        "knowledgePoint": null,
        "storyBeat": "发现红果",
        "shotGoal": "用开场建立镜头推进“发现红果”，动作温和且不改变原图关系。",
        "reviewFocus": [
          "剧情动作是否清楚：发现红果",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "visualAnchors": [
          "山楂树",
          "全画幅",
          "山坡",
          "小狐狸",
          "小熊"
        ],
        "riskNotes": [
          "保持输入图事实，不新增主要角色"
        ],
        "durationPlan": {
          "narrationDurationSeconds": null,
          "targetClipDurationSeconds": 8,
          "strategy": "default_scene_duration_until_audio_probe",
          "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
        },
        "status": "待审看",
        "statusTone": "yellow",
        "duration": 8,
        "image": "/assets/harness/hawthorn/story/image_1.jpg",
        "intent": "延续“山楂树”故事线，表现本页剧情：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。",
        "motion": "保持绘本式轻微动态，镜头节奏舒缓。",
        "camera": "从原始构图轻微推进，保留完整场景关系。",
        "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
        "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptBlocks": [
          {
            "id": "source_fidelity",
            "label": "来源保真",
            "icon": "image_search",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
          },
          {
            "id": "track_context",
            "label": "轨道上下文",
            "icon": "account_tree",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
          },
          {
            "id": "intent",
            "label": "镜头意图",
            "icon": "fact_check",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "延续“山楂树”故事线，表现本页剧情：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。"
          },
          {
            "id": "scene_type",
            "label": "分镜类型",
            "icon": "view_timeline",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "故事开场建立镜头，呈现地点、气氛和角色关系。"
          },
          {
            "id": "visual_anchors",
            "label": "视觉锚点",
            "icon": "center_focus_strong",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "山楂树、全画幅、山坡、小狐狸、小熊"
          },
          {
            "id": "subject_motion",
            "label": "主体运动",
            "icon": "directions_run",
            "blockType": "subjectMotion",
            "required": true,
            "editable": true,
            "text": "保持绘本式轻微动态，镜头节奏舒缓。"
          },
          {
            "id": "camera_motion",
            "label": "镜头运动",
            "icon": "videocam",
            "blockType": "cameraMotion",
            "required": true,
            "editable": true,
            "text": "从原始构图轻微推进，保留完整场景关系。"
          },
          {
            "id": "style_continuity",
            "label": "风格一致",
            "icon": "palette",
            "blockType": "style",
            "required": true,
            "editable": true,
            "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
          },
          {
            "id": "asset_continuity",
            "label": "资产一致",
            "icon": "hub",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
          },
          {
            "id": "audio_sync",
            "label": "音频节奏",
            "icon": "graphic_eq",
            "blockType": "audioSync",
            "required": true,
            "editable": true,
            "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
          },
          {
            "id": "negative_rules",
            "label": "避免事项",
            "icon": "block",
            "blockType": "negative",
            "required": true,
            "editable": true,
            "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
          }
        ],
        "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。\n分镜类型：故事开场建立镜头，呈现地点、气氛和角色关系。\n视觉锚点：山楂树、全画幅、山坡、小狐狸、小熊\n主体和环境运动：保持绘本式轻微动态，镜头节奏舒缓。\n镜头运动：从原始构图轻微推进，保留完整场景关系。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptDraftId": "prompt_draft_437da8486a0a",
        "promptGeneratedBy": "mockTextProvider",
        "trackPromptPlanId": "track_prompt_plan_5f98a7c00b04",
        "sceneType": "开场建立",
        "sceneTypeId": "story_establishing",
        "sceneTypeLabel": "开场建立",
        "imageFile": "image_1.jpg",
        "audioFile": "audio_1.mp3"
      },
      {
        "id": "story_02",
        "sourceSceneId": "scene_5d74f06cd6a5",
        "number": "02",
        "title": "尝到酸果",
        "summary": "表现尝到酸果，保持角色动作和情绪连续。",
        "text": "小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。",
        "imagePrompt": "小狐狸，有着橙红色皮毛和黑色尖耳朵，此刻五官因为惊讶和极度的酸味而皱在一起，双眼紧闭，身后那条末端亮白色的大尾巴笔直地绷紧着，一只爪子还停留在嘴边。背景是山楂树深褐色的粗糙树干和几串亮红色圆果，红色的果实表面分布着细小斑点。近景，平视角度，温暖的秋日自然光。全画幅，无边框，场景延伸到画面所有边缘。",
        "sourceTextSummary": "小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。",
        "visualBrief": "山楂树、全画幅、自然光、果实、小狐狸",
        "knowledgePoint": null,
        "storyBeat": "尝到酸果",
        "shotGoal": "用情绪转折镜头推进“尝到酸果”，动作温和且不改变原图关系。",
        "reviewFocus": [
          "剧情动作是否清楚：尝到酸果",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "visualAnchors": [
          "山楂树",
          "全画幅",
          "自然光",
          "果实",
          "小狐狸"
        ],
        "riskNotes": [
          "保持输入图事实，不新增主要角色"
        ],
        "durationPlan": {
          "narrationDurationSeconds": null,
          "targetClipDurationSeconds": 8,
          "strategy": "default_scene_duration_until_audio_probe",
          "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
        },
        "status": "待审看",
        "statusTone": "yellow",
        "duration": 8,
        "image": "/assets/harness/hawthorn/story/image_2.jpg",
        "intent": "延续“山楂树”故事线，表现本页剧情：小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。",
        "motion": "角色做小幅、清晰、温和的动作，服务当前剧情。",
        "camera": "固定或极轻微平移，保持原图构图稳定。",
        "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
        "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptBlocks": [
          {
            "id": "source_fidelity",
            "label": "来源保真",
            "icon": "image_search",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
          },
          {
            "id": "track_context",
            "label": "轨道上下文",
            "icon": "account_tree",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
          },
          {
            "id": "intent",
            "label": "镜头意图",
            "icon": "fact_check",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "延续“山楂树”故事线，表现本页剧情：小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。"
          },
          {
            "id": "scene_type",
            "label": "分镜类型",
            "icon": "view_timeline",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "故事情绪镜头，突出角色表情和温柔节奏。"
          },
          {
            "id": "visual_anchors",
            "label": "视觉锚点",
            "icon": "center_focus_strong",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "山楂树、全画幅、自然光、果实、小狐狸"
          },
          {
            "id": "subject_motion",
            "label": "主体运动",
            "icon": "directions_run",
            "blockType": "subjectMotion",
            "required": true,
            "editable": true,
            "text": "角色做小幅、清晰、温和的动作，服务当前剧情。"
          },
          {
            "id": "camera_motion",
            "label": "镜头运动",
            "icon": "videocam",
            "blockType": "cameraMotion",
            "required": true,
            "editable": true,
            "text": "固定或极轻微平移，保持原图构图稳定。"
          },
          {
            "id": "style_continuity",
            "label": "风格一致",
            "icon": "palette",
            "blockType": "style",
            "required": true,
            "editable": true,
            "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
          },
          {
            "id": "asset_continuity",
            "label": "资产一致",
            "icon": "hub",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
          },
          {
            "id": "audio_sync",
            "label": "音频节奏",
            "icon": "graphic_eq",
            "blockType": "audioSync",
            "required": true,
            "editable": true,
            "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
          },
          {
            "id": "negative_rules",
            "label": "避免事项",
            "icon": "block",
            "blockType": "negative",
            "required": true,
            "editable": true,
            "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
          }
        ],
        "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：山楂树、全画幅、自然光、果实、小狐狸\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptDraftId": "prompt_draft_226b5e7d16e0",
        "promptGeneratedBy": "mockTextProvider",
        "trackPromptPlanId": "track_prompt_plan_5f98a7c00b04",
        "sceneType": "情绪转折",
        "sceneTypeId": "story_emotion",
        "sceneTypeLabel": "情绪转折",
        "imageFile": "image_2.jpg",
        "audioFile": "audio_2.mp3"
      },
      {
        "id": "story_03",
        "sourceSceneId": "scene_f023636ab476",
        "number": "03",
        "title": "酸味反应",
        "summary": "表现酸味反应，保持角色动作和情绪连续。",
        "text": "小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊酸得舌头打结，捂着毛茸茸的脸颊在草地上直打滚。",
        "imagePrompt": "小熊，胖乎乎长着厚实棕色皮毛和红色围巾，正躺在绿色的草地上四脚朝天打滚，嘴巴大大张开，舌头夸张地歪向一边，两只厚实的熊掌紧紧捂着毛茸茸的脸颊，表情滑稽好笑。旁边草地上散落着几颗红色的果子，背景是山楂树垂下的细长枝条和一簇簇带有细小斑点的亮红色圆果。中景，俯视角度，秋季温暖明亮的光线。全画幅，无边框，场景延伸到画面所有边缘。",
        "sourceTextSummary": "小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊酸得舌头打结，捂着毛茸茸的脸颊在草地上直打滚。",
        "visualBrief": "山楂树、全画幅、小熊",
        "knowledgePoint": null,
        "storyBeat": "酸味反应",
        "shotGoal": "用情绪转折镜头推进“酸味反应”，动作温和且不改变原图关系。",
        "reviewFocus": [
          "剧情动作是否清楚：酸味反应",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "visualAnchors": [
          "山楂树",
          "全画幅",
          "小熊"
        ],
        "riskNotes": [
          "保持输入图事实，不新增主要角色"
        ],
        "durationPlan": {
          "narrationDurationSeconds": null,
          "targetClipDurationSeconds": 8,
          "strategy": "default_scene_duration_until_audio_probe",
          "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
        },
        "status": "待审看",
        "statusTone": "yellow",
        "duration": 8,
        "image": "/assets/harness/hawthorn/story/image_3.jpg",
        "intent": "延续“山楂树”故事线，表现本页剧情：小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊酸得舌头打结，捂着毛茸茸的脸颊在草地上直打滚。",
        "motion": "通过轻微表情和姿态变化表现情绪。",
        "camera": "固定或极轻微平移，保持原图构图稳定。",
        "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
        "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptBlocks": [
          {
            "id": "source_fidelity",
            "label": "来源保真",
            "icon": "image_search",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
          },
          {
            "id": "track_context",
            "label": "轨道上下文",
            "icon": "account_tree",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
          },
          {
            "id": "intent",
            "label": "镜头意图",
            "icon": "fact_check",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "延续“山楂树”故事线，表现本页剧情：小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊酸得舌头打结，捂着毛茸茸的脸颊在草地上直打滚。"
          },
          {
            "id": "scene_type",
            "label": "分镜类型",
            "icon": "view_timeline",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "故事情绪镜头，突出角色表情和温柔节奏。"
          },
          {
            "id": "visual_anchors",
            "label": "视觉锚点",
            "icon": "center_focus_strong",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "山楂树、全画幅、小熊"
          },
          {
            "id": "subject_motion",
            "label": "主体运动",
            "icon": "directions_run",
            "blockType": "subjectMotion",
            "required": true,
            "editable": true,
            "text": "通过轻微表情和姿态变化表现情绪。"
          },
          {
            "id": "camera_motion",
            "label": "镜头运动",
            "icon": "videocam",
            "blockType": "cameraMotion",
            "required": true,
            "editable": true,
            "text": "固定或极轻微平移，保持原图构图稳定。"
          },
          {
            "id": "style_continuity",
            "label": "风格一致",
            "icon": "palette",
            "blockType": "style",
            "required": true,
            "editable": true,
            "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
          },
          {
            "id": "asset_continuity",
            "label": "资产一致",
            "icon": "hub",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
          },
          {
            "id": "audio_sync",
            "label": "音频节奏",
            "icon": "graphic_eq",
            "blockType": "audioSync",
            "required": true,
            "editable": true,
            "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
          },
          {
            "id": "negative_rules",
            "label": "避免事项",
            "icon": "block",
            "blockType": "negative",
            "required": true,
            "editable": true,
            "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
          }
        ],
        "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊酸得舌头打结，捂着毛茸茸的脸颊在草地上直打滚。\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：山楂树、全画幅、小熊\n主体和环境运动：通过轻微表情和姿态变化表现情绪。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptDraftId": "prompt_draft_b869c85e2f0b",
        "promptGeneratedBy": "mockTextProvider",
        "trackPromptPlanId": "track_prompt_plan_5f98a7c00b04",
        "sceneType": "情绪转折",
        "sceneTypeId": "story_emotion",
        "sceneTypeLabel": "情绪转折",
        "imageFile": "image_3.jpg",
        "audioFile": "audio_3.mp3"
      },
      {
        "id": "story_04",
        "sourceSceneId": "scene_91c1cb7fd162",
        "number": "04",
        "title": "小熊排除线索",
        "summary": "表现小熊排除线索，保持角色动作和情绪连续。",
        "text": "这红红的果子虽然好看，但实在太酸啦！小动物们只能望着满树的果实叹气，谁也不敢再去偷偷尝一口。",
        "imagePrompt": "小熊，带着红色围巾的胖乎乎棕熊，和小狐狸，有着蓬松大尾巴的橙红色赤狐，并排坐在山坡的草地上，小熊和小狐狸都用前爪托着下巴，垂头丧气，眼神无奈地望着上方。在小熊和小狐狸头顶是一棵高大的山楂树，深褐色的粗糙树干静静伫立，枝条上依然挂满一簇簇带有细小斑点的亮红色圆果。中远景，平视角度，夕阳柔和的暖色调光线。全画幅，无边框，场景延伸到画面所有边缘。",
        "sourceTextSummary": "这红红的果子虽然好看，但实在太酸啦！小动物们只能望着满树的果实叹气，谁也不敢再去偷偷尝一口。",
        "visualBrief": "山楂树、全画幅、山坡、小狐狸、小熊",
        "knowledgePoint": null,
        "storyBeat": "小熊排除线索",
        "shotGoal": "用过渡镜头镜头推进“小熊排除线索”，动作温和且不改变原图关系。",
        "reviewFocus": [
          "剧情动作是否清楚：小熊排除线索",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "visualAnchors": [
          "山楂树",
          "全画幅",
          "山坡",
          "小狐狸",
          "小熊"
        ],
        "riskNotes": [
          "保持输入图事实，不新增主要角色"
        ],
        "durationPlan": {
          "narrationDurationSeconds": null,
          "targetClipDurationSeconds": 8,
          "strategy": "default_scene_duration_until_audio_probe",
          "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
        },
        "status": "待审看",
        "statusTone": "yellow",
        "duration": 8,
        "image": "/assets/harness/hawthorn/story/image_4.jpg",
        "intent": "延续“山楂树”故事线，表现本页剧情：这红红的果子虽然好看，但实在太酸啦！小动物们只能望着满树的果实叹气，谁也不敢再去偷偷尝一口。",
        "motion": "保持绘本式轻微动态，镜头节奏舒缓。",
        "camera": "固定或极轻微平移，保持原图构图稳定。",
        "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
        "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptBlocks": [
          {
            "id": "source_fidelity",
            "label": "来源保真",
            "icon": "image_search",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
          },
          {
            "id": "track_context",
            "label": "轨道上下文",
            "icon": "account_tree",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
          },
          {
            "id": "intent",
            "label": "镜头意图",
            "icon": "fact_check",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "延续“山楂树”故事线，表现本页剧情：这红红的果子虽然好看，但实在太酸啦！小动物们只能望着满树的果实叹气，谁也不敢再去偷偷尝一口。"
          },
          {
            "id": "scene_type",
            "label": "分镜类型",
            "icon": "view_timeline",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "故事过渡镜头，平稳连接前后场景。"
          },
          {
            "id": "visual_anchors",
            "label": "视觉锚点",
            "icon": "center_focus_strong",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "山楂树、全画幅、山坡、小狐狸、小熊"
          },
          {
            "id": "subject_motion",
            "label": "主体运动",
            "icon": "directions_run",
            "blockType": "subjectMotion",
            "required": true,
            "editable": true,
            "text": "保持绘本式轻微动态，镜头节奏舒缓。"
          },
          {
            "id": "camera_motion",
            "label": "镜头运动",
            "icon": "videocam",
            "blockType": "cameraMotion",
            "required": true,
            "editable": true,
            "text": "固定或极轻微平移，保持原图构图稳定。"
          },
          {
            "id": "style_continuity",
            "label": "风格一致",
            "icon": "palette",
            "blockType": "style",
            "required": true,
            "editable": true,
            "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
          },
          {
            "id": "asset_continuity",
            "label": "资产一致",
            "icon": "hub",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
          },
          {
            "id": "audio_sync",
            "label": "音频节奏",
            "icon": "graphic_eq",
            "blockType": "audioSync",
            "required": true,
            "editable": true,
            "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
          },
          {
            "id": "negative_rules",
            "label": "避免事项",
            "icon": "block",
            "blockType": "negative",
            "required": true,
            "editable": true,
            "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
          }
        ],
        "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：这红红的果子虽然好看，但实在太酸啦！小动物们只能望着满树的果实叹气，谁也不敢再去偷偷尝一口。\n分镜类型：故事过渡镜头，平稳连接前后场景。\n视觉锚点：山楂树、全画幅、山坡、小狐狸、小熊\n主体和环境运动：保持绘本式轻微动态，镜头节奏舒缓。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptDraftId": "prompt_draft_4a60398b8954",
        "promptGeneratedBy": "mockTextProvider",
        "trackPromptPlanId": "track_prompt_plan_5f98a7c00b04",
        "sceneType": "过渡镜头",
        "sceneTypeId": "story_transition",
        "sceneTypeLabel": "过渡镜头",
        "imageFile": "image_4.jpg",
        "audioFile": "audio_4.mp3"
      },
      {
        "id": "story_05",
        "sourceSceneId": "scene_0d4985598021",
        "number": "05",
        "title": "小熊排除线索",
        "summary": "表现小熊排除线索，保持角色动作和情绪连续。",
        "text": "冬天来了，大雪覆盖了森林。红红的山楂果顶着白白的厚雪，看起来诱人极了。小熊的肚子咕噜噜叫了起来。",
        "imagePrompt": "小熊，戴着红色围巾的胖乎乎棕熊，站在厚厚的白雪中，一只手摸着自己圆滚滚的大肚子，微微张开嘴巴，好奇地望着上方。画面主体是一棵高大的山楂树，深褐色的粗糙树干笔直挺立，枝条上挂满了带有细小斑点的亮红色圆果，红彤彤的果实顶部覆盖着厚厚的白雪。周围是冬季被大雪覆盖的白色森林。中远景，略带仰视的角度，冬季清冷的柔和光线，天空飘着雪花。全画幅，无边框，场景延伸到画面所有边缘。",
        "sourceTextSummary": "冬天来了，大雪覆盖了森林。红红的山楂果顶着白白的厚雪，看起来诱人极了。小熊的肚子咕噜噜叫了起来。",
        "visualBrief": "山楂树、全画幅、森林、果实、小熊",
        "knowledgePoint": null,
        "storyBeat": "小熊排除线索",
        "shotGoal": "用过渡镜头镜头推进“小熊排除线索”，动作温和且不改变原图关系。",
        "reviewFocus": [
          "剧情动作是否清楚：小熊排除线索",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "visualAnchors": [
          "山楂树",
          "全画幅",
          "森林",
          "果实",
          "小熊"
        ],
        "riskNotes": [
          "保持输入图事实，不新增主要角色"
        ],
        "durationPlan": {
          "narrationDurationSeconds": null,
          "targetClipDurationSeconds": 8,
          "strategy": "default_scene_duration_until_audio_probe",
          "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
        },
        "status": "待审看",
        "statusTone": "yellow",
        "duration": 8,
        "image": "/assets/harness/hawthorn/story/image_5.jpg",
        "intent": "延续“山楂树”故事线，表现本页剧情：冬天来了，大雪覆盖了森林。红红的山楂果顶着白白的厚雪，看起来诱人极了。小熊的肚子咕噜噜叫了起来。",
        "motion": "保持绘本式轻微动态，镜头节奏舒缓。",
        "camera": "固定或极轻微平移，保持原图构图稳定。",
        "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
        "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptBlocks": [
          {
            "id": "source_fidelity",
            "label": "来源保真",
            "icon": "image_search",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
          },
          {
            "id": "track_context",
            "label": "轨道上下文",
            "icon": "account_tree",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
          },
          {
            "id": "intent",
            "label": "镜头意图",
            "icon": "fact_check",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "延续“山楂树”故事线，表现本页剧情：冬天来了，大雪覆盖了森林。红红的山楂果顶着白白的厚雪，看起来诱人极了。小熊的肚子咕噜噜叫了起来。"
          },
          {
            "id": "scene_type",
            "label": "分镜类型",
            "icon": "view_timeline",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "故事过渡镜头，平稳连接前后场景。"
          },
          {
            "id": "visual_anchors",
            "label": "视觉锚点",
            "icon": "center_focus_strong",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "山楂树、全画幅、森林、果实、小熊"
          },
          {
            "id": "subject_motion",
            "label": "主体运动",
            "icon": "directions_run",
            "blockType": "subjectMotion",
            "required": true,
            "editable": true,
            "text": "保持绘本式轻微动态，镜头节奏舒缓。"
          },
          {
            "id": "camera_motion",
            "label": "镜头运动",
            "icon": "videocam",
            "blockType": "cameraMotion",
            "required": true,
            "editable": true,
            "text": "固定或极轻微平移，保持原图构图稳定。"
          },
          {
            "id": "style_continuity",
            "label": "风格一致",
            "icon": "palette",
            "blockType": "style",
            "required": true,
            "editable": true,
            "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
          },
          {
            "id": "asset_continuity",
            "label": "资产一致",
            "icon": "hub",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
          },
          {
            "id": "audio_sync",
            "label": "音频节奏",
            "icon": "graphic_eq",
            "blockType": "audioSync",
            "required": true,
            "editable": true,
            "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
          },
          {
            "id": "negative_rules",
            "label": "避免事项",
            "icon": "block",
            "blockType": "negative",
            "required": true,
            "editable": true,
            "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
          }
        ],
        "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：冬天来了，大雪覆盖了森林。红红的山楂果顶着白白的厚雪，看起来诱人极了。小熊的肚子咕噜噜叫了起来。\n分镜类型：故事过渡镜头，平稳连接前后场景。\n视觉锚点：山楂树、全画幅、森林、果实、小熊\n主体和环境运动：保持绘本式轻微动态，镜头节奏舒缓。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptDraftId": "prompt_draft_893fdf3e5257",
        "promptGeneratedBy": "mockTextProvider",
        "trackPromptPlanId": "track_prompt_plan_5f98a7c00b04",
        "sceneType": "过渡镜头",
        "sceneTypeId": "story_transition",
        "sceneTypeLabel": "过渡镜头",
        "imageFile": "image_5.jpg",
        "audioFile": "audio_5.mp3"
      },
      {
        "id": "story_06",
        "sourceSceneId": "scene_910b4f64388e",
        "number": "06",
        "title": "寻找甜味办法",
        "summary": "表现寻找甜味办法，保持角色动作和情绪连续。",
        "text": "小熊灵机一动，跑回家抱来了一大罐金黄色的蜂蜜！他兴奋地招呼小狐狸：“我有一个绝妙的好主意！”",
        "imagePrompt": "小熊，戴着红色围巾的厚实棕熊，双臂紧紧抱着一个矮胖的蜂蜜罐，脸上洋溢着极其兴奋的笑容，正迈着大步在雪地里跑动。蜂蜜罐表面粗糙呈黄褐色，罐口边缘溢出了几滴金黄色的半透明粘稠液体。前方是小狐狸，体态轻盈有着橙红色皮毛和黑色尖耳朵，正转过身子，蓬松的大尾巴在身后扬起，满眼期待地看着小熊。背景是白雪覆盖的冬季森林。中景，平视角度，冬季明亮的雪地反光。全画幅，无边框，场景延伸到画面所有边缘。",
        "sourceTextSummary": "小熊灵机一动，跑回家抱来了一大罐金黄色的蜂蜜！他兴奋地招呼小狐狸：“我有一个绝妙的好主意！”",
        "visualBrief": "山楂树、全画幅、森林、雪地、小狐狸、小熊",
        "knowledgePoint": null,
        "storyBeat": "寻找甜味办法",
        "shotGoal": "用情绪转折镜头推进“寻找甜味办法”，动作温和且不改变原图关系。",
        "reviewFocus": [
          "剧情动作是否清楚：寻找甜味办法",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "visualAnchors": [
          "山楂树",
          "全画幅",
          "森林",
          "雪地",
          "小狐狸",
          "小熊"
        ],
        "riskNotes": [
          "保持输入图事实，不新增主要角色"
        ],
        "durationPlan": {
          "narrationDurationSeconds": null,
          "targetClipDurationSeconds": 8,
          "strategy": "default_scene_duration_until_audio_probe",
          "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
        },
        "status": "待审看",
        "statusTone": "yellow",
        "duration": 8,
        "image": "/assets/harness/hawthorn/story/image_6.jpg",
        "intent": "延续“山楂树”故事线，表现本页剧情：小熊灵机一动，跑回家抱来了一大罐金黄色的蜂蜜！他兴奋地招呼小狐狸：“我有一个绝妙的好主意！”",
        "motion": "角色做小幅、清晰、温和的动作，服务当前剧情。",
        "camera": "固定或极轻微平移，保持原图构图稳定。",
        "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
        "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptBlocks": [
          {
            "id": "source_fidelity",
            "label": "来源保真",
            "icon": "image_search",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
          },
          {
            "id": "track_context",
            "label": "轨道上下文",
            "icon": "account_tree",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
          },
          {
            "id": "intent",
            "label": "镜头意图",
            "icon": "fact_check",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "延续“山楂树”故事线，表现本页剧情：小熊灵机一动，跑回家抱来了一大罐金黄色的蜂蜜！他兴奋地招呼小狐狸：“我有一个绝妙的好主意！”"
          },
          {
            "id": "scene_type",
            "label": "分镜类型",
            "icon": "view_timeline",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "故事情绪镜头，突出角色表情和温柔节奏。"
          },
          {
            "id": "visual_anchors",
            "label": "视觉锚点",
            "icon": "center_focus_strong",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "山楂树、全画幅、森林、雪地、小狐狸、小熊"
          },
          {
            "id": "subject_motion",
            "label": "主体运动",
            "icon": "directions_run",
            "blockType": "subjectMotion",
            "required": true,
            "editable": true,
            "text": "角色做小幅、清晰、温和的动作，服务当前剧情。"
          },
          {
            "id": "camera_motion",
            "label": "镜头运动",
            "icon": "videocam",
            "blockType": "cameraMotion",
            "required": true,
            "editable": true,
            "text": "固定或极轻微平移，保持原图构图稳定。"
          },
          {
            "id": "style_continuity",
            "label": "风格一致",
            "icon": "palette",
            "blockType": "style",
            "required": true,
            "editable": true,
            "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
          },
          {
            "id": "asset_continuity",
            "label": "资产一致",
            "icon": "hub",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
          },
          {
            "id": "audio_sync",
            "label": "音频节奏",
            "icon": "graphic_eq",
            "blockType": "audioSync",
            "required": true,
            "editable": true,
            "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
          },
          {
            "id": "negative_rules",
            "label": "避免事项",
            "icon": "block",
            "blockType": "negative",
            "required": true,
            "editable": true,
            "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
          }
        ],
        "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：小熊灵机一动，跑回家抱来了一大罐金黄色的蜂蜜！他兴奋地招呼小狐狸：“我有一个绝妙的好主意！”\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：山楂树、全画幅、森林、雪地、小狐狸、小熊\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptDraftId": "prompt_draft_906564fd71cd",
        "promptGeneratedBy": "mockTextProvider",
        "trackPromptPlanId": "track_prompt_plan_5f98a7c00b04",
        "sceneType": "情绪转折",
        "sceneTypeId": "story_emotion",
        "sceneTypeLabel": "情绪转折",
        "imageFile": "image_6.jpg",
        "audioFile": "audio_6.mp3"
      },
      {
        "id": "story_07",
        "sourceSceneId": "scene_a910ff7462d1",
        "number": "07",
        "title": "寻找甜味办法",
        "summary": "表现寻找甜味办法，保持角色动作和情绪连续。",
        "text": "他们找来细树枝，把山楂串起来，厚厚地裹上一层甜甜的蜂蜜，然后整整齐齐地插在雪地里，让寒风吹拂。",
        "imagePrompt": "小熊，脖子上围着红色围巾的胖乎乎棕熊，正低着头专注地用一根细树枝将红色的果实串起来。旁边的小狐狸，有着黑色鼻头和橙红色皮毛，正小心翼翼地拿着一串果子伸进矮胖黄褐色的蜂蜜罐里，蜂蜜罐表面是粗糙的黄褐色，罐口有金黄色粘稠液体溢出。雪地里已经整整齐齐地插着几串裹着金黄色蜂蜜的红色果子串。背景是一棵粗壮的山楂树，露出深褐色的带有粗糙裂纹的树干。近景，略带俯视的角度，展现制作过程的专注细节。全画幅，无边框，场景延伸到画面所有边缘。",
        "sourceTextSummary": "他们找来细树枝，把山楂串起来，厚厚地裹上一层甜甜的蜂蜜，然后整整齐齐地插在雪地里，让寒风吹拂。",
        "visualBrief": "山楂树、全画幅、雪地、果实、小狐狸、小熊",
        "knowledgePoint": null,
        "storyBeat": "寻找甜味办法",
        "shotGoal": "用角色行动镜头推进“寻找甜味办法”，动作温和且不改变原图关系。",
        "reviewFocus": [
          "剧情动作是否清楚：寻找甜味办法",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "visualAnchors": [
          "山楂树",
          "全画幅",
          "雪地",
          "果实",
          "小狐狸",
          "小熊"
        ],
        "riskNotes": [
          "保持输入图事实，不新增主要角色",
          "特写镜头需避免主体变形和边缘闪烁"
        ],
        "durationPlan": {
          "narrationDurationSeconds": null,
          "targetClipDurationSeconds": 8,
          "strategy": "default_scene_duration_until_audio_probe",
          "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
        },
        "status": "待审看",
        "statusTone": "yellow",
        "duration": 8,
        "image": "/assets/harness/hawthorn/story/image_7.jpg",
        "intent": "延续“山楂树”故事线，表现本页剧情：他们找来细树枝，把山楂串起来，厚厚地裹上一层甜甜的蜂蜜，然后整整齐齐地插在雪地里，让寒风吹拂。",
        "motion": "角色做小幅、清晰、温和的动作，服务当前剧情。",
        "camera": "固定或极轻微平移，保持原图构图稳定。",
        "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
        "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptBlocks": [
          {
            "id": "source_fidelity",
            "label": "来源保真",
            "icon": "image_search",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
          },
          {
            "id": "track_context",
            "label": "轨道上下文",
            "icon": "account_tree",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
          },
          {
            "id": "intent",
            "label": "镜头意图",
            "icon": "fact_check",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "延续“山楂树”故事线，表现本页剧情：他们找来细树枝，把山楂串起来，厚厚地裹上一层甜甜的蜂蜜，然后整整齐齐地插在雪地里，让寒风吹拂。"
          },
          {
            "id": "scene_type",
            "label": "分镜类型",
            "icon": "view_timeline",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "故事角色行动镜头，用小幅动作表达剧情。"
          },
          {
            "id": "visual_anchors",
            "label": "视觉锚点",
            "icon": "center_focus_strong",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "山楂树、全画幅、雪地、果实、小狐狸、小熊"
          },
          {
            "id": "subject_motion",
            "label": "主体运动",
            "icon": "directions_run",
            "blockType": "subjectMotion",
            "required": true,
            "editable": true,
            "text": "角色做小幅、清晰、温和的动作，服务当前剧情。"
          },
          {
            "id": "camera_motion",
            "label": "镜头运动",
            "icon": "videocam",
            "blockType": "cameraMotion",
            "required": true,
            "editable": true,
            "text": "固定或极轻微平移，保持原图构图稳定。"
          },
          {
            "id": "style_continuity",
            "label": "风格一致",
            "icon": "palette",
            "blockType": "style",
            "required": true,
            "editable": true,
            "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
          },
          {
            "id": "asset_continuity",
            "label": "资产一致",
            "icon": "hub",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
          },
          {
            "id": "audio_sync",
            "label": "音频节奏",
            "icon": "graphic_eq",
            "blockType": "audioSync",
            "required": true,
            "editable": true,
            "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
          },
          {
            "id": "negative_rules",
            "label": "避免事项",
            "icon": "block",
            "blockType": "negative",
            "required": true,
            "editable": true,
            "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
          }
        ],
        "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：他们找来细树枝，把山楂串起来，厚厚地裹上一层甜甜的蜂蜜，然后整整齐齐地插在雪地里，让寒风吹拂。\n分镜类型：故事角色行动镜头，用小幅动作表达剧情。\n视觉锚点：山楂树、全画幅、雪地、果实、小狐狸、小熊\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptDraftId": "prompt_draft_be87700f300f",
        "promptGeneratedBy": "mockTextProvider",
        "trackPromptPlanId": "track_prompt_plan_5f98a7c00b04",
        "sceneType": "角色行动",
        "sceneTypeId": "story_character_action",
        "sceneTypeLabel": "角色行动",
        "imageFile": "image_7.jpg",
        "audioFile": "audio_7.mp3"
      },
      {
        "id": "story_08",
        "sourceSceneId": "scene_5edf47404267",
        "number": "08",
        "title": "寻找甜味办法",
        "summary": "表现寻找甜味办法，保持角色动作和情绪连续。",
        "text": "等蜂蜜冻成了脆硬的糖壳，小狐狸咬了一口。“咔嚓！”脆甜的糖衣配上酸软的果肉，味道简直太棒啦！",
        "imagePrompt": "小狐狸，有着极其蓬松带有亮白色尖端的大尾巴和橙红色皮毛，正开心地闭着眼睛，两只前爪捧着一串裹着透明冰硬蜂蜜糖壳的红果子，嘴巴刚刚咬下一口。旁边的小熊，戴着红色围巾的胖乎乎棕熊，站在一旁咧开嘴开心地笑，手里也举着一串蜂蜜红果。背景是山楂树深褐色的粗糙树干和挂着积雪的带有细小斑点的亮红色圆果。特写，平视角度，晶莹剔透的糖壳在冬季阳光下闪烁着蜂蜜金色的微光。全画幅，无边框，场景延伸到画面所有边缘。",
        "sourceTextSummary": "等蜂蜜冻成了脆硬的糖壳，小狐狸咬了一口。“咔嚓！”脆甜的糖衣配上酸软的果肉，味道简直太棒啦！",
        "visualBrief": "山楂树、全画幅、小狐狸、小熊",
        "knowledgePoint": null,
        "storyBeat": "寻找甜味办法",
        "shotGoal": "用情绪转折镜头推进“寻找甜味办法”，动作温和且不改变原图关系。",
        "reviewFocus": [
          "剧情动作是否清楚：寻找甜味办法",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "visualAnchors": [
          "山楂树",
          "全画幅",
          "小狐狸",
          "小熊"
        ],
        "riskNotes": [
          "保持输入图事实，不新增主要角色",
          "特写镜头需避免主体变形和边缘闪烁"
        ],
        "durationPlan": {
          "narrationDurationSeconds": null,
          "targetClipDurationSeconds": 8,
          "strategy": "default_scene_duration_until_audio_probe",
          "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
        },
        "status": "待审看",
        "statusTone": "yellow",
        "duration": 8,
        "image": "/assets/harness/hawthorn/story/image_8.jpg",
        "intent": "延续“山楂树”故事线，表现本页剧情：等蜂蜜冻成了脆硬的糖壳，小狐狸咬了一口。“咔嚓！”脆甜的糖衣配上酸软的果肉，味道简直太棒啦！",
        "motion": "通过轻微表情和姿态变化表现情绪。",
        "camera": "固定或极轻微平移，保持原图构图稳定。",
        "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
        "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptBlocks": [
          {
            "id": "source_fidelity",
            "label": "来源保真",
            "icon": "image_search",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
          },
          {
            "id": "track_context",
            "label": "轨道上下文",
            "icon": "account_tree",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
          },
          {
            "id": "intent",
            "label": "镜头意图",
            "icon": "fact_check",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "延续“山楂树”故事线，表现本页剧情：等蜂蜜冻成了脆硬的糖壳，小狐狸咬了一口。“咔嚓！”脆甜的糖衣配上酸软的果肉，味道简直太棒啦！"
          },
          {
            "id": "scene_type",
            "label": "分镜类型",
            "icon": "view_timeline",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "故事情绪镜头，突出角色表情和温柔节奏。"
          },
          {
            "id": "visual_anchors",
            "label": "视觉锚点",
            "icon": "center_focus_strong",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "山楂树、全画幅、小狐狸、小熊"
          },
          {
            "id": "subject_motion",
            "label": "主体运动",
            "icon": "directions_run",
            "blockType": "subjectMotion",
            "required": true,
            "editable": true,
            "text": "通过轻微表情和姿态变化表现情绪。"
          },
          {
            "id": "camera_motion",
            "label": "镜头运动",
            "icon": "videocam",
            "blockType": "cameraMotion",
            "required": true,
            "editable": true,
            "text": "固定或极轻微平移，保持原图构图稳定。"
          },
          {
            "id": "style_continuity",
            "label": "风格一致",
            "icon": "palette",
            "blockType": "style",
            "required": true,
            "editable": true,
            "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
          },
          {
            "id": "asset_continuity",
            "label": "资产一致",
            "icon": "hub",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
          },
          {
            "id": "audio_sync",
            "label": "音频节奏",
            "icon": "graphic_eq",
            "blockType": "audioSync",
            "required": true,
            "editable": true,
            "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
          },
          {
            "id": "negative_rules",
            "label": "避免事项",
            "icon": "block",
            "blockType": "negative",
            "required": true,
            "editable": true,
            "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
          }
        ],
        "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：等蜂蜜冻成了脆硬的糖壳，小狐狸咬了一口。“咔嚓！”脆甜的糖衣配上酸软的果肉，味道简直太棒啦！\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：山楂树、全画幅、小狐狸、小熊\n主体和环境运动：通过轻微表情和姿态变化表现情绪。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptDraftId": "prompt_draft_3c6440857e1f",
        "promptGeneratedBy": "mockTextProvider",
        "trackPromptPlanId": "track_prompt_plan_5f98a7c00b04",
        "sceneType": "情绪转折",
        "sceneTypeId": "story_emotion",
        "sceneTypeLabel": "情绪转折",
        "imageFile": "image_8.jpg",
        "audioFile": "audio_8.mp3"
      },
      {
        "id": "story_09",
        "sourceSceneId": "scene_553cc044b031",
        "number": "09",
        "title": "寻找甜味办法",
        "summary": "表现寻找甜味办法，保持角色动作和情绪连续。",
        "text": "从那以后，森林里多了一个新传统。每到大雪纷飞的冬天，大家都会聚在山楂树下，一起分享美味的蜂蜜红果串！",
        "imagePrompt": "小熊，系着红色围巾的圆滚滚棕熊，和小狐狸，有着明亮橙红色皮毛的赤狐，愉快地并肩坐在雪地里，各自手里拿着一串裹着晶莹糖壳的蜂蜜红果串，脸上洋溢着温馨满足的微笑。小熊和小狐狸身后是一棵巨大的山楂树，深褐色粗糙的树干如巨大的保护伞般展开，细长的枝条上落满了洁白的积雪和一簇簇带有细小斑点的亮红色圆果。全景，平视角度，大雪纷飞的冬季傍晚，周围弥漫着柔和温暖的光晕。全画幅，无边框，场景延伸到画面所有边缘。",
        "sourceTextSummary": "从那以后，森林里多了一个新传统。每到大雪纷飞的冬天，大家都会聚在山楂树下，一起分享美味的蜂蜜红果串！",
        "visualBrief": "山楂树、全画幅、雪地、小狐狸、小熊",
        "knowledgePoint": null,
        "storyBeat": "寻找甜味办法",
        "shotGoal": "用结尾收束镜头推进“寻找甜味办法”，动作温和且不改变原图关系。",
        "reviewFocus": [
          "剧情动作是否清楚：寻找甜味办法",
          "是否保持本页输入图构图和主体外观",
          "运动是否轻微稳定",
          "角色身份和表情是否没有漂移"
        ],
        "visualAnchors": [
          "山楂树",
          "全画幅",
          "雪地",
          "小狐狸",
          "小熊"
        ],
        "riskNotes": [
          "保持输入图事实，不新增主要角色"
        ],
        "durationPlan": {
          "narrationDurationSeconds": null,
          "targetClipDurationSeconds": 8,
          "strategy": "default_scene_duration_until_audio_probe",
          "note": "MVP Harness 暂未解析音频时长，先使用 8 秒默认片段。"
        },
        "status": "待审看",
        "statusTone": "yellow",
        "duration": 8,
        "image": "/assets/harness/hawthorn/story/image_9.jpg",
        "intent": "延续“山楂树”故事线，表现本页剧情：从那以后，森林里多了一个新传统。每到大雪纷飞的冬天，大家都会聚在山楂树下，一起分享美味的蜂蜜红果串！",
        "motion": "角色做小幅、清晰、温和的动作，服务当前剧情。",
        "camera": "固定或极轻微平移，保持原图构图稳定。",
        "keep": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n本镜头只使用本页画面事实；未确认的一致性候选不强制写入。",
        "avoid": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptBlocks": [
          {
            "id": "source_fidelity",
            "label": "来源保真",
            "icon": "image_search",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。"
          },
          {
            "id": "track_context",
            "label": "轨道上下文",
            "icon": "account_tree",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。"
          },
          {
            "id": "intent",
            "label": "镜头意图",
            "icon": "fact_check",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "延续“山楂树”故事线，表现本页剧情：从那以后，森林里多了一个新传统。每到大雪纷飞的冬天，大家都会聚在山楂树下，一起分享美味的蜂蜜红果串！"
          },
          {
            "id": "scene_type",
            "label": "分镜类型",
            "icon": "view_timeline",
            "blockType": "intent",
            "required": true,
            "editable": true,
            "text": "故事结尾收束镜头，保持柔和稳定。"
          },
          {
            "id": "visual_anchors",
            "label": "视觉锚点",
            "icon": "center_focus_strong",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "山楂树、全画幅、雪地、小狐狸、小熊"
          },
          {
            "id": "subject_motion",
            "label": "主体运动",
            "icon": "directions_run",
            "blockType": "subjectMotion",
            "required": true,
            "editable": true,
            "text": "角色做小幅、清晰、温和的动作，服务当前剧情。"
          },
          {
            "id": "camera_motion",
            "label": "镜头运动",
            "icon": "videocam",
            "blockType": "cameraMotion",
            "required": true,
            "editable": true,
            "text": "固定或极轻微平移，保持原图构图稳定。"
          },
          {
            "id": "style_continuity",
            "label": "风格一致",
            "icon": "palette",
            "blockType": "style",
            "required": true,
            "editable": true,
            "text": "保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。"
          },
          {
            "id": "asset_continuity",
            "label": "资产一致",
            "icon": "hub",
            "blockType": "continuity",
            "required": true,
            "editable": true,
            "text": "本镜头只使用本页画面事实；未确认的一致性候选不强制写入。"
          },
          {
            "id": "audio_sync",
            "label": "音频节奏",
            "icon": "graphic_eq",
            "blockType": "audioSync",
            "required": true,
            "editable": true,
            "text": "根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。"
          },
          {
            "id": "negative_rules",
            "label": "避免事项",
            "icon": "block",
            "blockType": "negative",
            "required": true,
            "editable": true,
            "text": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。"
          }
        ],
        "positivePrompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：从那以后，森林里多了一个新传统。每到大雪纷飞的冬天，大家都会聚在山楂树下，一起分享美味的蜂蜜红果串！\n分镜类型：故事结尾收束镜头，保持柔和稳定。\n视觉锚点：山楂树、全画幅、雪地、小狐狸、小熊\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
        "negativePrompt": "不要新增主要角色。\n不要改变角色身份、服装、颜色、比例和面部特征。\n不要改变场景结构。\n不要生成文字、水印、字幕、Logo。\n不要写实化、恐怖化、暗黑化。\n不要剧烈晃动、快速变焦、强烈运动模糊。\n不要让主体融化、变形、漂移或闪烁。",
        "promptDraftId": "prompt_draft_b0f9726b31c6",
        "promptGeneratedBy": "mockTextProvider",
        "trackPromptPlanId": "track_prompt_plan_5f98a7c00b04",
        "sceneType": "结尾收束",
        "sceneTypeId": "story_ending",
        "sceneTypeLabel": "结尾收束",
        "imageFile": "image_9.jpg",
        "audioFile": "audio_9.mp3"
      }
    ]
  }
};

export const harnessSceneTypeById = {
  "science_01": "主体介绍",
  "science_02": "细节特写",
  "science_03": "细节特写",
  "science_04": "细节特写",
  "science_05": "细节特写",
  "science_06": "细节特写",
  "science_07": "细节特写",
  "science_08": "细节特写",
  "story_01": "开场建立",
  "story_02": "情绪转折",
  "story_03": "情绪转折",
  "story_04": "过渡镜头",
  "story_05": "过渡镜头",
  "story_06": "情绪转折",
  "story_07": "角色行动",
  "story_08": "情绪转折",
  "story_09": "结尾收束"
};

export const harnessVersions = [
  {
    "id": "v1",
    "label": "V1",
    "status": "待审看",
    "image": "/assets/harness/hawthorn/science/image_1.jpg"
  },
  {
    "id": "v2",
    "label": "V2",
    "status": "待审看",
    "image": "/assets/harness/hawthorn/science/image_2.jpg"
  },
  {
    "id": "v3",
    "label": "V3",
    "status": "待审看",
    "image": "/assets/harness/hawthorn/science/image_3.jpg"
  }
];

export const harnessGenerationJobs = [
  {
    "id": "generation_job_c23fce93fed1",
    "sceneId": "science_01",
    "trackId": "science",
    "scene": "场景 01 · 冰糖葫芦从哪里来",
    "track": "科普视频",
    "model": "Wan 2.7 I2V",
    "status": "待审看",
    "statusTone": "green",
    "statusGroup": "review",
    "progress": 100,
    "progressLabel": "完成",
    "next": "进入片段审看",
    "duration": "8 秒",
    "ratio": "9:16",
    "startedAt": "今天 10:42",
    "eta": "已完成",
    "image": "/assets/harness/hawthorn/science/image_1.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物...\n分镜类型：科普开场建立镜头，清楚介绍主体和环境。\n视觉锚点：山楂树、树下、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：从原始构图轻微推进，保留完整场景关系。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "input": [
      "image_1.jpg",
      "audio_1.mp3",
      "Prompt v1",
      "TrackPlan 已绑定"
    ],
    "params": [
      "运动强度：中",
      "音频驱动：关闭",
      "prompt_extend：开启"
    ],
    "errorReason": "",
    "action": "去审看"
  },
  {
    "id": "generation_job_cbcd4b136f44",
    "sceneId": "science_02",
    "trackId": "science",
    "scene": "场景 02 · 北方耐寒环境",
    "track": "科普视频",
    "model": "Wan 2.7 I2V",
    "status": "待审看",
    "statusTone": "green",
    "statusGroup": "review",
    "progress": 100,
    "progressLabel": "完成",
    "next": "进入片段审看",
    "duration": "8 秒",
    "ratio": "9:16",
    "startedAt": "今天 10:42",
    "eta": "已完成",
    "image": "/assets/harness/hawthorn/science/image_2.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、果实\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "input": [
      "image_2.jpg",
      "audio_2.mp3",
      "Prompt v1",
      "TrackPlan 已绑定"
    ],
    "params": [
      "运动强度：中",
      "音频驱动：关闭",
      "prompt_extend：开启"
    ],
    "errorReason": "",
    "action": "去审看"
  },
  {
    "id": "generation_job_e182d4dea979",
    "sceneId": "science_03",
    "trackId": "science",
    "scene": "场景 03 · 枝条小刺与叶片结构",
    "track": "科普视频",
    "model": "Wan 2.7 I2V",
    "status": "待审看",
    "statusTone": "green",
    "statusGroup": "review",
    "progress": 100,
    "progressLabel": "完成",
    "next": "进入片段审看",
    "duration": "8 秒",
    "ratio": "9:16",
    "startedAt": "今天 10:42",
    "eta": "已完成",
    "image": "/assets/harness/hawthorn/science/image_3.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：如果你凑近观察山楂树的树枝，一定要小心哦！它的枝条上长着尖尖的小刺。这些刺就像它拿在手里的防身武器，可以...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、叶子、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "input": [
      "image_3.jpg",
      "audio_3.mp3",
      "Prompt v1",
      "TrackPlan 已绑定"
    ],
    "params": [
      "运动强度：中",
      "音频驱动：关闭",
      "prompt_extend：开启"
    ],
    "errorReason": "",
    "action": "去审看"
  },
  {
    "id": "generation_job_96e3cf08e6f5",
    "sceneId": "science_04",
    "trackId": "science",
    "scene": "场景 04 · 春天开花与授粉",
    "track": "科普视频",
    "model": "Wan 2.7 I2V",
    "status": "待审看",
    "statusTone": "green",
    "statusGroup": "review",
    "progress": 100,
    "progressLabel": "完成",
    "next": "进入片段审看",
    "duration": "8 秒",
    "ratio": "9:16",
    "startedAt": "今天 10:42",
    "eta": "已完成",
    "image": "/assets/harness/hawthorn/science/image_4.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：到了温暖的春天，山楂树会开出一簇簇雪白的小花。不过，如果你凑过去闻一闻，会发现它并没有浓郁的香气，反而有...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、花朵、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "input": [
      "image_4.jpg",
      "audio_4.mp3",
      "Prompt v1",
      "TrackPlan 已绑定"
    ],
    "params": [
      "运动强度：中",
      "音频驱动：关闭",
      "prompt_extend：开启"
    ],
    "errorReason": "",
    "action": "去审看"
  },
  {
    "id": "generation_job_d9dc7a33d9a1",
    "sceneId": "science_05",
    "trackId": "science",
    "scene": "场景 05 · 果实成熟变红",
    "track": "科普视频",
    "model": "Wan 2.7 I2V",
    "status": "待审看",
    "statusTone": "green",
    "statusGroup": "review",
    "progress": 100,
    "progressLabel": "完成",
    "next": "进入片段审看",
    "duration": "8 秒",
    "ratio": "9:16",
    "startedAt": "今天 10:42",
    "eta": "已完成",
    "image": "/assets/harness/hawthorn/science/image_5.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：秋天一到，神奇的魔法出现了。山楂树上的果子从绿色变成了鲜艳的深红色。为什么要变成这么显眼的红色呢？原来，...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、山楂果、果实、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "input": [
      "image_5.jpg",
      "audio_5.mp3",
      "Prompt v1",
      "TrackPlan 已绑定"
    ],
    "params": [
      "运动强度：中",
      "音频驱动：关闭",
      "prompt_extend：开启"
    ],
    "errorReason": "",
    "action": "去审看"
  },
  {
    "id": "generation_job_76bc76f5bd15",
    "sceneId": "science_06",
    "trackId": "science",
    "scene": "场景 06 · 山楂果皮孔",
    "track": "科普视频",
    "model": "Wan 2.7 I2V",
    "status": "待审看",
    "statusTone": "green",
    "statusGroup": "review",
    "progress": 100,
    "progressLabel": "完成",
    "next": "进入片段审看",
    "duration": "8 秒",
    "ratio": "9:16",
    "startedAt": "今天 10:42",
    "eta": "已完成",
    "image": "/assets/harness/hawthorn/science/image_6.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：仔细观察一颗红红的山楂果，你能发现它表面散布着许多浅色的小斑点吗？千万别以为这是果子生病了，这其实是果皮...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、山楂果、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "input": [
      "image_6.jpg",
      "audio_6.mp3",
      "Prompt v1",
      "TrackPlan 已绑定"
    ],
    "params": [
      "运动强度：中",
      "音频驱动：关闭",
      "prompt_extend：开启"
    ],
    "errorReason": "",
    "action": "去审看"
  },
  {
    "id": "generation_job_4b6c019177aa",
    "sceneId": "science_07",
    "trackId": "science",
    "scene": "场景 07 · 冰糖葫芦从哪里来",
    "track": "科普视频",
    "model": "Wan 2.7 I2V",
    "status": "待审看",
    "statusTone": "green",
    "statusGroup": "review",
    "progress": 100,
    "progressLabel": "完成",
    "next": "进入片段审看",
    "duration": "8 秒",
    "ratio": "9:16",
    "startedAt": "今天 10:42",
    "eta": "已完成",
    "image": "/assets/harness/hawthorn/science/image_7.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：人们把这些红果子摘下来，串在竹签上，裹上一层熬好的糖浆，就变成了大家最爱吃的冰糖葫芦！山楂不仅吃起来酸甜...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、山楂果、叶子\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "input": [
      "image_7.jpg",
      "audio_7.mp3",
      "Prompt v1",
      "TrackPlan 已绑定"
    ],
    "params": [
      "运动强度：中",
      "音频驱动：关闭",
      "prompt_extend：开启"
    ],
    "errorReason": "",
    "action": "去审看"
  },
  {
    "id": "generation_job_a4cc9106c857",
    "sceneId": "science_08",
    "trackId": "science",
    "scene": "场景 08 · 冰糖葫芦从哪里来",
    "track": "科普视频",
    "model": "Wan 2.7 I2V",
    "status": "待审看",
    "statusTone": "green",
    "statusGroup": "review",
    "progress": 100,
    "progressLabel": "完成",
    "next": "进入片段审看",
    "duration": "8 秒",
    "ratio": "9:16",
    "startedAt": "今天 10:42",
    "eta": "已完成",
    "image": "/assets/harness/hawthorn/science/image_8.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：当小动物们吃掉大自然里的山楂后，果肉里那几颗坚硬的种子会随着它们的便便落在新的土地上。经过春雨的滋润，这...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "input": [
      "image_8.jpg",
      "audio_8.mp3",
      "Prompt v1",
      "TrackPlan 已绑定"
    ],
    "params": [
      "运动强度：中",
      "音频驱动：关闭",
      "prompt_extend：开启"
    ],
    "errorReason": "",
    "action": "去审看"
  },
  {
    "id": "generation_job_569442447d01",
    "sceneId": "story_01",
    "trackId": "story",
    "scene": "场景 01 · 发现红果",
    "track": "故事视频",
    "model": "Wan 2.7 I2V",
    "status": "待审看",
    "statusTone": "green",
    "statusGroup": "review",
    "progress": 100,
    "progressLabel": "完成",
    "next": "进入片段审看",
    "duration": "8 秒",
    "ratio": "9:16",
    "startedAt": "今天 10:36",
    "eta": "已完成",
    "image": "/assets/harness/hawthorn/story/image_1.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。\n分镜类型：故事开场建立镜头，呈现地点、气氛和角色关系。\n视觉锚点：山楂树、全画幅、山坡、小狐狸、小熊\n主体和环境运动：保持绘本式轻微动态，镜头节奏舒缓。\n镜头运动：从原始构图轻微推进，保留完整场景关系。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "input": [
      "image_1.jpg",
      "audio_1.mp3",
      "Prompt v1",
      "TrackPlan 已绑定"
    ],
    "params": [
      "运动强度：中",
      "音频驱动：关闭",
      "prompt_extend：开启"
    ],
    "errorReason": "",
    "action": "去审看"
  },
  {
    "id": "generation_job_c134f5a21499",
    "sceneId": "story_02",
    "trackId": "story",
    "scene": "场景 02 · 尝到酸果",
    "track": "故事视频",
    "model": "Wan 2.7 I2V",
    "status": "待审看",
    "statusTone": "green",
    "statusGroup": "review",
    "progress": 100,
    "progressLabel": "完成",
    "next": "进入片段审看",
    "duration": "8 秒",
    "ratio": "9:16",
    "startedAt": "今天 10:36",
    "eta": "已完成",
    "image": "/assets/harness/hawthorn/story/image_2.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：山楂树、全画幅、自然光、果实、小狐狸\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "input": [
      "image_2.jpg",
      "audio_2.mp3",
      "Prompt v1",
      "TrackPlan 已绑定"
    ],
    "params": [
      "运动强度：中",
      "音频驱动：关闭",
      "prompt_extend：开启"
    ],
    "errorReason": "",
    "action": "去审看"
  },
  {
    "id": "generation_job_160f35c5a070",
    "sceneId": "story_03",
    "trackId": "story",
    "scene": "场景 03 · 酸味反应",
    "track": "故事视频",
    "model": "Wan 2.7 I2V",
    "status": "待审看",
    "statusTone": "green",
    "statusGroup": "review",
    "progress": 100,
    "progressLabel": "完成",
    "next": "进入片段审看",
    "duration": "8 秒",
    "ratio": "9:16",
    "startedAt": "今天 10:36",
    "eta": "已完成",
    "image": "/assets/harness/hawthorn/story/image_3.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊酸得舌头打结，捂着毛茸茸的脸颊在草地上直打滚。\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：山楂树、全画幅、小熊\n主体和环境运动：通过轻微表情和姿态变化表现情绪。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "input": [
      "image_3.jpg",
      "audio_3.mp3",
      "Prompt v1",
      "TrackPlan 已绑定"
    ],
    "params": [
      "运动强度：中",
      "音频驱动：关闭",
      "prompt_extend：开启"
    ],
    "errorReason": "",
    "action": "去审看"
  },
  {
    "id": "generation_job_3a8f74189849",
    "sceneId": "story_04",
    "trackId": "story",
    "scene": "场景 04 · 小熊排除线索",
    "track": "故事视频",
    "model": "Wan 2.7 I2V",
    "status": "待审看",
    "statusTone": "green",
    "statusGroup": "review",
    "progress": 100,
    "progressLabel": "完成",
    "next": "进入片段审看",
    "duration": "8 秒",
    "ratio": "9:16",
    "startedAt": "今天 10:36",
    "eta": "已完成",
    "image": "/assets/harness/hawthorn/story/image_4.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：这红红的果子虽然好看，但实在太酸啦！小动物们只能望着满树的果实叹气，谁也不敢再去偷偷尝一口。\n分镜类型：故事过渡镜头，平稳连接前后场景。\n视觉锚点：山楂树、全画幅、山坡、小狐狸、小熊\n主体和环境运动：保持绘本式轻微动态，镜头节奏舒缓。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "input": [
      "image_4.jpg",
      "audio_4.mp3",
      "Prompt v1",
      "TrackPlan 已绑定"
    ],
    "params": [
      "运动强度：中",
      "音频驱动：关闭",
      "prompt_extend：开启"
    ],
    "errorReason": "",
    "action": "去审看"
  },
  {
    "id": "generation_job_5186601363a8",
    "sceneId": "story_05",
    "trackId": "story",
    "scene": "场景 05 · 小熊排除线索",
    "track": "故事视频",
    "model": "Wan 2.7 I2V",
    "status": "待审看",
    "statusTone": "green",
    "statusGroup": "review",
    "progress": 100,
    "progressLabel": "完成",
    "next": "进入片段审看",
    "duration": "8 秒",
    "ratio": "9:16",
    "startedAt": "今天 10:36",
    "eta": "已完成",
    "image": "/assets/harness/hawthorn/story/image_5.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：冬天来了，大雪覆盖了森林。红红的山楂果顶着白白的厚雪，看起来诱人极了。小熊的肚子咕噜噜叫了起来。\n分镜类型：故事过渡镜头，平稳连接前后场景。\n视觉锚点：山楂树、全画幅、森林、果实、小熊\n主体和环境运动：保持绘本式轻微动态，镜头节奏舒缓。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "input": [
      "image_5.jpg",
      "audio_5.mp3",
      "Prompt v1",
      "TrackPlan 已绑定"
    ],
    "params": [
      "运动强度：中",
      "音频驱动：关闭",
      "prompt_extend：开启"
    ],
    "errorReason": "",
    "action": "去审看"
  },
  {
    "id": "generation_job_a2cae83be7aa",
    "sceneId": "story_06",
    "trackId": "story",
    "scene": "场景 06 · 寻找甜味办法",
    "track": "故事视频",
    "model": "Wan 2.7 I2V",
    "status": "待审看",
    "statusTone": "green",
    "statusGroup": "review",
    "progress": 100,
    "progressLabel": "完成",
    "next": "进入片段审看",
    "duration": "8 秒",
    "ratio": "9:16",
    "startedAt": "今天 10:36",
    "eta": "已完成",
    "image": "/assets/harness/hawthorn/story/image_6.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：小熊灵机一动，跑回家抱来了一大罐金黄色的蜂蜜！他兴奋地招呼小狐狸：“我有一个绝妙的好主意！”\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：山楂树、全画幅、森林、雪地、小狐狸、小熊\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "input": [
      "image_6.jpg",
      "audio_6.mp3",
      "Prompt v1",
      "TrackPlan 已绑定"
    ],
    "params": [
      "运动强度：中",
      "音频驱动：关闭",
      "prompt_extend：开启"
    ],
    "errorReason": "",
    "action": "去审看"
  },
  {
    "id": "generation_job_9173048fe17a",
    "sceneId": "story_07",
    "trackId": "story",
    "scene": "场景 07 · 寻找甜味办法",
    "track": "故事视频",
    "model": "Wan 2.7 I2V",
    "status": "待审看",
    "statusTone": "green",
    "statusGroup": "review",
    "progress": 100,
    "progressLabel": "完成",
    "next": "进入片段审看",
    "duration": "8 秒",
    "ratio": "9:16",
    "startedAt": "今天 10:36",
    "eta": "已完成",
    "image": "/assets/harness/hawthorn/story/image_7.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：他们找来细树枝，把山楂串起来，厚厚地裹上一层甜甜的蜂蜜，然后整整齐齐地插在雪地里，让寒风吹拂。\n分镜类型：故事角色行动镜头，用小幅动作表达剧情。\n视觉锚点：山楂树、全画幅、雪地、果实、小狐狸、小熊\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "input": [
      "image_7.jpg",
      "audio_7.mp3",
      "Prompt v1",
      "TrackPlan 已绑定"
    ],
    "params": [
      "运动强度：中",
      "音频驱动：关闭",
      "prompt_extend：开启"
    ],
    "errorReason": "",
    "action": "去审看"
  },
  {
    "id": "generation_job_fd61992bd8d1",
    "sceneId": "story_08",
    "trackId": "story",
    "scene": "场景 08 · 寻找甜味办法",
    "track": "故事视频",
    "model": "Wan 2.7 I2V",
    "status": "待审看",
    "statusTone": "green",
    "statusGroup": "review",
    "progress": 100,
    "progressLabel": "完成",
    "next": "进入片段审看",
    "duration": "8 秒",
    "ratio": "9:16",
    "startedAt": "今天 10:36",
    "eta": "已完成",
    "image": "/assets/harness/hawthorn/story/image_8.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：等蜂蜜冻成了脆硬的糖壳，小狐狸咬了一口。“咔嚓！”脆甜的糖衣配上酸软的果肉，味道简直太棒啦！\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：山楂树、全画幅、小狐狸、小熊\n主体和环境运动：通过轻微表情和姿态变化表现情绪。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "input": [
      "image_8.jpg",
      "audio_8.mp3",
      "Prompt v1",
      "TrackPlan 已绑定"
    ],
    "params": [
      "运动强度：中",
      "音频驱动：关闭",
      "prompt_extend：开启"
    ],
    "errorReason": "",
    "action": "去审看"
  },
  {
    "id": "generation_job_f125906a04b7",
    "sceneId": "story_09",
    "trackId": "story",
    "scene": "场景 09 · 寻找甜味办法",
    "track": "故事视频",
    "model": "Wan 2.7 I2V",
    "status": "待审看",
    "statusTone": "green",
    "statusGroup": "review",
    "progress": 100,
    "progressLabel": "完成",
    "next": "进入片段审看",
    "duration": "8 秒",
    "ratio": "9:16",
    "startedAt": "今天 10:36",
    "eta": "已完成",
    "image": "/assets/harness/hawthorn/story/image_9.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：从那以后，森林里多了一个新传统。每到大雪纷飞的冬天，大家都会聚在山楂树下，一起分享美味的蜂蜜红果串！\n分镜类型：故事结尾收束镜头，保持柔和稳定。\n视觉锚点：山楂树、全画幅、雪地、小狐狸、小熊\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "input": [
      "image_9.jpg",
      "audio_9.mp3",
      "Prompt v1",
      "TrackPlan 已绑定"
    ],
    "params": [
      "运动强度：中",
      "音频驱动：关闭",
      "prompt_extend：开启"
    ],
    "errorReason": "",
    "action": "去审看"
  }
];

export const harnessReviewClips = [
  {
    "id": "clip_3cf50cf810cc",
    "sceneId": "science_01",
    "trackId": "science",
    "scene": "场景 01 · 冰糖葫芦从哪里来",
    "track": "科普视频",
    "status": "待审看",
    "tone": "yellow",
    "version": "V1",
    "versionCount": 1,
    "duration": "8 秒",
    "ratio": "9:16",
    "image": "/assets/harness/hawthorn/science/image_1.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物...\n分镜类型：科普开场建立镜头，清楚介绍主体和环境。\n视觉锚点：山楂树、树下、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：从原始构图轻微推进，保留完整场景关系。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "audio": "audio_1.mp3",
    "source": "Mock Video Provider · 今天 10:42",
    "checklist": [
      "知识点是否准确：冰糖葫芦从哪里来",
      "是否保持本页输入图构图和主体外观",
      "运动是否轻微稳定",
      "角色身份和表情是否没有漂移"
    ],
    "versions": [
      {
        "label": "V1",
        "status": "当前",
        "image": "/assets/harness/hawthorn/science/image_1.jpg"
      }
    ]
  },
  {
    "id": "clip_a70359575c95",
    "sceneId": "science_02",
    "trackId": "science",
    "scene": "场景 02 · 北方耐寒环境",
    "track": "科普视频",
    "status": "待审看",
    "tone": "yellow",
    "version": "V1",
    "versionCount": 1,
    "duration": "8 秒",
    "ratio": "9:16",
    "image": "/assets/harness/hawthorn/science/image_2.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、果实\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "audio": "audio_2.mp3",
    "source": "Mock Video Provider · 今天 10:42",
    "checklist": [
      "知识点是否准确：北方耐寒环境",
      "是否保持本页输入图构图和主体外观",
      "运动是否轻微稳定"
    ],
    "versions": [
      {
        "label": "V1",
        "status": "当前",
        "image": "/assets/harness/hawthorn/science/image_2.jpg"
      }
    ]
  },
  {
    "id": "clip_8cc2f2ade31f",
    "sceneId": "science_03",
    "trackId": "science",
    "scene": "场景 03 · 枝条小刺与叶片结构",
    "track": "科普视频",
    "status": "待审看",
    "tone": "yellow",
    "version": "V1",
    "versionCount": 1,
    "duration": "8 秒",
    "ratio": "9:16",
    "image": "/assets/harness/hawthorn/science/image_3.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：如果你凑近观察山楂树的树枝，一定要小心哦！它的枝条上长着尖尖的小刺。这些刺就像它拿在手里的防身武器，可以...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、叶子、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "audio": "audio_3.mp3",
    "source": "Mock Video Provider · 今天 10:42",
    "checklist": [
      "知识点是否准确：枝条小刺与叶片结构",
      "是否保持本页输入图构图和主体外观",
      "运动是否轻微稳定",
      "角色身份和表情是否没有漂移"
    ],
    "versions": [
      {
        "label": "V1",
        "status": "当前",
        "image": "/assets/harness/hawthorn/science/image_3.jpg"
      }
    ]
  },
  {
    "id": "clip_8a34f06c2e19",
    "sceneId": "science_04",
    "trackId": "science",
    "scene": "场景 04 · 春天开花与授粉",
    "track": "科普视频",
    "status": "待审看",
    "tone": "yellow",
    "version": "V1",
    "versionCount": 1,
    "duration": "8 秒",
    "ratio": "9:16",
    "image": "/assets/harness/hawthorn/science/image_4.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：到了温暖的春天，山楂树会开出一簇簇雪白的小花。不过，如果你凑过去闻一闻，会发现它并没有浓郁的香气，反而有...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、花朵、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "audio": "audio_4.mp3",
    "source": "Mock Video Provider · 今天 10:42",
    "checklist": [
      "知识点是否准确：春天开花与授粉",
      "是否保持本页输入图构图和主体外观",
      "运动是否轻微稳定",
      "角色身份和表情是否没有漂移"
    ],
    "versions": [
      {
        "label": "V1",
        "status": "当前",
        "image": "/assets/harness/hawthorn/science/image_4.jpg"
      }
    ]
  },
  {
    "id": "clip_5f8aeb0aefb9",
    "sceneId": "science_05",
    "trackId": "science",
    "scene": "场景 05 · 果实成熟变红",
    "track": "科普视频",
    "status": "待审看",
    "tone": "yellow",
    "version": "V1",
    "versionCount": 1,
    "duration": "8 秒",
    "ratio": "9:16",
    "image": "/assets/harness/hawthorn/science/image_5.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：秋天一到，神奇的魔法出现了。山楂树上的果子从绿色变成了鲜艳的深红色。为什么要变成这么显眼的红色呢？原来，...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、山楂果、果实、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "audio": "audio_5.mp3",
    "source": "Mock Video Provider · 今天 10:42",
    "checklist": [
      "知识点是否准确：果实成熟变红",
      "是否保持本页输入图构图和主体外观",
      "运动是否轻微稳定",
      "角色身份和表情是否没有漂移"
    ],
    "versions": [
      {
        "label": "V1",
        "status": "当前",
        "image": "/assets/harness/hawthorn/science/image_5.jpg"
      }
    ]
  },
  {
    "id": "clip_1ebea6f8b5a2",
    "sceneId": "science_06",
    "trackId": "science",
    "scene": "场景 06 · 山楂果皮孔",
    "track": "科普视频",
    "status": "待审看",
    "tone": "yellow",
    "version": "V1",
    "versionCount": 1,
    "duration": "8 秒",
    "ratio": "9:16",
    "image": "/assets/harness/hawthorn/science/image_6.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：仔细观察一颗红红的山楂果，你能发现它表面散布着许多浅色的小斑点吗？千万别以为这是果子生病了，这其实是果皮...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、山楂果、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "audio": "audio_6.mp3",
    "source": "Mock Video Provider · 今天 10:42",
    "checklist": [
      "知识点是否准确：山楂果皮孔",
      "是否保持本页输入图构图和主体外观",
      "运动是否轻微稳定",
      "角色身份和表情是否没有漂移"
    ],
    "versions": [
      {
        "label": "V1",
        "status": "当前",
        "image": "/assets/harness/hawthorn/science/image_6.jpg"
      }
    ]
  },
  {
    "id": "clip_a63cf8020c2f",
    "sceneId": "science_07",
    "trackId": "science",
    "scene": "场景 07 · 冰糖葫芦从哪里来",
    "track": "科普视频",
    "status": "待审看",
    "tone": "yellow",
    "version": "V1",
    "versionCount": 1,
    "duration": "8 秒",
    "ratio": "9:16",
    "image": "/assets/harness/hawthorn/science/image_7.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：人们把这些红果子摘下来，串在竹签上，裹上一层熬好的糖浆，就变成了大家最爱吃的冰糖葫芦！山楂不仅吃起来酸甜...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、山楂果、叶子\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "audio": "audio_7.mp3",
    "source": "Mock Video Provider · 今天 10:42",
    "checklist": [
      "知识点是否准确：冰糖葫芦从哪里来",
      "是否保持本页输入图构图和主体外观",
      "运动是否轻微稳定",
      "细节是否没有变形或闪烁"
    ],
    "versions": [
      {
        "label": "V1",
        "status": "当前",
        "image": "/assets/harness/hawthorn/science/image_7.jpg"
      }
    ]
  },
  {
    "id": "clip_3fb0974a4cc5",
    "sceneId": "science_08",
    "trackId": "science",
    "scene": "场景 08 · 冰糖葫芦从哪里来",
    "track": "科普视频",
    "status": "待审看",
    "tone": "yellow",
    "version": "V1",
    "versionCount": 1,
    "duration": "8 秒",
    "ratio": "9:16",
    "image": "/assets/harness/hawthorn/science/image_8.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：科普视频：你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。 山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因...；轨道结构：建立山楂树的整体认识 / 按页观察外形、结构、环境或变化 / 用稳定镜头突出知识点。\n镜头意图：围绕“山楂树”准确表达本页知识点：当小动物们吃掉大自然里的山楂后，果肉里那几颗坚硬的种子会随着它们的便便落在新的土地上。经过春雨的滋润，这...\n分镜类型：科普细节特写，缓慢呈现局部结构。\n视觉锚点：山楂树、红松鼠果果\n主体和环境运动：围绕本页知识点做极轻微细节动态，保持结构准确。\n镜头运动：缓慢推近到细节，镜头稳定，不旋转。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "audio": "audio_8.mp3",
    "source": "Mock Video Provider · 今天 10:42",
    "checklist": [
      "知识点是否准确：冰糖葫芦从哪里来",
      "是否保持本页输入图构图和主体外观",
      "运动是否轻微稳定",
      "角色身份和表情是否没有漂移"
    ],
    "versions": [
      {
        "label": "V1",
        "status": "当前",
        "image": "/assets/harness/hawthorn/science/image_8.jpg"
      }
    ]
  },
  {
    "id": "clip_5f792eea3caf",
    "sceneId": "story_01",
    "trackId": "story",
    "scene": "场景 01 · 发现红果",
    "track": "故事视频",
    "status": "待审看",
    "tone": "yellow",
    "version": "V1",
    "versionCount": 1,
    "duration": "8 秒",
    "ratio": "9:16",
    "image": "/assets/harness/hawthorn/story/image_1.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。\n分镜类型：故事开场建立镜头，呈现地点、气氛和角色关系。\n视觉锚点：山楂树、全画幅、山坡、小狐狸、小熊\n主体和环境运动：保持绘本式轻微动态，镜头节奏舒缓。\n镜头运动：从原始构图轻微推进，保留完整场景关系。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "audio": "audio_1.mp3",
    "source": "Mock Video Provider · 今天 10:42",
    "checklist": [
      "剧情动作是否清楚：发现红果",
      "是否保持本页输入图构图和主体外观",
      "运动是否轻微稳定",
      "角色身份和表情是否没有漂移"
    ],
    "versions": [
      {
        "label": "V1",
        "status": "当前",
        "image": "/assets/harness/hawthorn/story/image_1.jpg"
      }
    ]
  },
  {
    "id": "clip_9e9098b87879",
    "sceneId": "story_02",
    "trackId": "story",
    "scene": "场景 02 · 尝到酸果",
    "track": "故事视频",
    "status": "待审看",
    "tone": "yellow",
    "version": "V1",
    "versionCount": 1,
    "duration": "8 秒",
    "ratio": "9:16",
    "image": "/assets/harness/hawthorn/story/image_2.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：山楂树、全画幅、自然光、果实、小狐狸\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "audio": "audio_2.mp3",
    "source": "Mock Video Provider · 今天 10:42",
    "checklist": [
      "剧情动作是否清楚：尝到酸果",
      "是否保持本页输入图构图和主体外观",
      "运动是否轻微稳定",
      "角色身份和表情是否没有漂移"
    ],
    "versions": [
      {
        "label": "V1",
        "status": "当前",
        "image": "/assets/harness/hawthorn/story/image_2.jpg"
      }
    ]
  },
  {
    "id": "clip_3a863ff7778d",
    "sceneId": "story_03",
    "trackId": "story",
    "scene": "场景 03 · 酸味反应",
    "track": "故事视频",
    "status": "待审看",
    "tone": "yellow",
    "version": "V1",
    "versionCount": 1,
    "duration": "8 秒",
    "ratio": "9:16",
    "image": "/assets/harness/hawthorn/story/image_3.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊酸得舌头打结，捂着毛茸茸的脸颊在草地上直打滚。\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：山楂树、全画幅、小熊\n主体和环境运动：通过轻微表情和姿态变化表现情绪。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "audio": "audio_3.mp3",
    "source": "Mock Video Provider · 今天 10:42",
    "checklist": [
      "剧情动作是否清楚：酸味反应",
      "是否保持本页输入图构图和主体外观",
      "运动是否轻微稳定",
      "角色身份和表情是否没有漂移"
    ],
    "versions": [
      {
        "label": "V1",
        "status": "当前",
        "image": "/assets/harness/hawthorn/story/image_3.jpg"
      }
    ]
  },
  {
    "id": "clip_8bec1359a385",
    "sceneId": "story_04",
    "trackId": "story",
    "scene": "场景 04 · 小熊排除线索",
    "track": "故事视频",
    "status": "待审看",
    "tone": "yellow",
    "version": "V1",
    "versionCount": 1,
    "duration": "8 秒",
    "ratio": "9:16",
    "image": "/assets/harness/hawthorn/story/image_4.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：这红红的果子虽然好看，但实在太酸啦！小动物们只能望着满树的果实叹气，谁也不敢再去偷偷尝一口。\n分镜类型：故事过渡镜头，平稳连接前后场景。\n视觉锚点：山楂树、全画幅、山坡、小狐狸、小熊\n主体和环境运动：保持绘本式轻微动态，镜头节奏舒缓。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "audio": "audio_4.mp3",
    "source": "Mock Video Provider · 今天 10:42",
    "checklist": [
      "剧情动作是否清楚：小熊排除线索",
      "是否保持本页输入图构图和主体外观",
      "运动是否轻微稳定",
      "角色身份和表情是否没有漂移"
    ],
    "versions": [
      {
        "label": "V1",
        "status": "当前",
        "image": "/assets/harness/hawthorn/story/image_4.jpg"
      }
    ]
  },
  {
    "id": "clip_b5aac1d0db87",
    "sceneId": "story_05",
    "trackId": "story",
    "scene": "场景 05 · 小熊排除线索",
    "track": "故事视频",
    "status": "待审看",
    "tone": "yellow",
    "version": "V1",
    "versionCount": 1,
    "duration": "8 秒",
    "ratio": "9:16",
    "image": "/assets/harness/hawthorn/story/image_5.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：冬天来了，大雪覆盖了森林。红红的山楂果顶着白白的厚雪，看起来诱人极了。小熊的肚子咕噜噜叫了起来。\n分镜类型：故事过渡镜头，平稳连接前后场景。\n视觉锚点：山楂树、全画幅、森林、果实、小熊\n主体和环境运动：保持绘本式轻微动态，镜头节奏舒缓。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "audio": "audio_5.mp3",
    "source": "Mock Video Provider · 今天 10:42",
    "checklist": [
      "剧情动作是否清楚：小熊排除线索",
      "是否保持本页输入图构图和主体外观",
      "运动是否轻微稳定",
      "角色身份和表情是否没有漂移"
    ],
    "versions": [
      {
        "label": "V1",
        "status": "当前",
        "image": "/assets/harness/hawthorn/story/image_5.jpg"
      }
    ]
  },
  {
    "id": "clip_9be8126bc92b",
    "sceneId": "story_06",
    "trackId": "story",
    "scene": "场景 06 · 寻找甜味办法",
    "track": "故事视频",
    "status": "待审看",
    "tone": "yellow",
    "version": "V1",
    "versionCount": 1,
    "duration": "8 秒",
    "ratio": "9:16",
    "image": "/assets/harness/hawthorn/story/image_6.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：小熊灵机一动，跑回家抱来了一大罐金黄色的蜂蜜！他兴奋地招呼小狐狸：“我有一个绝妙的好主意！”\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：山楂树、全画幅、森林、雪地、小狐狸、小熊\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "audio": "audio_6.mp3",
    "source": "Mock Video Provider · 今天 10:42",
    "checklist": [
      "剧情动作是否清楚：寻找甜味办法",
      "是否保持本页输入图构图和主体外观",
      "运动是否轻微稳定",
      "角色身份和表情是否没有漂移"
    ],
    "versions": [
      {
        "label": "V1",
        "status": "当前",
        "image": "/assets/harness/hawthorn/story/image_6.jpg"
      }
    ]
  },
  {
    "id": "clip_a34c7f213de0",
    "sceneId": "story_07",
    "trackId": "story",
    "scene": "场景 07 · 寻找甜味办法",
    "track": "故事视频",
    "status": "待审看",
    "tone": "yellow",
    "version": "V1",
    "versionCount": 1,
    "duration": "8 秒",
    "ratio": "9:16",
    "image": "/assets/harness/hawthorn/story/image_7.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：他们找来细树枝，把山楂串起来，厚厚地裹上一层甜甜的蜂蜜，然后整整齐齐地插在雪地里，让寒风吹拂。\n分镜类型：故事角色行动镜头，用小幅动作表达剧情。\n视觉锚点：山楂树、全画幅、雪地、果实、小狐狸、小熊\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "audio": "audio_7.mp3",
    "source": "Mock Video Provider · 今天 10:42",
    "checklist": [
      "剧情动作是否清楚：寻找甜味办法",
      "是否保持本页输入图构图和主体外观",
      "运动是否轻微稳定",
      "角色身份和表情是否没有漂移"
    ],
    "versions": [
      {
        "label": "V1",
        "status": "当前",
        "image": "/assets/harness/hawthorn/story/image_7.jpg"
      }
    ]
  },
  {
    "id": "clip_caea8b98970a",
    "sceneId": "story_08",
    "trackId": "story",
    "scene": "场景 08 · 寻找甜味办法",
    "track": "故事视频",
    "status": "待审看",
    "tone": "yellow",
    "version": "V1",
    "versionCount": 1,
    "duration": "8 秒",
    "ratio": "9:16",
    "image": "/assets/harness/hawthorn/story/image_8.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：等蜂蜜冻成了脆硬的糖壳，小狐狸咬了一口。“咔嚓！”脆甜的糖衣配上酸软的果肉，味道简直太棒啦！\n分镜类型：故事情绪镜头，突出角色表情和温柔节奏。\n视觉锚点：山楂树、全画幅、小狐狸、小熊\n主体和环境运动：通过轻微表情和姿态变化表现情绪。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "audio": "audio_8.mp3",
    "source": "Mock Video Provider · 今天 10:42",
    "checklist": [
      "剧情动作是否清楚：寻找甜味办法",
      "是否保持本页输入图构图和主体外观",
      "运动是否轻微稳定",
      "角色身份和表情是否没有漂移"
    ],
    "versions": [
      {
        "label": "V1",
        "status": "当前",
        "image": "/assets/harness/hawthorn/story/image_8.jpg"
      }
    ]
  },
  {
    "id": "clip_130022a3faa9",
    "sceneId": "story_09",
    "trackId": "story",
    "scene": "场景 09 · 寻找甜味办法",
    "track": "故事视频",
    "status": "待审看",
    "tone": "yellow",
    "version": "V1",
    "versionCount": 1,
    "duration": "8 秒",
    "ratio": "9:16",
    "image": "/assets/harness/hawthorn/story/image_9.jpg",
    "prompt": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。\n轨道上下文：故事视频：秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。 小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。 小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊...；轨道结构：建立山楂树故事场景和角色关系 / 推动发现、行动或情绪变化 / 保持跨页角色和画风连续。\n镜头意图：延续“山楂树”故事线，表现本页剧情：从那以后，森林里多了一个新传统。每到大雪纷飞的冬天，大家都会聚在山楂树下，一起分享美味的蜂蜜红果串！\n分镜类型：故事结尾收束镜头，保持柔和稳定。\n视觉锚点：山楂树、全画幅、雪地、小狐狸、小熊\n主体和环境运动：角色做小幅、清晰、温和的动作，服务当前剧情。\n镜头运动：固定或极轻微平移，保持原图构图稳定。\n风格约束：保持儿童绘本插画、全画幅无边框、温暖自然光、自然主题，不要改成写实摄影或其他画风。\n一致性约束：本镜头只使用本页画面事实；未确认的一致性候选不强制写入。\n根据本页旁白音频节奏生成舒缓动作，画面不要抢过旁白。",
    "audio": "audio_9.mp3",
    "source": "Mock Video Provider · 今天 10:42",
    "checklist": [
      "剧情动作是否清楚：寻找甜味办法",
      "是否保持本页输入图构图和主体外观",
      "运动是否轻微稳定",
      "角色身份和表情是否没有漂移"
    ],
    "versions": [
      {
        "label": "V1",
        "status": "当前",
        "image": "/assets/harness/hawthorn/story/image_9.jpg"
      }
    ]
  }
];

export const harnessConsistencyAssets = {
  "project": [
    {
      "id": "consistency_candidate_0d931dd1f8f4",
      "type": "characters",
      "typeLabel": "角色 / 主体",
      "name": "山楂树",
      "summary": "9 个场景中出现，等待用户确认是否作为一致性资产。",
      "status": "候选",
      "tone": "yellow",
      "usage": "9 个场景",
      "source": "Harness 候选",
      "strength": "强约束候选",
      "image": "/assets/harness/hawthorn/science/image_1.jpg",
      "fixed": [
        "主体身份",
        "主要外观",
        "儿童绘本风格"
      ],
      "variable": [
        "轻微表情",
        "姿态小幅变化",
        "环境光线"
      ],
      "forbidden": [
        "不要改变身份",
        "不要新增主要角色",
        "不要写实化"
      ],
      "references": [
        "场景 01 · 冰糖葫芦从哪里来",
        "场景 02 · 北方耐寒环境",
        "场景 03 · 枝条小刺与叶片结构",
        "场景 04 · 春天开花与授粉",
        "场景 05 · 果实成熟变红",
        "场景 06 · 山楂果皮孔",
        "场景 07 · 冰糖葫芦从哪里来",
        "场景 08 · 冰糖葫芦从哪里来",
        "场景 01 · 发现红果",
        "场景 02 · 尝到酸果",
        "场景 03 · 酸味反应",
        "场景 04 · 小熊排除线索",
        "场景 05 · 小熊排除线索",
        "场景 06 · 寻找甜味办法",
        "场景 07 · 寻找甜味办法",
        "场景 08 · 寻找甜味办法",
        "场景 09 · 寻找甜味办法"
      ],
      "promptPreview": "保持山楂树在相关场景中的身份、外观和风格连续，遵循本页输入图，不要擅自新增或改写主体。",
      "refs": [
        [
          "主参考",
          "/assets/harness/hawthorn/science/image_1.jpg"
        ],
        [
          "来源页",
          "/assets/harness/hawthorn/science/image_1.jpg"
        ],
        [
          "同风格",
          "/assets/harness/hawthorn/story/image_1.jpg"
        ]
      ]
    },
    {
      "id": "consistency_candidate_c0ea25a6515e",
      "type": "characters",
      "typeLabel": "角色 / 主体",
      "name": "Hawthorn",
      "summary": "9 个场景中出现，等待用户确认是否作为一致性资产。",
      "status": "候选",
      "tone": "yellow",
      "usage": "9 个场景",
      "source": "Harness 候选",
      "strength": "普通候选",
      "image": "/assets/harness/hawthorn/science/image_1.jpg",
      "fixed": [
        "主体身份",
        "主要外观",
        "儿童绘本风格"
      ],
      "variable": [
        "轻微表情",
        "姿态小幅变化",
        "环境光线"
      ],
      "forbidden": [
        "不要改变身份",
        "不要新增主要角色",
        "不要写实化"
      ],
      "references": [
        "场景 01 · 冰糖葫芦从哪里来",
        "场景 02 · 北方耐寒环境",
        "场景 03 · 枝条小刺与叶片结构",
        "场景 04 · 春天开花与授粉",
        "场景 05 · 果实成熟变红",
        "场景 06 · 山楂果皮孔",
        "场景 07 · 冰糖葫芦从哪里来",
        "场景 08 · 冰糖葫芦从哪里来",
        "场景 01 · 发现红果",
        "场景 02 · 尝到酸果",
        "场景 03 · 酸味反应",
        "场景 04 · 小熊排除线索",
        "场景 05 · 小熊排除线索",
        "场景 06 · 寻找甜味办法",
        "场景 07 · 寻找甜味办法",
        "场景 08 · 寻找甜味办法",
        "场景 09 · 寻找甜味办法"
      ],
      "promptPreview": "保持Hawthorn在相关场景中的身份、外观和风格连续，遵循本页输入图，不要擅自新增或改写主体。",
      "refs": [
        [
          "主参考",
          "/assets/harness/hawthorn/science/image_1.jpg"
        ],
        [
          "来源页",
          "/assets/harness/hawthorn/science/image_1.jpg"
        ],
        [
          "同风格",
          "/assets/harness/hawthorn/story/image_1.jpg"
        ]
      ]
    },
    {
      "id": "consistency_candidate_1c5ac2a35b74",
      "type": "characters",
      "typeLabel": "角色 / 主体",
      "name": "山楂果",
      "summary": "9 个场景中出现，等待用户确认是否作为一致性资产。",
      "status": "候选",
      "tone": "yellow",
      "usage": "9 个场景",
      "source": "Harness 候选",
      "strength": "普通候选",
      "image": "/assets/harness/hawthorn/science/image_1.jpg",
      "fixed": [
        "主体身份",
        "主要外观",
        "儿童绘本风格"
      ],
      "variable": [
        "轻微表情",
        "姿态小幅变化",
        "环境光线"
      ],
      "forbidden": [
        "不要改变身份",
        "不要新增主要角色",
        "不要写实化"
      ],
      "references": [
        "场景 01 · 冰糖葫芦从哪里来",
        "场景 02 · 北方耐寒环境",
        "场景 03 · 枝条小刺与叶片结构",
        "场景 04 · 春天开花与授粉",
        "场景 05 · 果实成熟变红",
        "场景 06 · 山楂果皮孔",
        "场景 07 · 冰糖葫芦从哪里来",
        "场景 08 · 冰糖葫芦从哪里来",
        "场景 01 · 发现红果",
        "场景 02 · 尝到酸果",
        "场景 03 · 酸味反应",
        "场景 04 · 小熊排除线索",
        "场景 05 · 小熊排除线索",
        "场景 07 · 寻找甜味办法",
        "场景 08 · 寻找甜味办法",
        "场景 09 · 寻找甜味办法"
      ],
      "promptPreview": "保持山楂果在相关场景中的身份、外观和风格连续，遵循本页输入图，不要擅自新增或改写主体。",
      "refs": [
        [
          "主参考",
          "/assets/harness/hawthorn/science/image_1.jpg"
        ],
        [
          "来源页",
          "/assets/harness/hawthorn/science/image_1.jpg"
        ],
        [
          "同风格",
          "/assets/harness/hawthorn/story/image_1.jpg"
        ]
      ]
    },
    {
      "id": "consistency_candidate_725dfdd89fc5",
      "type": "characters",
      "typeLabel": "角色 / 主体",
      "name": "红松鼠果果",
      "summary": "6 个场景中出现，等待用户确认是否作为一致性资产。",
      "status": "候选",
      "tone": "yellow",
      "usage": "6 个场景",
      "source": "Harness 候选",
      "strength": "普通候选",
      "image": "/assets/harness/hawthorn/science/image_1.jpg",
      "fixed": [
        "主体身份",
        "主要外观",
        "儿童绘本风格"
      ],
      "variable": [
        "轻微表情",
        "姿态小幅变化",
        "环境光线"
      ],
      "forbidden": [
        "不要改变身份",
        "不要新增主要角色",
        "不要写实化"
      ],
      "references": [
        "场景 01 · 冰糖葫芦从哪里来",
        "场景 03 · 枝条小刺与叶片结构",
        "场景 04 · 春天开花与授粉",
        "场景 05 · 果实成熟变红",
        "场景 06 · 山楂果皮孔",
        "场景 08 · 冰糖葫芦从哪里来"
      ],
      "promptPreview": "保持红松鼠果果在相关场景中的身份、外观和风格连续，遵循本页输入图，不要擅自新增或改写主体。",
      "refs": [
        [
          "主参考",
          "/assets/harness/hawthorn/science/image_1.jpg"
        ],
        [
          "来源页",
          "/assets/harness/hawthorn/science/image_1.jpg"
        ],
        [
          "同风格",
          "/assets/harness/hawthorn/story/image_1.jpg"
        ]
      ]
    },
    {
      "id": "consistency_candidate_d932eb7063aa",
      "type": "characters",
      "typeLabel": "角色 / 主体",
      "name": "小狐狸",
      "summary": "7 个场景中出现，等待用户确认是否作为一致性资产。",
      "status": "候选",
      "tone": "yellow",
      "usage": "7 个场景",
      "source": "Harness 候选",
      "strength": "普通候选",
      "image": "/assets/harness/hawthorn/story/image_1.jpg",
      "fixed": [
        "主体身份",
        "主要外观",
        "儿童绘本风格"
      ],
      "variable": [
        "轻微表情",
        "姿态小幅变化",
        "环境光线"
      ],
      "forbidden": [
        "不要改变身份",
        "不要新增主要角色",
        "不要写实化"
      ],
      "references": [
        "场景 01 · 发现红果",
        "场景 02 · 尝到酸果",
        "场景 04 · 小熊排除线索",
        "场景 06 · 寻找甜味办法",
        "场景 07 · 寻找甜味办法",
        "场景 08 · 寻找甜味办法",
        "场景 09 · 寻找甜味办法"
      ],
      "promptPreview": "保持小狐狸在相关场景中的身份、外观和风格连续，遵循本页输入图，不要擅自新增或改写主体。",
      "refs": [
        [
          "主参考",
          "/assets/harness/hawthorn/story/image_1.jpg"
        ],
        [
          "来源页",
          "/assets/harness/hawthorn/story/image_1.jpg"
        ],
        [
          "同风格",
          "/assets/harness/hawthorn/story/image_1.jpg"
        ]
      ]
    },
    {
      "id": "consistency_candidate_c91a27740c78",
      "type": "characters",
      "typeLabel": "角色 / 主体",
      "name": "小熊",
      "summary": "8 个场景中出现，等待用户确认是否作为一致性资产。",
      "status": "候选",
      "tone": "yellow",
      "usage": "8 个场景",
      "source": "Harness 候选",
      "strength": "普通候选",
      "image": "/assets/harness/hawthorn/story/image_1.jpg",
      "fixed": [
        "主体身份",
        "主要外观",
        "儿童绘本风格"
      ],
      "variable": [
        "轻微表情",
        "姿态小幅变化",
        "环境光线"
      ],
      "forbidden": [
        "不要改变身份",
        "不要新增主要角色",
        "不要写实化"
      ],
      "references": [
        "场景 01 · 发现红果",
        "场景 03 · 酸味反应",
        "场景 04 · 小熊排除线索",
        "场景 05 · 小熊排除线索",
        "场景 06 · 寻找甜味办法",
        "场景 07 · 寻找甜味办法",
        "场景 08 · 寻找甜味办法",
        "场景 09 · 寻找甜味办法"
      ],
      "promptPreview": "保持小熊在相关场景中的身份、外观和风格连续，遵循本页输入图，不要擅自新增或改写主体。",
      "refs": [
        [
          "主参考",
          "/assets/harness/hawthorn/story/image_1.jpg"
        ],
        [
          "来源页",
          "/assets/harness/hawthorn/story/image_1.jpg"
        ],
        [
          "同风格",
          "/assets/harness/hawthorn/story/image_1.jpg"
        ]
      ]
    },
    {
      "id": "hawthorn_style_asset",
      "type": "styles",
      "typeLabel": "风格",
      "name": "山楂树儿童绘本风格",
      "summary": "由全项目图片和 imagePrompt 归纳，保持全书统一风格。",
      "status": "候选",
      "tone": "yellow",
      "usage": "17 个场景",
      "source": "ProjectStyleProfile",
      "strength": "项目级候选",
      "image": "/assets/harness/hawthorn/science/image_1.jpg",
      "fixed": [
        "儿童绘本插画",
        "自然光",
        "柔和但清晰的色彩"
      ],
      "variable": [
        "局部季节",
        "镜头距离",
        "轻微环境动态"
      ],
      "forbidden": [
        "不要写实摄影",
        "不要暗黑恐怖",
        "不要风格突变"
      ],
      "references": [
        "全项目"
      ],
      "promptPreview": "保持全书儿童绘本插画风格、自然光和柔和色彩，不要切换到写实摄影。",
      "refs": [
        [
          "科普风格",
          "/assets/harness/hawthorn/science/image_1.jpg"
        ],
        [
          "故事风格",
          "/assets/harness/hawthorn/story/image_1.jpg"
        ],
        [
          "细节页",
          "/assets/harness/hawthorn/science/image_4.jpg"
        ]
      ]
    },
    {
      "id": "hawthorn_rule_asset",
      "type": "rules",
      "typeLabel": "约束规则",
      "name": "图生视频来源保真",
      "summary": "每页完整绘本图是主视觉事实源，禁止重绘成新画面。",
      "status": "已确认",
      "tone": "green",
      "usage": "17 个场景",
      "source": "PromptPolicy",
      "strength": "强约束",
      "image": "/assets/harness/hawthorn/science/image_1.jpg",
      "fixed": [
        "保持构图",
        "保持主体外观",
        "保持场景结构"
      ],
      "variable": [
        "轻微镜头推进",
        "树叶光线微动",
        "角色小幅动作"
      ],
      "forbidden": [
        "新增主角",
        "改变场景",
        "生成文字水印"
      ],
      "references": [
        "全部 PromptDraft"
      ],
      "promptPreview": "以输入绘本图片作为唯一主参考画面，保持原始构图、角色外观、场景结构和主体位置。",
      "refs": [
        [
          "主参考",
          "/assets/harness/hawthorn/science/image_1.jpg"
        ],
        [
          "故事页",
          "/assets/harness/hawthorn/story/image_1.jpg"
        ],
        [
          "细节页",
          "/assets/harness/hawthorn/science/image_6.jpg"
        ]
      ]
    }
  ],
  "global": [
    {
      "id": "global_picturebook_style",
      "type": "styles",
      "typeLabel": "风格",
      "name": "全局儿童绘本风格母版",
      "summary": "由全项目图片和 imagePrompt 归纳，保持全书统一风格。",
      "status": "全局母版",
      "tone": "blue",
      "usage": "可复用",
      "source": "全局资产库",
      "strength": "项目级候选",
      "image": "/assets/harness/hawthorn/science/image_1.jpg",
      "fixed": [
        "儿童绘本插画",
        "自然光",
        "柔和但清晰的色彩"
      ],
      "variable": [
        "局部季节",
        "镜头距离",
        "轻微环境动态"
      ],
      "forbidden": [
        "不要写实摄影",
        "不要暗黑恐怖",
        "不要风格突变"
      ],
      "references": [
        "全项目"
      ],
      "promptPreview": "保持全书儿童绘本插画风格、自然光和柔和色彩，不要切换到写实摄影。",
      "refs": [
        [
          "科普风格",
          "/assets/harness/hawthorn/science/image_1.jpg"
        ],
        [
          "故事风格",
          "/assets/harness/hawthorn/story/image_1.jpg"
        ],
        [
          "细节页",
          "/assets/harness/hawthorn/science/image_4.jpg"
        ]
      ]
    }
  ]
};

export const harnessConsistencyAssetTypes = [
  {
    "id": "characters",
    "icon": "attribution",
    "label": "角色 / 主体",
    "projectCount": 6,
    "globalCount": 0
  },
  {
    "id": "locations",
    "icon": "landscape",
    "label": "场景 / 地点",
    "projectCount": 0,
    "globalCount": 0
  },
  {
    "id": "styles",
    "icon": "palette",
    "label": "风格",
    "projectCount": 1,
    "globalCount": 1
  },
  {
    "id": "props",
    "icon": "category",
    "label": "道具",
    "projectCount": 0,
    "globalCount": 0
  },
  {
    "id": "rules",
    "icon": "rule",
    "label": "约束规则",
    "projectCount": 1,
    "globalCount": 0
  }
];

export const harnessDefaultConsistencyAssetId = "consistency_candidate_0d931dd1f8f4";

export const harnessOverviewData = {
  "title": "山楂树绘本视频",
  "type": "绘本视频化",
  "ratio": "9:16",
  "sceneCount": 17,
  "summaryTiles": [
    {
      "label": "项目阶段",
      "value": "片段审看",
      "note": "17 个 Mock 片段等待确认"
    },
    {
      "label": "素材完整度",
      "value": "100%",
      "note": "17 图 + 17 音频已绑定"
    },
    {
      "label": "Prompt 确认",
      "value": "17/17",
      "note": "由 Harness 生成并模拟确认"
    },
    {
      "label": "导出状态",
      "value": "未就绪",
      "note": "等待审看通过后导出"
    }
  ],
  "workflowSteps": [
    {
      "icon": "drive_folder_upload",
      "label": "导入分析",
      "state": "已完成",
      "tone": "green"
    },
    {
      "icon": "perm_media",
      "label": "素材核验",
      "state": "已完成",
      "tone": "green"
    },
    {
      "icon": "hub",
      "label": "一致性确认",
      "state": "需确认",
      "tone": "yellow"
    },
    {
      "icon": "view_timeline",
      "label": "分镜 Prompt",
      "state": "17/17",
      "tone": "green"
    },
    {
      "icon": "auto_awesome_motion",
      "label": "生成队列",
      "state": "Mock 完成",
      "tone": "green"
    },
    {
      "icon": "rate_review",
      "label": "片段审看",
      "state": "当前阶段",
      "tone": "yellow"
    },
    {
      "icon": "download",
      "label": "成片导出",
      "state": "未就绪",
      "tone": "gray"
    }
  ],
  "overviewTracks": [
    {
      "id": "science",
      "label": "科普视频",
      "status": "待审看",
      "tone": "yellow",
      "image": "/assets/harness/hawthorn/science/image_1.jpg",
      "note": "8 个科普片段已由 Mock Provider 生成，等待审看采用。",
      "action": "去审看",
      "handlerKey": "review",
      "metrics": [
        [
          "场景",
          "8"
        ],
        [
          "素材",
          "8/8"
        ],
        [
          "音频",
          "8/8"
        ],
        [
          "Prompt",
          "8/8"
        ],
        [
          "片段",
          "8/8"
        ],
        [
          "通过",
          "0/8"
        ]
      ]
    },
    {
      "id": "story",
      "label": "故事视频",
      "status": "待审看",
      "tone": "yellow",
      "image": "/assets/harness/hawthorn/story/image_1.jpg",
      "note": "9 个故事片段已由 Mock Provider 生成，等待审看采用。",
      "action": "去审看",
      "handlerKey": "review",
      "metrics": [
        [
          "场景",
          "9"
        ],
        [
          "素材",
          "9/9"
        ],
        [
          "音频",
          "9/9"
        ],
        [
          "Prompt",
          "9/9"
        ],
        [
          "片段",
          "9/9"
        ],
        [
          "通过",
          "0/9"
        ]
      ]
    }
  ],
  "blockers": [
    {
      "icon": "rate_review",
      "title": "审看 17 个片段",
      "detail": "Mock 生成已完成，需要选择可采用版本。",
      "target": "片段审看",
      "tone": "blue",
      "handlerKey": "review"
    },
    {
      "icon": "hub",
      "title": "确认 8 个一致性候选",
      "detail": "跨页主体和风格候选需要用户确认后再进入真实生成。",
      "target": "一致性资产",
      "tone": "yellow",
      "handlerKey": "consistency"
    },
    {
      "icon": "download",
      "title": "导出前通过片段",
      "detail": "Track 导出只读取审看通过的 Clip。",
      "target": "成片导出",
      "tone": "gray",
      "handlerKey": "export"
    }
  ],
  "activities": [
    [
      "drive_folder_upload",
      "样例包导入",
      "今天 10:42",
      "山楂树 manifest/content 已解析为 17 个 Scene。"
    ],
    [
      "account_tree",
      "TrackPromptPlan 生成",
      "今天 10:42",
      "科普和故事轨道已分别生成轨道理解计划。"
    ],
    [
      "article",
      "PromptDraft 生成",
      "今天 10:42",
      "17 个 SceneContext 已编译为 PromptDraft。"
    ],
    [
      "movie",
      "Mock ClipCandidate",
      "今天 10:42",
      "17 个 Mock 视频任务已创建并进入待审看。"
    ]
  ]
};
