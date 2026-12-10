// scenes/buquan_c.js: 第三幕（S19–S29）— 后台数据冰火广场（159篇/108播3个赞 vs 70万/60万大白鹅/95万烟花 + 活人感）
(() => {
  const N = window.BUQUAN;
  const { G, VX, K, shot, AT, A, sfx, flash, CHAPTERS,
    heige, model, ppl, prop, bubble, label,
    burst, riseSparks, orbitSparks, firework, fireflies,
    seg01, sm, lerp, tagUI, slam, stamp, chapterBanner, editorialQuote,
    worldScreen, kineticBars, threeLikesCard, skyBeams, warmBokeh,
    DATA, AMBER, WARM, SUN, ALARM, ICE, ROSE, NIGHT, DUSK, GOLDEN, DAY } = N;

  const bob = (t, f = 5.5, h = .045) => -Math.abs(Math.sin(t * f)) * h;

  const S19 = A('更打脸的');
  const S20 = A('从今年8月底到现在');
  const S21 = A('我刚翻完后台的实时记录');
  const S22 = A('短视频这边也一样');
  const S23 = A('结果播出来只有108次');
  const S24 = A('另一条视频');
  const S25 = A('换作几年前');
  const S26A = A('可谁能想到');
  const S26 = A('11月初');
  const S27 = A('12月初花正价充的会员');
  const S28 = A('最离谱的是10月底');
  const S29 = A('复盘的时候');
  const S30 = A('再说一件我以前觉得天塌了的事');

  CHAPTERS.push([S19, '02 · 后台数据打脸']);

  // S19 · 第 02 章扉页：冰火双广场俯瞰（左冷蓝矮柱 vs 右冲天金塔）
  shot(S19, S20, {
    day: DUSK, fog: [54, 175],
    keys: [
      K(S19, [152.0, G + 9.0, 62.0], [152.0, G + 4.2, 40.0], 62),
      K(S20, [145.5, G + 6.0, 56.0], [144.0, G + 3.4, 41.0], 58),
    ],
    lights: () => {
      VX.light(142, G + 5, 41, ICE, 14, 1.35);
      VX.light(161, G + 8, 41, WARM, 16, 1.5);
    },
    act: t => {
      riseSparks(t, 166, G + 10, 37, 4, 7, [255, 212, 59], 16, .9, .08);
    },
    ui: (c, t) => {
      chapterBanner(c, t, S19 + .05, S20 - .05, 'CHAPTER 02', '更打脸的后台真实数据', '精心算计的 500 播放 · 气到不剪的 70 万播放', '#72C9FE');
    },
  });
  sfx(S19 + .08, 'whoosh', -12);

  // S20 · 8 月底到现在：拿工程师找最优解的劲头死磕排期、论文、改稿、动画
  const T_PERF = AT('做到完美');
  shot(S20, S21, {
    day: NIGHT, fog: [46, 158],
    keys: [
      K(S20, [142.5, G + 3.6, 55.2], [142.5, G + 2.4, 43.5], 56),
      K(S21, [143.2, G + 3.5, 53.4], [142.5, G + 2.4, 43.5], 54),
    ],
    lights: () => VX.light(142, G + 5, 42, ICE, 14, 1.4),
    act: t => {
      const px = 142.5 + Math.sin(t * 2.4) * 2.4;
      heige(px, G + 1, 45.2, { ...feel('determined', onTwos(t)), view: 'side', walk: t * 3.5, flip: Math.cos(t * 2.4) < 0 }, { tag: '定排期 / 查论文 / 改 6 遍稿' });
      prop(138.8, G + 3.0 + Math.sin(t * 5) * .1, 43.2, 'book', { k: .034 });
      prop(146.2, G + 3.0 + Math.cos(t * 5) * .1, 43.2, 'laptop', { k: .034 });
    },
    ui: (c, t) => {
      tagUI(c, '卷到极致 · 排期 热点 论文 改稿 动画 全扣满分', 1, '#72C9FE');
      if (t >= T_PERF) stamp(c, t, T_PERF, '每个环节做到完美', 1430, 250, '#72C9FE', S21 - T_PERF + .1);
    },
  });
  sfx(S20 + .2, 'type_burst', -13);

  // S21 · 长图文 159 篇实测动态柱状图（将近一半 <300，120 多篇 <1000）
  const T_300 = AT('连300都过不去'), T_1000 = AT('连1000阅读都没到');
  shot(S21, S22, {
    day: NIGHT, fog: [46, 158], kicks: [[T_300, .6], [T_1000, .6]],
    keys: [
      K(S21, [142.0, G + 4.2, 53.5], [142.5, G + 3.4, 40.5], 57),
      K(S22, [142.0, G + 4.0, 52.0], [142.5, G + 3.2, 40.5], 55),
    ],
    lights: () => VX.light(142, G + 5, 42, ICE, 14, 1.35),
    act: t => {
      heige(136.8, G + 1, 46.2, { ...feel('sad', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '长图文真实后台' });
    },
    ui: (c, t) => {
      tagUI(c, '长图文实时记录 · 8 月底至今共 159 篇有效阅读', 1, '#72C9FE');
      kineticBars(c, t, S21 + .15, S22 - .08, {
        x: 1180, y: 472, w: 960, h: 520,
        border: '#72C9FE', badge: '长图文实测', title: '159 篇长图文阅读分布（2026.08 - 12）',
        items: [
          { at: S21 + .2, ratio: .92, num: 159, fmt: v => `${v} 篇`, label: '累计发出', sub: '有效统计', col: '#72C9FE', col2: 'rgba(114,201,254,.25)' },
          { at: T_300 - .2, ratio: .47, num: 75, fmt: v => `${v} 篇`, label: '不到 300 阅读', sub: '将近一半 (47.2%)', col: '#FF9F43', col2: 'rgba(255,159,67,.25)' },
          { at: T_1000 - .2, ratio: .77, num: 122, fmt: v => `${v} 篇`, label: '不到 1000 阅读', sub: '占比 76.7%', col: '#FF5A5A', col2: 'rgba(255,90,90,.25)' },
        ],
      });
    },
  });
  sfx(T_300, 'thud', -12); sfx(T_1000, 'thud', -12);

  // S22 · 短视频这边也一样：花老大劲做的 Token 2 分钟科普（真实旧封面 m03_token！）
  const T_TOK = AT('专门讲Token到底是什么');
  shot(S22, S23, {
    day: NIGHT, fog: [46, 158],
    keys: [
      K(S22, [139.2, G + 3.5, 54.4], [139.2, G + 2.4, 43.0], 56),
      K(S23, [139.0, G + 3.4, 53.0], [139.0, G + 2.4, 43.0], 54),
    ],
    lights: () => VX.light(138, G + 4, 42, ICE, 12, 1.3),
    act: t => {
      heige(136.2, G + 1, 45.2, { ...feel('thinking', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '死磕原理的科普' });
      label(137.5, G + 3.4, 41.5, '108 播', 28, '#72C9FE', t, S22 + .5, S23);
    },
    ui: (c, t) => {
      tagUI(c, '短视频实测 · 熬夜查论文精雕细琢的正经科普', 1, '#72C9FE');
      worldScreen(c, t, T_TOK - .8, S23 - .06, {
        key: 'm03_token',
        x: 1320, y: 472, w: 860, maxH: 520,
        beamFrom: [136.2, G + 2.4, 45.2],
        border: '#72C9FE',
        badge: '真实旧封面',
        title: 'V004《Token 到底是个啥？一篇文章不到 1 分钱》',
      });
    },
  });
  sfx(S22 + .15, 'toast', -12);

  // S23 · 全片最暖自嘲爆笑名场面！108 次播放 · 3 个赞（我自己 / 我老婆 / 钓鱼的朋友）
  const T_L1 = AT('一个是我点的'), T_L2 = AT('另一个是我老婆点的'), T_L3 = AT('经常一起钓鱼的朋友');
  shot(S23, S24, {
    day: DUSK, fog: [50, 165], kicks: [[T_L1, .45], [T_L2, .45], [T_L3, .55]],
    keys: [
      K(S23, [143.4, G + 3.6, 56.2], [143.8, G + 2.4, 45.8], 57),
      K(T_L3, [143.8, G + 3.5, 55.2], [143.8, G + 2.4, 45.8], 56),
    ],
    lights: () => VX.light(141, G + 5, 46, WARM, 14, 1.4),
    act: t => {
      heige(139.0, G + 1, 46.2, { ...feel('laugh', onTwos(t)), view: 'q', poseR: 'cheer' }, { tag: '赞 #1：我自己' });
      if (t >= T_L1) prop(139.0, G + 3.6 + Math.sin(t * 6) * .1, 46.0, 'heart', { k: .032 });
      if (t >= T_L2 - .2) {
        ppl(141.0, G + 1, 46.2, '老婆', 'happy', t, { tag: '赞 #2：我老婆', tagCol: '#FF789A', dy: bob(t, 5, .04) });
        prop(141.0, G + 3.6 + Math.cos(t * 6) * .1, 46.0, 'heart', { k: .032 });
      }
      if (t >= T_L3 - .4) {
        ppl(143.0, G + 1, 46.2, '钓友', 'cheer', t, { flip: true, tag: '赞 #3：钓鱼的朋友', tagCol: '#FFD43B', dy: bob(t, 6, .05) });
        prop(143.8, G + 2.4, 46.0, 'rod', { k: .034 });
        prop(143.0, G + 3.7 + Math.sin(t * 6 + 1) * .1, 46.0, 'heart', { k: .032 });
      }
    },
    ui: (c, t) => {
      tagUI(c, '108 次播放 · 珍贵的 3 个赞', 1, '#FFD43B');
      threeLikesCard(c, t, S23 + .1, S24 - .08, T_L1, T_L2, T_L3);
    },
  });
  sfx(T_L1, 'heart', -11); sfx(T_L2, 'heart', -11); sfx(T_L3, 'heart', -10);

  // S24 · 三连真实正经科普封面（836 输入法 / 958 内存 / 1200+ 国产算力像素大制作）
  const T_MEM = AT('讲内存涨价'), T_SUAN = AT('国产算力科普');
  shot(S24, S25, {
    day: NIGHT, fog: [46, 158],
    keys: [
      K(S24, [141.0, G + 3.8, 52.8], [141.5, G + 2.8, 41.5], 56),
      K(T_MEM, [144.0, G + 3.8, 52.8], [144.5, G + 2.8, 41.5], 56),
      K(T_SUAN, [147.0, G + 3.8, 52.8], [147.0, G + 2.8, 41.5], 55),
    ],
    lights: () => VX.light(144, G + 5, 42, ICE, 15, 1.35),
    act: t => {
      const hx = t < T_MEM ? 140.5 : t < T_SUAN ? 143.5 : 146.5;
      heige(hx, G + 1, 45.6, { ...feel('confused', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '全是硬核正经科普' });
      label(140.5, G + 4.3, 41.5, '836 播', 28, '#72C9FE', t, S24, S25);
      label(143.5, G + 4.3, 41.5, '958 播', 28, '#72C9FE', t, T_MEM, S25);
      label(146.5, G + 5.2, 41.5, '1225 播', 28, '#FFD43B', t, T_SUAN, S25);
    },
    ui: (c, t) => {
      tagUI(c, '一排排硬核正经科普 · 全是几百到一千多播放', 1, '#72C9FE');
      if (t < T_MEM) {
        worldScreen(c, t, S24 + .08, T_MEM - .04, {
          key: 'm04_input', x: 1360, y: 465, w: 820, maxH: 500, border: '#72C9FE',
          badge: '836 播放', title: '手机输入法和大模型到底差在哪？',
        });
      } else if (t < T_SUAN) {
        worldScreen(c, t, T_MEM, T_SUAN - .04, {
          key: 'm05_mem', x: 1360, y: 465, w: 820, maxH: 500, border: '#72C9FE',
          badge: '958 播放', title: '内存条、硬盘一年涨这么多，怪 AI 吗？',
        });
      } else {
        worldScreen(c, t, T_SUAN, S25 - .06, {
          key: 'm06_suanli', x: 1360, y: 465, w: 820, maxH: 500, border: '#FFD43B',
          badge: '1225 播放', title: '改了 6 轮稿子的像素大制作 · 国产 AI 算力真跑通了',
        });
      }
    },
  });
  sfx(S24 + .1, 'pop', -13); sfx(T_MEM, 'pop', -13); sfx(T_SUAN, 'pop', -13);

  // S25 · 换作几年前：整宿睡不着，恨不得连夜把账号删了算了
  const T_DEL = AT('把账号删了算了');
  shot(S25, S26A, {
    day: NIGHT, fog: [42, 145],
    keys: [
      K(S25, [144.0, G + 3.4, 51.8], [144.0, G + 2.6, 45.5], 54),
      K(S26A, [144.0, G + 3.2, 49.8], [144.0, G + 2.6, 45.5], 50),
    ],
    lights: () => VX.light(144, G + 4, 45.5, ICE, 10, 1.1),
    act: t => {
      heige(144.0, G + 1, 45.8, { ...feel('sad', onTwos(t)), view: 'front', poseL: 'cover', poseR: 'cover' }, { tag: '换作几年前：整宿睡不着' });
      if (t >= T_DEL - .4) prop(146.2, G + 2.4, 45.6, 'trash', { k: .038 });
    },
    ui: (c, t) => {
      tagUI(c, '低谷心态 · 看到这种数字 恨不得把号删了', 1, '#FF7B73');
    },
  });
  sfx(S25 + .2, 'sad', -13);

  // S26A · 剧情大拐点：可谁能想到，真正跑出来的几条，全是我压根没指望的！
  shot(S26A, S26, {
    day: t => lerp(NIGHT, DUSK, sm(seg01(t, S26A, S26))), fog: [48, 168], kicks: [[S26A + .2, .6]],
    keys: [
      K(S26A, [146.0, G + 4.4, 54.0], [150.0, G + 3.8, 42.0], 58),
      K(S26, [154.0, G + 4.8, 55.0], [157.0, G + 4.5, 40.0], 58),
    ],
    lights: () => VX.light(154, G + 6, 43, WARM, 16, 1.45),
    act: t => {
      heige(151.0, G + 1, 45.8, { ...feel('idea', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '真正跑起来的几条...' });
      riseSparks(t, 158, G + 2, 40, 8, 8, [255, 212, 59], 22, 1.1, .08);
    },
    ui: (c, t) => {
      tagUI(c, '戏剧大反转 · 压根没指望的几条反而爆了', 1, '#FFD43B');
      slam(c, t, S26A + .18, '全是我压根没指望的！', 215, 80, '#FFD43B', S26 - S26A);
    },
  });
  sfx(S26A + .15, 'whoosh', -11);

  // S26 · 反转大爆发！11 月初气得不想剪直接原片扔出去 → 全网将近 70 万播放！
  const T_RAGE = AT('当场被气乐了'), T_70W = AT('将近70万播放');
  shot(S26, S27, {
    day: t => lerp(DUSK, GOLDEN, sm(seg01(t, T_RAGE, T_70W))), fog: [52, 175], kicks: [[T_70W, 1.15]],
    keys: [
      K(S26, [156.5, G + 4.2, 56.5], [156.8, G + 3.4, 42.5], 58),
      K(T_70W, [157.0, G + 4.6, 55.2], [156.8, G + 4.2, 41.0], 57),
    ],
    lights: t => VX.light(156, G + 8, 40, t >= T_70W ? SUN : WARM, 16, 1.55),
    act: t => {
      heige(155.2, G + 1, 44.5, { ...feel(t >= T_70W ? 'laugh' : 'angry', onTwos(t)), view: 'q', poseR: 'up' }, { tag: t >= T_70W ? '直接原片扔出去！' : '气得不想剪了！', dy: bob(t, 6, .06) });
      model('gpt', 158.6, G + 1, 44.2, 'dizzy', t, { k: .023, flip: true, tag: '抽风降智中...' });
      if (t >= T_70W) {
        burst(t, T_70W, 156.0, G + 11.5, 37.5, [255, 212, 59], 30);
        riseSparks(t, 156.0, G + 2.0, 38.0, 4.5, 10.0, [255, 212, 59], 24, 1.4, .09);
      }
    },
    ui: (c, t) => {
      if (t >= T_70W) skyBeams(c, t, .22);
      tagUI(c, '反转 #1 · 11 月初 气得不想剪直接扔原片', 1, '#FFD43B');
      if (t >= T_70W - .05) slam(c, t, T_70W - .05, '全网将近 70 万播放！', 205, 92, '#FFD43B', S27 - T_70W + .1);
    },
  });
  flash(T_70W, '#FFD43B', .38, .22);
  sfx(T_RAGE, 'glitch', -12); sfx(T_70W, 'boom', -10); sfx(T_70W + .15, 'levelup', -11);

  // S27 · 12 月初：75 分钟画一只没车把的大白鹅（真实大白鹅实拍帧 m07_goose！）→ 将近 60 万播放！
  const T_GOOSE = AT('连车把都没有的大白鹅'), T_60W = AT('将近60万播放');
  shot(S27, S28, {
    day: GOLDEN, fog: [54, 175], kicks: [[T_GOOSE, .75], [T_60W, 1.05]],
    keys: [
      K(S27, [160.5, G + 4.4, 53.8], [161.0, G + 4.0, 40.0], 58),
      K(T_60W, [161.2, G + 5.0, 51.8], [161.0, G + 5.6, 38.5], 55),
    ],
    lights: () => VX.light(161, G + 7, 40, WARM, 16, 1.5),
    act: t => {
      heige(158.0, G + 1, 45.2, { ...feel('laugh', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '跑了 75 分钟就这？！' });
      model('gpt', 162.8, G + 1, 44.8, 'nervous', t, { k: .023, flip: true, tag: '正价 GPT 会员' });
      if (t >= T_GOOSE - .3) prop(160.4, G + 3.2 + Math.sin(t * 6) * .12, 44.6, 'goose', { k: .044 });
      if (t >= T_60W) riseSparks(t, 161.0, G + 2.0, 38.0, 4.5, 9.5, [255, 212, 59], 22, 1.3, .08);
    },
    ui: (c, t) => {
      tagUI(c, '反转 #2 · 12 月初 正价会员跑 75 分钟画出大白鹅', 1, '#FFD43B');
      if (t >= T_GOOSE - 1.2) {
        worldScreen(c, t, T_GOOSE - 1.2, S28 - .08, {
          key: 'm07_goose',
          x: 1360, y: 472, w: 860, maxH: 470,
          beamFrom: [160.4, G + 3.2, 44.6],
          border: '#FFD43B',
          badge: '75分钟大作',
          title: '车轮飞在脖子上 · 连车把都没有的大白鹅',
        });
      }
      if (t >= T_60W - .05) slam(c, t, T_60W - .05, '全网将近 60 万播放！', 195, 88, '#FFD43B', S28 - T_60W + .1);
    },
  });
  flash(T_60W, '#FFD43B', .34, .20);
  sfx(T_GOOSE, 'pop', -10); sfx(T_60W, 'levelup', -10);

  // S28 · 10 月底 20 秒小日常《哈哈哈哈太颠了》→ 单平台 95 万多播放、2 万 3 千赞！烟花漫天！
  const T_DIAN = AT('哈哈哈哈太颠了'), T_95W = AT('95万多播放');
  shot(S28, S29, {
    day: GOLDEN, fog: [56, 180], kicks: [[T_95W, 1.25]],
    keys: [
      K(S28, [165.6, G + 4.4, 56.8], [166.0, G + 4.0, 42.0], 60),
      K(T_95W, [166.0, G + 4.8, 55.2], [166.0, G + 4.6, 41.0], 58),
    ],
    lights: () => VX.light(166, G + 11, 39, SUN, 18, 1.65),
    act: t => {
      heige(164.0, G + 1, 45.2, { ...feel('laugh', onTwos(t)), view: 'front', poseL: 'cheer', poseR: 'cheer' }, { tag: '随手发 20 秒图个乐', dy: bob(t, 7, .08) });
      model('deepseek', 167.8, G + 1, 45.0, 'laugh', t, { k: .024, flip: true, tag: '哈哈哈哈太颠了！', dy: bob(t, 8, .08) });
      if (t >= T_95W - .1) {
        firework(162.5, G + 11.0, 38.5, t - T_95W);
        firework(169.5, G + 12.2, 38.5, t - T_95W - .35);
        firework(166.0, G + 14.5, 37.5, t - T_95W - .70);
        riseSparks(t, 166.0, G + 2.0, 37.5, 6.0, 14.0, [255, 212, 59], 30, 1.5, .09);
      }
    },
    ui: (c, t) => {
      skyBeams(c, t, .26);
      tagUI(c, '最离谱反转 #3 · 没套任何公式的 20 秒日常', 1, '#FFD43B');
      if (t >= T_DIAN && t < T_95W) slam(c, t, T_DIAN, '《哈哈哈哈太颠了》', 210, 88, '#FAF6EE', T_95W - T_DIAN + .2);
      if (t >= T_95W - .05) slam(c, t, T_95W - .05, '95 万+ 播放 · 2.3 万赞！', 205, 90, '#FFD43B', S29 - T_95W + .15);
    },
  });
  flash(T_95W, '#FFD43B', .42, .25);
  sfx(T_95W, 'firework', -9); sfx(T_95W + .45, 'firework', -10);

  // S29 · 复盘终极数据对比柱状图 + 陪我一起笑骂 GPT 真蠢 + 活人感与人味最稀缺！
  const T_500 = AT('也是500播放'), T_LAUGH = AT('陪我一起笑'), T_HUMAN = AT('活人感太重要了');
  shot(S29, S30, {
    day: GOLDEN, fog: [54, 178], kicks: [[T_500, .7], [T_HUMAN, .6]],
    keys: [
      K(S29, [152.0, G + 5.0, 56.5], [152.0, G + 4.0, 42.0], 60),
      K(T_HUMAN, [155.0, G + 4.4, 54.0], [156.0, G + 3.4, 43.0], 56),
    ],
    lights: () => VX.light(154, G + 6, 44, WARM, 16, 1.5),
    act: t => {
      heige(153.2, G + 1, 46.2, { ...feel('laugh', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '露真脾气 大家最买账' });
      model('gpt', 157.8, G + 1, 45.8, 'sad', t, { k: .023, flip: true, tag: '又挨骂了...' });
      ppl(150.0, G + 1, 46.6, '群友', 'cheer', t, { tag: '哈哈哈太真实！', tagCol: '#FFD43B' });
      fireflies(t, 154, G + 2.5, 45, 8, 5, 6, [255, 218, 128], 26);
    },
    ui: (c, t) => {
      if (t < T_HUMAN - .8) {
        tagUI(c, '后台终极对比 · 算得头秃 500 播 vs 真人脾气近百万', 1, '#FFD43B');
        kineticBars(c, t, S29 + .15, T_HUMAN - .85, {
          x: 960, y: 468, w: 1180, h: 500,
          border: '#FFD43B', badge: '冰火对比', title: '死磕算法公式 vs 真实活人感（全网实测）',
          items: [
            { at: S29 + .2, ratio: .04, num: 108, fmt: v => `${v}`, label: 'Token科普', sub: '3个赞', col: '#72C9FE' },
            { at: T_500 - .2, ratio: .06, num: 500, fmt: v => `~${v}`, label: '套公式科普', sub: '算到头秃', col: '#72C9FE' },
            { at: T_500 + .4, ratio: .62, num: 60, fmt: v => `近${v}万`, label: '大白鹅吐槽', sub: '随手吐槽', col: '#FF9F43', big: true },
            { at: T_500 + .7, ratio: .73, num: 70, fmt: v => `近${v}万`, label: '气到不剪', sub: '直接原片', col: '#FF9F43', big: true },
            { at: T_500 + 1.0, ratio: .96, num: 95, fmt: v => `${v}万+`, label: '太颠了20秒', sub: '纯图一乐', col: '#FFD43B', big: true },
          ],
        });
      } else {
        warmBokeh(c, t, .26);
        editorialQuote(c, t, T_HUMAN - .5, S30 - .1,
          'AI 时代的稀缺物',
          '活人感太重要了',
          '人味，才是最稀缺的东西',
          { size1: 82, size2: 84, col1: '#FAF6EE', col2: '#FFD43B', bgA: .74 });
      }
    },
  });
  sfx(T_500, 'thud', -12); sfx(T_LAUGH, 'pop', -12); sfx(T_HUMAN, 'chime', -10);
})();
