// Generated from hawthornStoryMotionDirectorPlan. Do not edit by hand; run `npm run build:story-motion-director` in mvp-harness.

export const storyMotionDirectorData = {
  "schemaVersion": "hawthorn-story-motion-director/v1",
  "projectId": "hawthorn",
  "trackId": "story",
  "targetDurationSeconds": 8,
  "strategy": "把故事片段从轻微动态升级为动作闭环：动作必须发生，结果证据必须可见，情绪必须落点，音效必须跟随关键动作。",
  "scenes": [
    {
      "uiSceneId": "story_01",
      "sceneId": "scene_fb666028ee25",
      "number": "01",
      "title": "发现红果",
      "priority": "high",
      "priorityLabel": "第一批重跑",
      "shouldRegenerate": true,
      "actionObjective": "小狐狸从仰望红果升级为真正跳起并摘下一颗山楂，小熊在旁边惊喜期待。",
      "mustCompleteAction": "小狐狸跳起，伸爪抓住最低垂的一颗山楂，并把摘下的山楂带回手中或嘴边。",
      "emotionShift": "从流口水的渴望，转为兴奋行动和得手后的急切。",
      "visibleOutcomeEvidence": [
        "小狐狸爪中或嘴边有一颗已经摘下的红山楂",
        "最低垂果枝上少了一颗果子",
        "小熊抬爪张嘴，视线跟随红果"
      ],
      "timeline": [
        {
          "time": "0-2s",
          "action": "小狐狸看准最低垂的一颗山楂，身体下蹲蓄力，尾巴向后翘起保持平衡。",
          "camera": "保持原全景仰视构图，轻微向角色下方推近。",
          "environment": "山楂树结构锁定，树叶和果串只轻轻摇动。"
        },
        {
          "time": "2-4s",
          "action": "小狐狸轻快跳起，伸出前爪抓住最低垂的一颗红山楂，小熊惊喜地抬爪。",
          "camera": "镜头轻微上移跟随小狐狸跳起，不改变树干位置。",
          "environment": "被抓住的果串小幅晃动，其余树枝保持稳定。"
        },
        {
          "time": "4-6s",
          "action": "山楂从果枝上脱离，小狐狸落回草地，爪里清楚拿着一颗红果。",
          "camera": "镜头跟随落地后停稳，果子保持在画面可见处。",
          "environment": "最低垂果枝留下少一颗果子的可见空位。"
        },
        {
          "time": "6-8s",
          "action": "小狐狸把山楂举到嘴边准备尝，小熊身体前倾看着红果。",
          "camera": "轻微推近角色和果子，画面稳定收束。",
          "environment": "秋日阳光保持温暖，草地轻微风动。"
        }
      ],
      "geminiEndFramePrompt": "参考当前首帧，保持高大山楂树、草地坡度、小熊红围巾和小狐狸橙红毛色一致。尾帧中小狐狸已落回草地，爪中或嘴边清楚拿着一颗刚摘下的红山楂，最低垂果枝上少了一颗果子，小熊惊喜地看着这颗果子。保持儿童绘本插画风格，全画幅无边框，不改变树干和粗枝结构。",
      "wanMotionPrompt": "动作强化要求：小狐狸必须完成“跳起摘到山楂”的结果，不要只是碰到果子。动作时间线：0-2s 蓄力瞄准最低垂果子；2-4s 跳起并抓住果子；4-6s 果子脱离枝头，小狐狸落地并拿着红果；6-8s 小狐狸把红果举到嘴边，小熊惊喜注视。结果证据必须可见：小狐狸手中有果子，枝头少一颗果子。",
      "soundDesign": [
        "轻柔秋风和树叶沙沙声",
        "小狐狸起跳的轻小脚步弹跳声",
        "山楂脱离果枝的清脆果蒂断开声",
        "落地草声和小熊惊喜吸气声"
      ],
      "forbidden": [
        "不要只让小狐狸碰到山楂但没有摘下",
        "不要为了摘果改变树干高度或粗枝结构",
        "不要新增对白、字幕、水印或现代音效"
      ],
      "reviewChecklist": [
        "小狐狸是否真的摘下一颗山楂",
        "摘下后的果子是否清楚可见",
        "山楂树固定结构是否保持稳定",
        "尾帧是否自然进入场景二尝酸"
      ]
    },
    {
      "uiSceneId": "story_02",
      "sceneId": "scene_5d74f06cd6a5",
      "number": "02",
      "title": "小狐狸尝酸果",
      "priority": "reference",
      "priorityLabel": "参考样板",
      "shouldRegenerate": false,
      "actionObjective": "保留 v4 思路：小狐狸先咬下一口山楂，再被酸到闭眼皱脸并尾巴抖动。",
      "mustCompleteAction": "小狐狸咬下山楂，果子出现缺口，随后酸味反应传递到脸、身体和尾巴。",
      "emotionShift": "从迫不及待的期待，转为被酸到震惊和滑稽发抖。",
      "visibleOutcomeEvidence": [
        "山楂上有清楚咬痕或缺口",
        "小狐狸闭眼皱脸，身体后倾",
        "蓬松尾巴绷直或快速抖动"
      ],
      "timeline": [
        {
          "time": "0-2s",
          "action": "小狐狸把山楂送到嘴边，眼睛期待地看着果子。",
          "camera": "中近景稳定聚焦小狐狸和山楂。",
          "environment": "树下背景和草地保持稳定。"
        },
        {
          "time": "2-3.5s",
          "action": "小狐狸咬下一口，果子上出现明显缺口。",
          "camera": "镜头轻微推近嘴边和果子。",
          "environment": "果子可动，背景不变。"
        },
        {
          "time": "3.5-5.5s",
          "action": "酸味袭来，小狐狸闭紧眼睛、皱起脸、身体后仰。",
          "camera": "镜头停在表情反应上。",
          "environment": "背景轻微风动。"
        },
        {
          "time": "5.5-8s",
          "action": "小狐狸尾巴快速抖动，仍握着有缺口的山楂。",
          "camera": "保持角色完整，尾巴动作清楚可见。",
          "environment": "草叶随尾巴抖动轻轻晃动。"
        }
      ],
      "geminiEndFramePrompt": "参考当前首帧，尾帧中小狐狸握着带清楚咬痕的山楂，闭眼皱脸，身体微微后仰，蓬松大尾巴绷直或发抖，小熊在旁边可保持好奇观察。",
      "wanMotionPrompt": "动作强化要求：必须先出现咬下一口和咬痕，再出现酸味反应和尾巴抖动。不要只做表情变化。",
      "soundDesign": [
        "清脆果皮破开声",
        "小狐狸轻小吸气声",
        "尾巴抖动的皮毛沙沙声",
        "秋风树叶底噪保持很轻"
      ],
      "forbidden": [
        "不要没有咬痕",
        "不要把酸味反应做成痛苦恐怖表情",
        "不要新增对白或字幕"
      ],
      "reviewChecklist": [
        "咬痕是否可见",
        "酸味反应是否发生在咬之后",
        "尾巴抖动是否清楚"
      ]
    },
    {
      "uiSceneId": "story_03",
      "sceneId": "scene_f023636ab476",
      "number": "03",
      "title": "小熊酸味反应",
      "priority": "high",
      "priorityLabel": "第一批重跑",
      "shouldRegenerate": true,
      "actionObjective": "让小熊从不信邪地抓起山楂吃下，升级到酸得捂脸打滚，形成明确的喜剧动作高潮。",
      "mustCompleteAction": "小熊把一把山楂塞进嘴里，酸到捂脸，在草地上滚动至少半圈，最后半坐或趴在地上。",
      "emotionShift": "从不服气和自信，转为酸到夸张、滑稽无奈。",
      "visibleOutcomeEvidence": [
        "小熊嘴边或爪边有被吃过/散落的山楂",
        "小熊捂脸、舌头打结或嘴巴夸张张开",
        "草地上有被滚压痕迹或散落果子移动"
      ],
      "timeline": [
        {
          "time": "0-2s",
          "action": "小熊不信邪地抓起几颗山楂，往嘴边送，表情自信。",
          "camera": "中景固定，保留小熊和地面果子的关系。",
          "environment": "秋日草地和树枝保持稳定。"
        },
        {
          "time": "2-4s",
          "action": "小熊把山楂塞进嘴里，表情突然皱成一团，双掌开始捂住脸颊。",
          "camera": "轻微推近小熊脸部和双掌。",
          "environment": "嘴边和爪边的山楂可轻微移动。"
        },
        {
          "time": "4-6s",
          "action": "小熊酸得四脚朝天，在草地上来回滚动半圈，围巾跟着摆动。",
          "camera": "镜头轻微跟随小熊滚动，保持主体完整。",
          "environment": "草叶被压弯，散落山楂被轻轻碰开。"
        },
        {
          "time": "6-8s",
          "action": "小熊滚动减弱，半坐或趴在草地上，仍捂着脸颊，表情余酸未消。",
          "camera": "镜头停在小熊滑稽表情和散落果子上。",
          "environment": "背景山楂树恢复轻微风动。"
        }
      ],
      "geminiEndFramePrompt": "参考当前首帧，保持小熊棕色皮毛、红围巾和山楂树草地背景。尾帧中小熊刚在草地上打滚完，半坐或趴在地上，一只熊掌捂着脸颊，嘴巴微张或舌头打结，周围有几颗散落山楂和被压弯的草叶。保持儿童绘本式滑稽，不恐怖。",
      "wanMotionPrompt": "动作强化要求：小熊必须经历“抓起山楂 -> 塞进嘴里 -> 酸到捂脸 -> 打滚 -> 停下”的完整动作闭环。不要只让小熊原地晃动或只改变表情。",
      "soundDesign": [
        "山楂入口的轻小咀嚼声",
        "小熊酸到吸气和滑稽气声",
        "草地打滚摩擦声",
        "散落果子轻轻碰草地的声音"
      ],
      "forbidden": [
        "不要新增小狐狸或其他角色抢戏",
        "不要让小熊肢体融化或多出爪子",
        "不要把反应做成惊吓恐怖"
      ],
      "reviewChecklist": [
        "是否看到小熊把山楂放进嘴里",
        "是否有打滚动作而不是原地抖动",
        "打滚后姿态是否自然且角色不变形"
      ]
    },
    {
      "uiSceneId": "story_04",
      "sceneId": "scene_91c1cb7fd162",
      "number": "04",
      "title": "望果兴叹",
      "priority": "medium",
      "priorityLabel": "过渡增强",
      "shouldRegenerate": false,
      "actionObjective": "两只角色共同后退、摆手拒绝、望着满树果子无奈。",
      "mustCompleteAction": "小熊和小狐狸从果子旁退开，同时看向树上红果并做出不敢再尝的拒绝动作。",
      "emotionShift": "从被酸后的余悸，转为无奈放弃和保持距离。",
      "visibleOutcomeEvidence": [
        "角色和散落山楂之间拉开一点距离",
        "小熊或小狐狸有摆手/捂嘴动作",
        "两只角色视线仍看向树上红果"
      ],
      "timeline": [
        {
          "time": "0-2s",
          "action": "小熊和小狐狸还带着酸味余悸，低头看地上的山楂。",
          "camera": "中景稳定，保留树和角色关系。",
          "environment": "树叶轻动。"
        },
        {
          "time": "2-4s",
          "action": "两只角色同步后退半步，小狐狸捂嘴，小熊摆手。",
          "camera": "轻微横移跟随角色后退。",
          "environment": "地上果子保持原位或轻微滚动。"
        },
        {
          "time": "4-6s",
          "action": "他们一起抬头望向满树红果，表情无奈又舍不得。",
          "camera": "镜头轻微上移连接树上果子。",
          "environment": "红果在阳光下轻晃。"
        },
        {
          "time": "6-8s",
          "action": "角色停下叹气，身体放松，为冬天转场留出安静收束。",
          "camera": "镜头停稳在角色和树的共同画面。",
          "environment": "风声降低，画面平稳。"
        }
      ],
      "geminiEndFramePrompt": "参考当前首帧，尾帧中小熊和小狐狸离散落山楂稍远，带着余悸望向满树红果。小狐狸捂嘴，小熊轻轻摆手或垂下爪子，表情无奈。保持秋天山坡和山楂树结构稳定。",
      "wanMotionPrompt": "动作强化要求：两只角色必须做出“不敢再尝”的可见动作：后退、捂嘴、摆手、望果叹气。不要只是静止站立。",
      "soundDesign": [
        "轻柔秋风",
        "角色后退踩草声",
        "小声叹气和捂嘴吸气"
      ],
      "forbidden": [
        "不要新增新动物",
        "不要把果子全部掉落",
        "不要提前切到冬天雪景"
      ],
      "reviewChecklist": [
        "拒绝再尝的动作是否可读",
        "是否仍是秋天场景",
        "是否自然过渡到冬天来临"
      ]
    },
    {
      "uiSceneId": "story_05",
      "sceneId": "scene_0d4985598021",
      "number": "05",
      "title": "冬天诱人红果",
      "priority": "medium",
      "priorityLabel": "氛围增强",
      "shouldRegenerate": false,
      "actionObjective": "雪落在红果上，小熊肚子叫并抬头重新被红果吸引。",
      "mustCompleteAction": "小熊在雪地里停下，肚子咕噜叫，抬头看见雪中的红山楂又露出馋意。",
      "emotionShift": "从寒冷和饥饿，转为重新被红果吸引。",
      "visibleOutcomeEvidence": [
        "红山楂顶着白雪仍清楚可见",
        "小熊捂肚子或低头摸肚子",
        "小熊视线从肚子转向树上果子"
      ],
      "timeline": [
        {
          "time": "0-2s",
          "action": "雪花缓慢飘落，小熊在雪地里停下，身体微微缩起。",
          "camera": "冬景中景稳定建立。",
          "environment": "雪花轻落，树枝积雪保持稳定。"
        },
        {
          "time": "2-4s",
          "action": "小熊肚子咕噜叫，它低头摸摸肚子，表情有些饿。",
          "camera": "轻微推近小熊上半身。",
          "environment": "雪地脚印和身体动作轻微关联。"
        },
        {
          "time": "4-6s",
          "action": "小熊抬头看到雪中红果，眼睛亮起来，爪子慢慢抬起。",
          "camera": "镜头从小熊视线轻微上移到红果。",
          "environment": "红果上的雪轻轻滑落一点。"
        },
        {
          "time": "6-8s",
          "action": "小熊停在树下望着红果，馋意重新出现，为想办法做铺垫。",
          "camera": "停在小熊和雪中红果同框。",
          "environment": "风声和雪落保持柔和。"
        }
      ],
      "geminiEndFramePrompt": "参考冬天首帧，保持山楂树雪景。尾帧中小熊站在雪地里摸着肚子，抬头看向挂着白雪的红山楂，眼睛重新发亮。红果和白雪对比明显，画面温暖儿童绘本风。",
      "wanMotionPrompt": "动作强化要求：必须表现“小熊肚子饿 -> 抬头发现雪中红果 -> 重新产生想法”的连贯过程。",
      "soundDesign": [
        "轻柔雪落声",
        "小熊肚子咕噜声",
        "雪从果子上轻轻滑落声"
      ],
      "forbidden": [
        "不要让季节又变回秋天",
        "不要把红果藏在雪里看不见",
        "不要新增现代物品"
      ],
      "reviewChecklist": [
        "冬天雪景是否清楚",
        "小熊饥饿动作是否可见",
        "是否自然引出蜂蜜主意"
      ]
    },
    {
      "uiSceneId": "story_06",
      "sceneId": "scene_910b4f64388e",
      "number": "06",
      "title": "蜂蜜好主意",
      "priority": "high",
      "priorityLabel": "第一批重跑",
      "shouldRegenerate": true,
      "actionObjective": "小熊抱着蜂蜜罐从画面一侧小跑回来，并兴奋招呼小狐狸。",
      "mustCompleteAction": "小熊抱着一大罐蜂蜜跑回山楂树下，停住并向小狐狸展示蜂蜜罐。",
      "emotionShift": "从饥饿困惑，转为突然想到办法后的兴奋。",
      "visibleOutcomeEvidence": [
        "小熊怀里有金黄色蜂蜜罐",
        "蜂蜜罐被举起或展示给小狐狸看",
        "小狐狸转头看蜂蜜罐，表情期待"
      ],
      "timeline": [
        {
          "time": "0-2s",
          "action": "小狐狸在雪地树下等待，小熊从画面一侧抱着蜂蜜罐小跑进入。",
          "camera": "中景固定，给小熊进入留空间。",
          "environment": "雪地脚印轻微出现，山楂树稳定。"
        },
        {
          "time": "2-4s",
          "action": "小熊抱紧蜂蜜罐跑近，围巾和身体随步伐轻轻晃动。",
          "camera": "镜头轻微跟随小熊到画面中心。",
          "environment": "雪地有轻柔踩雪声和小雪扬起。"
        },
        {
          "time": "4-6s",
          "action": "小熊停下，把蜂蜜罐往前举给小狐狸看，表情兴奋。",
          "camera": "轻微推近蜂蜜罐和两只角色。",
          "environment": "蜂蜜罐金黄色反光成为视觉焦点。"
        },
        {
          "time": "6-8s",
          "action": "小狐狸凑近看蜂蜜罐，小熊自信点头，准备进入制作红果串。",
          "camera": "停在蜂蜜罐和角色反应上。",
          "environment": "雪地和树下场景平稳收束。"
        }
      ],
      "geminiEndFramePrompt": "参考当前冬天场景，尾帧中小熊站在雪地里，双爪抱着或举着一大罐金黄色蜂蜜，兴奋地展示给旁边小狐狸看。小狐狸转头靠近蜂蜜罐，眼睛期待。保持小熊红围巾、小狐狸大尾巴、山楂树雪景和蜂蜜罐形态一致。",
      "wanMotionPrompt": "动作强化要求：小熊必须抱着蜂蜜罐小跑进场并展示蜂蜜罐。不要只让蜂蜜罐静止出现，也不要让小熊空手。",
      "soundDesign": [
        "雪地小跑的咯吱声",
        "蜂蜜罐被抱紧时的轻小陶罐碰触声",
        "小熊兴奋吸气或轻呼声",
        "冬日微风底噪"
      ],
      "forbidden": [
        "不要把蜂蜜罐变成塑料瓶或现代包装",
        "不要让小熊空手",
        "不要新增对白字幕"
      ],
      "reviewChecklist": [
        "蜂蜜罐是否从动作中被带入并展示",
        "小熊跑动是否自然",
        "小狐狸是否对蜂蜜产生反应"
      ]
    },
    {
      "uiSceneId": "story_07",
      "sceneId": "scene_a910ff7462d1",
      "number": "07",
      "title": "制作红果串",
      "priority": "high",
      "priorityLabel": "第一批重跑",
      "shouldRegenerate": true,
      "actionObjective": "把制作过程做成连续小工序：串山楂、淋蜂蜜、插进雪地。",
      "mustCompleteAction": "角色合作把山楂串到细树枝上，裹蜂蜜，并把完成的红果串插进雪地。",
      "emotionShift": "从期待尝试，转为认真合作和完成后的满足。",
      "visibleOutcomeEvidence": [
        "细树枝上串着多颗红山楂",
        "蜂蜜在红果上有金黄色包裹或拉丝",
        "完成的红果串插在雪地里"
      ],
      "timeline": [
        {
          "time": "0-2s",
          "action": "小狐狸拿着细树枝，小熊把几颗山楂递过来，准备串果。",
          "camera": "中近景稳定聚焦手部和道具。",
          "environment": "雪地和蜂蜜罐在旁边保持可见。"
        },
        {
          "time": "2-4s",
          "action": "山楂一颗颗被串到细树枝上，红果串逐渐成形。",
          "camera": "轻微推近红果串，不切换场景。",
          "environment": "红果可动，角色手部动作小而清楚。"
        },
        {
          "time": "4-6s",
          "action": "小熊把蜂蜜淋到红果串上，蜂蜜形成金黄色包裹和轻微拉丝。",
          "camera": "镜头停在蜂蜜流动和果串表面。",
          "environment": "蜂蜜罐稳定，雪地反光柔和。"
        },
        {
          "time": "6-8s",
          "action": "两只角色把完成的蜂蜜红果串整齐插进雪地，满意地看着成果。",
          "camera": "镜头稍微拉开，显示雪地中插好的果串。",
          "environment": "冬风轻吹，果串稳定立住。"
        }
      ],
      "geminiEndFramePrompt": "参考当前雪地制作场景，尾帧中雪地里整齐插着一串或几串完成的蜂蜜红果串，红山楂被金黄色蜂蜜包裹，蜂蜜略有光泽。小熊和小狐狸在旁边满意地看着成果，蜂蜜罐和细树枝仍可见。",
      "wanMotionPrompt": "动作强化要求：必须表现制作过程，不要只展示成品。按“串果 -> 淋蜂蜜 -> 插雪地”的顺序完成，最终雪地中必须有可见成品。",
      "soundDesign": [
        "树枝穿过山楂的轻小咔嗒声",
        "蜂蜜缓慢流动的黏稠声",
        "红果串插入雪地的轻柔咯吱声",
        "角色满意的小小呼气声"
      ],
      "forbidden": [
        "不要把蜂蜜变成糖浆锅或现代工具",
        "不要跳过串果和淋蜂蜜步骤",
        "不要让果串漂浮或比例异常"
      ],
      "reviewChecklist": [
        "是否能看懂串果、淋蜂蜜、插雪地三个步骤",
        "蜂蜜包裹证据是否可见",
        "成品是否稳定插在雪地中"
      ]
    },
    {
      "uiSceneId": "story_08",
      "sceneId": "scene_5edf47404267",
      "number": "08",
      "title": "咬下甜脆红果",
      "priority": "high",
      "priorityLabel": "第一批重跑",
      "shouldRegenerate": true,
      "actionObjective": "小狐狸咬蜂蜜红果串，糖壳裂开，表情从小心试探转为惊喜开心。",
      "mustCompleteAction": "小狐狸咬下一口蜂蜜红果串，糖壳产生裂纹或缺口，随后开心地睁大眼睛。",
      "emotionShift": "从担心又好奇，转为发现变好吃后的惊喜和快乐。",
      "visibleOutcomeEvidence": [
        "蜂蜜红果串上有被咬开的缺口",
        "糖壳裂纹或金色蜂蜜光泽清楚可见",
        "小狐狸表情从小心变成惊喜开心"
      ],
      "timeline": [
        {
          "time": "0-2s",
          "action": "小狐狸小心举起蜂蜜红果串，先闻一闻或犹豫靠近嘴边。",
          "camera": "中近景聚焦小狐狸、红果串和小熊期待表情。",
          "environment": "雪地和山楂树背景稳定。"
        },
        {
          "time": "2-4s",
          "action": "小狐狸轻轻咬下红果串，糖壳裂开，出现清楚缺口。",
          "camera": "轻微推近嘴边和果串。",
          "environment": "糖壳碎裂的细小光泽可见。"
        },
        {
          "time": "4-6s",
          "action": "小狐狸停顿一瞬，眼睛睁大，意识到酸甜好吃，尾巴快乐摆动。",
          "camera": "停在小狐狸表情变化上。",
          "environment": "小熊在旁边期待地看着。"
        },
        {
          "time": "6-8s",
          "action": "小狐狸开心地把果串举起，小熊也露出高兴表情，为分享结尾做铺垫。",
          "camera": "稍微拉开，让两只角色和果串同框。",
          "environment": "雪地柔和反光，画面明亮。"
        }
      ],
      "geminiEndFramePrompt": "参考当前场景，尾帧中小狐狸开心地举着一串蜂蜜红果串，果串上有明显被咬开的缺口和金黄色糖壳裂纹。小狐狸眼睛发亮，尾巴快乐摆动，小熊在旁边期待或开心。",
      "wanMotionPrompt": "动作强化要求：必须先有小心试探，再咬开糖壳，最后出现惊喜开心。不要只让角色举着果串不咬。",
      "soundDesign": [
        "糖壳清脆咔嚓声",
        "小狐狸轻轻咀嚼声",
        "惊喜吸气或开心轻呼",
        "尾巴摆动的皮毛沙沙声"
      ],
      "forbidden": [
        "不要没有咬痕或糖壳裂纹",
        "不要把开心表情做成夸张变形",
        "不要出现字幕对白"
      ],
      "reviewChecklist": [
        "糖壳咔嚓和咬痕是否可见",
        "情绪是否从担心转为惊喜",
        "果串形态是否稳定一致"
      ]
    },
    {
      "uiSceneId": "story_09",
      "sceneId": "scene_553cc044b031",
      "number": "09",
      "title": "冬日分享传统",
      "priority": "high",
      "priorityLabel": "第一批重跑",
      "shouldRegenerate": true,
      "actionObjective": "把结尾从普通合影变成分享仪式：大家举起蜂蜜红果串、互相分享，山楂树下形成新传统。",
      "mustCompleteAction": "小熊和小狐狸各拿一串蜂蜜红果串，轻轻碰在一起或递给彼此分享，最后开心看向山楂树。",
      "emotionShift": "从完成美食的开心，转为温暖分享和传统形成的满足。",
      "visibleOutcomeEvidence": [
        "小熊和小狐狸手中都有蜂蜜红果串",
        "两串果串碰在一起或被递给对方",
        "雪地中还有几串备用成品，体现分享"
      ],
      "timeline": [
        {
          "time": "0-2s",
          "action": "小熊和小狐狸站在雪地山楂树下，各自拿起一串蜂蜜红果串。",
          "camera": "中景稳定建立结尾场景。",
          "environment": "雪地、山楂树和插好的果串清楚可见。"
        },
        {
          "time": "2-4s",
          "action": "两只角色把红果串轻轻碰在一起，像庆祝成功一样微笑。",
          "camera": "轻微推近果串碰在一起的动作。",
          "environment": "糖壳和蜂蜜光泽闪一下。"
        },
        {
          "time": "4-6s",
          "action": "小熊把一串递向小狐狸或两人各咬一口，动作温和快乐。",
          "camera": "镜头跟随分享动作，保持角色完整。",
          "environment": "雪地中备用果串稳定插着。"
        },
        {
          "time": "6-8s",
          "action": "两只角色抬头看向山楂树，开心地围在树下，形成温暖结尾。",
          "camera": "镜头缓慢上移到山楂树和角色同框。",
          "environment": "雪花轻落，画面平稳收束。"
        }
      ],
      "geminiEndFramePrompt": "参考当前结尾场景，尾帧中小熊和小狐狸站在雪地山楂树下，各自拿着蜂蜜红果串开心分享。两串红果串可以轻轻碰在一起，雪地中还有几串插好的成品。角色表情温暖满足，山楂树挂着红果和白雪。",
      "wanMotionPrompt": "动作强化要求：结尾必须出现“分享”动作，不要只是站着。两只角色各拿红果串，碰串或递给对方，最后一起看向山楂树形成新传统的收束。",
      "soundDesign": [
        "轻柔雪落和冬风声",
        "果串轻碰的清脆声",
        "角色开心轻笑或满足呼气",
        "远处柔和环境声收束"
      ],
      "forbidden": [
        "不要新增大量陌生角色导致画面混乱",
        "不要让果串消失或变成其他食物",
        "不要出现文字结尾卡或字幕"
      ],
      "reviewChecklist": [
        "分享动作是否清楚",
        "两只主角是否都有红果串",
        "结尾是否有温暖收束和山楂树主体"
      ]
    }
  ],
  "generatedAt": "2026-06-13T07:07:25.728Z",
  "counts": {
    "scenes": 9,
    "shouldRegenerate": 6,
    "highPriority": 6,
    "references": 1
  },
  "firstBatchSceneIds": [
    "story_01",
    "story_03",
    "story_06",
    "story_07",
    "story_08",
    "story_09"
  ]
};
