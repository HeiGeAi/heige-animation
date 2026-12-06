// scenes/suanli_a.js: 第一幕（L01–L11）— 0秒炸穿穹顶 × 双塔点亮 × 央视今日亚洲动态新闻 + DeepSeek 118元原表 × 锤子反讽 × 十万Token真客流机房
(() => {
  const N = window.SUANLI;
  const { B, G, VX, D, K, shot, AT, A, sfx, fillEdit, flash,
    heige, clawd, model, ppl, prop, bubble, label,
    burst, riseSparks, orbitSparks, ringPulse, dataStream,
    seg01, sm, lerp, outlined, tagUI, slam, stamp,
    worldScreen, worldVideo, worldSign, skyBeams,
    DOME, CLUSTER, AMBER, WARM, ALARM, ICE, DUSK, NIGHT, DAY, GOLDEN } = N;

  const bob = (t, f = 5.5, h = .045) => -Math.abs(Math.sin(t * f)) * h;

  // S01 · 0.0s 生死首帧：金光轰然炸穿头顶算力玻璃天花板！
  const S01 = 0, T_BOOM = AT('直接炸穿了天花板'), S02 = A('没开玩笑啊');
  fillEdit(T_BOOM, 65, G + 9, 44, 71, G + 9, 48, 0);
  shot(S01, S02, {
    day: NIGHT, fog: [48, 165], kicks: [[.08, .7], [T_BOOM, 1.35]],
    keys: [
      K(0, [68.0, G + 3.8, 56.4], [68.0, G + 4.3, 45.5], 64),
      K(T_BOOM, [68.0, G + 4.0, 55.2], [68.0, G + 4.8, 45.5], 63),
      K(S02, [68.0, G + 3.8, 54.0], [68.0, G + 3.6, 45.5], 60),
    ],
    lights: t => {
      VX.light(68, G + 5, 46, WARM, 14, 1.45);
      if (t >= T_BOOM) VX.light(68, G + 10, 46, [1, .86, .45], 18, 1.7);
    },
    act: t => {
      heige(65.2, G + 2, 47.0, { ...feel('excited', onTwos(t)), view: 'q', poseR: 'fistUp' }, { tag: '黑哥', dy: bob(t, 6, .06) });
      model('deepseek', 68.0, G + 2, 46.5, 'excited', t, { k: .024, tag: 'DeepSeek', dy: bob(t, 7, .07) });
      model('doubao', 70.8, G + 2, 47.0, 'happy', t, { k: .023, flip: true, tag: '字节 Seed', dy: bob(t, 6.5, .06) });
      dataStream(t, 68.0, G + 2.5, 46.2, 68.0, G + 12.5, 46.2, [255, 212, 59], 20);
      if (t >= T_BOOM) {
        burst(t, T_BOOM, 68.0, G + 9.2, 46.2, [255, 212, 59], 32);
        riseSparks(t, 68.0, G + 3.0, 46.2, 7.5, 9.0, [255, 212, 59], 24, 1.6, .09);
      }
    },
    ui: (c, t) => {
      skyBeams(c, t, .26);
      tagUI(c, '重磅突发 · 国产 AI 算力迎来关键突破', 1, '#FFD43B');
      if (t >= T_BOOM - .05) slam(c, t, T_BOOM - .05, '炸穿算力天花板！', 205, 96, '#FFD43B', S02 - T_BOOM + .1);
    },
  });
  flash(T_BOOM, '#FFD43B', .45, .26);
  sfx(.08, 'whoosh', -9); sfx(T_BOOM, 'boom', -6);

  // S02 · DeepSeek 与字节一前一后放出重磅消息
  const T_TWO = AT('放出了两个重磅消息'), T_DOUBT = AT('以前大家都怀疑'), T_ANS = AT('实打实的答案了'), S04 = A('先看12月1号晚上');
  shot(S02, T_DOUBT - .08, {
    day: DUSK, fog: [50, 165], kicks: [[T_TWO, .75]],
    keys: [
      K(S02, [67.4, G + 4.0, 54.5], [68.0, G + 3.2, 45.0], 58),
      K(T_TWO, [68.6, G + 3.8, 52.8], [68.0, G + 3.0, 45.0], 55),
    ],
    lights: () => {
      VX.light(64, G + 5, 46, ICE, 11, 1.3);
      VX.light(72, G + 5, 46, WARM, 11, 1.35);
    },
    act: t => {
      heige(68.0, G + 2, 47.4, { ...feel('happy', onTwos(t)), view: 'front', poseL: 'point', poseR: 'point' }, { tag: '一前一后两大动作' });
      model('deepseek', 63.8, G + 2, 45.8, 'proud', t, { k: .024, tag: '12月1号 · DeepSeek' });
      model('doubao', 72.2, G + 2, 45.8, 'proud', t, { k: .024, flip: true, tag: '12月3号 · 字节 Seed' });
      prop(63.8, G + 4.6 + Math.sin(t * 4) * .12, 45.8, 'scroll', { k: .034 });
      prop(72.2, G + 4.6 - Math.sin(t * 4) * .12, 45.8, 'ingot', { k: .034 });
      if (t >= T_TWO) {
        ringPulse(t, 1.1, 63.8, G + 2.2, 45.8, 2.8, [114, 201, 254], 14, .09);
        ringPulse(t + .4, 1.1, 72.2, G + 2.2, 45.8, 2.8, [255, 212, 59], 14, .09);
      }
    },
    ui: (c, t) => {
      tagUI(c, '短短三天 · 两家头部团队接连亮出实测与路线', 1, '#FFD43B');
      if (t >= T_TWO) slam(c, t, T_TWO, '两大重磅消息连发！', 195, 82, '#FFD43B', 2.0);
    },
  });
  sfx(T_TWO, 'levelup', -8);

  // S03 · 打碎“中看不中用”旧偏见 -> 实打实的答案
  shot(T_DOUBT - .08, S04, {
    day: GOLDEN, fog: [50, 165], kicks: [[T_ANS, .9]],
    keys: [
      K(T_DOUBT - .08, [68.2, G + 3.8, 54.2], [68.0, G + 3.0, 46.4], 57),
      K(T_ANS, [68.0, G + 3.6, 52.8], [68.0, G + 3.0, 46.4], 54),
    ],
    lights: () => VX.light(68, G + 5, 47, WARM, 12, 1.35),
    act: t => {
      const solved = t >= T_ANS;
      ppl(65.8, G + 2, 46.8, '路人', solved ? 'shock' : 'talk', t, { tag: solved ? '真能打了？！' : '以前怀疑：中看不中用？', tagCol: solved ? '#FFD43B' : '#FF7B73' });
      heige(70.2, G + 2, 46.8, { ...feel(solved ? 'proud' : 'determined', onTwos(t)), view: 'q', flip: true, poseR: 'point' }, { tag: '黑哥' });
      prop(67.8, G + 3.2 + Math.sin(t * 5) * .10, 46.2, solved ? 'gpuDom' : 'pptDead', { k: .038 });
      if (solved) burst(t, T_ANS, 67.8, G + 3.2, 46.2, [255, 212, 59], 24);
    },
    ui: (c, t) => {
      tagUI(c, '核心悬念 · 国产算力卡到底好不好用、划不划算？', 1, '#FFD43B');
      if (t >= T_ANS) stamp(c, t, T_ANS, '实打实的答案！', 1460, 235, '#FFD43B', S04 - T_ANS + .1);
    },
  });
  sfx(T_ANS, 'anvil_use', -8);

  // S04 · 12月1号晚上：左播央视《今日亚洲》动态电视新闻 + 右亮新浪财经报道截图
  const T_DATA = AT('真实运营数据'), T_HOWMUCH = AT('一小时能挣多少钱'), S05 = A('同样跑自家模型');
  shot(S04, S05, {
    day: NIGHT, fog: [48, 160], kicks: [[T_DATA, .65]],
    keys: [
      K(S04, [68.0, G + 4.8, 55.2], [68.0, G + 6.2, DOME.scrZ], 60),
      K(T_HOWMUCH, [68.0, G + 4.5, 53.6], [68.0, G + 6.0, DOME.scrZ], 58),
    ],
    lights: () => VX.light(68, G + 7, 39, ICE, 15, 1.4),
    act: t => {
      heige(62.2, G + 2, 46.8, { ...feel('happy', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '黑哥' });
      model('deepseek', 73.8, G + 2, 46.8, 'proud', t, { k: .024, flip: true, tag: '晒线上真实运营数据' });
    },
    ui: (c, t) => {
      tagUI(c, '12 月 1 号晚 · DeepSeek 不吹跑分 直接晒线上真实营收', 1, '#72C9FE');
      worldVideo(c, t, S04 + .12, S05 - .08, {
        key: 'v01_cctv_98k',
        x: 545, y: 475, w: 920,
        beamFrom: [62.2, G + 3.4, 46.8],
        border: '#72C9FE',
        badge: '央视今日亚洲',
        title: '2026.12.02 专题报道 · DeepSeek再开源 国产算力加速突围',
      });
      worldScreen(c, t, T_DATA, S05 - .08, {
        key: 's02_sina',
        x: 1455, y: 485, w: 720, maxH: 640,
        border: '#FFD43B',
        badge: '新浪财经报道',
        title: '12月1日晚官宣 · 亮出线上真数据',
      });
    },
  });
  sfx(S04 + .1, 'toast', -9); sfx(T_HOWMUCH, 'coin', -9);

  // S05 · DeepSeek 官方 1080p 原表特写：118 块 vs 318 块
  const T_118 = AT('一小时能挣118块'), T_318 = AT('旗舰卡挣318块'), S06 = A('乍一看是不是觉得完了');
  shot(S05, S06, {
    day: NIGHT, fog: [48, 160], kicks: [[T_118, .7], [T_318, .7]],
    keys: [
      K(S05, [68.0, G + 4.4, 54.0], [68.0, G + 5.2, 42.0], 58),
      K(T_318, [68.0, G + 4.2, 52.8], [68.0, G + 5.0, 42.0], 56),
    ],
    lights: () => VX.light(68, G + 6, 44, WARM, 14, 1.4),
    act: t => {
      model('deepseek', 60.6, G + 1, 46.6, 'determined', t, { k: .024, tag: '国产卡：118元/小时' });
      clawd(75.4, G + 1, 46.6, { ...feel('smug', t), flip: true }, { k: .019, tag: '国外旗舰卡：318元/小时' });
      if (t >= T_118) prop(62.2, G + 3.6 + Math.sin(t * 5) * .1, 46.2, 'coin', { k: .034 });
      if (t >= T_318) {
        prop(73.8, G + 3.4, 46.2, 'coin', { k: .034 });
        prop(73.8, G + 4.5, 46.2, 'coin', { k: .034 });
        prop(73.8, G + 5.6, 46.2, 'coin', { k: .034 });
      }
    },
    ui: (c, t) => {
      tagUI(c, '官方一手数据表 · 按闲时价折算每卡每小时营收对比', 1, '#FFD43B');
      worldScreen(c, t, S05 + .08, S06 - .08, {
        key: 's01_table',
        x: 960, y: 495, w: 660, maxH: 680,
        border: '#FFD43B',
        badge: 'DeepSeek官方原表',
        title: 'DeepSeek-V4.1-Flash 实际线上运行数据（12月1日 16:00 至 18:00）',
        boxes: [
          [0.36, 0.72, 0.61, 0.10, T_118],
        ],
      });
    },
  });
  sfx(T_118, 'coin', -8); sfx(T_318, 'coin', -8);

  // S06 · 反向拆台爆点：“单张卡少挣快三倍，这还打个锤子啊？！”
  const T_HAMMER = AT('这还打个锤子啊'), S07 = A('结果懂行的人看完');
  shot(S06, S07, {
    day: NIGHT, alert: true, fog: [44, 150], kicks: [[T_HAMMER, 1.3]],
    keys: [
      K(S06, [68.0, G + 4.0, 54.6], [68.0, G + 3.2, 46.6], 58),
      K(T_HAMMER, [68.0, G + 3.8, 53.2], [68.0, G + 3.1, 46.6], 55),
    ],
    lights: () => VX.light(68, G + 5, 47, ALARM, 14, 1.45),
    act: t => {
      ppl(65.8, G + 2, 46.8, '路人', 'panic', t, { shake: true, tag: '乍一看：完了？少挣快三倍！', tagCol: '#FF7B73' });
      heige(70.2, G + 2, 46.8, { ...feel('surprised', onTwos(t)), view: 'q', flip: true, poseR: 'wave' }, { tag: '先别急着下结论！' });
      const hy = t >= T_HAMMER ? lerp(G + 7.5, G + 3.0, sm(seg01(t, T_HAMMER - .12, T_HAMMER + .08))) : G + 7.5;
      if (t >= T_HAMMER - .15) prop(68.0, hy, 46.6, 'hammer', { k: .052 });
      if (t >= T_HAMMER) burst(t, T_HAMMER, 68.0, G + 2.6, 46.4, [255, 90, 90], 28);
    },
    ui: (c, t) => {
      tagUI(c, '第一眼错觉 · 118 块 vs 318 块 差了快三倍？', 1, '#FF5A5A');
      if (t >= T_HAMMER - .05) slam(c, t, T_HAMMER - .05, '这还打个锤子啊？！', 200, 92, '#FF5A5A', S07 - T_HAMMER + .08, .03);
    },
  });
  flash(T_HAMMER, '#FF4A4A', .38, .22);
  sfx(S06 + .1, 'sad', -10); sfx(T_HAMMER, 'anvil', -6);

  // S07 · 反转：懂行的人全坐不住了！温室跑分 vs 海量真用户硬测 + 科技日报实证
  const T_LAB = AT('实验室里伺候出来的跑分'), T_REAL = AT('海量真用户硬测出来的'), S08 = A('每次处理将近10万token');
  shot(S07, S08, {
    day: GOLDEN, fog: [50, 165], kicks: [[S07 + .2, .7], [T_REAL, .85]],
    keys: [
      K(S07, [95.0, G + 4.2, 52.0], [95.0, G + 2.8, 42.0], 58),
      K(T_LAB + .8, [104.5, G + 4.6, 53.5], [106.0, G + 3.4, 41.0], 60),
    ],
    lights: () => {
      VX.light(95, G + 4, 44, ICE, 9, 1.0);
      VX.light(108, G + 6, 43, WARM, 15, 1.45);
    },
    act: t => {
      ppl(95.0, G + 1, 45.8, '工程师', 'shock', t, { tag: '懂行内行：全坐不住了！', tagCol: '#FFD43B' });
      heige(100.6, G + 1, 46.2, { ...feel('determined', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '真用户线上硬测！' });
      model('deepseek', 103.2, G + 1, 46.0, 'happy', t, { k: .024, flip: true, tag: '扛住海量线上请求' });
      if (t >= T_REAL) riseSparks(t, 108, G + 2.0, 41.0, 9.0, 5.5, [255, 212, 59], 22, 1.4, .08);
    },
    ui: (c, t) => {
      worldSign(c, 94.5, G + 6.4, 42, '实验室温室跑分房', '专人伺候 · 离线理想环境', '#72C9FE', 380);
      tagUI(c, '内行震撼 · 告别离线刷分 进入真实商用大流量压测', 1, '#FFD43B');
      if (t >= T_REAL - .3) {
        worldScreen(c, t, T_REAL - .3, S08 - .08, {
          key: 's06_stdaily',
          x: 1415, y: 470, w: 820, maxH: 600,
          border: '#FFD43B',
          badge: '科技日报定性',
          title: '从“离线跑分”迈向真实业务词元生产与商业经济性双重检验',
        });
      }
    },
  });
  sfx(S07 + .12, 'whoosh', -9); sfx(T_REAL, 'powerup', -8);

  // S08 · 10 万 token 长内容 + 半秒不到回话 + 央视《今日亚洲》138词元/秒动态画面
  const T_HALF = AT('半秒不到AI就回话了'), S09 = A('以前大家最怕国产卡');
  shot(S08, S09, {
    day: NIGHT, fog: [48, 165], kicks: [[T_HALF, .8]],
    keys: [
      K(S08, [107.0, G + 4.4, 53.6], [108.0, G + 3.6, 40.5], 58),
      K(T_HALF, [108.5, G + 4.0, 51.8], [108.5, G + 3.4, 40.5], 55),
    ],
    lights: () => VX.light(108, G + 6, 42, ICE, 15, 1.45),
    act: t => {
      model('deepseek', 113.8, G + 1, 45.4, 'excited', t, { k: .025, flip: true, tag: 'P90 < 0.5秒极速响应' });
      heige(117.2, G + 1, 46.0, { ...feel('happy', onTwos(t)), view: 'q', flip: true, poseL: 'cheer' }, { tag: '10个人里9个秒回！' });
      prop(113.8, G + 4.0 + Math.sin(t * 7) * .12, 45.2, 'bolt', { k: .038 });
      dataStream(t, 102, G + 3.0, 41, 114, G + 3.0, 45, [114, 201, 254], 18);
    },
    ui: (c, t) => {
      tagUI(c, '硬核指标 · 平均每次近 10 万 token 输入 90% 用户半秒内首字响应', 1, '#72C9FE');
      worldVideo(c, t, S08 + .08, S09 - .08, {
        key: 'v02_cctv_138tps',
        x: 560, y: 475, w: 940,
        border: '#72C9FE',
        badge: '央视今日亚洲',
        title: '实测数据：98K 超长输入 · 首字响应 277ms · 每秒输出 138 词元',
      });
      if (t >= T_HALF) stamp(c, t, T_HALF, '半秒不到秒回！', 1470, 225, '#FFD43B', S09 - T_HALF + .08);
    },
  });
  sfx(S08 + .1, 'zap', -9); sfx(T_HALF, 'ding', -8);

  // S09 · 告别“PPT 死机卡” -> 第一财经 1080p 高密超节点机柜实拍 + 商业跑通赚钱
  const T_CRASH = AT('当场趴窝'), T_MONEY = AT('现在实测数据往这一摆'), T_EARN = AT('跑通赚钱了'), S10 = A('更狠的操作还在后面');
  shot(S09, T_MONEY - .06, {
    day: DUSK, fog: [48, 155], kicks: [[T_CRASH, .85]],
    keys: [
      K(S09, [95.8, G + 3.4, 52.8], [95.8, G + 2.3, 45.6], 56),
      K(T_CRASH, [95.8, G + 3.2, 51.4], [95.8, G + 2.2, 45.6], 53),
    ],
    lights: () => VX.light(96, G + 4, 45, ALARM, 11, 1.3),
    act: t => {
      const dead = t >= T_CRASH;
      ppl(94.4, G + 1, 46.0, '工程师', dead ? 'panic' : 'nervous', t, { shake: dead, tag: '以前最怕：一上真流量当场趴窝', tagCol: '#FF7B73' });
      prop(97.0, dead ? G + 1.4 : G + 2.6, 45.8, 'pptDead', { k: .042 });
      if (dead) burst(t, T_CRASH, 97.2, G + 1.8, 44.8, [255, 90, 90], 20);
    },
    ui: (c, t) => {
      tagUI(c, '痛点回顾 · 以前最怕只活在 PPT 里 一接真流量就死机', 1, '#FF5A5A');
      if (t >= T_CRASH) slam(c, t, T_CRASH, 'PPT 神卡？当场趴窝！', 200, 80, '#FF5A5A', T_MONEY - T_CRASH);
    },
  });
  sfx(T_CRASH, 'glitch', -8);

  shot(T_MONEY - .06, S10, {
    day: DAY, fog: [54, 175], kicks: [[T_EARN, .9]],
    keys: [
      K(T_MONEY - .06, [108.0, G + 4.4, 54.0], [108.0, G + 3.5, 40.5], 58),
      K(T_EARN, [109.5, G + 4.2, 52.2], [109.0, G + 3.4, 40.5], 55),
    ],
    lights: () => VX.light(109, G + 6, 43, WARM, 15, 1.45),
    act: t => {
      heige(114.2, G + 1, 45.8, { ...feel('proud', onTwos(t)), view: 'q', flip: true, poseR: 'cheer' }, { tag: '扛住重活还能赚钱！' });
      model('deepseek', 117.0, G + 1, 45.4, 'happy', t, { k: .024, flip: true, tag: '商业化实测跑通' });
      if (t >= T_EARN) {
        orbitSparks(t, 114.2, G + 2.6, 45.8, 1.2, [255, 212, 59], 8, 3.6, .08);
        prop(115.6, G + 4.2 + Math.sin(t * 5) * .12, 45.2, 'coin', { k: .038 });
      }
    },
    ui: (c, t) => {
      tagUI(c, '商业闭环验证 · 真实海量流量下既稳又赚钱', 1, '#FFD43B');
      worldVideo(c, t, T_MONEY, S10 - .08, {
        key: 'v03_yicai_rack',
        x: 560, y: 475, w: 940,
        border: '#FFD43B',
        badge: '第一财经 1080p 实拍',
        title: '高密度国产算力机柜阵列 · 面向大规模推理时代',
      });
      if (t >= T_EARN) stamp(c, t, T_EARN, '商业跑通赚钱！', 1470, 235, '#FFD43B', S10 - T_EARN + .08);
    },
  });
  sfx(T_EARN, 'levelup', -8);
})();
