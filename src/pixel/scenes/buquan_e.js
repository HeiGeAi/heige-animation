// scenes/buquan_e.js: 第五幕与终章（E36_1–E46_3B，26 镜）— 3031条复盘终端 × 凌晨3:59钟盘与104天热力矩阵 × 《好了吗？》× AI活法vs人的活法 × 日出正版老婆同框终章
(() => {
  const N = window.BUQUAN;
  const { G, VX, D, CK, shot, AT, A, sfx, flash, CHAPTERS,
    heige, wife, clawd, model, ppl, prop,
    riseSparks, dataStream, fireflies,
    seg01, sm, lerp, fadeIO, outlined, tagUI, slam,
    letterbox, editorialQuote, midnightDial,
    feedCascade, terminalIDE, vsSplitCard, journeyMap, pipelineChecklist, flipAlchemyCard, viralDashboard, permissionQA,
    skyBeams, warmBokeh, AMBER, WARM, SUN, ALARM, ICE, DEEP, NIGHT, DUSK, GOLDEN, DAWN, DAY } = N;

  const bob = (t, f = 4.6, h = .032) => Math.abs(Math.sin(t * f)) * h;

  const S36_1  = A('说到这儿你可能觉得');
  const S36_2A = A('我刚说过我有个记忆管理系统');
  const S36_2B = A('你猜我一天24小时里');
  const S37    = A('晚上12点');
  const S38    = A('我发给AI最多的一句话');
  const S39_1  = A('我一边跟朋友互相提醒');
  const S39_2  = A('其实我也急');
  const S40_1  = A('直到最近我才突然反应过来');
  const S40_2  = A('因为不知不觉间');
  const S41_1  = A('AI是怎么活着的');
  const S41_2  = A('隔两周就得迭代一个新版本');
  const S41_3  = A('于是铺天盖地的声音');
  const S42_1  = A('可你是活生生的人啊');
  const S42_2  = A('在AI眼里');
  const S43    = A('可放到人这几十年回头看');
  const S44_1  = A('所以今天这条视频');
  const S44_2  = A('如果你最近刷手机刷得脑壳疼');
  const S45_1  = A('追不动新模型了');
  const S45_2  = A('看不懂那些花里胡哨的英文术语');
  const S45_3  = A('哪怕你老老实实折腾了很久');
  const S45B_1 = A('只要你在能努力的时候');
  const S45B_2 = A('没按你想要的成');
  const S46_1  = A('我以前改稿的时候');
  const S46_2  = A('工作只是手段');
  const S46_3A = A('感谢你能看到这里');
  const S46_3B = A('以后用AI工具');
  const END    = D.len || 491.363;

  CHAPTERS.push([S36_1, '04 · 凌晨 3:59']);
  CHAPTERS.push([S41_1, '05 · 人的活法']);
  CHAPTERS.push([S44_1, '终章 · 好好过日子']);

  // E36_1 · 你是不是早就活明白了，平时一点都不焦虑？真没有！（黑哥正中近景坦诚自白，slam 自动避让角色铭牌）
  const T_NOPE = AT('真没有');
  shot(S36_1, S36_2A, {
    day: DEEP, fog: [44, 162], kicks: [[T_NOPE, .55]],
    focus: [107.2, G + 1, 91.8], layout: 'center',
    keys: [
      CK(S36_1,  107.2, G + 1, 91.8, { d: 5.4, bias: 0, elev: .58, fov: 50 }),
      CK(S36_2A, 107.2, G + 1, 91.8, { d: 5.0, bias: 0, elev: .54, fov: 48 }),
    ],
    lights: () => {
      VX.light(107.2, G + 4.5, 92, WARM, 14, 1.45);
      VX.light(108.0, G + 10, 84, AMBER, 16, 1.4);
    },
    act: t => {
      heige(107.2, G + 1, 91.8, { ...feel(t >= T_NOPE ? 'laugh' : 'thinking', onTwos(t)), view: 'front', poseL: 'waveA', poseR: 'waveB' }, { tag: t >= T_NOPE ? '真没有！我也焦虑！' : '以为我早活明白了？' });
      fireflies(t, 107.5, G + 2.2, 90, 7, 6, 6, [255, 218, 134], 32);
    },
    ui: (c, t) => {
      tagUI(c, '第 04 章 · 我并不是活明白了 我一样会焦虑', 1, '#FFD43B');
      if (t >= T_NOPE - .05) slam(c, t, T_NOPE - .05, '真没有！', 160, 88, '#FFD43B', S36_2A - T_NOPE + .1);
    },
  });
  sfx(T_NOPE, 'pop', -11);

  // E36_2A · 记忆库复盘检索：4 个月给 AI 发过的消息，总共 3,031 条（splitL 检索终端 + 右侧黑哥查阅）
  const T_3031 = AT('总共3031条');
  shot(S36_2A, S36_2B, {
    day: DEEP, fog: [44, 162],
    focus: [107.2, G + 1, 91.8], layout: 'splitL',
    keys: [
      CK(S36_2A, 107.2, G + 1, 91.8, { d: 5.8, bias: -.46, elev: .62, fov: 52 }),
      CK(S36_2B, 107.2, G + 1, 91.8, { d: 5.5, bias: -.46, elev: .58, fov: 51 }),
    ],
    lights: () => {
      VX.light(107.2, G + 4.5, 92, ICE, 13, 1.4);
      VX.light(108.0, G + 10, 84, WARM, 16, 1.45);
    },
    act: t => {
      heige(107.2, G + 1, 91.8, { ...feel('thinking', onTwos(t)), view: 'q', flip: true, poseR: 'point' }, { tag: '复盘 4 个月聊天记录' });
      fireflies(t, 107.5, G + 2.2, 89, 8, 7, 6, [255, 218, 134], 34);
    },
    ui: (c, t) => {
      tagUI(c, '自我解剖 · 调取记忆管理系统 4 个月真实交互日志', 1, '#72C9FE');
      terminalIDE(c, t, S36_2A + .06, S36_2B - .04, {
        x: 560, y: 492, w: 900, h: 500, border: '#72C9FE',
        title: 'immortal-memory · user_prompt_audit.sql', status: '4 MONTHS',
        lines: [
          { at: S36_2A + .14, text: '$ mem audit --window="120d" --role="user" --stats', col: '#72C9FE', bold: true },
          { at: S36_2A + .85, text: 'Scanning local session archives .......... 104 active days', col: '#D8D0E8' },
          { at: AT('4个月里') - .1, text: 'Filtering prompts sent by [黑哥] ......... DONE', col: '#FFD43B' },
          { at: T_3031 - .15, text: '>> TOTAL_PROMPTS_SENT = 3,031 条消息', col: '#FFD43B', hi: 'rgba(255,212,59,.14)', bold: true },
        ],
        alertAt: T_3031 - .10,
        alertCol: '#FFD43B',
        alertText: '4 个月累计向 AI 发送 3,031 条真实消息',
        alertSub: '按 24 小时拆开看，最密集的时段藏在深夜...',
      });
    },
  });
  sfx(S36_2A + .2, 'type_burst', -13); sfx(T_3031, 'pop', -12);

  // E36_2B · 你猜我一天 24 小时里，找 AI 最多的是几点？（splitR 24h 极坐标雷达钟盘展开悬念）
  shot(S36_2B, S37, {
    day: DEEP, fog: [44, 162],
    focus: [107.2, G + 1, 91.8], layout: 'splitR',
    keys: [
      CK(S36_2B, 107.2, G + 1, 91.8, { d: 5.7, bias: .46, elev: .60, fov: 52 }),
      CK(S37,    107.2, G + 1, 91.8, { d: 5.5, bias: .46, elev: .58, fov: 51 }),
    ],
    lights: () => {
      VX.light(107.2, G + 4.5, 92, ICE, 13, 1.4);
      VX.light(108.0, G + 10, 84, WARM, 16, 1.45);
    },
    act: t => {
      heige(107.2, G + 1, 91.8, { ...feel('thinking', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '猜猜几点找 AI 最多？' });
      fireflies(t, 107.5, G + 2.2, 89, 8, 7, 6, [255, 218, 134], 34);
    },
    ui: (c, t) => {
      tagUI(c, '时间分布悬念 · 一天 24 小时里 哪个钟点最密集？', 1, '#FFD43B');
      midnightDial(c, t, S36_2B + .05, S37 + .4, S37 + 10, S37 + 20, { x: 1385 });
    },
  });
  sfx(S36_2B + .12, 'tick', -12);

  // E37 · 晚上 12 点最多 -> 104 天里 64 天凌晨敲字 -> 最晚凌晨 3 点 59 分！（指针与数字时钟同步锁定 00:00 -> 03:59，咖啡杯落于左侧安全位）
  const T_359 = AT('凌晨3点59分');
  shot(S37, S38, {
    day: DEEP, fog: [42, 158],
    focus: [107.2, G + 1, 91.8], layout: 'splitR',
    keys: [
      CK(S37,   107.2, G + 1, 91.8, { d: 5.6, bias: .46, elev: .58, fov: 51 }),
      CK(T_359, 107.2, G + 1, 91.8, { d: 5.3, bias: .46, elev: .55, fov: 50 }),
    ],
    lights: () => {
      VX.light(107.2, G + 4, 92, AMBER, 13, 1.45);
      VX.light(108.0, G + 11, 84, WARM, 16, 1.5);
    },
    act: t => {
      heige(107.2, G + 1, 91.8, { ...feel('sleepy', onTwos(t)), view: 'q', poseR: 'scratch' }, { tag: t >= T_359 ? '最晚发在 03:59' : '64/104 天凌晨在线' });
      prop(106.55, G + 1.38, 91.9, 'cup', { k: .021 });
      fireflies(t, 107.5, G + 2.2, 89, 8, 8, 6, [255, 218, 134], 38);
    },
    ui: (c, t) => {
      tagUI(c, '深夜实证 · 0 点找 AI 最多 104 天里 64 天熬过午夜', 1, '#FF9F43');
      midnightDial(c, t, S37 - .4, S38 - .06, S37, T_359, { x: 1385 });
    },
  });
  sfx(S37 + .05, 'tick', -12); sfx(T_359, 'tick', -11);

  // E38 · 全片最扎心的 3 字呼吸瞬间：《好了吗？》
  const T_HAO = AT('好了吗');
  shot(S38, S39_1, {
    day: DEEP, fog: [38, 145],
    focus: [107.2, G + 1, 91.8], layout: 'center',
    keys: [
      CK(S38,   107.2, G + 1, 91.8, { d: 5.2, bias: 0, elev: .56, fov: 50 }),
      CK(S39_1, 107.2, G + 1, 91.8, { d: 4.8, bias: 0, elev: .52, fov: 48 }),
    ],
    lights: () => VX.light(107.2, G + 4.5, 92, AMBER, 14, 1.4),
    act: t => {
      heige(107.2, G + 1, 91.8, { ...feel('sleepy', onTwos(t)), view: 'front' }, { tag: false });
      fireflies(t, 107.5, G + 2.2, 90, 7, 7, 6, [255, 218, 136], 40);
    },
    ui: (c, t) => {
      letterbox(c, 1);
      warmBokeh(c, t, .26);
      editorialQuote(c, t, S38 + .04, S39_1 - .05,
        '4 个月里发给 AI 最多的一句话（累计 18 次榜首）',
        t >= T_HAO - .22 ? '好 了 吗 ？' : '只 有 三 个 字',
        '',
        { size1: t >= T_HAO - .22 ? 122 : 84, col1: '#FFD43B', col2: '#B8B0D8', bgA: .78, foot: '凌晨的屏幕前，一遍又一遍催着机器，也催着停不下来的自己' });
    },
  });
  sfx(T_HAO, 'chime', -11);

  // E39_1 · 一边跟朋友互相提醒身体重要要早点睡，一边还是常常熬到三四点（splitL 左双栏对比卡，右侧黑哥+手机+热茶紧凑安全）
  shot(S39_1, S39_2, {
    day: NIGHT, fog: [44, 155],
    focus: [107.2, G + 1, 91.8], layout: 'splitL',
    keys: [
      CK(S39_1, 107.2, G + 1, 91.8, { d: 5.8, bias: -.46, elev: .60, fov: 51 }),
      CK(S39_2, 107.2, G + 1, 91.8, { d: 5.5, bias: -.46, elev: .58, fov: 50 }),
    ],
    lights: () => VX.light(107.5, G + 4.5, 92, WARM, 14, 1.4),
    act: t => {
      heige(107.2, G + 1, 91.8, { ...feel('laugh', onTwos(t)), view: 'q', flip: true, poseR: 'scratch' }, { tag: '嘴上喊早睡 · 身体熬通宵' });
      prop(106.58, G + 1.42 + Math.cos(t * 4) * .04, 91.9, 'phone', { k: .020 });
      prop(107.82, G + 1.38 + Math.sin(t * 3) * .04, 91.9, 'cup', { k: .020 });
    },
    ui: (c, t) => {
      tagUI(c, '当代人缩影 · 嘴上劝朋友早睡 自己熬到三四点', 1, '#FFD43B');
      vsSplitCard(c, t, S39_1 + .05, S39_2 - .05, {
        x: 560, y: 492, w: 910, h: 500, border: '#FFD43B',
        badge: '知行分裂', title: '晚上 11 点的 Flag vs 凌晨 3 点半的现实',
        rightAt: AT('一边还是常常熬到') - .25,
        left: {
          col: '#72C9FE', head: '23:00 跟朋友聊天原话', meter: .48,
          rows: ['“确实，身体最重要！”', '“今晚绝对不熬了，早点睡”', '互相叮嘱养生道理一套一套'],
          foot: '态度极其端正',
        },
        right: {
          col: '#FF9F43', head: '03:40 屏幕前的真实状态', meter: .96,
          rows: ['“再试最后一次就去睡...”', '盯着进度条敲下：好了吗？', '一抬头窗外天又快亮了'],
          foot: '身体诚实地熬到三四点',
        },
      });
    },
  });
  sfx(S39_1 + .25, 'chat', -13);

  // E39_2 · 其实我也急，我也怕慢一步，恨不得每分每秒压出双倍效率来（splitR 超频负载仪）
  shot(S39_2, S40_1, {
    day: NIGHT, fog: [44, 155],
    focus: [107.2, G + 1, 91.8], layout: 'splitR',
    keys: [
      CK(S39_2, 107.2, G + 1, 91.8, { d: 5.6, bias: .46, elev: .58, fov: 50 }),
      CK(S40_1, 107.2, G + 1, 91.8, { d: 5.3, bias: .46, elev: .55, fov: 49 }),
    ],
    lights: () => VX.light(107.5, G + 4.5, 92, ALARM, 13, 1.35),
    act: t => {
      heige(107.2, G + 1, 91.8, { ...feel('nervous', onTwos(t)), view: 'front', poseR: 'scratch' }, { tag: '我也急 · 我也怕慢一步' });
    },
    ui: (c, t) => {
      tagUI(c, '感同身受 · 恨不得把每一分钟都压出 200% 效率', 1, '#FF6B78');
      viralDashboard(c, t, S39_2 + .05, S40_1 - .05, {
        x: 1355, y: 492, w: 900, h: 490, border: '#FF6B78',
        badge: '超频紧绷', title: '把自己当成 CPU 超频压榨的日常',
        heroText: '恨不得每分每秒压出 200% 双倍效率',
        heroSize: 42,
        bigSub: '休息五分钟都有负罪感，总怕一停下来就被甩开',
        progress: {
          from: .55, to: 1.0, col: '#FF5A5A',
          label: pk => `人类精力负载  ${Math.round(100 + pk * 100)}%  [OVERLOAD]`,
        },
        chips: [
          ['内心底色', '其实一样很急', '#FF9F43'],
          ['最大恐惧', '生怕慢人一步', '#FF6B78'],
          ['最终结果', '越绷越累', '#72C9FE'],
        ],
      });
    },
  });
  sfx(S39_2 + .2, 'tick', -13);

  // E40_1 · 直到最近我才突然反应过来，咱们这一代人为什么活得这么累？
  shot(S40_1, S40_2, {
    day: NIGHT, fog: [44, 158],
    focus: [107.2, G + 1, 91.8], layout: 'center',
    keys: [
      CK(S40_1, 107.2, G + 1, 91.8, { d: 5.5, bias: 0, elev: .58, fov: 50 }),
      CK(S40_2, 107.2, G + 1, 91.8, { d: 5.1, bias: 0, elev: .54, fov: 48 }),
    ],
    lights: () => VX.light(107.5, G + 5, 92, ICE, 15, 1.45),
    act: t => {
      heige(107.2, G + 1, 91.8, { ...feel('idea', onTwos(t)), view: 'front', poseR: 'point' }, { tag: '突然想通了根源' });
      fireflies(t, 107.5, G + 2.4, 90, 8, 7, 6, [132, 192, 255], 30);
    },
    ui: (c, t) => {
      tagUI(c, '追问根源 · 咱们这一代人到底为什么活得这么累？', 1, '#72C9FE');
      if (t >= AT('为什么活得这么累') - .2) slam(c, t, AT('为什么活得这么累') - .2, '为什么我们活得这么累？', 158, 72, '#72C9FE', S40_2 - AT('为什么活得这么累') + .2, 0);
    },
  });
  sfx(S40_1 + .2, 'whoosh', -13);

  // E40_2 · 全片独家点题重锤：因为不知不觉间，我们开始拿 AI 的标准，来要求自己了！
  const T_STD = AT('拿AI的标准');
  shot(S40_2, S41_1, {
    day: NIGHT, fog: [44, 158], kicks: [[T_STD, .90]],
    focus: [107.2, G + 1, 91.8], layout: 'center',
    keys: [
      CK(S40_2, 107.2, G + 1, 91.8, { d: 5.6, bias: 0, elev: .62, fov: 52 }),
      CK(S41_1, 107.2, G + 1, 91.8, { d: 5.2, bias: 0, elev: .58, fov: 50 }),
    ],
    lights: () => VX.light(107.5, G + 6, 91, ICE, 16, 1.5),
    act: t => {
      heige(107.2, G + 1, 91.8, { ...feel('determined', onTwos(t)), view: 'front' }, { tag: false });
      fireflies(t, 107.5, G + 2.5, 90, 8, 8, 6, [132, 192, 255], 34);
    },
    ui: (c, t) => {
      skyBeams(c, t, .22, '114,201,254');
      editorialQuote(c, t, S40_2 + .04, S41_1 - .06,
        'THE REAL ROOT CAUSE · 疲惫的真正根源',
        '不知不觉间',
        '我们开始拿 AI 的标准，来要求自己了',
        { size1: 72, size2: 76, col1: '#FAF6EE', col2: '#FFD43B', bgA: .82 });
    },
  });
  flash(T_STD, '#72C9FE', .26, .18);
  sfx(T_STD, 'anvil_use', -10);

  // E41_1 · AI 是怎么活着的：算概率、求最优解、慢半秒算卡顿、偏一点算报错（splitL 左清单 + 右侧双模型紧凑不越界）
  shot(S41_1, S41_2, {
    day: NIGHT, fog: [44, 155], alert: true, kicks: [[AT('偏一点算报错'), .65]],
    focus: [143.0, G + 1, 89.2], layout: 'splitL',
    keys: [
      CK(S41_1, 143.0, G + 1, 89.2, { d: 7.2, bias: -.46, elev: .66, fov: 53 }),
      CK(S41_2, 143.0, G + 1, 89.2, { d: 6.9, bias: -.46, elev: .62, fov: 52 }),
    ],
    lights: () => {
      VX.light(141, G + 5, 89, ALARM, 14, 1.5);
      VX.light(145, G + 5, 89, ICE, 14, 1.4);
    },
    act: t => {
      model('deepseek', 142.35, G + 1, 89.2, 'determined', t, { k: .020, tag: '算概率 · 最优解' });
      model('gpt', 143.65, G + 1, 89.2, 'cool', t, { k: .020, flip: true, tag: '0 延迟 · 0 容错' });
      dataStream(t, 139.0, G + 2.4, 88.0, 147.0, G + 2.4, 88.0, [255, 90, 90], 20);
    },
    ui: (c, t) => {
      tagUI(c, '机器的出厂设定（上） · 零容错的高压算法流水线', 1, '#FF5A5A');
      pipelineChecklist(c, t, S41_1 + .06, S41_2 - .04, {
        x: 560, y: 492, w: 900, border: '#FF5A5A',
        badge: 'AI 生存法则', title: '代码世界里大模型的严苛考核标准',
        rowH: 86, gap: 14,
        steps: [
          { at: AT('它靠算概率') - .1,   mark: '1', label: '每一步只算冷冰冰的概率与理论最优解', tag: '唯最优解', col: '#72C9FE' },
          { at: AT('慢半秒算卡顿') - .1, mark: '!', label: '响应但凡慢半秒 -> 直接判定 TIMEOUT 卡顿', tag: '慢=卡顿', col: '#FF9F43' },
          { at: AT('偏一点算报错') - .1, mark: '×', label: '格式稍微偏一点 -> 直接抛出 ERROR 报错', tag: '偏=报错', col: '#FF5A5A', bg: 'rgba(46,16,26,.95)' },
        ],
      });
    },
  });
  sfx(S41_1 + .15, 'glitch', -12); sfx(AT('偏一点算报错'), 'alarm', -14);

  // E41_2 · 隔两周就得迭代一个新版本，一天 24 小时连轴转不睡觉（splitR 左双模型紧凑同台 + 右 24/7 看板）
  shot(S41_2, S41_3, {
    day: NIGHT, fog: [44, 155], alert: true,
    focus: [143.0, G + 1, 89.2], layout: 'splitR',
    keys: [
      CK(S41_2, 143.0, G + 1, 89.2, { d: 7.6, bias: .46, yaw: .03, elev: .68, fov: 53 }),
      CK(S41_3, 143.0, G + 1, 89.2, { d: 7.3, bias: .46, yaw: 0,   elev: .64, fov: 52 }),
    ],
    lights: () => VX.light(143, G + 5, 89, ICE, 15, 1.45),
    act: t => {
      model('gemini', 142.20, G + 1, 89.2, 'excited', t, { k: .019, tag: '两周迭代一版' });
      model('gpt', 143.80, G + 1, 89.2, 'determined', t, { k: .019, flip: true, tag: '24h 连轴转' });
      dataStream(t * 1.5, 147.0, G + 3.6, 87.5, 139.0, G + 3.6, 87.5, [114, 201, 254], 20);
    },
    ui: (c, t) => {
      tagUI(c, '机器的出厂设定（下） · 永不停机 永不睡觉 疯狂迭代', 1, '#72C9FE');
      viralDashboard(c, t, S41_2 + .04, S41_3 - .04, {
        x: 1355, y: 492, w: 900, h: 485, border: '#72C9FE',
        badge: '24/7 无休', title: '硅基机器不需要呼吸，也不需要睡眠',
        heroText: '24 小时 × 365 天连轴转不睡觉',
        heroSize: 46,
        bigSub: '隔两周就得强制迭代一个新版本，否则立刻被刷下榜单',
        chips: [
          ['升级频率', '每 14 天迭代一版', '#FFD43B'],
          ['休息时间', '0 小时（永不合眼）', '#FF6B78'],
          ['本质属性', '通电即跑的服务器', '#72C9FE'],
        ],
      });
    },
  });
  sfx(S41_2 + .15, 'type_burst', -13);

  // E41_3 · 铺天盖地的声音天天在耳边催：快学这个、快用那个、别慢下来、别出错（splitL 左夺命四连催 + 右焦虑上班族）
  shot(S41_3, S42_1, {
    day: NIGHT, fog: [44, 155],
    focus: [145.0, G + 1, 90.0], layout: 'splitL',
    keys: [
      CK(S41_3, 145.0, G + 1, 90.0, { d: 5.7, bias: -.46, elev: .60, fov: 51 }),
      CK(S42_1, 145.0, G + 1, 90.0, { d: 5.4, bias: -.46, elev: .56, fov: 50 }),
    ],
    lights: () => VX.light(145, G + 5, 90, ALARM, 14, 1.4),
    act: t => {
      ppl(145.0, G + 1, 90.0, '上班族', 'panic', t, { flip: true, shake: true, tag: '被催得喘不过气...', tagCol: '#FF7B73' });
    },
    ui: (c, t) => {
      tagUI(c, '焦虑投射 · 把机器的指标套到活人头上 天天催命', 1, '#FF5A5A');
      feedCascade(c, t, S41_3 + .06, S42_1 - .05, {
        x: 560, y: 492, w: 900, border: '#FF5A5A',
        badge: '夺命四连催', title: '天天在你耳边嗡嗡作响的催促声',
        rowH: 74, gap: 11,
        items: [
          { at: AT('快学这个') - .12, tag: '催促 #1', text: '快学这个新模型！晚一天就落伍了！', right: 'HURRY', col: '#72C9FE' },
          { at: AT('快用那个') - .12, tag: '催促 #2', text: '快用那个新工具！大家都在卷效率！', right: 'FASTER', col: '#FFD43B' },
          { at: AT('别慢下来') - .12, tag: '催促 #3', text: '千万别慢下来！停下就会被替代！', right: 'NO REST', col: '#FF9F43' },
          { at: AT('别出错') - .12,   tag: '催促 #4', text: '一步都别选错！选错就是浪费时间！', right: '0 ERROR', col: '#FF5A5A', bg: 'rgba(46,16,26,.95)' },
        ],
      });
    },
  });
  sfx(AT('快学这个'), 'pop', -13); sfx(AT('别慢下来'), 'pop', -13);

  // E42_1 · 破局暖光！“可你是活生生的人啊！人过日子，没法照着代码的标准答案跑。”（黑哥正中暖光近景！）
  shot(S42_1, S42_2, {
    day: t => lerp(NIGHT, GOLDEN, sm(seg01(t, S42_1, S42_1 + 1.2))), fog: [52, 175], kicks: [[S42_1 + .15, .65]],
    focus: [160.2, G + 1, 90.2], layout: 'center',
    keys: [
      CK(S42_1, 160.2, G + 1, 90.2, { d: 5.5, bias: 0, elev: .58, fov: 50 }),
      CK(S42_2, 160.2, G + 1, 90.2, { d: 5.1, bias: 0, elev: .54, fov: 48 }),
    ],
    lights: () => VX.light(160, G + 5, 91, SUN, 17, 1.55),
    act: t => {
      heige(160.2, G + 1, 90.2, { ...feel('happy', onTwos(t)), view: 'front', poseL: 'low', poseR: 'waveA' }, { tag: '你是活生生的人啊！', dy: bob(t, 4.5, .032) });
      fireflies(t, 160, G + 2.2, 89, 7, 5, 7, [255, 218, 128], 34);
    },
    ui: (c, t) => {
      skyBeams(c, t, .22);
      warmBokeh(c, t, .26);
      tagUI(c, '人的活法 · 血肉之躯过日子 没法照着代码标准答案跑', 1, '#FFD43B');
      slam(c, t, S42_1 + .10, '可你是活生生的人啊！', 160, 78, '#FFD43B', S42_2 - S42_1 - .1, 0);
    },
  });
  flash(S42_1 + .1, '#FFD43B', .26, .20);
  sfx(S42_1 + .12, 'chime', -10);

  // E42_2 · 在 AI 眼里：没考上的试、没赶上的风口、半路黄掉的项目，全都是 bug 是报错（splitR 紧凑 bug 道具绝不越界）
  const T_BUG = AT('全都是bug');
  shot(S42_2, S43, {
    day: DUSK, fog: [50, 170], kicks: [[T_BUG, .65]],
    focus: [160.2, G + 1, 90.2], layout: 'splitR',
    keys: [
      CK(S42_2, 160.2, G + 1, 90.2, { d: 5.8, bias: .46, elev: .62, fov: 52 }),
      CK(S43,   160.2, G + 1, 90.2, { d: 5.5, bias: .46, elev: .58, fov: 50 }),
    ],
    lights: () => VX.light(160, G + 5, 91, WARM, 15, 1.45),
    act: t => {
      heige(160.2, G + 1, 90.2, { ...feel('thinking', onTwos(t)), view: 'q', poseR: 'point' }, { tag: 'AI 眼里全是 BUG？' });
      prop(159.55, G + 1.45 + Math.sin(t * 6) * .05, 90.3, 'bug', { k: .022 });
    },
    ui: (c, t) => {
      tagUI(c, '冰冷的算法视角 · 一切偏离计划都被判成错误', 1, '#FF6B78');
      pipelineChecklist(c, t, S42_2 + .06, S43 - .05, {
        x: 1355, y: 492, w: 900, border: '#FF6B78',
        badge: 'AI 诊断报告', title: '在追求最优解的 AI 眼里，人类的遗憾是什么？',
        rowH: 86, gap: 14,
        steps: [
          { at: AT('没考上的试') - .12,     mark: '×', label: '当年阴差阳错没考上的那场试', tag: 'BUG #1', col: '#FF9F43' },
          { at: AT('没赶上的风口') - .12,   mark: '×', label: '犹豫了半拍没赶上的那波风口', tag: 'BUG #2', col: '#FF7B73' },
          { at: AT('半路黄掉的项目') - .12, mark: '×', label: '折腾半天半路黄掉的那个项目', tag: 'ERROR', col: '#FF5A5A', bg: 'rgba(46,16,26,.95)' },
        ],
        meterLabel: 'AI 结论：蠢人类做的非最优错误选择',
        meterCol: '#FF5A5A',
      });
    },
  });
  sfx(T_BUG, 'glitch', -12);

  // E43 · 可放到人这几十年回头看：恰恰是那些偏离计划的意外，把你送到了真正适合你的地方（splitL 3D 翻转炼金卡，远离 156,95 玫瑰树！）
  const T_FIT = AT('真正适合你的地方');
  shot(S43, S44_1, {
    day: GOLDEN, fog: [54, 180],
    focus: [161.4, G + 1, 89.5], layout: 'splitL',
    keys: [
      CK(S43,   161.2, G + 1, 90.2, { d: 5.9, bias: -.46, elev: .62, fov: 52 }),
      CK(S44_1, 161.6, G + 1, 88.6, { d: 5.6, bias: -.46, elev: .60, fov: 51 }),
    ],
    lights: () => VX.light(161.5, G + 5.5, 90, SUN, 17, 1.55),
    act: t => {
      const k = seg01(t, S43, S44_1);
      const hx = lerp(161.2, 161.6, k), hz = lerp(90.2, 88.6, k);
      heige(hx, G + 1, hz, { ...feel('relieved', onTwos(t)), view: 'q', flip: true, poseR: 'waveA' }, { tag: '偏离计划 · 反到对的地方' });
      fireflies(t, 161.5, G + 2.2, 89, 8, 5, 8, [255, 222, 138], 38);
    },
    ui: (c, t) => {
      warmBokeh(c, t, .26);
      skyBeams(c, t, .18);
      tagUI(c, '人生的尺度 · 几十年回头看 意外才是最好的向导', 1, '#FFD43B');
      flipAlchemyCard(c, t, S43 + .05, S44_1 - .06, AT('恰恰是那些') + .25, {
        x: 560, y: 492, w: 900, h: 480,
        before: {
          col: '#FF6B78', badge: 'AI 眼里的当下', kicker: '短期功利计算的判决',
          main: '全是 BUG · 全是报错',
          bullets: ['没考上的试 / 没赶上的风口 / 黄掉的项目', '偏离了最短直线，统统算失败'],
        },
        after: {
          col: '#FFD43B', badge: '人这几十年的回望', kicker: '时间拉长后的真实答案',
          main: '送你去真正适合你的地方',
          bullets: ['每一次偏离计划的意外，都在替你校准方向', '人这一辈子的踏实，往往都在计划之外'],
        },
      });
    },
  });
  sfx(T_FIT, 'enchant', -11);

  // E44_1 · 踏入日出暖屋花园露台：今天不给你列十个必学工具，也不吓唬你慢一步就被抛下（splitR 热茶杯落于安全内侧）
  shot(S44_1, S44_2, {
    day: DAWN, fog: [58, 188],
    focus: [107.0, G + 2, 118.8], layout: 'splitR',
    keys: [
      CK(S44_1, 107.0, G + 2, 118.8, { d: 5.8, bias: .46, elev: .64, fov: 52 }),
      CK(S44_2, 107.0, G + 2, 118.8, { d: 5.5, bias: .46, elev: .60, fov: 51 }),
    ],
    lights: () => {
      VX.light(108, G + 6, 119, SUN, 18, 1.55);
      VX.light(118, G + 4, 115, WARM, 14, 1.45);
    },
    act: t => {
      heige(107.0, G + 2, 118.8, { ...feel('happy', onTwos(t)), view: 'front', poseL: 'low', poseR: 'waveA' }, { tag: '坐下来喝杯热茶' });
      prop(106.35, G + 2.38, 118.9, 'cup', { k: .021 });
      fireflies(t, 108, G + 2.6, 118, 10, 5, 7, [255, 224, 146], 36);
      riseSparks(t, 121.5, G + 11.5, 110.5, .8, 4.5, [248, 240, 228], 12, .35, .14);
    },
    ui: (c, t) => {
      warmBokeh(c, t, .26);
      tagUI(c, '终章 · 今天不列必学工具清单 也不吓唬你', 1, '#FFD43B');
      pipelineChecklist(c, t, S44_1 + .06, S44_2 - .05, {
        x: 1355, y: 492, w: 900, border: '#FFD43B',
        badge: '反焦虑清单', title: '今天这条视频，黑哥坚决不做的两件事',
        rowH: 94, gap: 16,
        steps: [
          { at: AT('列十个必学工具') - .25, mark: '×', label: '不给你塞“十个必学 AI 工具”收藏吃灰', tag: '不塞清单', col: '#72C9FE' },
          { at: AT('慢一步就会被时代抛下') - .35, mark: '×', label: '绝不吓唬你“慢一步就会被时代抛下”', tag: '不吓唬人', col: '#FFD43B' },
        ],
      });
    },
  });
  sfx(S44_1 + .15, 'chime', -12);

  // E44_2 · 如果你最近刷手机刷得脑壳疼、觉得新东西学不过来、觉得自己怎么折腾还是普通人 -> 说几句实在话（splitL 右侧双人紧凑同台）
  shot(S44_2, S45_1, {
    day: DAWN, fog: [58, 190],
    focus: [106.3, G + 2, 118.8], layout: 'splitL',
    keys: [
      CK(S44_2, 106.3, G + 2, 118.8, { d: 7.1, bias: -.46, elev: .66, fov: 53 }),
      CK(S45_1, 106.3, G + 2, 118.8, { d: 6.8, bias: -.46, elev: .62, fov: 52 }),
    ],
    lights: () => VX.light(107, G + 6, 119, SUN, 18, 1.55),
    act: t => {
      ppl(105.65, G + 2, 118.9, '上班族', t >= AT('几句实在话') - .3 ? 'happy' : 'neutral', t, { tag: '最近真的刷累了...', tagCol: '#FFD43B' });
      heige(106.95, G + 2, 118.8, { ...feel('relieved', onTwos(t)), view: 'q', flip: true, poseR: 'waveA' }, { tag: '跟你说几句实在话' });
      fireflies(t, 107, G + 2.6, 118, 10, 5, 7, [255, 224, 146], 36);
    },
    ui: (c, t) => {
      warmBokeh(c, t, .26);
      tagUI(c, '致疲惫的你 · 如果你最近也有这几种感觉', 1, '#FFD43B');
      feedCascade(c, t, S44_2 + .06, S45_1 - .05, {
        x: 560, y: 492, w: 900, border: '#FFD43B',
        badge: '温柔接住', title: '屏幕前的你，最近是不是也这样？',
        items: [
          { at: S44_2 + .15,                  tag: '疲惫 #1', text: '每天刷手机看各种 AI 神话，刷得脑壳疼', right: '太吵了', col: '#72C9FE' },
          { at: AT('新东西多到学不过来') - .2, tag: '疲惫 #2', text: '新名词新工具一天一变，根本学不过来', right: '学不完', col: '#FF9F43' },
          { at: AT('都还是个普通人') - .3,     tag: '疲惫 #3', text: '觉得自己怎么折腾，好像还是个普通人', right: '别怕', col: '#FFD43B' },
        ],
      });
    },
  });
  sfx(AT('几句实在话'), 'chime', -12);

  // E45_1 · 松绑问答 #1：追不动新模型了，可以歇两天吗？可以。（splitR）
  const T_OK1 = AT('可以歇两天吗') + 1.0;
  shot(S45_1, S45_2, {
    day: DAWN, fog: [60, 195],
    focus: [107.0, G + 2, 118.8], layout: 'splitR',
    keys: [
      CK(S45_1, 107.0, G + 2, 118.8, { d: 5.6, bias: .46, elev: .58, fov: 50 }),
      CK(S45_2, 107.0, G + 2, 118.8, { d: 5.3, bias: .46, elev: .56, fov: 49 }),
    ],
    lights: () => VX.light(107, G + 7, 119, SUN, 19, 1.6),
    act: t => {
      heige(107.0, G + 2, 118.8, { ...feel('happy', onTwos(t)), view: 'front', poseL: 'low', poseR: 'waveA' }, { tag: '歇两天，完全可以', dy: bob(t, 3.8, .025) });
      fireflies(t, 107, G + 2.6, 118, 10, 6, 7, [255, 228, 156], 38);
    },
    ui: (c, t) => {
      warmBokeh(c, t, .28);
      tagUI(c, '实在话 01 · 允许自己暂停', 1, '#72C9FE');
      permissionQA(c, t, S45_1 + .03, S45_2 - .04, T_OK1 - .12, {
        x: 1355, y: 490, w: 900, col: '#72C9FE', badge: '实在话 #1', kicker: '关于追不完的新模型',
        q1: '追不动日新月异的新模型了，',
        q2: '可以停下来歇两天吗？',
        ans: '可以。', ansSize: 70,
      });
    },
  });
  sfx(T_OK1 - .05, 'chime', -12);

  // E45_2 · 松绑问答 #2：看不懂那些花里胡哨的英文术语，可以关掉手机好好睡一觉吗？可以。（splitL 左右交替！）
  const T_OK2 = AT('好好睡一觉吗') + .85;
  shot(S45_2, S45_3, {
    day: t => lerp(DAWN, DAY, .5), fog: [60, 195],
    focus: [106.4, G + 2, 118.8], layout: 'splitL',
    keys: [
      CK(S45_2, 106.4, G + 2, 118.8, { d: 7.0, bias: -.46, elev: .64, fov: 52 }),
      CK(S45_3, 106.4, G + 2, 118.8, { d: 6.7, bias: -.46, elev: .62, fov: 51 }),
    ],
    lights: () => VX.light(107, G + 7, 119, SUN, 19, 1.6),
    act: t => {
      ppl(105.75, G + 2, 118.9, '上班族', 'happy', t, { tag: '安心睡一觉！', tagCol: '#FFD43B' });
      heige(107.05, G + 2, 118.8, { ...feel('relieved', onTwos(t)), view: 'q', flip: true, poseR: 'waveA' }, { tag: '关掉手机睡个好觉' });
      fireflies(t, 107, G + 2.6, 118, 10, 6, 7, [255, 228, 156], 40);
    },
    ui: (c, t) => {
      warmBokeh(c, t, .28);
      tagUI(c, '实在话 02 · 睡眠比任何新术语都重要', 1, '#FFD43B');
      permissionQA(c, t, S45_2 + .04, S45_3 - .04, T_OK2 - .12, {
        x: 560, y: 490, w: 900, col: '#FFD43B', badge: '实在话 #2', kicker: '关于满屏花里胡哨的英文术语',
        q1: '看不懂那些花里胡哨的英文术语，',
        q2: '可以关掉手机，好好睡一觉吗？',
        ans: '可以。', ansSize: 70,
      });
    },
  });
  sfx(T_OK2 - .05, 'chime', -12);

  // E45_3 · 松绑问答 #3：哪怕老老实实折腾很久，没活成靠 AI 一夜翻身的样子 -> 真的，一点关系都没有。（splitR）
  const T_OK3 = AT('翻身的样子') + .4;
  shot(S45_3, S45B_1, {
    day: DAY, fog: [62, 198],
    focus: [107.0, G + 2, 118.8], layout: 'splitR',
    keys: [
      CK(S45_3,  107.0, G + 2, 118.8, { d: 5.6, bias: .46, elev: .58, fov: 50 }),
      CK(S45B_1, 107.0, G + 2, 118.8, { d: 5.3, bias: .46, elev: .56, fov: 49 }),
    ],
    lights: () => VX.light(107, G + 7, 119, SUN, 20, 1.65),
    act: t => {
      heige(107.0, G + 2, 118.8, { ...feel('happy', onTwos(t)), view: 'front', poseL: 'waveA', poseR: 'waveB' }, { tag: '平凡踏实，一点不丢人', dy: bob(t, 4, .028) });
      fireflies(t, 107, G + 2.8, 118, 11, 6, 8, [255, 228, 156], 44);
    },
    ui: (c, t) => {
      skyBeams(c, t, .20);
      warmBokeh(c, t, .28);
      tagUI(c, '实在话 03 · 不必用暴富神话绑架平凡的努力', 1, '#FF9F43');
      permissionQA(c, t, S45_3 + .05, S45B_1 - .05, T_OK3 - .25, {
        x: 1355, y: 490, w: 900, col: '#FFD43B', badge: '实在话 #3', kicker: '关于别人嘴里的“靠 AI 一夜翻身”',
        q1: '哪怕你老老实实折腾了很久，',
        q2: '还是没活成别人嘴里一夜翻身的样子？',
        ans: '真的，一点关系都没有。', ansSize: 52,
      });
    },
  });
  sfx(T_OK3, 'chime', -11);

  // E45B_1 · 日出暖光双人同框：黑哥 + 正版 V071“懂 AI 的女生”老婆一起为你鼓掌！
  const T_GOOD = AT('特别好');
  shot(S45B_1, S45B_2, {
    day: DAY, fog: [62, 200],
    focus: [107.0, G + 2, 118.8], layout: 'center',
    keys: [
      CK(S45B_1, 107.0, G + 2, 118.8, { d: 6.1, bias: 0, elev: .64, fov: 52 }),
      CK(S45B_2, 107.0, G + 2, 118.8, { d: 5.8, bias: 0, elev: .60, fov: 50 }),
    ],
    lights: () => {
      VX.light(107, G + 8, 119, SUN, 20, 1.65);
      VX.light(118, G + 5, 115, WARM, 16, 1.5);
    },
    act: t => {
      heige(105.8, G + 2, 118.8, { ...feel('happy', onTwos(t)), view: 'front', poseL: 'out', poseR: 'cheer' }, { tag: '认真做过，就很好！', dy: bob(t, 4.5, .03) });
      wife(108.2, G + 2, 118.8, 'cheer', { flip: true, emote: 'heart' }, { tag: '我替你高兴！', tagCol: '#FF85A8', dy: bob(t, 4.8, .03) });
      fireflies(t, 107, G + 2.8, 118, 12, 6.5, 8, [255, 228, 156], 46);
      riseSparks(t, 121.5, G + 11.5, 110.5, .9, 5.0, [250, 244, 232], 14, .35, .14);
    },
    ui: (c, t) => {
      skyBeams(c, t, .22);
      warmBokeh(c, t, .28);
      tagUI(c, '致每一个认真生活的人 · 成了特别好 我真心替你高兴', 1, '#FFD43B');
      if (t >= T_GOOD - .15) slam(c, t, T_GOOD - .15, '成了，特别好，我替你高兴！', 158, 66, '#FFD43B', S45B_2 - T_GOOD + .12, 0);
    },
  });
  sfx(T_GOOD, 'heart', -11);

  // E45B_2 · 没按你想要的成，也别急着否定自己：老天爷拐了个弯，想给你留一份更适合你的东西（splitL 左拐弯礼物地图 + 右夫妻同框）
  const T_BEND = AT('老天爷拐了个弯');
  shot(S45B_2, S46_1, {
    day: DAY, fog: [62, 200],
    focus: [106.8, G + 2, 118.8], layout: 'splitL',
    keys: [
      CK(S45B_2, 106.8, G + 2, 118.8, { d: 7.1, bias: -.46, elev: .66, fov: 52 }),
      CK(S46_1,  106.8, G + 2, 118.8, { d: 6.8, bias: -.46, elev: .64, fov: 51 }),
    ],
    lights: () => VX.light(107, G + 8, 119, SUN, 20, 1.65),
    act: t => {
      heige(106.15, G + 2, 118.8, { ...feel('relieved', onTwos(t)), view: 'q', poseR: 'waveA' }, { tag: '别急着否定自己' });
      wife(107.45, G + 2, 118.8, 'shy', { flip: true }, { tag: '留了更适合的礼物', tagCol: '#FFD43B' });
      fireflies(t, 107, G + 2.8, 118, 12, 6.5, 8, [255, 228, 156], 46);
    },
    ui: (c, t) => {
      warmBokeh(c, t, .28);
      tagUI(c, '温柔的拐弯 · 没按计划成 往往是另一种成全', 1, '#FFD43B');
      journeyMap(c, t, S45B_2 + .06, S46_1 - .05, {
        x: 560, y: 492, w: 910, h: 500, border: '#FFD43B',
        badge: '命运的拐弯', title: '没按你想要的剧本走，别急着否定自己',
        nodes: [
          { nx: .12, ny: .56, at: S45B_2 + .10, icon: '努力', label: '认真全力付出过', sub: '问心无愧', col: '#72C9FE' },
          { nx: .48, ny: .26, at: T_BEND - .25, icon: '拐弯', label: '老天爷轻轻拐个弯', sub: '替你避开暗礁', col: '#FF9F43', above: true },
          { nx: .88, ny: .52, at: AT('更适合你的东西') - .35, icon: '礼物', label: '更适合你的东西', sub: '在前面等你', col: '#FFD43B' },
        ],
        foot: '许多当时以为的落空，回头看都是最好的安排',
      });
    },
  });
  sfx(T_BEND, 'enchant', -11);

  // E46_1 · 我以前改稿的时候，自己亲手写过一句话，今天也送给你（日出露台手捧手稿近景，手稿本高度紧凑绝不碰顶栏）
  shot(S46_1, S46_2, {
    day: DAY, fog: [64, 205],
    focus: [107.0, G + 2, 118.8], layout: 'center',
    keys: [
      CK(S46_1, 107.0, G + 2, 118.8, { d: 5.4, bias: 0, elev: .56, fov: 50 }),
      CK(S46_2, 107.0, G + 2, 118.8, { d: 5.1, bias: 0, elev: .54, fov: 49 }),
    ],
    lights: () => VX.light(107, G + 8, 119, SUN, 21, 1.65),
    act: t => {
      heige(107.0, G + 2, 118.8, { ...feel('happy', onTwos(t)), view: 'front', poseR: 'point' }, { tag: '改稿时亲手写下的一句话' });
      prop(107.75, G + 2.45 + Math.sin(t * 3.5) * .04, 118.9, 'book', { k: .022 });
      fireflies(t, 107, G + 2.8, 118, 12, 7, 8, [255, 228, 156], 48);
    },
    ui: (c, t) => {
      warmBokeh(c, t, .28);
      tagUI(c, '黑哥私藏手记 · 今天把这句话送给你', 1, '#FFD43B');
    },
  });
  sfx(S46_1 + .15, 'page', -12);

  // E46_2 · 全片灵魂收束排字卡：《工作只是手段，生活才是目的》
  shot(S46_2, S46_3A, {
    day: DAY, fog: [64, 205],
    focus: [107.0, G + 2, 118.8], layout: 'center',
    keys: [
      CK(S46_2,  107.0, G + 2, 118.8, { d: 5.8, bias: 0, elev: .64, fov: 52 }),
      CK(S46_3A, 107.0, G + 2, 118.8, { d: 6.2, bias: 0, elev: .68, fov: 53 }),
    ],
    lights: () => VX.light(107, G + 8, 119, SUN, 22, 1.65),
    act: t => {
      heige(107.0, G + 2, 118.8, { ...feel('happy', onTwos(t)), view: 'front' }, { tag: false });
      fireflies(t, 107, G + 2.8, 118, 13, 7, 9, [255, 228, 156], 50);
    },
    ui: (c, t) => {
      skyBeams(c, t, .26);
      warmBokeh(c, t, .30);
      letterbox(c, 1);
      editorialQuote(c, t, S46_2 + .04, S46_3A - .06,
        '送 给 屏 幕 前 的 你',
        '工作只是手段',
        '生活才是目的',
        { size1: 96, size2: 102, col1: '#FAF6EE', col2: '#FFD43B', bgA: .78, foot: 'AI 也一样 · 工具永远学不完，好好过日子才是目的' });
    },
  });
  sfx(S46_2 + .08, 'chime', -10);

  // E46_3A · 感谢你能看到这里：如果这几分钟让你心里稍微松了口气，那就够了（黑哥与老婆暖阳双人近景温柔致谢）
  shot(S46_3A, S46_3B, {
    day: DAY, fog: [64, 205],
    focus: [107.0, G + 2, 118.8], layout: 'center',
    keys: [
      CK(S46_3A, 107.0, G + 2, 118.8, { d: 6.2, bias: 0, elev: .64, fov: 52 }),
      CK(S46_3B, 107.0, G + 2, 118.8, { d: 6.6, bias: 0, elev: .68, fov: 53 }),
    ],
    lights: () => {
      VX.light(107, G + 8, 119, SUN, 22, 1.65);
      VX.light(118, G + 5, 115, WARM, 16, 1.5);
    },
    act: t => {
      heige(106.0, G + 2, 118.8, { ...feel('happy', onTwos(t)), view: 'front', poseL: 'low', poseR: 'waveA' }, { tag: '问问黑哥', dy: bob(t, 3.8, .025) });
      wife(108.0, G + 2, 118.8, 'cheer', { flip: true, emote: 'heart' }, { tag: '黑哥老婆', tagCol: '#FF85A8', dy: bob(t, 4.2, .025) });
      fireflies(t, 107.5, G + 2.8, 118, 13, 7, 9, [255, 228, 156], 52);
      riseSparks(t, 121.5, G + 11.5, 110.5, .9, 5.0, [250, 244, 232], 14, .35, .14);
    },
    ui: (c, t) => {
      skyBeams(c, t, .24);
      warmBokeh(c, t, .30);
      tagUI(c, '问问黑哥 · 愿这几分钟能让你心里松一口气', 1, '#FFD43B');
      const qa = fadeIO(t, S46_3A + .2, S46_3B - .1, .35, .28);
      if (qa > 0) {
        c.save(); c.globalAlpha = qa;
        outlined(c, '如果这几分钟让你心里稍微松了口气，那就够了', 960, 156, 50, '#FFD43B', { lw: 8, w: 900 });
        c.restore();
      }
    },
  });
  sfx(S46_3A + .2, 'heart', -12);

  // E46_3B · 日出暖屋全家福挥手谢幕（黑哥 + 正版懂AI女生老婆 + DeepSeek + 豆包 + Claude 全员居中完整入画！）
  shot(S46_3B, END + .2, {
    day: DAY, fog: [64, 205],
    focus: [107.0, G + 2, 118.8], layout: 'center',
    keys: [
      CK(S46_3B, 107.0, G + 2, 118.8, { d: 8.1, bias: 0, elev: .82, fov: 54 }),
      CK(END,    107.0, G + 2, 118.8, { d: 8.7, bias: 0, elev: .90, fov: 55 }),
    ],
    lights: () => {
      VX.light(107, G + 8, 119, SUN, 22, 1.65);
      VX.light(118, G + 5, 115, WARM, 16, 1.5);
    },
    act: t => {
      model('deepseek', 104.2, G + 2, 119.0, 'happy', t, { k: .020, tag: 'DeepSeek' });
      heige(105.6, G + 2, 118.8, { ...feel('happy', onTwos(t)), view: 'front', poseL: 'waveA', poseR: 'waveB' }, { tag: '问问黑哥', dy: bob(t, 4, .028) });
      wife(107.0, G + 2, 118.8, 'cheer', { flip: true, emote: 'heart' }, { tag: '黑哥老婆', tagCol: '#FF85A8', dy: bob(t, 4.4, .028) });
      model('doubao', 108.4, G + 2, 119.0, 'happy', t, { k: .020, flip: true, tag: '豆包' });
      clawd(109.8, G + 2, 119.1, { ...feel('happy', onTwos(t)) }, { k: .018, flip: true, tag: 'Claude' });
      fireflies(t, 107.5, G + 2.8, 118, 14, 7.5, 10, [255, 228, 156], 54);
      riseSparks(t, 121.5, G + 11.5, 110.5, .9, 5.2, [250, 244, 232], 14, .35, .14);
    },
    ui: (c, t) => {
      skyBeams(c, t, .24);
      warmBokeh(c, t, .30);
      tagUI(c, '问问黑哥 · 慢慢来，好好过日子', 1, '#FFD43B');
      const qa = fadeIO(t, S46_3B + .12, END - .08, .28, .25);
      if (qa > 0) {
        c.save(); c.globalAlpha = qa;
        outlined(c, '以后用 AI 遇到啥问题，就来问问黑哥 · 下期见！', 960, 156, 50, '#FAF6EE', { lw: 8, w: 900 });
        c.restore();
      }
    },
  });
  sfx(S46_3B + .15, 'chime', -11);
})();
