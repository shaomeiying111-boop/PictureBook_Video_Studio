// Generated from Gemini live-full text model run. Do not edit by hand; run `npm run build:gemini-preview` in mvp-harness.

export const geminiLivePreviewData = {
  "schemaVersion": "gemini-live-preview/v1",
  "subjectName": "山楂树",
  "projectTitle": "山楂树绘本视频",
  "runId": "live-full-hawthorn-motion-v1",
  "runMode": "live",
  "generatedAt": "2026-06-12T04:30:07.894Z",
  "provider": {
    "providerId": "gemini",
    "modelName": "gemini-3.1-pro-preview",
    "authType": "service_account",
    "backend": "vertex_ai",
    "location": "global"
  },
  "counts": {
    "inputTracks": 2,
    "inputScenes": 17,
    "selectedTracks": 2,
    "selectedScenes": 17,
    "validatedTrackPromptPlans": 2,
    "validatedPromptDrafts": 17,
    "dryRunTrackPromptPlans": 0,
    "dryRunPromptDrafts": 0,
    "failedTrackPromptPlans": 0,
    "failedPromptDrafts": 0
  },
  "outputDir": "mvp-harness/output/山楂树/text-model-runs/live-full-hawthorn-motion-v1",
  "validationSummary": {
    "trackPromptPlans": [
      {
        "label": "track-plan-science",
        "status": "validated",
        "attempts": 1,
        "errors": [],
        "warnings": []
      },
      {
        "label": "track-plan-story",
        "status": "validated",
        "attempts": 1,
        "errors": [],
        "warnings": []
      }
    ],
    "promptDrafts": [
      {
        "label": "prompt-story-scene-01",
        "status": "validated",
        "attempts": 1,
        "errors": [],
        "warnings": []
      },
      {
        "label": "prompt-story-scene-02",
        "status": "validated",
        "attempts": 1,
        "errors": [],
        "warnings": [
          "motionPlan step 2 action may be too static",
          "motionPlan step 3 action may be too static"
        ]
      },
      {
        "label": "prompt-story-scene-03",
        "status": "validated",
        "attempts": 2,
        "errors": [],
        "warnings": [
          "motionPlan step 1 action may be too static",
          "motionPlan step 3 action may be too static"
        ]
      },
      {
        "label": "prompt-story-scene-04",
        "status": "validated",
        "attempts": 2,
        "errors": [],
        "warnings": [
          "motionPlan step 1 action may be too static",
          "motionPlan step 3 action may be too static"
        ]
      },
      {
        "label": "prompt-story-scene-05",
        "status": "validated",
        "attempts": 1,
        "errors": [],
        "warnings": [
          "motionPlan step 3 action may be too static"
        ]
      },
      {
        "label": "prompt-story-scene-06",
        "status": "validated",
        "attempts": 2,
        "errors": [],
        "warnings": []
      },
      {
        "label": "prompt-story-scene-07",
        "status": "validated",
        "attempts": 2,
        "errors": [],
        "warnings": [
          "motionPlan step 1 action may be too static",
          "motionPlan step 2 action may be too static"
        ]
      },
      {
        "label": "prompt-story-scene-08",
        "status": "validated",
        "attempts": 2,
        "errors": [],
        "warnings": [
          "motionPlan step 3 action may be too static"
        ]
      },
      {
        "label": "prompt-story-scene-09",
        "status": "validated",
        "attempts": 1,
        "errors": [],
        "warnings": []
      },
      {
        "label": "prompt-science-scene-01",
        "status": "validated",
        "attempts": 1,
        "errors": [],
        "warnings": []
      },
      {
        "label": "prompt-science-scene-02",
        "status": "validated",
        "attempts": 2,
        "errors": [],
        "warnings": []
      },
      {
        "label": "prompt-science-scene-03",
        "status": "validated",
        "attempts": 1,
        "errors": [],
        "warnings": []
      },
      {
        "label": "prompt-science-scene-04",
        "status": "validated",
        "attempts": 1,
        "errors": [],
        "warnings": [
          "motionPlan step 1 action may be too static",
          "motionPlan step 2 action may be too static"
        ]
      },
      {
        "label": "prompt-science-scene-05",
        "status": "validated",
        "attempts": 1,
        "errors": [],
        "warnings": [
          "motionPlan step 3 action may be too static"
        ]
      },
      {
        "label": "prompt-science-scene-06",
        "status": "validated",
        "attempts": 1,
        "errors": [],
        "warnings": []
      },
      {
        "label": "prompt-science-scene-07",
        "status": "validated",
        "attempts": 1,
        "errors": [],
        "warnings": [
          "motionPlan step 1 action may be too static",
          "motionPlan step 3 action may be too static"
        ]
      },
      {
        "label": "prompt-science-scene-08",
        "status": "validated",
        "attempts": 1,
        "errors": [],
        "warnings": []
      }
    ],
    "retryPromptDrafts": [
      "prompt-story-scene-03",
      "prompt-story-scene-04",
      "prompt-story-scene-06",
      "prompt-story-scene-07",
      "prompt-story-scene-08",
      "prompt-science-scene-02"
    ]
  },
  "tracks": {
    "science": {
      "id": "track_b4acb04e0727",
      "trackType": "science",
      "label": "科普视频",
      "sceneCount": 8,
      "validatedScenes": 8,
      "modelUsed": "gemini-3.1-pro-preview",
      "generatedBy": "gemini",
      "validationStatus": "validated",
      "attempts": 1,
      "summary": "本视频通过红松鼠果果的引导，向儿童科普山楂树的生长环境、形态特征（枝叶、花朵、果实）、食用价值以及种子的生命循环过程。",
      "arc": [
        "引入山楂树(P1) -> 生长环境与耐寒性(P2) -> 枝叶特征(P3) -> 花朵与传粉(P4) -> 果实变色与生态意义(P5) -> 果皮皮孔观察(P6) -> 食用价值与助消化(P7) -> 种子传播与发芽(P8)"
      ],
      "globalStyleNotes": [
        "采用儿童绘本插画风格，全画幅无边框，使用温暖自然光，色彩柔和明亮。必须保留原图的笔触和材质，避免写实化或摄影风格，确保画面适合3-6岁儿童观看。"
      ],
      "continuityNotes": [
        "红松鼠果果作为引导角色出现在多个场景中，需保持其娇小、脖子围着绿色小树叶的形象特征一致。山楂树的形态需根据不同季节和讲解重点（全景、枝条、花朵、果实）进行合理切换，保持植物特征的连贯性。"
      ],
      "consistencyHints": [
        "采用儿童绘本插画风格，全画幅无边框，使用温暖自然光，色彩柔和明亮。必须保留原图的笔触和材质，避免写实化或摄影风格，确保画面适合3-6岁儿童观看。",
        "红松鼠果果作为引导角色出现在多个场景中，需保持其娇小、脖子围着绿色小树叶的形象特征一致。山楂树的形态需根据不同季节和讲解重点（全景、枝条、花朵、果实）进行合理切换，保持植物特征的连贯性。"
      ],
      "scenes": [
        {
          "id": "scene_18d5619897d8",
          "trackId": "track_b4acb04e0727",
          "trackType": "science",
          "number": "01",
          "title": "认识山楂树",
          "summary": "红松鼠果果向观众展示挂满红果子的山楂树。",
          "sourceTextSummary": "通过冰糖葫芦引入，介绍植物朋友山楂树。",
          "visualBrief": "在蓝天白云下，红松鼠果果站在草地上兴奋地挥动前爪，展示背后高大繁茂、挂满红果子的山楂树。",
          "text": "你一定吃过酸酸甜甜的冰糖葫芦吧？那你知道这些红彤彤的小果子是从哪里来的吗？让我来为你介绍一位了不起的植物朋友，它就是山楂树。",
          "imagePrompt": "山楂树，Hawthorn，Crataegus pinnatifida，棕褐色的树干，树冠繁茂，枝头挂满一簇簇红彤彤的圆形小果子。娇小的红松鼠果果站在树下的草地上，脖子围着绿色小树叶，兴奋地挥动前爪，向镜头展示这棵高大的山楂树。背景是蓝天白云和明媚的阳光。",
          "image": "/assets/harness/hawthorn/science/image_1.jpg",
          "imageFile": "image_1.jpg",
          "audioFile": "audio_1.mp3",
          "sceneTypeId": "science_establishing",
          "sceneTypeLabel": "主体介绍",
          "knowledgePoint": "冰糖葫芦的原料是山楂树的果实。",
          "storyBeat": null,
          "shotGoal": "清晰展示山楂树全貌和引导角色红松鼠果果。",
          "reviewFocus": [
            "山楂树的繁茂感和果果的动作是否自然。"
          ],
          "riskNotes": [
            "果果挥动前爪时可能会出现肢体变形，需确保动作幅度适中且自然",
            "镜头上移时可能会导致背景蓝天白云产生不合理的扭曲或漂移，需控制镜头运动速度"
          ],
          "validationHints": [
            "检查红松鼠果果是否执行了挥动前爪的展示动作",
            "检查镜头是否包含了缓慢上移展示树冠的过程",
            "检查画面是否保持了原始的儿童绘本插画风格",
            "检查是否没有新增任何其他角色或文字水印"
          ],
          "motionIntent": "guided_motion",
          "motionPlan": [
            {
              "time": "0-2s",
              "action": "红松鼠果果站在草地上，抬头看向镜头，保持期待的神情。",
              "camera": "镜头固定，呈现全景构图。",
              "environment": "微风吹过，山楂树的树叶和枝头的红果子轻轻摇曳，阳光明媚。"
            },
            {
              "time": "2-5s",
              "action": "红松鼠果果兴奋地抬起并挥动前爪，做出向后方展示的动作。",
              "camera": "镜头缓慢向前轻推，焦点逐渐从果果向后方的山楂树转移。",
              "environment": "背景的蓝天白云缓缓移动，树影随风产生轻微的光影变化。"
            },
            {
              "time": "5-8s",
              "action": "果果保持展示姿态，视线跟随着向上的镜头。",
              "camera": "镜头跟随果果的指示微微上移，重点展示高大繁茂的山楂树树冠和挂满的红果子。",
              "environment": "阳光穿透繁茂的树叶，形成柔和温暖的丁达尔光效，强化绘本的自然氛围。"
            }
          ],
          "durationSeconds": 8,
          "aspectRatio": "9:16",
          "videoParams": {
            "aspectRatio": "9:16",
            "durationSeconds": 8,
            "motionStrength": "medium",
            "cameraMotion": "slow_push_and_tilt_up",
            "preserveComposition": true,
            "audioDriven": false
          },
          "sourceRefs": {
            "imageAssetId": "asset_f2d357ae8bfe",
            "audioAssetId": "asset_7c5778c06764",
            "trackPromptPlanId": "track_prompt_plan_4ebf6db90d61"
          },
          "promptDraftId": "prompt_draft_d43bb0dcf22f",
          "generatedBy": "gemini",
          "modelUsed": "gemini-3.1-pro-preview",
          "positivePrompt": "画面开始，镜头保持固定，娇小的红松鼠果果站在草地上，脖子上围着绿色小树叶，抬头看向镜头，身后的山楂树叶在微风中轻轻摇曳。接着，果果兴奋地抬起并挥动前爪，像是在向观众展示身后的植物朋友，镜头配合缓慢向前轻推。随后，镜头跟随果果的动作微微上移，重点展示高大繁茂的山楂树树冠，枝头挂满一簇簇红彤彤的圆形小果子，明媚的阳光穿透树叶，产生柔和的光影变化。整个过程保持儿童绘本插画风格，色彩柔和明亮，无边框全画幅。",
          "negativePrompt": "禁止新增主要角色，禁止改变输入图构图，禁止改变绘本画风，禁止写实化或摄影风格，禁止生成文字、水印、字幕或 Logo，禁止角色或物体剧烈变形、漂移、闪烁或融化，禁止阴暗恐怖的光线。",
          "promptBlocks": [
            {
              "id": "source_fidelity",
              "label": "来源保真",
              "icon": "image",
              "text": "必须严格保持输入图片的原始构图、主体相对位置和儿童绘本插画风格，保留原图的笔触和材质。"
            },
            {
              "id": "track_context",
              "label": "轨道上下文",
              "icon": "account_tree",
              "text": "科普视频第一镜，通过红松鼠果果的引导，向儿童观众介绍植物朋友山楂树。"
            },
            {
              "id": "intent",
              "label": "镜头意图",
              "icon": "fact_check",
              "text": "引入科普主题，建立山楂树高大繁茂、果实红彤彤的整体视觉印象。"
            },
            {
              "id": "scene_type",
              "label": "分镜类型",
              "icon": "view_timeline",
              "text": "science_establishing (主体介绍)"
            },
            {
              "id": "motion_plan",
              "label": "动作时间线",
              "icon": "auto_awesome_motion",
              "text": "画面开始，镜头固定，红松鼠果果站在草地上看向镜头。随后，果果兴奋地挥动前爪向后展示，镜头配合缓慢向前轻推并微微上移，视线引导至高大的山楂树树冠，展示挂满枝头的红果子。全程树叶在微风中轻摇。"
            },
            {
              "id": "visual_anchors",
              "label": "视觉锚点",
              "icon": "preview",
              "text": "蓝天白云、娇小的红松鼠果果（脖子围着绿色小树叶）、高大繁茂且挂满红果子的山楂树。"
            },
            {
              "id": "subject_motion",
              "label": "主体运动",
              "icon": "auto_awesome_motion",
              "text": "红松鼠果果抬头、抬起并挥动前爪进行展示；山楂树叶和果实随风自然摆动。"
            },
            {
              "id": "camera_motion",
              "label": "镜头运动",
              "icon": "movie_filter",
              "text": "先固定，随后缓慢向前轻推并微微上移，跟随角色的展示动作引导观众视线。"
            },
            {
              "id": "style_continuity",
              "label": "风格一致",
              "icon": "palette",
              "text": "全画幅无边框，温暖自然光，色彩柔和明亮，适合3-6岁儿童观看的明亮层次。"
            },
            {
              "id": "asset_continuity",
              "label": "资产一致",
              "icon": "hub",
              "text": "保持红松鼠果果娇小、脖子围着绿色小树叶的形象特征一致。"
            },
            {
              "id": "audio_sync",
              "label": "音频节奏",
              "icon": "graphic_eq",
              "text": "动作节奏需配合语音播报的引导语，中等时长平稳过渡。"
            },
            {
              "id": "negative_rules",
              "label": "避免事项",
              "icon": "block",
              "text": "禁止新增主要角色，禁止改变输入图构图，禁止改变绘本画风，禁止写实化或摄影风格，禁止生成文字、水印、字幕或 Logo，禁止角色或物体剧烈变形、漂移、闪烁或融化。"
            }
          ],
          "validationStatus": "validated",
          "attempts": 1,
          "attemptErrors": []
        },
        {
          "id": "scene_d079bb881fe6",
          "trackId": "track_b4acb04e0727",
          "trackType": "science",
          "number": "02",
          "title": "扎根北方",
          "summary": "展示山楂树在寒风中深深扎根于泥土。",
          "sourceTextSummary": "介绍山楂树生活在北方，耐寒，根系扎得深。",
          "visualBrief": "山楂树全景结合泥土剖面，展示粗壮的树根深扎在泥土中，上方有落叶在寒风中飞舞。",
          "text": "山楂树大多生活在我国的北方地区。它可是一位不怕冷的小勇士，当寒冷的大风吹过时，它依然能把根深深扎进坚硬的泥土里。因为北方分明的四季变化，反而能让它的果实积攒更多香甜的养分。",
          "imagePrompt": "山楂树全景，Hawthorn，深棕色的树干粗壮结实，枝条上挂着鲜红的果实，画面下半部分展示泥土剖面，粗壮的树根深深扎进坚硬的深褐色泥土中。画面上方有几片落叶在寒冷的大风中横向飞舞，背景是北方初冬萧瑟却广阔的风景，展现出山楂树不怕冷、坚韧生长的姿态。",
          "image": "/assets/harness/hawthorn/science/image_2.jpg",
          "imageFile": "image_2.jpg",
          "audioFile": "audio_2.mp3",
          "sceneTypeId": "science_observation",
          "sceneTypeLabel": "结构观察",
          "knowledgePoint": "山楂树主要生长在北方，根系发达，非常耐寒。",
          "storyBeat": null,
          "shotGoal": "突出树根在泥土剖面中的深度以及寒冷的环境氛围。",
          "reviewFocus": [
            "泥土剖面的展示是否清晰，寒风落叶的动态感。"
          ],
          "riskNotes": [
            "泥土剖面和树根的纹理在视频生成中容易发生局部融化或蠕动，需通过负面提示词和较低的运动强度来约束。",
            "落叶的飞舞轨迹可能不够自然，需确保其符合风向逻辑。"
          ],
          "validationHints": [
            "检查落叶是否产生了明显的横向飞舞动作，而不是仅仅原地闪烁。",
            "检查地下的树根和泥土剖面是否保持了结构稳定，没有随风扭曲或融化。",
            "检查镜头推进是否足够缓慢且平滑，没有破坏整体构图。"
          ],
          "motionIntent": "stable_observation",
          "motionPlan": [
            {
              "time": "0-2s",
              "action": "寒风吹起，画面上方的几片落叶开始在风中横向飞舞，带有鲜红山楂果的枝条随风摇曳。",
              "camera": "镜头固定，呈现山楂树全景与地下泥土剖面的完整构图。",
              "environment": "北方初冬萧瑟的风景，风力逐渐增强。"
            },
            {
              "time": "2-5s",
              "action": "落叶持续在画面上方快速飞舞，地下的粗壮深褐色树根在坚硬的泥土中保持绝对静止和稳固，形成强烈的动静对比。",
              "camera": "镜头极其缓慢地向泥土剖面中心轻微推进，引导视线关注扎根的深度。",
              "environment": "寒冷的大风持续吹过，光影随树枝摇晃产生轻微斑驳变化。"
            },
            {
              "time": "5-8s",
              "action": "风势逐渐减弱，落叶顺着风向飞出画面，枝条的摇晃幅度变小并逐渐恢复平静。",
              "camera": "镜头停止推进，保持稳定观察树根与泥土的结构。",
              "environment": "风力减弱，环境恢复宁静，突出山楂树不怕冷、坚韧扎根的姿态。"
            }
          ],
          "durationSeconds": 8,
          "aspectRatio": "9:16",
          "videoParams": {
            "aspectRatio": "9:16",
            "durationSeconds": 8,
            "motionStrength": "medium",
            "cameraMotion": "Slow Zoom In",
            "preserveComposition": true,
            "audioDriven": false
          },
          "sourceRefs": {
            "imageAssetId": "asset_38ae36deabf4",
            "audioAssetId": "asset_c02907f0004e",
            "trackPromptPlanId": "track_prompt_plan_4ebf6db90d61"
          },
          "promptDraftId": "prompt_draft_19807c50fb4d",
          "generatedBy": "gemini",
          "modelUsed": "gemini-3.1-pro-preview",
          "positivePrompt": "图生视频。严格保持原图的儿童绘本插画风格和上下分层的全景构图。视频开始，一阵寒风吹过，画面上方的几片落叶在风中横向飞舞，深棕色的树干和挂着鲜红果实的枝条随风摇曳。随后，镜头极其缓慢地向画面下半部分的泥土剖面轻微推进，落叶继续在上方飞舞，而粗壮的深褐色树根在坚硬的泥土中保持绝对的静止与稳固，形成鲜明的动静对比。最后，风势逐渐减弱，落叶飞出画面边缘，树枝的摇晃幅度减小并归于平静，镜头保持稳定，清晰呈现山楂树在北方初冬环境中坚韧扎根的姿态。",
          "negativePrompt": "禁止新增主要角色，禁止改变输入图的原始构图，禁止改变儿童绘本画风，禁止生成文字、水印、字幕或Logo，禁止主体（尤其是树干、树根和泥土剖面）发生剧烈变形、漂移、闪烁或融化，禁止将画面转为写实或摄影风格。",
          "promptBlocks": [
            {
              "id": "source_fidelity",
              "label": "来源保真",
              "icon": "image",
              "text": "严格保持输入图片的儿童绘本插画风格、色彩关系和全景构图。保留画面上半部分的山楂树、红果、落叶以及下半部分的泥土剖面和粗壮树根。"
            },
            {
              "id": "track_context",
              "label": "轨道上下文",
              "icon": "account_tree",
              "text": "本视频向儿童科普山楂树的生长环境、形态特征及生命循环过程。当前处于生长环境与耐寒性介绍阶段。"
            },
            {
              "id": "intent",
              "label": "镜头意图",
              "icon": "fact_check",
              "text": "讲解山楂树的生长环境和耐寒特性，突出树根在泥土剖面中的深度以及寒冷的环境氛围。"
            },
            {
              "id": "scene_type",
              "label": "分镜类型",
              "icon": "view_timeline",
              "text": "科普结构观察（science_observation），重点展示植物在特定环境下的形态特征与内部结构。"
            },
            {
              "id": "motion_plan",
              "label": "动作时间线",
              "icon": "auto_awesome_motion",
              "text": "0-2秒：镜头固定，寒风吹起，上方落叶横向飞舞，枝条摇曳；2-5秒：镜头极缓慢推进泥土剖面，落叶持续飞舞，地下树根保持绝对稳固不动；5-8秒：风势减弱，落叶飞出画面，枝条恢复平静，镜头稳定。"
            },
            {
              "id": "visual_anchors",
              "label": "视觉锚点",
              "icon": "preview",
              "text": "山楂树全景结合泥土剖面，展示粗壮的树根深扎在泥土中，上方有落叶在寒风中飞舞。"
            },
            {
              "id": "subject_motion",
              "label": "主体运动",
              "icon": "auto_awesome_motion",
              "text": "落叶进行横向的物理飞行运动，枝条和果实进行随风摇摆的柔性运动，树干和地下树根保持刚性静止。"
            },
            {
              "id": "camera_motion",
              "label": "镜头运动",
              "icon": "movie_filter",
              "text": "整体以固定观察为主，中段包含极其缓慢的轻微推进（Zoom In），无剧烈运镜。"
            },
            {
              "id": "style_continuity",
              "label": "风格一致",
              "icon": "palette",
              "text": "保持儿童绘本插画风格，全画幅无边框，使用温暖自然光，色彩柔和明亮，保留原图笔触和材质。"
            },
            {
              "id": "asset_continuity",
              "label": "资产一致",
              "icon": "hub",
              "text": "保持山楂树的形态特征一致，深棕色树干、鲜红果实和深褐色树根结构稳定。"
            },
            {
              "id": "audio_sync",
              "label": "音频节奏",
              "icon": "graphic_eq",
              "text": "配合旁白中‘寒冷的大风吹过’和‘根深深扎进坚硬的泥土里’的节奏，展示风吹落叶与树根稳固的动静对比。"
            },
            {
              "id": "negative_rules",
              "label": "避免事项",
              "icon": "block",
              "text": "禁止新增角色，禁止改变原始构图，禁止改变绘本画风，禁止生成文字或水印，禁止树根和泥土剖面发生融化或漂移。"
            }
          ],
          "validationStatus": "validated",
          "attempts": 2,
          "attemptErrors": [
            "missing required promptBlock track_context",
            "missing required promptBlock intent",
            "missing required promptBlock visual_anchors",
            "missing required promptBlock style_continuity",
            "missing required promptBlock asset_continuity",
            "missing required promptBlock audio_sync"
          ]
        },
        {
          "id": "scene_a6c6e6f368b9",
          "trackId": "track_b4acb04e0727",
          "trackType": "science",
          "number": "03",
          "title": "枝条与叶片",
          "summary": "果果观察山楂树枝条上的尖刺和边缘有裂口的叶子。",
          "sourceTextSummary": "介绍山楂树枝条上的防身尖刺和边缘像被剪过的叶子。",
          "visualBrief": "树枝特写，展示尖刺和深裂的叶子，果果蹲在旁边专注地观察尖刺。",
          "text": "如果你凑近观察山楂树的树枝，一定要小心哦！它的枝条上长着尖尖的小刺。这些刺就像它拿在手里的防身武器，可以保护自己不被调皮的大型动物啃咬。你再看看它的叶子，边缘是不是像被小剪刀剪出了一个个深深的口子？",
          "imagePrompt": "山楂树的树枝特写，Hawthorn branch，灰褐色的枝条上长着坚硬尖锐的小刺，旁边长着深绿色的叶子，叶子边缘有像被小剪刀剪出的深深裂口（羽状深裂）。娇小的红松鼠果果蹲在旁边的粗树枝上，脖子围着绿色小树叶，小心翼翼地探出头，好奇地盯着枝条上尖尖的小刺看，表情专注。",
          "image": "/assets/harness/hawthorn/science/image_3.jpg",
          "imageFile": "image_3.jpg",
          "audioFile": "audio_3.mp3",
          "sceneTypeId": "science_close_up",
          "sceneTypeLabel": "细节特写",
          "knowledgePoint": "山楂树枝条有刺用于防身，叶子边缘有深深的裂口。",
          "storyBeat": null,
          "shotGoal": "清晰呈现尖刺的形状和叶子边缘的裂口细节。",
          "reviewFocus": [
            "尖刺和叶子裂口的细节是否准确且符合绘本风格。"
          ],
          "riskNotes": [
            "尖刺和叶片裂口属于细小结构，在视频生成和镜头推进过程中存在变形或融化的风险。",
            "果果的眨眼和鼻子微动属于精细面部动作，可能导致面部特征不稳定。"
          ],
          "validationHints": [
            "检查红松鼠果果在做微小动作时是否发生身体漂移或结构变形。",
            "检查镜头推进过程中，尖刺和叶片边缘的裂口细节是否保持原图的绘本质感，未出现写实化。",
            "检查画面中是否违规生成了新的角色或文字水印。"
          ],
          "motionIntent": "stable_observation",
          "motionPlan": [
            {
              "time": "0-2s",
              "action": "娇小的红松鼠果果蹲在粗树枝上，小心翼翼地探出头，专注地盯着枝条上的尖刺看。",
              "camera": "镜头固定，保持中近景特写构图。",
              "environment": "温暖的自然光照射，深绿色的叶子在微风中极其轻微地摇曳。"
            },
            {
              "time": "2-5s",
              "action": "果果轻轻眨了眨眼睛，微微转动头部调整观察角度，继续好奇地打量着坚硬尖锐的小刺。",
              "camera": "镜头开始极其缓慢地向尖刺和叶片方向推进（微推）。",
              "environment": "光影保持稳定，突出尖刺的质感和叶子边缘的裂口细节。"
            },
            {
              "time": "5-8s",
              "action": "果果的视线从尖刺转移到旁边边缘有深深裂口的叶子上，小鼻子微微抽动，保持专注的观察姿态。",
              "camera": "镜头保持缓慢推进并最终停稳，画面焦点清晰。",
              "environment": "树叶保持自然的轻微动态，整体画面维持宁静的绘本氛围。"
            }
          ],
          "durationSeconds": 8,
          "aspectRatio": "9:16",
          "videoParams": {
            "aspectRatio": "9:16",
            "durationSeconds": 8,
            "motionStrength": "low",
            "cameraMotion": "slow_zoom_in",
            "preserveComposition": true,
            "audioDriven": false
          },
          "sourceRefs": {
            "imageAssetId": "asset_fb4265dc976e",
            "audioAssetId": "asset_279cce0c779f",
            "trackPromptPlanId": "track_prompt_plan_4ebf6db90d61"
          },
          "promptDraftId": "prompt_draft_52211a4fdbcf",
          "generatedBy": "gemini",
          "modelUsed": "gemini-3.1-pro-preview",
          "positivePrompt": "这是一段儿童绘本风格的图生视频。画面主体是山楂树的树枝特写和红松鼠果果。视频开始，镜头保持稳定，娇小的红松鼠果果蹲在粗树枝上，脖子上围着绿色小树叶，它小心翼翼地探出头，专注地盯着灰褐色枝条上坚硬尖锐的小刺。随着时间推移，镜头缓慢向尖刺和旁边的深绿色叶子推进，果果轻轻眨了眨眼睛，微微转动头部调整观察角度。随后，果果的视线从尖刺移动到旁边边缘有深深裂口（羽状深裂）的叶子上，小鼻子微微抽动。整个过程中，深绿色的叶子在微风中极其轻微地摇曳，画面保持温暖的自然光和柔和明亮的色彩，维持原始绘本插画质感和笔触，无边框全画幅。",
          "negativePrompt": "不要新增主要角色，不要改变角色身份，不要改变输入图构图，不要改变绘本画风，不要写实化或摄影风格，不要生成文字、水印、字幕或 Logo，不要剧烈变形、漂移、闪烁或融化，不要阴暗恐怖化。",
          "promptBlocks": [
            {
              "id": "source_fidelity",
              "label": "来源保真",
              "icon": "image",
              "text": "严格保持输入原图的构图和元素位置。画面主体为山楂树的树枝特写，灰褐色的枝条上长着坚硬尖锐的小刺，旁边是深绿色的叶子，叶子边缘有深深的裂口。娇小的红松鼠果果蹲在旁边的粗树枝上，脖子围着绿色小树叶。"
            },
            {
              "id": "track_context",
              "label": "轨道上下文",
              "icon": "account_tree",
              "text": "科普视频，当前场景旨在引导儿童观察山楂树枝条上的防身尖刺以及边缘像被剪刀剪过的叶子。"
            },
            {
              "id": "intent",
              "label": "镜头意图",
              "icon": "fact_check",
              "text": "通过稳定观察和微距镜头，清晰呈现尖刺的形状和叶子边缘的裂口细节，配合果果的观察动作增强代入感。"
            },
            {
              "id": "scene_type",
              "label": "分镜类型",
              "icon": "view_timeline",
              "text": "science_close_up (细节特写)"
            },
            {
              "id": "motion_plan",
              "label": "动作时间线",
              "icon": "auto_awesome_motion",
              "text": "0-2s：镜头固定，果果探头专注盯尖刺，树叶轻摇。2-5s：镜头缓慢推进，果果眨眼并微调头部角度。5-8s：镜头持续微推后停稳，果果视线转移到深裂的叶子上，鼻子微动。"
            },
            {
              "id": "visual_anchors",
              "label": "视觉锚点",
              "icon": "preview",
              "text": "坚硬尖锐的小刺、边缘有深深裂口的深绿色叶子、脖子围着绿叶的红松鼠果果。"
            },
            {
              "id": "subject_motion",
              "label": "主体运动",
              "icon": "auto_awesome_motion",
              "text": "果果探头、眨眼、微调头部角度、转移视线、鼻子抽动。动作幅度小且自然，符合观察状态。"
            },
            {
              "id": "camera_motion",
              "label": "镜头运动",
              "icon": "movie_filter",
              "text": "整体保持稳定，中段开始极其缓慢地向前推进（slow zoom in），以突出细节。"
            },
            {
              "id": "style_continuity",
              "label": "风格一致",
              "icon": "palette",
              "text": "保持儿童绘本插画风格，全画幅无边框，色彩柔和明亮，使用温暖自然光，保留原图笔触和材质。"
            },
            {
              "id": "asset_continuity",
              "label": "资产一致",
              "icon": "hub",
              "text": "保持红松鼠果果的娇小体型和绿叶围脖特征不变。"
            },
            {
              "id": "audio_sync",
              "label": "音频节奏",
              "icon": "graphic_eq",
              "text": "动作节奏配合画外音对尖刺和叶片的讲解，视线转移与文本提到的观察对象一致。"
            },
            {
              "id": "negative_rules",
              "label": "避免事项",
              "icon": "block",
              "text": "不要新增主要角色，不要改变构图，不要改变绘本画风，不要写实化，不要生成文字水印，不要主体漂移或融化。"
            }
          ],
          "validationStatus": "validated",
          "attempts": 1,
          "attemptErrors": []
        },
        {
          "id": "scene_21117624df6a",
          "trackId": "track_b4acb04e0727",
          "trackType": "science",
          "number": "04",
          "title": "春天的白花",
          "summary": "果果凑近闻山楂树雪白的小花。",
          "sourceTextSummary": "春天开白花，有特殊味道以吸引特定昆虫传粉。",
          "visualBrief": "花朵特写，白花带有黄红蕊，蜜蜂飞舞，果果闭眼轻嗅花朵，表情意外。",
          "text": "到了温暖的春天，山楂树会开出一簇簇雪白的小花。不过，如果你凑过去闻一闻，会发现它并没有浓郁的香气，反而有一股淡淡的特殊味道。这可是它专门用来吸引特定昆虫来帮它传授花粉的绝招呢。",
          "imagePrompt": "山楂树的花朵特写，Hawthorn flowers，一簇簇雪白色的五瓣小花紧凑地开在枝头，花蕊带有淡淡的黄色和红色，周围是嫩绿的新叶，几只小蜜蜂在花朵周围飞舞。娇小的红松鼠果果踮起脚尖，前爪搭在树枝上，闭着大大的眼睛，小鼻子凑近一朵白花轻轻嗅着，表情显得有些意外。",
          "image": "/assets/harness/hawthorn/science/image_4.jpg",
          "imageFile": "image_4.jpg",
          "audioFile": "audio_4.mp3",
          "sceneTypeId": "science_close_up",
          "sceneTypeLabel": "细节特写",
          "knowledgePoint": "山楂树春天开白花，靠特殊气味吸引昆虫传粉。",
          "storyBeat": null,
          "shotGoal": "展示花朵细节和果果闻花朵的互动动作。",
          "reviewFocus": [
            "花朵的形态是否准确，果果的表情是否生动。"
          ],
          "riskNotes": [
            "果果凑近闻花时可能出现面部特征轻微变形或漂移",
            "蜜蜂飞舞可能导致局部画面闪烁"
          ],
          "validationHints": [
            "检查果果闻花的动作是否连贯且符合物理逻辑",
            "检查蜜蜂飞舞是否自然，未出现变形",
            "检查镜头微推时是否保持了原图的构图和画风"
          ],
          "motionIntent": "stable_observation",
          "motionPlan": [
            {
              "time": "0s-2s",
              "action": "红松鼠果果踮起脚尖，前爪搭在树枝上，保持准备凑近的姿态；几只小蜜蜂在山楂花朵周围轻盈飞舞。",
              "camera": "镜头稳定特写，展示山楂树花朵细节。",
              "environment": "春天的温暖自然光照耀，嫩绿新叶静止。"
            },
            {
              "time": "2s-5s",
              "action": "果果闭上大大的眼睛，小鼻子凑近一朵白花轻轻嗅着；蜜蜂继续在花朵间穿梭飞舞。",
              "camera": "镜头缓慢微推，聚焦果果闻花的动作。",
              "environment": "光影随镜头微推产生细微的自然变化。"
            },
            {
              "time": "5s-8s",
              "action": "果果闻完后睁开眼睛，表情显得有些意外（微微眨眼或神态变化）；蜜蜂持续飞舞。",
              "camera": "镜头保持稳定。",
              "environment": "微风吹过，嫩绿的新叶和雪白的花朵轻微自然摇曳。"
            }
          ],
          "durationSeconds": 8,
          "aspectRatio": "9:16",
          "videoParams": {
            "aspectRatio": "9:16",
            "durationSeconds": 8,
            "motionStrength": "medium",
            "cameraMotion": "slow_zoom_in",
            "preserveComposition": true,
            "audioDriven": false
          },
          "sourceRefs": {
            "imageAssetId": "asset_b7a9bd750bb3",
            "audioAssetId": "asset_e871dbbcc2ca",
            "trackPromptPlanId": "track_prompt_plan_4ebf6db90d61"
          },
          "promptDraftId": "prompt_draft_bd6063f30583",
          "generatedBy": "gemini",
          "modelUsed": "gemini-3.1-pro-preview",
          "positivePrompt": "这是一段儿童绘本风格的图生视频。镜头缓慢微推并保持稳定特写。画面中是一簇簇雪白色的五瓣山楂小花，花蕊带有淡淡的黄色和红色，周围是嫩绿的新叶。几只小蜜蜂在花朵周围轻盈飞舞。娇小的红松鼠果果踮起脚尖，前爪搭在树枝上。随着镜头微推，果果闭上大大的眼睛，小鼻子凑近一朵白花轻轻嗅着。闻过之后，果果睁开眼睛，表情显得有些意外。微风吹过，嫩绿的新叶和花朵轻微摇曳。整个过程保持原图的构图、色彩和插画笔触。",
          "negativePrompt": "不要新增主要角色，不要改变输入图构图，不要改变绘本画风，不要写实化或摄影风格，不要生成文字、水印、字幕或 Logo，不要剧烈变形、主体漂移、闪烁或融化。",
          "promptBlocks": [
            {
              "id": "source_fidelity",
              "label": "来源保真",
              "icon": "image",
              "text": "严格保持输入图片的儿童绘本插画风格，保持原图构图，保持红松鼠果果和山楂花的相对位置和外观特征。"
            },
            {
              "id": "track_context",
              "label": "轨道上下文",
              "icon": "account_tree",
              "text": "科普视频，展示山楂花细节及果果闻花朵的互动动作，解释其特殊气味的作用。"
            },
            {
              "id": "intent",
              "label": "镜头意图",
              "icon": "fact_check",
              "text": "稳定观察特写，清晰展示花朵形态和果果闻花后的意外反应。"
            },
            {
              "id": "scene_type",
              "label": "分镜类型",
              "icon": "view_timeline",
              "text": "science_close_up"
            },
            {
              "id": "motion_plan",
              "label": "动作时间线",
              "icon": "auto_awesome_motion",
              "text": "0-2秒：镜头稳定，果果搭在树枝上，蜜蜂飞舞。2-5秒：镜头缓慢微推，果果闭眼凑近白花轻嗅。5-8秒：镜头稳定，果果睁眼露出意外表情，微风吹拂花叶。"
            },
            {
              "id": "visual_anchors",
              "label": "视觉锚点",
              "icon": "preview",
              "text": "花朵特写，白花带有黄红蕊，蜜蜂飞舞，果果闭眼轻嗅花朵，表情意外。"
            },
            {
              "id": "subject_motion",
              "label": "主体运动",
              "icon": "auto_awesome_motion",
              "text": "蜜蜂在花朵周围飞舞；果果闭眼凑近花朵轻嗅，随后睁眼露出意外的表情。"
            },
            {
              "id": "camera_motion",
              "label": "镜头运动",
              "icon": "movie_filter",
              "text": "镜头缓慢微推，随后保持稳定。"
            },
            {
              "id": "style_continuity",
              "label": "风格一致",
              "icon": "palette",
              "text": "保持全画幅无边框，温暖自然光，色彩柔和明亮，保留原图笔触和材质。"
            },
            {
              "id": "asset_continuity",
              "label": "资产一致",
              "icon": "hub",
              "text": "保持红松鼠果果娇小、脖子围着绿色小树叶的形象特征一致。"
            },
            {
              "id": "audio_sync",
              "label": "音频节奏",
              "icon": "graphic_eq",
              "text": "动作配合旁白“凑过去闻一闻”和“特殊味道”。"
            },
            {
              "id": "negative_rules",
              "label": "避免事项",
              "icon": "block",
              "text": "不要新增主要角色，不要改变输入图构图，不要改变绘本画风，不要生成文字、水印、字幕或 Logo，不要剧烈变形、漂移、闪烁或融化。"
            }
          ],
          "validationStatus": "validated",
          "attempts": 1,
          "attemptErrors": []
        },
        {
          "id": "scene_8442e942d450",
          "trackId": "track_b4acb04e0727",
          "trackType": "science",
          "number": "05",
          "title": "秋天的红果",
          "summary": "秋天果实变红，果果准备摘果子。",
          "sourceTextSummary": "秋天果实变红，向动物发信号表示成熟。",
          "visualBrief": "秋季枝条，果实呈现青变红的渐变，果果伸手准备摘果子，旁边有小蓝鸟。",
          "text": "秋天一到，神奇的魔法出现了。山楂树上的果子从绿色变成了鲜艳的深红色。为什么要变成这么显眼的红色呢？原来，这是它在向大自然发信号，告诉小鸟和小松鼠们，果子已经成熟，快来品尝吧。",
          "imagePrompt": "山楂树的秋季枝条，枝头挂着一串串从青绿色渐变成鲜艳深红色的圆润山楂果，果实饱满诱人，阳光透过秋天的树叶洒下温暖的金光。娇小的红松鼠果果坐在粗大的树枝上，大大的眼睛盯着眼前一颗红彤彤的山楂果，开心地咧嘴笑着，两只前爪正伸出去准备摘果子，旁边还有一只小蓝鸟飞来凑热闹。",
          "image": "/assets/harness/hawthorn/science/image_5.jpg",
          "imageFile": "image_5.jpg",
          "audioFile": "audio_5.mp3",
          "sceneTypeId": "science_process",
          "sceneTypeLabel": "过程演示",
          "knowledgePoint": "山楂果秋天变红是为了吸引动物食用以传播种子。",
          "storyBeat": null,
          "shotGoal": "展示果实颜色的渐变和动物被吸引的场景。",
          "reviewFocus": [
            "果实颜色的变化感和果果的动作意图。"
          ],
          "riskNotes": [
            "果果伸爪的动作可能会导致肢体变形或与果实发生错误的融合，需确保动作幅度适中",
            "小蓝鸟的飞行可能会引起局部画面闪烁或漂移",
            "渐变色的山楂果在运动中可能会丢失色彩层次，需保持色彩稳定"
          ],
          "validationHints": [
            "检查红松鼠果果是否有探身和伸爪的连贯动作",
            "检查小蓝鸟是否有拍打翅膀的动作",
            "检查山楂果的青红渐变特征是否保持稳定且未发生融化",
            "检查镜头是否执行了缓慢推近和轻微跟随",
            "检查是否没有新增其他未提及的角色"
          ],
          "motionIntent": "process_action",
          "motionPlan": [
            {
              "time": "0-2s",
              "action": "娇小的红松鼠果果坐在粗大的树枝上，大大的眼睛盯着眼前一颗红彤彤的山楂果，开心地咧嘴笑着，眨了眨眼睛。",
              "camera": "镜头缓慢推近，聚焦在果果和山楂果上。",
              "environment": "阳光透过秋天的树叶洒下温暖的金光，树叶轻微摇曳。"
            },
            {
              "time": "2-5s",
              "action": "果果探出身子，两只前爪向前伸出，做出准备摘取那颗饱满诱人的深红色山楂果的动作。旁边的小蓝鸟拍打着翅膀飞来凑热闹。",
              "camera": "镜头轻微跟随果果探身的动作移动。",
              "environment": "光影随着树叶的晃动在枝干和果实上闪烁。"
            },
            {
              "time": "5-8s",
              "action": "果果的爪子即将触碰到山楂果，小蓝鸟在枝头附近轻盈盘旋。",
              "camera": "镜头保持稳定，呈现完整的互动画面。",
              "environment": "枝头挂着的一串串从青绿色渐变成鲜艳深红色的圆润山楂果在微风中轻轻晃动，展现出秋天丰收的景象。"
            }
          ],
          "durationSeconds": 8,
          "aspectRatio": "9:16",
          "videoParams": {
            "aspectRatio": "9:16",
            "durationSeconds": 8,
            "motionStrength": "medium",
            "cameraMotion": "缓慢推近，轻微跟随",
            "preserveComposition": true,
            "audioDriven": false
          },
          "sourceRefs": {
            "imageAssetId": "asset_4d2d230a4192",
            "audioAssetId": "asset_eec90d5eff27",
            "trackPromptPlanId": "track_prompt_plan_4ebf6db90d61"
          },
          "promptDraftId": "prompt_draft_0e7387b27ac3",
          "generatedBy": "gemini",
          "modelUsed": "gemini-3.1-pro-preview",
          "positivePrompt": "基于原图的儿童绘本插画风格。视频开始（0-2秒），镜头缓慢推近，阳光透过秋天的树叶洒下温暖的金光，树叶轻微摇曳。娇小的红松鼠果果坐在粗大的树枝上，大大的眼睛盯着眼前一颗红彤彤的山楂果，开心地咧嘴笑着，并眨了眨眼睛。接着（2-5秒），镜头轻微跟随果果的动作移动，果果探出身子，两只前爪向前伸出，做出准备摘取那颗饱满诱人的深红色山楂果的动作。旁边的小蓝鸟拍打着翅膀，在枝头附近飞来凑热闹。最后（5-8秒），镜头保持稳定，果果的爪子即将触碰到山楂果，小蓝鸟轻盈盘旋，枝头挂着的一串串从青绿色渐变成鲜艳深红色的圆润山楂果在微风中轻轻晃动，光影随之闪烁，展现出秋天丰收的景象。",
          "negativePrompt": "不要新增主要角色，不要改变输入图构图，不要改变绘本画风，不要写实化或摄影风格，不要生成文字、水印、字幕或 Logo，不要剧烈变形、漂移、闪烁或融化。",
          "promptBlocks": [
            {
              "id": "source_fidelity",
              "label": "来源保真",
              "icon": "image",
              "text": "严格保持输入图的儿童绘本插画风格，保留原图的笔触和材质。保持全画幅无边框，不改变原始构图和主体在原图中的相对位置。"
            },
            {
              "id": "track_context",
              "label": "轨道上下文",
              "icon": "account_tree",
              "text": "本镜头属于山楂树科普视频，主要向3-6岁儿童展示秋天山楂果变红吸引动物的过程。"
            },
            {
              "id": "intent",
              "label": "镜头意图",
              "icon": "fact_check",
              "text": "解释果实变色的生态意义，展示果实颜色的渐变和动物被吸引的场景。"
            },
            {
              "id": "scene_type",
              "label": "分镜类型",
              "icon": "view_timeline",
              "text": "过程演示 (science_process)，以清楚观察和知识表达为主，表现可信的步骤变化。"
            },
            {
              "id": "motion_plan",
              "label": "动作时间线",
              "icon": "auto_awesome_motion",
              "text": "0-2秒：镜头缓慢推近，阳光洒下金光，果果盯着山楂果开心咧嘴笑并眨眼。2-5秒：镜头轻微跟随，果果探身伸出两只前爪准备摘果子，小蓝鸟拍打翅膀飞来。5-8秒：镜头稳定，果果爪子靠近果实，小蓝鸟盘旋，青红渐变的山楂果和树叶在微风中摇曳。"
            },
            {
              "id": "visual_anchors",
              "label": "视觉锚点",
              "icon": "preview",
              "text": "山楂树的秋季枝条；从青绿色渐变成鲜艳深红色的圆润山楂果；坐在树枝上伸手准备摘果子的红松鼠果果；飞来凑热闹的小蓝鸟。"
            },
            {
              "id": "subject_motion",
              "label": "主体运动",
              "icon": "auto_awesome_motion",
              "text": "红松鼠果果眨眼、探身、伸出前爪；小蓝鸟拍打翅膀飞行盘旋；山楂果和树叶自然摇曳。"
            },
            {
              "id": "camera_motion",
              "label": "镜头运动",
              "icon": "movie_filter",
              "text": "镜头缓慢推近，随后轻微跟随果果的动作，最后保持稳定。"
            },
            {
              "id": "style_continuity",
              "label": "风格一致",
              "icon": "palette",
              "text": "维持温暖自然光，色彩柔和明亮，确保画面适合儿童观看，避免阴暗恐怖化或写实化。"
            },
            {
              "id": "asset_continuity",
              "label": "资产一致",
              "icon": "hub",
              "text": "保持红松鼠果果娇小、脖子围着绿色小树叶的形象特征一致。"
            },
            {
              "id": "audio_sync",
              "label": "音频节奏",
              "icon": "graphic_eq",
              "text": "动作节奏需配合旁白讲述果实成熟吸引小动物的语气，呈现出发现和喜悦的情绪。"
            },
            {
              "id": "negative_rules",
              "label": "避免事项",
              "icon": "block",
              "text": "不要新增主要角色，不要改变输入图构图，不要改变绘本画风，不要写实化或摄影风格，不要生成文字、水印、字幕或 Logo，不要剧烈变形、漂移、闪烁或融化。"
            }
          ],
          "validationStatus": "validated",
          "attempts": 1,
          "attemptErrors": []
        },
        {
          "id": "scene_a5b2dc3c83eb",
          "trackId": "track_b4acb04e0727",
          "trackType": "science",
          "number": "06",
          "title": "果皮上的皮孔",
          "summary": "果果用放大镜观察山楂果皮上的小斑点。",
          "sourceTextSummary": "介绍山楂果皮上的浅色小斑点是皮孔，用于交换气体。",
          "visualBrief": "单颗果实超大特写，展示皮孔，果果拿放大镜惊讶地观察。",
          "text": "仔细观察一颗红红的山楂果，你能发现它表面散布着许多浅色的小斑点吗？千万别以为这是果子生病了，这其实是果皮上的皮孔。就像我们有鼻子一样，山楂果也是靠这些小点点来和外界交换气体的。",
          "imagePrompt": "单颗鲜红色山楂果的超大特写，Hawthorn fruit，表面光滑且散布着许多清晰可见的浅黄褐色小斑点（皮孔），果顶有凹陷。娇小的红松鼠果果两只前爪抱着一个圆圆的放大镜，透过放大镜认真地观察着果皮上的小斑点，大大的眼睛因为惊讶而睁得圆圆的。",
          "image": "/assets/harness/hawthorn/science/image_6.jpg",
          "imageFile": "image_6.jpg",
          "audioFile": "audio_6.mp3",
          "sceneTypeId": "science_close_up",
          "sceneTypeLabel": "细节特写",
          "knowledgePoint": "山楂果皮上的小斑点是皮孔，用于和外界交换气体。",
          "storyBeat": null,
          "shotGoal": "极度放大果皮细节，突出皮孔的存在。",
          "reviewFocus": [
            "皮孔的视觉呈现是否清晰且不引起密集恐惧。"
          ],
          "riskNotes": [
            "皮孔特写可能会被视频模型过度强化导致密集恐惧感，需通过 low motionStrength 和负向提示词抑制。",
            "放大镜的折射效果可能导致局部画面扭曲，需确保动作幅度极小以维持稳定。"
          ],
          "validationHints": [
            "检查是否保持了原图的特写构图和绘本风格。",
            "确认果果是否有探身、睁眼、眨眼等微小动作。",
            "确认山楂果和皮孔是否保持稳定，没有发生漂移或变形。",
            "检查镜头是否有极其轻微的推进动作以配合观察意图。"
          ],
          "motionIntent": "stable_observation",
          "motionPlan": [
            {
              "time": "0-2s",
              "action": "红松鼠果果两只前爪抱着圆圆的放大镜，微微探身靠近鲜红色的山楂果。",
              "camera": "镜头保持稳定，聚焦在果果和山楂果的特写构图上。",
              "environment": "温暖的自然光保持柔和，背景静止。"
            },
            {
              "time": "2-5s",
              "action": "果果透过放大镜认真观察，大大的眼睛因为惊讶而微微睁大并眨眼。山楂果表面浅黄褐色的皮孔在放大镜的折射下显得更加清晰。",
              "camera": "镜头极其缓慢且轻微地推进，模拟专注观察的视线。",
              "environment": "光影随镜头微推产生极轻微的自然过渡。"
            },
            {
              "time": "5-8s",
              "action": "果果保持好奇的观察姿态，手中的放大镜伴随呼吸有极轻微的自然晃动。山楂果保持静止，清晰展示果皮细节。",
              "camera": "镜头停止推进，保持稳定。",
              "environment": "整体环境保持静谧，突出微观观察的氛围。"
            }
          ],
          "durationSeconds": 8,
          "aspectRatio": "9:16",
          "videoParams": {
            "aspectRatio": "9:16",
            "durationSeconds": 8,
            "motionStrength": "low",
            "cameraMotion": "slow_zoom_in_then_stable",
            "preserveComposition": true,
            "audioDriven": false
          },
          "sourceRefs": {
            "imageAssetId": "asset_fa6d83126c9d",
            "audioAssetId": "asset_c348ecac7b37",
            "trackPromptPlanId": "track_prompt_plan_4ebf6db90d61"
          },
          "promptDraftId": "prompt_draft_149578c6450a",
          "generatedBy": "gemini",
          "modelUsed": "gemini-3.1-pro-preview",
          "positivePrompt": "一段儿童绘本风格的图生视频。画面主体是单颗鲜红色山楂果的超大特写和抱着放大镜的红松鼠果果。视频开始（0-2秒），镜头稳定，果果两只前爪抱着圆圆的放大镜，微微探身靠近山楂果。接着（2-5秒），镜头缓慢且极轻微地推进，模拟观察视角。果果透过放大镜认真观察，大大的眼睛因为惊讶而微微睁大并眨眼，山楂果表面浅黄褐色的皮孔在放大镜后显得格外清晰。最后（5-8秒），镜头保持稳定，果果保持好奇的观察姿态，手中的放大镜伴随呼吸轻微晃动，山楂果保持静止，完美展现果皮细节。整个过程严格保持原始绘本插画风格、温暖自然光和初始构图。",
          "negativePrompt": "禁止新增主要角色，禁止改变输入图构图，禁止改变绘本画风，禁止写实化或摄影风格，禁止生成文字、水印、字幕或 Logo，禁止剧烈变形、主体漂移、闪烁或融化，禁止引起密集恐惧的过度写实皮孔。",
          "promptBlocks": [
            {
              "id": "source_fidelity",
              "label": "来源保真",
              "icon": "image",
              "text": "严格保持输入图像的构图、儿童绘本插画风格、柔和明亮的色彩以及温暖自然光。"
            },
            {
              "id": "track_context",
              "label": "轨道上下文",
              "icon": "account_tree",
              "text": "科普视频片段，旨在通过微观观察展示山楂果皮上的皮孔及其呼吸功能。"
            },
            {
              "id": "intent",
              "label": "镜头意图",
              "icon": "fact_check",
              "text": "稳定观察，突出果皮微观细节和角色好奇的观察反应。"
            },
            {
              "id": "scene_type",
              "label": "分镜类型",
              "icon": "view_timeline",
              "text": "细节特写 (science_close_up)。"
            },
            {
              "id": "motion_plan",
              "label": "动作时间线",
              "icon": "auto_awesome_motion",
              "text": "0-2秒：镜头稳定，果果抱放大镜微微探身靠近山楂果。2-5秒：镜头极缓慢轻微推进，果果惊讶睁大眼睛并眨眼，皮孔细节清晰。5-8秒：镜头保持稳定，果果保持观察，放大镜随呼吸轻微晃动。"
            },
            {
              "id": "visual_anchors",
              "label": "视觉锚点",
              "icon": "preview",
              "text": "单颗鲜红山楂果超大特写，浅黄褐色皮孔，红松鼠果果抱放大镜惊讶观察。"
            },
            {
              "id": "subject_motion",
              "label": "主体运动",
              "icon": "auto_awesome_motion",
              "text": "果果探身、睁大眼睛、眨眼、轻微晃动放大镜；山楂果保持静止。"
            },
            {
              "id": "camera_motion",
              "label": "镜头运动",
              "icon": "movie_filter",
              "text": "初始稳定，中间极缓慢轻微推进，最后保持稳定。"
            },
            {
              "id": "style_continuity",
              "label": "风格一致",
              "icon": "palette",
              "text": "保持绘本插画质感，全画幅无边框，避免写实化。"
            },
            {
              "id": "asset_continuity",
              "label": "资产一致",
              "icon": "hub",
              "text": "保持红松鼠果果娇小的形象和山楂果的形态特征一致。"
            },
            {
              "id": "audio_sync",
              "label": "音频节奏",
              "icon": "graphic_eq",
              "text": "动作节奏配合讲解皮孔功能的语音，平缓且充满探索感。"
            },
            {
              "id": "negative_rules",
              "label": "避免事项",
              "icon": "block",
              "text": "禁止新增角色，禁止改变构图，禁止改变画风，禁止文字水印，禁止主体漂移。"
            }
          ],
          "validationStatus": "validated",
          "attempts": 1,
          "attemptErrors": []
        },
        {
          "id": "scene_155fb8fc34f9",
          "trackId": "track_b4acb04e0727",
          "trackType": "science",
          "number": "07",
          "title": "美味冰糖葫芦",
          "summary": "展示诱人的冰糖葫芦。",
          "sourceTextSummary": "山楂可以做成冰糖葫芦，含有机酸能助消化。",
          "visualBrief": "冰糖葫芦特写，裹着晶莹的糖浆，放在木质餐盘中，旁边有新鲜山楂。",
          "text": "人们把这些红果子摘下来，串在竹签上，裹上一层熬好的糖浆，就变成了大家最爱吃的冰糖葫芦！山楂不仅吃起来酸甜可口，里面还含有特别的有机酸。当你吃得太饱肚皮圆滚滚的时候，吃几颗山楂还能帮你的肠胃快速消化食物。",
          "imagePrompt": "山楂果制成的冰糖葫芦特写，几串鲜红圆润的山楂果被串在细长的竹签上，每一颗果子表面都均匀地裹着一层晶莹剔透、金黄闪亮的糖浆，糖衣在阳光下折射出诱人的光泽。冰糖葫芦被放置在一个充满中国传统风情的木质餐盘中，旁边散落着几颗新鲜带叶子的山楂果，画面充满温暖的美食氛围。",
          "image": "/assets/harness/hawthorn/science/image_7.jpg",
          "imageFile": "image_7.jpg",
          "audioFile": "audio_7.mp3",
          "sceneTypeId": "science_observation",
          "sceneTypeLabel": "结构观察",
          "knowledgePoint": "山楂含有机酸，食用可以帮助肠胃消化食物。",
          "storyBeat": null,
          "shotGoal": "展现冰糖葫芦诱人的光泽和温暖的美食氛围。",
          "reviewFocus": [
            "糖浆的质感和光泽是否诱人。"
          ],
          "riskNotes": [
            "糖浆的晶莹质感在视频生成中可能会出现不自然的融化或高频闪烁",
            "镜头推进过程中可能会导致背景木质餐盘的纹理发生形变"
          ],
          "validationHints": [
            "检查冰糖葫芦糖衣的光泽是否自然流转，避免闪烁",
            "检查镜头推进是否平稳，是否保持了原始构图的相对位置",
            "检查是否严格保持了绘本插画风格，没有变成实拍照片"
          ],
          "motionIntent": "stable_observation",
          "motionPlan": [
            {
              "time": "0-2s",
              "action": "冰糖葫芦表面的糖衣在阳光下闪烁着晶莹的光泽，展现出金黄闪亮的质感。",
              "camera": "镜头缓慢向最前方的一串冰糖葫芦推近。",
              "environment": "温暖柔和的自然光照射在木质餐盘上，营造出温馨的美食氛围。"
            },
            {
              "time": "2-5s",
              "action": "光影在圆润的糖衣表面平滑流转，餐盘旁边散落的新鲜山楂果的叶子在微风中轻轻晃动。",
              "camera": "镜头继续保持平稳缓慢推进，聚焦于糖衣的细节。",
              "environment": "光线保持稳定，阳光的折射感增强。"
            },
            {
              "time": "5-8s",
              "action": "糖浆的光泽感持续闪耀，画面静谧诱人。",
              "camera": "镜头定格在特写画面，保持稳定观察。",
              "environment": "温暖的氛围持续，画面光影柔和。"
            }
          ],
          "durationSeconds": 8,
          "aspectRatio": "9:16",
          "videoParams": {
            "aspectRatio": "9:16",
            "durationSeconds": 8,
            "motionStrength": "low",
            "cameraMotion": "slow_zoom_in",
            "preserveComposition": true,
            "audioDriven": false
          },
          "sourceRefs": {
            "imageAssetId": "asset_b8349c50b68c",
            "audioAssetId": "asset_5d96046d0f7b",
            "trackPromptPlanId": "track_prompt_plan_4ebf6db90d61"
          },
          "promptDraftId": "prompt_draft_42b3725f6868",
          "generatedBy": "gemini",
          "modelUsed": "gemini-3.1-pro-preview",
          "positivePrompt": "视频以儿童绘本插画风格呈现，全画幅无边框。画面主体是放置在木质餐盘中的几串冰糖葫芦特写。0-2秒，镜头缓慢向最前方的一串冰糖葫芦推近，阳光照射在晶莹剔透、金黄闪亮的糖浆表面，折射出诱人的光泽；2-5秒，镜头继续平稳推进，光影在圆润的糖衣表面流转，展现出诱人的质感，餐盘旁边散落的新鲜山楂果的叶子在微风中轻轻晃动；5-8秒，镜头定格在特写画面，糖浆的光泽感持续闪耀，整体画面保持温暖柔和的自然光，营造出温馨诱人的美食氛围。必须严格保持原图的构图、色彩关系和笔触材质。",
          "negativePrompt": "不要新增角色，不要改变输入图构图，不要改变绘本画风，不要写实化或摄影风格，不要生成文字、水印、字幕或 Logo，主体不要剧烈变形、漂移、闪烁或融化，不要改变场景结构。",
          "promptBlocks": [
            {
              "id": "source_fidelity",
              "label": "来源保真",
              "icon": "image",
              "text": "必须严格保持原图的儿童绘本插画风格，全画幅无边框，保留原始的构图、色彩关系和笔触材质。"
            },
            {
              "id": "track_context",
              "label": "轨道上下文",
              "icon": "account_tree",
              "text": "科普山楂的食用价值，展现由山楂制成的冰糖葫芦的诱人质感。"
            },
            {
              "id": "intent",
              "label": "镜头意图",
              "icon": "fact_check",
              "text": "展现冰糖葫芦诱人的光泽和温暖的美食氛围，引导观众观察糖浆的质感。"
            },
            {
              "id": "scene_type",
              "label": "分镜类型",
              "icon": "view_timeline",
              "text": "science_observation"
            },
            {
              "id": "motion_plan",
              "label": "动作时间线",
              "icon": "auto_awesome_motion",
              "text": "0-2s 镜头缓慢推近，糖衣闪烁光泽；2-5s 光影在糖衣表面流转，旁边山楂叶子轻晃；5-8s 镜头定格，光泽感持续闪耀。"
            },
            {
              "id": "visual_anchors",
              "label": "视觉锚点",
              "icon": "preview",
              "text": "冰糖葫芦特写，晶莹剔透的糖浆，充满中国传统风情的木质餐盘，新鲜带叶子的山楂果。"
            },
            {
              "id": "subject_motion",
              "label": "主体运动",
              "icon": "auto_awesome_motion",
              "text": "糖衣表面光影流转，新鲜山楂果的叶子轻微自然晃动。"
            },
            {
              "id": "camera_motion",
              "label": "镜头运动",
              "icon": "movie_filter",
              "text": "缓慢推近后定格。"
            },
            {
              "id": "style_continuity",
              "label": "风格一致",
              "icon": "palette",
              "text": "温暖自然光，柔和明亮的色彩层次，避免写实化或摄影风格。"
            },
            {
              "id": "asset_continuity",
              "label": "资产一致",
              "icon": "hub",
              "text": "保持冰糖葫芦和山楂果的形态特征一致。"
            },
            {
              "id": "audio_sync",
              "label": "音频节奏",
              "icon": "graphic_eq",
              "text": "配合讲解冰糖葫芦美味和助消化功能的旁白节奏。"
            },
            {
              "id": "negative_rules",
              "label": "避免事项",
              "icon": "block",
              "text": "不要新增角色，不要改变输入图构图，不要改变绘本画风，不要生成文字、水印、字幕或 Logo，主体不要剧烈变形、漂移、闪烁或融化。"
            }
          ],
          "validationStatus": "validated",
          "attempts": 1,
          "attemptErrors": []
        },
        {
          "id": "scene_f952583c7aaa",
          "trackId": "track_b4acb04e0727",
          "trackType": "science",
          "number": "08",
          "title": "种子发芽",
          "summary": "果果看着泥土中发芽的山楂小树苗。",
          "sourceTextSummary": "动物排出的种子在泥土中发芽，长成新树。",
          "visualBrief": "泥土剖面展示种子发芽长出小树苗，果果在旁托着下巴期待地看着。",
          "text": "当小动物们吃掉大自然里的山楂后，果肉里那几颗坚硬的种子会随着它们的便便落在新的土地上。经过春雨的滋润，这些种子又会发芽，长成新的山楂树。下次吃冰糖葫芦吐出小籽的时候，你可以把它们埋在土里试试看哦。",
          "imagePrompt": "山楂树的新生命，Hawthorn seedling，温暖的春日泥土剖面里，几颗坚硬浅褐色的山楂种子静静躺在土中，其中一颗种子已经破壳发芽，长出了一棵娇嫩翠绿的山楂小树苗。娇小的红松鼠果果蹲在松软的泥土旁，两只前爪托着毛茸茸的下巴，满脸期待又温柔地看着这株刚刚破土而出的小树苗，背景是春雨过后湿润明亮的大自然环境。",
          "image": "/assets/harness/hawthorn/science/image_8.jpg",
          "imageFile": "image_8.jpg",
          "audioFile": "audio_8.mp3",
          "sceneTypeId": "science_summary",
          "sceneTypeLabel": "知识总结",
          "knowledgePoint": "山楂种子随动物粪便传播，在泥土中发芽长成新的山楂树。",
          "storyBeat": null,
          "shotGoal": "清晰展示种子破壳发芽的过程和果果温柔的陪伴。",
          "reviewFocus": [
            "种子发芽的形态是否生动，泥土剖面的层次感。"
          ],
          "riskNotes": [
            "镜头推进时可能导致泥土剖面边缘结构变形，需确保 preserveComposition 生效",
            "种子发芽的生长动作可能被模型忽略，需在审看时重点关注"
          ],
          "validationHints": [
            "检查红松鼠果果是否保持原位且未发生漂移或变形",
            "检查镜头是否执行了缓慢推进的动作",
            "检查种子发芽和叶片舒展的过程是否自然可见",
            "检查画面是否维持了儿童绘本插画风格"
          ],
          "motionIntent": "guided_motion",
          "motionPlan": [
            {
              "time": "0-2s",
              "action": "红松鼠果果蹲在松软的泥土旁，两只前爪托着毛茸茸的下巴，眼睛温柔地眨动，满脸期待地注视着泥土中的浅褐色山楂种子。",
              "camera": "镜头固定，呈现包含果果和泥土剖面的原始构图。",
              "environment": "春雨过后的湿润大自然环境，温暖的自然光洒在泥土上。"
            },
            {
              "time": "2-5s",
              "action": "泥土中那颗已经破壳的种子继续生长，一抹娇嫩翠绿的芽尖向上延伸，展现出破土而出的生命力。",
              "camera": "镜头缓慢向泥土中的种子和小树苗推进（轻推），引导观众视线聚焦发芽过程。",
              "environment": "背景光影随着镜头推进产生轻微的层次变化，突出泥土的松软质感。"
            },
            {
              "time": "5-8s",
              "action": "山楂小树苗的嫩叶缓缓舒展，红松鼠果果的尾巴轻轻摇晃，保持期待的注视姿态。",
              "camera": "镜头保持在推进后的景别，稳定观察小树苗的舒展动作。",
              "environment": "周围的树叶和花草在微风中轻微自然摆动，画面充满生机勃勃的春日氛围。"
            }
          ],
          "durationSeconds": 8,
          "aspectRatio": "9:16",
          "videoParams": {
            "aspectRatio": "9:16",
            "durationSeconds": 8,
            "motionStrength": "medium",
            "cameraMotion": "Zoom In",
            "preserveComposition": true,
            "audioDriven": false
          },
          "sourceRefs": {
            "imageAssetId": "asset_ddabdf234969",
            "audioAssetId": "asset_396680082fc9",
            "trackPromptPlanId": "track_prompt_plan_4ebf6db90d61"
          },
          "promptDraftId": "prompt_draft_4a37d5885e83",
          "generatedBy": "gemini",
          "modelUsed": "gemini-3.1-pro-preview",
          "positivePrompt": "这是一段儿童绘本插画风格的视频。画面保持原图的泥土剖面构图。0-2秒，镜头固定，娇小的红松鼠果果蹲在松软的泥土旁，两只前爪托着下巴，眼睛温柔地眨动，注视着泥土中的浅褐色山楂种子。2-5秒，镜头向泥土中的种子缓慢推进，其中一颗种子破壳，翠绿的嫩芽向上生长，展现发芽的过程。5-8秒，镜头保持，小树苗的嫩叶缓缓舒展，红松鼠果果的毛茸茸尾巴轻轻摇晃，背景中春雨过后的湿润大自然环境光影微微闪动，树叶轻微自然摆动。整个过程保持温暖自然光，色彩柔和明亮，无边框全画幅。",
          "negativePrompt": "不要新增主要角色，不要改变红松鼠果果的身份和外观，不要改变输入图的原始构图，不要改变儿童绘本画风，不要写实化或摄影风格，不要生成文字、水印、字幕或Logo，不要发生主体剧烈变形、漂移、闪烁或融化，不要阴暗恐怖的氛围。",
          "promptBlocks": [
            {
              "id": "source_fidelity",
              "label": "来源保真",
              "icon": "image",
              "text": "保持原图的泥土剖面构图，保留儿童绘本插画质感、笔触和柔和明亮的色彩，维持全画幅无边框。"
            },
            {
              "id": "track_context",
              "label": "轨道上下文",
              "icon": "account_tree",
              "text": "科普视频结尾，总结山楂种子的生命循环，鼓励儿童探索自然。"
            },
            {
              "id": "intent",
              "label": "镜头意图",
              "icon": "fact_check",
              "text": "清晰展示种子破壳发芽的过程以及红松鼠果果温柔的陪伴。"
            },
            {
              "id": "scene_type",
              "label": "分镜类型",
              "icon": "view_timeline",
              "text": "science_summary"
            },
            {
              "id": "motion_plan",
              "label": "动作时间线",
              "icon": "auto_awesome_motion",
              "text": "0-2秒镜头固定，果果眨眼注视种子；2-5秒镜头向种子缓慢推进，种子嫩芽向上生长；5-8秒镜头保持，小树苗嫩叶舒展，果果尾巴轻摇，背景树叶微动。"
            },
            {
              "id": "visual_anchors",
              "label": "视觉锚点",
              "icon": "preview",
              "text": "泥土剖面，发芽的山楂小树苗，托着下巴的红松鼠果果。"
            },
            {
              "id": "subject_motion",
              "label": "主体运动",
              "icon": "auto_awesome_motion",
              "text": "红松鼠果果眨眼、尾巴轻摇；山楂种子嫩芽向上生长、叶片舒展。"
            },
            {
              "id": "camera_motion",
              "label": "镜头运动",
              "icon": "movie_filter",
              "text": "缓慢向种子和小树苗推进。"
            },
            {
              "id": "style_continuity",
              "label": "风格一致",
              "icon": "palette",
              "text": "儿童绘本插画风格，温暖自然光，避免阴暗恐怖化。"
            },
            {
              "id": "asset_continuity",
              "label": "资产一致",
              "icon": "hub",
              "text": "保持红松鼠果果娇小、脖子围着绿色小树叶的形象特征一致。"
            },
            {
              "id": "audio_sync",
              "label": "音频节奏",
              "icon": "graphic_eq",
              "text": "动作节奏配合旁白讲述种子发芽长成新树的过程。"
            },
            {
              "id": "negative_rules",
              "label": "避免事项",
              "icon": "block",
              "text": "禁止新增角色、禁止改变构图、禁止改变画风、禁止文字水印、禁止主体漂移。"
            }
          ],
          "validationStatus": "validated",
          "attempts": 1,
          "attemptErrors": []
        }
      ]
    },
    "story": {
      "id": "track_6cf21a43dac3",
      "trackType": "story",
      "label": "故事视频",
      "sceneCount": 9,
      "validatedScenes": 9,
      "modelUsed": "gemini-3.1-pro-preview",
      "generatedBy": "gemini",
      "validationStatus": "validated",
      "attempts": 1,
      "summary": "秋天，小熊和小狐狸发现山楂树结满了果子，但尝过后发现太酸无法食用。到了冬天，小熊想出妙计，用蜂蜜包裹山楂在雪地里冻成脆硬的糖壳，做成了美味的蜂蜜红果串，从此这成为了森林里的冬日新传统。",
      "arc": [
        "开端（秋天发现诱人但极酸的山楂） -> 发展（冬天到来，小熊想出用蜂蜜包裹的主意） -> 高潮（合作制作并品尝美味的蜂蜜红果串） -> 结局（形成冬日分享美食的新传统）。"
      ],
      "globalStyleNotes": [
        "儿童绘本插画风格，全画幅无边框。色彩需柔和且明亮，适合儿童观看。保留原图的笔触和材质质感，使用自然光线，坚决避免阴暗或恐怖的氛围，不要写实化或摄影风格。"
      ],
      "continuityNotes": [
        "保持小熊（胖乎乎、棕色皮毛、红色围巾）和小狐狸（橙红色皮毛、蓬松大尾巴）的形象特征在全片中高度一致。山楂树作为核心场景，其位置和基本形态需保持一致，仅随季节变化（秋季绿草地与冬季白雪覆盖）自然过渡。蜂蜜罐（黄褐色、矮胖）需保持一致。"
      ],
      "consistencyHints": [
        "儿童绘本插画风格，全画幅无边框。色彩需柔和且明亮，适合儿童观看。保留原图的笔触和材质质感，使用自然光线，坚决避免阴暗或恐怖的氛围，不要写实化或摄影风格。",
        "保持小熊（胖乎乎、棕色皮毛、红色围巾）和小狐狸（橙红色皮毛、蓬松大尾巴）的形象特征在全片中高度一致。山楂树作为核心场景，其位置和基本形态需保持一致，仅随季节变化（秋季绿草地与冬季白雪覆盖）自然过渡。蜂蜜罐（黄褐色、矮胖）需保持一致。"
      ],
      "scenes": [
        {
          "id": "scene_fb666028ee25",
          "trackId": "track_6cf21a43dac3",
          "trackType": "story",
          "number": "01",
          "title": "秋日山楂树下",
          "summary": "小熊和小狐狸看着满树的山楂流口水。",
          "sourceTextSummary": "秋天山楂树结满红果，小熊小狐狸馋得流口水。",
          "visualBrief": "小熊仰头张嘴流口水，小狐狸仰头眼睛发亮，背景是秋天阳光下的高大山楂树和绿草地。",
          "text": "秋天到了，山坡上的山楂树结满了红彤彤的果子。一簇簇红果在阳光下发亮，看得小熊和小狐狸直流口水。",
          "imagePrompt": "小熊，胖乎乎有着圆滚滚大肚子和红色围巾，正张大嘴巴流着口水，仰起头；小狐狸，体态轻盈有着橙红色皮毛和极其蓬松的大尾巴，也仰着头，眼睛闪闪发亮地盯着上方。小熊和小狐狸站在秋天阳光明媚的绿色山坡草地上。画面中央是一棵高大的山楂树，深褐色带有粗糙裂纹的树干，细长的枝条上挂满了一簇簇带有细小斑点的亮红色圆果。全景，仰视角度，秋季明亮的阳光透过树叶洒下。全画幅，无边框，场景延伸到画面所有边缘。",
          "image": "/assets/harness/hawthorn/story/image_1.jpg",
          "imageFile": "image_1.jpg",
          "audioFile": "audio_1.mp3",
          "sceneTypeId": "story_establishing",
          "sceneTypeLabel": "开场建立",
          "knowledgePoint": null,
          "storyBeat": "故事开端：发现诱人的目标。",
          "shotGoal": "全景仰视，突出山楂树的高大和果实的丰硕，以及两个小动物的馋样。",
          "reviewFocus": [
            "角色形象是否准确，山楂树是否高大诱人，秋季阳光氛围是否到位。"
          ],
          "riskNotes": [
            "山楂果数量较多，需注意果实在微动时不要产生融化或闪烁现象。",
            "角色动作幅度需控制在合理范围内，避免脱离原图结构导致形体变形。"
          ],
          "validationHints": [
            "检查小熊流口水和小狐狸踮脚的动作是否自然连贯。",
            "检查镜头向上轻推是否平滑，没有剧烈晃动。",
            "检查画风是否严格保持了原图的儿童绘本感，没有偏向写实。"
          ],
          "motionIntent": "character_action",
          "motionPlan": [
            {
              "time": "0s-2s",
              "action": "小熊和小狐狸保持仰头姿势，眼睛盯着树上的果子。树叶和红彤彤的山楂果在微风中轻轻摇曳。",
              "camera": "镜头固定，全景仰视，展现高大的山楂树和树下的角色。",
              "environment": "秋季明亮的阳光透过树叶洒下，光影斑驳。"
            },
            {
              "time": "2s-5s",
              "action": "小熊张大嘴巴，嘴角流下一滴晶莹的口水，身体微微前倾；小狐狸蓬松的大尾巴轻轻摇摆，眼睛闪烁着渴望的光芒。",
              "camera": "镜头缓慢向上轻推，视线从整体环境逐渐聚焦在角色和树冠之间。",
              "environment": "阳光光影随着微风在绿色草地上缓慢移动。"
            },
            {
              "time": "5s-8s",
              "action": "小熊抬起一只胖乎乎的爪子，似乎想要够向树枝；小狐狸微微踮起脚尖，探身准备行动，为摘果子做铺垫。",
              "camera": "镜头保持稳定，定格在角色充满渴望的动作上。",
              "environment": "树叶继续轻微自然摆动，整体氛围温暖明亮。"
            }
          ],
          "durationSeconds": 8,
          "aspectRatio": "9:16",
          "videoParams": {
            "aspectRatio": "9:16",
            "durationSeconds": 8,
            "motionStrength": "medium",
            "cameraMotion": "slow_push",
            "preserveComposition": true,
            "audioDriven": false
          },
          "sourceRefs": {
            "imageAssetId": "asset_25501eddcf42",
            "audioAssetId": "asset_611425af6f5f",
            "trackPromptPlanId": "track_prompt_plan_8e562c9116e0"
          },
          "promptDraftId": "prompt_draft_c8c37ca29f1e",
          "generatedBy": "gemini",
          "modelUsed": "gemini-3.1-pro-preview",
          "positivePrompt": "视频开始，镜头全景仰视，阳光透过高大山楂树的枝叶洒下，树叶和一簇簇红彤彤的山楂果在微风中轻轻摇曳。随后，镜头缓慢向上轻推，聚焦在树下的小熊和小狐狸身上。胖乎乎的小熊仰着头，张大嘴巴，嘴角流下一滴晶莹的口水，身体微微前倾，抬起一只爪子似乎想要够向树枝；体态轻盈的小狐狸仰着头，眼睛闪烁着光芒，蓬松的大尾巴轻轻摇摆，微微踮起脚尖探身。整个过程保持温暖明亮的儿童绘本插画风格，光影在草地上缓慢移动。",
          "negativePrompt": "禁止新增主要角色，禁止改变输入图的原始构图，禁止改变儿童绘本插画画风，禁止写实化或摄影风格，禁止生成文字、水印、字幕或Logo，禁止角色或背景发生剧烈变形、漂移、闪烁或融化。",
          "promptBlocks": [
            {
              "id": "source_fidelity",
              "label": "来源保真",
              "icon": "image",
              "text": "严格保持输入图像的构图、儿童绘本插画风格、全画幅无边框以及小熊和小狐狸的外观特征和相对位置。"
            },
            {
              "id": "track_context",
              "label": "轨道上下文",
              "icon": "account_tree",
              "text": "故事开场建立镜头，展示秋日山楂树的诱人，引出角色的渴望，为后续摘果子做铺垫。"
            },
            {
              "id": "intent",
              "label": "镜头意图",
              "icon": "fact_check",
              "text": "突出山楂树的高大丰硕，以及小熊和小狐狸馋嘴的生动反应。"
            },
            {
              "id": "scene_type",
              "label": "分镜类型",
              "icon": "view_timeline",
              "text": "story_establishing"
            },
            {
              "id": "motion_plan",
              "label": "动作时间线",
              "icon": "auto_awesome_motion",
              "text": "0-2秒：镜头固定全景仰视，树叶和果实微风中摇曳。2-5秒：镜头缓慢向上轻推，小熊流下口水并身体前倾，小狐狸摇摆大尾巴。5-8秒：镜头稳定，小熊抬起爪子，小狐狸踮起脚尖探身。"
            },
            {
              "id": "visual_anchors",
              "label": "视觉锚点",
              "icon": "preview",
              "text": "小熊仰头张嘴流口水，小狐狸仰头眼睛发亮，背景是秋天阳光下的高大山楂树和绿草地。"
            },
            {
              "id": "subject_motion",
              "label": "主体运动",
              "icon": "auto_awesome_motion",
              "text": "小熊嘴角流下口水，身体微倾，抬起爪子；小狐狸尾巴摇摆，踮起脚尖探身。树叶和果实随风轻摆。"
            },
            {
              "id": "camera_motion",
              "label": "镜头运动",
              "icon": "movie_filter",
              "text": "镜头初始固定，随后缓慢向上轻推，最后保持稳定。"
            },
            {
              "id": "style_continuity",
              "label": "风格一致",
              "icon": "palette",
              "text": "保持柔和明亮的儿童绘本色彩，保留笔触质感，自然光线，避免阴暗恐怖化。"
            },
            {
              "id": "asset_continuity",
              "label": "资产一致",
              "icon": "hub",
              "text": "保持小熊（胖乎乎、红围巾）和小狐狸（橙红皮毛、大尾巴）形象一致。"
            },
            {
              "id": "audio_sync",
              "label": "音频节奏",
              "icon": "graphic_eq",
              "text": "无特定口型同步要求，配合旁白节奏展示馋嘴动作。"
            },
            {
              "id": "negative_rules",
              "label": "避免事项",
              "icon": "block",
              "text": "禁止新增角色，禁止改变构图，禁止改变画风，禁止文字水印，禁止主体漂移变形。"
            }
          ],
          "validationStatus": "validated",
          "attempts": 1,
          "attemptErrors": []
        },
        {
          "id": "scene_5d74f06cd6a5",
          "trackId": "track_6cf21a43dac3",
          "trackType": "story",
          "number": "02",
          "title": "小狐狸被酸倒",
          "summary": "小狐狸尝了一颗山楂，酸得闭紧眼睛。",
          "sourceTextSummary": "小狐狸迫不及待尝山楂，结果被酸得闭眼绷尾巴。",
          "visualBrief": "小狐狸五官皱起，双眼紧闭，大尾巴绷直，爪子在嘴边，背景是山楂树干和红果。",
          "text": "小狐狸迫不及待地摘了一颗塞进嘴里。“哎呀呀！好酸！”小狐狸酸得闭紧了眼睛，连大尾巴都绷得笔直。",
          "imagePrompt": "小狐狸，有着橙红色皮毛和黑色尖耳朵，此刻五官因为惊讶和极度的酸味而皱在一起，双眼紧闭，身后那条末端亮白色的大尾巴笔直地绷紧着，一只爪子还停留在嘴边。背景是山楂树深褐色的粗糙树干和几串亮红色圆果，红色的果实表面分布着细小斑点。近景，平视角度，温暖的秋日自然光。全画幅，无边框，场景延伸到画面所有边缘。",
          "image": "/assets/harness/hawthorn/story/image_2.jpg",
          "imageFile": "image_2.jpg",
          "audioFile": "audio_2.mp3",
          "sceneTypeId": "story_emotion",
          "sceneTypeLabel": "情绪转折",
          "knowledgePoint": null,
          "storyBeat": "尝试与挫折：小狐狸的失败尝试。",
          "shotGoal": "近景平视，聚焦小狐狸被酸到的夸张表情和身体僵直的动作。",
          "reviewFocus": [
            "小狐狸的表情是否足够生动夸张，尾巴绷直的细节是否体现。"
          ],
          "riskNotes": [
            "表情变化可能不够夸张，导致无法充分体现‘极度酸涩’的情绪。",
            "尾巴绷直的动作可能被模型忽略或表现为不自然的扭曲，需要确保动作幅度适中且符合物理直觉。",
            "镜头推近时可能导致背景山楂树的结构发生不合理的形变或漂移。"
          ],
          "validationHints": [
            "检查小狐狸的五官是否呈现出紧紧皱在一起的酸涩表情。",
            "检查小狐狸的双眼是否紧闭。",
            "检查小狐狸的大尾巴是否表现出绷直的动作。",
            "检查是否没有新增其他角色。",
            "检查画风是否保持了原图的绘本插画质感。"
          ],
          "motionIntent": "character_action",
          "motionPlan": [
            {
              "time": "0s-2s",
              "action": "小狐狸的爪子停留在嘴边，刚吃下山楂，表情开始从期待转为惊讶，感受到酸味。",
              "camera": "镜头固定，保持近景平视构图。",
              "environment": "温暖的秋日自然光照射，背景山楂树保持静止。"
            },
            {
              "time": "2s-5s",
              "action": "小狐狸感受到极度的酸味，五官夸张地紧紧皱在一起，双眼用力闭紧，身体因为酸涩而微微一颤。",
              "camera": "镜头缓慢轻微推近，聚焦小狐狸面部夸张的酸涩表情。",
              "environment": "光影随镜头微推产生自然过渡。"
            },
            {
              "time": "5s-8s",
              "action": "小狐狸身后那条末端亮白色的大尾巴笔直地绷紧，整只狐狸保持被酸倒的僵直状态。",
              "camera": "镜头停止推进，保持特写观察小狐狸的僵直反应。",
              "environment": "背景中的亮红色山楂果和树叶在微风中产生极轻微的自然摆动。"
            }
          ],
          "durationSeconds": 8,
          "aspectRatio": "9:16",
          "videoParams": {
            "aspectRatio": "9:16",
            "durationSeconds": 8,
            "motionStrength": "medium",
            "cameraMotion": "zoom_in",
            "preserveComposition": true,
            "audioDriven": false
          },
          "sourceRefs": {
            "imageAssetId": "asset_1b10de02d200",
            "audioAssetId": "asset_a94aceb60b3f",
            "trackPromptPlanId": "track_prompt_plan_8e562c9116e0"
          },
          "promptDraftId": "prompt_draft_3caa3eb95baa",
          "generatedBy": "gemini",
          "modelUsed": "gemini-3.1-pro-preview",
          "positivePrompt": "基于输入图像，保持儿童绘本插画风格。画面中心的小狐狸刚把一颗山楂塞进嘴里，一只爪子停留在嘴边。接着，小狐狸感受到极度的酸味，五官夸张地紧紧皱在一起，双眼用力闭紧，身体微微一颤。随后，它身后那条末端亮白色的大尾巴笔直地绷紧，整只狐狸呈现出被酸倒的僵直状态。镜头缓慢推近，聚焦小狐狸生动夸张的酸涩表情。背景中深褐色的山楂树干保持稳定，亮红色的山楂果和树叶在温暖的秋日自然光下轻微自然摆动。整个过程动作连贯，不改变原图构图和角色身份。",
          "negativePrompt": "禁止新增主要角色，禁止改变输入图的原始构图，禁止改变儿童绘本插画风格，禁止写实化或摄影风格，禁止生成文字、水印、字幕或Logo，禁止主体剧烈变形、漂移、闪烁或融化，禁止阴暗恐怖氛围。",
          "promptBlocks": [
            {
              "id": "source_fidelity",
              "label": "来源保真",
              "icon": "image",
              "text": "严格基于输入图像生成，保持原图的近景平视构图和全画幅无边框设计，不重新组合画面。"
            },
            {
              "id": "track_context",
              "label": "轨道上下文",
              "icon": "account_tree",
              "text": "故事视频的第2幕，表现小狐狸首次品尝山楂被极度酸涩的味道刺激到的滑稽反应。"
            },
            {
              "id": "intent",
              "label": "镜头意图",
              "icon": "fact_check",
              "text": "通过角色动作和表情变化，表现山楂的极度酸涩，制造初步的喜剧效果。"
            },
            {
              "id": "scene_type",
              "label": "分镜类型",
              "icon": "view_timeline",
              "text": "情绪转折 (story_emotion)"
            },
            {
              "id": "motion_plan",
              "label": "动作时间线",
              "icon": "auto_awesome_motion",
              "text": "0-2秒：小狐狸爪子在嘴边，表情开始变化；2-5秒：五官紧紧皱起，双眼闭紧，身体微颤，镜头轻推；5-8秒：大尾巴笔直绷紧，身体僵直，背景树叶轻晃。"
            },
            {
              "id": "visual_anchors",
              "label": "视觉锚点",
              "icon": "preview",
              "text": "小狐狸五官皱起、双眼紧闭、大尾巴绷直、爪子在嘴边、深褐色山楂树干、亮红色圆果。"
            },
            {
              "id": "subject_motion",
              "label": "主体运动",
              "icon": "auto_awesome_motion",
              "text": "小狐狸面部五官向中心紧缩皱起，双眼用力闭合，身体产生轻微的应激颤抖，随后大尾巴瞬间绷直并保持僵硬。"
            },
            {
              "id": "camera_motion",
              "label": "镜头运动",
              "icon": "movie_filter",
              "text": "镜头先固定，随后缓慢轻微推近（Zoom In），聚焦小狐狸的面部表情，最后保持稳定。"
            },
            {
              "id": "style_continuity",
              "label": "风格一致",
              "icon": "palette",
              "text": "保持儿童绘本插画风格，保留原图笔触和材质质感，色彩柔和明亮，使用温暖的秋日自然光。"
            },
            {
              "id": "asset_continuity",
              "label": "资产一致",
              "icon": "hub",
              "text": "保持小狐狸（橙红色皮毛、黑色尖耳朵、末端亮白色的大尾巴）的形象特征一致，保持山楂树干和红果的外观一致。"
            },
            {
              "id": "audio_sync",
              "label": "音频节奏",
              "icon": "graphic_eq",
              "text": "动作节奏需配合旁白中‘哎呀呀！好酸！’的惊呼感。"
            },
            {
              "id": "negative_rules",
              "label": "避免事项",
              "icon": "block",
              "text": "禁止新增主要角色，禁止改变构图，禁止改变画风，禁止写实化，禁止文字水印，禁止主体漂移或融化变形。"
            }
          ],
          "validationStatus": "validated",
          "attempts": 1,
          "attemptErrors": []
        },
        {
          "id": "scene_f023636ab476",
          "trackId": "track_6cf21a43dac3",
          "trackType": "story",
          "number": "03",
          "title": "小熊酸得打滚",
          "summary": "小熊吃了一把山楂，酸得在草地上打滚。",
          "sourceTextSummary": "小熊不信邪吃了一把，酸得捂脸在地上打滚。",
          "visualBrief": "小熊四脚朝天在草地打滚，张大嘴歪着舌头，熊掌捂脸，旁边散落红果。",
          "text": "小熊不信邪，抓起一把塞进嘴里。“哇哦哦——”小熊酸得舌头打结，捂着毛茸茸的脸颊在草地上直打滚。",
          "imagePrompt": "小熊，胖乎乎长着厚实棕色皮毛和红色围巾，正躺在绿色的草地上四脚朝天打滚，嘴巴大大张开，舌头夸张地歪向一边，两只厚实的熊掌紧紧捂着毛茸茸的脸颊，表情滑稽好笑。旁边草地上散落着几颗红色的果子，背景是山楂树垂下的细长枝条和一簇簇带有细小斑点的亮红色圆果。中景，俯视角度，秋季温暖明亮的光线。全画幅，无边框，场景延伸到画面所有边缘。",
          "image": "/assets/harness/hawthorn/story/image_3.jpg",
          "imageFile": "image_3.jpg",
          "audioFile": "audio_3.mp3",
          "sceneTypeId": "story_character_action",
          "sceneTypeLabel": "角色行动",
          "knowledgePoint": null,
          "storyBeat": "尝试与挫折：小熊的失败尝试。",
          "shotGoal": "中景俯视，展现小熊滑稽的打滚动作和夸张的表情。",
          "reviewFocus": [
            "小熊打滚的动作是否自然滑稽，捂脸和歪舌头的细节是否到位。"
          ],
          "riskNotes": [
            "小熊四脚朝天打滚的动作幅度较大，可能导致视频模型生成时出现肢体漂移或结构崩坏，需通过medium运动强度控制。",
            "捂脸的熊掌在运动中可能会与脸部毛发融合，需确保材质质感分离清晰。"
          ],
          "validationHints": [
            "检查小熊打滚的动作是否自然连贯，避免四肢发生扭曲或融化。",
            "确认小熊捂脸和歪舌头的核心特征在运动中保持一致。",
            "确保没有新增其他动物角色，背景的山楂树和草地结构未发生改变。"
          ],
          "motionIntent": "character_action",
          "motionPlan": [
            {
              "time": "0-2s",
              "action": "小熊保持四脚朝天、捂脸张嘴的姿势，身体开始在草地上左右轻微晃动，舌头夸张地歪着，表现出极度酸倒牙的初始反应。",
              "camera": "固定俯视中景，保持原图构图。",
              "environment": "秋季温暖明亮的光线洒落，草地上的红色山楂果静止，背景树叶保持安静。"
            },
            {
              "time": "2-5s",
              "action": "小熊酸得受不了，四脚朝天在草地上来回打滚，两只厚实的熊掌始终紧紧捂着毛茸茸的脸颊，表情滑稽好笑。",
              "camera": "镜头轻微跟随小熊的打滚动作平移，保持主体在画面中心。",
              "environment": "随着小熊的打滚，身边的草叶被压弯，背景的山楂树细长枝条和果实随之产生轻微的自然晃动。"
            },
            {
              "time": "5-8s",
              "action": "小熊打滚的幅度逐渐减弱，依然捂着脸，舌头打结，表现出余酸未消、滑稽无奈的模样。",
              "camera": "镜头缓缓推近，聚焦小熊滑稽夸张的面部表情。",
              "environment": "光影随微风在草地上缓缓移动，场景恢复平静。"
            }
          ],
          "durationSeconds": 8,
          "aspectRatio": "9:16",
          "videoParams": {
            "aspectRatio": "9:16",
            "durationSeconds": 8,
            "motionStrength": "medium",
            "cameraMotion": "轻微平移与缓慢推近",
            "preserveComposition": true,
            "audioDriven": false
          },
          "sourceRefs": {
            "imageAssetId": "asset_11f626186732",
            "audioAssetId": "asset_7fa7f8f31d22",
            "trackPromptPlanId": "track_prompt_plan_8e562c9116e0"
          },
          "promptDraftId": "prompt_draft_8f6c98f95223",
          "generatedBy": "gemini",
          "modelUsed": "gemini-3.1-pro-preview",
          "positivePrompt": "【画面主体】胖乎乎长着厚实棕色皮毛和红色围巾的小熊，正躺在绿色的草地上四脚朝天，嘴巴大大张开，舌头夸张地歪向一边，两只厚实的熊掌紧紧捂着毛茸茸的脸颊。旁边草地上散落着几颗红色的果子，背景是山楂树垂下的细长枝条和亮红色圆果。中景，俯视角度。【动作与镜头】0-2s：镜头固定俯视，小熊保持捂脸张嘴的姿势，身体开始在草地上左右晃动；2-5s：镜头轻微跟随小熊平移，小熊酸得四脚朝天在草地上来回打滚，熊掌紧紧捂脸；5-8s：镜头缓缓推近聚焦小熊表情，小熊打滚动作减弱，依然捂着脸表现出余酸未消的模样。【环境与光影】秋季温暖明亮的光线，随着小熊打滚，身边的草叶被压弯，背景的山楂树枝条轻微晃动，光影在草地上缓缓移动。【画风】儿童绘本插画风格，全画幅无边框，保留原图笔触和材质质感，色彩柔和明亮。",
          "negativePrompt": "不要新增主要角色，不要改变小熊的身份和外观，不要改变输入图的原始构图，不要改变儿童绘本画风，不要写实化或摄影风格，不要生成文字、水印、字幕或Logo，不要发生剧烈变形、主体漂移、闪烁或融化，不要出现阴暗恐怖的氛围。",
          "promptBlocks": [
            {
              "id": "source_fidelity",
              "label": "来源保真",
              "icon": "image",
              "text": "胖乎乎长着厚实棕色皮毛和红色围巾的小熊，正躺在绿色的草地上四脚朝天，嘴巴大大张开，舌头夸张地歪向一边，两只厚实的熊掌紧紧捂着毛茸茸的脸颊。旁边草地上散落着几颗红色的果子，背景是山楂树垂下的细长枝条和一簇簇带有细小斑点的亮红色圆果。中景，俯视角度。"
            },
            {
              "id": "track_context",
              "label": "轨道上下文",
              "icon": "account_tree",
              "text": "秋天，小熊和小狐狸发现山楂树结满了果子，但尝过后发现太酸无法食用。本镜头展示小熊不信邪尝试吃山楂后被酸倒的滑稽反应。"
            },
            {
              "id": "intent",
              "label": "镜头意图",
              "icon": "fact_check",
              "text": "进一步强化山楂很酸的事实，将喜剧效果推向高潮。"
            },
            {
              "id": "scene_type",
              "label": "分镜类型",
              "icon": "view_timeline",
              "text": "story_character_action (角色行动)"
            },
            {
              "id": "motion_plan",
              "label": "动作时间线",
              "icon": "auto_awesome_motion",
              "text": "0-2s：镜头固定俯视，小熊保持捂脸张嘴的姿势，身体开始在草地上左右晃动；2-5s：镜头轻微跟随小熊平移，小熊酸得四脚朝天在草地上来回打滚，熊掌紧紧捂脸；5-8s：镜头缓缓推近聚焦小熊表情，小熊打滚动作减弱，依然捂着脸表现出余酸未消的模样。"
            },
            {
              "id": "visual_anchors",
              "label": "视觉锚点",
              "icon": "preview",
              "text": "小熊四脚朝天在草地打滚，张大嘴歪着舌头，熊掌捂脸，旁边散落红果。"
            },
            {
              "id": "subject_motion",
              "label": "主体运动",
              "icon": "auto_awesome_motion",
              "text": "小熊保持捂脸张嘴的姿势，身体开始在草地上左右晃动，接着酸得四脚朝天在草地上来回打滚，最后打滚动作减弱，依然捂着脸表现出余酸未消的模样。"
            },
            {
              "id": "camera_motion",
              "label": "镜头运动",
              "icon": "movie_filter",
              "text": "镜头固定俯视，随后轻微跟随小熊平移，最后缓缓推近聚焦小熊表情。"
            },
            {
              "id": "style_continuity",
              "label": "风格一致",
              "icon": "palette",
              "text": "儿童绘本插画风格，全画幅无边框，保留原图笔触和材质质感。秋季温暖明亮的光线，随着小熊打滚，身边的草叶被压弯，背景的山楂树枝条轻微晃动，光影在草地上缓缓移动。色彩柔和且明亮。"
            },
            {
              "id": "asset_continuity",
              "label": "资产一致",
              "icon": "hub",
              "text": "保持小熊（胖乎乎、棕色皮毛、红色围巾）的形象特征一致。山楂树作为核心场景，其位置和基本形态需保持一致。"
            },
            {
              "id": "audio_sync",
              "label": "音频节奏",
              "icon": "graphic_eq",
              "text": "配合小熊酸得打滚的音效和配音节奏进行动作展示。"
            },
            {
              "id": "negative_rules",
              "label": "避免事项",
              "icon": "block",
              "text": "不要新增主要角色，不要改变小熊的身份和外观，不要改变输入图的原始构图，不要改变儿童绘本画风，不要写实化或摄影风格，不要生成文字、水印、字幕或Logo，不要发生剧烈变形、主体漂移、闪烁或融化，不要出现阴暗恐怖的氛围。"
            }
          ],
          "validationStatus": "validated",
          "attempts": 2,
          "attemptErrors": [
            "missing required promptBlock track_context",
            "missing required promptBlock intent",
            "missing required promptBlock scene_type",
            "missing required promptBlock visual_anchors",
            "missing required promptBlock subject_motion",
            "missing required promptBlock camera_motion",
            "missing required promptBlock asset_continuity",
            "missing required promptBlock audio_sync"
          ]
        },
        {
          "id": "scene_91c1cb7fd162",
          "trackId": "track_6cf21a43dac3",
          "trackType": "story",
          "number": "04",
          "title": "望果兴叹",
          "summary": "小动物们无奈地坐在树下叹气。",
          "sourceTextSummary": "果子太酸，小动物们只能望着满树果实叹气不敢吃。",
          "visualBrief": "小熊和小狐狸并排坐在草地上，托着下巴垂头丧气望向上方，头顶是挂满果子的山楂树。",
          "text": "这红红的果子虽然好看，但实在太酸啦！小动物们只能望着满树的果实叹气，谁也不敢再去偷偷尝一口。",
          "imagePrompt": "小熊，带着红色围巾的胖乎乎棕熊，和小狐狸，有着蓬松大尾巴的橙红色赤狐，并排坐在山坡的草地上，小熊和小狐狸都用前爪托着下巴，垂头丧气，眼神无奈地望着上方。在小熊和小狐狸头顶是一棵高大的山楂树，深褐色的粗糙树干静静伫立，枝条上依然挂满一簇簇带有细小斑点的亮红色圆果。中远景，平视角度，夕阳柔和的暖色调光线。全画幅，无边框，场景延伸到画面所有边缘。",
          "image": "/assets/harness/hawthorn/story/image_4.jpg",
          "imageFile": "image_4.jpg",
          "audioFile": "audio_4.mp3",
          "sceneTypeId": "story_emotion",
          "sceneTypeLabel": "情绪转折",
          "knowledgePoint": null,
          "storyBeat": "陷入困境：面对诱惑却无法享受。",
          "shotGoal": "中远景平视，配合夕阳暖光，烘托无奈但依然温馨的氛围。",
          "reviewFocus": [
            "角色的失落情绪表现是否到位，夕阳柔和光线的氛围感。"
          ],
          "riskNotes": [
            "角色叹气和摇头的动作幅度需控制，避免导致面部特征变形。",
            "镜头上移时需确保背景山楂树的结构连贯，避免树干或树枝发生断裂或融化。"
          ],
          "validationHints": [
            "检查小熊和小狐狸是否保持原图的外观特征且未发生漂移。",
            "检查镜头是否有明显的缓慢上移过程。",
            "检查画风是否保持了原图的儿童绘本插画质感，未出现写实化倾向。"
          ],
          "motionIntent": "character_action",
          "motionPlan": [
            {
              "time": "0-2s",
              "action": "小熊和小狐狸保持原图姿势，前爪托着下巴，眼神无奈地望着上方。",
              "camera": "保持中远景平视，镜头固定。",
              "environment": "夕阳柔和的暖色调光线洒在草地上，微风吹过，草地轻微摇曳。"
            },
            {
              "time": "2-5s",
              "action": "小熊微微摇了摇头并轻轻叹气，小狐狸眨了眨眼睛，耳朵微微耷拉下来。",
              "camera": "镜头缓慢向上方轻推，视线跟随着角色望向头顶的山楂树。",
              "environment": "光影随微风产生轻微的自然变化，烘托无奈但温馨的氛围。"
            },
            {
              "time": "5-8s",
              "action": "角色在画面下方保持静止的无奈姿态，不再有大幅动作。",
              "camera": "镜头焦点逐渐转移并停留在树上挂满的亮红色山楂果上。",
              "environment": "枝条上的红果在微风中轻轻晃动，夕阳光线在果实上产生柔和的反射。"
            }
          ],
          "durationSeconds": 8,
          "aspectRatio": "9:16",
          "videoParams": {
            "aspectRatio": "9:16",
            "durationSeconds": 8,
            "motionStrength": "medium",
            "cameraMotion": "slow_tilt_up",
            "preserveComposition": true,
            "audioDriven": false
          },
          "sourceRefs": {
            "imageAssetId": "asset_bc2a9e4a6a8c",
            "audioAssetId": "asset_0a341472ea48",
            "trackPromptPlanId": "track_prompt_plan_8e562c9116e0"
          },
          "promptDraftId": "prompt_draft_1ddce7d8ce1f",
          "generatedBy": "gemini",
          "modelUsed": "gemini-3.1-pro-preview",
          "positivePrompt": "视频基于输入图像生成。画面中，戴着红色围巾的胖乎乎小熊和有着蓬松大尾巴的橙红色小狐狸并排坐在山坡草地上，用前爪托着下巴。0-2秒，角色保持无奈望向上方的姿态，夕阳柔和的暖光洒下，草地在微风中轻微摇曳。2-5秒，小熊微微摇了摇头并轻轻叹气，小狐狸眨了眨眼睛，耳朵微微耷拉下来，同时镜头缓慢向上方轻推，跟随它们的视线移动。5-8秒，镜头焦点逐渐转移并停留在头顶高大的山楂树上，深褐色树干静静伫立，枝条上挂满的亮红色圆果在微风中轻轻晃动，光影随之柔和变化。整体保持温暖的儿童绘本插画风格，全画幅无边框。",
          "negativePrompt": "禁止新增主要角色，禁止改变小熊和小狐狸的身份与外观，禁止改变原始构图和场景结构，禁止改变儿童绘本插画画风，禁止写实化或摄影风格，禁止生成文字、水印、字幕或Logo，禁止主体发生剧烈变形、漂移、闪烁或融化。",
          "promptBlocks": [
            {
              "id": "source_fidelity",
              "label": "来源保真",
              "icon": "image",
              "text": "严格保持输入图像的原始构图、角色外观（戴红色围巾的胖乎乎棕熊、有着蓬松大尾巴的橙红色赤狐）以及高大山楂树的相对位置。"
            },
            {
              "id": "track_context",
              "label": "轨道上下文",
              "icon": "account_tree",
              "text": "秋天，小熊和小狐狸发现山楂树结满了果子，但尝过后发现太酸无法食用。本镜头表现他们面对极酸果实却无法食用的无奈情绪。"
            },
            {
              "id": "intent",
              "label": "镜头意图",
              "icon": "fact_check",
              "text": "表现角色的无奈情绪，为后续寻找解决办法做情感铺垫。"
            },
            {
              "id": "scene_type",
              "label": "分镜类型",
              "icon": "view_timeline",
              "text": "情绪转折镜头，表现角色面对极酸果实却无法食用的无奈情绪。"
            },
            {
              "id": "motion_plan",
              "label": "动作时间线",
              "icon": "auto_awesome_motion",
              "text": "0-2秒：角色保持托腮姿势，草地微动；2-5秒：小熊微微摇头叹气，小狐狸耳朵耷拉，镜头缓慢上移；5-8秒：镜头聚焦树上红果，果实随风轻晃。"
            },
            {
              "id": "visual_anchors",
              "label": "视觉锚点",
              "icon": "preview",
              "text": "小熊和小狐狸并排坐在草地上，托着下巴垂头丧气望向上方，头顶是挂满果子的山楂树。"
            },
            {
              "id": "subject_motion",
              "label": "主体运动",
              "icon": "auto_awesome_motion",
              "text": "小熊微微摇头叹气，小狐狸眨眼且耳朵耷拉，树上红果随风轻晃。"
            },
            {
              "id": "camera_motion",
              "label": "镜头运动",
              "icon": "movie_filter",
              "text": "镜头缓慢向上方轻推，跟随角色视线移动，焦点逐渐转移并停留在头顶高大的山楂树上。"
            },
            {
              "id": "style_continuity",
              "label": "风格一致",
              "icon": "palette",
              "text": "保持温暖的儿童绘本插画风格，全画幅无边框，保留原图的笔触和材质质感，使用自然柔和的夕阳暖光。"
            },
            {
              "id": "asset_continuity",
              "label": "资产一致",
              "icon": "hub",
              "text": "保持小熊（胖乎乎、棕色皮毛、红色围巾）和小狐狸（橙红色皮毛、蓬松大尾巴）的形象特征，山楂树位置和基本形态一致。"
            },
            {
              "id": "audio_sync",
              "label": "音频节奏",
              "icon": "graphic_eq",
              "text": "动作节奏需配合旁白叹气的情绪，镜头上移与旁白后半段对应。"
            },
            {
              "id": "negative_rules",
              "label": "避免事项",
              "icon": "block",
              "text": "禁止新增角色，禁止改变构图，禁止改变画风，禁止文字水印，禁止主体漂移或融化。"
            }
          ],
          "validationStatus": "validated",
          "attempts": 2,
          "attemptErrors": [
            "missing required promptBlock track_context",
            "missing required promptBlock intent",
            "missing required promptBlock visual_anchors",
            "missing required promptBlock subject_motion",
            "missing required promptBlock camera_motion",
            "missing required promptBlock asset_continuity",
            "missing required promptBlock audio_sync"
          ]
        },
        {
          "id": "scene_0d4985598021",
          "trackId": "track_6cf21a43dac3",
          "trackType": "story",
          "number": "05",
          "title": "冬雪与饥饿",
          "summary": "冬天到了，小熊看着雪中的山楂果肚子咕噜叫。",
          "sourceTextSummary": "冬天大雪覆盖森林，雪中的山楂果很诱人，小熊肚子叫了。",
          "visualBrief": "小熊在雪地里摸着肚子望向上方，山楂树和红果覆盖着厚雪，天空飘雪。",
          "text": "冬天来了，大雪覆盖了森林。红红的山楂果顶着白白的厚雪，看起来诱人极了。小熊的肚子咕噜噜叫了起来。",
          "imagePrompt": "小熊，戴着红色围巾的胖乎乎棕熊，站在厚厚的白雪中，一只手摸着自己圆滚滚的大肚子，微微张开嘴巴，好奇地望着上方。画面主体是一棵高大的山楂树，深褐色的粗糙树干笔直挺立，枝条上挂满了带有细小斑点的亮红色圆果，红彤彤的果实顶部覆盖着厚厚的白雪。周围是冬季被大雪覆盖的白色森林。中远景，略带仰视的角度，冬季清冷的柔和光线，天空飘着雪花。全画幅，无边框，场景延伸到画面所有边缘。",
          "image": "/assets/harness/hawthorn/story/image_5.jpg",
          "imageFile": "image_5.jpg",
          "audioFile": "audio_5.mp3",
          "sceneTypeId": "story_transition",
          "sceneTypeLabel": "过渡镜头",
          "knowledgePoint": null,
          "storyBeat": "转折点：季节变化带来新的契机。",
          "shotGoal": "中远景略仰视，展现冬季雪景和覆盖白雪的山楂树，突出季节的视觉变化。",
          "reviewFocus": [
            "秋季到冬季的场景转换是否自然，雪景和积雪的质感是否真实。"
          ],
          "riskNotes": [
            "镜头上推时可能导致背景森林的透视发生错误变形，需确保背景稳定。",
            "小熊揉肚子的动作幅度不宜过大，以免破坏原图的主体结构。",
            "需确保山楂果上的积雪质感在视频生成中不丢失或融化成水滴。"
          ],
          "validationHints": [
            "检查小熊是否保持在原图位置且没有发生漂移或变形。",
            "检查镜头是否执行了缓慢向上的轻推运动。",
            "检查小熊的手部是否有轻轻揉动肚子的动作。",
            "检查天空中是否有持续的雪花飘落效果。"
          ],
          "motionIntent": "guided_motion",
          "motionPlan": [
            {
              "time": "0s-2s",
              "action": "戴着红色围巾的胖乎乎棕熊站在厚厚的白雪中，一只手摸着自己圆滚滚的大肚子，微微张开嘴巴，抬头望向高大的山楂树。",
              "camera": "中远景略带仰视，镜头固定。",
              "environment": "冬季清冷的柔和光线，天空持续飘落着雪花。"
            },
            {
              "time": "2s-5s",
              "action": "小熊保持抬头仰望的姿势，眼神充满好奇与渴望。",
              "camera": "镜头缓慢向上轻推，跟随小熊的视线，将视觉焦点从熊转移到树枝上覆盖着厚雪的亮红色山楂果。",
              "environment": "雪花飘落，背景的白色森林保持静谧。"
            },
            {
              "time": "5s-8s",
              "action": "小熊摸着肚子的手轻轻揉动了一下，表现出肚子咕噜噜叫的饥饿感。",
              "camera": "镜头保持微推后的位置，稳定观察。",
              "environment": "微风吹过，树枝上的积雪轻轻掉落少许，雪花继续飘落。"
            }
          ],
          "durationSeconds": 8,
          "aspectRatio": "9:16",
          "videoParams": {
            "aspectRatio": "9:16",
            "durationSeconds": 8,
            "motionStrength": "medium",
            "cameraMotion": "slow_push_up",
            "preserveComposition": true,
            "audioDriven": false
          },
          "sourceRefs": {
            "imageAssetId": "asset_b84251198f55",
            "audioAssetId": "asset_45bdccafe8d8",
            "trackPromptPlanId": "track_prompt_plan_8e562c9116e0"
          },
          "promptDraftId": "prompt_draft_fb48fb7c84dd",
          "generatedBy": "gemini",
          "modelUsed": "gemini-3.1-pro-preview",
          "positivePrompt": "画面保持儿童绘本插画风格，全画幅无边框，冬季清冷的柔和光线。视频开始，天空飘着雪花，戴着红色围巾的胖乎乎棕熊站在厚厚的白雪中，一只手摸着自己圆滚滚的大肚子，微微张开嘴巴，抬头望向高大的山楂树。接着，镜头缓慢向上轻推，跟随小熊的视线，展现深褐色粗糙树干上挂满的带有细小斑点的亮红色圆果，果实顶部覆盖着厚厚的白雪。最后，小熊摸着肚子的手轻轻揉动，表现出饥饿和渴望，树枝上的积雪随微风轻轻掉落少许，雪花持续飘落，背景是冬季被大雪覆盖的静谧白色森林。",
          "negativePrompt": "禁止新增主要角色，禁止改变输入图的原始构图，禁止改变儿童绘本画风，禁止写实化或摄影风格，禁止生成文字、水印、字幕或Logo，禁止主体剧烈变形、漂移、闪烁或融化，禁止阴暗恐怖氛围。",
          "promptBlocks": [
            {
              "id": "source_fidelity",
              "label": "来源保真",
              "icon": "image",
              "text": "严格保持输入图像的原始构图、主体相对位置和儿童绘本插画风格，全画幅无边框。"
            },
            {
              "id": "track_context",
              "label": "轨道上下文",
              "icon": "account_tree",
              "text": "故事进入冬季，小熊在雪地里看着诱人的山楂果感到饥饿，为后续想出做蜂蜜红果串的主意做铺垫。"
            },
            {
              "id": "intent",
              "label": "镜头意图",
              "icon": "fact_check",
              "text": "展现季节更替到冬季的视觉变化，通过镜头引导观众视线从饥饿的小熊转移到诱人的山楂果上。"
            },
            {
              "id": "scene_type",
              "label": "分镜类型",
              "icon": "view_timeline",
              "text": "story_transition"
            },
            {
              "id": "motion_plan",
              "label": "动作时间线",
              "icon": "auto_awesome_motion",
              "text": "0-2秒：小熊摸着肚子抬头仰望，天空飘雪；2-5秒：镜头缓慢上推，跟随视线聚焦雪中的红果；5-8秒：小熊轻轻揉动肚子，树枝积雪微落。"
            },
            {
              "id": "visual_anchors",
              "label": "视觉锚点",
              "icon": "preview",
              "text": "戴红围巾的胖棕熊、深褐色粗糙树干、挂满亮红色圆果且顶部覆雪的枝条、冬季白色森林背景。"
            },
            {
              "id": "subject_motion",
              "label": "主体运动",
              "icon": "auto_awesome_motion",
              "text": "小熊抬头仰望，手部轻轻揉动圆滚滚的肚子。"
            },
            {
              "id": "camera_motion",
              "label": "镜头运动",
              "icon": "movie_filter",
              "text": "镜头缓慢向上轻推，跟随角色视线移动。"
            },
            {
              "id": "style_continuity",
              "label": "风格一致",
              "icon": "palette",
              "text": "保持柔和但清晰的色彩，保留原图笔触和材质质感，使用自然光线，避免阴暗恐怖化。"
            },
            {
              "id": "asset_continuity",
              "label": "资产一致",
              "icon": "hub",
              "text": "保持小熊（胖乎乎、棕色皮毛、红色围巾）的形象特征一致，保持山楂树的基本形态一致。"
            },
            {
              "id": "audio_sync",
              "label": "音频节奏",
              "icon": "graphic_eq",
              "text": "动作节奏需配合旁白中‘肚子咕噜噜叫了起来’的节点。"
            },
            {
              "id": "negative_rules",
              "label": "避免事项",
              "icon": "block",
              "text": "禁止新增主要角色，禁止改变输入图构图，禁止改变绘本画风，禁止生成文字、水印、字幕或Logo，禁止剧烈变形、漂移、闪烁或融化。"
            }
          ],
          "validationStatus": "validated",
          "attempts": 1,
          "attemptErrors": []
        },
        {
          "id": "scene_910b4f64388e",
          "trackId": "track_6cf21a43dac3",
          "trackType": "story",
          "number": "06",
          "title": "小熊的妙计",
          "summary": "小熊抱来蜂蜜罐，兴奋地招呼小狐狸。",
          "sourceTextSummary": "小熊灵机一动抱来蜂蜜，兴奋地告诉小狐狸有好主意。",
          "visualBrief": "小熊抱着溢出蜂蜜的黄褐色罐子在雪地跑，满脸兴奋，小狐狸转身期待地看着他。",
          "text": "小熊灵机一动，跑回家抱来了一大罐金黄色的蜂蜜！他兴奋地招呼小狐狸：“我有一个绝妙的好主意！”",
          "imagePrompt": "小熊，戴着红色围巾的厚实棕熊，双臂紧紧抱着一个矮胖的蜂蜜罐，脸上洋溢着极其兴奋的笑容，正迈着大步在雪地里跑动。蜂蜜罐表面粗糙呈黄褐色，罐口边缘溢出了几滴金黄色的半透明粘稠液体。前方是小狐狸，体态轻盈有着橙红色皮毛和黑色尖耳朵，正转过身子，蓬松的大尾巴在身后扬起，满眼期待地看着小熊。背景是白雪覆盖的冬季森林。中景，平视角度，冬季明亮的雪地反光。全画幅，无边框，场景延伸到画面所有边缘。",
          "image": "/assets/harness/hawthorn/story/image_6.jpg",
          "imageFile": "image_6.jpg",
          "audioFile": "audio_6.mp3",
          "sceneTypeId": "story_reveal",
          "sceneTypeLabel": "发现时刻",
          "knowledgePoint": null,
          "storyBeat": "寻找方案：提出解决酸味的方法。",
          "shotGoal": "中景平视，捕捉小熊兴奋跑动的动态和小狐狸期待的神情。",
          "reviewFocus": [
            "蜂蜜罐的质感和小熊极其兴奋的表情是否到位。"
          ],
          "riskNotes": [
            "蜂蜜的质感需表现出半透明和粘稠感，避免画成固体或完全的水状",
            "小熊跑动幅度不宜过大导致画面出画或与背景产生撕裂漂移",
            "避免镜头推进过快破坏原始绘本的构图比例"
          ],
          "validationHints": [
            "检查小熊跑动动作是否流畅且未发生形变漂移",
            "检查小狐狸转身和尾巴摇动动作是否自然",
            "检查蜂蜜的半透明粘稠质感及晃动滴落效果是否符合物理规律",
            "确认未新增角色且画风严格保持绘本感"
          ],
          "motionIntent": "character_action",
          "motionPlan": [
            {
              "time": "0-2s",
              "action": "小熊双臂紧紧抱着蜂蜜罐，在雪地里迈着大步跑动，脸上保持极其兴奋的笑容；蜂蜜罐边缘的粘稠蜂蜜随着跑动轻微晃动。",
              "camera": "镜头保持中景平视，轻微跟随小熊的跑动轨迹。",
              "environment": "冬季森林背景保持稳定，明亮的雪地反光自然闪烁。"
            },
            {
              "time": "2-5s",
              "action": "小熊继续向前跑动并微微张嘴，似乎在兴奋地呼喊；前方的小狐狸轻盈地转过身子，蓬松的大尾巴在身后扬起，眼神充满期待地注视着小熊。",
              "camera": "镜头缓慢向前推进，将视觉焦点集中在小熊和小狐狸的互动上。",
              "environment": "背景树枝上的积雪偶尔有极少量的细碎雪花轻轻飘落。"
            },
            {
              "time": "5-8s",
              "action": "小熊跑到小狐狸近前，蜂蜜罐边缘的金黄色半透明蜂蜜缓缓滴落；小狐狸开心地微微摇动尾巴，期待感达到顶点。",
              "camera": "镜头稳定在中景，平稳记录两者的互动画面。",
              "environment": "柔和的自然光线照耀在雪地和角色身上，氛围温暖明亮。"
            }
          ],
          "durationSeconds": 8,
          "aspectRatio": "9:16",
          "videoParams": {
            "aspectRatio": "9:16",
            "durationSeconds": 8,
            "motionStrength": "medium",
            "cameraMotion": "slow_push_and_follow",
            "preserveComposition": true,
            "audioDriven": false
          },
          "sourceRefs": {
            "imageAssetId": "asset_32d38f68cd12",
            "audioAssetId": "asset_024ef885241f",
            "trackPromptPlanId": "track_prompt_plan_8e562c9116e0"
          },
          "promptDraftId": "prompt_draft_6c2e0558db0f",
          "generatedBy": "gemini",
          "modelUsed": "gemini-3.1-pro-preview",
          "positivePrompt": "图生视频。严格保持原始儿童绘本插画风格和全画幅无边框构图。画面中，戴着红色围巾的厚实棕熊正双臂紧紧抱着一个黄褐色的矮胖蜂蜜罐，在雪地里迈着大步跑动，脸上洋溢着极其兴奋的笑容。随着小熊的跑动，蜂蜜罐边缘溢出的金黄色半透明粘稠蜂蜜微微晃动并有缓缓滴落的趋势。前方，有着橙红色皮毛和黑色尖耳朵的小狐狸轻盈地转过身子，蓬松的大尾巴在身后扬起，满眼期待地注视着小熊，尾巴微微摇动。镜头保持中景平视，缓慢向前推进并轻微跟随小熊的动作。背景是白雪覆盖的冬季森林，明亮的雪地反光和柔和的自然光线保持稳定，偶尔有细小的雪花从树枝上轻轻飘落。整个过程动作流畅，充满童趣和期待感。",
          "negativePrompt": "禁止新增主要角色或改变角色身份，禁止改变原始绘本画风，禁止写实化或摄影风格，禁止改变输入图的原始构图和主体相对位置，禁止画面剧烈变形、主体漂移、闪烁或融化，禁止生成任何文字、水印、字幕或Logo，禁止阴暗或恐怖的氛围，禁止快速变焦或镜头剧烈晃动。",
          "promptBlocks": [
            {
              "id": "source_fidelity",
              "label": "来源保真",
              "icon": "image",
              "text": "严格保持输入图的儿童绘本插画风格、全画幅无边框构图。保持小熊（戴红色围巾的厚实棕熊）、小狐狸（橙红色皮毛、黑色尖耳朵）和蜂蜜罐（黄褐色矮胖）的外观特征及相对位置不变。"
            },
            {
              "id": "track_context",
              "label": "轨道上下文",
              "icon": "account_tree",
              "text": "冬天，小熊想出妙计，用蜂蜜包裹极酸的山楂，他跑回家抱来蜂蜜，准备和小狐狸分享这个好主意。"
            },
            {
              "id": "intent",
              "label": "镜头意图",
              "icon": "fact_check",
              "text": "引出解决问题的方法（蜂蜜），展示角色的互动和关键道具的登场，推动剧情向高潮发展。"
            },
            {
              "id": "scene_type",
              "label": "分镜类型",
              "icon": "view_timeline",
              "text": "story_reveal（发现时刻），以角色动作、视线、表情、互动和情绪推进为主。"
            },
            {
              "id": "motion_plan",
              "label": "动作时间线",
              "icon": "auto_awesome_motion",
              "text": "0-2秒：小熊抱着蜂蜜罐在雪地跑动，蜂蜜轻微晃动，镜头轻微跟随；2-5秒：小熊张嘴呼喊，小狐狸转身扬起尾巴期待注视，镜头缓慢推进；5-8秒：小熊靠近，蜂蜜缓缓滴落，小狐狸摇动尾巴，镜头稳定聚焦互动。"
            },
            {
              "id": "visual_anchors",
              "label": "视觉锚点",
              "icon": "preview",
              "text": "小熊抱着溢出蜂蜜的黄褐色罐子在雪地跑，满脸兴奋；小狐狸转身期待地看着他。"
            },
            {
              "id": "subject_motion",
              "label": "主体运动",
              "icon": "auto_awesome_motion",
              "text": "小熊迈步跑动并保持兴奋笑容，小狐狸转身并摇动蓬松大尾巴，蜂蜜罐边缘的金黄色半透明粘稠液体有晃动和缓缓滴落的动态。"
            },
            {
              "id": "camera_motion",
              "label": "镜头运动",
              "icon": "movie_filter",
              "text": "镜头保持中景平视，缓慢向前推进并轻微跟随小熊的跑动轨迹，无剧烈晃动、旋转或快速变焦。"
            },
            {
              "id": "style_continuity",
              "label": "风格一致",
              "icon": "palette",
              "text": "儿童绘本插画风格，全画幅无边框。色彩需柔和且明亮，适合儿童观看。保留原图的笔触和材质质感，使用自然光线，坚决避免阴暗或恐怖的氛围，不要写实化或摄影风格。"
            },
            {
              "id": "asset_continuity",
              "label": "资产一致",
              "icon": "hub",
              "text": "保持小熊（胖乎乎、棕色皮毛、红色围巾）和小狐狸（橙红色皮毛、蓬松大尾巴）的形象特征高度一致。蜂蜜罐（黄褐色、矮胖）需保持一致。"
            },
            {
              "id": "audio_sync",
              "label": "音频节奏",
              "icon": "graphic_eq",
              "text": "小熊跑动和张嘴呼喊的动作需与旁白“小熊灵机一动，跑回家抱来了一大罐金黄色的蜂蜜！他兴奋地招呼小狐狸”的节奏相匹配。"
            },
            {
              "id": "negative_rules",
              "label": "避免事项",
              "icon": "block",
              "text": "禁止新增主要角色，禁止改变构图和画风，禁止生成文字或水印，禁止主体漂移、变形或闪烁，禁止写实化。"
            }
          ],
          "validationStatus": "validated",
          "attempts": 2,
          "attemptErrors": [
            "missing required promptBlock track_context",
            "missing required promptBlock intent",
            "missing required promptBlock scene_type",
            "missing required promptBlock visual_anchors",
            "missing required promptBlock style_continuity",
            "missing required promptBlock asset_continuity",
            "missing required promptBlock audio_sync"
          ]
        },
        {
          "id": "scene_a910ff7462d1",
          "trackId": "track_6cf21a43dac3",
          "trackType": "story",
          "number": "07",
          "title": "制作蜂蜜红果",
          "summary": "小熊和小狐狸一起用树枝串山楂并裹上蜂蜜。",
          "sourceTextSummary": "他们用树枝串山楂，裹上蜂蜜插在雪地里让风吹。",
          "visualBrief": "小熊低头串果子，小狐狸拿果串蘸蜂蜜，雪地里插着做好的果串，背景是山楂树干。",
          "text": "他们找来细树枝，把山楂串起来，厚厚地裹上一层甜甜的蜂蜜，然后整整齐齐地插在雪地里，让寒风吹拂。",
          "imagePrompt": "小熊，脖子上围着红色围巾的胖乎乎棕熊，正低着头专注地用一根细树枝将红色的果实串起来。旁边的小狐狸，有着黑色鼻头和橙红色皮毛，正小心翼翼地拿着一串果子伸进矮胖黄褐色的蜂蜜罐里，蜂蜜罐表面是粗糙的黄褐色，罐口有金黄色粘稠液体溢出。雪地里已经整整齐齐地插着几串裹着金黄色蜂蜜的红色果子串。背景是一棵粗壮的山楂树，露出深褐色的带有粗糙裂纹的树干。近景，略带俯视的角度，展现制作过程的专注细节。全画幅，无边框，场景延伸到画面所有边缘。",
          "image": "/assets/harness/hawthorn/story/image_7.jpg",
          "imageFile": "image_7.jpg",
          "audioFile": "audio_7.mp3",
          "sceneTypeId": "story_character_action",
          "sceneTypeLabel": "角色行动",
          "knowledgePoint": null,
          "storyBeat": "付诸行动：合作制作美食。",
          "shotGoal": "近景略俯视，聚焦角色手部动作和蜂蜜包裹果实的细节。",
          "reviewFocus": [
            "动作细节是否准确，蜂蜜包裹果实的状态是否诱人。"
          ],
          "riskNotes": [
            "蜂蜜拉丝的物理效果可能难以完美生成，需确保不出现融化或崩坏的画面。",
            "两个角色的协同动作可能导致画面焦点分散，镜头运动需引导视线。"
          ],
          "validationHints": [
            "检查小熊和小狐狸的动作是否连贯且符合逻辑。",
            "检查蜂蜜包裹果实和拉丝的细节是否自然诱人。",
            "检查镜头推进和上移是否平滑，没有剧烈晃动。",
            "检查是否没有新增角色，画风是否保持绘本风格。"
          ],
          "motionIntent": "character_action",
          "motionPlan": [
            {
              "time": "0-2s",
              "action": "小熊低头专注地将一颗红果子推入细树枝；小狐狸小心翼翼地将一串果子移向蜂蜜罐。",
              "camera": "镜头轻微缓慢推进，聚焦角色手部动作和蜂蜜罐。",
              "environment": "雪地上的果串静止，背景山楂树干保持稳定。"
            },
            {
              "time": "2-5s",
              "action": "小狐狸将果串浸入蜂蜜罐中，金黄色的蜂蜜粘稠地包裹住果实；小熊继续串下一颗果子。",
              "camera": "镜头保持稳定，特写蜂蜜包裹果实的细节。",
              "environment": "蜂蜜罐口的粘稠液体有轻微流动感。"
            },
            {
              "time": "5-8s",
              "action": "小狐狸将裹满蜂蜜的果串从罐中提起，蜂蜜拉丝滴落；小熊抬头看向小狐狸，两人表现出合作的喜悦。",
              "camera": "镜头轻微上移，展现两人互动的神态。",
              "environment": "寒风吹过，背景山楂树干上的雪花轻微飘落。"
            }
          ],
          "durationSeconds": 8,
          "aspectRatio": "9:16",
          "videoParams": {
            "aspectRatio": "9:16",
            "durationSeconds": 8,
            "motionStrength": "medium",
            "cameraMotion": "slow_zoom_in_and_pan_up",
            "preserveComposition": true,
            "audioDriven": false
          },
          "sourceRefs": {
            "imageAssetId": "asset_4fd4504bf7e2",
            "audioAssetId": "asset_d58a22d69d4b",
            "trackPromptPlanId": "track_prompt_plan_8e562c9116e0"
          },
          "promptDraftId": "prompt_draft_36ce0964ea38",
          "generatedBy": "gemini",
          "modelUsed": "gemini-3.1-pro-preview",
          "positivePrompt": "儿童绘本插画风格，全画幅无边框，温暖自然光。近景略俯视。画面左侧，胖乎乎的棕色小熊戴着红色围巾，正低头专注地用细树枝串红色的山楂果，手部动作连贯。画面右侧，橙红色皮毛的小狐狸小心翼翼地将一串果子浸入矮胖黄褐色的蜂蜜罐中，金黄色的蜂蜜粘稠地包裹住果实，随后小狐狸提起果串，蜂蜜拉丝滴落。小熊抬头看向小狐狸，两人神态愉悦。雪地里整齐地插着几串裹着蜂蜜的红色果子串。背景粗壮的山楂树干保持稳定，寒风吹过，树干上的雪花轻微飘落。镜头先轻微缓慢推进聚焦手部动作，随后轻微上移展现角色互动。",
          "negativePrompt": "不要新增主要角色，不要改变角色身份，禁止角色漂移或剧烈变形。不要改变输入图构图，不要改变绘本画风，不要写实化或摄影风格。不要生成文字、水印、字幕或 Logo。不要阴暗恐怖的氛围。画面不要闪烁或融化。",
          "promptBlocks": [
            {
              "id": "source_fidelity",
              "label": "来源保真",
              "icon": "image",
              "text": "严格保持输入图像的儿童绘本插画风格、全画幅无边框构图和温暖自然光。保持小熊（胖乎乎、棕色皮毛、红色围巾）和小狐狸（橙红色皮毛、黑色鼻头）的形象特征，保持蜂蜜罐和山楂树干的相对位置不变。"
            },
            {
              "id": "track_context",
              "label": "轨道上下文",
              "icon": "account_tree",
              "text": "秋天发现极酸的山楂，冬天小熊想出用蜂蜜包裹的主意，现在两人正在雪地里合作制作蜂蜜红果串。"
            },
            {
              "id": "intent",
              "label": "镜头意图",
              "icon": "fact_check",
              "text": "展示制作过程，体现两个好朋友合作的乐趣，聚焦角色手部动作和蜂蜜包裹果实的细节。"
            },
            {
              "id": "scene_type",
              "label": "分镜类型",
              "icon": "view_timeline",
              "text": "story_character_action (角色行动)"
            },
            {
              "id": "motion_plan",
              "label": "动作时间线",
              "icon": "auto_awesome_motion",
              "text": "视频开始时，镜头轻微推进，小熊低头将红果子推入树枝，小狐狸将果串移向蜂蜜罐。接着，小狐狸将果串浸入蜂蜜罐，蜂蜜粘稠地包裹果实。最后，小狐狸提起果串，蜂蜜拉丝，小熊抬头，两人互动，背景雪花轻微飘落。"
            },
            {
              "id": "visual_anchors",
              "label": "视觉锚点",
              "icon": "preview",
              "text": "小熊低头串果子，小狐狸拿果串蘸蜂蜜，雪地里插着做好的果串，背景是山楂树干。"
            },
            {
              "id": "subject_motion",
              "label": "主体运动",
              "icon": "auto_awesome_motion",
              "text": "小熊低头专注地将红果子推入细树枝；小狐狸将果串浸入蜂蜜罐中，然后提起，蜂蜜拉丝滴落；最后小熊抬头看向小狐狸。"
            },
            {
              "id": "camera_motion",
              "label": "镜头运动",
              "icon": "movie_filter",
              "text": "镜头轻微缓慢推进，聚焦角色手部动作和蜂蜜罐，随后轻微上移展现两人互动的神态。"
            },
            {
              "id": "style_continuity",
              "label": "风格一致",
              "icon": "palette",
              "text": "保持儿童绘本插画风格，全画幅无边框，色彩柔和明亮，保留原图笔触和材质质感，使用自然光线。"
            },
            {
              "id": "asset_continuity",
              "label": "资产一致",
              "icon": "hub",
              "text": "保持小熊（胖乎乎、棕色皮毛、红色围巾）和小狐狸（橙红色皮毛、蓬松大尾巴）的形象特征一致，保持山楂树和蜂蜜罐一致。"
            },
            {
              "id": "audio_sync",
              "label": "音频节奏",
              "icon": "graphic_eq",
              "text": "动作节奏与旁白描述的'串起来'、'裹上一层甜甜的蜂蜜'相匹配。"
            },
            {
              "id": "negative_rules",
              "label": "避免事项",
              "icon": "block",
              "text": "不要新增主要角色，不要改变角色身份，禁止角色漂移或剧烈变形。不要改变输入图构图，不要改变绘本画风，不要写实化或摄影风格。不要生成文字、水印、字幕或 Logo。不要阴暗恐怖的氛围。画面不要闪烁或融化。"
            }
          ],
          "validationStatus": "validated",
          "attempts": 2,
          "attemptErrors": [
            "missing required promptBlock track_context",
            "missing required promptBlock intent",
            "missing required promptBlock scene_type",
            "missing required promptBlock subject_motion",
            "missing required promptBlock camera_motion",
            "missing required promptBlock style_continuity",
            "missing required promptBlock asset_continuity",
            "missing required promptBlock audio_sync",
            "missing required promptBlock negative_rules"
          ]
        },
        {
          "id": "scene_5edf47404267",
          "trackId": "track_6cf21a43dac3",
          "trackType": "story",
          "number": "08",
          "title": "美味的糖壳",
          "summary": "小狐狸品尝冻硬的蜂蜜红果，觉得非常美味。",
          "sourceTextSummary": "蜂蜜冻成糖壳，小狐狸咬了一口觉得脆甜酸软，味道极佳。",
          "visualBrief": "小狐狸闭眼开心吃糖葫芦（咬了一口），小熊在旁边举着糖葫芦笑，糖壳晶莹剔透。",
          "text": "等蜂蜜冻成了脆硬的糖壳，小狐狸咬了一口。“咔嚓！”脆甜的糖衣配上酸软的果肉，味道简直太棒啦！",
          "imagePrompt": "小狐狸，有着极其蓬松带有亮白色尖端的大尾巴和橙红色皮毛，正开心地闭着眼睛，两只前爪捧着一串裹着透明冰硬蜂蜜糖壳的红果子，嘴巴刚刚咬下一口。旁边的小熊，戴着红色围巾的胖乎乎棕熊，站在一旁咧开嘴开心地笑，手里也举着一串蜂蜜红果。背景是山楂树深褐色的粗糙树干和挂着积雪的带有细小斑点的亮红色圆果。特写，平视角度，晶莹剔透的糖壳在冬季阳光下闪烁着蜂蜜金色的微光。全画幅，无边框，场景延伸到画面所有边缘。",
          "image": "/assets/harness/hawthorn/story/image_8.jpg",
          "imageFile": "image_8.jpg",
          "audioFile": "audio_8.mp3",
          "sceneTypeId": "story_reveal",
          "sceneTypeLabel": "发现时刻",
          "knowledgePoint": null,
          "storyBeat": "高潮与回报：享受成功的果实。",
          "shotGoal": "特写平视，突出晶莹剔透的糖壳和角色极度满足的表情。",
          "reviewFocus": [
            "糖壳的冰硬透明质感和被咬开的细节表现。"
          ],
          "riskNotes": [
            "糖壳的透明冰硬质感在视频生成中可能会丢失或变形，需要确保光影闪烁效果来辅助表现。",
            "小狐狸咬糖葫芦的动作幅度需控制，避免嘴部或糖葫芦发生融化或穿模现象。"
          ],
          "validationHints": [
            "检查小狐狸和小熊的形象是否与原图一致，没有发生变形或漂移。",
            "检查小狐狸咀嚼和准备咬第二口的动作是否自然连贯。",
            "检查糖壳的晶莹剔透质感是否在阳光下得到良好展现。",
            "检查镜头微推是否平滑，没有破坏原始构图。"
          ],
          "motionIntent": "character_action",
          "motionPlan": [
            {
              "time": "0-2s",
              "action": "小狐狸闭着眼睛，嘴巴微微咀嚼刚刚咬下的那口糖葫芦，脸上露出极其满足的表情；旁边的小熊开心地笑着，手里的糖葫芦微微晃动。",
              "camera": "镜头保持平视特写，稳定观察。",
              "environment": "冬季阳光在晶莹剔透的糖壳上闪烁着蜂蜜金色的微光。"
            },
            {
              "time": "2-5s",
              "action": "小狐狸睁开眼睛，眼神明亮，再次张开嘴巴，凑近手中的糖葫芦，准备咬第二口；小熊看着小狐狸，笑容加深。",
              "camera": "镜头缓慢微推，进一步聚焦在小狐狸和糖葫芦上。",
              "environment": "光影随着角色的微动在皮毛和糖壳上自然流转。"
            },
            {
              "time": "5-8s",
              "action": "小狐狸轻轻咬住糖葫芦的边缘，展现出糖壳坚硬的质感；小熊开心地举高了一点手中的糖葫芦。",
              "camera": "镜头保持稳定，定格在这温馨美味的瞬间。",
              "environment": "背景的山楂树和积雪保持静谧，阳光柔和。"
            }
          ],
          "durationSeconds": 8,
          "aspectRatio": "9:16",
          "videoParams": {
            "aspectRatio": "9:16",
            "durationSeconds": 8,
            "motionStrength": "medium",
            "cameraMotion": "slow_zoom_in",
            "preserveComposition": true,
            "audioDriven": false
          },
          "sourceRefs": {
            "imageAssetId": "asset_72d6a2afaab6",
            "audioAssetId": "asset_3e04ae2a7493",
            "trackPromptPlanId": "track_prompt_plan_8e562c9116e0"
          },
          "promptDraftId": "prompt_draft_5d4c1d2729c9",
          "generatedBy": "gemini",
          "modelUsed": "gemini-3.1-pro-preview",
          "positivePrompt": "保持输入图片的原始构图、主体外观和绘本画风。画面主体为小狐狸和小熊。小狐狸有着极其蓬松带有亮白色尖端的大尾巴和橙红色皮毛，两只前爪捧着一串裹着透明冰硬蜂蜜糖壳的红果子。旁边戴着红色围巾的胖乎乎棕熊手里也举着一串蜂蜜红果。背景是山楂树深褐色的粗糙树干和挂着积雪的亮红色圆果。特写，平视角度。动作编排：0-2秒，小狐狸闭着眼睛，嘴巴微微咀嚼，脸上露出极其满足的表情；旁边的小熊开心地笑着，手里的糖葫芦微微晃动。镜头保持平视特写。2-5秒，小狐狸睁开眼睛，再次张开嘴巴，凑近手中的糖葫芦准备咬第二口；小熊看着小狐狸，笑容加深。镜头缓慢微推。5-8秒，小狐狸轻轻咬住糖葫芦的边缘；小熊开心地举高了一点手中的糖葫芦。镜头保持稳定。儿童绘本插画风格，全画幅无边框。色彩柔和明亮，保留原图的笔触和材质质感。冬季阳光在晶莹剔透的糖壳上闪烁着蜂蜜金色的微光，光影随动作自然流转。",
          "negativePrompt": "禁止新增角色，禁止改变角色身份，禁止改变输入图构图，禁止改变绘本画风，禁止生成文字、水印、字幕或 Logo，禁止剧烈变形、主体漂移、闪烁或融化，禁止写实化或摄影风格，禁止阴暗恐怖氛围。",
          "promptBlocks": [
            {
              "id": "source_fidelity",
              "label": "来源保真",
              "icon": "image",
              "text": "保持输入图片的原始构图、主体外观和绘本画风。画面主体为小狐狸和小熊。小狐狸有着极其蓬松带有亮白色尖端的大尾巴和橙红色皮毛，两只前爪捧着一串裹着透明冰硬蜂蜜糖壳的红果子。旁边戴着红色围巾的胖乎乎棕熊手里也举着一串蜂蜜红果。背景是山楂树深褐色的粗糙树干和挂着积雪的亮红色圆果。特写，平视角度。"
            },
            {
              "id": "track_context",
              "label": "轨道上下文",
              "icon": "account_tree",
              "text": "秋天小熊和小狐狸发现山楂太酸，冬天小熊想出用蜂蜜包裹冻成糖壳的主意，现在他们正在品尝美味的蜂蜜红果串，享受成功的果实。"
            },
            {
              "id": "intent",
              "label": "镜头意图",
              "icon": "fact_check",
              "text": "展示最终成果的美味，释放之前的渴望，达到故事高潮。"
            },
            {
              "id": "scene_type",
              "label": "分镜类型",
              "icon": "view_timeline",
              "text": "story_reveal (发现时刻)"
            },
            {
              "id": "motion_plan",
              "label": "动作时间线",
              "icon": "auto_awesome_motion",
              "text": "0-2秒：小狐狸闭着眼睛，嘴巴微微咀嚼，脸上露出极其满足的表情；旁边的小熊开心地笑着，手里的糖葫芦微微晃动。镜头保持平视特写。2-5秒：小狐狸睁开眼睛，再次张开嘴巴，凑近手中的糖葫芦准备咬第二口；小熊看着小狐狸，笑容加深。镜头缓慢微推。5-8秒：小狐狸轻轻咬住糖葫芦的边缘；小熊开心地举高了一点手中的糖葫芦。镜头保持稳定。"
            },
            {
              "id": "visual_anchors",
              "label": "视觉锚点",
              "icon": "preview",
              "text": "小狐狸闭眼开心吃糖葫芦（咬了一口），小熊在旁边举着糖葫芦笑，糖壳晶莹剔透。"
            },
            {
              "id": "subject_motion",
              "label": "主体运动",
              "icon": "auto_awesome_motion",
              "text": "小狐狸咀嚼、睁眼、准备咬第二口；小熊保持笑容，手举糖葫芦微动。"
            },
            {
              "id": "camera_motion",
              "label": "镜头运动",
              "icon": "movie_filter",
              "text": "镜头保持平视特写，缓慢微推。"
            },
            {
              "id": "style_continuity",
              "label": "风格一致",
              "icon": "palette",
              "text": "儿童绘本插画风格，全画幅无边框。色彩柔和明亮，保留原图的笔触和材质质感。冬季阳光在晶莹剔透的糖壳上闪烁着蜂蜜金色的微光，光影随动作自然流转。"
            },
            {
              "id": "asset_continuity",
              "label": "资产一致",
              "icon": "hub",
              "text": "保持小熊（胖乎乎、棕色皮毛、红色围巾）和小狐狸（橙红色皮毛、蓬松大尾巴）的形象特征一致，山楂树背景一致。"
            },
            {
              "id": "audio_sync",
              "label": "音频节奏",
              "icon": "graphic_eq",
              "text": "配合“咔嚓！”的咬碎糖壳声和开心的情绪。"
            },
            {
              "id": "negative_rules",
              "label": "避免事项",
              "icon": "block",
              "text": "禁止新增角色，禁止改变角色身份，禁止改变输入图构图，禁止改变绘本画风，禁止生成文字、水印、字幕或 Logo，禁止剧烈变形、主体漂移、闪烁或融化，禁止写实化或摄影风格，禁止阴暗恐怖氛围。"
            }
          ],
          "validationStatus": "validated",
          "attempts": 2,
          "attemptErrors": [
            "missing required promptBlock track_context",
            "missing required promptBlock intent",
            "missing required promptBlock scene_type",
            "missing required promptBlock visual_anchors",
            "missing required promptBlock subject_motion",
            "missing required promptBlock camera_motion",
            "missing required promptBlock asset_continuity",
            "missing required promptBlock audio_sync",
            "missing required promptBlock negative_rules"
          ]
        },
        {
          "id": "scene_553cc044b031",
          "trackId": "track_6cf21a43dac3",
          "trackType": "story",
          "number": "09",
          "title": "冬日新传统",
          "summary": "大家在冬天的山楂树下分享蜂蜜红果串。",
          "sourceTextSummary": "森林有了新传统，冬天大家聚在山楂树下分享蜂蜜红果串。",
          "visualBrief": "小熊和小狐狸并肩坐在雪地里吃红果串，微笑满足，背景是巨大的落满雪的山楂树，傍晚温暖光晕。",
          "text": "从那以后，森林里多了一个新传统。每到大雪纷飞的冬天，大家都会聚在山楂树下，一起分享美味的蜂蜜红果串！",
          "imagePrompt": "小熊，系着红色围巾的圆滚滚棕熊，和小狐狸，有着明亮橙红色皮毛的赤狐，愉快地并肩坐在雪地里，各自手里拿着一串裹着晶莹糖壳的蜂蜜红果串，脸上洋溢着温馨满足的微笑。小熊和小狐狸身后是一棵巨大的山楂树，深褐色粗糙的树干如巨大的保护伞般展开，细长的枝条上落满了洁白的积雪和一簇簇带有细小斑点的亮红色圆果。全景，平视角度，大雪纷飞的冬季傍晚，周围弥漫着柔和温暖的光晕。全画幅，无边框，场景延伸到画面所有边缘。",
          "image": "/assets/harness/hawthorn/story/image_9.jpg",
          "imageFile": "image_9.jpg",
          "audioFile": "audio_9.mp3",
          "sceneTypeId": "story_ending",
          "sceneTypeLabel": "结尾收束",
          "knowledgePoint": null,
          "storyBeat": "结局：形成美好的新传统。",
          "shotGoal": "全景平视，展现大雪纷飞但充满温暖温馨的整体氛围。",
          "reviewFocus": [
            "整体温馨氛围的营造，角色与巨大山楂树环境的和谐融合。"
          ],
          "riskNotes": [
            "傍晚光线设定可能导致视频模型生成过暗的画面，需确保温暖明亮的绘本感",
            "角色进行碰杯和品尝互动时，可能出现手部或红果串的局部变形，需控制动作幅度不宜过大",
            "镜头上移时需确保背景山楂树的结构不发生扭曲或突变"
          ],
          "validationHints": [
            "检查小熊和小狐狸是否保持在画面中且未发生漂移或变形",
            "检查是否严格遵守了不新增角色的规则",
            "检查镜头是否按计划执行了推进和上移的动作",
            "检查傍晚温暖光晕是否保留，画面是否保持明亮温馨的绘本感"
          ],
          "motionIntent": "character_action",
          "motionPlan": [
            {
              "time": "0-2s",
              "action": "小熊和小狐狸并肩坐在雪地里，手里拿着晶莹的蜂蜜红果串，脸上洋溢着温馨满足的微笑，身体随着呼吸轻微起伏。",
              "camera": "镜头固定，全景平视角度。",
              "environment": "大雪纷飞，傍晚柔和温暖的光晕弥漫在周围，背景是巨大的落满雪的山楂树。"
            },
            {
              "time": "2-5s",
              "action": "小熊和小狐狸互相转头看向对方，开心地举起手中的红果串轻轻碰了一下（类似碰杯），然后各自咬了一小口红果串。",
              "camera": "镜头缓慢向前推进，拉近与角色的距离。",
              "environment": "雪花持续飘落，温暖的光晕在角色周围闪烁，烘托温馨氛围。"
            },
            {
              "time": "5-8s",
              "action": "小熊和小狐狸保持满足的微笑，继续品尝红果串。",
              "camera": "镜头缓慢上移，视线从角色逐渐转移到身后巨大的山楂树上。",
              "environment": "展现深褐色的树干和落满白雪、挂着红果的枝条，画面在温暖的冬日傍晚氛围中缓慢定格。"
            }
          ],
          "durationSeconds": 8,
          "aspectRatio": "9:16",
          "videoParams": {
            "aspectRatio": "9:16",
            "durationSeconds": 8,
            "motionStrength": "medium",
            "cameraMotion": "zoom_in_and_pan_up",
            "preserveComposition": true,
            "audioDriven": false
          },
          "sourceRefs": {
            "imageAssetId": "asset_37edc9ca56d7",
            "audioAssetId": "asset_a4fd2668a35d",
            "trackPromptPlanId": "track_prompt_plan_8e562c9116e0"
          },
          "promptDraftId": "prompt_draft_7beeb16a1a23",
          "generatedBy": "gemini",
          "modelUsed": "gemini-3.1-pro-preview",
          "positivePrompt": "全景平视镜头，大雪纷飞的冬季傍晚，柔和温暖的光晕弥漫。画面中央，系着红色围巾的小熊和有着橙红色皮毛的小狐狸并肩坐在雪地里。0-2秒，镜头固定，小熊和小狐狸手里拿着晶莹的蜂蜜红果串，脸上洋溢着温馨满足的微笑，身体随着呼吸轻微起伏。2-5秒，镜头缓慢向前推进，小熊和小狐狸互相转头对视，开心地举起手中的红果串轻轻碰了一下，然后各自咬了一小口。5-8秒，镜头缓慢上移，视线从角色转移到身后巨大的山楂树上，深褐色的树干和落满白雪的枝条在傍晚的光晕中显得格外温暖，雪花持续飘落，画面在温馨的氛围中缓慢定格。保持儿童绘本插画风格，全画幅无边框。",
          "negativePrompt": "禁止新增角色，禁止改变原始构图，禁止改变儿童绘本画风，禁止写实化或摄影风格，禁止生成文字、水印、字幕或Logo，禁止主体剧烈变形、漂移、闪烁或融化，禁止画面过暗或出现恐怖氛围。",
          "promptBlocks": [
            {
              "id": "source_fidelity",
              "label": "来源保真",
              "icon": "image",
              "text": "严格保持输入图的儿童绘本插画风格，全画幅无边框。保持小熊、小狐狸和山楂树的原始构图和相对位置，不重新组合画面。"
            },
            {
              "id": "track_context",
              "label": "轨道上下文",
              "icon": "account_tree",
              "text": "故事结尾：冬天大家聚在山楂树下分享蜂蜜红果串，森林里形成了美好的新传统。"
            },
            {
              "id": "intent",
              "label": "镜头意图",
              "icon": "fact_check",
              "text": "故事圆满结束，通过角色互动升华分享的主题，留下温馨的余韵。"
            },
            {
              "id": "scene_type",
              "label": "分镜类型",
              "icon": "view_timeline",
              "text": "story_ending"
            },
            {
              "id": "motion_plan",
              "label": "动作时间线",
              "icon": "auto_awesome_motion",
              "text": "0-2s：镜头固定，角色轻微呼吸起伏。2-5s：镜头缓慢推进，小熊和小狐狸转头对视，举起红果串碰杯并咬一口。5-8s：镜头缓慢上移，展现巨大的山楂树，画面定格。"
            },
            {
              "id": "visual_anchors",
              "label": "视觉锚点",
              "icon": "preview",
              "text": "小熊和小狐狸并肩坐在雪地里吃红果串；巨大的落满雪的山楂树；傍晚温暖光晕；大雪纷飞。"
            },
            {
              "id": "subject_motion",
              "label": "主体运动",
              "icon": "auto_awesome_motion",
              "text": "小熊和小狐狸互相转头对视，举起红果串轻轻碰杯，然后品尝。"
            },
            {
              "id": "camera_motion",
              "label": "镜头运动",
              "icon": "movie_filter",
              "text": "镜头先固定，随后缓慢向前推进，最后缓慢上移。"
            },
            {
              "id": "style_continuity",
              "label": "风格一致",
              "icon": "palette",
              "text": "保持柔和明亮的色彩，保留原图笔触和材质质感，使用自然温暖光线，避免阴暗恐怖化。"
            },
            {
              "id": "asset_continuity",
              "label": "资产一致",
              "icon": "hub",
              "text": "保持小熊（胖乎乎、棕色皮毛、红色围巾）和小狐狸（橙红色皮毛、蓬松大尾巴）的形象特征高度一致。"
            },
            {
              "id": "audio_sync",
              "label": "音频节奏",
              "icon": "graphic_eq",
              "text": "配合旁白“一起分享美味的蜂蜜红果串”，在2-5秒展示角色碰杯和品尝的互动动作。"
            },
            {
              "id": "negative_rules",
              "label": "避免事项",
              "icon": "block",
              "text": "禁止新增角色，禁止改变原始构图，禁止改变儿童绘本画风，禁止写实化或摄影风格，禁止生成文字、水印、字幕或Logo，禁止主体剧烈变形、漂移、闪烁或融化。"
            }
          ],
          "validationStatus": "validated",
          "attempts": 1,
          "attemptErrors": []
        }
      ]
    }
  }
};
