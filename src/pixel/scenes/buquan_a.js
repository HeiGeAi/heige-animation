// scenes/buquan_a.js: 第一幕（S01–S09）— 反直觉破冰 × 深夜焦虑 × 刘晓燕真实视频巨幕 × 核心反转金句
(() => {
  const N = window.BUQUAN;
  const { G, VX, K, shot, AT, A, sfx, flash, CHAPTERS,
    heige, model, ppl, prop, bubble,
    burst, riseSparks, orbitSparks, ringPulse, dataStream, fireflies,
    seg01, sm, lerp, tagUI, slam, stamp, letterbox, editorialQuote,
    worldScreen, worldSign, skyBeams, warmBokeh,
    ANXIETY, AMBER, WARM, SUN, ALARM, ICE, DEEP, NIGHT, DUSK, GOLDEN } = N;

  const bob = (t, f = 5.2, h = .04) => -Math.abs(Math.sin(t * f)) * h;

  const S01 = 0;
  const S02 = A('但今天这条视频');
  const S03 = A('谁不想走在时代前面啊');
  const S04 = A('我也想');
  const S05 = A('所以我每天睁开眼');
  const S06 = A('可是最近我刷到一条视频');
  const S07 = A('看完那条视频');
  const S08 = A('我顺手翻了翻这些年走过的路');
  const S09 = A('AI每天都在帮人找最优');
  const S10 = A('先跟你说个前阵子的事');

  CHAPTERS.push([0, '序幕 · 不劝你学AI']);

  // S01 · 0.0s 生死首帧：深夜焦虑赛博广场，红蓝警示“赶紧学AI”，黑哥挺身迎镜头
  const T_HURRY = AT('赶紧学AI'), T_OUT = AT('慢一步就要被淘汰');
  shot(S01, S02, {
    day: NIGHT, fog: [44, 155], alert: t => t >= T_OUT - .1, kicks: [[T_HURRY, .65], [T_OUT, .95]],
    keys: [
      K(0, [64.0, G + 4.0, 56.2], [64.0, G + 3.4, 43.0], 62),
      K(T_OUT, [64.0, G + 3.6, 53.2], [64.0, G + 3.1, 44.5], 56),
    ],
    lights: t => {
      VX.light(55, G + 5, 42, ICE, 12, 1.3);
      VX.light(73, G + 5, 42, t >= T_HURRY ? ALARM : AMBER, 13, 1.45);
      VX.light(64, G + 4, 46, WARM, 11, 1.25);
    },
    act: t => {
      heige(64.0, G + 2, 45.6, { ...feel(t >= T_OUT ? 'determined' : 'neutral', onTwos(t)), view: 'front', poseR: t >= T_HURRY ? 'point' : 'down' }, { tag: '黑哥 · AI 博主' });
      model('deepseek', 58.6, G + 1, 43.8, 'excited', t, { k: .022, tag: '新模型' });
      model('gpt', 69.4, G + 1, 43.8, 'smug', t, { k: .022, flip: true, tag: '别掉队！' });
      if (t >= T_HURRY) {
        dataStream(t, 54, G + 6, 40, 64, G + 3.5, 45, [114, 201, 254], 14);
        dataStream(t, 74, G + 6, 40, 64, G + 3.5, 45, [255, 90, 90], 14);
      }
    },
    ui: (c, t) => {
      tagUI(c, '开场 · 满屏都在喊“赶紧学 AI”的时代', 1, t >= T_OUT ? '#FF5A5A' : '#72C9FE');
      if (t >= T_HURRY && t < T_OUT) worldSign(c, 64, G + 7.2, 35, '赶紧学 AI！', '全网都在制造焦虑', '#FF5A5A', 420);
      if (t >= T_OUT) slam(c, t, T_OUT, '慢一步就要被淘汰？！', 215, 84, '#FF5A5A', S02 - T_OUT + .1);
    },
  });
  sfx(.08, 'whoosh', -12); sfx(T_OUT, 'alarm', -14);

  // S02 · 反直觉破冰：红灯骤灭，金光照亮黑哥，全屏黑哥黄大字落锤！
  const T_NO = AT('不想劝你赶紧学AI');
  shot(S02, S03, {
    day: DUSK, fog: [50, 165], kicks: [[T_NO, .95]],
    keys: [
      K(S02, [64.0, G + 3.5, 52.8], [64.0, G + 3.0, 45.2], 54),
      K(S03, [64.0, G + 3.4, 51.0], [64.0, G + 3.0, 45.2], 51),
    ],
    lights: () => VX.light(64, G + 5, 46, SUN, 16, 1.55),
    act: t => {
      heige(64.0, G + 2, 45.6, { ...feel('happy', onTwos(t)), view: 'front', poseL: 'low', poseR: 'waveA' }, { tag: '今天先不贩卖焦虑', dy: bob(t, 4, .03) });
      if (t >= T_NO) {
        ringPulse(t, 1.4, 64.0, G + 2.1, 45.6, 3.6, [255, 212, 59], 20, .08);
        riseSparks(t, 64.0, G + 2.0, 45.6, 6.0, 6.0, [255, 212, 59], 20, .9, .07);
      }
    },
    ui: (c, t) => {
      skyBeams(c, t, .20);
      tagUI(c, '走心特别篇 · 今天先说句实在话', 1, '#FFD43B');
      if (t >= T_NO - .08) slam(c, t, T_NO - .08, '今天，我不想劝你赶紧学 AI', 210, 82, '#FFD43B', S03 - T_NO + .12, -.01);
    },
  });
  flash(T_NO, '#FFD43B', .34, .22);
  sfx(T_NO, 'chime', -10);

  // S03 · 先认怂共情：谁不想走在时代前面、多挣点钱？
  const T_MONEY = AT('多挣点钱');
  shot(S03, S04, {
    day: DUSK, fog: [52, 165],
    keys: [
      K(S03, [61.5, G + 3.7, 54.0], [64.0, G + 2.8, 45.5], 57),
      K(S04, [66.2, G + 3.7, 53.6], [64.0, G + 2.8, 45.5], 56),
    ],
    lights: () => VX.light(64, G + 5, 46, WARM, 14, 1.35),
    act: t => {
      heige(64.0, G + 2, 45.6, { ...feel('thinking', onTwos(t)), view: 'q', poseR: 'chin' }, { tag: '谁不想把每件事干成？' });
      ppl(59.6, G + 1, 46.8, '上班族', 'cheer', t, { tag: '想走在前面' });
      ppl(68.4, G + 1, 46.8, '群友', 'cheer', t, { flip: true, tag: '想少走弯路' });
      prop(64.0, G + 4.8 + Math.sin(t * 4) * .12, 45.4, 'star', { k: .036 });
      if (t >= T_MONEY) orbitSparks(t, 64.0, G + 3.2, 45.6, 1.8, [255, 212, 59], 8, 2.8, .07);
    },
    ui: (c, t) => {
      tagUI(c, '大实话 · 谁不想少走弯路 多挣点钱', 1, '#FFD43B');
    },
  });
  sfx(T_MONEY, 'coin', -12);

  // S04 · 近景认怂：“我也想！”
  shot(S04, S05, {
    day: GOLDEN, fog: [52, 165], kicks: [[S04 + .12, .7]],
    keys: [
      K(S04, [64.0, G + 3.3, 50.2], [64.0, G + 3.0, 45.6], 48),
      K(S05, [64.0, G + 3.3, 49.4], [64.0, G + 3.0, 45.6], 46),
    ],
    lights: () => VX.light(64, G + 4.5, 46, SUN, 14, 1.5),
    act: t => {
      heige(64.0, G + 2, 45.6, { ...feel('laugh', onTwos(t)), view: 'front', poseL: 'cheer', poseR: 'cheer' }, { tag: '我一样也想！', dy: bob(t, 7, .07) });
      burst(t, S04 + .1, 64.0, G + 3.4, 45.6, [255, 212, 59], 22);
    },
    ui: (c, t) => {
      slam(c, t, S04 + .08, '我也想！', 225, 108, '#FFD43B', S05 - S04);
    },
  });
  sfx(S04 + .1, 'pop', -11);

  // S05 · 每天睁眼盯新模型，半夜三四点还在折腾工具
  const T_MID = AT('半夜三四点');
  shot(S05, S06, {
    day: t => lerp(DUSK, NIGHT, sm(seg01(t, S05, T_MID + 1))), fog: [44, 155],
    keys: [
      K(S05, [61.0, G + 4.2, 53.8], [64.0, G + 3.0, 44.0], 58),
      K(T_MID, [65.5, G + 3.6, 51.4], [64.0, G + 2.9, 45.0], 53),
    ],
    lights: t => {
      VX.light(64, G + 4, 45.5, ICE, 13, 1.45);
      if (t >= T_MID) VX.light(64, G + 6, 42, ALARM, 10, 1.1);
    },
    act: t => {
      heige(64.0, G + 2, 45.6, { ...feel(t >= T_MID ? 'nervous' : 'confused', onTwos(t)), view: 'q', poseR: 'scratch' }, { tag: t >= T_MID ? '凌晨 3:00 还在折腾' : '睁眼就盯新模型' });
      prop(64.0, G + 3.3, 44.6, 'laptop', { k: .034 });
      model('deepseek', 59.8, G + 1, 43.2, 'excited', t, { k: .021, tag: '又发新版了！' });
      model('doubao', 68.2, G + 1, 43.2, 'excited', t, { k: .021, flip: true, tag: '快看新功能！' });
      model('gemini', 61.5, G + 1, 41.2, 'happy', t, { k: .020, tag: '更新日志 +99' });
      model('gpt', 66.5, G + 1, 41.2, 'smug', t, { k: .020, flip: true, tag: '又出新模型' });
      if (t >= T_MID) bubble(64.0, G + 3.9, 45.6, '生怕自己跟不上时代...', t, T_MID, S06 - .1);
    },
    ui: (c, t) => {
      tagUI(c, '真实日常 · 每天追模型 凌晨三四点还在折腾', 1, '#72C9FE');
    },
  });
  sfx(S05 + .15, 'type_burst', -13);

  // S06 · 图 1 刘晓燕老师真实视频巨幕（不打码，暖金光束缓缓点亮！）
  const T_NONE = AT('最后一样都没得到'), T_HAP = AT('特别开心');
  shot(S06, S07, {
    day: t => lerp(NIGHT, DUSK, sm(seg01(t, S06, T_HAP))), fog: [48, 165],
    keys: [
      K(S06, [64.0, G + 4.8, 55.6], [64.0, G + 5.8, ANXIETY.scrZ], 58),
      K(T_HAP, [64.0, G + 4.5, 53.2], [64.0, G + 5.6, ANXIETY.scrZ], 55),
    ],
    lights: () => VX.light(64, G + 7, 38, WARM, 16, 1.5),
    act: t => {
      heige(56.6, G + 2, 47.0, { ...feel('thinking', onTwos(t)), view: 'q', poseR: 'chin' }, { tag: '静静看完' });
      fireflies(t, 64, G + 2.2, 42, 7, 6, 6, [255, 218, 136], 28);
    },
    ui: (c, t) => {
      warmBokeh(c, t, .20);
      tagUI(c, '触动瞬间 · 晓燕老师聊自己这半辈子', 1, '#FFD43B');
      worldScreen(c, t, S06 + .2, S07 - .1, {
        key: 'm01_xiaoyan',
        x: 1090, y: 472, w: 1020, maxH: 640,
        beamFrom: [56.6, G + 3.4, 47.0],
        border: '#FFD43B',
        badge: '原视频画面',
        title: '晓燕老师：“我想要的都没得到过，但我过得很开心”',
      });
      if (t >= T_NONE && t < T_HAP) stamp(c, t, T_NONE, '一样都没得到', 330, 290, '#72C9FE', T_HAP - T_NONE + .3);
      if (t >= T_HAP) stamp(c, t, T_HAP, '却过得特别开心', 330, 415, '#FFD43B', S07 - T_HAP + .1);
    },
  });
  sfx(S06 + .25, 'toast', -12); sfx(T_HAP, 'chime', -12);

  // S07 · 看完那条视频，一个人坐在电脑前愣了好半天（电影呼吸镜头）
  shot(S07, S08, {
    day: DEEP, fog: [42, 145],
    keys: [
      K(S07, [62.2, G + 3.4, 51.8], [64.0, G + 2.9, 45.6], 52),
      K(S08, [63.2, G + 3.2, 49.8], [64.0, G + 2.9, 45.6], 48),
    ],
    lights: () => VX.light(64, G + 3.6, 45.2, AMBER, 10, 1.3),
    act: t => {
      heige(64.0, G + 2, 45.6, { ...feel('thinking', onTwos(t)), view: 'q', poseR: 'chin' }, { tag: false });
      prop(64.8, G + 3.1, 44.9, 'laptop', { k: .032 });
      fireflies(t, 64, G + 2.0, 45, 5, 4.5, 5, [255, 212, 130], 24);
    },
    ui: (c, t) => {
      letterbox(c, sm(seg01(t, S07, S07 + .5)));
      warmBokeh(c, t, .24);
    },
  });

  // S08 · 顺手翻了翻这些年走过的路，又打开后台数据看了一遍
  const T_IRON = AT('一件挺讽刺的事');
  shot(S08, S09, {
    day: DUSK, fog: [48, 160],
    keys: [
      K(S08, [64.0, G + 4.2, 53.8], [64.0, G + 3.4, 43.0], 58),
      K(S09, [66.2, G + 4.5, 52.0], [64.0, G + 3.6, 42.0], 56),
    ],
    lights: () => VX.light(64, G + 5, 44, WARM, 14, 1.4),
    act: t => {
      heige(64.0, G + 2, 45.6, { ...feel('surprised', onTwos(t)), view: 'q', poseL: 'out' }, { tag: '翻遍后台与旧路' });
      prop(60.5, G + 3.8 + Math.sin(t * 3) * .12, 43.5, 'book', { k: .036 });
      prop(67.5, G + 3.8 + Math.cos(t * 3) * .12, 43.5, 'laptop', { k: .036 });
      dataStream(t, 60.5, G + 3.8, 43.5, 67.5, G + 3.8, 43.5, [255, 212, 59], 16);
    },
    ui: (c, t) => {
      tagUI(c, '回望复盘 · 翻看走过的路与真实后台', 1, '#FFD43B');
      if (t >= T_IRON) slam(c, t, T_IRON, '发现一件挺讽刺的事', 215, 78, '#FFD43B', S09 - T_IRON + .1);
    },
  });
  sfx(S08 + .2, 'page', -12);

  // S09 · 全片核心反转命题（纯净电影排字卡）
  const T_UNEXP = AT('全是我当年没想到的事');
  shot(S09, S10, {
    day: GOLDEN, fog: [52, 170], kicks: [[T_UNEXP, .6]],
    keys: [
      K(S09, [64.0, G + 4.8, 54.0], [64.0, G + 4.2, 42.0], 58),
      K(S10, [64.0, G + 5.2, 51.0], [64.0, G + 4.6, 40.0], 54),
    ],
    lights: () => VX.light(64, G + 6, 44, SUN, 16, 1.5),
    act: t => {
      fireflies(t, 64, G + 2.5, 44, 8, 6, 6, [255, 218, 128], 36);
      riseSparks(t, 64, G + 2, 44, 8, 7, [255, 212, 59], 20, .7, .07);
    },
    ui: (c, t) => {
      skyBeams(c, t, .22);
      editorialQuote(c, t, S09 + .1, S10 - .1,
        'CORE PARADOX · 全片最讽刺的真相',
        'AI 每天都在帮人找最优解',
        '把我带到现在的，全是当年没想到的事',
        { size1: 72, size2: 74, col1: '#72C9FE', col2: '#FFD43B', bgA: .76 });
    },
  });
  sfx(T_UNEXP, 'enchant', -11);
})();
