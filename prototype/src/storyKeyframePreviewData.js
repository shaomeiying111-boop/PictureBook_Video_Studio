// Generated from StoryKeyframeBrief output. Do not edit by hand; run npm run build:story-keyframe-preview in mvp-harness.

export const storyKeyframePreviewData = {
  "schemaVersion": "story-keyframe-preview/v1",
  "generatedAt": "2026-06-12T09:50:30.929Z",
  "sourceRun": "mvp-harness/output/山楂树/story-keyframe-runs/live-story-keyframe-hawthorn-v2",
  "provider": {
    "providerId": "gemini",
    "modelName": "gemini-3.1-pro-preview",
    "authType": "service_account",
    "backend": "vertex_ai",
    "location": "global"
  },
  "count": 1,
  "items": [
    {
      "id": "story_keyframe_brief_61da3e38ce08",
      "schemaVersion": "story-keyframe-brief/v1",
      "createdAt": "2026-06-12T08:45:27.206Z",
      "provider": {
        "providerId": "gemini",
        "modelName": "gemini-3.1-pro-preview"
      },
      "sceneId": "scene_fb666028ee25",
      "trackId": "story",
      "nextSceneId": "scene_5d74f06cd6a5",
      "currentSceneDisplayName": "秋日山楂树下",
      "nextSceneDisplayName": "小狐狸被酸倒",
      "currentFirstFrame": {
        "label": "当前首帧",
        "image": "/assets/harness/hawthorn/story/image_1.jpg",
        "fileName": "image_1.jpg"
      },
      "nextFirstFrame": {
        "label": "下一场景参考",
        "image": "/assets/harness/hawthorn/story/image_2.jpg",
        "fileName": "image_2.jpg"
      },
      "storyActionPlan": {
        "actionObjective": "角色从单纯的仰望渴望，转变为付诸行动，尝试去够树上的山楂果。",
        "characterBeats": [
          "小熊：身体前倾，抬起一只胖乎乎的爪子，嘴巴张大，口水欲滴",
          "小狐狸：按捺不住渴望，踮起脚尖（或轻微跃起），努力向上伸出爪子，试图够向最低垂的一串山楂"
        ],
        "emotionShift": "从极度渴望（流口水）转变为急迫、兴奋的尝试。",
        "actionRisk": "小狐狸向上伸爪或踮脚的动作可能导致身体比例失调或与地面脱节；为了让角色够到果子，AI 可能会错误地改变树干高度或树枝位置。"
      },
      "sceneContinuityContract": {
        "lockedSceneElements": [
          "当前首帧中的固定环境结构和主要空间布局",
          "大型固定物、背景轮廓、地面/天空/墙面等空间关系",
          "高大的深褐色山楂树干及其粗糙裂纹",
          "主要树冠轮廓",
          "绿色山坡草地的地形",
          "秋季明亮的阳光照明方向"
        ],
        "naturalMotionElements": [
          "树叶在微风中的轻微摇曳",
          "阳光透过树叶在草地上形成的斑驳光影的缓慢移动"
        ],
        "mutableSubjectElements": [
          "小熊的姿态（抬爪、前倾）",
          "小熊的表情（张嘴流口水）",
          "小狐狸的姿态（踮脚/跃起、伸爪、尾巴绷紧或摇摆）",
          "小狐狸的视线和表情"
        ],
        "storyAuthorizedChanges": [
          "无。果实被摘下属于下一场景的内容，当前场景仅表现‘尝试去摘’的动作。"
        ],
        "prohibitedStructuralChanges": [
          "不要新增、删除、移动或重绘当前场景中的固定环境结构",
          "不要为了让角色动作成立而改变环境几何或固定物位置",
          "不要新增、移动或重绘动作目标所在的固定支撑结构；如果动作不可达，表现为接近但未触碰",
          "禁止改变山楂树的高度和树干位置",
          "禁止改变草地的坡度",
          "禁止新增、删除或替换主要角色",
          "禁止改变角色的核心特征（小熊的红围巾、小狐狸的大尾巴）",
          "树干的物理位置和形态",
          "草地的结构",
          "角色的服装和毛色特征",
          "整体画风"
        ],
        "actionFeasibilityAdjustment": "由于首帧中树木高大，全景仰视下果实距离角色较远。如果强制要求尾帧中角色‘抓住’果实，可能会导致角色体型巨大化或树枝异常下垂，破坏固定环境结构。因此，动作必须调整为：小狐狸高高踮起脚尖，努力伸长爪子，指尖‘即将’触碰到最低垂的一串山楂，但尚未摘下。保持树木高度和结构绝对不变。",
        "nextSceneReferencePolicy": "下一场景（小狐狸被酸倒）仅作为文字过渡上下文，说明当前尾帧动作的目标是为了吃果子。不作为图像参考输入，避免引入下一场景的近景构图干扰当前全景。",
        "reviewChecklist": [
          "山楂树的树干位置、粗细和高度是否与首帧完全一致？",
          "草地的地形和秋季阳光氛围是否保持？",
          "小熊和小狐狸的形象特征（红围巾、大尾巴、颜色）是否准确？",
          "小狐狸伸爪够果子的动作是否自然，且没有破坏树枝的原始结构？",
          "画风是否严格保持了儿童绘本插画风格，无写实化倾向？"
        ]
      },
      "endFrameBrief": {
        "endFrameTitle": "努力够向红果",
        "purpose": "展示角色从观望到行动的转变，为下一场景小狐狸吃到山楂并被酸倒提供合理的动作前置铺垫。",
        "currentSceneCompletion": "完成了角色被果实吸引并开始尝试获取的动作闭环。",
        "nextSceneBridge": "小狐狸伸出爪子即将触碰果实，自然引出下一场景中它摘下果实放进嘴里被酸倒的情节。",
        "composition": "全景仰视，树木占据画面主体，角色位于画面下方，视线和动作引导向上的树冠。",
        "cameraFraming": "全景，仰视角度。",
        "lightingColor": "秋季明亮的自然光，温暖的色调，阳光透过树叶的斑驳感。",
        "promptForWanImagePro": "请严格参考输入的首帧图像。保持儿童绘本插画风格、柔和明亮的色彩和全景仰视的构图。绝对锁定背景中高大的山楂树干位置、树冠轮廓和绿色草地地形。在此基础上，改变角色的动作：让戴红围巾的小熊身体微微前倾，抬起一只爪子；让橙红色的小狐狸高高踮起脚尖，努力向上伸出一只爪子，指尖朝着最低垂的一串山楂果伸去。角色特征必须与首帧高度一致，不要改变树枝的高度来迎合角色，表现出‘努力够’的姿态即可。",
        "negativePrompt": "禁止新增角色，禁止改变树干位置和高度，禁止改变草地地形，禁止写实化或摄影风格，禁止生成文字、水印、字幕，禁止阴暗恐怖氛围，禁止角色身体比例严重失调。",
        "requiredVisibleElements": [
          "高大的山楂树",
          "红色的山楂果",
          "绿草地",
          "抬爪的小熊",
          "踮脚伸爪的小狐狸",
          "秋季阳光"
        ],
        "allowedChanges": [
          "小熊和小狐狸的肢体动作（抬爪、踮脚）",
          "面部表情的微调",
          "光影的轻微位移"
        ],
        "forbiddenChanges": [
          "树干的物理位置和形态",
          "草地的结构",
          "角色的服装和毛色特征",
          "整体画风"
        ],
        "transitionNotes": "尾帧定格在小狐狸即将触碰到果实的瞬间，保留悬念，完美衔接下一场景的近景特写。"
      },
      "transitionCheck": {
        "continuityWithCurrentFirstFrame": "环境结构（树、草地、光线）完全一致，角色身份一致，仅角色姿态从静止仰望变为动态伸爪，符合物理和时间连续性。",
        "continuityWithNextFirstFrame": "当前尾帧是全景仰视（即将碰到果子），下一场景首帧是近景平视（果子已入口被酸倒）。存在明显的景别跳跃和微小的时间省略（摘下并放入口中的过程被省略）。",
        "riskWarnings": [
          "从当前场景的全景直接切换到下一场景的近景特写，视觉跳跃较大。",
          "这是绘本分镜的常见手法，但在视频中可能显得突兀。",
          "尾帧的‘伸爪即将触碰’动作能最大程度在逻辑上弥补这一跳跃。"
        ],
        "mustReview": [
          "必须检查尾帧中小狐狸的动作是否合理",
          "绝对不能为了让它碰到果子而把树干画矮或让小狐狸变成巨人"
        ]
      },
      "endFrameCandidate": {
        "status": "generated",
        "providerId": "gemini-native-image",
        "modelName": "gemini-3-pro-image-preview",
        "imageSrc": "/assets/generated/gemini-keyframes/scene_fb666028ee25-end-frame-gemini-preview.png",
        "sizeBytes": 5449099,
        "sha256": "3a1e4c58ae97981627e0b64a263526f6a14e33ca1cd33403fb8debdc3e07ee06",
        "generatedAt": "2026-06-12T09:40:52.582Z",
        "sourceResultFile": "mvp-harness/output/山楂树/story-keyframe-runs/live-story-keyframe-hawthorn-v2/gemini-image-smoke/scene_fb666028ee25/smoke-result.json"
      },
      "keyframeVideoPrompt": {
        "firstLastFramePrompt": "视频开始，全景仰视，阳光透过高大山楂树的枝叶洒下，小熊和小狐狸在树下仰望红彤彤的果子，馋得流口水。随后，小狐狸按捺不住，高高踮起脚尖，努力向上伸出爪子，试图够向最低垂的一串山楂；旁边的小熊也跟着前倾身体，抬起胖乎乎的爪子。整个过程中，树叶和果实在微风中轻轻摇曳，光影在草地上缓慢移动。角色动作流畅自然，背景树木结构保持绝对稳定，维持温暖明亮的儿童绘本插画风格。",
        "negativePrompt": "禁止背景树木变形、扭曲或移动，禁止角色闪烁或融化，禁止画风突变，禁止生成多余的肢体，禁止写实化。",
        "durationSeconds": 5,
        "aspectRatio": "9:16",
        "frameBinding": {
          "firstFrame": {
            "assetId": "asset_25501eddcf42",
            "role": "first_frame",
            "status": "available"
          },
          "lastFrame": {
            "role": "last_frame",
            "sourceEndFrameBriefId": "story_keyframe_brief_61da3e38ce08",
            "status": "pending_image_generation"
          }
        }
      },
      "endFrameImageRequestPreview": {
        "providerId": "gemini-native-image",
        "modelName": "gemini-3-pro-image-preview",
        "status": "ready_for_generation",
        "inputRefs": [
          "current_first_frame"
        ],
        "referenceMode": "current-only",
        "prompt": "请严格参考输入的首帧图像。保持儿童绘本插画风格、柔和明亮的色彩和全景仰视的构图。绝对锁定背景中高大的山楂树干位置、树冠轮廓和绿色草地地形。在此基础上，改变角色的动作：让戴红围巾的小熊身体微微前倾，抬起一只爪子；让橙红色的小狐狸高高踮起脚尖，努力向上伸出一只爪子，指尖朝着最低垂的一串山楂果伸去。角色特征必须与首帧高度一致，不要改变树枝的高度来迎合角色，表现出‘努力够’的姿态即可。",
        "negativePrompt": "禁止新增角色，禁止改变树干位置和高度，禁止改变草地地形，禁止写实化或摄影风格，禁止生成文字、水印、字幕，禁止阴暗恐怖氛围，禁止角色身体比例严重失调。",
        "sceneContinuityContract": {
          "lockedSceneElements": [
            "高大的深褐色山楂树干及其粗糙裂纹",
            "主要树冠轮廓",
            "绿色山坡草地的地形",
            "秋季明亮的阳光照明方向"
          ],
          "naturalMotionElements": [
            "树叶在微风中的轻微摇曳",
            "阳光透过树叶在草地上形成的斑驳光影的缓慢移动"
          ],
          "mutableSubjectElements": [
            "小熊的姿态（抬爪、前倾）",
            "小熊的表情（张嘴流口水）",
            "小狐狸的姿态（踮脚/跃起、伸爪、尾巴绷紧或摇摆）",
            "小狐狸的视线和表情"
          ],
          "storyAuthorizedChanges": [
            "无。果实被摘下属于下一场景的内容，当前场景仅表现‘尝试去摘’的动作。"
          ],
          "prohibitedStructuralChanges": [
            "禁止改变山楂树的高度和树干位置",
            "禁止改变草地的坡度",
            "禁止新增、删除或替换主要角色",
            "禁止改变角色的核心特征（小熊的红围巾、小狐狸的大尾巴）"
          ],
          "actionFeasibilityAdjustment": "由于首帧中树木高大，全景仰视下果实距离角色较远。如果强制要求尾帧中角色‘抓住’果实，可能会导致角色体型巨大化或树枝异常下垂，破坏固定环境结构。因此，动作必须调整为：小狐狸高高踮起脚尖，努力伸长爪子，指尖‘即将’触碰到最低垂的一串山楂，但尚未摘下。保持树木高度和结构绝对不变。",
          "nextSceneReferencePolicy": "下一场景（小狐狸被酸倒）仅作为文字过渡上下文，说明当前尾帧动作的目标是为了吃果子。不作为图像参考输入，避免引入下一场景的近景构图干扰当前全景。",
          "reviewChecklist": [
            "山楂树的树干位置、粗细和高度是否与首帧完全一致？",
            "草地的地形和秋季阳光氛围是否保持？",
            "小熊和小狐狸的形象特征（红围巾、大尾巴、颜色）是否准确？",
            "小狐狸伸爪够果子的动作是否自然，且没有破坏树枝的原始结构？",
            "画风是否严格保持了儿童绘本插画风格，无写实化倾向？"
          ]
        }
      }
    }
  ]
};
