// scenes/buquan_b.js: 第二幕（S10–S18）— 传奇比奇城门砍稻草人 × 00后代码高塔 × 脱敏群聊真图 × 野路子民科拐弯
(() => {
  const N = window.BUQUAN;
  const { G, VX, K, shot, AT, A, sfx, flash, CHAPTERS,
    heige, ppl, prop, bubble, label,
    burst, riseSparks, dataStream, fireflies,
    seg01, sm, lerp, tagUI, slam, stamp, chapterBanner,
    worldScreen, worldSign, warmBokeh,
    BIQI, AMBER, WARM, SUN, ALARM, ICE, DUSK, NIGHT, GOLDEN, DAY } = N;

  const bob = (t, f = 5.5, h = .045) => -Math.abs(Math.sin(t * f)) * h;

  const S10 = A('先跟你说个前阵子的事');
  const S11 = A('那天群里大家聊起');
  const S12 = A('群里好几个朋友当场破防');
  const S13 = A('我当时在群里回了句');
  const S14 = A('这怎么比啊');
  const S15 = A('我自己就是个例子');
  const S16 = A('论写代码的硬底子');
  const S17 = A('可后来拐弯做起AI科普');
  const S18 = A('恰恰因为我当年绕了那么多弯路');
  const S19 = A('更打脸的');

  CHAPTERS.push([S10, '01 · 绕弯路的人']);

  // S10 · 第 01 章电影扉页：俯瞰比奇古城门与代码摩天塔的奇幻对峙！
  shot(S10, S11, {
    day: GOLDEN, fog: [54, 175],
    keys: [
      K(S10, [108.0, G + 8.5, 62.0], [108.0, G + 3.5, 40.0], 62),
      K(S11, [111.0, G + 6.4, 57.5], [112.0, G + 4.0, 40.0], 58),
    ],
    lights: () => {
      VX.light(99, G + 5, 42, WARM, 14, 1.4);
      VX.light(119, G + 9, 41, ICE, 15, 1.4);
    },
    act: t => {
      fireflies(t, 100, G + 2.5, 44, 6, 4, 6, [255, 212, 120], 22);
      dataStream(t, 119, G + 2, 40, 119, G + 15, 38, [114, 201, 254], 18);
    },
    ui: (c, t) => {
      chapterBanner(c, t, S10 + .05, S11 - .05, 'CHAPTER 01', '比奇城里的稻草人', '有些东西是天生的 · 过好自己的生活就好', '#FFD43B');
    },
  });
  sfx(S10 + .08, 'whoosh', -12);

  // S11 · 00 后技术天才：10 岁手写代码搓项目（冰蓝代码摩天塔！）
  const T_10Y = AT('10岁就开始');
  shot(S11, S12, {
    day: NIGHT, fog: [48, 165], kicks: [[T_10Y, .7]],
    keys: [
      K(S11, [118.2, G + 4.0, 57.2], [118.8, G + 3.6, 41.0], 60),
      K(S12, [119.2, G + 4.6, 54.4], [119.0, G + 4.2, 40.5], 58),
    ],
    lights: () => VX.light(119, G + 8, 41, ICE, 16, 1.55),
    act: t => {
      ppl(118.8, G + 1, 44.0, '天才', 'cheer', t, { tag: '00 后天才：10 岁手搓项目！', tagCol: '#72C9FE', dy: bob(t, 6, .06) });
      prop(116.4, G + 3.4 + Math.sin(t * 5) * .12, 43.2, 'laptop', { k: .036 });
      prop(121.4, G + 3.8 + Math.cos(t * 5) * .12, 43.2, 'star', { k: .034 });
      dataStream(t, 118.8, G + 2.8, 44.0, 119.0, G + 15.0, 38.5, [114, 201, 254], 24);
      riseSparks(t, 119.0, G + 2.0, 41.0, 7.0, 11.0, [114, 201, 254], 24, 1.2, .08);
    },
    ui: (c, t) => {
      tagUI(c, '别人家的 10 岁 · 手写代码搓项目', 1, '#72C9FE');
      worldSign(c, 119, G + 12.2, 39.5, '00 后天才高塔', '10 岁就能手搓项目', '#72C9FE', 380);
    },
  });
  sfx(T_10Y, 'powerup', -12);

  // S12 · 群里好几个朋友当场破防 + 图 2 脱敏群聊真实截图（先高亮左侧破防消息！）
  const T_FAIL = AT('活得太失败了');
  shot(S12, S13, {
    day: DUSK, fog: [48, 160], kicks: [[S12 + .2, .65]],
    keys: [
      K(S12, [111.5, G + 3.6, 56.8], [112.5, G + 2.6, 45.5], 58),
      K(S13, [110.5, G + 3.5, 55.2], [111.8, G + 2.6, 45.5], 56),
    ],
    lights: () => VX.light(110, G + 5, 45, ALARM, 12, 1.25),
    act: t => {
      ppl(106.2, G + 1, 46.2, '群友', 'panic', t, { shake: true, tag: '羡慕！人生好失败！', tagCol: '#FF7B73' });
      ppl(109.6, G + 1, 46.4, '上班族', 'shock', t, { flip: true, tag: '比不了...', tagCol: '#FF7B73' });
    },
    ui: (c, t) => {
      tagUI(c, '真实群聊现场 · 看到天才 大家当场破防', 1, '#FF7B73');
      worldScreen(c, t, S12 + .12, S13 - .06, {
        key: 'm02_groupchat',
        x: 1365, y: 472, w: 720, maxH: 675,
        border: '#FF7B73',
        badge: '真实群聊',
        title: 'cc 封号 codex 降智难民营 · 群友破防瞬间',
        boxes: [
          [.08, .12, .22, .32, S12 + .55, '#FF5A5A'],
        ],
      });
      if (t >= T_FAIL) stamp(c, t, T_FAIL, '当场破防！', 520, 260, '#FF5A5A', S13 - T_FAIL + .1);
    },
  });
  sfx(S12 + .15, 'toast', -11);

  // S13 · 名场面！传奇比奇城门前，10 岁黑哥挥木剑狂砍 3D 稻草人！
  const T_BIQI = AT('传奇的比奇城'), T_STRAW = AT('砍稻草人');
  shot(S13, S14, {
    day: GOLDEN, fog: [54, 175], kicks: [[T_STRAW, .8], [T_STRAW + .7, .6]],
    keys: [
      K(S13, [99.6, G + 4.4, 55.4], [98.8, G + 3.4, 40.5], 58),
      K(T_STRAW, [98.6, G + 4.0, 53.4], [98.5, G + 3.2, 41.2], 55),
      K(S14, [97.8, G + 4.1, 52.2], [98.6, G + 3.2, 41.0], 54),
    ],
    lights: () => {
      VX.light(98.5, G + 5, 43, WARM, 14, 1.5);
      VX.light(99, G + 6, 38, SUN, 12, 1.3);
    },
    act: t => {
      const swing = Math.sin(t * 11) > 0;
      heige(96.0, G + 1, 43.2, { ...feel('excited', onTwos(t)), view: 'q', poseR: swing ? 'up' : 'point' }, { tag: '10 岁的黑哥：砍稻草人！', dy: bob(t, 8, .06) });
      prop(97.2 + (swing ? .25 : -.08), G + 2.5 + (swing ? .28 : 0), 43.0, 'sword', { k: .038 });
      if (t >= T_STRAW - .2) {
        burst(t, T_STRAW, 98.4, G + 3.2, 43.2, [255, 212, 59], 22);
        burst(t, T_STRAW + .75, 98.4, G + 3.2, 43.2, [255, 168, 76], 18);
        label(98.4, G + 5.3, 43.2, '稻草人 HP -1', 28, '#FFD43B', t, T_STRAW, S14);
      }
    },
    ui: (c, t) => {
      tagUI(c, '我的 10 岁 · 传奇比奇城门外砍稻草人', 1, '#FFD43B');
      worldSign(c, 99.0, G + 6.4, 36.2, '传 奇 · 比 奇 城', '新手村安全区', '#FFD43B', 380);
      if (t >= T_STRAW) slam(c, t, T_STRAW, '还在比奇城砍稻草人！', 225, 76, '#FFD43B', 2.2);
    },
  });
  sfx(T_STRAW, 'hit', -10); sfx(T_STRAW + .75, 'hit', -11);

  // S14 · 切回图 2 真实群聊截图：黑哥黄高亮圈出右侧三句大实话“过好自己的生活就好”！
  const T_BORN = AT('有些东西就是天生的'), T_LIFE = AT('过好自己的生活就好');
  shot(S14, S15, {
    day: GOLDEN, fog: [52, 170],
    keys: [
      K(S14, [104.0, G + 4.0, 54.0], [105.0, G + 3.2, 42.0], 56),
      K(S15, [102.5, G + 3.8, 52.4], [104.0, G + 3.0, 42.0], 54),
    ],
    lights: () => VX.light(104, G + 5, 44, SUN, 15, 1.4),
    act: t => {
      heige(99.5, G + 1, 46.2, { ...feel('happy', onTwos(t)), view: 'q', poseR: 'waveA' }, { tag: '过好自己的生活就好' });
      fireflies(t, 102, G + 2.2, 45, 7, 5, 6, [255, 218, 128], 26);
    },
    ui: (c, t) => {
      warmBokeh(c, t, .20);
      tagUI(c, '黑哥群里原话 · 不能比 过好自己的生活就好', 1, '#FFD43B');
      worldScreen(c, t, S14 + .08, S15 - .08, {
        key: 'm02_groupchat',
        x: 1330, y: 472, w: 740, maxH: 680,
        beamFrom: [99.5, G + 2.4, 46.2],
        border: '#FFD43B',
        badge: '黑哥原话',
        title: 'cc 封号 codex 降智难民营 · 三句大实话',
        boxes: [
          [.79, .46, .19, .09, S14 + .25, '#FFD43B'],
          [.60, .68, .38, .19, T_BORN, '#FFD43B'],
        ],
      });
      if (t >= T_LIFE) stamp(c, t, T_LIFE, '过好自己的生活就好', 450, 310, '#FFD43B', S15 - T_LIFE + .1);
    },
  });
  sfx(T_LIFE, 'chime', -11);

  // S15 · 我自己就是个例子：干实体店 → 干电商 → 宇宙科普（移动横跟长镜头！）
  const T_SHOP = AT('干过实体店'), T_EC = AT('干过电商'), T_COS = AT('宇宙科普');
  shot(S15, S16, {
    day: DUSK, fog: [54, 175],
    keys: [
      K(S15, [96.0, G + 3.6, 58.6], [98.0, G + 2.5, 51.2], 56),
      K(T_EC, [104.0, G + 3.6, 58.6], [105.0, G + 2.5, 51.2], 56),
      K(T_COS, [113.0, G + 3.6, 58.6], [113.5, G + 2.5, 51.2], 56),
    ],
    lights: () => VX.light(106, G + 5, 52, WARM, 16, 1.4),
    act: t => {
      const hx = lerp(97.5, 114.0, seg01(t, S15, S16));
      heige(hx, G + 1, 51.8, { ...feel('neutral', onTwos(t)), view: 'side', walk: hx / 1.4 }, { tag: '非科班的一路折腾' });
      prop(99.0, G + 2.8 + Math.sin(t * 4) * .08, 49.6, 'shop', { k: .040 });
      prop(106.0, G + 2.8 + Math.cos(t * 4) * .08, 49.6, 'box', { k: .040 });
      prop(113.5, G + 2.8 + Math.sin(t * 4 + 1) * .08, 49.6, 'scope', { k: .040 });
      label(99.0, G + 4.5, 49.6, '① 实体店', 28, '#FFD43B', t, T_SHOP - .3, S16);
      label(106.0, G + 4.5, 49.6, '② 电商', 28, '#FF9F43', t, T_EC - .3, S16);
      label(113.5, G + 4.5, 49.6, '③ 宇宙科普', 28, '#72C9FE', t, T_COS - .3, S16);
    },
    ui: (c, t) => {
      tagUI(c, '真实来路 · 实体店 → 电商 → 宇宙科普', 1, '#FFD43B');
    },
  });
  sfx(T_SHOP, 'pop', -13); sfx(T_EC, 'pop', -13); sfx(T_COS, 'pop', -13);

  // S16 · 论写代码比不过科班大神 + 早几年焦虑“野路子民科”
  const T_ANX = AT('早几年我也很焦虑'), T_WILD = AT('野路子民科');
  shot(S16, S17, {
    day: NIGHT, fog: [46, 155], kicks: [[T_WILD, .65]],
    keys: [
      K(S16, [113.0, G + 3.4, 53.5], [116.5, G + 5.2, 41.0], 58),
      K(T_WILD, [112.0, G + 3.2, 51.8], [114.5, G + 3.4, 44.5], 54),
    ],
    lights: () => {
      VX.light(119, G + 8, 41, ICE, 14, 1.4);
      VX.light(112, G + 4, 46, AMBER, 10, 1.15);
    },
    act: t => {
      heige(111.8, G + 1, 47.0, { ...feel('sad', onTwos(t)), view: 'q', poseR: 'scratch' }, { tag: t >= T_WILD ? '野路子民科？' : '比不过科班大神' });
      ppl(117.8, G + 1, 43.2, '天才', 'neutral', t, { flip: true, tag: '科班技术大神', tagCol: '#72C9FE' });
      if (t >= T_ANX) bubble(111.8, G + 3.2, 47.0, '是不是不够专业啊...', t, T_ANX, S17 - .1);
    },
    ui: (c, t) => {
      tagUI(c, '坦白认账 · 早年一样焦虑自己不够专业', 1, '#72C9FE');
      if (t >= T_WILD) stamp(c, t, T_WILD, '野路子民科？', 1420, 260, '#FF9F43', S17 - T_WILD + .1);
    },
  });
  sfx(T_WILD, 'sad', -13);

  // S17 · 可后来拐弯做起 AI 科普：满屏英文工具发懵的普通人，大神感觉不到！
  const T_CONF = AT('心里有多发懵');
  shot(S17, S18, {
    day: DUSK, fog: [52, 168],
    keys: [
      K(S17, [107.0, G + 3.8, 56.4], [108.0, G + 2.8, 48.0], 56),
      K(T_CONF, [109.2, G + 3.5, 54.4], [108.6, G + 2.8, 48.0], 53),
    ],
    lights: () => VX.light(108, G + 5, 49, WARM, 14, 1.4),
    act: t => {
      heige(105.6, G + 1, 49.4, { ...feel('idea', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '慢慢想明白' });
      ppl(110.2, G + 1, 49.2, '上班族', t >= T_CONF ? 'panic' : 'confused', t, { flip: true, shake: t >= T_CONF, tag: t >= T_CONF ? '满屏英文：彻底发懵！' : '普通上班族', tagCol: '#FF9F43' });
      prop(108.0, G + 2.9, 48.6, 'laptop', { k: .038 });
      if (t >= T_CONF) bubble(110.2, G + 3.3, 49.2, 'API / CLI / Token 都是啥?!', t, T_CONF, S18 - .1);
    },
    ui: (c, t) => {
      tagUI(c, '换位共鸣 · 满屏英文的发懵 大神体会不到', 1, '#FFD43B');
    },
  });
  sfx(T_CONF, 'glitch', -13);

  // S18 · 恰恰因为自己踩坑摸过来 → 当初最担心的短板，成了大家关注我的原因！
  const T_REASON = AT('关注我的原因');
  shot(S18, S19, {
    day: GOLDEN, fog: [56, 178], kicks: [[T_REASON, .75]],
    keys: [
      K(S18, [106.5, G + 3.8, 56.0], [108.0, G + 2.9, 48.5], 56),
      K(T_REASON, [108.0, G + 3.6, 54.0], [108.0, G + 2.9, 48.5], 52),
    ],
    lights: () => VX.light(108, G + 5.5, 49, SUN, 16, 1.55),
    act: t => {
      heige(108.0, G + 1, 49.2, { ...feel('proud', onTwos(t)), view: 'front', poseL: 'waveA', poseR: 'cheer' }, { tag: '踩过坑 才讲得出人话', dy: bob(t, 5, .04) });
      ppl(104.2, G + 1, 50.0, '上班族', 'cheer', t, { tag: '听得懂！', tagCol: '#FFD43B' });
      ppl(111.8, G + 1, 50.0, '群友', 'cheer', t, { flip: true, tag: '用得上！', tagCol: '#FFD43B' });
      if (t >= T_REASON - .3) riseSparks(t, 108.0, G + 2.0, 49.2, 8.0, 5.5, [255, 212, 59], 22, 1.1, .08);
    },
    ui: (c, t) => {
      warmBokeh(c, t, .22);
      tagUI(c, '反转 01 · 当初最担心的短板 成了今天最被信任的原因', 1, '#FFD43B');
      if (t >= T_REASON - .1) slam(c, t, T_REASON - .1, '短板，反倒成了大家关注我的原因', 210, 68, '#FFD43B', S19 - T_REASON + .12, 0);
    },
  });
  sfx(T_REASON, 'levelup', -11);
})();
