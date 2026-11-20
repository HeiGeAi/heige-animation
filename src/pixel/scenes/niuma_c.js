// pixel/scenes/niuma_c.js: V076 shots 31 to 44 (包月价, 杀手锏, 结论, 结尾) on the kit niuma.js shares through
// window.NM_CTX, then the chapters, the subtitle key words and the loop pxNiuma.
(() => {
  if (!window.NM_CTX) return;
  const { D, K, S, W, ad, gap, slam, burst, cam, typ, clipTo, under, bigX, osBg, CONF } = NM_CTX;
  const { at, since, shot, pop, over, kick, feelT, vgrad, sparkle, R } = K;
  const { P, txt, glow, rbox } = S;
  // a stack of paper, a few pixels of jitter per sheet
  const pile = (cx, base, h, w) => { for (let j = 0; j < h; j += 3) { const jx = Math.round((hash(j * 7 + cx) - .5) * 6), x0 = Math.round(cx - w / 2) + jx; R(x0 - 1, base - j - 4, w + 2, 4, P.ink); R(x0, base - j - 3, w, 2, j % 6 ? P.paper : '#E8E0D0'); } };
  // the mouse pointer
  const CUR = {};
  const cursor = (x, y, press) => {
    const s = CUR.s || (CUR.s = (() => { const q = new Spr(); q.poly([[0, 0], [0, 15], [4, 11], [7, 17], [9, 16], [6, 10], [11, 10]], P.white); q.outline(P.ink); return q; })());
    S.blit(s, Math.round(x), Math.round(y) + (press ? 1 : 0));
  };
  // the red cloth over the 杀手锏: a draped bell with folds and a gold hem
  const CLOTH = {};
  const cloth = () => CLOTH.s || (CLOTH.s = (() => {
    const q = new Spr(); q.poly([[-52, 24], [-44, -4], [-26, -22], [0, -27], [26, -22], [46, -4], [56, 24]], '#B0202E');
    q.shade((x, y) => ((x + 64) % 16) < 4 && y > -18, ['#B0202E'], '#7A1C2A').shade((x, y) => x < -20 && y < -6, ['#B0202E'], '#C8303E');
    q.hl(-50, 54, 23, P.gold); q.outline(P.ink); return q;
  })());

  // ---------- 包月价 ----------
  // 31 只要人还在喘气，就得一直往下干: buried in paper up to the eyes, wired to a heart monitor that keeps beating, still typing
  shot('只要人还在喘气', (lt, t) => {
    const go = since(t, '就得一直往下干'), k = ease(clamp(lt / 1.4));
    const hM = Math.round(lerp(4, 14, k)), hL = Math.round(lerp(14, 46, k)), hR = Math.round(lerp(18, 54, k));   // the pile in front stops under his eyes
    S.office(t, { coworkers: [[52, 0], [128, 1], [446, 3]], flicker: 3 });
    R(389, 112, 2, 72, P.greyd); R(377, 182, 26, 3, P.greyd); pellipse(379, 186, 2, 2, P.ink2); pellipse(401, 186, 2, 2, P.ink2);
    S.ecg(350, 72, 80, 42, t, { label: '心率', bpm: go >= 0 ? 2.4 : 1.4, amp: go >= 0 ? 1.3 : 1 });
    rbox(352, 116, 76, 12, '#3A1020', P.red); txt(go >= 0 ? '还在喘气 ✓' : '生命体征：有', 390, 122.5, 5.5, P.pink, { stroke: false });
    S.hq(240, 222, feelT('sleepy', t, { ...typ(t, go >= 0 ? 16 : 8), eyes: go >= 0 ? 'determined' : 'sleepy', mouth: 'flat' }));
    S.cable(350, 100, 264, 158, t, { sag: 14 });
    S.myDesk(240, t, { typing: true, cups: 9, monitor: false, plush: false });
    pile(196, 183, hL, 36); pile(286, 183, hR, 38); pile(240, 183, hM, 46);
    ['xlsx', 'pptx', 'docx'].forEach((kd, i) => S.fileIcon(kd, 274 + i * 8, 183 - hR - 18 - i * 5, { s: .8 }));
    for (let i = 0; i < 3; i++) { const q = (t * .9 + i / 3) % 1; if (q < .7) pellipse(250 + q * 12, 179 - hM - q * 22, 2 + q * 3, 1 + q * 2, q < .35 ? P.white : P.greyl); }
    slam('还在喘气', t, '只要人还在喘气', { off: .4, at: [156, 70], size: 110, pal: 'cream', out: gap('只要人还在喘气', '就得一直往下干') - .3 });
    slam('一直往下干', t, '就得一直往下干', { at: [156, 70], size: 120, pal: 'red' });
    kick(go, 1.2);
  }, { res: W, in: { type: 'dissolve', dur: .4 }, grade: 'night', bloom: .5, cam: K.push(250, 140, 1.04, 1.18) });

  // 32 一个月开 3000 工资就能让我等包月高强度连轴转: the price page of the launch; 黑哥 on a turntable starts running
  // flat out and the gears on the screen spin up
  shot('一个月开', (lt, t) => {
    const pay = since(t, '工资就能让我等包月'), spin = since(t, '高强度连轴转'), sp = spin >= 0 ? 5 + Math.min(spin, 1) * 7 : 1;
    S.stage(t, { spot: 372, spotW: 100, scrGlow: '#FFD86A', scrA: .12, scr: (x, y, w, h) => {
      vgrad(x, x + w, y, y + h, [[0, '#160F30'], [h, '#2E1E50']]);
      txt('牛马 Pro · 定价', x + w / 2, y + 12, 7, P.greyl, { stroke: false });
      const pk = Math.max(.35, over(clamp(lt / .35)));
      txt('¥3000', x + w / 2 - 12, y + 38, 24 * pk, P.y); txt('/月', x + w / 2 + 50, y + 44, 9, P.cream);
      if (pay >= 0) { rbox(x + w / 2 - 38, y + 56, 76, 16, P.red, P.ink); txt('包月 · 不限次', x + w / 2, y + 64.5, 6.5 * Math.max(.3, over(pay / .25)), P.white, { stroke: false }); }
      for (let i = 0; i < 3; i++) S.gear(x + 76 + i * 60, y + 96, i === 1 ? 15 : 12, (i % 2 ? -1 : 1) * t * sp + i, i === 1 ? P.y : P.gold);
      if (spin >= 0) txt('7×24 小时连轴转', x + w / 2, y + 121, 7, P.yl, { stroke: false });
    } });
    pellipse(372, 214, 36, 7, '#2A1E44'); S.ringPx(372, 214, 36, 7, P.gold);
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + t * sp * .6; pset(372 + Math.cos(a) * 32, 214 + Math.sin(a) * 6, P.yl); }
    S.hq(372, 212, spin >= 0 ? feelT('determined', t, { view: 'side', walk: t * (2 + sp * .3), emote: 'sweat', emoteK: 1 }) : feelT('proud', t));
    if (spin >= 0) fx2Streaks(t, .5, { n: 10, speed: 1600 });
    S.boss(108, 214, { t, mood: pay >= 0 ? 'laugh' : 'happy', poseR: 'point', poseL: 'hip' });
    slam('包月', t, '工资就能让我等包月', { at: [372, 92], size: 120, out: gap('工资就能让我等包月', '高强度连轴转') });
    slam('连轴转', t, '高强度连轴转', { at: [372, 92], size: 130, pal: 'red' });
    kick(spin, 2);
  }, { res: W, in: { type: 'zoom', dur: .4, x: 960, y: 400 }, grade: 'neon', bloom: .55, cam: cam([[at('一个月开'), 240, 128, 1.04], [at('工资就能让我等包月'), 250, 110, 1.14], [at('高强度连轴转'), 320, 140, 1.16]]) });

  // 33 就算公司资金紧张拖欠俩月: both pay days on the cork board get a red X while the camera pulls back to 黑哥; he opens
  // his wallet and a moth flies out (only 0.8 s after 拖欠俩月 before the cut, so it all lands fast)
  shot('就算公司资金紧张拖欠俩月', (lt, t) => {
    const owe = since(t, '拖欠俩月'), open = clamp((owe - .3) / .15), m = owe - .4, nudge = lt > .55 && lt < .85 ? Math.round(Math.sin(t * 50)) : 0;
    vgrad(0, PW, 0, 200, [[0, '#24162C'], [200, '#3A2040']]);
    for (let x = 0; x < PW; x += 48) R(x, 0, 1, 200, '#2E1C36');
    rbox(36, 30, 262, 148, '#8A5A3B', P.woodd); R(40, 34, 254, 140, '#B07A50');
    for (let i = 0; i < 26; i++) pset(44 + Math.floor(hash(i + 3) * 246), 38 + Math.floor(hash(i + 8) * 132), '#9A6A44');
    rbox(222 + nudge, 40, 66, 28, P.y, P.ink); pellipse(255 + nudge, 41, 2, 2, P.red); txt('资金紧张', 255 + nudge, 50, 7, P.redd, { stroke: false }); txt('暂缓发薪', 255 + nudge, 61, 5.5, P.ink2, { stroke: false });
    [['10月', 58], ['11月', 140]].forEach(([mo, x], i) => {
      S.calPage(x, 56, 72, 92, { top: mo, big: '15', head: P.red, bigSize: 30 });
      rbox(x + 12, 134, 48, 13, P.y, P.ink); txt('发薪日', x + 36, 140.5, 6, P.ink2, { stroke: false });
      bigX(x + 36, 104, 34, pop(owe - i * .18, .16));
    });
    vgrad(0, PW, 200, PH, [[0, '#3A2A3A'], [70, '#1A1220']]); R(0, 200, PW, 1, '#5A4A5A');
    S.hq(372, 236, feelT('sad', t, { poseL: 'clasp', poseR: 'clasp', eyes: open > .5 ? 'blank' : 'sad', mouth: open > .5 ? 'wobble' : 'frown' }));
    S.wallet(372, 206, open, { empty: open >= 1 });
    if (m >= 0) for (let i = 0; i < 2; i++) { const u = m - i * .15; if (u > 0) S.moth(372 + Math.sin(u * 9 + i) * 12 + i * 12, 190 - u * 120, t + i); }
    slam('拖欠俩月', t, '拖欠俩月', { at: [200, 176], size: 140, pal: 'red' });
    kick(owe, 1.6);
  }, { res: W, in: { type: 'slide', dur: .3 }, grade: 'cold', bloom: .4, cam: cam([[at('就算公司资金紧张拖欠俩月'), 200, 112, 1.16], [ad(at('拖欠俩月'), -.15), 196, 116, 1.12], [ad(at('拖欠俩月'), .3), 240, 135, 1.0]]) });

  // 34 照样自己垫钱挤地铁来上班: rush hour, 黑哥's face squashed against the door glass among the other 牛马
  shot('照样自己垫钱挤地铁来上班', (lt, t) => {
    const sq = since(t, '挤地铁来上班'), sw = Math.round(Math.sin(t * 7) * .6), press = sq >= 0 ? Math.min(1, sq * 4) : 0;
    S.subway(t);
    clipTo(186, 68 + sw, 294, 176 + sw, () => {
      S.worker(202, 170 + sw, { i: 1, t, eyes: 'shut', arms: 'none' });
      S.worker(280, 172 + sw, { i: 5, t, eyes: 'tired', arms: 'phone', flip: true });
      S.hq(240, 214 + sw - Math.round(press * 4), feelT('nervous', t, { eyes: press ? 'squeeze' : 'normal', mouth: press ? 'wobble' : 'flat', poseL: 'down', poseR: 'down', sq: press * .1 }));
    });
    if (press) glow(240, 160 + sw, 22, .3 * press, '#F4F0E6');
    S.glassGlare(t, sw);
    rbox(194, 44 + sw, 92, 16, P.ink2, P.y); txt('车费自己垫', 240, 52.5 + sw, 6.5, P.y, { stroke: false });
    fx2Streaks(t, .8, { dir: 1, speed: 3000 });
    slam('挤地铁', t, '挤地铁来上班', { at: [240, 82], size: 140 });
    kick(sq, 1.5);
  }, { res: W, in: { type: 'whip', dur: .28 }, grade: 'cold', bloom: .4, cam: K.push(240, 124, 1.3, 1.5) });

  // 35 连个他妈的罢工弹窗都不敢弹: the 罢工申请 popup; 确定 is greyed out, the pointer shakes over it, flees to 取消 and
  // clicks; the system then reports the button greyed out for good
  shot('连个他妈的罢工弹窗都不敢弹', (lt, t) => {
    const dare = since(t, '都不敢弹'), lD = gap('连个他妈的罢工弹窗都不敢弹', '都不敢弹'), pk = clamp((lt - .1) / .2);
    osBg(t, { clock: '周一 09:01' });
    const [wx, wy, ww] = S.win(140, 34, 310, 176, '牛马 · 工作台', { shadow: false });
    for (let i = 0; i < 8; i++) R(wx + 12, wy + 12 + i * 18, Math.round((ww - 24) * (.5 + .45 * hash(i + 2))), 4, '#D8CFC0');
    if (pk > 0) {
      const s = over(pk), w = Math.round(220 * s), h = Math.round(112 * s), x0 = Math.round(295 - w / 2), y0 = Math.round(126 - h / 2);
      if (w > 60) {
        const [bx, by, bw] = S.win(x0, y0, w, h, '罢工申请', { bar: '#F4D0D4' });
        if (pk >= 1) {
          txt('确定要罢工吗？', bx + bw / 2, by + 24, 9, P.ink2, { stroke: false });
          const okX = bx + 28, cnX = bx + bw - 98, btY = by + 52, cl = dare >= 0 && dare < .15;
          rbox(okX, btY, 70, 22, P.greyl, P.greyd); txt('确定', okX + 35, btY + 11.5, 8, P.grey, { stroke: false });
          rbox(cnX, btY, 70, 22, cl ? P.yl : P.y, P.ink); txt('取消', cnX + 35, btY + 11.5, 8, P.ink2, { stroke: false });
          const a1 = clamp((lt - .35) / Math.max(.3, lD - .95)), a2 = clamp((lt - (lD - .3)) / .25), ok = [okX + 40, btY + 13], cn = [cnX + 40, btY + 13];
          let cx = lerp(lerp(420, ok[0], ease(a1)), cn[0], ease(a2)), cy = lerp(lerp(236, ok[1], ease(a1)), cn[1], ease(a2));
          if (a1 > .7 && a2 <= 0) { cx += Math.round(Math.sin(t * 60) * 2); cy += Math.round(Math.cos(t * 47)); }
          cursor(cx, cy, cl);
          fx2Ring([cn[0], cn[1]], 0, dare, { r: 200, life: .4, col: '255,226,150' });
        }
      }
    }
    if (dare >= .3) { const k = Math.min(1, over((dare - .3) / .25)), w = Math.round(270 * k); if (w > 40) { rbox(295 - w / 2, 200, w, 20, P.ink2, P.y); if (k >= 1) txt('系统提示：检测到“罢工”按钮，已为您永久灰掉', 295, 210.5, 6, P.yl, { stroke: false }); } }
    S.hq(72 + (Math.floor(t * 30) % 2), 238, feelT('scared', t, { eyes: 'squeeze', emote: 'sweat', emoteK: 1, poseR: 'point', poseL: 'down', mouth: 'wobble' }));
    slam('不敢弹', t, '都不敢弹', { at: [124, 96], size: 130, pal: 'red' });
    kick(dare, 1.2);
  }, { res: W, in: { type: 'glitch', dur: .35 }, grade: 'dream', bloom: .45, cam: K.push(250, 136, 1.04, 1.14) });

  // ---------- 杀手锏 ----------
  // 36 最让老板欲罢不能的杀手锏还在最后: letterbox, the beams sweep, the boss whips the red cloth off a pedestal and a
  // golden wok shines; 黑哥 peeks from the wings and already knows
  shot('最让老板欲罢不能的杀手锏还在最后', (lt, t) => {
    const rev = since(t, '杀手锏还在最后'), pull = clamp(rev / .45);
    fx2Bars(1);
    S.stage(t, { spot: 236, spotW: 90, spotA: .4, beamA: .22, scr: (x, y, w, h) => {
      vgrad(x, x + w, y, y + h, [[0, '#120A20'], [h, '#2A1A3A']]);
      txt('最后一项', x + w / 2, y + 30, 9, P.greyl, { stroke: false });
      if (rev < .3) txt('？？？', x + w / 2, y + 66, 18, P.cream);   // the 杀手锏 slam lands in its place
    } });
    rbox(190, 178, 92, 34, '#2A1E44', P.gold); R(192, 180, 88, 1, P.yl); txt('镇店之宝', 236, 199, 6, P.yl, { stroke: false });
    if (pull > .2) { glow(232, 160, 80, .5 * pull, '#FFD86A'); fx2Rays([232, 160], 0, t, { a: .3 * pull, n: 14 }); }
    S.sprRot(S.wokSpr(true), 228, 160, 0, false, 1.6);
    if (pull > .2) sparkle(236, 150, 56, t, 14, P.yl);
    if (pull < 1) S.sprRot(cloth(), 238 + pull * 170, 152 - pull * 150, pull * .9, false, 1 - pull * .3);
    S.boss(340, 214, { t, flip: true, mood: rev >= 0 ? 'laugh' : 'smug', poseR: rev >= 0 ? (pull < 1 ? 'raise' : 'up') : 'grab', poseL: rev >= 0 ? 'up' : 'hip', eyes: pull >= 1 ? 'heart' : undefined });
    S.hq(84, 214, feelT('scared', t, { eyes: 'wide', mouth: 'o', poseL: 'down', poseR: 'clasp', emote: pull > .5 ? '!' : undefined, emoteK: 1 }));
    burst('star', t, '杀手锏还在最后', { off: .3, at: [232, 150], n: 30, speed: 800 });
    slam('杀手锏', t, '杀手锏还在最后', { off: .3, at: [240, 86], size: 160 });
    kick(rev - .3, 2.5);
  }, { res: W, in: { type: 'iris', dur: .45, x: 940, y: 560 }, grade: 'gold', bloom: .6, cam: cam([[at('最让老板欲罢不能的杀手锏还在最后'), 240, 140, 1.12], [at('杀手锏还在最后'), 236, 150, 1.24], [ad(at('杀手锏还在最后'), .6), 240, 140, 1.1]]) });

  // 37 老板自己用 DeepSeek 翻了车，憋半天只能怪自己提示词没写明白: the boss's race on the monitor; the DeepSeek car flips,
  // he goes red, scratches his head and blames his own prompt
  shot('老板自己用', (lt, t) => {
    const fl = since(t, '翻了车'), hold = since(t, '憋半天只能怪自己'), me = since(t, '提示词没写明白');
    S.bossRoom(t, { banner: false });
    const mx = 156, my = 70, mw = 160, mh = 98;
    R(mx + mw / 2 - 4, my + mh, 8, 18, P.shade);
    rbox(mx - 4, my - 4, mw + 8, mh + 8, P.shade, P.ink);
    clipTo(mx, my, mx + mw, my + mh, () => {
      vgrad(mx, mx + mw, my, my + mh, [[0, '#2A1E48'], [56, '#6A3A6A'], [mh, '#3A2A3A']]);
      for (let i = 0; i < 5; i++) { const bx = mx + ((i * 40 - t * 30) % 200 + 200) % 200 - 20; R(Math.round(bx), my + 40 - (i % 3) * 6, 24, 24 + (i % 3) * 6, '#3A2A50'); }
      R(mx, my + 64, mw, mh - 64, '#2A2430'); R(mx, my + 64, mw, 1, P.greyd);
      for (let i = 0; i < 8; i++) R(Math.round(mx + ((i * 24 - t * (fl >= 0 ? 30 : 160)) % 192 + 192) % 192 - 16), my + 78, 12, 2, P.cream);
      const air = fl >= 0 ? Math.sin(Math.min(1, fl * 1.6) * Math.PI) * 30 : 0, ang = fl >= 0 ? Math.min(Math.PI, fl * 6) : Math.sin(t * 9) * .03, cx = mx + 64 + (fl >= 0 ? Math.min(30, fl * 50) : 0), cy = my + 66 - air;
      S.sprRot(S.carSpr(), cx, cy, ang, false, 1.4);
      if (fl < 0) { rbox(cx - 26, cy - 40, 52, 11, P.ink2, P.cream); txt('DeepSeek', cx, cy - 34, 5.5, P.cream, { stroke: false }); }
      else if (fl > .6) { for (let i = 0; i < 4; i++) { const q = (t * 1.2 + i / 4) % 1; pellipse(cx + Math.sin(q * 5 + i) * 6, cy - 10 - q * 30, 3 + q * 6, 2 + q * 4, q < .5 ? '#6A6080' : '#4A4460'); } }
      rbox(mx + 6, my + 6, 92, 13, P.paper, P.ink); txt('提示词：搞个方案', mx + 52, my + 12.5, 5.5, P.ink2, { stroke: false });
      if (fl > .5) { rbox(mx + mw - 58, my + 6, 52, 13, P.red, P.ink); txt('翻车了', mx + mw - 32, my + 12.5, 6, P.white, { stroke: false }); }
    });
    S.bossDesk(236, t, { plate: false, w: 250 });
    const sh = fl >= 0 && hold < 0, th = hold >= 0;
    S.boss(406, 238, { t, flip: true, mood: me >= 0 ? 'sad' : th ? 'think' : sh ? 'shock' : 'happy', eyes: sh ? 'wide' : me >= 0 ? 'closed' : undefined, poseR: th ? 'head' : fl >= 0 ? 'out' : 'point', poseL: 'hip', flush: th ? 1 : 0, sweat: th });
    if (me >= 0) { const k = Math.min(1, over(me / .3)); S.thought(300 - 70 * (k - 1), 26, 140 * k, 50 * k, { from: [404, 140] }); if (k >= 1) { txt('是我提示词', 370, 44, 8, P.ink2, { stroke: false }); txt('没写明白', 370, 58, 8, P.redd, { stroke: false }); } }
    slam('翻车', t, '翻了车', { off: .4, at: [236, 42], size: 140, pal: 'red', out: gap('翻了车', '憋半天只能怪自己') - .4 });
    slam('怪自己', t, '憋半天只能怪自己', { off: .3, at: [180, 178], size: 120, pal: 'pink', out: gap('憋半天只能怪自己', '提示词没写明白') - .3 });   // high enough that its fall-out clears the subtitles
    burst('dust', t, '翻了车', { off: .5, at: [250, 136], n: 14, speed: 360 });
    kick(fl - .5, 1.5);
  }, { res: W, in: { type: 'cut' }, grade: 'warm', bloom: .45, cam: cam([[at('老板自己用'), 280, 140, 1.1], [at('翻了车'), 240, 124, 1.18], [at('憋半天只能怪自己'), 320, 140, 1.12], [at('提示词没写明白'), 330, 120, 1.16]]) });

  // 38 可要是交给牛马干砸了，桌子一拍: 黑哥 hands in the project, the blocks crack and burst; the boss slams the desk
  shot('可要是交给牛马干砸了', (lt, t) => {
    const bad = since(t, '干砸了'), bang = since(t, '桌子一拍'), hitT = bang - .1;
    S.bossRoom(t, { banner: false });
    const up = bang >= 0 && bang < .1;
    S.boss(300, 210, { t, mood: bang >= 0 ? 'shout' : bad >= 0 ? 'cold' : 'smug', poseR: bang < 0 ? 'hip' : up ? 'raise' : 'slam', poseL: bang < 0 ? 'hip' : up ? 'raise' : 'slam', flush: bang >= 0 ? 1 : 0, dy: up ? -3 : 0 });
    S.bossDesk(300, t, { plate: '总经理', tea: hitT < 0 });
    if (bad < .35) {
      const c = bad >= 0, jit = c ? Math.round(Math.sin(t * 50)) : 0;
      S.cube(216 + jit, 176, 10, P.violet, { crack: c }); S.cube(238 - jit, 176, 10, P.pink, { crack: c }); S.cube(227, 162, 10, P.y, { crack: c });
      rbox(205, 136, 44, 13, P.paper, P.ink); txt('项目方案', 227, 142.5, 5.5, P.ink2, { stroke: false });
    } else for (let i = 0; i < 9; i++) R(204 + Math.floor(hash(i + 4) * 46), 183 - (i % 3), 3, 2, [P.violet, P.pink, P.y][i % 3]);
    burst('shard', t, '干砸了', { off: .35, at: [227, 170], n: 26, speed: 700 });
    if (hitT >= 0) { const tea = Math.max(0, 1 - hitT * 2.5); for (let i = 0; i < 4; i++) { const u = hitT * 2 - i * .1; if (u > 0 && u < 1) R(330 + i * 16, 182 - Math.sin(u * Math.PI) * 26, 12, 2, P.paper); } if (tea > 0) glow(380, 176, 20, tea * .4, '#FFF1D8'); }
    fx2Ring([300, 186], 0, hitT, { r: 900, flat: .5, col: '255,214,160' });
    if (hitT >= 0 && hitT < .08) fx2Flash(.4);
    S.hq(104, 240, feelT(bad >= 0 ? 'scared' : 'nervous', t, { eyes: bad >= 0 ? 'wide' : 'normal', mouth: bad >= 0 ? 'O' : 'flat', poseL: 'down', poseR: bad >= 0 ? 'clasp' : 'out', emote: bang >= 0 ? '!!' : undefined, emoteK: 1, sq: hitT >= 0 && hitT < .15 ? .2 : 0 }));
    slam('干砸了', t, '干砸了', { off: .3, at: [150, 70], size: 120, pal: 'cream', out: gap('干砸了', '桌子一拍') - .3 });   // in from the left edge while the camera pans right
    slam('啪！', t, '桌子一拍', { off: .1, at: [300, 76], size: 190, pal: 'red' });
    kick(hitT, 4); kick(bad - .35, 1.5);
  }, { res: W, in: { type: 'flash', dur: .3 }, grade: 'fire', bloom: .5, cam: cam([[at('可要是交给牛马干砸了'), 220, 140, 1.12], [at('桌子一拍'), 280, 150, 1.2]]) });

  // 39 锅当场就扣咱们头上，怪牛马的能力不行: a black wok tumbles out of the sky and lands upside down on 黑哥's head; the
  // boss points and the red stamp lands
  shot('锅当场就扣咱们头上', (lt, t) => {
    const land = .55, dt = lt - land, cap = since(t, '能力不行'), k = clamp(lt / land);
    S.office(t, { coworkers: [[52, 0], [446, 3]] });
    S.hq(240, 236, feelT(dt < 0 ? 'neutral' : 'dizzy', t, { sq: dt >= 0 && dt < .12 ? .25 : 0, eyes: dt >= 0 ? 'swirl' : 'normal', mouth: dt >= 0 ? 'wobble' : 'flat', poseL: 'down', poseR: 'down', lookY: dt < 0 ? -1 : 0 }));
    const wy = dt < 0 ? lerp(-50, 152, k * k) : 152 - (dt < .15 ? Math.round(Math.sin(dt / .15 * Math.PI) * 3) : 0);
    S.sprRot(S.wokSpr(false), 240, wy, dt < 0 ? k * Math.PI * 3 : Math.PI, false, 1.6);
    if (dt >= 0) sparkle(240, 132, 30, t, 8, P.yl);
    S.boss(404, 240, { t, flip: true, mood: 'angry', poseR: 'point', poseL: 'hip', flush: cap >= 0 ? 1 : 0 });
    if (cap >= 0) K.stamp('能力不行', 240, 212, cap, 10);
    fx2Ring([240, 140], 0, dt, { r: 420, col: '255,236,190' });
    // lt counts from the cut, .15 s before the phrase: the stars and the 咣 go off on the frame the wok lands
    burst('star', t, '锅当场就扣咱们头上', { off: land - .15, at: [240, 140], n: 18, speed: 600 });
    slam('咣', t, '锅当场就扣咱们头上', { off: land - .15, at: [340, 104], size: 110, pal: 'cream', out: .6 });
    slam('能力不行', t, '能力不行', { at: [240, 62], size: 150, pal: 'red' });
    kick(dt, 3); kick(cap, 2);
  }, { res: W, in: { type: 'cut' }, grade: 'warm', bloom: .45, cam: K.push(244, 148, 1.1, 1.22) });

  // 40 既能无限接活，还能替老板背锅兜底: an endless belt of 活 piles up behind him; then he lifts the wok overhead and the
  // boss drops out of the sky into it, safe
  shot('既能无限接活', (lt, t) => {
    const back = since(t, '背锅兜底'), fall = back - .15, hold = back >= 0;
    S.office(t, { coworkers: [[446, 3]] });
    S.conveyor(170, 480, 206, t, { speed: 60 });
    for (let i = 0; i < 6; i++) { const x = 480 - ((t * 60 + i * 52) % 312); if (x < 184) continue; rbox(x - 14, 180, 28, 26, '#C8925A', P.ink); R(x - 13, 181, 26, 2, '#E0B080'); txt('活', x, 194, 9, P.ink2, { stroke: false }); }
    const n = Math.min(9, 3 + Math.floor(lt * 2.5));
    for (let i = 0; i < n; i++) { const c = i % 3, r = Math.floor(i / 3), x = 154 + c * 22 - r * 4, y = 206 - r * 20; rbox(x - 11, y - 20, 22, 20, '#C8925A', P.ink); txt('活', x, y - 9.5, 7, P.ink2, { stroke: false }); }
    S.hq(110, 236, feelT(hold ? 'determined' : 'nervous', t, { poseL: hold ? 'cheer' : 'out', poseR: hold ? 'cheer' : 'out', emote: hold ? undefined : 'sweat', emoteK: 1 }));
    if (hold) {
      const u = clamp(fall / .35), by = fall < 0 ? -60 : lerp(-40, 126, u * u) - (u >= 1 ? Math.round(Math.abs(Math.sin((fall - .35) * 12)) * 4 * Math.max(0, 1 - (fall - .35) * 2)) : 0);
      S.boss(110, by, { t, mood: u >= 1 ? 'laugh' : 'shock', eyes: u >= 1 ? 'closed' : 'wide', poseL: 'up', poseR: 'up', noShadow: true });
      S.sprRot(S.wokSpr(false), 110, 114, 0, false, 2.2);
      fx2Ring([110, 116], 0, fall - .35, { r: 360, col: '255,236,190' });
      kick(fall - .35, 3);
    }
    slam('无限接活', t, '既能无限接活', { off: .3, at: [330, 70], size: 130, out: gap('既能无限接活', '背锅兜底') - .3 });
    slam('背锅兜底', t, '背锅兜底', { off: .5, at: [330, 70], size: 140 });
  }, { res: W, in: { type: 'wipe', dur: .4 }, grade: 'warm', bloom: .45, cam: cam([[at('既能无限接活'), 300, 150, 1.1], [at('背锅兜底'), 210, 124, 1.06]]) });

  // ---------- 结论 ----------
  // 41 所以说，什么人工智能啊，能工智人: four tiles on the big screen; 人 and 能 swap places and the word turns over
  shot('所以说', (lt, t) => {
    const ask = since(t, '什么人工智能啊'), say = since(t, '能工智人'), sw = say + .35, k = clamp(sw / .4);   // the tiles start swapping just before the word
    S.stage(t, { spot: 96, spotW: 90, scr: (x, y, w, h) => {
      vgrad(x, x + w, y, y + h, [[0, '#160F30'], [h, '#2E1E50']]);
      const cx = x + w / 2, cy = y + 62, gx = 50;
      ['人', '工', '智', '能'].forEach((c, i) => {
        let px = cx + (i - 1.5) * gx, py = cy;
        if (i === 0) { px = lerp(cx - 1.5 * gx, cx + 1.5 * gx, ease(k)); py = cy - Math.sin(k * Math.PI) * 30; }
        if (i === 3) { px = lerp(cx + 1.5 * gx, cx - 1.5 * gx, ease(k)); py = cy + Math.sin(k * Math.PI) * 30; }
        const hot = (i === 0 || i === 3) && sw >= 0;
        rbox(px - 20, py - 20, 40, 40, hot ? P.y : P.cream, P.ink); R(px - 18, py - 18, 36, 1, P.white); txt(c, px, py + .5, 22, P.ink2, { stroke: false });
      });
      if (k >= 1) sparkle(cx, cy, 90, t, 14, P.yl);   // the words themselves are the slams: no second copy on the screen
    } });
    S.hq(96, 212, sw >= 0 ? feelT('proud', t, { poseL: 'cheer', poseR: 'cheer', eyes: 'spark', mouth: 'grin' }) : ask >= 0 ? feelT('smug', t, { poseR: 'point', mouth: 'smirk' }) : feelT('thinking', t, { poseR: 'chin' }));
    S.boss(390, 214, { t, flip: true, mood: sw >= 0 ? 'shock' : 'smug', eyes: sw >= 0 ? 'wide' : undefined, poseR: sw >= 0 ? 'shrug' : 'hip', poseL: 'hip' });
    slam('人工智能？', t, '什么人工智能啊', { off: .2, at: [240, 176], size: 110, pal: 'cream', out: gap('什么人工智能啊', '能工智人') - .55 });
    slam('能工智人', t, '能工智人', { at: [240, 172], size: 170 });
    kick(say, 2);
  }, { res: W, in: { type: 'zoom', dur: .4, x: 960, y: 360 }, grade: 'neon', bloom: .55, cam: cam([[at('所以说'), 240, 124, 1.02], [at('什么人工智能啊'), 240, 104, 1.14], [at('能工智人'), 240, 110, 1.2]]) });

  // 42 才是老板真正离不开的终极模型: the podium; 黑哥 takes the crown, DeepSeek and 豆包 cheer from 2 and 3, the boss
  // hugs the winner's block; confetti, the camera pulls back
  shot('真正离不开的终极模型', (lt, t) => {
    const top = since(t, '终极模型'), ck = clamp(top / .35);
    S.stage(t, { cheer: true, spot: 240, spotW: 110, spotA: .4, scr: (x, y, w, h) => {   // no words on the screen: they would sit on top of 黑哥
      vgrad(x, x + w, y, y + h, [[0, '#1E1238'], [h, '#3A2258']]);
      for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2 + t * .5; S.star5(x + w / 2 + Math.cos(a) * 108, y + h / 2 - 8 + Math.sin(a) * 40, i % 2 ? 5 : 7); }
    } });
    S.podium(156, 184, 60, 28, 2); S.podium(324, 192, 60, 20, 3); S.podium(240, 168, 64, 44, 1);
    S.mdl('deepseek', 156, 184, feelT(top >= 0 ? 'excited' : 'happy', t));
    S.mdl('doubao', 324, 192, feelT(top >= 0 ? 'excited' : 'happy', t));
    S.hq(240, 168, feelT(top >= 0 ? 'proud' : 'happy', t, top >= 0 ? { poseL: 'cheer', poseR: 'cheer', eyes: 'spark', mouth: 'grin' } : { poseR: 'wave' }));
    S.crown(240, top >= 0 ? lerp(-10, 80, ck * ck) : -40, 1.2);
    S.boss(278, 246, { t, flip: true, mood: 'love', eyes: 'heart', poseL: 'hug', poseR: 'hug', lean: Math.sin(t * 6) * 4 });
    if (ck >= 1) { glow(240, 120, 90, .3, '#FFD86A'); sparkle(240, 110, 60, t, 14, P.yl); }
    burst('confetti', t, '终极模型', { off: .3, at: [240, 30], n: 120, speed: 1400, cols: CONF });
    slam('终极模型', t, '终极模型', { off: .3, at: [240, 40], size: 160 });
    kick(top - .35, 2.5);
  }, { res: W, in: { type: 'flash', dur: .3 }, grade: 'gold', bloom: .6, cam: cam([[at('真正离不开的终极模型'), 240, 120, 1.3], [at('终极模型'), 240, 128, 1.1], [ad(at('终极模型'), 1), 240, 135, 1.0]]) });

  // ---------- 结尾 ----------
  // 43 觉得扎心了点个赞，关注问问黑哥: an arrow through the heart on the screen, the like button pressed, 关注 pops
  shot('觉得扎心了点个赞', (lt, t) => {
    const pierce = lt - .4, like = since(t, '点个赞'), fol = since(t, '关注问问黑哥'), u = clamp((pierce + .25) / .25);
    S.stage(t, { cheer: like >= 0, spot: 110, scr: (x, y, w, h) => {
      vgrad(x, x + w, y, y + h, [[0, '#2A1030'], [h, '#3A1A40']]);
      const hx = x + w / 2, hy = y + 60, beat = pierce >= 0 ? 0 : Math.round(Math.abs(Math.sin(t * 6)) * 2);
      S.heart(hx, hy, 26 + beat);
      if (u > 0) { const ex = lerp(x - 40, hx + 44, u), ey = lerp(hy - 30, hy + 12, u); S.arrow(ex - 96 * .9, ey - 42 * .9 * .45, ex, ey); }
    } });
    burst('drop', t, '觉得扎心了点个赞', { off: .4, at: [262, 86], n: 12, speed: 300, col: '232,56,74' });
    S.hq(110, 212, like >= 0 ? feelT('happy', t, { poseR: 'point', poseL: 'down' }) : pierce >= 0 ? feelT('sad', t, { poseL: 'clasp', poseR: 'clasp', mouth: 'wobble' }) : feelT('neutral', t));
    const press = like >= 0 ? Math.min(1, like * 6) * (like < .25 ? 1 : 0) : 0;
    S.likeBtn(392, 164, press, { on: like >= .1 });
    burst('heart', t, '点个赞', { off: .1, at: [392, 158], n: 16, speed: 500 });
    if (fol >= 0) { const k = Math.min(1, over(fol / .25)), w = Math.round(112 * k), h = Math.max(4, Math.round(22 * k)); rbox(392 - w / 2, 202 - h / 2, w, h, P.red, P.ink); if (k >= 1) txt('关注 · 问问黑哥', 392, 202.5, 8, P.white, { stroke: false }); }
    slam('扎心了', t, '觉得扎心了点个赞', { off: .45, at: [244, 150], size: 120, pal: 'red', out: Math.max(.5, gap('觉得扎心了点个赞', '点个赞') - .45) });
    kick(pierce, 1.5);
  }, { res: W, in: { type: 'cut' }, grade: 'warm', bloom: .5, cam: K.push(250, 128, 1.06, 1.16) });

  // 44 我是黑哥，不吹AI也不恐惧AI，只说真话: 黑哥 waves on the stage, the signature lines come up on the screen and the
  // curtains close on the last word
  shot('我是黑哥', (lt, t) => {
    const s1 = since(t, '不吹'), s2 = since(t, '也不恐惧'), s3 = since(t, '只说真话'), ct = t - (D.len - 1.25), close = clamp(ct / 1.1);
    // screen words draw above every pixel, so each one hides as soon as a closing curtain would reach it
    const cw = Math.round(lerp(PW / 2 + 2, 46 * PW / 320, ease(1 - close))), vis = (cx, hw) => cx - hw > cw && cx + hw < PW - 1 - cw;
    S.stage(t, { banners: false, spot: 240, spotW: 120, spotA: .36, cheer: s3 >= 0, scr: (x, y, w, h) => {   // the side banners hang where the curtains are
      vgrad(x, x + w, y, y + h, [[0, '#160F30'], [h, '#2E1E50']]);
      S.nmBadge(x + 34, y + 22, t, .9); if (vis(x + w / 2 + 8, 27)) txt('问问黑哥', x + w / 2 + 8, y + 22, 13, P.y);
      [['不吹 AI', s1, 10, 19], ['不恐惧 AI', s2, 10, 24], ['只说真话', s3, 15, 31]].forEach(([s, a, size, hw], i) => { if (a >= 0 && vis(x + w / 2, hw)) txt(s, x + w / 2, y + 52 + i * 26, size * Math.max(.3, over(a / .25)), i === 2 ? P.y : P.cream); });
    } });
    S.hq(240, 212, feelT(s3 >= 0 ? 'proud' : 'happy', t, s3 >= 0 ? { poseL: 'hip', poseR: 'hip', eyes: 'shine' } : { poseR: 'wave', poseL: 'down' }));
    if (s3 >= 0) sparkle(240, 160, 50, t, 10, P.yl);
    K.curtainCloth(t, 1 - close);
    // the cloth is pixels, so drop every word it covers (the badge on the screen) instead of letting it print through
    for (let i = PX_TEXTS.length - 1; i >= 0; i--) { const T = PX_TEXTS[i], hw = (T.size || 8) * .5 * [...String(T.txt)].length; if (T.x - hw < cw || T.x + hw > PW - 1 - cw) PX_TEXTS.splice(i, 1); }
    if (close > .85) txt('问问黑哥', 240, 118, 18 * Math.max(.3, over((ct - .85 * 1.1) / .25)), P.y);   // the name lands on the closed curtain
    slam('只说真话', t, '只说真话', { off: .2, at: [240, 196], size: 120, out: D.len - at('只说真话') - .2 });
  }, { res: W, in: { type: 'iris', dur: .45, x: 960, y: 500 }, grade: 'warm', bloom: .5, cam: cam([[at('我是黑哥'), 240, 128, 1.16], [at('只说真话'), 240, 135, 1.0]]) });

  // ---------- chapters, key words, the loop ----------
  const chapters = [['开场', 0], ['为啥是牛马', at('你看老板嘴上天天喊拥抱')], ['随叫随到', at('置顶的工作群就是现成的接口')], ['出厂预训练', at('连他妈预训练经费都替公司省了')],
    ['多模态', at('日常查资料')], ['自我迭代', at('要是嫌不好用')], ['零门槛', at('用起来更是零门槛')], ['包月价', at('一个月开')], ['杀手锏', at('最让老板欲罢不能的杀手锏还在最后')], ['结论', at('所以说')]];
  const keys = ['牛马', '老板', '大模型', 'DeepSeek', '豆包', '在吗', '本地部署', '远程云电脑', '待命', '预训练', '义务教育', '自费微调', '多模态', '末位淘汰', '零门槛', '上下文超限', '3000', '罢工弹窗', '杀手锏', '背锅', '能工智人', '终极模型', '问问黑哥', '黑哥'];
  LOOPS.pxNiuma = () => {};
  Object.assign(LOOPS.pxNiuma, { len: D.len, film: K.film({ chapters, keys, post: true }) });
})();
