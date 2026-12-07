// scenes/suanli_d.js: 第四幕与大结局（L33–L45）— 焊死蒸馏捷径门 × 两大硬伤与黄底结论锤#2 × 泼冷水防吹牛 × 芯模协同破晓与星光终章
(() => {
  const N = window.SUANLI;
  const { G, VX, D, K, shot, AT, A, sfx, fillEdit, flash,
    heige, clawd, model, ppl, prop, bubble, label,
    burst, riseSparks, orbitSparks, firework,
    seg01, sm, lerp, tagUI, slam, stamp,
    worldScreen, worldVideo, yellowHammer, skyBeams,
    BLVD, AMBER, WARM, ALARM, ICE, DUSK, NIGHT, DAY, GOLDEN } = N;

  // S26 · 算力再吃紧也定死规矩：坚决不做“模型蒸馏”！（警戒砖墙轰然落下封死捷径门）
  const S26 = A('而且哪怕算力再吃紧'), T_NODIST = AT('坚决不做'), S27 = A('什么叫蒸馏');
  fillEdit(T_NODIST, 92, G + 1, 84, 94, G + 5, 84, 'slWarn');
  shot(S26, S27, {
    day: NIGHT, fog: [46, 160], kicks: [[T_NODIST, 1.2]],
    keys: [
      K(S26, [94.2, G + 3.8, 94.6], [93.4, G + 2.8, 85.5], 58),
      K(T_NODIST, [94.0, G + 3.6, 93.2], [93.2, G + 2.8, 85.5], 55),
    ],
    lights: () => VX.light(93.5, G + 5, 86, ALARM, 13, 1.4),
    act: t => {
      model('doubao', 96.4, G + 1, 87.6, 'determined', t, { k: .025, flip: true, tag: '字节铁律：坚决不走捷径！' });
      heige(90.6, G + 1, 87.8, { ...feel('determined', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '直接焊死捷径门！' });
      if (t >= T_NODIST) burst(t, T_NODIST, 93.0, G + 3.0, 84.8, [255, 212, 59], 28);
    },
    ui: (c, t) => {
      tagUI(c, '反常识铁律 · 哪怕算力再吃紧 坚决不做“模型蒸馏”', 1, '#FF5A5A');
      if (t >= T_NODIST - .05) stamp(c, t, T_NODIST - .05, '坚决不做模型蒸馏！', 1430, 230, '#FF5A5A', S27 - T_NODIST + .08);
    },
  });
  flash(T_NODIST, '#FF4A4A', .35, .20);
  sfx(T_NODIST, 'anvil', -6);

  // S27 · 什么叫蒸馏？拿国外模型现成答案喂给自家 AI 背，几个月刷出高跑分
  const T_SCORE = AT('评测指标刷得很好看'), S28 = A('这么省事的捷径为什么不走');
  shot(S27, S28, {
    day: DUSK, fog: [48, 160], kicks: [[T_SCORE, .65]],
    keys: [
      K(S27, [104.0, G + 3.6, 96.8], [104.0, G + 2.5, 88.8], 56),
      K(T_SCORE, [104.2, G + 3.5, 95.4], [104.0, G + 2.5, 88.8], 54),
    ],
    lights: () => VX.light(104, G + 5, 89, WARM, 13, 1.3),
    act: t => {
      clawd(101.4, G + 1, 89.2, { ...feel('smug', t) }, { k: .019, tag: '国外顶尖模型（生成结果）' });
      ppl(106.4, G + 1, 89.2, '路人', t >= T_SCORE ? 'cheer' : 'talk', t, { flip: true, tag: t >= T_SCORE ? '表面指标虚高！' : '照搬外部输出模仿训练', tagCol: '#FF9F43' });
      prop(103.9, G + 2.8, 89.0, 'scroll', { k: .034 });
      if (t >= T_SCORE) prop(106.4, G + 4.4 + Math.sin(t * 6) * .10, 89.0, 'trophy', { k: .038 });
    },
    ui: (c, t) => {
      tagUI(c, '一秒看懂“模型蒸馏” · 拿外部模型生成结果模仿 表面指标短期好看', 1, '#FF9F43');
    },
  });
  sfx(T_SCORE, 'coin', -9);

  // S28 · 为什么不走捷径？原因一：别人把思考过程藏进暗箱 + 澎湃新闻《为什么选择不蒸馏》原文
  const T_HIDE = AT('把推理过程藏起来'), S29 = A('二来才是最要命的');
  shot(S28, S29, {
    day: NIGHT, fog: [46, 160], kicks: [[T_HIDE, .75]],
    keys: [
      K(S28, [102.5, G + 3.6, 96.5], [102.5, G + 2.6, 88.8], 56),
      K(T_HIDE, [102.2, G + 3.5, 95.2], [102.2, G + 2.6, 88.8], 54),
    ],
    lights: () => VX.light(102, G + 6, 88, ICE, 14, 1.35),
    act: t => {
      heige(98.4, G + 1, 89.2, { ...feel('determined', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '原因一：暗箱看不见步骤' });
      if (t >= T_HIDE - .2) prop(101.2, G + 3.0 + Math.sin(t * 4) * .08, 88.8, 'blackbox', { k: .046 });
      ppl(103.8, G + 1, 89.2, '路人', 'panic', t, { flip: true, tag: '想模仿都看不见步骤了！', tagCol: '#FF7B73' });
    },
    ui: (c, t) => {
      tagUI(c, '放弃捷径原因 #1 · 往后推理过程藏进潜空间 想模仿都看不见步骤', 1, '#72C9FE');
      worldScreen(c, t, S28 + .15, S29 - .06, {
        key: 's11_nodistill',
        x: 1465, y: 492, w: 460, maxH: 670,
        border: '#FFD43B',
        badge: '朱文佳原话',
        title: '▌为什么选择不蒸馏？',
        boxes: [
          [0.03, 0.36, 0.94, 0.25, T_HIDE],
        ],
      });
    },
  });
  sfx(T_HIDE, 'chestclose', -8);

  // S29 · 原因二（最要命）：表面跑分涨了，自家团队彻底懵了 -> 黑哥黄满屏结论重锤 #2
  const T_CONFUSE = AT('自家研发团队却彻底懵了'), T_GUESS = AT('靠模仿数据凑出来的'), S30 = A('当然，冷水照样得泼');
  shot(S29, S30, {
    day: NIGHT, fog: [46, 160], kicks: [[T_CONFUSE, .8], [T_GUESS - .3, 1.0]],
    keys: [
      K(S29, [102.5, G + 3.6, 96.5], [102.5, G + 2.6, 88.8], 56),
      K(T_CONFUSE, [102.5, G + 3.5, 95.0], [102.5, G + 2.6, 88.8], 54),
    ],
    lights: () => VX.light(103, G + 6, 88, ALARM, 14, 1.4),
    act: t => {
      ppl(98.6, G + 1, 89.2, '工程师', 'panic', t, { shake: t >= T_CONFUSE, tag: '研发团队彻底懵了！', tagCol: '#FF7B73' });
      prop(101.2, G + 2.8, 88.8, 'trophy', { k: .038 });
      ppl(103.8, G + 1, 89.2, '工程师', 'shock', t, { flip: true, tag: '底座做好了？还是微调数据凑的？', tagCol: '#FF7B73' });
      if (t >= T_CONFUSE) bubble(98.6, G + 3.2, 89.2, '根本没法归因排查啊？！', t, T_CONFUSE, T_GUESS - .3);
    },
    ui: (c, t) => {
      if (t < T_GUESS - .35) {
        tagUI(c, '放弃捷径原因 #2 · 蒸馏数据掩盖研发反馈 团队失去迭代标尺', 1, '#FF5A5A');
        worldScreen(c, t, S29 + .05, T_GUESS - .38, {
          key: 's11_nodistill',
          x: 1465, y: 492, w: 460, maxH: 670,
          border: '#FF5A5A',
          badge: '致命硬伤',
          title: '掩盖反馈信号 · 预训练好坏难以分辨',
          boxes: [
            [0.03, 0.62, 0.94, 0.35, S29 + .2],
          ],
        });
      } else {
        yellowHammer(c, t, T_GUESS - .35, S30 - .08,
          '路线铁律 02 · 拒绝模仿捷径',
          '依赖外部现成数据只会干扰底层研发归因',
          '死磕底层自研才攒得出真本事！');
      }
    },
  });
  flash(T_GUESS - .35, '#FFD43B', .40, .20);
  sfx(T_CONFUSE, 'glitch', -8); sfx(T_GUESS - .35, 'anvil', -6);

  // S30 · 泼冷水防吹牛：单卡性能和 200T 家底差距还在，吹“全面反超”非蠢即坏！
  const T_BAD = AT('非蠢即坏'), S31 = A('但你看这两天');
  shot(S30, S31, {
    day: DUSK, fog: [50, 165], kicks: [[S30 + .15, .65], [T_BAD, 1.15]],
    keys: [
      K(S30, [103.5, G + 3.8, 97.2], [103.5, G + 2.8, 88.5], 58),
      K(T_BAD, [103.5, G + 3.6, 95.6], [103.5, G + 2.8, 88.5], 55),
    ],
    lights: () => VX.light(104, G + 6, 88, ICE, 15, 1.4),
    act: t => {
      heige(98.2, G + 1, 89.4, { ...feel('determined', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '冷水照样得泼！清醒看差距' });
      prop(100.6, G + 3.8 + Math.sin(t * 5) * .12, 88.8, 'snow', { k: .042 });
      riseSparks(t, 104.0, G + 2.5, 87.0, 9.0, 5.0, [146, 194, 255], 18, 1.2, .08);
    },
    ui: (c, t) => {
      tagUI(c, '保持清醒 · 单卡硬性能与 200T 数据家底仍有客观差距', 1, '#72C9FE');
      worldScreen(c, t, S30 + .12, S31 - .08, {
        key: 's12_gap',
        x: 1320, y: 485, w: 820, maxH: 560,
        border: '#72C9FE',
        badge: '客观正视差距',
        title: '朱文佳坦承：客观来讲，和海外头部实验室还有比较大的差距',
      });
      if (t >= T_BAD - .05) stamp(c, t, T_BAD - .05, '吹全面反超＝非蠢即坏！', 510, 260, '#FF5A5A', S31 - T_BAD + .08);
    },
  });
  sfx(S30 + .1, 'sizzle', -10); sfx(T_BAD, 'anvil', -6);

  // S31 · 破晓升华：从“勉强能用”走到“好用、划算”！（第一财经 1080p 芯模协同收尾视频 + 三级金阶点亮）
  const T_STEP3 = AT('好用划算这一步了'), S32 = A('如果你听懂了');
  shot(S31, S32, {
    day: GOLDEN, fog: [56, 180], kicks: [[T_STEP3, .9]],
    keys: [
      K(S31, [103.5, G + 4.4, 97.5], [103.5, G + 3.2, 85.5], 60),
      K(T_STEP3, [104.0, G + 4.2, 95.8], [104.0, G + 3.4, 85.5], 58),
    ],
    lights: () => VX.light(104, G + 7, 87, WARM, 16, 1.5),
    act: t => {
      heige(97.2, G + 1, 88.8, { ...feel('happy', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '一步一个脚印！' });
      model('deepseek', 104.0, G + 3, 85.8, 'happy', t, { k: .023, tag: '商用成本跑通' });
      model('doubao', 108.0, G + 4, 85.8, 'excited', t, { k: .024, flip: true, tag: '死磕底层自研' });
      label(100.0, G + 2.4, 86.2, '① 勉强能用', 26, '#FAF6EE', t, S31, S32);
      label(104.0, G + 2.4, 86.2, '② 好用抗造', 28, '#72C9FE', t, AT('字节也放弃走捷径'), S32);
      label(108.0, G + 3.4, 86.2, '③ 好用又划算！', 30, '#FFD43B', t, T_STEP3 - .3, S32);
      if (t >= T_STEP3 - .2) riseSparks(t, 108.0, G + 3.5, 85.8, 6.0, 5.5, [255, 212, 59], 24, 1.4, .09);
    },
    ui: (c, t) => {
      tagUI(c, '扎实跨越 · 国产 AI 算力正式迈入“好用、划算”新阶段', 1, '#FFD43B');
      worldVideo(c, t, S31 + .8, Math.min(S32 - .08, S31 + 12.4), {
        key: 'v10_yicai_close',
        x: 485, y: 395, w: 740,
        border: '#FFD43B',
        badge: '第一财经实拍',
        title: '芯模协同发力 · 国产算力与大模型双向进化',
      });
    },
  });
  sfx(T_STEP3, 'levelup', -7);

  // S32 · 星光红毯金门巨殿大结局：点赞解读 + 问问黑哥固定语音签名 + 漫天礼花收官
  const T_SIGN = A('以后用AI工具遇到啥问题'), T_SEE = AT('我们下期见');
  shot(S32, D.len + .5, {
    day: NIGHT, fog: [54, 180], kicks: [[AT('点个赞'), .65], [T_SIGN + .2, .65]],
    keys: [
      K(S32, [BLVD.x, G + 4.1, 100.8], [BLVD.x, G + 3.0, 88.0], 60),
      K(T_SIGN, [BLVD.x, G + 4.3, 102.2], [BLVD.x, G + 3.2, 88.0], 61),
      K(D.len, [BLVD.x, G + 4.5, 103.2], [BLVD.x, G + 3.3, 88.0], 62),
    ],
    lights: () => {
      VX.light(BLVD.x, G + 7, 88, WARM, 18, 1.55);
      VX.light(BLVD.x - 6, G + 6, 85, ICE, 12, 1.25);
      VX.light(BLVD.x + 6, G + 6, 85, [1, .52, .72], 12, 1.25);
    },
    act: t => {
      heige(BLVD.x, G + 1, 93.4, {
        ...feel('happy', onTwos(t)),
        view: 'front', poseR: t >= T_SIGN ? 'waveA' : 'cheer',
      }, { tag: '问问黑哥 · 一手热点硬核拆解', dy: -Math.abs(Math.sin(t * 5)) * .05 });
      model('deepseek', BLVD.x - 4.0, G + 1, 92.6, 'happy', t, { k: .024, tag: 'DeepSeek', dy: Math.abs(Math.sin(t * 6)) * .10 });
      model('doubao', BLVD.x + 4.0, G + 1, 92.6, 'excited', t, { k: .024, flip: true, tag: '字节豆包', dy: Math.abs(Math.sin(t * 6 + 1)) * .10 });
      prop(BLVD.x, G + 4.3 + Math.sin(t * 4) * .12, 93.0, 'thumbUp', { k: .040 });
      for (const [fx, fy, fz, period, ph] of [
        [98, G + 13, 81, 2.2, 0.0],
        [110, G + 14, 81, 2.4, 0.8],
        [104, G + 16, 80, 2.0, 1.5],
      ]) {
        firework(fx, fy, fz, (t + ph) % period);
      }
    },
    ui: (c, t) => {
      skyBeams(c, t, .24);
      tagUI(c, t >= T_SIGN ? '问问黑哥 · 用 AI 遇到啥问题就来找黑哥' : '听懂了点个赞 · 下次热点黑哥继续拆透！', 1, '#FFD43B');
      if (t >= T_SEE - .2) slam(c, t, T_SEE - .2, '感谢关注 · 我们下期见！', 205, 84, '#FFD43B', 2.6, 0);
    },
  });
  sfx(AT('点个赞'), 'coin', -8); sfx(T_SIGN + .15, 'firework', -9); sfx(T_SEE, 'chime', -8);
})();
