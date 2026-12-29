/* ==========================================================================
   李帅 · AIGC 创作作品集数据清单
   全部采用相对于 D:\学校作业\AIGC\index.html 的本地路径，双击即可离线放映
   ========================================================================== */
(function (global) {
  "use strict";

  var FILMS = [
    {
      id: "tailor-shop",
      index: "01",
      title: "《老街裁缝铺》",
      enTitle: "THE OLD STREET TAILOR SHOP",
      category: "剧情短片",
      duration: "03:10",
      spec: "1080p · 30 fps · 27 镜单元",
      date: "2026.12",
      poster: "assets/posters/tailor-cover.jpg",
      summary: "微雨江南老街深处，母亲周素芬在深夜一灯如豆下，将珍藏多年的白衬衫改裁为女儿林晓次日面试的新衣——以克制素雅的影像语言讲述母女间无声的爱与成长。",
      highlights: [
        "完整三幕结构（微雨生隙 → 深夜裁衣 → 晨光启程），共 27 个镜头单元与时间码分镜表",
        "冷灰雨景与深夜暖黄台灯、雨后暖金晨光形成完整视觉情绪弧线",
        "剪刀咔嚓、划粉沙沙、老式缝纫机哒哒与蒸汽嘶嘶等写实物理音效精准同步"
      ],
      tags: ["城市人文短片", "三幕剧分镜", "角色一致性", "物理音效设计"],
      tools: "Nano Banana 1K 关键图 · Veo 3.1 锁首帧 · 完整分镜台账 · 答辩 PPT",
      videos: [
        { label: "最终完整成片 (03:10)", src: "期末/李帅小组期末作业（老街裁缝）.mp4" }
      ],
      stills: [
        { src: "assets/posters/tailor-cover.jpg", caption: "S01 · 江南老街微雨中的裁缝铺暖灯" },
        { src: "期末/shot_01.jpg", caption: "关键镜头 01 · 老木工作台与材质光影" },
        { src: "期末/shot_02.jpg", caption: "关键镜头 02 · 手工工艺近景构图" },
        { src: "期末/shot_03.jpg", caption: "关键镜头 03 · 角色神态与自然侧光" },
        { src: "期末/shot_04.jpg", caption: "关键镜头 04 · 细节与情绪推进" },
        { src: "期末/shot_05.jpg", caption: "关键镜头 05 · 深夜专注劳作氛围" },
        { src: "期末/shot_06.jpg", caption: "关键镜头 06 · 晨光收束定格" }
      ]
    },
    {
      id: "bamboo-paddle",
      index: "02",
      title: "《泥凳上的竹拍》",
      enTitle: "THE BAMBOO PADDLE ON THE CLAY BENCH",
      category: "非遗纪录",
      duration: "03:07",
      spec: "1080p · 25 fps · 28 镜全流程",
      date: "2026.12",
      poster: "assets/posters/bamboo-cover.jpg",
      summary: "聚焦国家级非物质文化遗产「宜兴紫砂陶制作技艺」，以物件线串起老竹拍子、清水牛角明针与无釉深紫圆壶从老泥凳到当代茶桌的生命史。",
      highlights: [
        "附完整一手考据包（E1–E7）、三版剧本迭代记录、M01–M28 提示词台账与质检核验图",
        "双主角（沈建国、林晓）1K 锚点定妆锁定，全程保持极高人物与器物一致性",
        "播出级 -16 LUFS 响度标准化、侧链闪避钢琴配乐与提前 50ms 真实物理音效"
      ],
      tags: ["宜兴紫砂非遗", "28镜关键帧", "一手考据", "-16 LUFS 混音"],
      tools: "Google Flow (Nano Banana 3 + Veo 3.1 Lite) · Mixkit 物理录音 · Edge Neural 旁白",
      videos: [
        { label: "主提交带配乐成片 (03:07)", src: "非遗短片/01_最终成片与字幕/泥凳上的竹拍_最终带配乐成片_1080p25.mp4" },
        { label: "无配乐干声版 (03:07)", src: "非遗短片/01_最终成片与字幕/备选版本/泥凳上的竹拍_Tim节奏无配乐版_1080p25.mp4" },
        { label: "舒缓纪录片版 (03:32)", src: "非遗短片/01_最终成片与字幕/备选版本/泥凳上的竹拍_舒缓纪录片版_1080p25.mp4" }
      ],
      stills: [
        { src: "非遗短片/03_人物与关键图资产/characters/char_A_沈建国.jpg", caption: "人物锚点 A · 紫砂老师傅沈建国" },
        { src: "非遗短片/03_人物与关键图资产/characters/char_B_林晓.jpg", caption: "人物锚点 B · 青年传承者林晓" },
        { src: "非遗短片/03_人物与关键图资产/keyframes/M01.jpg", caption: "M01 · 丁蜀镇清晨工坊开场" },
        { src: "非遗短片/03_人物与关键图资产/keyframes/M06.jpg", caption: "M06 · 泥凳手工拍打成型" },
        { src: "非遗短片/03_人物与关键图资产/keyframes/M12.jpg", caption: "M12 · 牛角明针精细推光" },
        { src: "非遗短片/03_人物与关键图资产/keyframes/M18.jpg", caption: "M18 · 紫砂壶身器型细节" },
        { src: "非遗短片/03_人物与关键图资产/keyframes/M25.jpg", caption: "M25 · 当代茶桌注水冲泡" },
        { src: "非遗短片/04_声音素材与质检留痕/qa_reports/final_verify_sheet.png", caption: "最终成片六点抽帧质检核验单" }
      ]
    },
    {
      id: "summer-breeze",
      index: "03",
      title: "《夏天的风》AI 翻唱治愈 MV",
      enTitle: "SUMMER BREEZE · AI MUSIC VIDEO",
      category: "AI MV",
      duration: "01:59",
      spec: "1080p · 24 fps · 15 镜实拍风",
      date: "2026.12",
      poster: "assets/posters/mv-cover.jpg",
      summary: "日系 35mm 实拍电影感青春治愈 MV：从午后斑驳绿荫、冰镇橘子汽水与薄荷绿单车出发，在 01:28 全鼓点副歌爆发瞬间精准踩点金色河堤逆光奔跑。",
      highlights: [
        "12 个角色镜头 100% 锁定主角外貌与白衬衫+鹅黄背心+牛仔短裙穿搭锚点",
        "音频采用 AI 翻唱定制人声，副歌节拍与 V09 奔跑、V10 掷纸飞机精准卡点",
        "完整四段式日系胶片光影过渡：午后青绿 → 黄金河堤 → 橘粉晚霞 → 粉紫暮色"
      ],
      tags: ["35mm 日系电影感", "AI 翻唱音乐", "精准卡点剪辑", "首帧锁定"],
      tools: "AI 翻唱音频生成 · 角色锚点提示词工程 · Veo 3.1 Lite · 双版本时间轴编排",
      videos: [
        { label: "AI 翻唱人声同步歌词版 (01:59)", src: "mv/夏天的风_AI翻唱版MV_1080p.mp4" }
      ],
      audio: {
        label: "《夏天的风》AI 翻唱原声带 (MP3)",
        src: "mv/ai音乐.mp3"
      },
      stills: [
        { src: "mv/角色图.jpg", caption: "MV 主角定妆锚点参考图（100% 穿搭锁定）" },
        { src: "assets/posters/mv-cover.jpg", caption: "V09 高潮主镜 · 金色逆光河堤迎风奔跑" }
      ]
    },
    {
      id: "dyson-ad",
      index: "04",
      title: "Dyson Supersonic 商业广告",
      enTitle: "DYSON SUPERSONIC · 38S COMMERCIAL",
      category: "商业广告",
      duration: "00:38",
      spec: "1080p · 24 fps · 商业精剪",
      date: "2026.12",
      poster: "assets/posters/ad-endcard.jpg",
      summary: "38 秒高端工业美学商业产品广告片：以丝绸气流动力学意象引出强劲精准风道，最终以 45° 悬停产品与磁吸风嘴 Endcard 完成极简品牌落版。",
      highlights: [
        "多段独立生成镜头通过 Premiere Pro XML 工程精密组接，节奏干脆利落",
        "融合流体织物视觉隐喻与高质感暗灰/玫红工业产品渲染",
        "配套 45° 独立 Endcard 落版与 4 段原始镜头拆解留痕，便于复盘对比"
      ],
      tags: ["3C 商业广告", "气流视觉隐喻", "45° 产品落版", "Premiere XML"],
      tools: "AIGC 商业镜头生成 · Adobe Premiere Pro XML 精剪 · 品牌落版合成",
      videos: [
        { label: "38秒最终商业广告成片", src: "广告/商业广告.mp4" },
        { label: "45° 品牌落版 Endcard", src: "广告/Dyson-Supersonic-Endcard-45deg.mp4" },
        { label: "分镜片段 01", src: "广告/01.mp4" },
        { label: "分镜片段 1-2", src: "广告/1-2.mp4" },
        { label: "分镜片段 4-5", src: "广告/4-5.mp4" }
      ],
      stills: [
        { src: "assets/posters/ad-endcard.jpg", caption: "Dyson Supersonic 45° 产品与风嘴落版" },
        { src: "assets/posters/ad-cover.jpg", caption: "丝绸流体动力学视觉隐喻画面" }
      ]
    }
  ];

  var GALLERY = [
    { src: "杂乱/正视图.png", title: "古风青年道士 · 正视图", sub: "角色三视图设定（配套 3D 模型 道士.glb）", group: "角色设定", lightMat: true },
    { src: "杂乱/左视图.png", title: "古风青年道士 · 左视图", sub: "服饰层次与拂尘道具结构规范", group: "角色设定", lightMat: true },
    { src: "杂乱/后视图.png", title: "古风青年道士 · 后视图", sub: "发髻与背部长袍褶皱设定", group: "角色设定", lightMat: true },
    { src: "mv/角色图.jpg", title: "《夏天的风》女主锚点图", sub: "12 镜头一致性定妆基准", group: "角色设定", lightMat: false },
    { src: "非遗短片/03_人物与关键图资产/characters/char_A_沈建国.jpg", title: "紫砂匠人 · 沈建国", sub: "非遗短片人物 A 1K 角色卡", group: "角色设定", lightMat: false },
    { src: "非遗短片/03_人物与关键图资产/characters/char_B_林晓.jpg", title: "青年传承者 · 林晓", sub: "非遗短片人物 B 1K 角色卡", group: "角色设定", lightMat: false },

    { src: "杂乱/素体.png", title: "原创卡通 IP · 基础素体", sub: "角色比例与轮廓定型", group: "潮玩换装", lightMat: true },
    { src: "杂乱/时装1.jpg", title: "潮玩 IP 时装 · Look 01", sub: "机能夹克与做旧工装牛仔", group: "潮玩换装", lightMat: true },
    { src: "杂乱/时装2.jpg", title: "潮玩 IP 时装 · Look 02", sub: "街头潮流穿搭探索", group: "潮玩换装", lightMat: true },
    { src: "杂乱/时装3.jpg", title: "潮玩 IP 时装 · Look 03", sub: "日常叠穿造型方案", group: "潮玩换装", lightMat: true },
    { src: "杂乱/时装4.jpg", title: "潮玩 IP 时装 · Look 04", sub: "风格化服饰配色测试", group: "潮玩换装", lightMat: true },
    { src: "杂乱/时装5.jpg", title: "潮玩 IP 时装 · Look 05", sub: "完整系列视觉延伸", group: "潮玩换装", lightMat: true },

    { src: "杂乱/1.png", title: "F1 赛车字形剪切海报 01", sub: "矢量数字遮罩 + AIGC 视觉合成", group: "平面实验", lightMat: true },
    { src: "杂乱/2.png", title: "图形视觉合成实验 02", sub: "PSD 分层精修作品", group: "平面实验", lightMat: true },
    { src: "杂乱/3.png", title: "图形视觉合成实验 03", sub: "AIGC 创意视觉探索", group: "平面实验", lightMat: true },
    { src: "杂乱/file_000000002984822fa34c5a9ccd39ad39.png", title: "虚拟角色概念 · 阿岚 01", sub: "角色气质与光影测试（配套 PSD）", group: "平面实验", lightMat: false },
    { src: "杂乱/file_000000006d4481f89bfe4ad19239a704.png", title: "虚拟角色概念 · 阿岚 02", sub: "多姿态视觉延展", group: "平面实验", lightMat: false },
    { src: "杂乱/file_00000000abe481f5bfb68f8ba37b4567.png", title: "虚拟角色概念 · 阿岚 03", sub: "细节刻画与材质呈现", group: "平面实验", lightMat: false },
    { src: "非遗短片/03_人物与关键图资产/keyframes/M08.jpg", title: "非遗关键帧 · M08", sub: "1K 实拍质感关键帧", group: "关键帧精选", lightMat: false },
    { src: "非遗短片/03_人物与关键图资产/keyframes/M15.jpg", title: "非遗关键帧 · M15", sub: "自然光影与器物细节", group: "关键帧精选", lightMat: false }
  ];

  global.PortfolioData = {
    films: FILMS,
    gallery: GALLERY
  };
})(window);
