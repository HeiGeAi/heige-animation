// scenes/suanli_c.js: 第三幕（L23–L31）— 下半场训练之问 × 字节朱文佳公开大实话 × Seed-OSS国产卡预训练 × 200T与1000T筛100T精炼厂
(() => {
  const N = window.SUANLI;
  const { G, VX, K, shot, AT, A, sfx,
    heige, model, ppl, prop, bubble,
    burst, riseSparks, orbitSparks, dataStream,
    seg01, sm, lerp, tagUI, slam, stamp,
    worldScreen, worldVideo, holoBoard,
    SEED, AMBER, WARM, ICE, DUSK, NIGHT, DAY, GOLDEN } = N;

  // S20 · 半场转折：推理跑通了，那从零“训练”新模型，国产卡顶得住吗？
  const S20 = A('你以为这就完了'), T_INF = AT('让训好的AI陪大家聊天干活'), T_TRAIN = AT('从零训练一个新模型'), S21 = A('结果刚过两天');
  shot(S20, S21, {
    day: DUSK, fog: [50, 165], kicks: [[S20 + .15, .6]],
    keys: [
      K(S20, [140.0, G + 3.8, 93.8], [140.0, G + 3.2, 84.5], 58),
      K(T_TRAIN, [140.0, G + 3.6, 92.4], [140.0, G + 3.1, 84.5], 56),
    ],
    lights: () => VX.light(140, G + 6, 84, ICE, 14, 1.35),
    act: t => {
      heige(137.4, G + 1, 86.4, { ...feel('thinking', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '这顶多算上半场！' });
      ppl(142.6, G + 1, 86.4, '路人', 'talk', t, { flip: true, tag: '担心：从零训新模型顶得住吗？', tagCol: '#FF7B73' });
    },
    ui: (c, t) => {
      tagUI(c, '下半场核心追问 · 推理成本跑通了 从零研发新基座行不行？', 1, '#FFD43B');
      holoBoard(c, 960, 290, 920, 215, '大模型算力上下半场对照', '核心概念', '#FFD43B', [
        ['上半场“推理”：线上大模型日常响应服务 → DeepSeek 已跑通商用性价比 ✓', t >= T_INF ? '#FFD43B' : '#FAF6EE', 'rgba(255,212,59,.14)'],
        ['下半场“基座研发”：从零研发全新一代大模型 → 国产算力卡能顶得住吗？', t >= T_TRAIN ? '#72C9FE' : '#9CA8C4', t >= T_TRAIN ? 'rgba(114,201,254,.16)' : null],
      ]);
    },
  });
  sfx(S20 + .1, 'ring', -10);

  // S21 · 12 月 3 号：字节 Seed 团队管理层朱文佳头一回公开讲了两个大实话！（央视走进字节豆包实拍 + 澎湃首屏）
  const T_ZHU = AT('朱文佳'), T_TRUTH = AT('两个大实话'), S22 = A('头一件事');
  shot(S21, S22, {
    day: NIGHT, fog: [48, 165], kicks: [[T_TRUTH, .8]],
    keys: [
      K(S21, [141.0, G + 3.9, 94.4], [141.0, G + 3.4, 84.5], 60),
      K(T_ZHU, [141.0, G + 3.8, 93.0], [141.0, G + 3.3, 84.5], 58),
    ],
    lights: () => VX.light(141, G + 8, 84, WARM, 16, 1.45),
    act: t => {
      ppl(141.0, G + 1, 86.6, '高管', 'talk', t, { tag: '字节 Seed 管理层 · 朱文佳', tagCol: '#FFD43B' });
      model('doubao', 144.6, G + 1, 86.8, 'proud', t, { k: .023, flip: true, tag: '首次公开内部路线' });
      heige(137.4, G + 1, 86.8, { ...feel('surprised', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '12月3号罕见发声！' });
    },
    ui: (c, t) => {
      tagUI(c, '12 月 3 号 · 字节 Seed 管理层首次公开分享技术路线', 1, '#72C9FE');
      worldVideo(c, t, S21 + .1, S22 - .08, {
        key: 'v09b_cctv_bytedance',
        offset: 0,
        x: 525, y: 385, w: 820,
        border: '#72C9FE',
        badge: '央视焦点访谈',
        title: '走进字节跳动大模型团队内部 · 词元调用破百亿万级',
      });
      worldScreen(c, t, T_ZHU - .2, S22 - .08, {
        key: 's08_paper_head',
        x: 1465, y: 405, w: 560, maxH: 520,
        border: '#FFD43B',
        badge: '澎湃新闻报道',
        title: '字节跳动技术交流现场 · 朱文佳公开分享',
      });
    },
  });
  sfx(S21 + .1, 'toast', -9); sfx(T_TRUTH, 'ding', -9);

  // S22 · 头一件事：Seed-OSS 预训练早就在国产卡上跑完了，后面还要训更大的新模型！
  const T_PRE = AT('预训练早就在国产卡上跑完了'), T_BIGGER = AT('训更大的新模型'), S23 = A('另一件事');
  shot(S22, S23, {
    day: GOLDEN, fog: [52, 170], kicks: [[T_PRE, .85], [T_BIGGER, .85]],
    keys: [
      K(S22, [140.5, G + 3.8, 94.0], [140.5, G + 3.2, 84.5], 58),
      K(T_BIGGER, [140.5, G + 3.7, 92.6], [140.5, G + 3.2, 84.5], 56),
    ],
    lights: () => VX.light(141, G + 7, 84, WARM, 16, 1.5),
    act: t => {
      model('doubao', 139.2, G + 1, 86.6, 'excited', t, { k: .024, flip: true, tag: 'Seed-OSS 国产卡预训练跑通！' });
      heige(136.0, G + 1, 86.8, { ...feel('excited', onTwos(t)), view: 'q', poseR: 'cheer' }, { tag: '还要训更大模型！' });
      prop(137.6, G + 3.6 + Math.sin(t * 5) * .12, 86.2, 'gpuDom', { k: .040 });
      if (t >= T_PRE) riseSparks(t, 141.0, G + 2.5, 80.0, 8.5, 7.0, [255, 212, 59], 22, 1.5, .08);
    },
    ui: (c, t) => {
      tagUI(c, '大实话 #1 · 开源模型 Seed-OSS 预训练已在国产卡跑完 还要训更大模型', 1, '#FFD43B');
      worldScreen(c, t, S22 + .1, S23 - .08, {
        key: 's07_cls',
        x: 525, y: 275, w: 840, maxH: 260,
        border: '#FF5A5A',
        badge: '科创板日报电报',
        title: '快讯：未来将尝试用国产卡训练更大规模模型',
      });
      worldScreen(c, t, T_PRE - .4, S23 - .08, {
        key: 's09_seed_oss',
        x: 1435, y: 475, w: 720, maxH: 600,
        border: '#FFD43B',
        badge: '朱文佳演讲原文',
        title: '▌国产卡上的探索：2025年开源的 Seed-OSS 在国产卡完成预训练',
      });
    },
  });
  sfx(T_PRE, 'powerup', -8); sfx(T_BIGGER, 'levelup', -8);

  // S23 & S24 · 另一件事：200T 训练数据一半靠 AI 自己生成！筛 100T 好数据得先跑推理生成 1000T（十里挑一）！
  const T_200T = AT('快到200T了'), T_HALFGEN = AT('靠上一代AI自己生成出来的'), T_SIFT = A('想筛出100T能用的好数据'), T_1000T = AT('足足生成出1000T的内容'), T_10TO1 = AT('十个里面挑一个'), S25 = A('你看明白没有');
  shot(S23, T_SIFT, {
    day: NIGHT, fog: [48, 165], kicks: [[T_200T, .7], [T_HALFGEN, .75]],
    keys: [
      K(S23, [138.0, G + 3.9, 93.8], [138.0, G + 3.2, 83.5], 58),
      K(T_HALFGEN, [138.5, G + 3.8, 92.4], [138.5, G + 3.1, 83.5], 56),
    ],
    lights: () => VX.light(137, G + 6, 82, ICE, 15, 1.4),
    act: t => {
      model('gpt', 130.0, G + 8, 81.5, 'proud', t, { k: .024, tag: '上一代大模型：后台狂跑推理生数据' });
      for (let i = 0; i < 5; i++) {
        const u = ((t * .7 + i * .2) % 1);
        prop(lerp(132.5, 143.0, u), G + 3.0, 81.5, 'ore', { k: .028 });
      }
      heige(140.8, G + 1, 86.5, { ...feel('surprised', onTwos(t)), view: 'q', flip: true, poseL: 'point' }, { tag: '200T 里至少一半是 AI 生成！' });
    },
    ui: (c, t) => {
      tagUI(c, '大实话 #2 · 海外顶尖大厂近 200T 训练数据 至少一半是合成数据', 1, '#72C9FE');
      worldVideo(c, t, S23 + .1, T_SIFT - .06, {
        key: 'v09b_cctv_bytedance',
        offset: 1.5,
        x: 525, y: 465, w: 860,
        border: '#72C9FE',
        badge: '央视实拍研发一线',
        title: '大模型研发后台：海量词元调用持续生成高密度数据',
      });
      if (t >= T_200T) stamp(c, t, T_200T, '200T 数据一半靠 AI 自产！', 1435, 290, '#FFD43B', T_SIFT - T_200T);
    },
  });
  sfx(T_200T, 'magic', -9);

  shot(T_SIFT, S25, {
    day: NIGHT, fog: [48, 165], kicks: [[T_1000T, .85], [T_10TO1, .95]],
    keys: [
      K(T_SIFT, [139.0, G + 3.9, 93.8], [140.0, G + 3.1, 83.5], 58),
      K(T_10TO1, [140.0, G + 3.8, 92.2], [141.0, G + 3.0, 83.5], 56),
    ],
    lights: () => VX.light(141, G + 6, 82, WARM, 15, 1.45),
    act: t => {
      for (let i = 0; i < 6; i++) {
        const u = ((t * .9 + i * .16) % 1);
        prop(lerp(131.0, 142.0, u), G + 3.0, 81.5, 'ore', { k: .026 });
      }
      prop(145.5, G + 5.2 + Math.sin(t * 5) * .12, 81.5, 'ingot', { k: .044 });
      orbitSparks(t, 145.5, G + 5.2, 81.5, 1.1, [255, 212, 59], 7, 3.8, .08);
      model('doubao', 143.6, G + 1, 86.5, 'determined', t, { k: .024, flip: true, tag: '1000T 筛出 100T！' });
    },
    ui: (c, t) => {
      tagUI(c, '十里挑一高门槛 · 筛出 100T 好数据 要先跑推理生成 1000T 内容！', 1, '#FFD43B');
      worldScreen(c, t, T_SIFT + .08, S25 - .08, {
        key: 's10_1000t',
        x: 680, y: 492, w: 780, maxH: 640,
        border: '#FFD43B',
        badge: '朱文佳演讲原话',
        title: '合成 100T 训练数据 实际需要 1000T 总推理生成量',
        boxes: [
          [0.04, 0.56, 0.92, 0.24, T_1000T - .2],
        ],
      });
      if (t >= T_10TO1) stamp(c, t, T_10TO1, '十个里面挑一个！', 1500, 290, '#FF5A5A', S25 - T_10TO1 + .08);
    },
  });
  sfx(T_1000T, 'cart', -9); sfx(T_10TO1, 'anvil_use', -8);

  // S25 · 点破玄机：谁能便宜跑推理，谁就能低成本造出海量数据喂养下一代大模型！
  const T_CHEAPDATA = AT('低成本造出海量数据'), T_NEXTGEN = AT('下一代更强的大模型'), S26 = A('而且哪怕算力再吃紧');
  shot(S25, S26, {
    day: GOLDEN, fog: [54, 175], kicks: [[T_CHEAPDATA, .8], [T_NEXTGEN, .85]],
    keys: [
      K(S25, [140.5, G + 3.8, 94.5], [140.5, G + 3.0, 84.5], 60),
      K(T_NEXTGEN, [140.5, G + 3.7, 93.0], [140.5, G + 3.0, 84.5], 58),
    ],
    lights: () => VX.light(140.5, G + 8, 84, WARM, 16, 1.5),
    act: t => {
      heige(136.8, G + 1, 86.8, { ...feel('proud', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '打通推理＝打通下一代数据！' });
      model('deepseek', 140.5, G + 1, 86.5, 'happy', t, { k: .024, tag: '低成本推理引擎' });
      model('doubao', 144.2, G + 1, 86.8, 'excited', t, { k: .024, flip: true, tag: '喂养下一代基座模型' });
      dataStream(t, 132, G + 3.5, 82, 141, G + 12.0, 75, [255, 212, 59], 24);
    },
    ui: (c, t) => {
      tagUI(c, '深层联动 · 推理成本打下来 等于打通下一代大模型的数据命脉', 1, '#FFD43B');
      if (t >= T_CHEAPDATA) slam(c, t, T_CHEAPDATA, '便宜推理 ＝ 海量高质量训练数据！', 195, 72, '#FFD43B', S26 - T_CHEAPDATA);
    },
  });
  sfx(T_CHEAPDATA, 'enchant', -8);
})();
