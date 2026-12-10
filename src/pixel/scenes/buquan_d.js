// scenes/buquan_d.js: 第四幕（D30_1–D35_2，10 镜）— 删库实时坍塌与报错终端 × 117万永生记忆库 × 81决定减法矩阵 × 勿复活 × 百万宇宙科普拐弯
(() => {
  const N = window.BUQUAN;
  const { G, VX, K, CK, shot, AT, A, sfx, fillEdit, flash, CHAPTERS,
    heige, ppl, prop, bubble,
    burst, riseSparks, orbitSparks, ringPulse, fireflies,
    seg01, sm, lerp, tagUI, stamp, letterbox, chapterBanner,
    terminalIDE, vsSplitCard, journeyMap, pipelineChecklist, viralDashboard, subtractionBoard,
    skyBeams, warmBokeh, AMBER, WARM, SUN, ALARM, ICE, VIOLET, NIGHT, DUSK, GOLDEN } = N;

  const S30_1 = A('再说一件我以前觉得天塌了的事');
  const S30_2 = A('有位同事不小心');
  const S30_3 = A('当时那种无力感');
  const S31   = A('可就是那次把我摔懵的事故');
  const S32_1 = A('后来我翻过自己的决策记录');
  const S32_2 = A('差不多一半的决定');
  const S33   = A('有的小工具我当天刚装上');
  const S34   = A('当年我做宇宙科普');
  const S35_1 = A('每次放弃');
  const S35_2 = A('可过半年');
  const S36   = A('说到这儿你可能觉得');

  CHAPTERS.push([S30_1, '03 · 失去与减法']);

  // 实时体素坍塌动画（分 4 波自上而下炸空老数据库 x=54..64, y=G+1..G+8, z=81..83）
  const T_DEL = AT('把数据库删了');
  fillEdit(T_DEL,       54, G + 7, 81, 64, G + 8, 83, 0);
  fillEdit(T_DEL + .25, 54, G + 5, 81, 64, G + 6, 83, 0);
  fillEdit(T_DEL + .50, 54, G + 3, 81, 64, G + 4, 83, 0);
  fillEdit(T_DEL + .75, 54, G + 1, 81, 64, G + 2, 83, 0);

  // D30_1 · 第 03 章扉页：再说一件我以前觉得天塌了的事（纯净建筑环境扉页，杜绝底部角色碰字幕）
  shot(S30_1, S30_2, {
    day: NIGHT, fog: [46, 158],
    layout: 'banner',
    keys: [
      K(S30_1, [59.0, G + 6.2, 96.5], [59.0, G + 4.0, 83.0], 56),
      K(S30_2, [59.0, G + 5.2, 94.5], [59.0, G + 3.6, 83.0], 54),
    ],
    lights: () => VX.light(59, G + 6, 85, ICE, 15, 1.4),
    act: () => {},
    ui: (c, t) => {
      chapterBanner(c, t, S30_1 + .04, S30_2 - .05, 'CHAPTER 03', '以为天塌下来的失去', '删库事故 · 81 个决定的减法 · 百万科普拐弯', '#FF7B73');
    },
  });
  sfx(S30_1 + .08, 'whoosh', -12);

  // D30_2 · 同事误删数据库：左侧双人紧凑同台 + 老库坍塌，右侧致命删库终端报错（splitR 零裁切零遮挡）
  shot(S30_2, S30_3, {
    day: NIGHT, fog: [44, 152], alert: t => t >= T_DEL, kicks: [[T_DEL, 1.25], [T_DEL + .4, .85]],
    focus: [59.0, G + 1, 86.4], layout: 'splitR',
    keys: [
      CK(S30_2, 59.0, G + 1, 86.4, { d: 7.2, bias: .46, elev: .68, fov: 53 }),
      CK(S30_3, 59.0, G + 1, 86.4, { d: 6.9, bias: .46, elev: .64, fov: 52 }),
    ],
    lights: t => VX.light(59, G + 6, 85, t >= T_DEL ? ALARM : ICE, 16, 1.5),
    act: t => {
      const dead = t >= T_DEL;
      ppl(58.35, G + 1, 86.3, '同事', dead ? 'panic' : 'neutral', t, { shake: dead, tag: dead ? '误删数据库了！' : '运维操作中', tagCol: '#FF7B73' });
      heige(59.65, G + 1, 86.4, { ...feel(dead ? 'shock' : 'thinking', onTwos(t)), view: 'q', flip: true, poseL: dead ? 'cover' : 'down' }, { tag: dead ? '一下子全没了！' : '核心数据库' });
      if (dead && t < T_DEL + 1.5) {
        burst(t, T_DEL, 59.0, G + 6.5, 82.8, [255, 90, 90], 26);
        burst(t, T_DEL + .35, 57.5, G + 4.5, 82.8, [114, 201, 254], 22);
        burst(t, T_DEL + .70, 60.5, G + 2.5, 82.8, [255, 168, 76], 22);
      }
    },
    ui: (c, t) => {
      tagUI(c, '至暗意外 · 同事误操作把数据库删了 怎么都找不回来', 1, '#FF5A5A');
      terminalIDE(c, t, S30_2 + .06, S30_3 - .05, {
        x: 1355, y: 492, w: 900, h: 510, border: '#FF5A5A',
        title: 'prod_db_cluster · FATAL DATA LOSS', status: '0 RECORDS',
        lines: [
          { at: S30_2 + .12, text: 'sql> DROP DATABASE core_knowledge_archive;', col: '#FF6B78', bold: true },
          { at: T_DEL + .10, text: '[DELETED] 多年积累语料库 ............. 0 Bytes', col: '#FF9F43' },
          { at: T_DEL + .35, text: '[DELETED] 历史项目文档 ............... 0 Bytes', col: '#FF9F43' },
          { at: T_DEL + .60, text: '[DELETED] 核心对话记录 ............... 0 Bytes', col: '#FF5A5A', hi: 'rgba(255,90,90,.16)', bold: true },
        ],
        alertAt: T_DEL + .45,
        alertCol: '#FF5A5A',
        alertText: '积累多年的语料、文档、对话一下子全没了',
        alertSub: '无备份可恢复 · 当场感觉天塌了',
      });
    },
  });
  flash(T_DEL, '#FF4A4A', .40, .24);
  sfx(T_DEL, 'boom', -9); sfx(T_DEL + .35, 'break_glass', -10); sfx(T_DEL + .7, 'break_stone', -10);

  // D30_3 · 干坐在电脑前，心里空落落的，觉得之前全都白干了（近景情绪特写，小巧电脑道具落于身侧）
  shot(S30_3, S31, {
    day: NIGHT, fog: [40, 142],
    focus: [60.5, G + 1, 86.4], layout: 'center',
    keys: [
      CK(S30_3, 60.5, G + 1, 86.4, { d: 5.3, bias: 0, elev: .56, fov: 50 }),
      CK(S31,   60.5, G + 1, 86.4, { d: 5.0, bias: 0, elev: .52, fov: 48 }),
    ],
    lights: () => VX.light(60.5, G + 4, 87, ICE, 10, 1.2),
    act: t => {
      heige(60.5, G + 1, 86.4, { ...feel('sad', onTwos(t)), view: 'front', poseL: 'cover', poseR: 'down' }, { tag: '心里空落落的...' });
      prop(61.25, G + 1.38, 86.5, 'laptop', { k: .022 });
      bubble(60.5, G + 2.85, 86.4, '之前积累的全白干了...', t, S30_3 + .4, S31 - .1);
    },
    ui: (c) => {
      letterbox(c, .9);
      tagUI(c, '无力时刻 · 干坐在空荡荡的电脑前 觉得一切清零', 1, '#72C9FE');
    },
  });
  sfx(S30_3 + .2, 'sad', -13);

  // D31 · 绝地重建！117 万永生记忆金库层层升起（splitL 左卡指数波形看板 + 右侧黑哥与金库同升）
  const T_BUILD = AT('先防丢失的记忆库'), T_117 = AT('117万多条记录');
  fillEdit(T_BUILD - .3, 54, G + 1, 81, 64, G + 3, 83, 'bqObsidianSoft');
  fillEdit(T_BUILD + .1, 55, G + 4, 81, 63, G + 6, 83, 'bqGold');
  fillEdit(T_BUILD + .5, 54, G + 7, 81, 64, G + 8, 83, 'bqObsidianSoft');
  fillEdit(T_BUILD + .8, 55, G + 9, 81, 63, G + 9, 83, 'bqGold');
  fillEdit(T_BUILD + .9, 58, G + 10, 82, 60, G + 10, 82, 'bqLantern');

  shot(S31, S32_1, {
    day: t => lerp(NIGHT, GOLDEN, sm(seg01(t, T_BUILD, T_117 + .8))), fog: [50, 172], kicks: [[T_BUILD, .75], [T_117, .85]],
    focus: [59.0, G + 1, 87.6], layout: 'splitL',
    keys: [
      CK(S31,   59.0, G + 1, 87.6, { d: 6.2, bias: -.46, elev: .66, fov: 52 }),
      CK(T_117, 59.0, G + 1, 87.6, { d: 5.9, bias: -.46, elev: .62, fov: 51 }),
    ],
    lights: () => VX.light(59, G + 7, 85, SUN, 18, 1.65),
    act: t => {
      heige(59.0, G + 1, 87.6, { ...feel('proud', onTwos(t)), view: 'q', flip: true, poseL: 'out', poseR: 'cheer' }, { tag: '防丢失 · 永生记忆库' });
      if (t >= T_BUILD) {
        riseSparks(t, 59.0, G + 2.0, 83.5, 9.0, 9.0, [255, 212, 59], 28, 1.3, .08);
        ringPulse(t, 1.5, 59.0, G + 1.2, 87.6, 3.6, [255, 212, 59], 18, .08);
      }
    },
    ui: (c, t) => {
      if (t >= T_BUILD) skyBeams(c, t, .22);
      tagUI(c, '坏事变底座 · 删库事故倒逼出了 117 万条记忆库', 1, '#FFD43B');
      viralDashboard(c, t, S31 + .10, S32_1 - .06, {
        x: 560, y: 492, w: 900, h: 525, border: '#FFD43B',
        badge: '因祸得福', title: 'Immortal Memory · 先防丢失的个人记忆底座',
        bigNum: 1179835, countAt: T_BUILD, countDur: Math.max(1.0, T_117 - T_BUILD + .8),
        fmt: v => `${v.toLocaleString('en-US')} 条`,
        bigSize: 78,
        bigSub: '那次摔懵的事故，反而逼出了每天干活最离不开的底座',
        chips: [
          ['第一铁律', '多端防丢失备份', '#72C9FE'],
          ['沉淀规模', '117.9 万+ 条记录', '#FFD43B'],
          ['如今角色', '每日核心工作底座', '#FFD43B'],
        ],
      });
    },
  });
  flash(T_BUILD, '#FFD43B', .30, .20);
  sfx(T_BUILD, 'place', -10); sfx(T_BUILD + .4, 'place', -10); sfx(T_117, 'levelup', -10);

  // D32_1 · 81 个拍板决定：你猜多少在做加法追新风口？连一半都不到！（splitR 左黑哥+账本，右 81 格决策矩阵）
  const T_81 = AT('81个决定');
  shot(S32_1, S32_2, {
    day: DUSK, fog: [50, 168],
    focus: [72.5, G + 1, 86.8], layout: 'splitR',
    keys: [
      CK(S32_1, 72.5, G + 1, 86.8, { d: 5.9, bias: .46, elev: .64, fov: 52 }),
      CK(S32_2, 72.5, G + 1, 86.8, { d: 5.6, bias: .46, elev: .60, fov: 51 }),
    ],
    lights: () => VX.light(73, G + 6, 85, WARM, 15, 1.45),
    act: t => {
      heige(72.5, G + 1, 86.8, { ...feel('thinking', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '翻看 81 条决策账本' });
      prop(71.85, G + 1.42 + Math.sin(t * 4) * .05, 86.9, 'book', { k: .022 });
    },
    ui: (c, t) => {
      tagUI(c, '决策复盘 · 翻开拍板做过的 81 个真实决定', 1, '#FFD43B');
      subtractionBoard(c, t, S32_1 + .08, S32_2 + .4, S32_2 + 99, { x: 1355 });
    },
  });
  sfx(T_81, 'page', -12);

  // D32_2 · 差不多一半的决定，全是在停掉、删掉、放弃（灯柱实时熄灭 + 40/81 矩阵划除！）
  const T_STOP = AT('停掉'), T_DEL2 = AT('删掉'), T_GIVE = AT('放弃');
  fillEdit(T_STOP, 68, G + 3, 82, 68, G + 6, 82, 0);
  fillEdit(T_DEL2, 72, G + 3, 82, 72, G + 6, 82, 0);
  fillEdit(T_GIVE, 76, G + 3, 82, 76, G + 6, 82, 0);

  shot(S32_2, S33, {
    day: DUSK, fog: [50, 168], kicks: [[T_STOP, .60], [T_DEL2, .60], [T_GIVE, .70]],
    focus: [72.5, G + 1, 86.8], layout: 'splitR',
    keys: [
      CK(S32_2, 72.5, G + 1, 86.8, { d: 5.6, bias: .46, elev: .60, fov: 51 }),
      CK(S33,   72.5, G + 1, 86.8, { d: 5.4, bias: .46, elev: .58, fov: 50 }),
    ],
    lights: () => VX.light(73, G + 6, 85, WARM, 15, 1.45),
    act: t => {
      heige(72.5, G + 1, 86.8, { ...feel('determined', onTwos(t)), view: 'front', poseR: 'point' }, { tag: '一半决定在做减法！' });
      if (t >= T_STOP) burst(t, T_STOP, 68, G + 5, 82, [255, 120, 100], 16);
      if (t >= T_DEL2) burst(t, T_DEL2, 72, G + 5, 82, [255, 120, 100], 16);
      if (t >= T_GIVE) burst(t, T_GIVE, 76, G + 5, 82, [255, 120, 100], 16);
    },
    ui: (c, t) => {
      tagUI(c, '反直觉真相 · 差不多一半的拍板 全是在砍东西', 1, '#FF6B78');
      subtractionBoard(c, t, S32_2 - .4, S33 - .05, T_STOP - .1, { x: 1355 });
    },
  });
  sfx(T_STOP, 'break_wood', -11); sfx(T_DEL2, 'break_wood', -11); sfx(T_GIVE, 'chestclose', -10);

  // D33 · 小工具当天装上当天删掉 + 本子专门写着“勿复活”（splitL 左卡盖印“勿复活”，右侧黑哥把冗余工具丢进垃圾桶）
  const T_WUFU = AT('勿复活');
  shot(S33, S34, {
    day: DUSK, fog: [50, 165], kicks: [[T_WUFU, 1.0]],
    focus: [72.1, G + 1, 87.0], layout: 'splitL',
    keys: [
      CK(S33,    72.1, G + 1, 87.0, { d: 6.0, bias: -.46, elev: .62, fov: 51 }),
      CK(T_WUFU, 72.1, G + 1, 87.0, { d: 5.7, bias: -.46, elev: .58, fov: 50 }),
    ],
    lights: () => VX.light(72.5, G + 5, 87, AMBER, 14, 1.4),
    act: t => {
      heige(71.75, G + 1, 87.0, { ...feel('cool', onTwos(t)), view: 'q', flip: true, poseR: 'point' }, { tag: '用不到？当天直接删！' });
      prop(72.55, G + 1.28, 86.9, 'trash', { k: .024 });
      prop(72.55, G + 2.02 - Math.min(.70, Math.max(0, t - S33 - .45) * .55), 86.9, 'laptop', { k: .019 });
      if (t >= T_WUFU) burst(t, T_WUFU, 72.55, G + 1.5, 86.9, [255, 90, 90], 22);
    },
    ui: (c, t) => {
      tagUI(c, '拒绝工具内耗 · 试了没用当天卸载 绝不留着折腾自己', 1, '#FF9F43');
      pipelineChecklist(c, t, S33 + .06, S34 - .05, {
        x: 560, y: 492, w: 900, border: '#FF9F43',
        badge: '断舍离笔记', title: '黑哥的工具防手痒铁律',
        rowH: 86, gap: 14,
        steps: [
          { at: S33 + .12,              mark: '1', label: '上午装上新工具，实测真实工作流用不用得上', tag: '快速试', col: '#72C9FE' },
          { at: AT('当天就删掉') - .2,  mark: '×', label: '发现用不到？当天直接卸载，绝不攒吃灰清单', tag: '当天删', col: '#FF9F43' },
          { at: T_WUFU - .15,           mark: '印', label: '在决策本上盖死“勿复活”，彻底断绝手痒返工', tag: '勿复活', col: '#FF5A5A', bg: 'rgba(46,16,26,.95)' },
        ],
      });
      if (t >= T_WUFU - .05) stamp(c, t, T_WUFU - .05, '勿 复 活', 815, 805, '#FF5A5A', S34 - T_WUFU + .12);
    },
  });
  flash(T_WUFU, '#FF5A5A', .24, .16);
  sfx(T_WUFU, 'anvil', -9);

  // D34 · 当年宇宙科普单条早就跑出过 100 多万播放，还是选择停下来拐弯（相机与黑哥同步跟移，全程满帧锁焦左舞台！）
  const T_100W = AT('100多万播放'), T_TURN = AT('停下来拐弯');
  shot(S34, S35_1, {
    day: NIGHT, fog: [50, 168], kicks: [[T_100W, .55]],
    focus: [63.9, G + 1, 99.6], layout: 'splitR',
    keys: [
      CK(S34,   62.6, G + 1, 99.6, { d: 5.9, bias: .46, elev: .64, fov: 52 }),
      CK(S35_1, 65.2, G + 1, 99.6, { d: 5.7, bias: .46, elev: .60, fov: 51 }),
    ],
    lights: () => {
      VX.light(55, G + 6, 97, VIOLET, 14, 1.4);
      VX.light(64, G + 5, 100, WARM, 15, 1.45);
    },
    act: t => {
      const moveK = seg01(t, S34, S35_1);
      const hx = lerp(62.6, 65.2, moveK);
      const turning = t >= T_TURN - .3;
      heige(hx, G + 1, 99.6, { ...feel('determined', onTwos(t)), view: turning ? 'side' : 'q', walk: hx * 1.4 }, { tag: turning ? '主动停下拐弯' : '曾跑出百万爆款' });
      prop(hx - .65, G + 1.42 + Math.sin(t * 3) * .05, 99.7, 'scope', { k: .022 });
      orbitSparks(t, hx - .65, G + 1.45, 99.7, .65, [255, 212, 59], 5, 2.0, .06);
    },
    ui: (c, t) => {
      tagUI(c, '急流勇退 · 宇宙科普单条早已破百万 依然主动转身拐弯', 1, '#72C9FE');
      viralDashboard(c, t, S34 + .06, S35_1 - .05, {
        x: 1355, y: 492, w: 900, h: 520, border: '#72C9FE',
        badge: '百万赛道转向', title: '《宇宙尽头是什么？》曾跑出百万级爆款',
        bigNum: 1186024, countAt: S34 + .15, countDur: .95,
        fmt: v => `${v.toLocaleString('en-US')} 播放`,
        bigSize: 74,
        bigSub: t >= T_TURN - .2 ? '明明验证过能出爆款，依然选择停下来拐弯！' : '早年做宇宙科普时，单条早就跑出过 100 多万播放',
        chips: [
          ['历史最高', '118.6 万播放', '#72C9FE'],
          ['艰难抉择', '主动叫停旧赛道', '#FF9F43'],
          ['新航向', '转身投入 AI 科普', '#FFD43B'],
        ],
      });
    },
  });
  sfx(T_100W, 'magic', -11);

  // D35_1 · 每次放弃心里都肉疼，当时也怀疑是不是又白折腾了一回（splitL 左卡双栏对比，右侧黑哥沉思）
  shot(S35_1, S35_2, {
    day: DUSK, fog: [52, 170],
    focus: [65.2, G + 1, 99.6], layout: 'splitL',
    keys: [
      CK(S35_1, 65.2, G + 1, 99.6, { d: 5.7, bias: -.46, elev: .60, fov: 51 }),
      CK(S35_2, 65.2, G + 1, 99.6, { d: 5.4, bias: -.46, elev: .58, fov: 50 }),
    ],
    lights: () => VX.light(65, G + 5, 100, AMBER, 14, 1.4),
    act: t => {
      heige(65.2, G + 1, 99.6, { ...feel('sad', onTwos(t)), view: 'q', flip: true, poseR: 'scratch' }, { tag: '放弃时心里真肉疼' });
      bubble(65.2, G + 2.85, 99.6, '是不是又白折腾了一回...', t, AT('当时我也怀疑') - .1, S35_2 - .08);
    },
    ui: (c, t) => {
      tagUI(c, '真实的挣扎 · 砍掉沉没成本的那一刻 谁都会肉疼怀疑', 1, '#FF9F43');
      vsSplitCard(c, t, S35_1 + .05, S35_2 - .05, {
        x: 560, y: 492, w: 910, h: 505, border: '#FF9F43',
        badge: '放弃之痛', title: '每一次做减法当下的真实煎熬', vsText: '煎熬',
        rightAt: AT('当时我也怀疑') - .25,
        left: {
          col: '#FF6B78', head: '砍掉项目的那一刻', meter: .82,
          rows: ['以为能翻身的方向亲手掐断', '前面投入的时间精力全清零', '每一次放弃心里都真肉疼'],
          foot: '沉没成本最难割舍',
        },
        right: {
          col: '#72C9FE', head: '深夜的自我怀疑', meter: .76,
          rows: ['万一再坚持一下就成了呢？', '是不是又白折腾了一大圈？', '当时没人能给你确定答案'],
          foot: '只能硬着头皮往前走',
        },
      });
    },
  });
  sfx(S35_1 + .2, 'sad', -13);

  // D35_2 · 过半年一年回头看其实挺庆幸：早早黄掉的项目替我省下消耗，把路腾给真正适合我的事（splitR 动态彗星路线图）
  const T_GLAD = AT('其实挺庆幸的');
  shot(S35_2, S36, {
    day: t => lerp(DUSK, GOLDEN, sm(seg01(t, S35_2, T_GLAD + 1))), fog: [54, 178],
    focus: [68.0, G + 1, 99.6], layout: 'splitR',
    keys: [
      CK(S35_2, 65.5, G + 1, 99.6, { d: 5.8, bias: .46, elev: .62, fov: 52 }),
      CK(S36,   70.5, G + 1, 99.6, { d: 5.6, bias: .46, elev: .60, fov: 51 }),
    ],
    lights: () => VX.light(68, G + 5.5, 100, SUN, 16, 1.5),
    act: t => {
      const hx = lerp(65.5, 70.5, seg01(t, S35_2, S36));
      heige(hx, G + 1, 99.6, { ...feel('relieved', onTwos(t)), view: 'side', walk: hx * 1.2 }, { tag: '回头看：其实挺庆幸的' });
      fireflies(t, 68, G + 2.2, 99.5, 7, 4.5, 5, [255, 218, 130], 28);
    },
    ui: (c, t) => {
      warmBokeh(c, t, .24);
      tagUI(c, '时间给的答案 · 关掉错的门 才把路腾给了真正适合的事', 1, '#FFD43B');
      journeyMap(c, t, S35_2 + .06, S36 - .06, {
        x: 1355, y: 492, w: 910, h: 515, border: '#FFD43B',
        badge: '一年后回望', title: '那些黄掉的项目，其实是在替你排雷开路',
        nodes: [
          { nx: .10, ny: .52, at: S35_2 + .10, icon: '起', label: '曾经的分岔口', sub: '精力有限', col: '#72C9FE' },
          { nx: .38, ny: .24, at: AT('早早黄掉的项目') - .2, icon: '×', label: '早早黄掉的项目', sub: '省下无底洞消耗', dead: true, above: true },
          { nx: .58, ny: .76, at: AT('亲手毙掉的选题') - .2, icon: '×', label: '亲手毙掉的选题', sub: '告别无效内耗', dead: true },
          { nx: .89, ny: .48, at: AT('真正适合我的事') - .6, icon: '★', label: '真正适合我的事', sub: '主航道豁然开阔', col: '#FFD43B' },
        ],
        foot: '过半年一年回头看：幸亏当初黄得早，把路腾了出来',
      });
    },
  });
  sfx(T_GLAD, 'chime', -11);
})();
