// scenes/buquan_e.js: 第五幕与终章（S36–S46）— 凌晨 3:59 黑曜石钟楼《好了吗？》× 24h AI流水线 vs 暖灯人生弯路 × 日出暖屋花园终章
(() => {
  const N = window.BUQUAN;
  const { G, VX, D, K, shot, AT, A, sfx, flash, CHAPTERS,
    heige, clawd, model, ppl, prop, bubble, label,
    burst, riseSparks, orbitSparks, dataStream, fireflies,
    seg01, sm, easeOut3, easeOut5, lerp, fadeIO, outlined, panel, tagUI, slam, stamp,
    letterbox, chapterBanner, editorialQuote, midnightDial, holoBoard, worldSign, skyBeams, warmBokeh,
    CLOCK, CONTRAST, SUNRISE, AMBER, WARM, SUN, ALARM, ICE, ROSE, DEEP, NIGHT, DUSK, GOLDEN, DAWN, DAY } = N;

  const bob = (t, f = 4.6, h = .035) => -Math.abs(Math.sin(t * f)) * h;

  const S36 = A('说到这儿你可能觉得');
  const S37 = A('晚上12点');
  const S38 = A('我发给AI最多的一句话');
  const S39 = A('我一边跟朋友互相提醒');
  const S40 = A('直到最近我才突然反应过来');
  const S41 = A('AI是怎么活着的');
  const S42 = A('可你是活生生的人啊');
  const S43 = A('可放到人这几十年回头看');
  const S44 = A('所以今天这条视频');
  const S45 = A('追不动新模型了');
  const S45B = A('只要你在能努力的时候');
  const S46 = A('我以前改稿的时候');
  const END = D.len || 491.363;

  CHAPTERS.push([S36, '04 · 凌晨 3:59']);
  CHAPTERS.push([S41, '05 · 人的活法']);
  CHAPTERS.push([S44, '终章 · 好好过日子']);

  // S36 · 第 04 章：深邃星空下的巨型黑曜石金钟楼 + 3031 条消息实时极坐标钟盘！
  const T_3031 = AT('总共3031条');
  shot(S36, S37, {
    day: DEEP, fog: [44, 162],
    keys: [
      K(S36, [104.5, G + 4.8, 104.5], [108.0, G + 7.2, 82.0], 60),
      K(T_3031, [105.5, G + 4.2, 100.5], [108.0, G + 5.8, 84.0], 56),
    ],
    lights: () => {
      VX.light(108, G + 12, 84, WARM, 18, 1.55);
      VX.light(108, G + 3.5, 91, ICE, 11, 1.25);
    },
    act: t => {
      heige(108.0, G + 1, 92.2, { ...feel('thinking', onTwos(t)), view: 'q', poseR: 'chin' }, { tag: '我也一样会焦虑' });
      fireflies(t, 108, G + 2.5, 88, 9, 10, 8, [255, 218, 134], 42);
      riseSparks(t, 108, G + 2.6, 90.2, 2.2, 12.0, [255, 212, 59], 20, .55, .07);
    },
    ui: (c, t) => {
      if (t < S36 + 2.3) {
        chapterBanner(c, t, S36 + .05, S36 + 2.25, 'CHAPTER 04', '凌晨 3 点 59 分的 3031 条消息', '我并不是活明白了 · 我也一样怕慢一步', '#FFD43B');
      } else {
        tagUI(c, '自我解剖 · 4 个月给 AI 发了 3031 条真实消息', 1, '#FFD43B');
        midnightDial(c, t, S36 + 2.2, S37 + .4, S37, AT('凌晨3点59分'));
      }
    },
  });
  sfx(S36 + .1, 'whoosh', -12);

  // S37 · 晚上 12 点 → 104 天里 64 天凌晨敲字 → 最晚凌晨 3 点 59 分！
  const T_64 = AT('有64天'), T_359 = AT('凌晨3点59分');
  shot(S37, S38, {
    day: DEEP, fog: [42, 158],
    keys: [
      K(S37, [105.5, G + 4.2, 100.5], [108.0, G + 6.2, 83.5], 56),
      K(T_359, [107.0, G + 5.0, 96.8], [108.0, G + 8.5, 82.0], 52),
    ],
    lights: () => {
      VX.light(108, G + 12, 84, AMBER, 18, 1.55);
      VX.light(108, G + 3.2, 90.5, ICE, 10, 1.3);
    },
    act: t => {
      heige(108.0, G + 1, 92.2, { ...feel('sleepy', onTwos(t)), view: 'q', poseR: 'scratch' }, { tag: t >= T_359 ? '最晚 03:59' : '64/104 天凌晨在线' });
      fireflies(t, 108, G + 2.5, 88, 10, 12, 8, [255, 218, 134], 48);
      riseSparks(t, 108, G + 2.6, 90.2, 3.0, 14.0, [255, 212, 59], 26, .65, .075);
    },
    ui: (c, t) => {
      tagUI(c, '深夜实证 · 0 点找 AI 最多 最晚发在 03:59', 1, '#FF9F43');
      midnightDial(c, t, S37 - .4, S38 - .1, S37, T_359);
    },
  });
  sfx(S37 + .05, 'tick', -12); sfx(T_359, 'tick', -11);

  // S38 · 全片最安静、最扎心的 3 字呼吸瞬间：《好了吗？》
  const T_HAO = AT('好了吗');
  shot(S38, S39, {
    day: DEEP, fog: [38, 145],
    keys: [
      K(S38, [108.0, G + 3.8, 97.6], [108.0, G + 4.4, 86.0], 52),
      K(S39, [108.0, G + 3.6, 94.8], [108.0, G + 5.0, 85.0], 47),
    ],
    lights: () => VX.light(108, G + 5, 89, AMBER, 14, 1.35),
    act: t => {
      heige(108.0, G + 1, 92.2, { ...feel('sleepy', onTwos(t)), view: 'front' }, { tag: false });
      fireflies(t, 108, G + 2.2, 89, 8, 8, 6, [255, 218, 136], 44);
    },
    ui: (c, t) => {
      letterbox(c, 1);
      warmBokeh(c, t, .26);
      editorialQuote(c, t, S38 + .05, S39 - .06,
        '发 给 AI 最 多 的 一 句 话',
        t >= T_HAO - .25 ? '好 了 吗 ？' : '只 有 三 个 字',
        '',
        { size1: t >= T_HAO - .25 ? 120 : 84, col1: '#FFD43B', col2: '#A8A0C0', bgA: .74, foot: '4 个月里，一遍又一遍对着凌晨的屏幕敲下这三个字' });
    },
  });
  sfx(T_HAO, 'chime', -11);

  // S39 · 一边跟朋友互相提醒早点睡，一边熬到三四点
  const T_EFF = AT('压出双倍效率来');
  shot(S39, S40, {
    day: NIGHT, fog: [44, 155],
    keys: [
      K(S39, [105.0, G + 3.6, 98.2], [108.0, G + 2.8, 91.5], 54),
      K(S40, [110.5, G + 3.6, 97.6], [108.0, G + 2.8, 91.5], 53),
    ],
    lights: () => VX.light(108, G + 4.5, 91.5, WARM, 13, 1.35),
    act: t => {
      heige(107.4, G + 1, 92.2, { ...feel('nervous', onTwos(t)), view: 'q', poseR: 'scratch' }, { tag: '嘴上喊早睡 · 熬到三四点' });
      prop(109.6, G + 2.5 + Math.sin(t * 3) * .06, 91.2, 'cup', { k: .034 });
      prop(105.2, G + 2.6 + Math.cos(t * 4) * .08, 91.6, 'phone', { k: .032 });
      bubble(105.2, G + 3.3, 91.6, '身体重要，我要早点睡！', t, S39 + .4, T_EFF - .2);
      if (t >= T_EFF - .4) bubble(107.4, G + 3.3, 92.2, '我也怕慢一步啊...', t, T_EFF - .4, S40 - .1);
    },
    ui: (c, t) => {
      tagUI(c, '感同身受 · 我们都曾恨不得压出双倍效率', 1, '#72C9FE');
    },
  });
  sfx(S39 + .5, 'chat', -13);

  // S40 · 全片独家点题重锤：因为不知不觉间，我们开始拿 AI 的标准来要求自己了！
  const T_STD = AT('拿AI的标准');
  shot(S40, S41, {
    day: NIGHT, fog: [44, 158], kicks: [[T_STD, .95]],
    keys: [
      K(S40, [108.0, G + 5.0, 99.5], [108.0, G + 6.8, 82.0], 58),
      K(S41, [108.0, G + 6.4, 95.0], [108.0, G + 8.0, 82.0], 54),
    ],
    lights: () => VX.light(108, G + 10, 84, ICE, 18, 1.5),
    act: t => {
      fireflies(t, 108, G + 3, 88, 9, 10, 8, [132, 192, 255], 34);
    },
    ui: (c, t) => {
      if (t >= T_STD - .35) {
        skyBeams(c, t, .20, '114,201,254');
        editorialQuote(c, t, T_STD - .35, S41 - .08,
          'THE REAL ROOT CAUSE · 疲惫的真相',
          '不知不觉间',
          '我们开始拿 AI 的标准，来要求自己了',
          { size1: 72, size2: 74, col1: '#FAF6EE', col2: '#FFD43B', bgA: .80 });
      } else {
        tagUI(c, '追问根源 · 咱们这一代人为什么活得这么累？', 1, '#72C9FE');
      }
    },
  });
  flash(T_STD, '#72C9FE', .28, .20);
  sfx(T_STD, 'anvil_use', -10);

  // S41 · 冰冷 24h AI 最优解流水线（红蓝高速运转、卡顿、报错、不睡觉！）
  const T_24H = AT('24小时连轴转');
  shot(S41, S42, {
    day: NIGHT, fog: [44, 155], alert: true, kicks: [[AT('偏一点算报错'), .7]],
    keys: [
      K(S41, [143.2, G + 4.4, 101.2], [143.2, G + 3.1, 87.0], 58),
      K(T_24H, [143.8, G + 4.0, 99.0], [143.2, G + 3.1, 87.0], 56),
    ],
    lights: () => {
      VX.light(141, G + 6, 86, ALARM, 15, 1.5);
      VX.light(146, G + 6, 86, ICE, 14, 1.4);
    },
    act: t => {
      model('gpt', 139.2, G + 1, 89.2, 'cool', t, { k: .022, tag: '24h 连轴转' });
      model('deepseek', 143.2, G + 1, 89.2, 'determined', t, { k: .022, tag: '算概率 · 求最优解' });
      model('gemini', 147.2, G + 1, 89.2, 'excited', t, { k: .022, flip: true, tag: '两周迭代一版' });
      dataStream(t, 137.5, G + 2.4, 87.5, 149.5, G + 2.4, 87.5, [255, 90, 90], 24);
      dataStream(t * 1.4, 149.5, G + 4.8, 84.5, 137.5, G + 4.8, 84.5, [114, 201, 254], 20);
    },
    ui: (c, t) => {
      tagUI(c, '机器的活法 · 慢半秒算卡顿 偏一点算报错 24h 不睡觉', 1, '#FF5A5A');
      worldSign(c, 143.0, G + 9.2, 83.0, 'AI 最优解流水线', '0 误差 · 0 停歇 · 24h 在线', '#FF5A5A', 420);
    },
  });
  sfx(S41 + .15, 'glitch', -12); sfx(AT('偏一点算报错'), 'alarm', -14);

  // S42 · 绝美跨界摇镜！从红蓝 BUG 流水线缓缓横摇越过分界线，踏进暖灯人生弯路！
  const T_BUG = AT('全都是bug');
  shot(S42, S43, {
    day: t => lerp(NIGHT, DUSK, sm(seg01(t, S42, S43))), fog: [48, 168], kicks: [[T_BUG, .7]],
    keys: [
      K(S42, [146.0, G + 4.0, 97.5], [146.5, G + 3.0, 86.0], 56),
      K(T_BUG + 1.2, [154.0, G + 4.2, 98.0], [156.5, G + 3.0, 87.0], 58),
      K(S43, [159.5, G + 4.0, 98.5], [161.0, G + 2.8, 87.0], 56),
    ],
    lights: () => {
      VX.light(144, G + 5, 87, ALARM, 12, 1.3);
      VX.light(161, G + 5, 89, WARM, 16, 1.55);
    },
    act: t => {
      prop(145.5, G + 2.8 + Math.sin(t * 7) * .12, 87.5, 'bug', { k: .042 });
      prop(148.5, G + 3.2 + Math.cos(t * 7) * .12, 87.5, 'bug', { k: .038 });
      label(147.0, G + 4.8, 87.5, 'BUG · 报错', 30, '#FF5A5A', t, T_BUG - .2, S43);
      // 右侧暖灯弯路，黑哥迎着暖光缓缓走来！
      heige(159.8, G + 1, 90.2, { ...feel('happy', onTwos(t)), view: 'front', poseR: 'waveA' }, { tag: '可你是活生生的人啊' });
      fireflies(t, 161, G + 2.2, 89, 7, 5, 8, [255, 218, 128], 32);
    },
    ui: (c, t) => {
      tagUI(c, '人的活法 · 没法照着代码的标准答案跑', 1, '#FFD43B');
      if (t >= T_BUG && t < S43 - 1.2) stamp(c, t, T_BUG, 'BUG · 报错！', 480, 265, '#FF5A5A', 2.4);
    },
  });
  sfx(T_BUG, 'glitch', -12); sfx(S43 - 1.0, 'chime', -12);

  // S43 · 可放到人这几十年回头看：偏离计划的意外，把你送到了真正适合你的地方！
  const T_FIT = AT('真正适合你的地方');
  shot(S43, S44, {
    day: t => lerp(DUSK, GOLDEN, sm(seg01(t, S43, S44))), fog: [54, 180],
    keys: [
      K(S43, [160.5, G + 3.8, 99.5], [161.0, G + 2.8, 88.0], 56),
      K(S44, [161.5, G + 3.8, 93.0], [161.5, G + 2.8, 82.0], 54),
    ],
    lights: () => VX.light(161, G + 5, 88, SUN, 16, 1.5),
    act: t => {
      const hz = lerp(95.0, 84.5, seg01(t, S43, S44));
      const hx = 161 + Math.sin((hz - 78) * .28) * 2.4;
      heige(hx, G + 1, hz, { ...feel('relieved', onTwos(t)), view: 'back', walk: (95 - hz) * 1.1 }, { tag: '走着走着，就到了对的地方' });
      fireflies(t, 161, G + 2.2, 89, 8, 5.5, 10, [255, 222, 138], 42);
    },
    ui: (c, t) => {
      warmBokeh(c, t, .26);
      tagUI(c, '人生的弯路 · 偏离计划的意外 往往是更好的安排', 1, '#FFD43B');
      if (t >= T_FIT - .2) slam(c, t, T_FIT - .2, '送到了真正适合你的地方', 210, 74, '#FFD43B', S44 - T_FIT + .2, 0);
    },
  });
  sfx(T_FIT, 'enchant', -11);

  // S44 · 踏入日出暖屋花园露台（松绑开篇）：不列十个必学工具，只想跟你说几句实在话
  shot(S44, S45, {
    day: DAWN, fog: [58, 188],
    keys: [
      K(S44, [104.0, G + 5.2, 131.0], [109.0, G + 3.6, 114.0], 60),
      K(S45, [107.0, G + 4.2, 127.8], [108.0, G + 3.2, 116.5], 56),
    ],
    lights: () => {
      VX.light(108, G + 6, 118, SUN, 18, 1.55);
      VX.light(118, G + 4, 115, WARM, 14, 1.45);
    },
    act: t => {
      heige(107.0, G + 2, 118.8, { ...feel('happy', onTwos(t)), view: 'front', poseL: 'low', poseR: 'waveA' }, { tag: '坐下来歇会儿' });
      prop(104.2, G + 2.9, 118.4, 'cup', { k: .034 });
      fireflies(t, 108, G + 2.5, 118, 10, 6, 8, [255, 224, 146], 40);
      // 木屋温暖炊烟轻轻升起
      riseSparks(t, 121.5, G + 11.5, 110.5, .8, 4.5, [248, 240, 228], 12, .35, .14);
    },
    ui: (c, t) => {
      warmBokeh(c, t, .26);
      tagUI(c, '给屏幕前的你松绑 · 不列必学清单 只说几句实在话', 1, '#FFD43B');
    },
  });
  sfx(S44 + .15, 'chime', -12);

  // S45 · 温柔允许三连（歇两天 / 睡一觉 / 没关系）+ 破晓金日出！
  const T_REST = AT('可以歇两天吗'), T_SLEEP = AT('好好睡一觉吗'), T_OK = AT('一点关系都没有'), T_GOOD = AT('特别好');
  shot(S45, S45B, {
    day: t => lerp(DAWN, DAY, sm(seg01(t, S45, S45B))), fog: [60, 195],
    keys: [
      K(S45, [107.0, G + 4.2, 128.4], [108.0, G + 3.8, 116.5], 56),
      K(S45B, [108.2, G + 4.0, 127.0], [108.0, G + 3.8, 116.5], 54),
    ],
    lights: () => {
      VX.light(108, G + 7, 118, SUN, 20, 1.6);
      VX.light(118, G + 5, 115, WARM, 16, 1.45);
    },
    act: t => {
      heige(107.0, G + 2, 118.8, { ...feel('relieved', onTwos(t)), view: 'front', poseL: 'waveA', poseR: 'waveB' }, { tag: '慢慢来，不用急', dy: bob(t, 3.8, .025) });
      ppl(102.8, G + 2, 119.6, '上班族', 'happy', t, { tag: '松了口气', tagCol: '#FFD43B' });
      ppl(111.2, G + 2, 119.6, '群友', 'happy', t, { flip: true, tag: '过好自己的日子', tagCol: '#FFD43B' });
      fireflies(t, 108, G + 2.6, 118, 12, 6.5, 9, [255, 228, 156], 46);
      riseSparks(t, 121.5, G + 11.5, 110.5, .9, 5.0, [250, 244, 232], 14, .35, .14);
    },
    ui: (c, t) => {
      skyBeams(c, t, .18);
      warmBokeh(c, t, .28);
      tagUI(c, '允许自己慢下来 · 追不动就歇两天 没关系', 1, '#FFD43B');
      const cards = [
        [T_REST - .1,  360, '追不动新模型了？', '可以歇两天', '#72C9FE'],
        [T_SLEEP - .1, 960, '看不懂英文术语？', '关手机好好睡一觉', '#FFD43B'],
        [T_OK - .6,   1560, '没靠 AI 一夜翻身？', '一点关系都没有', '#FF9F43'],
      ];
      cards.forEach(([ct, cx, q, ans, col]) => {
        if (t < ct) return;
        const a = fadeIO(t, ct, S45B - .15, .28, .28);
        const p = easeOut5(seg01(t, ct, ct + .45));
        c.save(); c.globalAlpha = a;
        const y0 = 122 + (1 - p) * 24;
        panel(c, cx - 255, y0, 510, 130, col, 'rgba(16,13,28,.88)', 16);
        outlined(c, q, cx, y0 + 40, 24, '#D8D2E8', { lw: 0, shadow: false, w: 700 });
        outlined(c, ans, cx, y0 + 88, 35, col, { lw: 4, w: 900 });
        c.restore();
      });
    },
  });
  sfx(T_REST, 'pop', -13); sfx(T_SLEEP, 'pop', -13); sfx(T_OK, 'chime', -11);

  // S45B · 日出宽画幅温情：只要你在能努力的时候认真做过，成了特别好，没成也是老天拐了个弯
  const T_BEND = AT('老天爷拐了个弯');
  shot(S45B, S46, {
    day: DAY, fog: [62, 200],
    keys: [
      K(S45B, [104.5, G + 4.4, 127.0], [108.5, G + 3.4, 115.0], 56),
      K(S46, [111.5, G + 4.2, 126.5], [108.0, G + 3.4, 115.0], 54),
    ],
    lights: () => {
      VX.light(108, G + 8, 118, SUN, 20, 1.65);
      VX.light(118, G + 5, 115, WARM, 16, 1.5);
    },
    act: t => {
      heige(107.0, G + 2, 118.8, { ...feel('happy', onTwos(t)), view: 'front', poseL: 'out', poseR: 'cheer' }, { tag: '全力以赴过，就很好', dy: bob(t, 4, .03) });
      ppl(102.6, G + 2, 119.6, '上班族', 'cheer', t, { tag: '成了特别好', tagCol: '#FFD43B' });
      ppl(111.6, G + 2, 119.6, '老婆', 'happy', t, { flip: true, tag: '没成也有更好的安排', tagCol: '#FF9F43' });
      fireflies(t, 108, G + 2.8, 118, 13, 7, 9, [255, 228, 156], 52);
      riseSparks(t, 121.5, G + 11.5, 110.5, .9, 5.2, [250, 244, 232], 14, .35, .14);
    },
    ui: (c, t) => {
      skyBeams(c, t, .22);
      warmBokeh(c, t, .28);
      tagUI(c, '给努力过的自己 · 别急着否定自己', 1, '#FFD43B');
      if (t >= T_BEND - .2) slam(c, t, T_BEND - .2, '老天爷拐了个弯，留份更适合你的', 210, 62, '#FFD43B', S46 - T_BEND + .15, 0);
    },
  });
  sfx(T_BEND, 'enchant', -11);

  // S46 · 终极日出谢幕：《工作只是手段，生活才是目的》＋ 全家福微笑挥手收尾！
  const T_WORK = AT('工作只是手段'), T_THANK = AT('感谢你能看到这里'), T_SIGN = AT('以后用AI工具');
  shot(S46, END + .2, {
    day: DAY, fog: [64, 205],
    keys: [
      K(S46, [108.0, G + 4.2, 125.8], [108.0, G + 3.4, 115.5], 54),
      K(T_THANK, [108.0, G + 4.4, 127.8], [108.0, G + 3.5, 115.5], 56),
      K(END, [108.0, G + 5.6, 131.5], [108.0, G + 4.2, 114.5], 60),
    ],
    lights: () => {
      VX.light(108, G + 8, 118, SUN, 22, 1.65);
      VX.light(118, G + 5, 115, WARM, 16, 1.5);
    },
    act: t => {
      heige(107.0, G + 2, 118.8, { ...feel('happy', onTwos(t)), view: 'front', poseL: 'waveA', poseR: 'waveB' }, { tag: '问问黑哥', dy: bob(t, 4, .03) });
      model('deepseek', 104.2, G + 2, 119.2, 'happy', t, { k: .022, tag: 'DeepSeek' });
      model('doubao', 109.8, G + 2, 119.2, 'happy', t, { k: .022, flip: true, tag: '豆包' });
      model('gpt', 101.6, G + 2, 119.8, 'relieved', t, { k: .021, tag: 'GPT' });
      clawd(112.2, G + 2, 119.8, { ...feel('happy', onTwos(t)) }, { k: .018, flip: true, tag: 'Claude' });
      fireflies(t, 108, G + 2.8, 118, 14, 7.5, 10, [255, 228, 156], 54);
      riseSparks(t, 121.5, G + 11.5, 110.5, .9, 5.2, [250, 244, 232], 14, .35, .14);
    },
    ui: (c, t) => {
      skyBeams(c, t, .24);
      warmBokeh(c, t, .30);
      if (t >= T_WORK - .25 && t < T_THANK - .15) {
        letterbox(c, 1);
        editorialQuote(c, t, T_WORK - .25, T_THANK - .15,
          '送 给 屏 幕 前 的 你',
          '工作只是手段',
          '生活才是目的',
          { size1: 96, size2: 102, col1: '#FAF6EE', col2: '#FFD43B', bgA: .74, foot: 'AI 也一样 · 工具学不完，好好过日子才是目的' });
      } else if (t >= T_THANK - .1) {
        tagUI(c, '问问黑哥 · 慢慢来，不用着急', 1, '#FFD43B');
        if (t < T_SIGN - .15) {
          const qa = fadeIO(t, T_THANK, T_SIGN - .15, .35, .35);
          c.save(); c.globalAlpha = qa;
          outlined(c, '让你心里稍微松了口气，那就够了', 960, 215, 56, '#FFD43B', { lw: 8, w: 900 });
          c.restore();
        }
      }
    },
  });
  sfx(T_WORK, 'chime', -10); sfx(T_THANK, 'heart', -12);
})();
