// scenes/buquan_b.js: 第二幕（B10–B18C，16 镜）— 比奇城像素稻草人 × 00后10岁代码面板 × 脱敏群聊 × 1:25–2:01 八镜高密度动态图形重制
(() => {
  const N = window.BUQUAN;
  const { G, VX, K, CK, shot, AT, A, sfx, CHAPTERS,
    heige, ppl, scarecrow, prop, bubble, label,
    burst, riseSparks, dataStream, fireflies,
    seg01, sm, lerp, tagUI, slam, stamp, chapterBanner,
    worldScreen, worldSign, terminalIDE, vsSplitCard, journeyMap, pipelineChecklist, flipAlchemyCard,
    warmBokeh, skyBeams, AMBER, WARM, SUN, ALARM, ICE, DUSK, NIGHT, GOLDEN } = N;

  const bob = (t, f = 5.5, h = .045) => -Math.abs(Math.sin(t * f)) * h;

  const S10  = A('先跟你说个前阵子的事');
  const S11  = A('那天群里大家聊起');
  const S12  = A('群里好几个朋友当场破防');
  const S13A = A('我当时在群里回了句');
  const S13B = A('人家已经能做项目了');
  const S14  = A('这怎么比啊');
  const S15A = A('我自己就是个例子');
  const S15B = A('那时候我不懂技术');
  // 1:25 - 2:01（85.24s - 121.44s）拆分为 8 个高聚焦、强视觉对应的独立镜头！
  const S16A = A('论写代码的硬底子');
  const S16B = A('早几年我也很焦虑啊');
  const S17A = A('可后来拐弯做起AI科普');
  const S17B = A('我要是那种10岁');
  const S17C = A('你打开一个满屏英文的新工具');
  const S18A = A('恰恰因为我当年绕了那么多弯路');
  const S18B = A('所以我现在讲出来的东西');
  const S18C = A('当初最担心的短板');
  const S19  = A('更打脸的');

  CHAPTERS.push([S10, '01 · 绕弯路的人']);

  // B10 · 第 01 章扉页：俯瞰左传奇比奇古城门 vs 右冰蓝代码摩天塔
  shot(S10, S11, {
    day: GOLDEN, fog: [54, 175],
    focus: [108.0, G + 3, 42.0], layout: 'center',
    keys: [
      K(S10, [108.0, G + 8.0, 60.0], [108.0, G + 3.4, 40.0], 60),
      K(S11, [110.5, G + 6.2, 56.5], [111.0, G + 3.6, 40.0], 56),
    ],
    lights: () => {
      VX.light(99, G + 5, 42, WARM, 14, 1.4);
      VX.light(119, G + 9, 41, ICE, 15, 1.4);
    },
    act: t => {
      scarecrow(99.8, G + 1, 43.2, 0, false);
      fireflies(t, 100, G + 2.5, 44, 6, 4, 6, [255, 212, 120], 22);
      dataStream(t, 119, G + 2, 40, 119, G + 14, 38, [114, 201, 254], 18);
    },
    ui: (c, t) => {
      chapterBanner(c, t, S10 + .04, S11 - .04, 'CHAPTER 01', '比奇城里的稻草人', '有些东西是天生的 · 过好自己的生活就好', '#FFD43B');
    },
  });
  sfx(S10 + .08, 'whoosh', -12);

  // B11 · 00 后技术天才：主角精准锁焦左三分线 + 右侧 10 岁手搓项目实时 IDE 面板
  const T_10Y = AT('10岁就开始');
  shot(S11, S12, {
    day: NIGHT, fog: [48, 165], kicks: [[T_10Y, .65]],
    focus: [118.6, G + 1, 44.2], layout: 'splitR',
    keys: [
      CK(S11, 118.6, G + 1, 44.2, { d: 5.8, bias: .44, elev: .66, fov: 52 }),
      CK(S12, 118.6, G + 1, 44.2, { d: 5.4, bias: .44, elev: .62, fov: 50 }),
    ],
    lights: () => VX.light(119, G + 6, 44, ICE, 16, 1.55),
    act: t => {
      ppl(118.6, G + 1, 44.2, '天才', 'cheer', t, { tag: '00 后天才 · 10 岁', tagCol: '#72C9FE', dy: bob(t, 6, .05) });
      prop(117.1, G + 2.4 + Math.sin(t * 5) * .08, 44.5, 'laptop', { k: .036 });
      prop(120.1, G + 2.8 + Math.cos(t * 5) * .08, 44.5, 'star', { k: .032 });
      dataStream(t, 118.6, G + 2.6, 44.0, 119.0, G + 12.0, 39.0, [114, 201, 254], 20);
    },
    ui: (c, t) => {
      tagUI(c, '别人家的 10 岁 · 手写代码独立搓项目', 1, '#72C9FE');
      terminalIDE(c, t, S11 + .08, S12 - .06, {
        x: 1335, y: 492, w: 910, h: 510, border: '#72C9FE',
        title: 'prodigy_agent_core · main.ts (Age: 10)', status: '1,420 Commits',
        lines: [
          { at: S11 + .12, text: '// Author: 00后技术少年 (10 岁独立手写实现)', col: '#72C9FE', bold: true },
          { at: S11 + .40, text: 'export class AutonomousAgentKernel {', col: '#FFD43B' },
          { at: T_10Y - .15, text: '  async compileGraph(ast: TensorNode[]) { ... }', col: '#FAF6EE' },
          { at: T_10Y + .25, text: '  // 从零手搓底层推理与前端完整闭环项目', col: '#B8B0D8' },
          { at: T_10Y + .60, text: '[BUILD PASS] 48/48 modules · GitHub Stars +2,400', col: '#FFD43B', hi: 'rgba(114,201,254,.15)', bold: true },
        ],
      });
    },
  });
  sfx(T_10Y, 'powerup', -12);

  // B12 · 群友当场破防：两位群友稳锁左三分线 + 右侧图 2 脱敏群聊真图
  const T_FAIL = AT('活得太失败了');
  shot(S12, S13A, {
    day: DUSK, fog: [48, 160], kicks: [[S12 + .18, .60]],
    focus: [108.0, G + 1, 46.2], layout: 'splitR',
    keys: [
      CK(S12,  108.0, G + 1, 46.2, { d: 6.8, bias: .44, elev: .68, fov: 53 }),
      CK(S13A, 108.0, G + 1, 46.2, { d: 6.4, bias: .44, elev: .64, fov: 52 }),
    ],
    lights: () => VX.light(108, G + 5, 47, ALARM, 13, 1.35),
    act: t => {
      ppl(107.2, G + 1, 46.2, '群友', 'panic', t, { shake: true, tag: '羡慕哭了！', tagCol: '#FF7B73' });
      ppl(108.9, G + 1, 46.2, '上班族', 'shock', t, { flip: true, tag: '活得好失败...', tagCol: '#FF7B73' });
    },
    ui: (c, t) => {
      tagUI(c, '真实群聊现场 · 看到 10 岁天才 大家当场破防', 1, '#FF7B73');
      worldScreen(c, t, S12 + .10, S13A - .05, {
        key: 'm02_groupchat',
        x: 1350, y: 490, w: 740, maxH: 650,
        border: '#FF7B73',
        badge: '真实群聊',
        title: 'cc 封号 codex 降智难民营 · 群友破防瞬间',
        boxes: [
          [.08, .12, .24, .32, S12 + .45, '#FF5A5A'],
        ],
      });
      if (t >= T_FAIL) stamp(c, t, T_FAIL, '当场破防！', 430, 235, '#FF5A5A', S13A - T_FAIL + .1);
    },
  });
  sfx(S12 + .15, 'toast', -11);

  // B13A · 名场面！比奇城门正中锁焦：10 岁黑哥挥木剑狂砍高辨识度像素稻草人 + 复古传奇血条 HUD
  const T_STRAW = AT('砍稻草人');
  shot(S13A, S13B, {
    day: GOLDEN, fog: [54, 175], kicks: [[T_STRAW, .85], [T_STRAW + .70, .65]],
    focus: [98.4, G + 1, 43.2], layout: 'center',
    keys: [
      CK(S13A,    98.4, G + 1, 43.2, { d: 6.2, bias: 0, elev: .68, fov: 53 }),
      CK(T_STRAW, 98.4, G + 1, 43.2, { d: 5.5, bias: 0, elev: .60, fov: 50 }),
    ],
    lights: () => {
      VX.light(98.5, G + 5, 44, WARM, 15, 1.5);
      VX.light(99.0, G + 6, 38, SUN, 13, 1.35);
    },
    act: t => {
      const swing = Math.sin(t * 12) > 0;
      heige(97.0, G + 1, 43.2, { ...feel('excited', onTwos(t)), view: 'q', poseR: swing ? 'up' : 'point' }, { tag: '10 岁的黑哥 · Lv.1', dy: bob(t, 8, .06) });
      prop(98.1 + (swing ? .24 : -.06), G + 2.3 + (swing ? .26 : 0), 43.3, 'sword', { k: .038 });
      const hitAge = t >= T_STRAW ? Math.min(t - T_STRAW, t >= T_STRAW + .70 ? t - (T_STRAW + .70) : 99) : 0;
      scarecrow(99.8, G + 1, 43.2, hitAge, '比奇城稻草人 Lv.1');
      if (t >= T_STRAW - .15) {
        burst(t, T_STRAW, 99.6, G + 2.6, 43.2, [255, 212, 59], 22);
        burst(t, T_STRAW + .70, 99.6, G + 2.6, 43.2, [255, 168, 76], 18);
        label(99.8, G + 3.4, 43.2, 'HP -1  经验 +2', 30, '#FFD43B', t, T_STRAW, S13B);
      }
    },
    ui: (c, t) => {
      tagUI(c, '我的 10 岁 · 传奇比奇城门外挥木剑砍稻草人', 1, '#FFD43B');
      worldSign(c, 99.0, G + 6.2, 36.5, '传 奇 · 比 奇 城', '新手村郊外练级区', '#FFD43B', 360);
      if (t >= T_STRAW) slam(c, t, T_STRAW, '10 岁还在比奇城砍稻草人！', 185, 72, '#FFD43B', S13B - T_STRAW + .08);
    },
  });
  sfx(T_STRAW, 'hit', -10); sfx(T_STRAW + .70, 'hit', -11);

  // B13B · “人家已经能做项目了”：双栏暴击反差卡
  shot(S13B, S14, {
    day: GOLDEN, fog: [54, 175],
    focus: [98.4, G + 1, 43.2], layout: 'splitR',
    keys: [
      CK(S13B, 98.0, G + 1, 43.5, { d: 5.8, bias: .44, elev: .64, fov: 52 }),
      CK(S14,  98.0, G + 1, 43.5, { d: 5.6, bias: .44, elev: .62, fov: 51 }),
    ],
    lights: () => VX.light(98.5, G + 5, 44, WARM, 14, 1.45),
    act: t => {
      heige(97.2, G + 1, 43.5, { ...feel('laugh', onTwos(t)), view: 'q', poseR: 'scratch' }, { tag: '这咋比啊？' });
      scarecrow(99.4, G + 1, 43.3, 0, false);
    },
    ui: (c, t) => {
      tagUI(c, '跨代暴击 · 同样是 10 岁的童年', 1, '#FFD43B');
      vsSplitCard(c, t, S13B + .02, S14 - .03, {
        x: 1325, y: 492, w: 960, h: 490, border: '#FFD43B',
        badge: '童年对比', title: '我的 10 岁 vs 00 后天才的 10 岁',
        rightAt: S13B + .10,
        left: {
          col: '#FF9F43', head: '我的 10 岁',
          rows: ['地点：传奇 · 比奇城郊外', '武器：新手乌木剑一把', '成就：追着稻草人狂砍 +2 经验'],
          foot: '纯纯快乐小学生',
        },
        right: {
          col: '#72C9FE', head: '人家现在的 10 岁',
          rows: ['地点：IDE + GitHub 仓库', '武器：全栈代码 + 大模型 API', '成就：独立手搓完整可运行项目'],
          foot: '出厂自带架构师天赋',
        },
      });
    },
  });
  sfx(S13B + .08, 'pop', -12);

  // B14 · 图 2 真实群聊截图（黑哥锁焦左三分线，右侧高亮黑哥群里三句大实话）
  const T_BORN = AT('有些东西就是天生的'), T_LIFE = AT('过好自己的生活就好');
  shot(S14, S15A, {
    day: GOLDEN, fog: [52, 170],
    focus: [100.5, G + 1, 45.8], layout: 'splitR',
    keys: [
      CK(S14,  100.5, G + 1, 45.8, { d: 5.6, bias: .45, elev: .62, fov: 52 }),
      CK(S15A, 100.5, G + 1, 45.8, { d: 5.3, bias: .45, elev: .58, fov: 50 }),
    ],
    lights: () => VX.light(101, G + 5, 46, SUN, 15, 1.45),
    act: t => {
      heige(100.5, G + 1, 45.8, { ...feel('happy', onTwos(t)), view: 'q', poseR: 'waveA' }, { tag: '过好自己的生活就好' });
      fireflies(t, 101, G + 2.2, 45, 6, 4, 5, [255, 218, 128], 24);
    },
    ui: (c, t) => {
      warmBokeh(c, t, .20);
      tagUI(c, '黑哥群里原话 · 不能比 过好自己的生活就好', 1, '#FFD43B');
      worldScreen(c, t, S14 + .06, S15A - .06, {
        key: 'm02_groupchat',
        x: 1345, y: 490, w: 740, maxH: 655,
        beamFrom: [100.5, G + 2.3, 45.8],
        border: '#FFD43B',
        badge: '黑哥原话',
        title: 'cc 封号 codex 降智难民营 · 三句实在话',
        boxes: [
          [.79, .46, .19, .09, S14 + .20, '#FFD43B'],
          [.60, .68, .38, .19, T_BORN - .1, '#FFD43B'],
        ],
      });
      if (t >= T_LIFE) stamp(c, t, T_LIFE, '过好自己的生活就好', 430, 240, '#FFD43B', S15A - T_LIFE + .1);
    },
  });
  sfx(T_LIFE, 'chime', -11);

  // B15A · 我自己就是个例子：非科班出身 → 早年干实体店 → 干电商（左跟拍黑哥 + 右人生轨迹地图上半程）
  const T_SHOP = AT('干过实体店'), T_EC = AT('干过电商');
  shot(S15A, S15B, {
    day: DUSK, fog: [54, 175],
    focus: [101.5, G + 1, 51.4], layout: 'splitR',
    keys: [
      CK(S15A, 98.5,  G + 1, 51.4, { d: 5.8, bias: .44, elev: .64, fov: 52 }),
      CK(S15B, 105.0, G + 1, 51.4, { d: 5.8, bias: .44, elev: .64, fov: 52 }),
    ],
    lights: () => VX.light(102, G + 5, 52, WARM, 16, 1.45),
    act: t => {
      const hx = lerp(98.5, 105.0, seg01(t, S15A, S15B));
      heige(hx, G + 1, 51.4, { ...feel('neutral', onTwos(t)), view: 'side', walk: hx * 1.1 }, { tag: '非科班出身 · 一路摸索' });
      prop(99.2, G + 2.5 + Math.sin(t * 4) * .07, 49.5, 'shop', { k: .038 });
      prop(105.2, G + 2.5 + Math.cos(t * 4) * .07, 49.5, 'box', { k: .038 });
    },
    ui: (c, t) => {
      tagUI(c, '真实来路（上） · 非科班出身 早年干实体店与电商', 1, '#FFD43B');
      journeyMap(c, t, S15A + .06, S15B - .04, {
        x: 1325, y: 492, w: 960, h: 500, border: '#FFD43B',
        badge: '非科班履历', title: '完全不是标准程序员的起点',
        nodes: [
          { nx: .12, ny: .64, at: S15A + .12, icon: '01', label: '非计算机科班', sub: '零代码底子起步', col: '#72C9FE' },
          { nx: .50, ny: .34, at: T_SHOP - .15, icon: '02', label: '开过线下实体店', sub: '守店看铺摸爬滚打', col: '#FFD43B', above: true },
          { nx: .88, ny: .62, at: T_EC - .15,   icon: '03', label: '折腾过电商卖货', sub: '选品发货样样自己干', col: '#FF9F43' },
        ],
        foot: '那时候别说大模型，连代码都没正经写过',
      });
    },
  });
  sfx(T_SHOP, 'pop', -13); sfx(T_EC, 'pop', -13);

  // B15B · 那时候不懂技术，最早做自媒体做的还是宇宙科普（彻底避开灯柱遮挡 + 4站完整地图点亮）
  const T_COS = AT('宇宙科普');
  shot(S15B, S16A, {
    day: DUSK, fog: [54, 175],
    focus: [108.5, G + 1, 51.4], layout: 'splitR',
    keys: [
      CK(S15B, 106.5, G + 1, 51.4, { d: 5.6, bias: .44, elev: .62, fov: 51 }),
      CK(S16A, 109.2, G + 1, 51.4, { d: 5.4, bias: .44, elev: .60, fov: 50 }),
    ],
    lights: () => VX.light(108, G + 5, 52, WARM, 16, 1.45),
    act: t => {
      const hx = lerp(106.5, 109.2, sm(seg01(t, S15B, S16A)));
      heige(hx, G + 1, 51.4, { ...feel('happy', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '最早自媒体：讲宇宙科普' });
      prop(110.5, G + 2.5 + Math.sin(t * 3.6) * .08, 50.8, 'scope', { k: .040 });
      fireflies(t, 109, G + 2.4, 51, 5, 4, 4, [132, 192, 255], 20);
    },
    ui: (c, t) => {
      tagUI(c, '真实来路（下） · 不懂技术 自媒体第一站讲的是宇宙星空', 1, '#72C9FE');
      journeyMap(c, t, S15B + .04, S16A - .05, {
        x: 1325, y: 492, w: 960, h: 500, border: '#72C9FE',
        badge: '跨界转折', title: '从线下生意跨进自媒体的第一站',
        nodes: [
          { nx: .12, ny: .60, at: S15B + .05, icon: '01', label: '实体店 · 电商', sub: '早年商业实战', col: '#FF9F43' },
          { nx: .50, ny: .34, at: S15B + .35, icon: '02', label: '当时不懂写代码', sub: '纯技术门外汉', col: '#B8B0D8', above: true },
          { nx: .88, ny: .58, at: T_COS - .20, icon: '★', label: '最早讲宇宙科普', sub: '仰望星空的科普号', col: '#72C9FE' },
        ],
        foot: '一路全是跨界拐弯，没有一步按程序员剧本走',
      });
    },
  });
  sfx(T_COS, 'magic', -12);

  // ========================================================================= 1:25–2:01 核心重制区（8 镜高密度精准锁焦 + 定制动态图形）

  // B16A (1:25.2–1:29.2) · 论写代码的硬底子，我真比不过那些科班出身的大神
  shot(S16A, S16B, {
    day: NIGHT, fog: [48, 162],
    focus: [115.0, G + 1, 45.8], layout: 'splitR',
    keys: [
      CK(S16A, 115.0, G + 1, 45.8, { d: 6.8, bias: .44, elev: .66, fov: 53 }),
      CK(S16B, 115.0, G + 1, 45.8, { d: 6.5, bias: .44, elev: .64, fov: 52 }),
    ],
    lights: () => {
      VX.light(117, G + 5, 45, ICE, 14, 1.45);
      VX.light(113, G + 4, 47, WARM, 11, 1.3);
    },
    act: t => {
      heige(114.1, G + 1, 46.0, { ...feel('neutral', onTwos(t)), view: 'q', poseR: 'low' }, { tag: '我：半路实战派' });
      ppl(115.9, G + 1, 45.7, '天才', 'neutral', t, { flip: true, tag: '科班大神', tagCol: '#72C9FE' });
    },
    ui: (c, t) => {
      tagUI(c, '坦诚认账 · 论纯写代码的底层硬功底', 1, '#72C9FE');
      vsSplitCard(c, t, S16A + .05, S16B - .05, {
        x: 1325, y: 492, w: 960, h: 510, border: '#72C9FE',
        badge: '硬底子对比', title: '科班技术大神 vs 半路出家的我',
        rightAt: S16A + .35,
        left: {
          col: '#72C9FE', head: '科班出身技术大神',
          rows: ['计算机系科班 · 算法功底深厚', '编译原理 / 操作系统信手拈来', '手写底层框架如呼吸般自然'],
          foot: '纯技术天花板，真比不过',
        },
        right: {
          col: '#FFD43B', head: '半路出家的我',
          rows: ['非科班出身 · 零基础后补课', '遇到报错一样得满世界查资料', '靠真实业务场景一点点试出来'],
          foot: '硬拼底层代码确实处于下风',
        },
      });
    },
  });
  sfx(S16A + .12, 'whoosh', -13);

  // B16B (1:29.2–1:35.8) · 早几年我也很焦虑：半路出家 / 不够专业 / 野路子民科（3 张心魔警示牌逐拍砸入！）
  const T_HALF = AT('半路出家'), T_UNPRO = AT('不够专业'), T_WILD = AT('野路子民科');
  shot(S16B, S17A, {
    day: NIGHT, fog: [44, 155], kicks: [[T_HALF, .50], [T_UNPRO, .50], [T_WILD, .70]],
    focus: [113.5, G + 1, 46.5], layout: 'splitR',
    keys: [
      CK(S16B,   113.5, G + 1, 46.5, { d: 5.4, bias: .44, elev: .58, fov: 50 }),
      CK(T_WILD, 113.5, G + 1, 46.5, { d: 5.0, bias: .44, elev: .54, fov: 49 }),
    ],
    lights: () => VX.light(113.5, G + 4.5, 47, AMBER, 13, 1.35),
    act: t => {
      heige(113.5, G + 1, 46.5, { ...feel('sad', onTwos(t)), view: 'front', poseR: 'scratch' }, { tag: '早几年的自我怀疑' });
      bubble(113.5, G + 3.0, 46.5, '我是不是太野路子了...', t, S16B + .3, S17A - .1);
    },
    ui: (c, t) => {
      tagUI(c, '冒名顶替焦虑 · 早几年总觉得自己不够格', 1, '#FF9F43');
      pipelineChecklist(c, t, S16B + .06, S17A - .05, {
        x: 1330, y: 492, w: 910, border: '#FF9F43',
        badge: '自我怀疑', title: '早几年天天压在心头的 3 顶帽子',
        rowH: 92, gap: 16,
        steps: [
          { at: T_HALF - .12,  mark: '!', label: '搞 AI 纯属半路出家，底子薄', tag: '焦虑 #1', col: '#FF9F43' },
          { at: T_UNPRO - .12, mark: '!', label: '讲技术怕不够专业，怕被大神笑话', tag: '焦虑 #2', col: '#FF7B73' },
          { at: AT('一路走的全是') - .08, mark: '!', label: '一路摸索全是“野路子民科”', tag: '焦虑 #3', col: '#FF5A5A', bg: 'rgba(46,16,28,.95)' },
        ],
      });
    },
  });
  sfx(T_HALF, 'thud', -13); sfx(T_UNPRO, 'thud', -13); sfx(T_WILD, 'sad', -12);

  // B17A (1:35.8–1:39.1) · 可后来拐弯做起 AI 科普，我才慢慢想明白（暖金顿悟近景）
  const T_REALIZE = AT('慢慢想明白');
  shot(S17A, S17B, {
    day: t => lerp(NIGHT, GOLDEN, sm(seg01(t, S17A, S17B))), fog: [52, 170],
    focus: [107.5, G + 1, 49.2], layout: 'center',
    keys: [
      CK(S17A, 107.5, G + 1, 49.2, { d: 5.3, bias: 0, yaw: -.08, elev: .56, fov: 50 }),
      CK(S17B, 107.5, G + 1, 49.2, { d: 4.9, bias: 0, yaw: .04,  elev: .52, fov: 48 }),
    ],
    lights: () => VX.light(107.5, G + 5, 50, SUN, 15, 1.5),
    act: t => {
      heige(107.5, G + 1, 49.2, { ...feel('idea', onTwos(t)), view: 'front', poseR: 'point' }, { tag: '拐弯做 AI 科普后想通了', dy: bob(t, 4.5, .035) });
      prop(108.9, G + 3.0 + Math.sin(t * 5) * .08, 49.2, 'bulb', { k: .038 });
      riseSparks(t, 107.5, G + 1.8, 49.2, 5.0, 4.5, [255, 212, 59], 18, 1.0, .07);
    },
    ui: (c, t) => {
      skyBeams(c, t, .20);
      tagUI(c, '关键顿悟 · 拐弯做起 AI 科普才突然想明白', 1, '#FFD43B');
      if (t >= T_REALIZE - .2) slam(c, t, T_REALIZE - .2, '拐了个弯，才慢慢想明白', 188, 70, '#FFD43B', S17B - T_REALIZE + .22, 0);
    },
  });
  sfx(S17A + .2, 'chime', -12);

  // B17B (1:39.1–1:44.3) · 1:40 字幕“天才”完整同页！“我要是那种 10 岁就能手搓底层框架的天才，我根本体会不到普通人的难处”
  const T_HARD = AT('普通人的难处');
  shot(S17B, S17C, {
    day: DUSK, fog: [50, 168],
    focus: [118.4, G + 1, 44.5], layout: 'splitR',
    keys: [
      CK(S17B, 118.4, G + 1, 44.5, { d: 5.7, bias: .44, elev: .64, fov: 52 }),
      CK(S17C, 118.4, G + 1, 44.5, { d: 5.4, bias: .44, elev: .60, fov: 50 }),
    ],
    lights: () => VX.light(118.5, G + 5, 45, ICE, 15, 1.45),
    act: t => {
      ppl(118.4, G + 1, 44.5, '天才', 'neutral', t, { tag: '10 岁天才视角', tagCol: '#72C9FE' });
      bubble(118.4, G + 3.0, 44.5, '配个环境不是有手就行？', t, S17B + .35, S17C - .1);
    },
    ui: (c, t) => {
      tagUI(c, '知识的诅咒 · 顶级天才反而体会不到普通人的痛', 1, '#72C9FE');
      vsSplitCard(c, t, S17B + .05, S17C - .05, {
        x: 1325, y: 492, w: 960, h: 500, border: '#72C9FE',
        badge: '共情盲区', title: '为什么越是顶级天才，越难教会普通人？', vsText: '断层',
        rightAt: T_HARD - .8,
        left: {
          col: '#72C9FE', head: '10 岁手搓框架的天才',
          rows: ['看全英文报错像看母语一样顺', '命令行敲几十个参数毫不费力', '默认所有人天生就懂底层概念'],
          foot: '根本理解不了“卡在哪儿”',
        },
        right: {
          col: '#FFD43B', head: '99% 普通上班族的真实处境',
          rows: ['下载安装第一步就弹红字报错', '看到 Token / API / CLI 头皮发麻', '需要有人把门槛掰碎了讲人话'],
          foot: '普通人的难处，只有踩过坑才懂',
        },
      });
    },
  });
  sfx(S17B + .15, 'pop', -13);

  // B17C (1:44.3–1:48.9) · 你打开一个满屏英文的新工具，心里有多发懵，大神是感觉不到的
  const T_CONF = AT('心里有多发懵');
  shot(S17C, S18A, {
    day: NIGHT, fog: [46, 160], kicks: [[T_CONF, .60]],
    focus: [109.5, G + 1, 49.2], layout: 'splitR',
    keys: [
      CK(S17C,   109.5, G + 1, 49.2, { d: 5.5, bias: .44, elev: .60, fov: 51 }),
      CK(T_CONF, 109.5, G + 1, 49.2, { d: 5.1, bias: .44, elev: .56, fov: 50 }),
    ],
    lights: () => VX.light(109.5, G + 4.5, 50, WARM, 14, 1.4),
    act: t => {
      ppl(109.5, G + 1, 49.2, '上班族', 'panic', t, { shake: t >= T_CONF - .2, tag: '满屏英文：彻底发懵！', tagCol: '#FF9F43' });
      prop(108.0, G + 2.3, 49.5, 'laptop', { k: .038 });
      if (t >= T_CONF - .2) bubble(109.5, G + 3.0, 49.2, '这满屏英文点哪儿啊?!', t, T_CONF - .2, S18A - .08);
    },
    ui: (c, t) => {
      tagUI(c, '真实劝退瞬间 · 打开满屏英文新工具的那一刻', 1, '#FF9F43');
      terminalIDE(c, t, S17C + .05, S18A - .05, {
        x: 1335, y: 492, w: 910, h: 510, border: '#FF9F43',
        title: 'Unfamiliar_AI_Tool_v4.2.0 · Settings (EN ONLY)', status: 'CONFUSED 99%',
        lines: [
          { at: S17C + .08, text: 'FATAL: CUDA_PATH missing or quantization_config invalid', col: '#FF6B78', bold: true },
          { at: S17C + .28, text: 'params: temperature=0.7  top_k=40  rope_scaling=2.0', col: '#72C9FE' },
          { at: S17C + .48, text: 'AuthBearerTokenException: Endpoint handshake timeout', col: '#FFD43B' },
          { at: S17C + .68, text: ' Configure LoRA Rank / Embeddings / Context Window...', col: '#D8D0E8' },
        ],
        alertAt: T_CONF - .15,
        alertCol: '#FF9F43',
        alertText: '满屏英文报错 + 陌生参数 = 当场发懵！',
        alertSub: '这种手足无措的无力感，技术大神根本感觉不到',
      });
    },
  });
  sfx(T_CONF, 'glitch', -12);

  // B18A (1:48.9–1:53.0) · 恰恰因为我当年绕了那么多弯路，全是自己踩着坑摸过来的
  shot(S18A, S18B, {
    day: DUSK, fog: [52, 170],
    focus: [107.8, G + 1, 51.2], layout: 'splitR',
    keys: [
      CK(S18A, 106.5, G + 1, 51.2, { d: 5.6, bias: .44, elev: .62, fov: 51 }),
      CK(S18B, 109.0, G + 1, 51.2, { d: 5.4, bias: .44, elev: .60, fov: 50 }),
    ],
    lights: () => VX.light(108, G + 5, 52, WARM, 15, 1.45),
    act: t => {
      const hx = lerp(106.5, 109.0, seg01(t, S18A, S18B));
      heige(hx, G + 1, 51.2, { ...feel('determined', onTwos(t)), view: 'side', walk: hx * 1.2 }, { tag: '每一个坑都自己踩过' });
      riseSparks(t, hx, G + 1.2, 51.2, 2.5, 2.5, [255, 212, 59], 12, .9, .06);
    },
    ui: (c, t) => {
      tagUI(c, '弯路的价值 · 每一个坑都是亲身踩过来的', 1, '#FFD43B');
      journeyMap(c, t, S18A + .05, S18B - .05, {
        x: 1325, y: 492, w: 960, h: 490, border: '#FFD43B',
        badge: '踩坑地图', title: '当年绕过的弯路，全变成了替大家探过的雷',
        nodes: [
          { nx: .10, ny: .62, at: S18A + .08, icon: '坑1', label: '英文界面懵过', sub: '懂你第一眼怕啥', col: '#FF9F43' },
          { nx: .38, ny: .32, at: S18A + .55, icon: '坑2', label: '配环境报错卡过', sub: '懂哪一步最易翻车', col: '#FFD43B', above: true },
          { nx: .66, ny: .64, at: S18A + 1.05, icon: '坑3', label: '花冤枉钱试错', sub: '筛掉没用的噱头', col: '#FFD43B' },
          { nx: .91, ny: .36, at: S18A + 1.60, icon: '成', label: '总结出人话教程', sub: '替普通人把坑填平', col: '#72C9FE', above: true },
        ],
        foot: '因为自己淋过雨，才知道伞该往哪儿打',
      });
    },
  });
  sfx(S18A + .2, 'step', -13);

  // B18B (1:53.0–1:57.6) · 所以我现在讲出来的东西，普通上班族才真能听得懂、用得上
  const T_UNDER = AT('才真能听得懂'), T_USE = AT('用得上');
  shot(S18B, S18C, {
    day: GOLDEN, fog: [54, 175],
    focus: [108.0, G + 1, 49.4], layout: 'splitR',
    keys: [
      CK(S18B, 108.0, G + 1, 49.4, { d: 7.0, bias: .43, elev: .66, fov: 53 }),
      CK(S18C, 108.0, G + 1, 49.4, { d: 6.7, bias: .43, elev: .64, fov: 52 }),
    ],
    lights: () => VX.light(108, G + 5.5, 50, SUN, 16, 1.5),
    act: t => {
      heige(106.7, G + 1, 49.4, { ...feel('happy', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '黑哥讲人话' });
      ppl(108.2, G + 1, 49.5, '上班族', 'cheer', t, { flip: true, tag: '听得懂！', tagCol: '#FFD43B' });
      ppl(109.5, G + 1, 49.6, '群友', 'cheer', t, { flip: true, tag: '用得上！', tagCol: '#FFD43B' });
    },
    ui: (c, t) => {
      warmBokeh(c, t, .20);
      tagUI(c, '双向奔赴 · 把高冷技术翻译成上班族能落地的工具', 1, '#FFD43B');
      pipelineChecklist(c, t, S18B + .05, S18C - .05, {
        x: 1330, y: 492, w: 910, border: '#FFD43B',
        badge: '人话科普', title: '为什么普通上班族爱看黑哥的拆解？',
        rowH: 90, gap: 16,
        steps: [
          { at: S18B + .12,   mark: '1', label: '不甩故弄玄虚的黑话，大白话讲透原理', tag: '去黑话', col: '#72C9FE' },
          { at: T_UNDER - .15, mark: '✓', label: '零基础普通上班族，一遍就真能听得懂', tag: '听得懂', col: '#FFD43B' },
          { at: T_USE - .15,   mark: '✓', label: '落到真实办公生活场景，打开就能用得上', tag: '用得上', col: '#FFD43B' },
        ],
      });
    },
  });
  sfx(T_UNDER, 'pop', -12); sfx(T_USE, 'chime', -11);

  // B18C (1:57.6–2:01.4) · 当初最担心的短板，反倒成了今天大家关注我的原因（3D 炼金翻转卡收束第一篇章！）
  const T_REASON = AT('反倒成了');
  shot(S18C, S19, {
    day: GOLDEN, fog: [56, 178], kicks: [[T_REASON, .75]],
    focus: [108.0, G + 1, 49.2], layout: 'splitR',
    keys: [
      CK(S18C, 108.0, G + 1, 49.2, { d: 5.4, bias: .44, elev: .58, fov: 50 }),
      CK(S19,  108.0, G + 1, 49.2, { d: 5.0, bias: .44, elev: .54, fov: 49 }),
    ],
    lights: () => VX.light(108, G + 5.5, 50, SUN, 16, 1.55),
    act: t => {
      heige(108.0, G + 1, 49.2, { ...feel('proud', onTwos(t)), view: 'front', poseL: 'waveA', poseR: 'cheer' }, { tag: '短板变成了护城河', dy: bob(t, 5, .04) });
      riseSparks(t, 108.0, G + 1.8, 49.2, 6.0, 5.0, [255, 212, 59], 22, 1.1, .08);
    },
    ui: (c, t) => {
      skyBeams(c, t, .22);
      warmBokeh(c, t, .24);
      tagUI(c, '反转 01 · 当初最自卑的短板 成了今天最独特的价值', 1, '#FFD43B');
      flipAlchemyCard(c, t, S18C + .04, S19 - .06, T_REASON + .05, {
        x: 1325, y: 492, w: 920, h: 480,
        before: {
          col: '#FF6B78', badge: '当初最担心的短板', kicker: '曾经以为会拖后腿的劣势',
          main: '非科班 · 半路出家 · 绕弯路',
          bullets: ['写底层代码拼不过科班大神', '总怕别人笑话自己是野路子'],
        },
        after: {
          col: '#FFD43B', badge: '今天关注我的原因', kicker: '恰恰成了最不可替代的优势',
          main: '懂普通人的痛 · 真能讲人话',
          bullets: ['自己踩过所有坑，才懂大家卡在哪', '上班族听得懂、用得上，这才是真本事'],
        },
      });
    },
  });
  sfx(T_REASON, 'levelup', -11);
})();
