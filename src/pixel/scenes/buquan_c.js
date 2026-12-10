// scenes/buquan_c.js: 第三幕（C19–C29_3，24 镜）— 后台真实数据打脸 × 2:48 正版“懂AI的女生”老婆形象 × 三大意外爆款曲线 × 活人感与人味
(() => {
  const N = window.BUQUAN;
  const { G, VX, K, CK, shot, AT, A, sfx, flash, CHAPTERS,
    heige, wife, model, ppl, prop,
    burst, riseSparks, firework, fireflies,
    seg01, sm, lerp, tagUI, slam, stamp, chapterBanner, editorialQuote,
    worldScreen, kineticBars, threeLikesCard, feedCascade, terminalIDE, pipelineChecklist, viralDashboard,
    skyBeams, warmBokeh, WARM, SUN, ICE, NIGHT, DUSK, GOLDEN } = N;

  const bob = (t, f = 5.5, h = .045) => Math.abs(Math.sin(t * f)) * h;

  const S19   = A('更打脸的');
  const S20A  = A('从今年8月底到现在');
  const S20B  = A('定排期');
  const S20C  = A('恨不得把每个环节都做到完美');
  const S21A  = A('我刚翻完后台的实时记录');
  const S21B  = A('将近一半的文章');
  const S22A  = A('短视频这边也一样');
  const S22B  = A('我花老大劲儿做了一条');
  const S23   = A('结果播出来只有108次');
  const S24A  = A('另一条视频');
  const S24B  = A('讲内存涨价怪不怪AI的');
  const S24C  = A('前阵子有一条国产算力科普');
  const S25   = A('换作几年前');
  const S26A  = A('可谁能想到');
  const S26_1 = A('11月初');
  const S26_2 = A('心里想着爱咋咋地吧');
  const S26_3 = A('结果全网加起来');
  const S27_1 = A('12月初花正价充的会员');
  const S27_2 = A('最后交给我一只连车把都没有的大白鹅');
  const S28_1 = A('最离谱的是10月底');
  const S28_2 = A('标题就六个字');
  const S29_1 = A('复盘的时候');
  const S29_2 = A('反而是我气得不想剪了');
  const S29_3 = A('后来我跟朋友聊天');
  const S30   = A('再说一件我以前觉得天塌了的事');

  CHAPTERS.push([S19, '02 · 后台数据打脸']);

  // C19 · 第 02 章扉页：冰火双广场航拍全景（纯环境扉页，无底部人物撞字幕条）
  shot(S19, S20A, {
    day: DUSK, fog: [54, 175],
    focus: [152.0, G + 3, 42.0], layout: 'banner',
    keys: [
      K(S19,  [152.0, G + 8.5, 61.0], [152.0, G + 4.2, 40.0], 58),
      K(S20A, [146.0, G + 6.4, 56.0], [146.0, G + 3.6, 41.0], 55),
    ],
    lights: () => {
      VX.light(142, G + 5, 42, ICE, 14, 1.35);
      VX.light(161, G + 8, 41, WARM, 16, 1.5);
    },
    act: t => {
      riseSparks(t, 166, G + 9, 37, 4, 7, [255, 212, 59], 16, .9, .08);
      fireflies(t, 152, G + 3, 44, 10, 5, 6, [132, 192, 255], 22);
    },
    ui: (c, t) => {
      chapterBanner(c, t, S19 + .05, S20A - .08, 'CHAPTER 02', '更打脸的后台真实数据', '精心算计的 500 播放 · 气到不剪的 70 万播放', '#72C9FE');
    },
  });
  sfx(S19 + .08, 'whoosh', -12);

  // C20A · 8 月底到现在：拿找最优解的劲头干自媒体（splitR 锁焦黑哥 + 最优解创作控制台）
  shot(S20A, S20B, {
    day: NIGHT, fog: [46, 158],
    focus: [141.5, G + 1, 45.4], layout: 'splitR',
    keys: [
      CK(S20A, 141.5, G + 1, 45.4, { d: 5.7, bias: .46, elev: .62, fov: 52 }),
      CK(S20B, 141.5, G + 1, 45.4, { d: 5.5, bias: .46, elev: .60, fov: 51 }),
    ],
    lights: () => VX.light(142, G + 5, 46, ICE, 14, 1.4),
    act: t => {
      heige(141.5, G + 1, 45.4, { ...feel('determined', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '全力以赴找最优解' });
      prop(140.85, G + 1.35, 45.5, 'laptop', { k: .022 });
    },
    ui: (c, t) => {
      tagUI(c, '学霸式做号 · 带着算最优解的劲头死磕内容', 1, '#72C9FE');
      viralDashboard(c, t, S20A + .06, S20B - .04, {
        x: 1355, y: 492, w: 900, h: 475, border: '#72C9FE',
        badge: 'SOP 模式', title: '2026 年 8 月底至今 · 理工科最优解做号计划',
        heroText: '目标：用标准最优解攻克自媒体',
        heroSize: 44,
        bigSub: '相信只要每一步都做到极致，数据就一定成正比',
        chips: [
          ['选题策略', '紧盯前沿技术', '#72C9FE'],
          ['资料深度', '直啃原始论文', '#FFD43B'],
          ['制作标准', '逐帧手搓动画', '#FF9F43'],
        ],
      });
    },
  });
  sfx(S20A + .15, 'pop', -13);

  // C20B · 定排期、追热点、查论文、改六七遍稿子、一帧一帧做动画（splitL 左5道工序脊线卡 + 右黑哥死磕）
  shot(S20B, S20C, {
    day: NIGHT, fog: [46, 158],
    focus: [141.5, G + 1, 45.4], layout: 'splitL',
    keys: [
      CK(S20B, 141.5, G + 1, 45.4, { d: 5.7, bias: -.46, yaw: .05,  elev: .62, fov: 51 }),
      CK(S20C, 141.5, G + 1, 45.4, { d: 5.5, bias: -.46, yaw: -.04, elev: .58, fov: 50 }),
    ],
    lights: () => VX.light(142, G + 5, 46, ICE, 14, 1.45),
    act: t => {
      heige(141.5, G + 1, 45.4, { ...feel('determined', onTwos(t)), view: 'front', poseL: 'up', poseR: 'point' }, { tag: '死磕每一道工序', dy: bob(t, 7, .04) });
      prop(140.85, G + 1.35 + Math.sin(t * 5) * .04, 45.5, 'book', { k: .022 });
      prop(142.15, G + 1.35 + Math.cos(t * 5) * .04, 45.5, 'laptop', { k: .022 });
    },
    ui: (c, t) => {
      tagUI(c, '死磕细节 · 5 道重工业工序全部拉满', 1, '#72C9FE');
      pipelineChecklist(c, t, S20B, S20C - .03, {
        x: 560, y: 492, w: 900, border: '#72C9FE',
        badge: '重度投入', title: '每一篇每一条都按满分标准死磕',
        rowH: 68, gap: 10,
        steps: [
          { at: AT('定排期') - .05,         label: '01  提前定好日更排期表', tag: '排期 ✓', col: '#72C9FE' },
          { at: AT('追热点') - .05,         label: '02  第一时间追技术圈前沿动态', tag: '热点 ✓', col: '#72C9FE' },
          { at: AT('查论文') - .05,         label: '03  熬夜啃一手技术报告与论文', tag: '论文 ✓', col: '#FFD43B' },
          { at: AT('改六七遍稿子') - .05,   label: '04  一篇稿子反复推翻改六七遍', tag: '改6遍 ✓', col: '#FF9F43' },
          { at: AT('一帧一帧做动画') - .05, label: '05  代码驱动一帧一帧手搓动画', tag: '逐帧 ✓', col: '#FFD43B' },
        ],
        meterLabel: '完美主义投入度',
      });
    },
  });
  sfx(S20B + .1, 'type_burst', -13);

  // C20C · 恨不得把每个环节都做到完美 -> 结果你猜真实数据怎么样？
  const T_GUESS = AT('结果你猜真实数据怎么样');
  shot(S20C, S21A, {
    day: NIGHT, fog: [46, 158], kicks: [[T_GUESS, .60]],
    focus: [141.5, G + 1, 45.4], layout: 'center',
    keys: [
      CK(S20C, 141.5, G + 1, 45.4, { d: 5.4, bias: 0, elev: .58, fov: 50 }),
      CK(S21A, 141.5, G + 1, 45.4, { d: 5.0, bias: 0, elev: .54, fov: 48 }),
    ],
    lights: () => VX.light(141.5, G + 5, 46, WARM, 14, 1.45),
    act: t => {
      heige(141.5, G + 1, 45.4, { ...feel(t >= T_GUESS ? 'smug' : 'determined', onTwos(t)), view: 'front', poseR: 'point' }, { tag: '做到 100% 完美之后...' });
    },
    ui: (c, t) => {
      tagUI(c, '灵魂发问 · 投入拉到极致 回报会是多少？', 1, '#FFD43B');
      if (t >= T_GUESS - .15) slam(c, t, T_GUESS - .15, '结果你猜，真实数据怎么样？', 162, 72, '#FFD43B', S21A - T_GUESS + .18, 0);
    },
  });
  sfx(T_GUESS, 'pop', -12);

  // C21A · 我刚翻完后台的实时记录：长图文发了 159 篇（首柱升起）
  const T_300 = AT('连300都过不去'), T_1000 = AT('连1000阅读都没到');
  shot(S21A, S21B, {
    day: NIGHT, fog: [46, 158],
    focus: [139.0, G + 1, 45.8], layout: 'splitR',
    keys: [
      CK(S21A, 139.0, G + 1, 45.8, { d: 5.8, bias: .46, elev: .64, fov: 52 }),
      CK(S21B, 139.0, G + 1, 45.8, { d: 5.5, bias: .46, elev: .60, fov: 51 }),
    ],
    lights: () => VX.light(139, G + 5, 46, ICE, 14, 1.4),
    act: t => {
      heige(139.0, G + 1, 45.8, { ...feel('thinking', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '翻开长图文真实后台' });
    },
    ui: (c, t) => {
      tagUI(c, '长图文实时记录 · 8 月底至今共发出 159 篇', 1, '#72C9FE');
      kineticBars(c, t, S21A + .10, S21B + .4, {
        x: 1350, y: 492, w: 920, h: 530,
        border: '#72C9FE', badge: '长图文实测', title: '159 篇长图文真实阅读分布（2026.08 至 12）',
        items: [
          { at: S21A + .20, ratio: .92, num: 159, fmt: v => `${v} 篇`, label: '累计发出', sub: '日更死磕', col: '#72C9FE', col2: 'rgba(114,201,254,.25)' },
          { at: S21B + 99,  ratio: .05, num: 0,   fmt: () => '',        label: '不到 300 阅读', sub: '统计中...', col: '#FF9F43' },
          { at: S21B + 99,  ratio: .05, num: 0,   fmt: () => '',        label: '不到 1000 阅读', sub: '统计中...', col: '#FF5A5A' },
        ],
      });
    },
  });
  sfx(S21A + .25, 'pop', -13);

  // C21B · 将近一半阅读连 300 都过不去，120 多篇连 1000 阅读都没到（推进特写 + 红橙双柱暴击！）
  shot(S21B, S22A, {
    day: NIGHT, fog: [46, 158], kicks: [[T_300, .60], [T_1000, .65]],
    focus: [139.0, G + 1, 45.8], layout: 'splitR',
    keys: [
      CK(S21B, 139.0, G + 1, 45.8, { d: 5.4, bias: .46, elev: .58, fov: 50 }),
      CK(S22A, 139.0, G + 1, 45.8, { d: 5.1, bias: .46, elev: .55, fov: 49 }),
    ],
    lights: () => VX.light(139, G + 5, 46, ICE, 14, 1.4),
    act: t => {
      heige(139.0, G + 1, 45.8, { ...feel('sad', onTwos(t)), view: 'q', poseR: 'scratch' }, { tag: '76.7% 阅读不过千...' });
    },
    ui: (c, t) => {
      tagUI(c, '扎心真相 · 159 篇里 122 篇连 1000 阅读都没到', 1, '#FF6B78');
      kineticBars(c, t, S21B - .4, S22A - .06, {
        x: 1350, y: 492, w: 920, h: 530,
        border: '#FF6B78', badge: '长图文实测', title: '159 篇长图文真实阅读分布（2026.08 至 12）',
        items: [
          { at: S21B - 1.0,  ratio: .92, num: 159, fmt: v => `${v} 篇`, label: '累计发出', sub: '日更死磕', col: '#72C9FE', col2: 'rgba(114,201,254,.25)' },
          { at: T_300 - .2,  ratio: .47, num: 75,  fmt: v => `${v} 篇`, label: '不到 300 阅读', sub: '将近一半 (47.2%)', col: '#FF9F43', col2: 'rgba(255,159,67,.25)' },
          { at: T_1000 - .2, ratio: .77, num: 122, fmt: v => `${v} 篇`, label: '不到 1000 阅读', sub: '占比高达 76.7%', col: '#FF5A5A', col2: 'rgba(255,90,90,.25)' },
        ],
      });
    },
  });
  sfx(T_300, 'thud', -12); sfx(T_1000, 'thud', -12);

  // C22A · 短视频这边也一样：熬夜查论文的正经科普，播出来也就几百、一千多（splitL 左后台列表 + 右黑哥）
  shot(S22A, S22B, {
    day: NIGHT, fog: [46, 158],
    focus: [139.0, G + 1, 45.8], layout: 'splitL',
    keys: [
      CK(S22A, 139.0, G + 1, 45.8, { d: 5.6, bias: -.46, elev: .60, fov: 51 }),
      CK(S22B, 139.0, G + 1, 45.8, { d: 5.4, bias: -.46, elev: .58, fov: 50 }),
    ],
    lights: () => VX.light(139, G + 5, 46, ICE, 13, 1.35),
    act: t => {
      heige(139.0, G + 1, 45.8, { ...feel('confused', onTwos(t)), view: 'q', flip: true, poseL: 'scratch' }, { tag: '正经科普无人问津' });
      prop(139.65, G + 1.35, 45.7, 'book', { k: .022 });
    },
    ui: (c, t) => {
      tagUI(c, '短视频后台 · 越是精雕细琢讲原理 播放越惨淡', 1, '#72C9FE');
      feedCascade(c, t, S22A + .08, S22B - .05, {
        x: 560, y: 492, w: 900, border: '#72C9FE',
        badge: '惨淡后台', title: '熬夜查论文精雕细琢的正经科普播放量',
        items: [
          { at: S22A + .18,  tag: '硬核原理', text: '熬夜查论文 · 逐句抠技术准确性', right: '几百播放', col: '#72C9FE' },
          { at: S22A + .95,  tag: '精雕细琢', text: '全套图解动画 · 讲透模型底层机制', right: '几百播放', col: '#FF9F43' },
          { at: S22A + 1.85, tag: '全力制作', text: '反复打磨分镜 · 恨不得每帧像教科书', right: '一千出头', col: '#FF6B78' },
        ],
      });
    },
  });
  sfx(S22A + .2, 'pop', -13);

  // C22B · 花老大劲做的 2 分多钟科普《Token 到底是什么》（splitR 展示真实旧封面 m03_token）
  shot(S22B, S23, {
    day: NIGHT, fog: [46, 158],
    focus: [139.0, G + 1, 45.8], layout: 'splitR',
    keys: [
      CK(S22B, 139.0, G + 1, 45.8, { d: 5.6, bias: .46, elev: .60, fov: 51 }),
      CK(S23,  139.0, G + 1, 45.8, { d: 5.4, bias: .46, elev: .58, fov: 50 }),
    ],
    lights: () => VX.light(139, G + 5, 46, ICE, 13, 1.4),
    act: t => {
      heige(139.0, G + 1, 45.8, { ...feel('thinking', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '花老大劲做的 Token 科普' });
    },
    ui: (c, t) => {
      tagUI(c, '代表作案例 · 花老大劲做的 2 分多钟 Token 科普', 1, '#72C9FE');
      worldScreen(c, t, S22B + .08, S23 - .05, {
        key: 'm03_token',
        x: 1355, y: 490, w: 880, maxH: 540,
        beamFrom: [139.0, G + 2.3, 45.8],
        border: '#72C9FE',
        badge: '真实旧封面',
        title: 'V004《Token 到底是个啥？一篇文章不到 1 分钱》（时长 2 分 42 秒）',
      });
    },
  });
  sfx(S22B + .12, 'toast', -12);

  // C23 (2:43.5–2:52.0) · 全片核心镜头！108 次播放 · 3 个赞（我自己 + V071 正版懂AI的女生老婆 + 钓鱼朋友 三人紧凑完整锁在左舞台 [115..785]，零碰撞零遮挡！）
  const T_L1 = AT('一个是我点的'), T_L2 = AT('另一个是我老婆点的'), T_L3 = AT('经常一起钓鱼的朋友');
  shot(S23, S24A, {
    day: DUSK, fog: [50, 168], kicks: [[T_L1, .45], [T_L2, .50], [T_L3, .55]],
    focus: [141.0, G + 1, 46.2], layout: 'splitR',
    keys: [
      CK(S23,  141.0, G + 1, 46.2, { d: 8.2, bias: .46, elev: .72, fov: 53 }),
      CK(T_L2, 141.0, G + 1, 46.2, { d: 8.0, bias: .46, elev: .70, fov: 52 }),
      CK(S24A, 141.0, G + 1, 46.2, { d: 7.9, bias: .46, elev: .68, fov: 52 }),
    ],
    lights: () => VX.light(141, G + 5, 47, WARM, 16, 1.5),
    act: t => {
      // 1. 我自己点的
      heige(139.85, G + 1, 46.2, { ...feel('laugh', onTwos(t)), view: 'q', poseR: 'cheer' }, { tag: '赞 #1：我自己' });
      if (t >= T_L1 - .1) burst(t, T_L1, 139.85, G + 2.4, 46.2, [114, 201, 254], 16);
      // 2. 我老婆点的 -> 严格使用 V071《懂 AI 的女生》正版高马尾黄卫衣像素形象！
      if (t >= T_L2 - .25) {
        const hopU = seg01(t, T_L2 - .05, T_L2 + .35);
        const wPose = (t >= T_L2 && t < T_L2 + 1.4) ? 'cheer' : 'point';
        wife(141.0, G + 1, 46.2, wPose, {
          hop: hopU < 1 ? hopU : 0,
          emote: 'heart',
        }, { tag: '赞 #2：我老婆', tagCol: '#FF85A8', dy: bob(t, 4.8, .035) });
        burst(t, T_L2, 141.0, G + 2.4, 46.2, [255, 133, 168], 18);
      }
      // 3. 经常一起钓鱼的朋友（鱼竿紧凑朝内，绝不碰右侧卡片！）
      if (t >= T_L3 - .45) {
        ppl(142.15, G + 1, 46.2, '钓友', 'cheer', t, { flip: true, tag: '赞 #3：钓友', tagCol: '#FFD43B', dy: bob(t, 5.5, .04) });
        prop(142.60, G + 1.45, 46.3, 'rod', { k: .022, flip: true });
        burst(t, T_L3, 142.15, G + 2.4, 46.2, [255, 212, 59], 16);
      }
    },
    ui: (c, t) => {
      warmBokeh(c, t, .18);
      tagUI(c, '108 次播放 · 全靠亲友团凑齐的 3 个赞', 1, '#FFD43B');
      threeLikesCard(c, t, S23 + .08, S24A - .06, T_L1, T_L2, T_L3, { x: 1395, w: 830 });
    },
  });
  sfx(T_L1, 'heart', -11); sfx(T_L2, 'heart', -10); sfx(T_L3, 'heart', -10);

  // C24A · 手机输入法和大模型差在哪：836 次播放（splitL 左旧封面 + 右黑哥）
  shot(S24A, S24B, {
    day: NIGHT, fog: [46, 158],
    focus: [140.5, G + 1, 45.6], layout: 'splitL',
    keys: [
      CK(S24A, 140.5, G + 1, 45.6, { d: 5.6, bias: -.46, yaw: .05, elev: .60, fov: 51 }),
      CK(S24B, 140.5, G + 1, 45.6, { d: 5.4, bias: -.46, yaw: 0,   elev: .58, fov: 50 }),
    ],
    lights: () => VX.light(141, G + 5, 46, ICE, 14, 1.4),
    act: t => {
      heige(140.5, G + 1, 45.6, { ...feel('confused', onTwos(t)), view: 'q', flip: true, poseL: 'point' }, { tag: '硬核科普 #2：836 播放' });
    },
    ui: (c, t) => {
      tagUI(c, '接连扑街 #2 · 讲透预测下一个词原理 仅 836 播放', 1, '#72C9FE');
      worldScreen(c, t, S24A + .06, S24B - .04, {
        key: 'm04_input', x: 555, y: 490, w: 870, maxH: 525, border: '#72C9FE',
        beamFrom: [140.5, G + 2.3, 45.6],
        badge: '836 次播放', title: 'V019《手机输入法也在猜下一个字，和大模型差在哪？》',
      });
    },
  });
  sfx(S24A + .1, 'pop', -13);

  // C24B · 内存涨价怪不怪 AI：958 次播放（splitR 左黑哥 + 右旧封面）
  shot(S24B, S24C, {
    day: NIGHT, fog: [46, 158],
    focus: [143.5, G + 1, 45.6], layout: 'splitR',
    keys: [
      CK(S24B, 143.5, G + 1, 45.6, { d: 5.6, bias: .46, yaw: -.05, elev: .60, fov: 51 }),
      CK(S24C, 143.5, G + 1, 45.6, { d: 5.4, bias: .46, yaw: 0,    elev: .58, fov: 50 }),
    ],
    lights: () => VX.light(144, G + 5, 46, ICE, 14, 1.4),
    act: t => {
      heige(143.5, G + 1, 45.6, { ...feel('sad', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '硬核科普 #3：958 播放' });
    },
    ui: (c, t) => {
      tagUI(c, '接连扑街 #3 · 查遍产业链数据 依然不过千', 1, '#72C9FE');
      worldScreen(c, t, S24B + .06, S24C - .04, {
        key: 'm05_mem', x: 1355, y: 490, w: 870, maxH: 525, border: '#72C9FE',
        beamFrom: [143.5, G + 2.3, 45.6],
        badge: '958 次播放', title: 'V020《内存条、硬盘一年涨这么多，怪 AI 吗？》',
      });
    },
  });
  sfx(S24B + .1, 'pop', -13);

  // C24C · 国产算力科普：改稿 6 轮 + 像素大制作 -> 1225 播放（splitL 左旧封面 + 右黑哥，印章落于卡片下角绝不挡脸！）
  const T_1200 = AT('1200多播放');
  shot(S24C, S25, {
    day: NIGHT, fog: [46, 158], kicks: [[T_1200, .55]],
    focus: [146.5, G + 1, 45.6], layout: 'splitL',
    keys: [
      CK(S24C, 146.5, G + 1, 45.6, { d: 5.7, bias: -.46, elev: .62, fov: 52 }),
      CK(S25,  146.5, G + 1, 45.6, { d: 5.4, bias: -.46, elev: .58, fov: 50 }),
    ],
    lights: () => VX.light(146.5, G + 5, 46, WARM, 14, 1.4),
    act: t => {
      heige(146.5, G + 1, 45.6, { ...feel('sad', onTwos(t)), view: 'q', flip: true, poseL: 'scratch' }, { tag: '改 6 轮大制作：1,225 播' });
    },
    ui: (c, t) => {
      tagUI(c, '重工大制作 #4 · 改稿六轮全套体素大片 也就 1200 多播放', 1, '#FFD43B');
      worldScreen(c, t, S24C + .06, S25 - .05, {
        key: 'm06_suanli', x: 555, y: 486, w: 870, maxH: 520, border: '#FFD43B',
        beamFrom: [146.5, G + 2.3, 45.6],
        badge: '1,225 次播放', title: 'V080《国产 AI 算力真跑通了》 · 改稿 6 轮的像素大制作',
      });
      if (t >= T_1200) stamp(c, t, T_1200, '才 1200 多播放', 785, 815, '#FF6B78', S25 - T_1200 + .1);
    },
  });
  sfx(S24C + .1, 'pop', -13); sfx(T_1200, 'thud', -12);

  // C25 · 换作几年前：整宿睡不着，恨不得连夜把账号删了算了（splitR 真实注销确认交互弹窗）
  const T_DEL = AT('把账号删了算了');
  shot(S25, S26A, {
    day: NIGHT, fog: [42, 148],
    focus: [144.0, G + 1, 45.8], layout: 'splitR',
    keys: [
      CK(S25,  144.0, G + 1, 45.8, { d: 5.6, bias: .46, elev: .60, fov: 51 }),
      CK(S26A, 144.0, G + 1, 45.8, { d: 5.3, bias: .46, elev: .56, fov: 50 }),
    ],
    lights: () => VX.light(144, G + 4.5, 46, ICE, 11, 1.25),
    act: t => {
      heige(144.0, G + 1, 45.8, { ...feel('sad', onTwos(t)), view: 'front', poseL: 'cover', poseR: 'cover' }, { tag: '换作几年前：整宿睡不着' });
      if (t >= T_DEL - .4) prop(144.7, G + 1.30, 45.9, 'trash', { k: .024 });
    },
    ui: (c, t) => {
      tagUI(c, '昔日心态 · 拼尽全力却没人看 最容易自我崩盘', 1, '#FF7B73');
      viralDashboard(c, t, S25 + .06, S26A - .05, {
        x: 1355, y: 492, w: 900, h: 500, border: '#FF5A5A',
        badge: '深夜破防', title: '换作几年前看到这种数字的真实反应',
        heroText: t >= T_DEL - .2 ? '⚠ 确认永久注销创作者账号？' : '整宿失眠 · 觉得全白忙活了',
        heroSize: 44,
        bigSub: '投入 100 分心血 -> 换回三位数播放，心态直接炸裂',
        modalBtns: t >= T_DEL - .3 ? ['算了再忍忍', '连夜删号注销'] : null,
        chips: [
          ['睡眠状态', '凌晨翻来覆去', '#72C9FE'],
          ['自我怀疑', '是不是彻底白干', '#FF9F43'],
          ['冲动念头', '恨不得连夜删号', '#FF5A5A'],
        ],
      });
    },
  });
  sfx(S25 + .18, 'sad', -13);

  // C26A · 戏剧大拐点：可谁能想到，真正跑出来的几条，全是我压根没指望的！（center 精准锁焦）
  shot(S26A, S26_1, {
    day: t => lerp(NIGHT, GOLDEN, sm(seg01(t, S26A, S26_1))), fog: [50, 170], kicks: [[S26A + .18, .65]],
    focus: [152.0, G + 1, 45.8], layout: 'center',
    keys: [
      CK(S26A,  152.0, G + 1, 45.8, { d: 5.6, bias: 0, elev: .60, fov: 51 }),
      CK(S26_1, 152.0, G + 1, 45.8, { d: 5.1, bias: 0, elev: .55, fov: 49 }),
    ],
    lights: () => VX.light(152, G + 5.5, 46, SUN, 16, 1.5),
    act: t => {
      heige(152.0, G + 1, 45.8, { ...feel('idea', onTwos(t)), view: 'front', poseR: 'point' }, { tag: '真正爆出来的几条...', dy: bob(t, 5, .04) });
      riseSparks(t, 152.0, G + 1.8, 45.8, 7.0, 5.5, [255, 212, 59], 22, 1.1, .08);
    },
    ui: (c, t) => {
      skyBeams(c, t, .22);
      tagUI(c, '戏剧大反转 · 压根没指望的随手视频反而全爆了', 1, '#FFD43B');
      slam(c, t, S26A + .15, '全是我压根没指望的！', 162, 76, '#FFD43B', S26_1 - S26A);
    },
  });
  sfx(S26A + .15, 'whoosh', -11);

  // C26_1 · 11 月初：本想正经录评测，AI 抽风降智到离谱，当场被气乐了（双人紧凑锁焦左舞台 [150..760]）
  const T_RAGE = AT('当场被气乐了');
  shot(S26_1, S26_2, {
    day: DUSK, fog: [52, 172], kicks: [[T_RAGE, .60]],
    focus: [156.5, G + 1, 45.2], layout: 'splitR',
    keys: [
      CK(S26_1, 156.5, G + 1, 45.2, { d: 7.2, bias: .46, elev: .68, fov: 52 }),
      CK(S26_2, 156.5, G + 1, 45.2, { d: 6.9, bias: .46, elev: .64, fov: 51 }),
    ],
    lights: () => VX.light(156.6, G + 5, 46, WARM, 15, 1.45),
    act: t => {
      heige(155.85, G + 1, 45.2, { ...feel(t >= T_RAGE ? 'laugh' : 'angry', onTwos(t)), view: 'q', poseR: 'point' }, { tag: t >= T_RAGE ? '当场被气乐了！' : '正经录评测中' });
      model('gpt', 157.15, G + 1, 45.1, 'dizzy', t, { k: .020, flip: true, tag: '抽风降智中...' });
    },
    ui: (c, t) => {
      tagUI(c, '意外爆款 #1 · 11 月初 录评测遇上 AI 离谱抽风', 1, '#FF9F43');
      terminalIDE(c, t, S26_1 + .08, S26_2 - .05, {
        x: 1355, y: 492, w: 900, h: 500, border: '#FF9F43',
        title: 'REC ● 严肃模型评测录制现场 (11 月初)', status: 'AI 降智翻车',
        lines: [
          { at: S26_1 + .15, text: '[原计划] 严谨对比推理能力，做一期标准评测', col: '#72C9FE' },
          { at: S26_1 + .95, text: '[录制中] 提问基础逻辑题 -> AI 开始一本正经胡说八道', col: '#FFD43B' },
          { at: S26_1 + 2.10, text: '[AI回复] 陷入离谱死循环，答非所问蠢出新高度...', col: '#FF6B78', bold: true },
        ],
        alertAt: T_RAGE - .15,
        alertCol: '#FFD43B',
        alertText: '离谱到家 · 黑哥在镜头前当场被气乐了！',
        alertSub: '原本准备好的严肃评测脚本彻底作废',
      });
    },
  });
  sfx(T_RAGE, 'glitch', -12);

  // C26_2 · 心里想着爱咋咋地吧，我也不剪了，直接把原片扔了出去（splitL 左清单 + 右黑哥潇洒挥手）
  shot(S26_2, S26_3, {
    day: DUSK, fog: [52, 172],
    focus: [156.0, G + 1, 45.2], layout: 'splitL',
    keys: [
      CK(S26_2, 156.0, G + 1, 45.2, { d: 5.7, bias: -.46, elev: .60, fov: 51 }),
      CK(S26_3, 156.0, G + 1, 45.2, { d: 5.5, bias: -.46, elev: .58, fov: 50 }),
    ],
    lights: () => VX.light(156, G + 5, 46, WARM, 15, 1.45),
    act: t => {
      heige(156.0, G + 1, 45.2, { ...feel('cool', onTwos(t)), view: 'front', poseL: 'waveA', poseR: 'out' }, { tag: '爱咋咋地 · 不剪了！' });
    },
    ui: (c, t) => {
      tagUI(c, '彻底放飞 · 0 剪辑 0 包装 直接把翻车原片扔出去', 1, '#FFD43B');
      pipelineChecklist(c, t, S26_2 + .04, S26_3 - .04, {
        x: 560, y: 492, w: 900, border: '#FFD43B',
        badge: '0 剪辑直发', title: '《本想录个评测视频，气得我不想剪 直接发了》',
        rowH: 88, gap: 14,
        steps: [
          { at: S26_2 + .10,  mark: '×', label: '台词精修与废话剪辑：跳过不做', tag: '0 剪辑', col: '#FF9F43' },
          { at: S26_2 + .85,  mark: '×', label: '花哨包装与爆款公式：统统不要', tag: '0 套路', col: '#FF9F43' },
          { at: S26_2 + 1.65, mark: '✓', label: '保留被气乐的真实反应，原片直接发！', tag: '一键直发', col: '#FFD43B' },
        ],
      });
    },
  });
  sfx(S26_2 + .2, 'pop', -12);

  // C26_3 · 结果全网加起来，干到了将近 70 万播放！（数字狂飙 + 指数上升曲线 + 金色礼花）
  const T_70W = AT('将近70万播放');
  shot(S26_3, S27_1, {
    day: GOLDEN, fog: [54, 178], kicks: [[T_70W, 1.10]],
    focus: [156.0, G + 1, 45.2], layout: 'splitR',
    keys: [
      CK(S26_3, 156.0, G + 1, 45.2, { d: 5.7, bias: .46, elev: .60, fov: 51 }),
      CK(S27_1, 156.0, G + 1, 45.2, { d: 5.4, bias: .46, elev: .58, fov: 50 }),
    ],
    lights: () => VX.light(156, G + 6, 46, SUN, 17, 1.6),
    act: t => {
      heige(156.0, G + 1, 45.2, { ...feel('laugh', onTwos(t)), view: 'front', poseL: 'cheer', poseR: 'cheer' }, { tag: '不剪反而爆了！', dy: bob(t, 7, .055) });
      burst(t, T_70W, 156.0, G + 3.0, 45.2, [255, 212, 59], 28);
      riseSparks(t, 156.0, G + 1.5, 44.5, 5.0, 6.0, [255, 212, 59], 24, 1.4, .085);
    },
    ui: (c, t) => {
      skyBeams(c, t, .24);
      tagUI(c, '打脸暴击 #1 · 不剪的原片干翻了所有精修科普', 1, '#FFD43B');
      viralDashboard(c, t, S26_3 + .02, S27_1 - .04, {
        x: 1355, y: 492, w: 900, h: 515, border: '#FFD43B',
        badge: '全网爆款', title: '0 剪辑翻车原片 · 全网累计真实播放',
        bigNum: 692415, countAt: S26_3 + .10, countDur: 1.1,
        fmt: v => `${v.toLocaleString('en-US')} 播放`,
        bigSize: 76,
        bigSub: '全网加起来干到将近 70 万播放！（是 Token 科普的 6,400 倍）',
        chips: [
          ['剪辑耗时', '0 分钟（原片直出）', '#72C9FE'],
          ['核心看点', '被 AI 气乐的真脾气', '#FFD43B'],
          ['全网合计', '近 70 万播放', '#FFD43B'],
        ],
      });
    },
  });
  flash(T_70W, '#FFD43B', .34, .20);
  sfx(T_70W, 'levelup', -10);

  // C27_1 · 12 月初：花正价充会员让 AI 画鹈鹕骑自行车，吭哧吭哧跑了 75 分钟（splitL 左75分钟进度卡 + 右双角色同框零越界！）
  const T_75M = AT('跑了75分钟');
  shot(S27_1, S27_2, {
    day: DUSK, fog: [52, 172],
    focus: [160.1, G + 1, 45.0], layout: 'splitL',
    keys: [
      CK(S27_1, 160.1, G + 1, 45.0, { d: 7.2, bias: -.46, elev: .68, fov: 52 }),
      CK(S27_2, 160.1, G + 1, 45.0, { d: 6.9, bias: -.46, elev: .64, fov: 51 }),
    ],
    lights: () => VX.light(160, G + 5, 46, WARM, 15, 1.45),
    act: t => {
      model('gpt', 159.45, G + 1, 44.9, 'nervous', t, { k: .020, tag: '吭哧跑图中' });
      heige(160.75, G + 1, 45.0, { ...feel('thinking', onTwos(t)), view: 'q', flip: true, poseL: 'chin' }, { tag: '苦等 75 分钟...' });
    },
    ui: (c, t) => {
      tagUI(c, '意外爆款 #2 · 12 月初 花正价充会员测试画鹈鹕', 1, '#FFD43B');
      viralDashboard(c, t, S27_1 + .06, S27_2 - .04, {
        x: 560, y: 492, w: 900, h: 495, border: '#72C9FE',
        badge: '正价 Pro 会员', title: 'Prompt：“请画一只鹈鹕骑自行车”',
        heroText: '吭哧吭哧渲染了整整 75 分钟...',
        heroSize: 44,
        bigSub: '满怀期待等着看正价旗舰模型的巅峰画技',
        progress: {
          from: .12, to: .99, col: '#FF9F43',
          label: pk => `Generating SVG... ${Math.round(pk * 75)} / 75 min`,
        },
        chips: [
          ['会员等级', '正价付费订阅', '#FFD43B'],
          ['题目难度', '经典鹈鹕骑单车', '#72C9FE'],
          ['等待时长', '足足 75 分钟', '#FF9F43'],
        ],
      });
    },
  });
  sfx(T_75M, 'tick', -12);

  // C27_2 · 最后交给我一只连车把都没有的大白鹅（真实 m07_goose！）→ 全网又干到将近 60 万播放！
  const T_60W = AT('将近60万播放');
  shot(S27_2, S28_1, {
    day: GOLDEN, fog: [54, 175], kicks: [[S27_2 + .2, .70], [T_60W, 1.0]],
    focus: [159.4, G + 1, 45.0], layout: 'splitR',
    keys: [
      CK(S27_2, 159.4, G + 1, 45.0, { d: 6.3, bias: .46, elev: .64, fov: 52 }),
      CK(S28_1, 159.4, G + 1, 45.0, { d: 6.0, bias: .46, elev: .60, fov: 51 }),
    ],
    lights: () => VX.light(160, G + 6, 46, SUN, 16, 1.55),
    act: t => {
      heige(158.9, G + 1, 45.0, { ...feel('laugh', onTwos(t)), view: 'q', poseR: 'point' }, { tag: '75 分钟画出个这？！', dy: bob(t, 6, .045) });
      prop(159.85, G + 1.08 + Math.abs(Math.sin(t * 6)) * .05, 45.1, 'goose', { k: .025 });
      if (t >= T_60W) riseSparks(t, 159.4, G + 1.5, 44.5, 5.0, 6.0, [255, 212, 59], 22, 1.3, .08);
    },
    ui: (c, t) => {
      if (t >= T_60W) skyBeams(c, t, .22);
      tagUI(c, '离谱交付 · 轮子飞在脖子上 连车把都没有的大白鹅', 1, '#FFD43B');
      worldScreen(c, t, S27_2 + .06, S28_1 - .06, {
        key: 'm07_goose',
        x: 1360, y: 545, w: 850, maxH: 400,
        beamFrom: [159.85, G + 1.25, 45.1],
        border: '#FFD43B',
        badge: '75 分钟大作',
        title: '随手发条吐槽 -> 全网累计 58.6 万（近 60 万）播放！',
      });
      if (t >= T_60W - .05) slam(c, t, T_60W - .05, '全网又干到近 60 万播放！', 166, 62, '#FFD43B', S28_1 - T_60W + .1, -.01, 1360);
    },
  });
  flash(T_60W, '#FFD43B', .30, .18);
  sfx(S27_2 + .18, 'pop', -10); sfx(T_60W, 'levelup', -10);

  // C28_1 · 最离谱的是 10 月底：不讲任何大道理、没套任何爆款公式，随手发 20 秒小日常（splitL 左清单 + 右黑哥）
  shot(S28_1, S28_2, {
    day: GOLDEN, fog: [54, 178],
    focus: [164.5, G + 1, 45.2], layout: 'splitL',
    keys: [
      CK(S28_1, 164.5, G + 1, 45.2, { d: 5.7, bias: -.46, elev: .62, fov: 52 }),
      CK(S28_2, 164.5, G + 1, 45.2, { d: 5.5, bias: -.46, elev: .58, fov: 50 }),
    ],
    lights: () => VX.light(165, G + 6, 46, WARM, 16, 1.5),
    act: t => {
      heige(164.5, G + 1, 45.2, { ...feel('happy', onTwos(t)), view: 'front', poseL: 'waveA', poseR: 'low' }, { tag: '随手发 20 秒图个乐' });
      prop(163.85, G + 1.45 + Math.sin(t * 4.5) * .04, 45.3, 'phone', { k: .022 });
    },
    ui: (c, t) => {
      tagUI(c, '最离谱反转 #3 · 10 月底 彻底抛开公式的 20 秒日常', 1, '#FFD43B');
      pipelineChecklist(c, t, S28_1 + .06, S28_2 - .05, {
        x: 560, y: 492, w: 900, border: '#FFD43B',
        badge: '零套路日常', title: '10 月 25 日晚随手发出的那条 20 秒短视频',
        rowH: 88, gap: 14,
        steps: [
          { at: AT('不想讲任何大道理') - .15, mark: '×', label: '行业深度大道理：一句没讲', tag: '0 说教', col: '#72C9FE' },
          { at: AT('没套任何爆款公式') - .15, mark: '×', label: '黄金前 3 秒爆款公式：完全没套', tag: '0 公式', col: '#FF9F43' },
          { at: AT('20秒小日常') - .25,       mark: '✓', label: '纯粹图个乐的 20 秒生活小日常', tag: '仅 20 秒', col: '#FFD43B' },
        ],
      });
    },
  });
  sfx(S28_1 + .15, 'pop', -13);

  // C28_2 · 标题就六个字“哈哈哈哈太颠了” -> 单平台 95 万多播放，2 万 3 千多个赞！（双人紧凑锁焦左舞台 + 漫天烟花 + 增长曲线！）
  const T_95W = AT('95万多播放');
  shot(S28_2, S29_1, {
    day: GOLDEN, fog: [56, 180], kicks: [[T_95W, 1.20]],
    focus: [165.4, G + 1, 45.2], layout: 'splitR',
    keys: [
      CK(S28_2, 165.4, G + 1, 45.2, { d: 7.2, bias: .46, elev: .68, fov: 52 }),
      CK(T_95W, 165.4, G + 1, 45.2, { d: 6.9, bias: .46, elev: .64, fov: 51 }),
    ],
    lights: () => VX.light(165.5, G + 7, 45, SUN, 18, 1.65),
    act: t => {
      heige(164.75, G + 1, 45.2, { ...feel('laugh', onTwos(t)), view: 'front', poseL: 'cheer', poseR: 'cheer' }, { tag: '全片最高爆款！', dy: bob(t, 7, .06) });
      model('deepseek', 166.05, G + 1, 45.1, 'laugh', t, { k: .020, flip: true, tag: '哈哈哈哈太颠了', dy: bob(t, 8, .06) });
      if (t >= T_95W - .15) {
        firework(163.5, G + 4.8, 42.5, t - T_95W);
        firework(167.5, G + 5.2, 42.5, t - T_95W - .35);
        firework(165.5, G + 5.8, 41.8, t - T_95W - .70);
        riseSparks(t, 165.4, G + 1.5, 44.5, 6.0, 6.5, [255, 212, 59], 28, 1.5, .09);
      }
    },
    ui: (c, t) => {
      skyBeams(c, t, .26);
      tagUI(c, '封神战绩 · 标题就 6 个字《哈哈哈哈太颠了》', 1, '#FFD43B');
      viralDashboard(c, t, S28_2 + .04, S29_1 - .06, {
        x: 1360, y: 492, w: 895, h: 520, border: '#FFD43B',
        badge: '单平台爆款', title: '标题仅 6 个字：《哈哈哈哈太颠了》（20 秒）',
        bigNum: t >= T_95W - .3 ? 955397 : null,
        heroText: t >= T_95W - .3 ? null : '《哈哈哈哈太颠了》',
        heroSize: 60,
        countAt: T_95W - .25, countDur: 1.15,
        fmt: v => `${v.toLocaleString('en-US')} 播放`,
        bigSize: 76,
        bigSub: t >= T_95W - .3 ? '单平台干到 95.5 万播放 · 23,521 个赞！' : '随手起个 6 字标题直接发出',
        chips: [
          ['视频时长', '仅 20 秒日常', '#72C9FE'],
          ['单平台播放', '95.5 万+ 播放', '#FFD43B'],
          ['真实点赞', '2.35 万+ 点赞', '#FF85A8'],
        ],
      });
    },
  });
  flash(T_95W, '#FFD43B', .38, .22);
  sfx(T_95W, 'firework', -9); sfx(T_95W + .45, 'firework', -10);

  // C29_1 · 复盘盯着后台数字笑出声：拿算法算算法，算得头秃也是 500 播放（splitL 左5柱终极对比 + 右黑哥笑出声）
  const T_500 = AT('也是500播放');
  shot(S29_1, S29_2, {
    day: GOLDEN, fog: [54, 178], kicks: [[T_500, .65]],
    focus: [152.0, G + 1, 46.2], layout: 'splitL',
    keys: [
      CK(S29_1, 152.0, G + 1, 46.2, { d: 5.7, bias: -.46, elev: .62, fov: 52 }),
      CK(S29_2, 152.0, G + 1, 46.2, { d: 5.4, bias: -.46, elev: .58, fov: 50 }),
    ],
    lights: () => VX.light(152, G + 5, 47, WARM, 16, 1.5),
    act: t => {
      heige(152.0, G + 1, 46.2, { ...feel('laugh', onTwos(t)), view: 'q', flip: true, poseL: 'point' }, { tag: '盯着后台直接看笑了' });
    },
    ui: (c, t) => {
      tagUI(c, '后台终极对比 · 算得头秃 500 播 vs 真人真脾气近百万', 1, '#FFD43B');
      kineticBars(c, t, S29_1 + .08, S29_2 - .05, {
        x: 560, y: 492, w: 920, h: 530,
        border: '#FFD43B', badge: '冰火对照', title: '拿算法算算法 vs 真实活人反应（实测对比）',
        items: [
          { at: S29_1 + .15, ratio: .05, num: 108, fmt: v => `${v}`,   label: 'Token科普',  sub: '3个亲友赞', col: '#72C9FE' },
          { at: T_500 - .35, ratio: .08, num: 500, fmt: v => `~${v}`,  label: '套公式算计', sub: '算到头秃',  col: '#72C9FE' },
          { at: T_500 + .05, ratio: .62, num: 59,  fmt: v => `${v}万`, label: '大白鹅吐槽', sub: '75分钟翻车', col: '#FF9F43', big: true },
          { at: T_500 + .25, ratio: .73, num: 69,  fmt: v => `${v}万`, label: '气乐不剪版', sub: '原片直出',  col: '#FF9F43', big: true },
          { at: T_500 + .45, ratio: .96, num: 96,  fmt: v => `${v}万`, label: '太颠了20秒', sub: '纯图一乐',  col: '#FFD43B', big: true },
        ],
      });
    },
  });
  sfx(T_500, 'thud', -12);

  // C29_2 · 露出最真实的脾气 -> 大家冲进来陪我一起笑、一起骂 GPT 真蠢（三人紧凑锁焦左舞台 [115..785]，零遮挡！）
  const T_LAUGH = AT('陪我一起笑');
  shot(S29_2, S29_3, {
    day: GOLDEN, fog: [54, 178],
    focus: [154.0, G + 1, 46.0], layout: 'splitR',
    keys: [
      CK(S29_2, 154.0, G + 1, 46.0, { d: 8.6, bias: .46, elev: .74, fov: 53 }),
      CK(S29_3, 154.0, G + 1, 46.0, { d: 8.3, bias: .46, elev: .70, fov: 52 }),
    ],
    lights: () => VX.light(154, G + 5.5, 47, SUN, 16, 1.5),
    act: t => {
      ppl(152.70, G + 1, 46.1, '群友', 'cheer', t, { tag: '太真实了！', tagCol: '#FFD43B' });
      heige(154.0, G + 1, 46.0, { ...feel('laugh', onTwos(t)), view: 'front', poseL: 'low', poseR: 'cheer' }, { tag: '露出真脾气', dy: bob(t, 6, .045) });
      model('gpt', 155.30, G + 1, 45.9, 'sad', t, { k: .018, flip: true, tag: '又挨骂了' });
    },
    ui: (c, t) => {
      warmBokeh(c, t, .20);
      tagUI(c, '真实连接 · 不装不端着 观众反而一下子全冲进来了', 1, '#FFD43B');
      feedCascade(c, t, S29_2 + .06, S29_3 - .05, {
        x: 1365, y: 492, w: 890, border: '#FFD43B',
        badge: '评论区狂欢', title: '把真脾气露出来后，大家在评论区笑成一片',
        items: [
          { at: S29_2 + .15, tag: '热评 #1', text: '哈哈哈博主被气笑的那一下，演都演不出来！', right: '赞 4.2k', col: '#FFD43B' },
          { at: T_LAUGH - .2, tag: '热评 #2', text: 'GPT 这波确实蠢哭了，我也天天被它气死', right: '赞 3.1k', col: '#FF9F43' },
          { at: T_LAUGH + .4, tag: '热评 #3', text: '终于刷到个说人话的活人博主，果断关注了', right: '赞 2.8k', col: '#72C9FE' },
        ],
      });
    },
  });
  sfx(T_LAUGH, 'pop', -11);

  // C29_3 · 掏心窝金句：在 AI 铺天盖地批量造内容的时代，活人感太重要了，人味才是最稀缺的东西
  const T_HUMAN = AT('活人感太重要了');
  shot(S29_3, S30, {
    day: GOLDEN, fog: [54, 178], kicks: [[T_HUMAN, .60]],
    focus: [153.5, G + 1, 46.2], layout: 'center',
    keys: [
      CK(S29_3,   153.5, G + 1, 46.2, { d: 6.0, bias: 0, elev: .62, fov: 51 }),
      CK(T_HUMAN, 153.5, G + 1, 46.2, { d: 5.6, bias: 0, elev: .58, fov: 49 }),
    ],
    lights: () => VX.light(153.5, G + 5.5, 47, SUN, 16, 1.5),
    act: t => {
      heige(152.6, G + 1, 46.2, { ...feel('happy', onTwos(t)), view: 'q', poseR: 'waveA' }, { tag: '跟朋友聊的掏心窝话' });
      ppl(154.5, G + 1, 46.2, '钓友', 'happy', t, { flip: true, tag: '老朋友', tagCol: '#FFD43B' });
      fireflies(t, 153.5, G + 2.4, 46, 7, 5, 5, [255, 218, 128], 28);
    },
    ui: (c, t) => {
      warmBokeh(c, t, .26);
      if (t < AT('在这个AI铺天盖地') + .4) {
        tagUI(c, '掏心窝的感悟 · 跟老朋友聊天聊透的一句话', 1, '#FFD43B');
      } else {
        skyBeams(c, t, .20);
        editorialQuote(c, t, AT('在这个AI铺天盖地') + .4, S30 - .08,
          'AI 批量造内容的时代',
          '活人感太重要了',
          '人味，才是最稀缺的东西',
          { size1: 84, size2: 86, col1: '#FAF6EE', col2: '#FFD43B', bgA: .80, foot: '算法能批量生成一万篇满分模板，却算不出真人的脾气与温度' });
      }
    },
  });
  sfx(T_HUMAN, 'chime', -10);
})();
