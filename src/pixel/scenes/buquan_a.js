// scenes/buquan_a.js: 第一幕（A01–A09B，11 镜）— 反直觉破冰 × 深夜焦虑瀑布 × 凌晨03:42终端 × 刘晓燕真实视频 × 核心悖论金句
(() => {
  const N = window.BUQUAN;
  const { G, VX, CK, shot, AT, A, sfx, flash, CHAPTERS,
    heige, model, ppl, prop, bubble,
    burst, riseSparks, ringPulse, dataStream, fireflies,
    seg01, sm, lerp, tagUI, slam, stamp, letterbox, editorialQuote,
    worldScreen, feedCascade, terminalIDE, vsSplitCard, journeyMap, pipelineChecklist,
    skyBeams, warmBokeh, AMBER, WARM, SUN, ALARM, ICE, DEEP, NIGHT, DUSK, GOLDEN } = N;

  const bob = (t, f = 5.2, h = .04) => Math.abs(Math.sin(t * f)) * h;

  const S01  = 0;
  const S02  = A('但今天这条视频');
  const S03  = A('谁不想走在时代前面啊');
  const S04  = A('我也想');
  const S05A = A('所以我每天睁开眼');
  const S05B = A('半夜三四点');
  const S06  = A('可是最近我刷到一条视频');
  const S07  = A('看完那条视频');
  const S08  = A('我顺手翻了翻这些年走过的路');
  const S09A = A('AI每天都在帮人找最优');
  const S09B = A('可我这辈子真正让我觉得踏实');
  const S10  = A('先跟你说个前阵子的事');

  CHAPTERS.push([0, '序幕 · 不劝你学AI']);

  // A01 · 0.0s 开场破题：三人紧凑锁焦左舞台 [110..790]，右侧“全网AI焦虑轰炸信息流”层层弹出
  const T_HURRY = AT('赶紧学AI'), T_OUT = AT('慢一步就要被淘汰');
  shot(S01, S02, {
    day: NIGHT, fog: [44, 155], alert: t => t >= T_OUT - .1, kicks: [[T_HURRY, .65], [T_OUT, .90]],
    focus: [64.0, G + 2, 46.0], layout: 'splitR',
    keys: [
      CK(0,     64.0, G + 2, 46.0, { d: 8.0, bias: .46, elev: .74, fov: 52 }),
      CK(T_OUT, 64.0, G + 2, 46.0, { d: 7.6, bias: .46, elev: .68, fov: 51 }),
    ],
    lights: t => {
      VX.light(60, G + 5, 45, ICE, 12, 1.35);
      VX.light(68, G + 5, 45, t >= T_HURRY ? ALARM : AMBER, 13, 1.45);
      VX.light(64, G + 4, 47, WARM, 11, 1.3);
    },
    act: t => {
      model('deepseek', 62.85, G + 2, 45.8, 'excited', t, { k: .019, tag: '新模型' });
      heige(64.0, G + 2, 46.0, { ...feel(t >= T_OUT ? 'determined' : 'neutral', onTwos(t)), view: 'front', poseR: t >= T_HURRY ? 'point' : 'down' }, { tag: '黑哥 · AI 博主' });
      model('gpt', 65.15, G + 2, 45.8, 'smug', t, { k: .019, flip: true, tag: '别掉队' });
      if (t >= T_HURRY) dataStream(t, 62.85, G + 3.2, 45.8, 65.15, G + 3.2, 45.8, [255, 96, 96], 14);
    },
    ui: (c, t) => {
      tagUI(c, '开场 · 满屏都在喊“赶紧学 AI”的时代', 1, t >= T_OUT ? '#FF5A5A' : '#72C9FE');
      feedCascade(c, t, .15, S02 - .06, {
        x: 1365, y: 492, w: 890, border: t >= T_OUT ? '#FF5A5A' : '#72C9FE',
        badge: '焦虑话术', title: '每天打开手机铺天盖地的声音',
        items: [
          { at: .20,         tag: '热门口号', text: 'AI 时代来了，不学明天就失业！', right: '99+', col: '#72C9FE' },
          { at: T_HURRY - .2, tag: '疯狂催促', text: '赶紧学 AI！别人都在用 Agent 提效了', right: 'URGENT', col: '#FF9F43' },
          { at: T_OUT - .1,   tag: '淘汰警告', text: '慢一步就要被时代彻底抛下？！', right: 'ALERT', col: '#FF5A5A', bg: 'rgba(48,16,26,.95)' },
        ],
      });
    },
  });
  sfx(.08, 'whoosh', -12); sfx(T_HURRY, 'pop', -13); sfx(T_OUT, 'alarm', -14);

  // A02 · 反直觉破冰：中近景正中锁焦黑哥，暖金光柱亮起，黑哥黄主标题落锤
  const T_NO = AT('不想劝你赶紧学AI');
  shot(S02, S03, {
    day: DUSK, fog: [50, 165], kicks: [[T_NO, .90]],
    focus: [64.0, G + 2, 46.0], layout: 'center',
    keys: [
      CK(S02, 64.0, G + 2, 46.0, { d: 5.5, bias: 0, elev: .60, fov: 50 }),
      CK(S03, 64.0, G + 2, 46.0, { d: 5.1, bias: 0, elev: .56, fov: 48 }),
    ],
    lights: () => VX.light(64, G + 5, 47, SUN, 16, 1.55),
    act: t => {
      heige(64.0, G + 2, 46.0, { ...feel('happy', onTwos(t)), view: 'front', poseL: 'low', poseR: 'waveA' }, { tag: '今天先不贩卖焦虑', dy: bob(t, 4, .03) });
      if (t >= T_NO) {
        ringPulse(t, 1.4, 64.0, G + 2.1, 46.0, 3.2, [255, 212, 59], 20, .08);
        riseSparks(t, 64.0, G + 2.0, 46.0, 5.4, 5.0, [255, 212, 59], 20, .9, .07);
      }
    },
    ui: (c, t) => {
      skyBeams(c, t, .22);
      tagUI(c, '走心特别篇 · 今天先说句实在话', 1, '#FFD43B');
      if (t >= T_NO - .08) slam(c, t, T_NO - .08, '今天，我不想劝你“赶紧学 AI”', 162, 74, '#FFD43B', S03 - T_NO + .12, -.01);
    },
  });
  flash(T_NO, '#FFD43B', .32, .22);
  sfx(T_NO, 'chime', -10);

  // A03 · 共情认账（splitL 左图右人构图切换！）：左侧 4 个心愿清单逐拍点亮，右侧黑哥与上班族朝左互动
  const T_AHEAD = AT('走在时代前面'), T_DETOUR = AT('少走弯路'), T_MONEY = AT('多挣点钱'), T_DONE = AT('把每件事都干成');
  shot(S03, S04, {
    day: DUSK, fog: [52, 165],
    focus: [64.0, G + 2, 46.0], layout: 'splitL',
    keys: [
      CK(S03, 64.0, G + 2, 46.0, { d: 7.0, bias: -.46, yaw: .06,  elev: .68, fov: 52 }),
      CK(S04, 64.0, G + 2, 46.0, { d: 6.7, bias: -.46, yaw: -.04, elev: .64, fov: 51 }),
    ],
    lights: () => VX.light(64, G + 5, 47, WARM, 14, 1.4),
    act: t => {
      ppl(63.35, G + 2, 46.1, '上班族', 'cheer', t, { flip: true, tag: '太想了！', tagCol: '#FFD43B' });
      heige(64.65, G + 2, 46.0, { ...feel('thinking', onTwos(t)), view: 'q', flip: true, poseL: 'point' }, { tag: '谁不想事事顺心？' });
      prop(64.0, G + 2.95 + Math.sin(t * 4) * .06, 46.1, 'star', { k: .022 });
    },
    ui: (c, t) => {
      tagUI(c, '人之常情 · 我们拼命追赶到底图什么', 1, '#FFD43B');
      pipelineChecklist(c, t, S03 + .05, S04 - .05, {
        x: 555, y: 492, w: 900, border: '#FFD43B',
        badge: '真实心愿', title: '每个人心里最朴素的 4 个盼头',
        steps: [
          { at: T_AHEAD - .1,  label: '走在时代前面，别被落下', tag: '不掉队', col: '#72C9FE' },
          { at: T_DETOUR - .1, label: '少走一点弯路，一步到位', tag: '找捷径', col: '#FFD43B' },
          { at: T_MONEY - .1,  label: '多挣一点钱，日子更踏实', tag: '多挣钱', col: '#FF9F43' },
          { at: T_DONE - .1,   label: '把手上每件事都漂亮干成', tag: '事事成', col: '#FFD43B' },
        ],
        meterLabel: '普通人的满分期待值',
      });
    },
  });
  sfx(T_DETOUR, 'pop', -13); sfx(T_MONEY, 'coin', -12); sfx(T_DONE, 'pop', -13);

  // A04 · 近景大特写认怂：“我也想！”
  shot(S04, S05A, {
    day: GOLDEN, fog: [52, 165], kicks: [[S04 + .10, .75]],
    focus: [64.0, G + 2, 46.0], layout: 'center',
    keys: [
      CK(S04,  64.0, G + 2, 46.0, { d: 5.0, bias: 0, elev: .55, fov: 48 }),
      CK(S05A, 64.0, G + 2, 46.0, { d: 4.8, bias: 0, elev: .52, fov: 47 }),
    ],
    lights: () => VX.light(64, G + 4.5, 47, SUN, 14, 1.5),
    act: t => {
      heige(64.0, G + 2, 46.0, { ...feel('laugh', onTwos(t)), view: 'front', poseL: 'cheer', poseR: 'cheer' }, { tag: '我一样也想！', dy: bob(t, 7, .06) });
      burst(t, S04 + .08, 64.0, G + 3.3, 46.0, [255, 212, 59], 22);
    },
    ui: (c, t) => {
      slam(c, t, S04 + .06, '我也想！', 160, 102, '#FFD43B', S05A - S04);
    },
  });
  sfx(S04 + .08, 'pop', -10);

  // A05A · 每天睁开眼就盯着又出了什么新模型（三人紧凑同框 + 早起模型更新瀑布流）
  shot(S05A, S05B, {
    day: DUSK, fog: [48, 160],
    focus: [64.0, G + 2, 46.0], layout: 'splitR',
    keys: [
      CK(S05A, 64.0, G + 2, 46.0, { d: 8.0, bias: .46, elev: .72, fov: 52 }),
      CK(S05B, 64.0, G + 2, 46.0, { d: 7.7, bias: .46, elev: .68, fov: 51 }),
    ],
    lights: () => VX.light(64, G + 4.5, 47, ICE, 14, 1.4),
    act: t => {
      model('deepseek', 62.85, G + 2, 45.8, 'excited', t, { k: .019, tag: '发新版！' });
      heige(64.0, G + 2, 46.0, { ...feel('confused', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '睁眼就刷更新' });
      model('gemini', 65.15, G + 2, 45.8, 'happy', t, { k: .019, flip: true, tag: '又刷榜！' });
      prop(64.45, G + 2.75 + Math.sin(t * 5) * .05, 46.2, 'phone', { k: .020 });
    },
    ui: (c, t) => {
      tagUI(c, '博主的早晨 · 一睁眼就是学不完的新模型', 1, '#72C9FE');
      feedCascade(c, t, S05A + .08, S05B - .05, {
        x: 1365, y: 492, w: 890, border: '#72C9FE',
        badge: '07:00 AM', title: '刚睁开眼弹出来的更新推送',
        items: [
          { at: S05A + .15, tag: 'BREAKING', text: '某旗舰大模型凌晨突发更新，推理再提速', right: '07:02', col: '#72C9FE' },
          { at: S05A + .55, tag: 'NEW RELEASE', text: '全新开源多模态模型权重上线，速测！', right: '07:09', col: '#FFD43B' },
          { at: S05A + .95, tag: '未读 +99', text: '又有 5 款新 Agent 工具刷屏技术圈', right: '07:18', col: '#FF9F43' },
        ],
      });
    },
  });
  sfx(S05A + .15, 'pop', -13);

  // A05B · 半夜三四点还在电脑前折腾工具（splitL 构图：左侧 03:42 终端，右侧黑哥朝左挠头焦虑）
  const T_AFRAID = AT('生怕自己跟不上时代');
  shot(S05B, S06, {
    day: NIGHT, fog: [42, 150],
    focus: [57.2, G + 1, 45.5], layout: 'splitL',
    keys: [
      CK(S05B, 57.2, G + 1, 45.5, { d: 5.8, bias: -.46, yaw: -.06, elev: .62, fov: 51 }),
      CK(S06,  57.2, G + 1, 45.5, { d: 5.5, bias: -.46, yaw: 0,    elev: .58, fov: 50 }),
    ],
    lights: () => {
      VX.light(57, G + 3.5, 45, ICE, 11, 1.4);
      VX.light(59, G + 4, 46, AMBER, 9, 1.15);
    },
    act: t => {
      heige(57.2, G + 1, 45.5, { ...feel('nervous', onTwos(t)), view: 'q', flip: true, poseL: 'scratch' }, { tag: '凌晨 03:42 还在折腾' });
      prop(56.5, G + 1.35, 45.6, 'cup', { k: .022 });
      if (t >= T_AFRAID - .2) bubble(57.2, G + 2.85, 45.5, '生怕慢一步跟不上啊...', t, T_AFRAID - .2, S06 - .08);
    },
    ui: (c, t) => {
      tagUI(c, '深夜真实状态 · 凌晨三四点还在电脑前死磕工具', 1, '#FF9F43');
      terminalIDE(c, t, S05B + .08, S06 - .06, {
        x: 555, y: 492, w: 890, h: 510, border: '#FF9F43',
        title: 'heige_macbook · zsh · 03:42:19 AM', status: '03:42 AM',
        lines: [
          { at: S05B + .12, text: '$ git clone latest-agent-workflow && npm run build', col: '#72C9FE' },
          { at: S05B + .45, text: '[03:38:14] testing new model weights & local MCP...', col: '#D8D0E8' },
          { at: S05B + .80, text: '[03:40:51] config mismatch -> retrying pipeline (#4)', col: '#FFD43B' },
          { at: S05B + 1.15, text: '[03:42:19] 咖啡第 3 杯 · 还在调试新工具参数...', col: '#FF9F43', hi: 'rgba(255,159,67,.14)', bold: true },
        ],
        alertAt: T_AFRAID - .15,
        alertCol: '#FF6B78',
        alertText: '生怕自己慢半拍，跟不上这个时代',
        alertSub: '越追越紧绷 · 永远有试不完的新工具',
      });
    },
  });
  sfx(S05B + .15, 'type_burst', -13);

  // A06 · 图 1 刘晓燕老师真实视频截图（原图不打码，印章落于右卡下角，绝不挡人物脸部！）
  const T_NONE = AT('最后一样都没得到'), T_HAP = AT('特别开心');
  shot(S06, S07, {
    day: t => lerp(NIGHT, DUSK, sm(seg01(t, S06, T_HAP))), fog: [48, 165],
    focus: [61.5, G + 2, 46.2], layout: 'splitR',
    keys: [
      CK(S06,   61.5, G + 2, 46.2, { d: 5.8, bias: .46, yaw: -.06, elev: .64, fov: 52 }),
      CK(T_HAP, 61.5, G + 2, 46.2, { d: 5.5, bias: .46, yaw: 0,    elev: .60, fov: 50 }),
    ],
    lights: () => VX.light(62, G + 5, 45, WARM, 16, 1.5),
    act: t => {
      heige(61.5, G + 2, 46.2, { ...feel(t >= T_HAP ? 'relieved' : 'thinking', onTwos(t)), view: 'q', poseR: 'chin' }, { tag: '刷到晓燕老师这条视频' });
      fireflies(t, 63, G + 2.4, 45, 6, 5, 5, [255, 218, 136], 24);
    },
    ui: (c, t) => {
      warmBokeh(c, t, .20);
      tagUI(c, '触动瞬间 · 晓燕老师聊自己这半辈子', 1, '#FFD43B');
      worldScreen(c, t, S06 + .16, S07 - .08, {
        key: 'm01_xiaoyan',
        x: 1335, y: 472, w: 940, maxH: 590,
        beamFrom: [61.5, G + 3.2, 46.2],
        border: '#FFD43B',
        badge: '原视频画面',
        title: '晓燕老师：“这一辈子想要的都没得到，可现在过得特别开心”',
      });
      if (t >= T_NONE && t < T_HAP) stamp(c, t, T_NONE, '想要的：一样没得到', 1580, 825, '#72C9FE', T_HAP - T_NONE + .2);
      if (t >= T_HAP) stamp(c, t, T_HAP, '现在：过得特别开心', 1580, 825, '#FFD43B', S07 - T_HAP + .1);
    },
  });
  sfx(S06 + .22, 'toast', -12); sfx(T_HAP, 'chime', -12);

  // A07 · 看完那条视频，一个人坐在电脑前愣了好半天（电影级静谧近景特写）
  shot(S07, S08, {
    day: DEEP, fog: [42, 145],
    focus: [57.2, G + 1, 45.5], layout: 'center',
    keys: [
      CK(S07, 57.2, G + 1, 45.5, { d: 5.2, bias: 0, yaw: -.08, elev: .54, fov: 49 }),
      CK(S08, 57.2, G + 1, 45.5, { d: 4.9, bias: 0, yaw: -.02, elev: .50, fov: 47 }),
    ],
    lights: () => VX.light(57.2, G + 3.4, 45.5, AMBER, 11, 1.35),
    act: t => {
      heige(57.2, G + 1, 45.5, { ...feel('thinking', onTwos(t)), view: 'q', poseR: 'chin' }, { tag: '坐在电脑前愣了好半天' });
      prop(58.0, G + 1.35, 45.5, 'laptop', { k: .022 });
      fireflies(t, 57.2, G + 2.0, 45.5, 5, 4, 4, [255, 212, 130], 24);
    },
    ui: (c, t) => {
      letterbox(c, sm(seg01(t, S07, S07 + .45)));
      warmBokeh(c, t, .24);
    },
  });

  // A08 · 顺手翻了翻走过的路 + 打开后台真实数据看了一遍 -> 发现一件挺讽刺的事（splitL，悬念铺垫不剧透数字！）
  const T_DATA = AT('后台的真实数据'), T_IRON = AT('一件挺讽刺的事');
  shot(S08, S09A, {
    day: DUSK, fog: [48, 160], kicks: [[T_IRON, .65]],
    focus: [64.0, G + 2, 46.0], layout: 'splitL',
    keys: [
      CK(S08,  64.0, G + 2, 46.0, { d: 5.9, bias: -.46, elev: .64, fov: 52 }),
      CK(S09A, 64.0, G + 2, 46.0, { d: 5.6, bias: -.46, elev: .60, fov: 50 }),
    ],
    lights: () => VX.light(64, G + 5, 47, WARM, 14, 1.4),
    act: t => {
      heige(64.0, G + 2, 46.0, { ...feel(t >= T_IRON ? 'surprised' : 'thinking', onTwos(t)), view: 'q', flip: true, poseL: 'point' }, { tag: '交叉复盘旧路与后台' });
      prop(63.35, G + 2.35 + Math.sin(t * 3.5) * .04, 46.1, 'book', { k: .022 });
      prop(64.65, G + 2.35 + Math.cos(t * 3.5) * .04, 46.1, 'laptop', { k: .022 });
    },
    ui: (c, t) => {
      tagUI(c, '回望复盘 · 一边翻十年来路 一边查真实后台', 1, '#FFD43B');
      vsSplitCard(c, t, S08 + .08, S09A - .06, {
        x: 560, y: 492, w: 920, h: 520, border: '#FFD43B',
        badge: '双重对照', title: '把走过的路和后台数据摆在一起看', vsText: '反差',
        rightAt: T_DATA - .25,
        left: {
          col: '#FFD43B', head: '这些年走过的真实来路', meter: .88,
          rows: ['早年干线下 · 完全非科班', '半路跨界自媒体与科普', '一路全是没提前规划的弯'],
          foot: '步步都在原定计划外',
        },
        right: {
          col: '#72C9FE', head: '刚翻出来的后台真实数据', meter: .82,
          rows: ['精算死磕的正经稿：数据惨淡', '压根没指望的原片：意外狂飙', '越按公式求最优解，越不灵'],
          foot: '跟预期完全反着来！',
        },
      });
      if (t >= T_IRON) stamp(c, t, T_IRON, '挺讽刺的一件事！', 825, 810, '#FFD43B', S09A - T_IRON + .1);
    },
  });
  sfx(S08 + .18, 'page', -12); sfx(T_IRON, 'pop', -11);

  // A09A · AI 每天都在帮人找最优的解决方案（双 AI 角色完整居中于左舞台 [150..740]）
  shot(S09A, S09B, {
    day: NIGHT, fog: [48, 165],
    focus: [64.0, G + 2, 46.0], layout: 'splitR',
    keys: [
      CK(S09A, 64.0, G + 2, 46.0, { d: 7.0, bias: .46, elev: .68, fov: 52 }),
      CK(S09B, 64.0, G + 2, 46.0, { d: 6.7, bias: .46, elev: .64, fov: 51 }),
    ],
    lights: () => VX.light(64, G + 5, 46, ICE, 14, 1.4),
    act: t => {
      model('deepseek', 63.3, G + 2, 46.0, 'determined', t, { k: .020, tag: '求最优解' });
      model('gpt', 64.7, G + 2, 46.0, 'cool', t, { k: .020, flip: true, tag: '最短路径' });
      dataStream(t, 63.3, G + 3.1, 46.0, 64.7, G + 3.1, 46.0, [114, 201, 254], 16);
    },
    ui: (c, t) => {
      tagUI(c, '算法的逻辑 · 永远在计算最短直线与最优解', 1, '#72C9FE');
      journeyMap(c, t, S09A + .05, S09B - .04, {
        x: 1350, y: 492, w: 920, h: 485, border: '#72C9FE',
        badge: 'OPTIMAL PATH', title: 'AI 眼里的完美人生路线：0 误差直线冲刺',
        straightLine: true, straightLabel: '最短路径 · 零弯路 · 最优解',
        nodes: [
          { nx: .10, ny: .52, at: S09A + .08, icon: 'A', label: '起点目标', sub: '精准规划', col: '#72C9FE' },
          { nx: .50, ny: .52, at: S09A + .35, icon: '⚡', label: '最优算法执行', sub: '绝不绕路', col: '#72C9FE', above: true },
          { nx: .90, ny: .52, at: S09A + .65, icon: 'B', label: '标准终点', sub: '100% 预期结果', col: '#FFD43B' },
        ],
        foot: '但真实的人生，真的能按最短直线跑出来吗？',
      });
    },
  });
  sfx(S09A + .12, 'tick', -13);

  // A09B · 全片核心悖论电影排字卡：把我带到现在的，全是我当年没想到的事
  const T_UNEXP = AT('全是我当年没想到的事');
  shot(S09B, S10, {
    day: GOLDEN, fog: [52, 170], kicks: [[T_UNEXP, .65]],
    focus: [64.0, G + 2, 46.0], layout: 'center',
    keys: [
      CK(S09B, 64.0, G + 2, 46.0, { d: 6.2, bias: 0, elev: .75, fov: 54 }),
      CK(S10,  64.0, G + 2, 46.0, { d: 5.6, bias: 0, elev: .68, fov: 52 }),
    ],
    lights: () => VX.light(64, G + 6, 46, SUN, 16, 1.5),
    act: t => {
      heige(64.0, G + 2, 46.0, { ...feel('relieved', onTwos(t)), view: 'front' }, { tag: false });
      fireflies(t, 64, G + 2.5, 45, 8, 6, 6, [255, 218, 128], 34);
      riseSparks(t, 64, G + 2, 45, 8, 6, [255, 212, 59], 20, .7, .07);
    },
    ui: (c, t) => {
      skyBeams(c, t, .22);
      editorialQuote(c, t, S09B + .08, S10 - .08,
        'CORE PARADOX · 全片最核心的发现',
        'AI 每天都在帮人找最优解',
        '把我带到现在的，全是当年没想到的事',
        { size1: 72, size2: 74, col1: '#72C9FE', col2: '#FFD43B', bgA: .80, foot: '真正让我觉得踏实的一切，几乎全来自计划之外的拐弯' });
    },
  });
  sfx(T_UNEXP, 'enchant', -11);
})();
