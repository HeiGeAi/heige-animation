// scenes/suanli_b.js: 第二幕（L13–L21）— DeepInfer免费开源 × 学霸拍解题步骤 × 首付vs电费散热240度电 × 西部风光冷凉优势 × 黄底结论锤#1
(() => {
  const N = window.SUANLI;
  const { G, VX, K, shot, AT, A, sfx, flash,
    heige, model, ppl, prop, bubble,
    burst, riseSparks, ringPulse, dataStream,
    seg01, sm, lerp, tagUI, slam, stamp,
    worldScreen, worldVideo, yellowHammer, holoBoard,
    FORGE, VALLEY, AMBER, WARM, ALARM, ICE, DUSK, NIGHT, DAY, GOLDEN } = N;

  // S11 · 更狠的操作：DeepInfer 国产卡生产级推理代码免费开源！
  const S11 = A('更狠的操作还在后面'), T_OPEN = AT('免费开源了'), S12 = A('以前别的公司买了国产卡');
  shot(S11, S12, {
    day: NIGHT, fog: [48, 165], kicks: [[T_OPEN, .95]],
    keys: [
      K(S11, [145.5, G + 4.4, 54.5], [146.0, G + 4.8, FORGE.wallZ], 58),
      K(T_OPEN, [146.0, G + 4.2, 52.8], [146.0, G + 4.6, FORGE.wallZ], 55),
    ],
    lights: () => VX.light(146, G + 6, 42, WARM, 15, 1.45),
    act: t => {
      heige(138.8, G + 1, 46.5, { ...feel('excited', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '更狠的操作来了！' });
      model('deepseek', 152.8, G + 1, 46.2, 'proud', t, { k: .025, flip: true, tag: 'Apache 2.0 免费开源' });
      prop(146.0, G + 3.6 + Math.sin(t * 5) * .14, 44.5, 'scroll', { k: .042 });
      if (t >= T_OPEN) {
        burst(t, T_OPEN, 146.0, G + 3.6, 44.5, [255, 212, 59], 28);
        riseSparks(t, 146.0, G + 2.5, 44.5, 7.0, 5.5, [255, 212, 59], 20, 1.3, .08);
      }
    },
    ui: (c, t) => {
      tagUI(c, '开源王炸 · DeepInfer 国产算力生产级推理代码免费公开', 1, '#FFD43B');
      worldScreen(c, t, S11 + .15, S12 - .08, {
        key: 's03_deepinfer',
        x: 960, y: 485, w: 860, maxH: 620,
        beamFrom: [152.8, G + 2.6, 46.2],
        border: '#FFD43B',
        badge: '官方开源仓库',
        title: 'DeepInfer 开源仓库更新日志 · 核心算子与通信内存全套优化',
      });
      if (t >= T_OPEN) stamp(c, t, T_OPEN, '直接免费开源！', 1480, 215, '#FFD43B', S12 - T_OPEN + .08);
    },
  });
  sfx(S11 + .1, 'chest', -9); sfx(T_OPEN, 'enchant', -8);

  // S12 · 以前工程师头发薅秃了也调不利索 -> 学霸把解题步骤往桌上一拍！
  const T_BALD = AT('头发薅秃了'), T_DESK = A('现在顶尖大厂直接把优化方案'), T_COPY = AT('直接拿去用'), S14 = A('可能有人还是想不通');
  shot(S12, T_DESK, {
    day: DUSK, fog: [46, 155], kicks: [[T_BALD, .65]],
    keys: [
      K(S12, [134.0, G + 3.6, 50.8], [133.5, G + 2.5, 42.5], 52),
      K(T_BALD, [133.6, G + 3.3, 49.4], [133.5, G + 2.4, 42.5], 49),
    ],
    lights: () => VX.light(133.5, G + 4, 44, ALARM, 11, 1.3),
    act: t => {
      ppl(133.5, G + 1, 44.5, '工程师', 'panic', t, { shake: true, tag: '以前：底层软件没人会调 薅秃头！', tagCol: '#FF7B73' });
      bubble(133.5, G + 3.1, 44.5, '驱动算子全踩坑 跑不利索啊！', t, S12 + .2, T_DESK);
    },
    ui: (c, t) => {
      tagUI(c, '过去最大痛点 · 卡买回来了 软件底层调不利索', 1, '#FF5A5A');
    },
  });
  sfx(T_BALD, 'scratch', -9);

  shot(T_DESK, S14, {
    day: GOLDEN, fog: [50, 170], kicks: [[AT('往桌上一拍'), 1.05]],
    keys: [
      K(T_DESK, [146.0, G + 3.8, 55.2], [146.0, G + 3.6, 44.5], 60),
      K(T_COPY, [146.0, G + 3.7, 53.8], [146.0, G + 3.5, 44.5], 58),
    ],
    lights: () => VX.light(146, G + 6, 44, WARM, 15, 1.45),
    act: t => {
      model('deepseek', 146.0, G + 1, 48.2, 'proud', t, { k: .024, tag: 'DeepSeek 开源：直接公开核心优化代码！' });
      ppl(142.6, G + 1, 48.4, '工程师', 'cheer', t, { tag: '全行业直接复用！少走弯路！', tagCol: '#FFD43B' });
      heige(149.4, G + 1, 48.4, { ...feel('happy', onTwos(t)), view: 'q', flip: true, poseL: 'point' }, { tag: '不用摸黑踩坑了' });
      prop(146.0, G + 3.4, 47.8, 'scroll', { k: .038 });
      if (t >= AT('往桌上一拍')) burst(t, AT('往桌上一拍'), 146.0, G + 3.2, 47.8, [255, 212, 59], 24);
    },
    ui: (c, t) => {
      tagUI(c, '行业破局 · 头部团队把系统级优化路径直接摊开给全行业', 1, '#FFD43B');
      worldVideo(c, t, T_DESK + .1, S14 - .08, {
        key: 'v04_cctv_goldhall',
        x: 505, y: 375, w: 800,
        border: '#72C9FE',
        badge: '央视今日亚洲',
        title: '专家解读：以算法和系统工程弥补单卡短板',
      });
      worldScreen(c, t, T_COPY - .2, S14 - .08, {
        key: 's04_sys',
        x: 1415, y: 380, w: 780, maxH: 470,
        border: '#FFD43B',
        badge: '产业深度拆解',
        title: '单卡追不平，系统可收窄：首次给出生产实跑追赶路径',
      });
    },
  });
  sfx(AT('往桌上一拍'), 'thud', -7); sfx(T_COPY, 'toast', -9);

  // S14 · 老板视角算总成本：为什么单张卡少挣反而划算？
  const S15 = A('兄弟，开公司做生意');
  shot(S14, S15, {
    day: DUSK, fog: [50, 165],
    keys: [
      K(S14, [66.5, G + 4.0, 92.8], [66.5, G + 2.8, 83.5], 56),
      K(S15, [66.5, G + 3.8, 91.2], [66.5, G + 2.6, 83.5], 54),
    ],
    lights: () => VX.light(66.5, G + 5, 85, WARM, 12, 1.3),
    act: t => {
      heige(63.8, G + 1, 84.8, { ...feel('thinking', onTwos(t)), view: 'q', poseR: 'chin' }, { tag: '单卡有差距 凭啥反而划算？' });
      ppl(69.2, G + 1, 84.8, '老板', 'talk', t, { flip: true, tag: '算总成本的老板' });
      prop(66.5, G + 2.8 + Math.sin(t * 4) * .08, 84.2, 'scales', { k: .042 });
    },
    ui: (c, t) => {
      tagUI(c, '关键追问 · 单卡性能有差距 为什么算总成本反而划算？', 1, '#FFD43B');
    },
  });
  sfx(S14 + .1, 'chat', -10);

  // S15 · 买卡顶多算首付！电费 + 散热费（央视《焦点访谈》单机柜一天240度电实拍）+ 百卡运维拆机实拍
  const T_DOWN = AT('顶多算个首付'), T_HOLE = AT('烧钱的无底洞'), T_OPS = A('还有上百张卡连在一起的运维费'), S17 = A('咱们国内的电费和散热成本');
  shot(S15, T_OPS, {
    day: NIGHT, fog: [46, 160], kicks: [[T_DOWN, .7], [T_HOLE, .95]],
    keys: [
      K(S15, [60.5, G + 4.4, 90.8], [60.5, G + 3.2, 79.0], 58),
      K(T_HOLE, [60.5, G + 4.1, 89.2], [60.5, G + 3.4, 79.0], 56),
    ],
    lights: () => VX.light(60.5, G + 5, 80, ALARM, 14, 1.45),
    act: t => {
      heige(65.2, G + 1, 83.8, { ...feel('determined', onTwos(t)), view: 'q', flip: true, poseL: 'point' }, { tag: '买卡只是首付！' });
      prop(63.0, G + 2.2, 83.2, 'coin', { k: .028 });
      if (t >= T_HOLE) {
        prop(59.0, G + 4.2 + Math.sin(t * 7) * .15, 80.5, 'bolt', { k: .044 });
        prop(61.4, G + 4.2 - Math.sin(t * 7) * .15, 80.5, 'snow', { k: .040 });
        riseSparks(t, 60.2, G + 2.0, 79.5, 6.0, 5.5, [255, 110, 80], 20, 1.5, .08);
      }
    },
    ui: (c, t) => {
      tagUI(c, '商业成本真相 · 硬件采购只是首付 电费与散热才是长期吞金兽', 1, '#FF9F43');
      worldVideo(c, t, S15 + .15, T_OPS - .06, {
        key: 'v06_cctv_240kwh',
        x: 545, y: 475, w: 920,
        border: '#FF9F43',
        badge: '央视焦点访谈',
        title: '实拍智算机房：单台普通机柜满载一天耗电 240 度＋制冷耗电',
      });
      holoBoard(c, 1455, 455, 760, 265, '数据中心全周期烧钱清单', '老板视角', '#FFD43B', [
        ['① 买卡硬件费：一次性投入（顶多算个首付）', '#FAF6EE', 'rgba(255,212,59,.12)'],
        ['② 24小时电费：单机柜日耗数百度电 无底洞！', t >= AT('电费') ? '#FF7B73' : '#9CA8C4', t >= AT('电费') ? 'rgba(255,90,90,.18)' : null],
        ['③ 机房散热制冷：高功率芯片时刻降温烧大钱！', t >= AT('机房散热费') ? '#FF7B73' : '#9CA8C4', t >= AT('机房散热费') ? 'rgba(255,90,90,.18)' : null],
      ]);
    },
  });
  sfx(T_DOWN, 'coin', -9); sfx(T_HOLE, 'sizzle', -8);

  // S16 · 上百张卡连在一起的运维费（第一财经 1080p 8卡液冷模组与高速互联拆机实拍）
  shot(T_OPS, S17, {
    day: NIGHT, fog: [48, 160], kicks: [[T_OPS + .15, .7]],
    keys: [
      K(T_OPS, [62.0, G + 4.2, 90.0], [62.0, G + 3.0, 79.5], 56),
      K(S17, [63.5, G + 4.2, 89.5], [63.0, G + 3.0, 79.5], 56),
    ],
    lights: () => VX.light(62, G + 6, 81, WARM, 13, 1.35),
    act: t => {
      ppl(66.2, G + 1, 83.6, '工程师', 'talk', t, { flip: true, tag: '百卡集群互联与液冷运维' });
      heige(69.2, G + 1, 84.2, { ...feel('determined', onTwos(t)), view: 'q', flip: true, poseL: 'point' }, { tag: '伺候百卡更是无底洞！' });
    },
    ui: (c, t) => {
      tagUI(c, '集群运维成本 · 上百张算力卡高速互联与液冷维护', 1, '#FFD43B');
      worldVideo(c, t, T_OPS + .06, S17 - .06, {
        key: 'v05_yicai_blade',
        x: 560, y: 475, w: 940,
        border: '#FFD43B',
        badge: '第一财经拆机实拍',
        title: '高密服务器内部拆解：多卡模组液冷散热与高速同步互联',
      });
    },
  });
  sfx(T_OPS + .1, 'armor', -9);

  // S17 · 国内电费散热便宜一大截 + 国产卡采购价低（央视乌兰察布风光冷凉航拍 + 117.9元成本拆解图）
  const T_DRAG = A('以前是软件拖后腿'), T_OPT = A('现在DeepSeek把软件优化跑通了'), T_ADV = AT('成本优势一下就发挥出来了'), S20 = A('你以为这就完了');
  shot(S17, T_DRAG, {
    day: DAY, fog: [58, 185], kicks: [[AT('便宜一大截'), .7]],
    keys: [
      K(S17, [76.5, G + 6.8, 94.0], [77.5, G + 5.2, 75.0], 62),
      K(T_DRAG, [78.5, G + 6.4, 91.5], [78.0, G + 5.0, 75.0], 60),
    ],
    lights: () => VX.light(78, G + 8, 78, ICE, 16, 1.4),
    act: t => {
      heige(74.2, G + 1, 84.8, { ...feel('happy', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '国内电费散热＋硬件采购双低！' });
      model('deepseek', 81.6, G + 1, 84.8, 'happy', t, { k: .024, flip: true, tag: '本土基建家底' });
      dataStream(t, 71, G + 2.0, 78, 84, G + 2.0, 83, [255, 212, 59], 18);
    },
    ui: (c, t) => {
      tagUI(c, '本土硬核家底 · 西部绿电与天然冷凉散热成本大幅低于海外', 1, '#72C9FE');
      worldVideo(c, t, S17 + .1, T_DRAG - .08, {
        key: 'v08_cctv_west',
        x: 525, y: 470, w: 870,
        border: '#72C9FE',
        badge: '央视今日亚洲航拍',
        title: '乌兰察布：风能、光能与冷凉气候造就低成本算力高地',
      });
      worldScreen(c, t, AT('采购价也低得多') - .3, T_DRAG - .08, {
        key: 's05_cost',
        x: 1425, y: 485, w: 810, maxH: 560,
        border: '#FFD43B',
        badge: '成本结构拆解',
        title: '117.9 vs 318.1：硬件采购与电费散热全周期成本拆解',
      });
    },
  });
  sfx(S17 + .1, 'whoosh', -9);

  // S18 · 以前软件拖后腿：卡买回来光吃电不干活
  shot(T_DRAG, T_OPT, {
    day: DUSK, fog: [48, 160], kicks: [[AT('光吃电'), .65]],
    keys: [
      K(T_DRAG, [63.0, G + 4.2, 90.5], [62.0, G + 3.0, 79.5], 56),
      K(T_OPT, [64.0, G + 4.0, 89.2], [62.5, G + 3.0, 79.5], 54),
    ],
    lights: () => VX.light(62, G + 5, 80, ALARM, 12, 1.3),
    act: t => {
      ppl(65.6, G + 1, 83.8, '老板', 'angry', t, { flip: true, tag: '以前软件拉胯：光吃电干不出活！', tagCol: '#FF7B73' });
      prop(61.5, G + 3.5 + Math.sin(t * 6) * .12, 81.0, 'bolt', { k: .040 });
    },
    ui: (c, t) => {
      tagUI(c, '过去卡脖子根源 · 软件拖后腿 把省下的电费全白白耗光了', 1, '#FF5A5A');
      worldVideo(c, t, T_DRAG + .08, T_OPT - .08, {
        key: 'v07_cctv_power',
        x: 545, y: 475, w: 900,
        border: '#FF5A5A',
        badge: '央视焦点访谈',
        title: '高能耗挑战：软件效率跟不上就会空耗巨量电力',
      });
    },
  });
  sfx(AT('光吃电'), 'glitch', -9);

  // S19 · 软件优化跑通 -> 黑哥黄满屏结论重锤 #1
  shot(T_OPT, S20, {
    day: GOLDEN, fog: [54, 175], kicks: [[T_ADV, 1.05]],
    keys: [
      K(T_OPT, [74.0, G + 4.6, 92.5], [75.0, G + 3.4, 80.0], 58),
      K(T_ADV, [75.0, G + 4.4, 90.5], [75.5, G + 3.4, 80.0], 56),
    ],
    lights: () => VX.light(75, G + 6, 82, WARM, 16, 1.5),
    act: t => {
      heige(72.2, G + 1, 84.5, { ...feel('proud', onTwos(t)), view: 'q', poseR: 'cheer' }, { tag: '软件跑通 全盘皆活！' });
      model('deepseek', 78.0, G + 1, 84.5, 'excited', t, { k: .025, flip: true, tag: '释放本土成本优势' });
      riseSparks(t, 75.0, G + 2.0, 82.0, 8.0, 5.5, [255, 212, 59], 22, 1.4, .08);
    },
    ui: (c, t) => {
      if (t < AT('便宜电费配上便宜硬件') - .06) {
        tagUI(c, '关键拐点 · DeepSeek 把国产卡软件优化彻底跑通', 1, '#FFD43B');
        slam(c, t, T_OPT + .08, '软件窗户纸捅破了！', 205, 86, '#FFD43B', 1.8);
      } else {
        yellowHammer(c, t, AT('便宜电费配上便宜硬件') - .06, S20 - .08,
          '商业真相 01 · 别光盯单卡参数',
          '便宜电费散热 ＋ 开源软件优化',
          '本土总成本优势彻底发挥出来了！');
      }
    },
  });
  flash(AT('便宜电费配上便宜硬件'), '#FFD43B', .40, .20);
  sfx(T_OPT + .1, 'powerup', -8); sfx(AT('便宜电费配上便宜硬件'), 'anvil', -6);
})();
