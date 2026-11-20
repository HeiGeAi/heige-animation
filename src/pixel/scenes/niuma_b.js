// pixel/scenes/niuma_b.js: V076 shots 16 to 30 (出厂预训练, 多模态, 自我迭代, 零门槛), on the kit niuma.js shares
// through window.NM_CTX. niuma_c.js carries on and registers the loop.
(() => {
  if (!window.NM_CTX) return;
  const { K, S, W, ad, gap, slam, burst, cam, typ, clipTo, under, bigX, osBg, CW, CONF } = NM_CTX;
  const { at, since, shot, ramp, pop, over, kick, feelT, vgrad, sparkle, R } = K;
  const { P, txt, glow, rbox } = S;
  // a pink 100 of 学费, cached
  const BILL = {};
  const bill = (x, y, ang = 0) => {
    const s = BILL.s || (BILL.s = (() => { const q = new Spr(); q.rect(-9, -5, 18, 10, '#F4B0BC').rect(-7, -3, 14, 6, '#E88898').hl(-5, -3, -1, P.redd).hl(3, 5, 1, P.redd); q.outline(P.redd); return q; })());
    S.sprRot(s, x, y, ang);
  };
  const KINDS = ['xlsx', 'pptx', 'docx', 'img', 'wav', 'pdf', 'mp4', 'zip'];

  // ---------- 出厂预训练 ----------
  // 16 基础版出厂自带 9 年义务教育: a box on the stage shakes, the flaps burst open, 黑哥 pops up with the certificate
  shot('基础版出厂自带', (lt, t) => {
    const edu = since(t, '义务教育'), open = clamp((lt - .45) / .25), up = lt > .5 ? over((lt - .5) / .35) : 0, jx = lt < .45 ? Math.round(Math.sin(lt * 70) * 1.5) : 0;
    S.stage(t, { spot: 240, spotW: 120, scr: (x, y, w, h) => {
      vgrad(x, x + w, y, y + h, [[0, '#160F30'], [h, '#2E1E50']]);
      rbox(x + 10, y + 8, 50, 12, P.y, P.ink); txt('基础版', x + 35, y + 14.5, 6, P.ink2, { stroke: false });
      txt('出厂预装', x + w / 2, y + 34, 10, P.white);
      [['小学', '6年'], ['初中', '3年']].forEach(([s, n], i) => { const k = clamp((lt - .3 - i * .3) / .3); S.pbar(x + 40, y + 52 + i * 22, w - 80, 13, k, { label: edu >= 0 ? undefined : k >= 1 ? `${s} ${n} ✓` : s }); });   // labels off once the certificate covers them
      if (edu >= 0) { rbox(x + w - 72, y + 8, 62, 12, P.red, P.ink); txt('义务教育 ✓', x + w - 41, y + 14.5, 6, P.white, { stroke: false }); }
    } });
    const fy = lerp(300, 200, up);
    under(214, () => S.hq(240 + jx, fy, edu >= 0 ? feelT('proud', t, { poseL: 'cheer', poseR: 'cheer', eyes: 'spark', mouth: 'grin' }) : up > 0 ? feelT('surprised', t, { poseL: 'out', poseR: 'out' }) : feelT('neutral', t)));
    S.cbox(240 + jx, 214, 100, 40, open, { label: '牛马 · 基础版', lw: 76 });
    if (edu >= 0) { const k = Math.min(1, over(edu / .3)); S.cert(240, lerp(160, 90, k) + Math.round(Math.sin(t * 5)), 66, 34, { lines: ['义务教育', '证书 · 9年'], gap: 12 }); sparkle(240, 90, 46, t, 10, P.yl); }
    kick(lt - .45, 2);
    burst('star', t, '基础版出厂自带', { off: .5, at: [240, 160], n: 24, speed: 720, gravity: 500 });
    slam('九年义务教育', t, '义务教育', { at: [146, 176], size: 100, off: .05 });   // all CJK: a half-width 9 gets overlapped by 年 in fx2Slam
    fx2Bokeh(t, { n: 8, a: .1 });
  }, { res: W, in: { type: 'cut' }, grade: 'neon', bloom: .5, cam: cam([[at('基础版出厂自带'), 240, 150, 1.12], [ad(at('基础版出厂自带'), .5), 240, 146, 1.16], [at('义务教育'), 244, 132, 1.24]]) });

  // 17 高配版更是家里倒贴学费，跑完了高中大学 7 年自费微调: the 高配版 in gold; the family's two wallets empty into it,
  // the screen runs 高中 then 大学 to full, a graduation cap drops onto 黑哥
  shot('高配版更是家里倒贴学费', (lt, t) => {
    const pay = since(t, '倒贴学费'), run = since(t, '跑完了高中大学'), tune = since(t, '自费微调'), k = clamp(run / 1.1);
    S.stage(t, { spot: 240, spotW: 130, scrGlow: '#FFD86A', scrA: .12, scr: (x, y, w, h) => {
      vgrad(x, x + w, y, y + h, [[0, '#241A10'], [h, '#3A2A14']]);
      rbox(x + 10, y + 8, 50, 12, P.y, P.ink); txt('高配版', x + 35, y + 14.5, 6, P.ink2, { stroke: false });
      if (!((pay >= 0 && run < .45) || tune >= 0)) txt('预训练进度', x + w / 2, y + 34, 10, P.white);   // the two slams land in its place
      S.pbar(x + 30, y + 52, w - 60, 16, k, { label: k < .45 ? '高中' : k < 1 ? '大学' : '高中 + 大学 ✓' });
      R(x + 30 + Math.round((w - 60) * .43), y + 50, 1, 20, P.cream);
      txt('3年', x + 30 + (w - 60) * .21, y + 78, 6, P.greyl, { stroke: false }); txt('4年', x + 30 + (w - 60) * .72, y + 78, 6, P.greyl, { stroke: false });
      if (tune >= 0) { rbox(x + w - 76, y + 8, 66, 12, P.red, P.ink); txt('自费微调 7 年', x + w - 43, y + 14.5, 6, P.white, { stroke: false }); }
    } });
    under(214, () => S.hq(240, 202, tune >= 0 ? feelT('proud', t, { eyes: 'spark', mouth: 'grin', poseL: 'cheer', poseR: 'cheer' }) : feelT('happy', t, { poseL: 'out', poseR: 'out', eyes: 'shine' })));
    S.cbox(240, 214, 104, 40, 1, { gold: true, label: '牛马 · 高配版', lw: 76, t });
    for (const [wx, side, lab] of [[104, 1, '爸'], [376, -1, '妈']]) {
      S.wallet(wx, 198, pay >= 0 ? 1 : 0, { empty: pay > 1.1 });
      rbox(wx - 8, 158, 16, 13, P.red, P.ink); txt(lab, wx, 165, 7, P.white, { stroke: false });
      if (pay >= 0) for (let i = 0; i < 6; i++) { const u = (pay - i * .15) / .5; if (u <= 0 || u >= 1) continue; const bx = lerp(wx, 240 - side * 12, u), by = 184 - Math.sin(u * Math.PI) * 64 + u * 2; if (i % 2) S.coin(bx, by, t + i, 1.2); else bill(bx, by, u * 5 * side); }
    }
    if (tune >= 0) { const d = Math.min(1, over(tune / .3)); S.gradCap(240, lerp(36, 116, d), { ang: (1 - d) * .6 }); }
    slam('倒贴学费', t, '倒贴学费', { at: [240, 52], size: 110, pal: 'pink', out: gap('倒贴学费', '跑完了高中大学') + .1 });
    slam('自费微调', t, '自费微调', { at: [240, 52], size: 120 });
    burst('coin', t, '倒贴学费', { off: .5, at: [240, 170], n: 20, speed: 700 });
    kick(tune - .3, 2);
  }, { res: W, in: { type: 'slide', dur: .3 }, grade: 'gold', bloom: .55, cam: cam([[at('高配版更是家里倒贴学费'), 196, 150, 1.2], [at('倒贴学费'), 240, 150, 1.1], [at('跑完了高中大学'), 240, 112, 1.12], [at('自费微调'), 240, 120, 1.16]]) });

  // ---------- 多模态 ----------
  // 18 日常查资料、认图片、听语音的多模态和接口全自动配齐了: an RPG equipment screen; each slot lights on its word and
  // 黑哥 powers up when the set is complete
  shot('日常查资料', (lt, t) => {
    const all = since(t, '全自动配齐了'), st = [lt - .25, since(t, '认图片'), since(t, '听语音'), all], ks = st.map(s => clamp(s / .2));
    vgrad(0, PW, 0, PH, [[0, '#120C24'], [150, '#22163A'], [PH, '#2E1A3A']]);
    for (let i = 0; i < 4; i++) glow(80 + i * 110, 120 + Math.sin(t + i) * 20, 80, .08, i % 2 ? '#9A6AE8' : '#FF8C9A');
    pellipse(128, 232, 52, 10, '#2A1E44'); S.ringPx(128, 232, 52, 10, all >= 0 ? P.y : P.violet); S.ringPx(128, 232, 44, 8, '#3A2A5A');
    if (all >= 0) { glow(128, 170, 80, .35 * clamp(all / .3), '#FFD86A'); fx2Rays([128, 160], 0, t, { a: .2, n: 12 }); }
    S.hq(128, 230, all >= 0 ? feelT('excited', t, { poseL: 'cheer', poseR: 'cheer', eyes: 'spark', mouth: 'grin' }) : feelT('happy', t, { poseR: 'point', poseL: 'down', lookX: 1 }));
    if (all >= 0) sparkle(128, 160, 50, t, 12, P.yl);
    const [bx, by, bw, bh] = S.win(212, 30, 252, 196, '牛马 · 多模态装备栏');
    const icons = [
      (cx, cy, on) => { rbox(cx - 10, cy - 8, 20, 16, on ? P.cream : P.greyd, P.ink); R(cx - 1, cy - 8, 2, 16, on ? P.red : P.grey); for (let k = 0; k < 3; k++) { R(cx - 7, cy - 4 + k * 4, 5, 1, P.grey); R(cx + 3, cy - 4 + k * 4, 5, 1, P.grey); } },
      (cx, cy, on) => { rbox(cx - 11, cy - 8, 22, 16, on ? '#FFE0B0' : P.greyd, P.ink); for (let k = 0; k < 14; k++) { const hh = Math.min(k, 13 - k); R(cx - 8 + k, cy + 6 - hh, 1, hh + 1, on ? P.violet : P.grey); } pellipse(cx + 5, cy - 3, 2, 2, on ? P.red : P.grey); },
      (cx, cy, on) => { for (let k = 0; k < 7; k++) { const hh = 3 + Math.round(Math.abs(Math.sin(k * 1.3 + (on ? t * 8 : 0))) * 9); R(cx - 10 + k * 3, Math.round(cy - hh / 2), 2, hh, on ? P.y : P.grey); } },
      (cx, cy, on) => { rbox(cx - 7, cy - 5, 14, 11, on ? P.y : P.greyd, P.ink); R(cx - 4, cy - 9, 2, 4, P.greyl); R(cx + 2, cy - 9, 2, 4, P.greyl); R(cx - 1, cy + 6, 2, 5, on ? P.ink2 : P.grey); },
    ];
    ['查资料', '认图片', '听语音', '接口'].forEach((lab, i) => {
      const sx = bx + 14 + (i % 2) * 120, sy = by + 10 + Math.floor(i / 2) * 74;
      S.slot(sx, sy, lab, ks[i], icons[i]);
      txt(ks[i] >= 1 ? '已装备' : '未装备', sx + 72, sy + 20, 6, ks[i] >= 1 ? P.redd : P.grey, { stroke: false });
      fx2Ring([sx + 20, sy + 20], 0, st[i], { r: 260, col: '255,226,150' });
    });
    S.pbar(bx + 14, by + bh - 24, bw - 28, 14, ks.reduce((a, b) => a + b, 0) / 4, { label: ks[3] >= 1 ? '全自动配齐 100%' : '配齐进度' });
    slam('多模态', t, '全自动配齐了', { at: [128, 74], size: 130 });
    burst('star', t, '全自动配齐了', { at: [128, 150], n: 30, speed: 800 });
    kick(all, 1.5);
  }, { res: W, in: { type: 'iris', dur: .45, x: 560, y: 600 }, grade: 'neon', bloom: .55, cam: K.push(250, 135, 1.0, 1.08) });

  // 19 哪怕老板拍张糊掉的白板照片，再甩条方言版本的长语音: the boss snaps the whiteboard on his phone; it lands in the
  // chat as a blur of blocks, then comes a 59 second voice note in dialect
  shot('哪怕老板拍张糊掉的白板照片', (lt, t) => {
    const snap = since(t, '糊掉的'), voice = since(t, '方言版本的长语音');
    osBg(t, { clock: '周日 23:52' });
    const [bx, by] = S.win(52, 32, 260, 196, '老板 · 私聊');   // starts at x 52 so the avatars stay in frame when the camera pushes in
    S.avatar(bx + 8, by + 8, 20, '老板');
    if (snap >= 0) { const k = Math.min(1, over(snap / .3)), w = Math.round(150 * k), h = Math.round(90 * k); if (w > 8) S.wbPhoto(bx + 34, by + 8, w, h, 0); }
    else S.say('（拍照中…）', bx + 34, by + 18, { size: 6 });
    if (voice >= 0) { S.avatar(bx + 8, by + 120, 20, '老板'); S.voiceMsg(bx + 34, by + 122, 170, { len: '59″', play: clamp(voice / 1.6), tag: '方言' }); }
    S.boss(404, 262, { t, mood: voice >= 0 ? 'shout' : 'smug', hold: 'phone', poseR: voice >= 0 ? 'mouth' : 'raise', poseL: 'hip', eyes: snap >= 0 && voice < 0 ? 'closed' : undefined });
    if (snap >= 0 && snap < .12) fx2Flash(.55);
    slam('糊掉的', t, '糊掉的', { at: [190, 196], size: 120, pal: 'cream', out: gap('糊掉的', '方言版本的长语音') });
    slam('方言长语音', t, '方言版本的长语音', { at: [190, 196], size: 110, pal: 'pink' });
    kick(snap, 1.5);
  }, { res: W, in: { type: 'dissolve', dur: .4 }, grade: 'warm', bloom: .45, cam: cam([[at('哪怕老板拍张糊掉的白板照片'), 250, 150, 1.12], [at('糊掉的'), 236, 130, 1.12], [at('方言版本的长语音'), 250, 150, 1.1]]) });

  // 20 我们这些牛马照样能识别，直接开始干活: a scan line sweeps the photo sharp, the dialect turns into text, and 黑哥 is
  // already typing
  shot('我们这些牛马照样能识别', (lt, t) => {
    const rec = since(t, '照样能识别'), go = since(t, '直接开始干活'), k = clamp(rec / .9);
    S.office(t, { coworkers: [[44, 0]] });
    S.hq(140, 222, go >= 0 ? feelT('determined', t, { ...typ(t, 16), eyes: 'determined' }) : feelT('thinking', t, { poseR: 'chin', poseL: 'down', lookX: 1 }));
    S.myDesk(140, t, { monitor: false, typing: go >= 0, cups: 2, w: 240, lamp: false });
    const [bx, by] = S.win(232, 26, 236, 192, '牛马 · 识别中');
    const px = bx + 8, py = by + 8, pw = 132, ph = 84, sy = Math.round(lerp(py, py + ph, k));
    S.wbPhoto(px, py, pw, ph, 1);
    if (k < 1) clipTo(px, sy, px + pw, py + ph, () => S.wbPhoto(px, py, pw, ph, 0));
    if (rec >= 0 && k < 1) { R(px - 2, sy, pw + 4, 2, P.y); glow(px + pw / 2, sy, 50, .45, '#FFD86A'); }
    txt(k >= 1 ? '识别完成' : rec >= 0 ? '识别中' : '待识别', px + pw + 44, py + 12, 6.5, k >= 1 ? P.redd : P.grey, { stroke: false });
    if (k >= 1) S.star5(px + pw + 44, py + 34, 9);
    S.voiceMsg(px, py + ph + 12, 120, { len: '59″', play: clamp(rec / 1), tag: '方言' });
    ['周一前把方案改完', '白板上的数都对上', '今晚先出个初版'].forEach((s, i) => { const n = Math.floor(clamp((rec - .3 - i * .3) / .35) * s.length); if (n > 0) txt(s.slice(0, n), px + 2, py + ph + 40 + i * 13, 6.5, P.ink2, { stroke: false, align: 'left' }); });
    if (go >= 0) fx2Stream('spark', t, { at: [132, 184], w: 420, h: 300, n: 22 });
    slam('照样能识别', t, '照样能识别', { at: [140, 70], size: 110, out: gap('照样能识别', '直接开始干活') });
    slam('直接开干', t, '直接开始干活', { at: [140, 70], size: 120, pal: 'red' });
    kick(go, 1.5);
  }, { res: W, in: { type: 'zoom', dur: .4, x: 1300, y: 420 }, grade: 'warm', bloom: .5, cam: K.push(240, 140, 1.02, 1.1) });

  // ---------- 自我迭代 ----------
  // 21 要是嫌不好用，都不用花钱升级算力: the upsell on the big screen (a graphics card, ¥99999) gets a red X; the boss is
  // delighted to keep his money
  shot('要是嫌不好用', (lt, t) => {
    const no = since(t, '升级算力');
    S.stage(t, { spot: 120, scr: (x, y, w, h) => {
      vgrad(x, x + w, y, y + h, [[0, '#160F30'], [h, '#2E1E50']]);
      txt('升级算力', x + w / 2, y + 18, 10, P.white);
      S.gpuCard(x + w / 2, y + 60, { t });
      S.priceTag(x + w / 2, y + 102, '¥99999', { size: 9 });
      if (no >= 0) bigX(x + w / 2, y + 74, 40, pop(no, .2));
    } });
    S.hq(118, 220, no >= 0 ? feelT('smug', t, { poseR: 'point', poseL: 'down', mouth: 'smirk' }) : feelT('nervous', t, { poseL: 'down', poseR: 'down' }));
    S.boss(380, 224, { t, mood: no >= 0 ? 'laugh' : 'think', poseL: no >= 0 ? 'up' : 'hip', poseR: no >= 0 ? 'up' : 'head', dy: no >= 0 ? -Math.abs(Math.sin(t * 10)) * 3 : 0 });
    if (no < 0) txt('？', 404, 116, 12, P.violetl);
    slam('不用花钱', t, '升级算力', { off: .15, at: [240, 190], size: 120 });
    burst('coin', t, '升级算力', { off: .15, at: [380, 92], n: 18, speed: 520 });   // a shower over his head, not out of it
    kick(no, 2.5);
  }, { res: W, in: { type: 'cut' }, grade: 'neon', bloom: .5, cam: cam([[at('要是嫌不好用'), 250, 132, 1.12], [at('升级算力'), 240, 112, 1.16], [ad(at('升级算力'), .6), 250, 124, 1.08]]) });

  // 22 开会敲打两句: in the meeting room the boss bops 黑哥 on the head with a rolled-up report, twice
  // (both stand in front of the table; the boss's raised right hand swings the roll from straight up onto the top of
  // 黑哥's head: paperAng .1 is up, 1.15 lands on the crown)
  shot('开会敲打两句', (lt, t) => {
    const h1 = lt - .32, h2 = lt - .74, hit = (h1 >= 0 && h1 < .12) || (h2 >= 0 && h2 < .12);
    const sw = h => h < -.1 ? 0 : h < 0 ? (h + .1) / .1 : h < .16 ? 1 : Math.max(0, 1 - (h - .16) / .14);
    S.meeting(t);
    under(196, () => { S.worker(90, 196, { i: 4, t, eyes: 'wide', arms: 'none' }); S.worker(420, 196, { i: 5, t, eyes: lt > .32 ? 'wide' : 'tired', arms: 'none', flip: true }); });
    S.hq(196, 250, feelT(lt > .32 ? 'dizzy' : 'nervous', t, { sq: hit ? .22 : 0, eyes: lt > .32 ? 'swirl' : 'normal', poseL: 'down', poseR: 'down' }));
    S.boss(260, 250, { t, flip: true, mood: 'angry', hold: 'paper', poseR: lt > .08 ? 'raise' : ['down', 'raise', lt / .08], paperAng: lerp(.1, 1.15, Math.max(sw(h1), sw(h2))), poseL: 'hip', flush: true });
    if (lt > .32) sparkle(200, 150, 24, t, 10, P.yl);
    for (const h of [h1, h2]) { fx2Ring([212, 160], 0, h, { r: 300, col: '255,236,190' }); kick(h, 2.2); }
    slam('敲打', t, '开会敲打两句', { off: .32, at: [370, 70], size: 140, pal: 'red' });
  }, { res: W, in: { type: 'whip', dur: .28 }, grade: 'warm', bloom: .45, cam: K.push(232, 150, 1.14, 1.26) });

  // 23 自己就会熬夜内卷迭代: a night of crunch in two seconds; the moon crosses the window, the clock spins, mugs pile
  // up and the version number climbs from v1 to v9
  shot('自己就会熬夜内卷迭代', (lt, t) => {
    const k = clamp(lt / 1.7), n = 1 + Math.floor(k * 8.99);
    S.office(t, { coworkers: CW, flicker: 1 });
    const mx = lerp(24, 456, k), my = 26 - Math.sin(k * Math.PI) * 6;
    glow(mx, my, 30, .22, '#C8C0FF'); pellipse(mx, my, 7, 7, '#F8E9C6'); pellipse(mx + 3, my - 2, 6, 6, '#120C26');
    S.clockFace(420, 177, 11, t * 40);
    rbox(60, 44, 70, 16, P.ink2, P.y); txt('快进 ×100', 95, 52.5, 6.5, P.y, { stroke: false });
    S.hq(240, 222, feelT('determined', t, { ...typ(t, 18), eyes: 'red', mouth: 'flat', emote: lt > .9 ? 'steam' : undefined, emoteK: 1 }));
    S.myDesk(240, t, { typing: true, cups: 3 + Math.floor(k * 9) });
    rbox(272, 116, 68, 16, P.ink2, P.y); txt('方案 v' + n, 306, 124.5, 7, P.y, { stroke: false });
    slam('内卷迭代', t, '熬夜内卷迭代', { at: [136, 78], size: 130 });
    burst('spark', t, '熬夜内卷迭代', { at: [306, 124], n: 20, speed: 500 });
  }, { res: W, in: { type: 'pixelate', dur: .4 }, grade: 'night', bloom: .5, cam: K.push(244, 140, 1.04, 1.16) });

  // 24 跟不上节奏的直接末位淘汰: a rhythm game; 黑哥 hits every beat, the coworker misses them and drops through a trapdoor
  shot('跟不上节奏的', (lt, t) => {
    const out = since(t, '末位淘汰'), beat = (t * 2.4) % 1;
    vgrad(0, PW, 0, 236, [[0, '#140A24'], [160, '#2A1440'], [236, '#1A0E26']]);
    for (let i = 0; i < 3; i++) glow(80 + i * 160, 70, 90, .1, i % 2 ? '#FF8C9A' : '#9A6AE8');
    const lanes = (x0, good) => {
      R(x0 - 2, 16, 108, 114, '#0E0818'); for (let l = 0; l <= 4; l++) R(x0 + l * 26, 16, 1, 114, '#3A2A5A');
      for (let i = 0; i < 10; i++) {
        const ln = Math.floor(hash(i + (good ? 3 : 11)) * 4), ph = (t * 1.2 + i / 10) % 1, ny = 16 + ph * 118;
        if (good && ny > 112) continue;
        if (ny < 130) rbox(x0 + ln * 26 + 3, Math.round(ny) - 4, 20, 7, [P.y, P.pink, P.violetl, P.orange][ln], P.ink);
      }
      R(x0, 112, 104, 3, good ? P.y : P.pink); if (good) glow(x0 + 52, 113, 50, .2 + .2 * (1 - beat), '#FFD86A');
      txt(good ? '完美' : '漏拍', x0 + 52, 100 - (1 - beat) * 3, good ? 8 + (1 - beat) * 2 : 8, good ? P.y : P.red);
      txt(good ? `连击 ${40 + Math.floor(t * 6) % 900}` : '连击 0', x0 + 52, 140, 6, good ? P.yl : P.grey, { stroke: false });
    };
    lanes(76, true); lanes(296, false);
    R(0, 236, PW, PH - 236, '#1A1026'); R(0, 236, PW, 1, '#5A3A6A');
    for (let x = 4, k = 0; x < PW; x += 16, k++) R(x, 240, 7, 1, (Math.floor(t * 9) - k + 700) % 7 < 2 ? P.y : '#4A2A18');
    S.hq(128, 236, feelT('cool', t, { eyes: 'shades', mouth: 'smirk', ...(beat < .5 ? { poseL: 'out', poseR: 'down' } : { poseL: 'down', poseR: 'out' }), dy: -Math.round((1 - beat) * .5) }));
    const fall = out < .12 ? 0 : (out - .12) ** 2 * 1400;
    if (out >= .1) R(326, 236, 40, 3, '#05030A');
    under(236, () => S.worker(346, 236 + fall, { i: 2, t, full: true, eyes: out >= 0 ? 'x' : 'wide', mouth: 'open', arms: 'up', sweat: true }));
    if (out >= 0 && out < .5) K.stamp('淘汰', 346, 166, out, 12);
    slam('末位淘汰', t, '末位淘汰', { at: [240, 176], size: 140, pal: 'red' });
    kick(out - .12, 2.5);
  }, { res: W, in: { type: 'glitch', dur: .35 }, grade: 'neon', bloom: .55, cam: cam([[at('跟不上节奏的'), 240, 135, 1.0], [at('末位淘汰'), 300, 150, 1.12]]) });

  // 25 老板只管张嘴要结果: the boss yells through a megaphone; the blast pushes 黑哥 back
  shot('老板只管张嘴要结果', (lt, t) => {
    const yell = since(t, '张嘴要结果'), on = yell >= 0;
    S.bossRoom(t, { banner: '只要结果' });
    const b = S.boss(338, 232, { t, flip: true, mood: on ? 'shout' : 'smug', hold: 'mega', poseR: on ? 'mouth' : 'hip', poseL: 'hip', flush: on });
    const push = on ? Math.min(1, yell * 3) : 0;
    S.hq(150, 228, on ? feelT('scared', t, { dx: -push * 1.5, rot: -.15 * push, poseL: 'out', poseR: 'out', eyes: 'squeeze', mouth: 'O' }) : feelT('neutral', t, { poseL: 'down', poseR: 'down' }));
    if (on) {
      const [mx, my] = [b.hand[0] - 22, b.hand[1]];
      for (let k = 0; k < 4; k++) fx2Ring([mx, my], 0, (yell - k * .18) % .72, { r: 760, flat: .8, col: '255,214,160' });
      fx2Streaks(t, 1, { dir: -1, speed: 3200 });
    }
    slam('要结果', t, '张嘴要结果', { at: [244, 64], size: 160, pal: 'red' });
    kick(yell, 3);
  }, { res: W, in: { type: 'flash', dur: .3 }, grade: 'fire', bloom: .5, cam: cam([[at('老板只管张嘴要结果'), 300, 150, 1.16], [at('张嘴要结果'), 250, 140, 1.1], [ad(at('张嘴要结果'), .5), 240, 136, 1.18]]) });

  // 26 怎么跑通全是咱牛马自己的事: 黑哥 sprints in a hamster wheel marked 跑通; the boss sips tea beside it
  shot('怎么跑通', (lt, t) => {
    const mine = since(t, '全是咱牛马自己的事'), sp = mine >= 0 ? 2.2 : 1.4;
    S.office(t, { coworkers: [[60, 0], [440, 3]] });
    S.wheel(200, 136, 60, -t * sp * 2.2);   // cam cy 146 at the start keeps the 跑通 plate above the subtitles
    S.hq(200, 192, feelT('determined', t, { view: 'side', walk: t * sp, eyes: 'determined', emote: 'sweat', emoteK: 1 }));
    rbox(176, 219, 48, 13, P.y, P.ink); txt('跑通', 200, 226, 7, P.ink2, { stroke: false });
    S.boss(372, 236, { t, mood: 'sip', hold: 'tea', poseR: 'tea', poseL: 'hip' });
    if (mine >= 0) S.bubble(316, 96, 92, 20, { text: '你自己想办法', tail: [360, 134], size: 7 });
    fx2Streaks(t, mine >= 0 ? .9 : .45, { dir: -1, speed: 2400 });
    slam('自己的事', t, '全是咱牛马自己的事', { at: [210, 56], size: 130 });
  }, { res: W, in: { type: 'slide', dur: .3 }, grade: 'warm', bloom: .45, cam: cam([[at('怎么跑通'), 200, 146, 1.2], [at('全是咱牛马自己的事'), 260, 140, 1.08]]) });

  // ---------- 零门槛 ----------
  // 27 用起来更是零门槛，老板连提示词都不用写: the threshold sinks flat to 0 on the ruler, the boss strolls over it; the
  // prompt box pops up empty and he flicks it away
  shot('用起来更是零门槛', (lt, t) => {
    const flat = clamp((lt - .3) / .35), nop = since(t, '老板连提示词都不用写'), gh = Math.round(40 * (1 - ease(flat)));
    S.bossRoom(t, { banner: false });
    rbox(136, 226 - gh, 208, gh + 6, '#8A5A3B', P.ink); R(137, 227 - gh, 206, 1, '#B07A50');
    if (gh > 12) txt('使用门槛', 240, 228 - gh / 2, 8, P.cream);
    const gx = 364; R(gx - 1, 180, 5, 48, P.ink); R(gx, 181, 3, 46, P.y); for (let i = 0; i <= 8; i++) R(gx + 3, 226 - i * 5, i % 4 ? 3 : 6, 1, P.ink2);
    const py = 226 - gh; R(gx - 9, py, 8, 1, P.red); pset(gx - 3, py - 1, P.red); pset(gx - 3, py + 1, P.red);
    txt('门槛高度', 408, 190, 6, P.yl); txt(String(gh), 408, 212, 14, gh > 0 ? P.cream : P.y);
    if (gh === 0) glow(408, 212, 22, .4, '#FFD86A');
    const bx = flat < 1 ? 110 : lerp(110, 262, ease(clamp((lt - .65) / .9)));
    S.boss(bx, 228 - (flat >= 1 ? Math.abs(Math.sin(lt * 10)) * 2 : 0), { t, mood: 'happy', poseL: 'hip', poseR: nop >= .4 ? 'out' : 'hip' });
    burst('dust', t, '用起来更是零门槛', { off: .5, at: [240, 226], n: 14, speed: 400 });
    if (nop >= 0) {
      const fly = nop < .5 ? 0 : (nop - .5) ** 2 * 1600;
      const [wx, wy, ww] = S.win(170 + fly, 40 - fly * .2, 200, 70, '请输入提示词', { occlude: true });   // flicked past the 优秀企业家 frame
      rbox(wx + 8, wy + 16, ww - 16, 22, P.white, P.greyd); if (Math.floor(t * 3) % 2) R(wx + 12, wy + 20, 1, 14, P.ink2);
      txt('（空）', wx + ww - 24, wy + 27, 6, P.grey, { stroke: false });
      rbox(wx + ww - 52, wy + 42, 44, 12, P.greyl, P.greyd); txt('发送', wx + ww - 30, wy + 48, 5.5, P.grey, { stroke: false });
    }
    slam('零门槛', t, '用起来更是零门槛', { off: .55, at: [240, 88], size: 150, out: gap('用起来更是零门槛', '老板连提示词都不用写') - .3 });   // fully gone when the next slam lands in the same spot
    slam('提示词？不用写', t, '老板连提示词都不用写', { off: .55, at: [240, 88], size: 104, pal: 'cream' });   // above the boss's head, never over his face
    kick(lt - .65, 1.5);
  }, { res: W, in: { type: 'wipe', dur: .4 }, grade: 'warm', bloom: .45, cam: cam([[at('用起来更是零门槛'), 240, 170, 1.24], [ad(at('用起来更是零门槛'), .7), 240, 160, 1.12], [at('老板连提示词都不用写'), 250, 128, 1.08]]) });

  // 28 脑子里想到啥就给牛马丢啥: ideas bubble out of the boss's head and fly at 黑哥 one after another; the pile grows
  shot('脑子里想到啥就给牛马丢啥', (lt, t) => {
    const toss = since(t, '就给牛马丢啥');
    S.bossRoom(t, { banner: false });
    S.boss(364, 232, { t, mood: 'happy', poseR: toss >= 0 && Math.floor(toss * 6) % 2 ? 'point' : 'out', poseL: 'hip' });
    S.thought(316, 34, 100, 58, { from: [362, 128] });
    for (let i = 0; i < 3; i++) S.fileIcon(KINDS[(i + Math.floor(lt * 5)) % 8], 342 + i * 24, 63, { s: .9 });
    const caught = [];
    if (toss >= 0) for (let i = 0; i < 8; i++) { const u = (toss - i * .13) / .42; if (u <= 0) continue; if (u >= 1) { caught.push(i); continue; } S.fileIcon(KINDS[i], lerp(330, 132, u), lerp(80, 118 - caught.length * 11, u) - Math.sin(u * Math.PI) * 46, { s: 1.1 }); }
    S.hq(132, 230, feelT(caught.length > 3 ? 'nervous' : 'neutral', t, { poseL: caught.length ? 'cheer' : 'down', poseR: caught.length ? 'cheer' : 'down', emote: caught.length > 3 ? 'sweat' : undefined, emoteK: 1 }));
    caught.forEach((i, j) => S.fileIcon(KINDS[i], 132 + (j % 2 ? 5 : -5), 128 - j * 11, { s: 1.1 }));
    slam('想到啥丢啥', t, '就给牛马丢啥', { at: [250, 186], size: 112 });
    kick(toss, 1.2);
  }, { res: W, in: { type: 'cut' }, grade: 'warm', bloom: .45, cam: cam([[at('脑子里想到啥就给牛马丢啥'), 330, 120, 1.2], [at('就给牛马丢啥'), 240, 130, 1.06]]) });

  // 29 乱七八糟的表格、改了八遍的方案，尽管往对话框里硬塞: files land in the chat box; then the boss's hand rams in a
  // whole pile and the window bulges
  shot('乱七八糟的表格', (lt, t) => {
    const a = lt - .2, b = since(t, '改了八遍的方案'), c = since(t, '尽管往对话框里硬塞'), bul = c >= 0 ? Math.round(Math.abs(Math.sin(c * 14)) * Math.min(1, c * 2) * 5) : 0;
    osBg(t, { clock: '周一 09:00' });
    const [bx, by, bw, bh] = S.win(70 - bul, 30 - bul, 340 + bul * 2, 180 + bul * 2, '牛马 · 对话框');   // short enough that the input row stays above the subtitles
    const chip = (y, kind, name, k) => { if (k <= 0) return; const x = bx + 34 + (1 - Math.min(1, over(k / .25))) * 60; S.avatar(bx + 8, y - 8, 18, '老板'); rbox(x, y - 10, 170, 22, P.white, P.ink); S.fileIcon(kind, x + 12, y + 1, { s: .9 }); txt(name, x + 26, y + 1.5, 6, P.ink2, { stroke: false, align: 'left' }); };
    chip(by + 22, 'xlsx', '表格_乱七八糟_最新.xlsx', a);
    chip(by + 54, 'pptx', '方案_改了八遍_v8_最终版.pptx', b);
    if (c >= 0) { S.avatar(bx + 8, by + 78, 18, '老板'); rbox(bx + 34, by + 78, 120, 18, P.y, P.ink); txt(`又塞了 ${Math.min(99, 3 + Math.floor(c * 30))} 个文件`, bx + 94, by + 87.5, 6, P.ink2, { stroke: false }); }
    const iy = by + bh - 34;
    rbox(bx + 8, iy, bw - 16, 26, P.paper, P.greyd);
    if (c >= 0) for (let i = 0; i < 14; i++) S.fileIcon(KINDS[i % 8], bx + 30 + (i * 23) % (bw - 60), iy + 10 - (i % 3) * 5 - Math.round(Math.abs(Math.sin(c * 14 + i)) * 2), { s: .85 });
    else txt('输入消息', bx + 40, iy + 13.5, 6, P.grey, { stroke: false });
    if (c >= 0) S.bigHand(300, iy - 28 + Math.round(Math.abs(Math.sin(c * 7)) * 10), { grip: true });
    slam('硬塞', t, '尽管往对话框里硬塞', { at: [404, 96], size: 170, pal: 'red' });
    if (c >= 0) kick((c % .45), 1.6, .2);
  }, { res: W, in: { type: 'iris', dur: .4, x: 960, y: 540 }, grade: 'dream', bloom: .45, cam: cam([[at('乱七八糟的表格'), 250, 96, 1.2], [at('改了八遍的方案'), 244, 110, 1.16], [at('尽管往对话框里硬塞'), 240, 140, 1.04]]) });   // pushed in, the taskbar's 牛马 OS sits wholly off the left edge and the clock wholly inside

  // 30 既不挑文件格式，也不会提示上下文超限: every format gets a tick; the context meter runs past 100% and out of the
  // window, and no warning ever pops
  shot('既不挑文件格式', (lt, t) => {
    const ov = since(t, '上下文超限');
    osBg(t);
    const [bx, by, bw, bh] = S.win(36, 30, 304, 196, '牛马 · 支持格式');
    KINDS.forEach((kd, i) => { const s0 = lt - .15 - i * .09; S.fileIcon(kd, bx + 34 + (i % 4) * 72, by + 30 + Math.floor(i / 4) * 54, { s: 1.6, check: s0 > 0 }); fx2Ring([bx + 34 + (i % 4) * 72, by + 30 + Math.floor(i / 4) * 54], 0, s0, { r: 140, life: .35 }); });
    const m = ov >= 0 ? 1 + clamp(ov / 1) * 2 : clamp(lt / 1.6) * .9, mw = bw - 40, mx = bx + 20, my = by + bh - 46;
    rbox(mx, my, mw, 14, P.ink2, P.ink); R(mx + 2, my + 2, Math.round((mw - 4) * Math.min(1, m)), 10, m > 1 ? P.red : P.y);
    if (m > 1) { const o2 = Math.round(150 * (m - 1) / 2); R(mx + mw - 2, my + 2, o2, 10, P.red); R(mx + mw - 2, my + 2, o2, 1, P.pink); }
    txt(`上下文 ${Math.round(m * 100)}%`, mx + mw / 2, my + 7.5, 6.5, P.white, { stroke: false });
    txt('超限提示：无', mx + mw / 2, my + 24, 6.5, P.grey, { stroke: false });
    S.hq(412, 236, feelT(ov >= 0 ? 'nervous' : 'happy', t, { emote: ov >= 0 ? 'sweat' : undefined, emoteK: 1, poseL: 'down', poseR: ov >= 0 ? 'down' : 'wave' }));
    slam('不挑格式', t, '既不挑文件格式', { off: .3, at: [388, 100], size: 110, out: gap('既不挑文件格式', '上下文超限') - .3 });   // over 黑哥's head, clear of the icon grid; gone as 上下文超限 starts
    slam('超限也不提示', t, '上下文超限', { at: [188, 157], size: 100, pal: 'red' });   // in the gap between the grid and the meter
    kick(ov, 1.5);
  }, { res: W, in: { type: 'cut' }, grade: 'dream', bloom: .45, cam: cam([[at('既不挑文件格式'), 230, 130, 1.1], [at('上下文超限'), 260, 160, 1.1]]) });
})();
