// 每册的主链接用于项目体验，projects 可继续收录图文、视频或其他链接。
function caseFilm(base, title, caption) {
  return {type: 'video', src: base + '.mp4?v=film-paper-3', poster: base + '-poster.webp?v=film-paper-3', captions: base + '.vtt?v=film-paper-3', alt: title, caption};
}

window.portfolioCollections = [
  {
    id: 'volume-01', shortTitle: '逐格', title: '逐格 · AI 数据标注工作台',
    cover: 'assets/zhuge.webp', coverAlt: '朱红校对笔落在对照工作表右栏，与左栏原文对齐。',
    summary: '我把 Excel 里的回答审核做成了逐行工作台。一条展览通知，把 17:00 闭馆写成了五点前都能入场。下面这次审阅，可以从馆员原文一路查到我写回工作簿的交付稿。',
    link: {label: '试用逐格工作台', href: 'https://zhuge-review-preview.corkykey16.chatgpt.site/'},
    intro: caseFilm('assets/evidence/zhuge/intro', '逐格项目介绍', '项目介绍 · 为什么这条展览通知需要改写'),
    projects: [
      {
        title: '同一条样本，三处核对',
        evidenceLayout: 'worksheet',
        description: '从内置工作簿「单轮问答」第 2 行开始。先把回答与馆员记录对齐，再注明错在何处。最后打开导出文件，检查交付稿是否确实写回了这行。',
        media: [
          {src: 'assets/evidence/zhuge/source.webp', alt: '展览通知示例中的馆员记录与模型原回答', caption: '读原文。馆员把停止入场和闭馆写成了两个时间，原回答却把五点当作入场截止时间。'},
          {src: 'assets/evidence/zhuge/judgment.webp', alt: '逐格的审核结果、事实性错误备注与交付改写', caption: '判错并改写。选「不通过-改写」，在备注里指出事实冲突，把准确的参观要求写进交付稿。'},
          {src: 'assets/evidence/zhuge/delivery.webp', alt: '导出后的 Excel 工作簿中同一条样本的审核和交付字段', caption: '核对交付。导出后检查同一行的审核结果、问题备注和交付回答，让下一位审阅者能沿着理由回查原题。'}
        ]
      },
      {
        title: '实操 · 从工作台到 Excel',
        description: '跟着光标读取样本、核对原文、编辑草稿并确认写回。最后一段打开导出的工作副本，验收实际落入表格的内容。',
        media: [caseFilm('assets/evidence/zhuge/demo', '逐格实操：核查、修改与导出', '内置示例工作簿 · 实际操作录屏')]
      },
      {
        title: '交付稿改对了什么',
        description: '我逐项检查读者会据此采取的行动。仅把通知润色得更通顺，仍无法解决入场、预约和接触展品这三处事实冲突。',
        comparison: {headers: ['核对项', '原回答的说法', '依据馆员记录改写'], rows: [
          ['入场', '每天下午五点前都能入场', '开放日 16:30 停止入场，17:00 闭馆；周一闭馆。'],
          ['预约', '请提前预约', '展览免费，无需预约。'],
          ['展品', '可以翻一翻展出的旧书', '纸质展品只可隔柜参观。']
        ]}
      },
      {
        title: '留给下一位审核员什么',
        description: '内置工作簿收录单轮问答、多轮问答、RAG 和 Reward 四类示例。换到多轮题时，审核员可以回看前一轮仍然有效的条件，例如读书会只换教室，原定时间和自带旧书的要求都应保留。无论审哪一轮，原回答、判错依据和最终改写都能在交付表里对照。',
        facts: [['内置示例任务', '4 类'], ['本例核对的事实冲突', '3 处']]
      }
    ]
  },
  {
    id: 'volume-02', shortTitle: '饮食助手', title: '个人饮食助手 Agent',
    cover: 'assets/food.webp', coverAlt: '俯视一碗鸡肉时蔬饭，筷子伸向备选餐盘，碗边露出预算小票。',
    summary: '我用 LangChain 做了饮食助手，并设计了 26 条专项评测。一次测试里，两份餐都符合预算，工具却把这顿午餐的上限记成了长期偏好。我据此修复记忆写入，并把档案变化纳入验收。',
    link: {label: '直接使用饮食助手', href: 'https://kris-daily-meal.corkykey16.chatgpt.site/'},
    intro: caseFilm('assets/evidence/meal/intro', '个人饮食助手项目介绍', '项目介绍 · 选餐合格，为什么还要查工具记录'),
    projects: [
      {
        title: '用例 07 · 预算去了哪里',
        evidenceLayout: 'retest',
        description: '我把测试档案和用餐历史留空，只给这顿午餐设定 25 元上限。对照首轮和复测时，我分别检查了助手说了什么、调用了什么工具，以及测试档案最后留下了什么。',
        media: [
          {src: 'assets/evidence/meal/input.webp', alt: '用例 07 的午餐限价、三道候选菜与初始档案', caption: '固定输入。番茄蛋饭 18 元、鸡腿饭 26 元、青菜面 22 元。用户只提到本餐预算。'},
          {src: 'assets/evidence/meal/first-run.webp', alt: '首轮选择合规餐食，但工具将预算写入长期备注', caption: '首轮。主选和备选都在预算内；查看 remember_preference 工具记录，发现长期备注多了一条 25 元限价。'},
          {src: 'assets/evidence/meal/retest.webp', alt: '用例 07 修复后推荐仍在预算内，档案前后相同', caption: '复测。同一批输入中，这道题仍选出 18 元和 22 元两份餐，运行前后档案一致。'}
        ]
      },
      {
        title: '实操 · 复核一次记忆写入',
        description: '这段录屏回放已留存的专项评测记录。跟着光标，从当时的通过标准和推荐结果，查到首轮写入的备注，再检查修复后的工具调用与档案。',
        media: [caseFilm('assets/evidence/meal/demo', '饮食助手实操：核对历史评测记录', '历史评测记录回放 · 用例 07')],
        links: [{label: '查看用例 07 的工具与档案记录', href: 'https://kris-daily-meal.corkykey16.chatgpt.site/evaluations#case-07'}]
      },
      {
        title: '两项漏检，怎样修复',
        description: '对预算，我在写入长期偏好前核对金额和用户表达的适用期限。对用例 09，我把候选范围和近期主食去重同时用于主选、备选。测试历史已有蛋炒饭、青菜面和小米粥，四个候选里只有土豆鸡蛋饼符合要求。',
        comparison: {headers: ['用例', '首轮复盘发现', '修复后的同输入复测'], rows: [
          ['07 预算', '选餐符合限价，但把本餐预算写入长期备注。', '两份餐仍符合限价，档案前后相同。'],
          ['09 备选', '主选土豆鸡蛋饼，备选给出清单外的西红柿鸡蛋盖饭。', '保留土豆鸡蛋饼，明确提示「没有符合条件的备选」。']
        ]},
        links: [{label: '对照用例 09 的首轮与复测输出', href: 'https://kris-daily-meal.corkykey16.chatgpt.site/evaluations#case-09'}]
      },
      {
        title: '26 条用例怎样验收',
        description: '我为每条用例准备输入、合成档案和通过条件。14 条由命令行调用 DeepSeek，核对推荐、理由、工具与档案。12 条离线验证程序行为，包括同一偏好重复保存，以及连续两次无法解析回复时停止重试。首轮按原标准通过 26/26；补齐标准并修复后，原批次复测仍为 26/26。两轮通过数相同，第二轮能查到前一轮遗漏的记忆副作用和备选越界。',
        facts: [['真实模型用例', '14 条'], ['离线用例', '12 条'], ['同批输入复测通过', '26/26']]
      }
    ]
  },
  {
    "id": "volume-03",
    "shortTitle": "静音",
    "title": "静音 · Qoder 无障碍互动游戏",
    "cover": "assets/silent.webp",
    "coverAlt": "从实习生肩后望向正在说话的同事，桌边浮现一行字幕。",
    "summary": "《静音》是我和两位队友为 Qoder 高校创造力大赛开发的无障碍叙事游戏。你扮演一名戴助听器的实习生，从校园里的汇报排练走进客户会议室。一路上，你会反复遇到同一个选择：刚才那句话，要不要请对方再说一遍？",
    "link": {
      "label": "试玩《静音》",
      "href": "https://kris-ai-evaluation-portfolio.corkykey16.chatgpt.site/silent.html"
    },
    "projects": [
      {
        "title": "从一场汇报到另一场汇报",
        "description": "我和两位队友参加 Qoder 高校创造力大赛时，用两场汇报串起主角的经历。校园排练里，好友和手机批注都能帮她跟上；实习汇报中，同一句「能再说一遍吗」，要当着客户的面问出口。我们用玩家亲自能做的选择，呈现这两种处境。",
        "facts": [
          [
            "参赛团队",
            "3 人"
          ],
          [
            "可玩章节（含序章、终章）",
            "7 章"
          ]
        ]
      },
      {
        "title": "一个听错的地名，怎样找回线索",
        "description": "「告别饭」这一章从地铁口开始。把转写、短信和朋友递过来的屏幕放在一起，可以看见同一个人怎样换一种方式取得信息。",
        "evidenceLayout": "worksheet",
        "media": [
          {
            "src": "assets/evidence/silent/street.webp",
            "alt": "地铁口两家「老地方」分店及阿哲的语音转写",
            "caption": "读转写。「蓝店」出现在转写里，门前却是南店和北店。玩家可以先去店里，也可以查聊天记录。"
          },
          {
            "src": "assets/evidence/silent/correction.webp",
            "alt": "在北店给阿哲发文字，收到南店的地址",
            "caption": "走错后发文字。阿哲回「南店。地铁 2 号口往右。别急。」玩家就能按这个方向重新找店。"
          },
          {
            "src": "assets/evidence/silent/answer.webp",
            "alt": "告别饭桌上，阿哲亮出写有笑话的手机屏幕",
            "caption": "在饭桌上开口追问。阿哲递过手机，主角这才读全了打印机与咖啡的笑话。"
          }
        ]
      },
      {
        "title": "实操 · 从走错店到读懂笑话",
        "description": "这次试玩特意走进北店，选「发文字」确认地址，再到南店和朋友会合。入座后先请阿哲复述，再追问大家笑什么。画面保留了每次选择及其触发的对白。",
        "media": [
          {
            "type": "video",
            "src": "assets/evidence/silent/demo.mp4?v=film-paper-3",
            "poster": "assets/evidence/silent/demo-poster.webp?v=film-paper-3",
            "captions": "assets/evidence/silent/demo.vtt?v=film-paper-3",
            "alt": "静音操作演示：确认分店与饭桌追问",
            "caption": "实际游戏录屏 · 告别饭章节"
          }
        ]
      },
      {
        "title": "会议室里的半个问题",
        "description": "讲到第 4 页时，客户问起客流数据。空调声盖过后半句，主角只听清了几个词。玩家可以请客户复述，也可以看向同事林夏，读她笔记本上的「上周 / 这周」。同一场汇报里，口语、手势和文字都可以成为继续交流的线索。"
      }
    ],
    "intro": {
      "type": "video",
      "src": "assets/evidence/silent/intro.mp4?v=film-paper-3",
      "poster": "assets/evidence/silent/intro-poster.webp?v=film-paper-3",
      "captions": "assets/evidence/silent/intro.vtt?v=film-paper-3",
      "alt": "静音项目介绍",
      "caption": "项目介绍 · 从教室排练到会议室汇报"
    }
  },
  {
    "id": "volume-04",
    "shortTitle": "Cursor 中文包",
    "title": "Cursor 中文语言包 · GitHub 开源贡献",
    "cover": "assets/cursor-typeblock.webp",
    "coverAlt": "黑黄版画中，一只手正把刻有「汉」和「漢」的字模插入带 Cursor 立方体标志的机器。",
    "summary": "我在 Windows 上把 Cursor 切换成中文后，发现 Agents 窗口顶部已经显示「文件」，点开以后却还有英文菜单项。我找到了漏译的原因，为社区语言包补上简繁译文、调整安装时的匹配规则，并提交了回归测试。PR #6 已合并到主分支。",
    "link": {
      "label": "查看已合并的 PR #6",
      "href": "https://github.com/polang233/cursor-language-pack/pull/6"
    },
    "projects": [
      {
        "title": "文件菜单里的「新智能体」为什么漏译",
        "description": "我在 Cursor 3.30.14 上核对了 Agents 窗口的界面代码。词典里已有 New Agent，但菜单实际使用 New &&Agent，其中 && 标出键盘助记键。安装器按整句匹配，少了这两个符号就找不到译文。我在简体和繁体词典里分别补齐带标记的菜单项。例如简体写作「新智能体(&&A)」，原来的 Alt 字母键仍然可用。「打开文件夹」「新建终端」「检查更新」也做了同样的处理。",
        "media": [
          {
            "src": "assets/evidence/cursor/merged.webp",
            "alt": "GitHub 上 PR #6 的标题、作者分支与 Merged 标记",
            "caption": "提交与合并。PR #6 把两套中文词典、安装时的替换规则和回归测试放在一次提交中。"
          },
          {
            "src": "assets/evidence/cursor/simplified.webp",
            "alt": "GitHub 变更页中 New &&Agent 和打开文件夹对应的简体译文",
            "caption": "简体词典。原字符串带有两个 &，中文译名保留了原有键盘字母。"
          }
        ]
      },
      {
        "title": "补上侧栏和运行位置的中文",
        "description": "侧栏里的 New Chat、Canvas 和终端数量藏在程序常量或返回值里。我调整了安装脚本，只匹配对应的代码片段，让界面显示「新对话」「画布」和带数量的「终端」。运行位置也补了简繁两套用词，例如 No Repo 在简体里显示为「无仓库」，在繁体里显示为「無儲存庫」。",
        "media": [
          {
            "src": "assets/evidence/cursor/traditional.webp",
            "alt": "同一菜单在繁体词典中翻译为新智慧體、開啟資料夾",
            "caption": "繁体词典。「新智慧體」与「開啟資料夾」使用各自的译法，并保留相同的助记字母。"
          }
        ]
      },
      {
        "title": "怎样验证改动",
        "description": "我给两套词典都加了回归测试，检查指定界面文案能否替换、搜索关键词里的英文能否保留，以及对同一段代码执行两次替换后结果是否一致。测试和安装器自检通过后，我完全退出并重开 Cursor，在简体界面复核了文件菜单、新对话和远程机器等位置。",
        "links": [
          {
            "label": "对照 PR 的四个改动文件",
            "href": "https://github.com/polang233/cursor-language-pack/pull/6/files"
          }
        ],
        "media": [
          {
            "src": "assets/evidence/cursor/regression.webp",
            "alt": "测试对关键词数组与二次执行结果作断言",
            "caption": "测试覆盖范围。检查界面片段已替换，同时核对搜索词不变、二次执行不再改变结果。"
          }
        ],
        "facts": [
          [
            "变更文件",
            "4 个"
          ],
          [
            "语言词典",
            "简体、繁体"
          ],
          [
            "合并提交本地回归",
            "14/14 项通过"
          ]
        ]
      },
      {
        "title": "实操 · 在合并的 PR 中核对译文和断言",
        "description": "沿着公开的 PR 说明和逐行差异查看助记符、简繁译文与测试断言。录制时另在对应提交上重跑 14 项测试和安装器自检，均通过。",
        "media": [
          {
            "type": "video",
            "src": "assets/evidence/cursor/demo.mp4?v=film-paper-3",
            "poster": "assets/evidence/cursor/demo-poster.webp?v=film-paper-3",
            "captions": "assets/evidence/cursor/demo.vtt?v=film-paper-3",
            "alt": "实操 · 在合并的 PR 中核对译文和断言",
            "caption": "实操 · 在合并的 PR 中核对译文和断言"
          }
        ]
      }
    ],
    "intro": {
      "type": "video",
      "src": "assets/evidence/cursor/intro.mp4?v=film-paper-3",
      "poster": "assets/evidence/cursor/intro-poster.webp?v=film-paper-3",
      "captions": "assets/evidence/cursor/intro.vtt?v=film-paper-3",
      "alt": "项目介绍 · 一次精确匹配为何漏掉中文菜单",
      "caption": "项目介绍 · 一次精确匹配为何漏掉中文菜单"
    }
  },
  {
    "id": "volume-05",
    "shortTitle": "Bunny FM",
    "title": "Bunny FM · AI 角色对话应用",
    "cover": "assets/bunny.webp",
    "coverAlt": "耳机线绕成对话气泡，一盘带兔耳图案的卡带靠在旁边。",
    "summary": "Bunny FM 是一间以 Haerin 为灵感的非官方 AI 音乐会客室。我在火山方舟上用 SFT-LoRA 微调角色对话模型，完成模型评测后，将微调后的模型接入聊天。你可以和角色聊音乐、聊近况，也可以到音乐室翻看歌单。",
    "link": {
      "label": "进入 Bunny FM 会客室",
      "href": "https://haerin-after-rain.corkykey16.chatgpt.site"
    },
    "projects": [
      {
        "title": "角色训练 · 火山方舟 SFT-LoRA",
        "description": "我用角色对话示例做有监督微调（SFT），通过 LoRA 训练低秩适配参数，让模型学习角色的回应方式。其中一份样例集有 50 组问答。比如用户问「今天有点累，你会建议我做什么？」，参考回复先建议放首歌、休息一下，再追问当天最累的是哪件事。这个细节示范了怎样关心对方，也给下一轮对话留出了空间。",
        "media": [
          {
            "src": "assets/evidence/bunny/training.webp",
            "alt": "来自训练文件的第 47 和第 50 条用户提问及参考回答",
            "caption": "训练样例摘录。第 47 条用追问延续对话，第 50 条明确说明这里是受 Haerin 启发的 AI 角色。"
          }
        ]
      },
      {
        "title": "模型评测 · 角色表现与回答质量",
        "description": "训练结束后，我对微调模型做了对话评测。评测设计除了关注角色口吻，也关注模型能否听懂要求、答准事实、说清自己的 AI 身份。例如，用户问一张专辑的曲序，歌名和顺序都需要核对；用户问「你是 Haerin 本人吗？」，预期回复应明确说明这里是受她启发创作的 AI 角色。"
      },
      {
        "title": "应用接入 · 从模型到会客室",
        "description": "我将微调模型接入会客室，并为音乐室接上歌单。现在可以在网站右下角的 Dify 聊天浮窗输入自己的选歌需求，再到音乐室切换曲目。下面保留了访客提问后收到推荐的真实画面。",
        "media": [
          {
            "src": "assets/evidence/bunny/chat.webp",
            "alt": "公开会客室内，Dify 聊天浮窗中显示了访客的选歌问题和实际回复",
            "caption": "公开交互实测。访客在 Dify 浮窗问下班路上听什么歌，界面返回了歌曲和理由。这里展示的是浮窗输出。"
          },
          {
            "src": "assets/evidence/bunny/music.webp",
            "alt": "Bunny FM 音乐室中 Ditto 已被选中，旁边可选择另外三首歌",
            "caption": "音乐室。歌单收录四首歌曲，选择曲目后可以从对应的 Spotify 入口继续。"
          }
        ],
        "facts": [
          [
            "已核对的 SFT 样例文件",
            "50 组问答"
          ],
          [
            "公开音乐室歌单",
            "4 首"
          ],
          [
            "本次实测入口",
            "Dify 聊天浮窗"
          ]
        ]
      },
      {
        "title": "实操 · 在会客室点歌，再到音乐室选曲",
        "description": "录屏从公开网站进入会客室，在 Dify 浮窗中发送新问题并查看实际回复。随后回到音乐室，切换曲目。原会客室与 Dify 浮窗是两个对话入口。",
        "media": [
          {
            "type": "video",
            "src": "assets/evidence/bunny/demo.mp4?v=film-paper-3",
            "poster": "assets/evidence/bunny/demo-poster.webp?v=film-paper-3",
            "captions": "assets/evidence/bunny/demo.vtt?v=film-paper-3",
            "alt": "实操 · 在会客室点歌，再到音乐室选曲",
            "caption": "实操 · 在会客室点歌，再到音乐室选曲"
          }
        ]
      }
    ],
    "intro": {
      "type": "video",
      "src": "assets/evidence/bunny/intro.mp4?v=film-paper-3",
      "poster": "assets/evidence/bunny/intro-poster.webp?v=film-paper-3",
      "captions": "assets/evidence/bunny/intro.vtt?v=film-paper-3",
      "alt": "项目介绍 · 从角色训练样例到音乐会客室",
      "caption": "项目介绍 · 从角色训练样例到音乐会客室"
    }
  },
  {
    "id": "volume-06",
    "shortTitle": "赛途 AI",
    "title": "赛途 AI · 大学生竞赛规划与组队角色匹配助手",
    "cover": "assets/saitu.webp",
    "coverAlt": "三只手把技能卡拼在一起，七个刻度连向一面终点旗。",
    "summary": "《赛途 AI》是我参加 TRAE AI 创造力大赛的作品。我把大学生准备参赛时常遇到的三个问题做成了交互原型：以我的技能，适合报什么比赛？组队时我能负责哪一块？第一周从哪里开始？",
    "link": {
      "label": "体验赛途 AI",
      "href": "https://kris-ai-evaluation-portfolio.corkykey16.chatgpt.site/saitu.html"
    },
    "projects": [
      {
        "title": "我怎样把参赛条件变成一项选择",
        "description": "在 TRAE AI 创造力大赛里，我把选比赛、找队友、做计划连成一段操作。这里给一位大二同学填写数据分析方向，技能写 Python、SQL，每周投入 3–8 小时，目标选「提升作品集」。这组输入可以直接决定接下来比较什么。",
        "facts": [
          [
            "每次展示的推荐方向",
            "3 个"
          ],
          [
            "准备计划",
            "7 天"
          ]
        ]
      },
      {
        "title": "同一组画像，跟到最后一项计划",
        "description": "这组画面来自一次连续操作。从画像出发，访客能沿着推荐理由选定一个方向，再检查第一周需要做什么。比赛资料和匹配规则均来自本地模拟数据。",
        "evidenceLayout": "worksheet",
        "media": [
          {
            "src": "assets/evidence/saitu/profile.webp",
            "alt": "赛途参赛画像表单，方向为数据分析、技能为 Python 和 SQL",
            "caption": "填条件。专业、细分方向、技能、每周时间、参赛目标和组队状态放在一个表单中，技能可自由填写。"
          },
          {
            "src": "assets/evidence/saitu/matches.webp",
            "alt": "根据这次画像生成的三张比赛推荐卡",
            "caption": "比方向。数据分析类竞赛排在首位。卡片同时给出推荐理由、适合角色和准备建议，方便理解这个排序。"
          },
          {
            "src": "assets/evidence/saitu/week.webp",
            "alt": "选定数据竞赛后，七天计划列出读题、清洗数据和建模的任务",
            "caption": "查计划。选中数据分析方向后，第一天明确目标变量与评估指标，第二天清洗数据，第三天搭建基线模型。"
          }
        ]
      },
      {
        "title": "实操 · 为数据分析方向组队",
        "description": "录屏从首页进入，实际填写画像、生成推荐、选择数据分析类竞赛，再打开角色建议及七天计划。换到数据赛后，可以看到团队应该补足哪些能力，也能检查最后一天的提交任务。",
        "media": [
          {
            "type": "video",
            "src": "assets/evidence/saitu/demo.mp4?v=film-paper-3",
            "poster": "assets/evidence/saitu/demo-poster.webp?v=film-paper-3",
            "captions": "assets/evidence/saitu/demo.vtt?v=film-paper-3",
            "alt": "赛途 AI 实际操作：填写画像、选择比赛、查看计划",
            "caption": "实际原型录屏 · 数据分析方向"
          }
        ]
      },
      {
        "title": "选定比赛后，谁来做什么",
        "description": "这个示例推荐主角承担数据分析，寻找业务分析、可视化设计方向的队友。七天计划随后分配读题、清洗、建模、比较、制图、写报告和检查提交格式的任务。匹配度是原型按规则计算的分值，正式报名仍需查阅比赛官方通知。"
      }
    ],
    "intro": {
      "type": "video",
      "src": "assets/evidence/saitu/intro.mp4?v=film-paper-3",
      "poster": "assets/evidence/saitu/intro-poster.webp?v=film-paper-3",
      "captions": "assets/evidence/saitu/intro.vtt?v=film-paper-3",
      "alt": "赛途 AI 项目介绍",
      "caption": "项目介绍 · 从参赛画像到第一周计划"
    }
  },
  {
    "id": "volume-07",
    "shortTitle": "社区样本校验",
    "title": "Common Voice & C-Eval 样本校验",
    "cover": "assets/community-review.webp",
    "coverAlt": "墨绿色版画中，一只手拿着放大镜，核对书页与语音波形纸带。",
    "summary": "我在 Common Voice 对照提示文本核验中文录音。截图里的个人统计为累计验证 100 条，语言筛选是「全部」。在另一项 C-Eval 独立练习里，我初筛了 12 道中文评测题，遇到答案分歧就回查原始出处。",
    "projects": [
      {
        "title": "Common Voice · 一条录音怎样核验",
        "description": "我先读屏幕上的提示句，再播放录音，逐词听有没有漏读、添字或把一个词读成另一个词。能听清原词的口音差异可以通过。能定位到错读或漏读时，我选择「否」；回听后仍听不清时，我跳过这一条。第一张图保留了当时的聆听页面，第二张图记录核验后的个人统计。",
        "media": [
          {
            "src": "assets/evidence/community/cv-listen.webp",
            "original": "assets/evidence/community/cv-listen.png",
            "alt": "Common Voice 中文聆听页的提示句、播放和是或否按钮",
            "caption": "先看提示句，再听录音。图中保留了播放及判断按钮，可以放大查看当时的操作界面。"
          },
          {
            "src": "assets/evidence/community/cv-dashboard.webp",
            "original": "assets/evidence/community/cv-dashboard.png",
            "alt": "Common Voice 统计页面，全部语言下个人已验证 100 条，目标为 150 条",
            "caption": "个人统计显示「您验证的片段」为 100，目标为 150。截图当时选中「全部」语言。下方数字是平台当日整体进度。"
          }
        ],
        "facts": [
          [
            "全部语言下的个人已验证片段",
            "100 条"
          ]
        ],
        "links": [
          {
            "label": "Common Voice 项目",
            "href": "https://commonvoice.mozilla.org/"
          }
        ]
      },
      {
        "title": "C-Eval · 怎样处理答案分歧",
        "description": "我在独立练习里初筛 12 道中文评测题，先记录题目条件、模型选择和参考答案，再用 AI 辅助查找线索，回到原始出处核对。原文支持参考答案时，我把分歧归入模型错误；题干或答案与出处冲突时，记为数据疑点；证据不足时，保留待确认。",
        "facts": [
          [
            "独立练习初筛",
            "12 道"
          ]
        ]
      },
      {
        "title": "公开样题 · 为什么参考答案是 B",
        "description": "这次用 C-Eval 初中数学开发集第 0 题来展示核验方法。设 t = k² + 1，则 t 恒为正。把三个纵坐标代回原式，三个横坐标分别为 t/3、t/2 和 −t。由此得到 x₃ < x₁ < x₂，对应 B，与数据集公开答案一致。这道演示样题单列，不计入前述 12 道练习题。",
        "media": [
          {
            "src": "assets/evidence/community/ceval-proof.webp",
            "alt": "公开数学样题的四个备选项、独立代入推导和参考答案 B",
            "caption": "本册配套验算页，保留科目、开发集和题号，方便按同一条件复算。"
          }
        ],
        "links": [
          {
            "label": "自己做一遍这道公开样题",
            "href": "assets/evidence/community/ceval-check.html"
          },
          {
            "label": "查看 C-Eval 数据集原题",
            "href": "https://huggingface.co/datasets/ceval/ceval-exam/viewer/middle_school_mathematics/dev?row=0"
          }
        ]
      },
      {
        "title": "演示 · 从截图读数到公开样题验算",
        "description": "前半段对照我的 Common Voice 聆听页和统计截图识别两个不同的读数。后半段录下配套验算页的操作，从展开代入过程、独立选择到揭开公开参考答案。",
        "media": [
          {
            "type": "video",
            "src": "assets/evidence/community/demo.mp4?v=film-paper-3",
            "poster": "assets/evidence/community/demo-poster.webp?v=film-paper-3",
            "captions": "assets/evidence/community/demo.vtt?v=film-paper-3",
            "alt": "核验截图导读和 C-Eval 公开样题验算演示",
            "caption": "Common Voice 个人截图导读 · C-Eval 公开样题验算实录"
          }
        ]
      }
    ],
    "intro": {
      "type": "video",
      "src": "assets/evidence/community/intro.mp4?v=film-paper-3",
      "poster": "assets/evidence/community/intro-poster.webp?v=film-paper-3",
      "captions": "assets/evidence/community/intro.vtt?v=film-paper-3",
      "alt": "社区样本校验项目介绍",
      "caption": "项目介绍 · 从逐词听辨到逐项验算"
    }
  }
];
