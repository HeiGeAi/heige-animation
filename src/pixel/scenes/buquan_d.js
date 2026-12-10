// scenes/buquan_d.js: 第四幕（S30–S35）— 删库实时崩塌 → 117万永生记忆金库升起 × 81决定减法回廊 × 勿复活巨印 × 百万宇宙科普天文台
(() => {
  const N = window.BUQUAN;
  const { G, VX, K, shot, AT, A, sfx, fillEdit, flash, CHAPTERS,
    heige, ppl, prop, bubble, label,
    burst, riseSparks, orbitSparks, ringPulse, fireflies,
    seg01, sm, lerp, tagUI, slam, stamp, chapterBanner, holoBoard, worldSign, skyBeams, warmBokeh,
    VAULT, AMBER, WARM, SUN, ALARM, ICE, VIOLET, NIGHT, DUSK, GOLDEN } = N;

  const S30 = A('再说一件我以前觉得天塌了的事');
  const S31 = A('可就是那次把我摔懵的事故');
  const S32 = A('后来我翻过自己的决策记录');
  const S33 = A('有的小工具我当天刚装上');
  const S34 = A('当年我做宇宙科普');
  const S35 = A('每次放弃');
  const S36 = A('说到这儿你可能觉得');

  CHAPTERS.push([S30, '03 · 失去与减法']);

  // S30 · 实时体素大崩塌！同事误删数据库 -> 整面蓝色数据库巨墙一块块轰然炸碎清空！
  const T_DEL = AT('把数据库删了'), T_EMPTY = AT('心里空落落的');
  // 实时体素坍塌动画（分 4 波自上而下炸空老数据库 x=54..64, y=G+1..G+9, z=81..83！）
  fillEdit(T_DEL,       54, G + 7, 81, 64, G + 9, 83, 0);
  fillEdit(T_DEL + .25, 54, G + 5, 81, 64, G + 6, 83, 0);
  fillEdit(T_DEL + .50, 54, G + 3, 81, 64, G + 4, 83, 0);
  fillEdit(T_DEL + .75, 54, G + 1, 81, 64, G + 2, 83, 0);

  shot(S30, S31, {
    day: NIGHT, fog: [44, 152], alert: t => t >= T_DEL && t < T_EMPTY, kicks: [[T_DEL, 1.35], [T_DEL + .4, .95], [T_DEL + .75, .8]],
    keys: [
      K(S30, [59.0, G + 4.4, 98.2], [59.0, G + 3.4, 84.0], 60),
      K(T_DEL, [59.0, G + 4.0, 96.4], [59.0, G + 3.4, 84.0], 58),
      K(T_EMPTY, [59.0, G + 3.4, 95.6], [59.0, G + 2.5, 85.8], 55),
    ],
    lights: t => {
      VX.light(59, G + 6, 84, t >= T_DEL && t < T_EMPTY ? ALARM : ICE, 15, 1.45);
    },
    act: t => {
      const dead = t >= T_DEL;
      ppl(56.0, G + 1, 86.2, '同事', dead ? 'panic' : 'neutral', t, { shake: dead, tag: dead ? '误删数据库了！！' : '老数据库', tagCol: '#FF7B73' });
      heige(61.4, G + 1, 86.4, { ...feel(t >= T_EMPTY ? 'sad' : dead ? 'shock' : 'thinking', onTwos(t)), view: 'q', flip: true, poseL: dead ? 'cover' : 'down' }, { tag: t >= T_EMPTY ? '心里空落落的...' : '当年以为天塌了' });
      if (dead && t < T_DEL + 1.5) {
        burst(t, T_DEL, 59.0, G + 7.5, 82.5, [255, 90, 90], 28);
        burst(t, T_DEL + .35, 57.0, G + 5.0, 82.5, [114, 201, 254], 24);
        burst(t, T_DEL + .70, 61.0, G + 2.5, 82.5, [255, 168, 76], 24);
      }
    },
    ui: (c, t) => {
      if (t < S30 + 2.2) {
        chapterBanner(c, t, S30 + .05, S30 + 2.15, 'CHAPTER 03', '以为天塌下来的失去', '删库事故 · 81 个决定的减法 · 百万科普拐弯', '#FF7B73');
      } else {
        tagUI(c, '至暗意外 · 数据库被误删 多年积累一下子全没了', 1, '#FF5A5A');
      }
      if (t >= T_DEL && t < T_EMPTY) slam(c, t, T_DEL, '数据库全没了！', 205, 92, '#FF5A5A', T_EMPTY - T_DEL + .1);
    },
  });
  flash(T_DEL, '#FF4A4A', .45, .28);
  sfx(T_DEL, 'boom', -9); sfx(T_DEL + .35, 'break_glass', -10); sfx(T_DEL + .7, 'break_stone', -10);

  // S31 · 绝地重建！117 万永生记忆金库一层层拔地而起（实时 fillEdit 建造动画！）
  const T_BUILD = AT('先防丢失的记忆库'), T_117 = AT('117万多条记录');
  fillEdit(T_BUILD - .3, 54, G + 1, 81, 64, G + 3, 83, 'obsidian');
  fillEdit(T_BUILD + .1, 55, G + 4, 81, 63, G + 6, 83, 'bqGold');
  fillEdit(T_BUILD + .5, 54, G + 7, 81, 64, G + 9, 83, 'obsidian');
  fillEdit(T_BUILD + .8, 55, G + 10, 81, 63, G + 10, 83, 'bqGold');
  fillEdit(T_BUILD + .9, 58, G + 11, 82, 60, G + 11, 82, 'bqLantern');

  shot(S31, S32, {
    day: t => lerp(NIGHT, GOLDEN, sm(seg01(t, T_BUILD, T_117 + 1))), fog: [50, 172], kicks: [[T_BUILD, .8], [T_117, .9]],
    keys: [
      K(S31, [59.0, G + 4.4, 98.8], [59.0, G + 3.8, 84.0], 60),
      K(T_117, [59.0, G + 5.0, 97.4], [59.0, G + 4.4, 83.5], 58),
    ],
    lights: () => VX.light(59, G + 8, 84, SUN, 18, 1.65),
    act: t => {
      heige(59.0, G + 1, 88.2, { ...feel('proud', onTwos(t)), view: 'front', poseL: 'out', poseR: 'cheer' }, { tag: '防丢失 · 永生记忆库' });
      if (t >= T_BUILD) {
        riseSparks(t, 59.0, G + 2.0, 82.5, 11.0, 11.0, [255, 212, 59], 34, 1.3, .085);
        ringPulse(t, 1.5, 59.0, G + 2.2, 82.5, 5.2, [255, 212, 59], 20, .08);
      }
    },
    ui: (c, t) => {
      if (t >= T_BUILD) skyBeams(c, t, .22);
      tagUI(c, '坏事变底座 · 删库事故逼出了 117 万条记忆库', 1, '#FFD43B');
      if (t >= T_117 - .2) {
        const num = Math.round(1179835 * sm(seg01(t, T_117 - .2, T_117 + 1.4)));
        slam(c, t, T_117 - .1, `${num.toLocaleString('en-US').replace(/,/g, ' ')} 条记录`, 205, 82, '#FFD43B', S32 - T_117 + .2, 0);
      }
      worldSign(c, 59.0, G + 12.6, 82.0, '永生记忆金库', '先防丢 · 每天最离不开的底座', '#FFD43B', 420);
    },
  });
  flash(T_BUILD, '#FFD43B', .34, .22);
  sfx(T_BUILD, 'place', -10); sfx(T_BUILD + .4, 'place', -10); sfx(T_117, 'levelup', -10);

  // S32 · 81 个决定减法回廊：讲到“停掉、删掉、放弃”时，3 根工具灯柱实时熄灭削平！
  const T_81 = AT('81个决定'), T_STOP = AT('停掉'), T_DEL2 = AT('删掉'), T_GIVE = AT('放弃');
  fillEdit(T_STOP, 68, G + 3, 82, 68, G + 6, 82, 0);
  fillEdit(T_DEL2, 72, G + 3, 82, 72, G + 6, 82, 0);
  fillEdit(T_GIVE, 76, G + 3, 82, 76, G + 6, 82, 0);

  shot(S32, S33, {
    day: DUSK, fog: [50, 168], kicks: [[T_STOP, .65], [T_DEL2, .65], [T_GIVE, .75]],
    keys: [
      K(S32, [72.5, G + 4.4, 97.4], [73.0, G + 3.0, 83.5], 58),
      K(T_STOP, [73.5, G + 4.0, 95.8], [73.0, G + 2.9, 83.5], 56),
    ],
    lights: () => VX.light(73, G + 6, 84, WARM, 15, 1.4),
    act: t => {
      heige(73.0, G + 1, 87.2, { ...feel('determined', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '81 个决定 · 一半在做减法' });
      if (t >= T_STOP) burst(t, T_STOP, 68, G + 5, 82, [255, 120, 100], 18);
      if (t >= T_DEL2) burst(t, T_DEL2, 72, G + 5, 82, [255, 120, 100], 18);
      if (t >= T_GIVE) burst(t, T_GIVE, 76, G + 5, 82, [255, 120, 100], 18);
    },
    ui: (c, t) => {
      tagUI(c, '决策复盘 · 81 条拍板记录里 差不多一半在砍东西', 1, '#FFD43B');
      if (t >= T_STOP) {
        holoBoard(c, 1465, 360, 620, 260, '81 个真实拍板统计', '做减法', '#FFD43B', [
          ['做加法 / 追新风口：不到一半', '#72C9FE', null],
          ['停掉 · 删掉 · 放弃：约 40 条', '#FF7B73', 'rgba(255,90,90,.16)'],
          ['真正跑顺，靠的是敢砍掉错的', '#FFD43B', null],
        ]);
      }
    },
  });
  sfx(T_81, 'page', -12); sfx(T_STOP, 'break_wood', -11); sfx(T_DEL2, 'break_wood', -11); sfx(T_GIVE, 'chestclose', -10);

  // S33 · 当天装上当天删掉 ＋ 巨型印章“勿复活”重重砸落！
  const T_WUFU = AT('勿复活');
  shot(S33, S34, {
    day: DUSK, fog: [50, 165], kicks: [[T_WUFU, 1.1]],
    keys: [
      K(S33, [73.0, G + 3.6, 96.2], [73.0, G + 2.4, 86.5], 55),
      K(T_WUFU, [73.0, G + 3.4, 94.8], [73.0, G + 2.4, 86.5], 53),
    ],
    lights: () => VX.light(73, G + 5, 87, AMBER, 13, 1.35),
    act: t => {
      heige(71.2, G + 1, 87.2, { ...feel('cool', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '用不到？当天直接删！' });
      prop(74.8, G + 2.5, 86.8, 'trash', { k: .042 });
      prop(74.8, G + 4.0 - Math.min(1.2, Math.max(0, t - S33 - .5) * .6), 86.8, 'laptop', { k: .028 });
      if (t >= T_WUFU) burst(t, T_WUFU, 74.8, G + 2.6, 86.8, [255, 90, 90], 24);
    },
    ui: (c, t) => {
      tagUI(c, '绝不内耗 · 当天装上觉得用不到 当天就删', 1, '#FF9F43');
      if (t >= T_WUFU - .05) stamp(c, t, T_WUFU - .05, '勿 复 活', 1390, 260, '#FF5A5A', S34 - T_WUFU + .15);
    },
  });
  flash(T_WUFU, '#FF5A5A', .28, .18);
  sfx(T_WUFU, 'anvil', -9);

  // S34 · 当年宇宙科普单条早就跑出过 100 多万播放，还是选择停下来拐弯
  const T_100W = AT('100多万播放'), T_TURN = AT('停下来拐弯');
  shot(S34, S35, {
    day: NIGHT, fog: [48, 165], kicks: [[T_100W, .6]],
    keys: [
      K(S34, [55.0, G + 5.2, 111.8], [53.2, G + 3.8, 97.5], 60),
      K(T_TURN, [57.2, G + 4.4, 109.6], [54.6, G + 3.2, 98.5], 56),
    ],
    lights: () => {
      VX.light(51, G + 7, 97, VIOLET, 16, 1.5);
      VX.light(57, G + 4, 100, WARM, 12, 1.3);
    },
    act: t => {
      const turnU = sm(seg01(t, T_TURN - .3, S35));
      const hx = lerp(52.0, 57.5, turnU);
      heige(hx, G + 1, 100.8, { ...feel('determined', onTwos(t)), view: turnU > .1 ? 'side' : 'q', walk: turnU * 6 }, { tag: turnU > .3 ? '转身拐弯' : '曾跑出百万爆款' });
      prop(51.0, G + 10.2 + Math.sin(t * 2.5) * .15, 96.5, 'star', { k: .042 });
      orbitSparks(t, 51.0, G + 7.5, 96.5, 4.2, [255, 212, 59], 10, 1.6, .085);
      orbitSparks(t, 51.0, G + 5.5, 96.5, 5.2, [132, 192, 255], 12, -1.2, .07);
    },
    ui: (c, t) => {
      tagUI(c, '勇于转向 · 宇宙科普单条曾破 118 万 依然选择拐弯', 1, '#72C9FE');
      worldSign(c, 51.0, G + 11.4, 96.5, '宇宙科普天文台', '单条 118 万+ 播放', '#72C9FE', 380);
    },
  });
  sfx(T_100W, 'magic', -11);

  // S35 · 每次放弃心里都肉疼，可回头看其实挺庆幸：把路腾给了真正适合我的事
  const T_GLAD = AT('其实挺庆幸的');
  shot(S35, S36, {
    day: t => lerp(DUSK, GOLDEN, sm(seg01(t, T_GLAD - .5, S36))), fog: [54, 175],
    keys: [
      K(S35, [58.0, G + 3.8, 106.8], [62.0, G + 2.8, 99.0], 56),
      K(T_GLAD, [64.0, G + 4.0, 105.5], [67.0, G + 2.8, 99.0], 54),
    ],
    lights: () => VX.light(64, G + 5, 100, WARM, 16, 1.45),
    act: t => {
      const hx = lerp(58.5, 68.0, seg01(t, S35, S36));
      heige(hx, G + 1, 100.5, { ...feel(t >= T_GLAD ? 'relieved' : 'thinking', onTwos(t)), view: 'side', walk: hx / 1.4 }, { tag: t >= T_GLAD ? '其实挺庆幸的' : '放弃时心里都肉疼' });
      fireflies(t, 64, G + 2.2, 100, 8, 5, 6, [255, 218, 130], 30);
    },
    ui: (c, t) => {
      warmBokeh(c, t, .22);
      tagUI(c, '时间给的答案 · 关掉错的门 把路腾给适合自己的事', 1, '#FFD43B');
      if (t >= T_GLAD) slam(c, t, T_GLAD, '回头看，其实挺庆幸的', 215, 76, '#FFD43B', S36 - T_GLAD + .1, 0);
    },
  });
  sfx(T_GLAD, 'chime', -11);
})();
