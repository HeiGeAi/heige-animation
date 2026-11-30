// scenes/openai.js: V065「OpenAI 服软了，额度翻倍」(Blake 本人录音 2026-10-30), a 3:4 (1080×1440) film in the block world (voxel.js).
// Six little stations in one plaza (cafe, quota tower, comment wall, Tibo's calendar, the tier pedestals, home), the camera cuts
// between them on the script's own words. Real-world material: Tibo's two X posts (openai_img.js), laid into a game window.
// Anti-moiré like V058: VX.setMip, the soft block set, big blocks, few of them.
//   node render.mjs --page=pixel.html --loop=pxOpenai --stills=3,9.2 --out=out/x
(() => {
  const { B } = VX;
  const G = 12, W = 1080, H = 1440;
  const clamp01 = v => Math.max(0, Math.min(1, v)), sm = v => { v = clamp01(v); return v * v * (3 - 2 * v); };
  const seg01 = (t, a, b) => clamp01((t - a) / (b - a)), lerp = (a, b, k) => a + (b - a) * k;
  const hh = (a, b = 0) => { const v = Math.sin(a * 91.3 + b * 47.7 + 13.1) * 43758.5453; return v - Math.floor(v); };
  const DD = window.OPENAI_DATA;
  const SFX = window.OPENAI_SFX = [];
  const sfx = (t, name, db = -12) => SFX.push([+t.toFixed(3), name, db]);
  const VXE = [];
  let BUILT = false;
  const IMG = {};
  for (const [k, src] of Object.entries(window.OPENAI_IMG || {})) { const im = document.createElement('img'); im.src = src; im.style.display = 'none'; document.body.appendChild(im); IMG[k] = im; }

  // ---- timing: F(phrase, nth) finds a phrase of the script (no spaces or punctuation) and returns the line and the time of its first character
  const ALLW = DD.lines.map(l => l.w);
  function F(sub, nth = 0) { let n = 0; for (let i = 0; i < ALLW.length; i++) { let from = 0, k; while ((k = ALLW[i].indexOf(sub, from)) >= 0) { if (n === nth) return { i, t: DD.lines[i].t[[...ALLW[i].slice(0, k)].length] }; n++; from = k + 1; } } console.warn('F miss', sub, nth); return { i: 0, t: 0 }; }
  const P = (s, n) => F(s, n).t, LS = (s, n) => DD.lines[F(s, n).i].s, LE = (s, n) => DD.lines[F(s, n).i].e;
  const A = (s, n) => LS(s, n) - .3;
  const END = DD.len;

  // ======================================================================================= the world
  // stations (x, z of each centre): cafe, quota tower, comment wall in the front row; calendar, tiers, home in the back row
  const CAFE = { x: 80, z: 60 }, QT = { x: 110, z: 60 }, CMT = { x: 140, z: 60 }, CAL = { x: 80, z: 100 }, TIER = { x: 110, z: 100 }, HOME = { x: 140, z: 100 };
  const PLAZA = { x0: 62, x1: 158, z0: 36, z1: 122 };
  const TCOL = [{ x: 101, name: 'Pro 100', a: 3, b: 6 }, { x: 105, name: 'Pro 200', a: 5, b: 10 }, { x: 109, name: 'Pro 500', a: 7, b: 14 }, { x: 113, name: 'Plus', a: 1, b: 1 }];
  const T_DOUBLE = P('Pro100和Pro500') + .35, T_RETURN = P('又还回来一部分') - .9;     // when the columns grow
  const T_CUT = P('砍了一半') + .1, DAYT = i => lerp(P('每天发一条'), P('连着发了25天') + .6, i / 24);
  const TOPQ = 10;                                           // quota tower height (blocks)
  function buildWorld() {
    VX.reset(); VX.setMip(1.5);
    const rectD = (x, z) => Math.hypot(Math.max(PLAZA.x0 - x, 0, x - PLAZA.x1), Math.max(PLAZA.z0 - z, 0, z - PLAZA.z1));
    for (let x = 0; x < VX.SX; x++) for (let z = 0; z < VX.SZ; z++) {
      const far = clamp01((rectD(x, z) - 2) / 26);
      const n = 3 * Math.sin(x * .06 + .4) + 2.6 * Math.cos(z * .05 + 1.1) + 4 * Math.max(0, Math.sin(x * .045 + z * .03));
      const h = Math.min(30, G + Math.round(Math.max(0, n + 2) * far * 1.6));
      for (let y = 0; y <= h; y++) VX.set(x, y, z, y === 0 ? B.bedrock : y === h && y > G ? B.terra : y < G ? B.stoneSoft : (far > 0 ? B.stoneSoft : B.floorSoft));
    }
    const post = (x, z) => { VX.set(x, G + 1, z, B.log); VX.set(x, G + 2, z, B.lamp); };
    // cafe: a plank counter, a sign wall behind it, two lamp posts
    VX.fill(CAFE.x - 5, G + 1, CAFE.z - 2, CAFE.x + 5, G + 1, CAFE.z - 2, B.plankSoft);
    VX.fill(CAFE.x - 5, G + 2, CAFE.z - 5, CAFE.x + 5, G + 6, CAFE.z - 5, B.sign); post(CAFE.x - 6, CAFE.z - 1); post(CAFE.x + 6, CAFE.z - 1);
    // quota tower: gold blocks, a base slab, the price sign
    VX.fill(QT.x - 2, G + 1, QT.z - 2, QT.x + 2, G + 1, QT.z + 1, B.stoneSoft); VX.fill(QT.x - 1, G + 2, QT.z - 1, QT.x, G + 1 + TOPQ, QT.z, B.goldblk);
    VX.fill(QT.x - 6, G + 2, QT.z, QT.x - 4, G + 3, QT.z, B.sign); post(QT.x + 5, QT.z + 3);
    // comment wall: a wall of sign blocks
    VX.fill(CMT.x - 7, G + 1, CMT.z - 4, CMT.x + 7, G + 9, CMT.z - 4, B.sign); post(CMT.x - 8, CMT.z); post(CMT.x + 8, CMT.z);
    // calendar: 5 × 5 days, each a 2 × 2 patch of soft stone (they light up as edits)
    for (let i = 0; i < 25; i++) { const c = i % 5, r = Math.floor(i / 5), x = CAL.x - 5 + c * 2, y = G + 11 - r * 2;
      VX.fill(x, y, CAL.z - 4, x + 1, y + 1, CAL.z - 4, B.box); VXE.push([DAYT(i), x, y, CAL.z - 4, 'goldblk'], [DAYT(i), x + 1, y, CAL.z - 4, 'goldblk'], [DAYT(i), x, y + 1, CAL.z - 4, 'goldblk'], [DAYT(i), x + 1, y + 1, CAL.z - 4, 'goldblk']); }
    post(CAL.x - 8, CAL.z); post(CAL.x + 7, CAL.z);
    // tier pedestals: a slab, then gold columns; the new blocks arrive as bright lamps
    VX.fill(TIER.x - 11, G + 1, TIER.z - 3, TIER.x + 5, G + 1, TIER.z - 1, B.stoneSoft);
    TCOL.forEach((c, k) => {
      VX.fill(c.x, G + 2, TIER.z - 2, c.x + 1, G + 1 + c.a, TIER.z - 1, B.goldblk);
      for (let h = c.a; h < c.b; h++) { const t = k === 1 ? T_RETURN + (h - c.a) * .14 : T_DOUBLE + (h - c.a) * .12 + (k === 2 ? .25 : 0); for (const [dx, dz] of [[0, 0], [1, 0], [0, 1], [1, 1]]) VXE.push([t, c.x + dx, G + 2 + h, TIER.z - 2 + dz, 'goldblk']); } });
    post(TIER.x - 12, TIER.z + 1); post(TIER.x + 6, TIER.z + 1);
    // home: a pile of angry signs (they turn to gold at the end), lamp posts
    VX.fill(HOME.x - 5, G + 1, HOME.z + 3, HOME.x - 3, G + 3, HOME.z + 4, B.sign); post(HOME.x - 8, HOME.z + 2); post(HOME.x + 8, HOME.z + 2);
    for (let x = HOME.x - 5; x <= HOME.x - 3; x++) for (let y = G + 1; y <= G + 3; y++) for (let z = HOME.z + 3; z <= HOME.z + 4; z++) VXE.push([P('换回额度翻倍') + (x - HOME.x + 5) * .1 + (y - G) * .08, x, y, z, 'goldblk']);
    VX.set(TIER.x + 5, G + 1, TIER.z + 6, B.plankSoft); VX.set(TIER.x + 3, G + 1, TIER.z + 6, B.plankSoft);   // the stools
    for (let x = 0; x < VX.SX; x++) for (let y = 1; y < VX.SY; y++) for (let z = 0; z < VX.SZ; z++) if (VX.get(x, y, z) === B.lamp) LAMPS.push([x, y, z]);
    // quota: the top half of the tower breaks away
    for (let h = TOPQ; h > TOPQ / 2; h--) for (const [dx, dz] of [[-1, -1], [0, -1], [-1, 0], [0, 0]]) VXE.push([T_CUT + (TOPQ - h) * .17, QT.x + dx, G + 1 + h, QT.z + dz, null]);
    for (const [t, x, y, z, nm] of VXE) VX.edit(t, x, y, z, nm ? B[nm] : 0);
    BUILT = true;
  }
  const LAMPS = [];

  // ======================================================================================= sprites
  const hgImg = o => VX.capture((x, y) => heigePx(x, y, { ...o, noShadow: true }));
  function heige(x, y, z, o = {}, ex = {}) { VX.sprite(hgImg(o), x, y, z); VX.shadow(x, y, z, .42); if (ex.tag) TAGS.push([x, y + 2.05, z, ex.tag, ex.tagCol]); }
  const cupImg = (w, h, hot) => VX.capture((X, Y) => { const s = new Spr(); const c1 = hot ? '#FFD34E' : '#F2E6C8', c2 = hot ? '#C8932E' : '#C8B488';
    s.rect(-w / 2, -h, w, h, c1).rect(w / 2 - 4, -h, 4, h, c2).rect(-w / 2 - 2, -h, w + 4, 4, '#3A2414').rect(-w / 2, -h * .62, w, 5, '#B23A3A'); s.outline('#2A1A10'); s.draw(X, Y); }, 70, 70, 35, 66);
  const CUPS = { s: cupImg(16, 20), m: cupImg(22, 28), l: cupImg(28, 38), gold: cupImg(16, 20, true) };
  const tiboImg = (mood = 0) => VX.capture((X, Y) => { const s = new Spr(), SK = '#E0B48C', D = '#2A1A14';
    s.rect(-14, -54, 28, 54, '#3E5AA8').rect(6, -54, 8, 54, '#2E4686').rect(-16, -44, 32, 10, '#2E4686').rect(-6, -43, 12, 8, SK);
    s.rect(-12, -92, 24, 36, SK).rect(6, -92, 6, 36, '#C8946A').rect(-12, -92, 24, 8, '#3A2A1E');
    const ey = -77; s.rect(-9, ey, 5, 4, '#FFFFFF').rect(3, ey, 5, 4, '#FFFFFF').rect(-6, ey, 2, 4, '#2A2A3A').rect(3, ey, 2, 4, '#2A2A3A');
    if (mood) s.rect(-5, -63, 11, 2, '#5A2E20'); else s.rect(-4, -62, 9, 1, '#5A2E20');
    s.outline('#16161E'); s.draw(X, Y); }, 70, 120, 35, 112);
  const TIBO = [tiboImg(0), tiboImg(1)];
  const bucketImg = VX.capture((X, Y) => { const s = new Spr(); s.rect(-8, -12, 16, 12, '#E8E4DC').rect(-8, -12, 4, 12, '#C8323C').rect(0, -12, 4, 12, '#C8323C').rect(-8, -17, 16, 5, '#FFE9A8'); s.outline('#3A2414'); s.draw(X, Y); }, 30, 30, 15, 27);
  const crossImg = VX.capture((X, Y) => { const s = new Spr(); for (let i = 0; i < 20; i++) { s.rect(-10 + i, -20 + i, 3, 3, '#E83A44'); s.rect(9 - i, -20 + i, 3, 3, '#E83A44'); } s.draw(X, Y); }, 40, 40, 20, 38);
  const qImg = VX.capture((X, Y) => { const s = new Spr(), c = '#FF6A5A'; s.rect(-5, -24, 10, 4, c).rect(3, -20, 4, 8, c).rect(-1, -12, 6, 4, c).rect(-1, -4, 5, 4, c); s.outline('#3A0E10'); s.draw(X, Y); }, 40, 40, 20, 38);

  // ======================================================================================= camera and shots
  const cr = (p0, p1, p2, p3, u) => { const u2 = u * u, u3 = u2 * u; return .5 * (2 * p1 + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u2 + (-p0 + 3 * p1 - 3 * p2 + p3) * u3); };
  function along(keys, t) {
    if (keys.length === 1) return { p: [...keys[0][1]], q: [...keys[0][2]], fov: keys[0][3] };
    let i = 0; while (i < keys.length - 2 && t >= keys[i + 1][0]) i++;
    let k1 = keys[i], k2 = keys[i + 1], k0 = keys[Math.max(0, i - 1)], k3 = keys[Math.min(keys.length - 1, i + 2)];
    if (k2[0] - k1[0] < .15) return { p: [...k1[1]], q: [...k1[2]], fov: k1[3] };
    if (k1[0] - k0[0] < .15) k0 = k1; if (k3[0] - k2[0] < .15) k3 = k2;
    const u = sm(seg01(t, k1[0], k2[0])) * .35 + seg01(t, k1[0], k2[0]) * .65;
    const v = (a, b) => cr(k0[a][b], k1[a][b], k2[a][b], k3[a][b], u);
    return { p: [v(1, 0), v(1, 1), v(1, 2)], q: [v(2, 0), v(2, 1), v(2, 2)], fov: k1[3] + (k2[3] - k1[3]) * sm(u) };
  }
  const look = (p, q) => { const dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2]; return { yaw: Math.atan2(dx, -dz), pitch: Math.atan2(dy, Math.hypot(dx, dz)) }; };
  const K = (t, p, q, f = 52) => [t, p, q, f];
  const TAGS = [], LBLS = [];
  const label = (x, y, z, txt, size, col, t, t0, t1 = 1e9) => { if (t >= t0 && t < t1) LBLS.push([x, y, z, txt, size, col, t - t0, t1 - t]); };
  const S = window.OPENAI_SHOTS = [];
  const shot = (t0, t1, o) => { S.push({ t0, t1, ...o }); if (t0 > .1 && !o.noWhoosh) sfx(t0 - .12, 'whoosh', -15); };
  const NIGHTK = t => lerp(.34, .16, seg01(t, 0, 58));
  const burst = (t, t0, x, y, z, col, n = 18) => { const a = t - t0; if (a < 0 || a > .9) return; for (let i = 0; i < n; i++) {
    const vx = (hh(i, t0) - .5) * 4, vz = (hh(i, t0 + 1) - .5) * 4, vy = 2 + hh(i, t0 + 2) * 3;
    VX.pt(x + vx * a, y + vy * a - 9 * a * a, z + vz * a, .09 + .05 * hh(i), col.map(c => c * (.75 + .3 * hh(i, 9)))); } };
  function firework(x, y, z, a) { for (const [k, off] of [[0, 0], [1, .35]]) { const b = a - off; if (b < 0 || b > 1.2) continue; for (let i = 0; i < 26; i++) { const th = i / 26 * Math.PI * 2, ph = hh(i, k) * 2 - 1, r = b * 2.2; VX.pt(x + Math.cos(th) * r * .8, y + 1 + ph * r * .7 - b * b, z + Math.sin(th) * r * .5, .07, [[255, 210, 90], [255, 120, 160], [180, 140, 255]][(i + k) % 3], true); } } }

  // ---------------------------------------------------------------- 1 · hook: OpenAI 服软了，你的 GPT 价值翻倍
  const HG = { x: HOME.x, z: HOME.z + 6 };
  const T_WIN = P('价值翻倍');
  shot(0, A('大家还记不记得'), { day: NIGHTK, fog: [30, 90], noWhoosh: true, kicks: [[T_WIN, 1.2]],
    keys: [K(0, [HG.x + 1.4, G + 3.0, HG.z + 7], [HG.x, G + 2.7, HG.z], 50), K(A('大家还记不记得'), [HG.x - .4, G + 2.9, HG.z + 5.2], [HG.x, G + 2.8, HG.z], 44)],
    act: t => { heige(HG.x, G + 1, HG.z, { ...emotions(t, [[0, 'smug'], [P('服软了'), 'surprised'], [T_WIN, 'excited']]), view: 'front' }); if (t > T_WIN && t < T_WIN + .9) burst(t, T_WIN, HG.x, G + 3, HG.z, [255, 214, 90], 22); },
    ui: (c, t) => { slam(c, t, .1, T_WIN - .1, 'OpenAI 服软了', '#FFFFFF', 112, 330); slam(c, t, T_WIN - .05, A('大家还记不记得') + .1, '价值翻倍！', '#FFD34E', 150, 330); } });
  sfx(.12, 'hit', -8); sfx(T_WIN, 'levelup', -9);

  // ---------------------------------------------------------------- 2 · cafe: 没有小杯，最小的那杯，叫中杯
  const NOS = P('没有小杯'), MID = P('叫中杯'), CLIP0 = 4.35, CLIP1 = 9.15;
  shot(A('大家还记不记得'), A('OpenAI最近'), { day: NIGHTK, fog: [30, 90],
    keys: [K(A('大家还记不记得'), [CAFE.x + 2.5, G + 3.6, CAFE.z + 9], [CAFE.x + .2, G + 3.7, CAFE.z - 2], 56), K(MID, [CAFE.x + .6, G + 3.2, CAFE.z + 7.6], [CAFE.x + .2, G + 3.4, CAFE.z - 2], 52), K(A('OpenAI最近'), [CAFE.x + .6, G + 3.2, CAFE.z + 7.4], [CAFE.x + .2, G + 3.4, CAFE.z - 2], 50)],
    act: t => { heige(CAFE.x + 3.3, G + 1, CAFE.z + 1.0, { ...emotions(t, [[0, 'happy'], [NOS, 'confused'], [MID, 'sad']]), view: 'q' });
      const y = G + 2, z = CAFE.z - 2;
      VX.sprite(CUPS.s, CAFE.x - 3.2, y, z, { k: 1.75 / 87 * 2.6 }); VX.sprite(t > MID ? CUPS.gold : CUPS.m, CAFE.x - 1, y, z, { k: 1.75 / 87 * 2.6 }); VX.sprite(CUPS.l, CAFE.x + 1.2, y, z, { k: 1.75 / 87 * 2.6 });
      if (t > NOS) VX.sprite(crossImg, CAFE.x - 3.2, y + .1, z + .3, { k: 1.75 / 87 * 3 });
      label(CAFE.x - 3.2, y + 1.9, z, '小杯', .5, t > NOS ? '#FF6A5A' : '#F2E6C8', t, A('大家还记不记得')); label(CAFE.x - 1, y + 2.3, z, '中杯', .5, t > MID ? '#FFD34E' : '#F2E6C8', t, A('大家还记不记得')); label(CAFE.x + 1.2, y + 2.9, z, '大杯', .5, '#F2E6C8', t, A('大家还记不记得')); },
    ui: (c, t) => { clipWin(c, t, CLIP0, CLIP1, '老罗的名场面 · 微电影《幸福59厘米之小马》2011', '片段仅作评论引用，原片声音已静音'); if (t > NOS) slam(c, t, NOS, MID - .1, '没有小杯', '#FF6A5A', 96, 930); if (t > MID) slam(c, t, MID, A('OpenAI最近') + .1, '最小的叫中杯', '#FFD34E', 84, 930); } });
  sfx(NOS, 'break_glass', -10); sfx(MID, 'ding', -9);

  // ---------------------------------------------------------------- 3 · quota: 九月底砍了一半，钱一分没少，能用的量少了一半，官方管这个叫调整
  const T9 = P('九月底'), T200 = P('200美元'), MONEY = P('钱一分没少'), HALF = P('能用的量少了一半'), ADJ = P('官方管这个叫调整');
  const qCam = (t0, t1) => [K(t0, [QT.x + 1.6, G + 8.2, QT.z + 13], [QT.x - .5, G + 7.4, QT.z - .5], 54), K(t1, [QT.x + 2.4, G + 8.4, QT.z + 11], [QT.x - .5, G + 7.4, QT.z - .5], 52)];
  shot(A('OpenAI最近'), T_CUT - .15, { day: NIGHTK, fog: [30, 100], keys: qCam(A('OpenAI最近'), T_CUT),
    act: t => { heige(QT.x + 4.2, G + 1, QT.z + 5, { ...emotions(t, [[0, 'neutral'], [T200, 'worried'], [T_CUT - .3, 'scared']]), view: 'q' }); label(QT.x - 5, G + 5.6, QT.z + 1, '$200 一个月', .5, '#FFD34E', t, T9 - .3); label(QT.x - .5, G + 12.8, QT.z + .5, 'OpenAI 会员额度', .5, '#FFFFFF', t, A('OpenAI最近') + .2); },
    ui: (c, t) => { shotPanel(c, t, T9 - .1, T_CUT - .15, 'sep29', '9 月 29 日 · Tibo 的帖子（机翻）', [[8, 300, 150, 32, '', T9 + .3], [10, 356, 580, 44, '', T200 + .4]]); } });
  shot(T_CUT - .15, A('结果评论区'), { day: NIGHTK, fog: [30, 100], kicks: [[T_CUT, 1.4], [T_CUT + .5, .8]],
    keys: [K(T_CUT - .15, [QT.x + 1.6, G + 8.2, QT.z + 13], [QT.x - .5, G + 7.4, QT.z - .5], 54), K(HALF, [QT.x + 3.6, G + 8.6, QT.z + 10.4], [QT.x - .5, G + 6.4, QT.z - .5], 52), K(A('结果评论区'), [QT.x + 3.2, G + 8.2, QT.z + 11], [QT.x - .5, G + 6.4, QT.z - .5], 52)],
    act: t => { heige(QT.x + 4.2, G + 1, QT.z + 5, { ...emotions(t, [[0, 'scared'], [MONEY, 'angry'], [ADJ, 'smug']]), view: 'q' }); for (let i = 0; i < 5; i++) burst(t, T_CUT + i * .17, QT.x - .5 + (i % 2) - .5, G + 1 + TOPQ - i, QT.z - .5, [255, 214, 90], 8);
      label(QT.x - 5, G + 5.6, QT.z + 1, '$200 一个月', .5, '#FFD34E', t, T9 - .3); if (t > MONEY) label(QT.x - 5, G + 4.2, QT.z + 1, '一分没少', .5, '#FFFFFF', t, MONEY); },
    ui: (c, t) => { if (t > T_CUT) levelUI(c, t, '额度', lerp(1, .5, sm(seg01(t, T_CUT, T_CUT + .9)))); slam(c, t, T_CUT, MONEY - .1, '额度砍半', '#FF6A5A', 140, 360); if (t > HALF) tagUI(c, '能用的量 −50%', fadeIO(t, HALF, ADJ, .2)); if (t > ADJ) stamp(c, t, ADJ, '官方：调整', 600);
      quoteCard(c, t, MONEY - .1, A('结果评论区') - .15, { head: 'Tibo 原帖 · 9 月 29 日', en: '…it will net out at half the dollar in API spend compared to the old Pro $200 plan.', zh: '按美元 API 花费算，只有旧版 Pro 200 的一半。', src: '来源：Tibo 在 X 的原帖，智东西 10 月 30 日转引' }); } });
  sfx(T_CUT, 'boom', -9); for (let i = 0; i < 5; i++) sfx(T_CUT + i * .17, 'break_stone', -11); sfx(MONEY, 'thud', -10); sfx(ADJ, 'hit', -8);

  // ---------------------------------------------------------------- 4 · comments: 结果评论区直接炸了，七千多条回复，没找到一句夸它的
  const BOOM = P('评论区直接炸了'), N7K = P('七千多条回复'), NOPR = P('没找到一句夸它的');
  shot(A('结果评论区'), A('然后Codex'), { day: NIGHTK, fog: [30, 90], kicks: [[BOOM, 1.6], [NOPR, .8]],
    keys: [K(A('结果评论区'), [CMT.x + 1, G + 4.6, CMT.z + 12], [CMT.x, G + 4.6, CMT.z - 2], 54), K(N7K, [CMT.x, G + 3.6, CMT.z + 9.4], [CMT.x, G + 3.2, CMT.z - 2], 52), K(A('然后Codex'), [CMT.x, G + 3.4, CMT.z + 8.4], [CMT.x, G + 3.0, CMT.z - 2], 50)],
    act: t => { heige(CMT.x, G + 1, CMT.z + 3.6, { ...emotions(t, [[0, 'surprised'], [N7K, 'dizzy'], [NOPR, 'sad']]), view: 'front' });
      for (let i = 0; i < 26; i++) { const a = (t - BOOM - i * .09); if (a < 0 || a > 2.4) continue; const x = CMT.x - 6 + hh(i, 4) * 12, y = G + 2 + a * 2.2 + hh(i, 5) * 3; VX.sprite(qImg, x, y, CMT.z - 3.2 + hh(i, 6), { k: 1.75 / 87 * 2.4 }); }
      if (t > BOOM && t < BOOM + .9) burst(t, BOOM, CMT.x, G + 5, CMT.z - 3, [255, 106, 90], 24); },
    ui: (c, t) => { if (t > BOOM) tagUI(c, '画面为示意', fadeIO(t, BOOM, A('然后Codex'), .2)); if (t > N7K) counterUI(c, t, N7K, '回复', 7000); if (t > NOPR) slam(c, t, NOPR, A('然后Codex') + .1, '夸它的：0 条', '#FF6A5A', 110, 360); } });
  sfx(BOOM, 'boom', -10); sfx(BOOM + .1, 'alarm', -14); for (let i = 0; i < 6; i++) sfx(N7K + i * .25, 'chat', -14); sfx(NOPR, 'sad', -10);

  // ---------------------------------------------------------------- 5 · Tibo 打卡 25 天
  const T_TB = P('然后Codex'), EVD = P('每天发一条'), SOMT = P('今天又给大家加了点东西'), BIGC = P('一个大公司的负责人'), D25 = P('连着发了25天'), FAST = P('比我更新视频还勤快'), PROMI = P('坚持到第25天'), ANN = P('他宣布'), DBL = P('额度翻倍');
  const dayN = t => Math.max(0, Math.min(25, Math.floor(1 + 24 * clamp01((t - EVD) / (D25 + .6 - EVD)) + 1e-6)));
  shot(A('然后Codex'), A('坚持到第25天'), { day: NIGHTK, fog: [30, 90], kicks: [[FAST, .8]],
    keys: [K(A('然后Codex'), [CAL.x + 5, G + 5.2, CAL.z + 14], [CAL.x, G + 5.2, CAL.z - 3], 58), K(EVD, [CAL.x + 2, G + 5.0, CAL.z + 13], [CAL.x, G + 5.4, CAL.z - 3], 58), K(BIGC, [CAL.x, G + 5.2, CAL.z + 13.6], [CAL.x, G + 5.6, CAL.z - 3], 60), K(A('坚持到第25天'), [CAL.x, G + 5.4, CAL.z + 13], [CAL.x, G + 5.6, CAL.z - 3], 60)],
    act: t => { VX.sprite(TIBO[t > SOMT ? 1 : 0], CAL.x + 3.4, G + 1, CAL.z + 3.4, { k: 1.75 / 87 }); VX.shadow(CAL.x + 3.4, G + 1, CAL.z + 3.4, .45); TAGS.push([CAL.x + 3.4, G + 3.2, CAL.z + 3.4, 'Tibo', '#9DB4FF']);
      heige(CAL.x - 3.2, G + 1, CAL.z + 3.8, { ...emotions(t, [[0, 'neutral'], [BIGC, 'surprised'], [FAST, 'smug']]), view: 'q' }, { tag: null }); },
    ui: (c, t) => { tagUI(c, 'Codex 负责人 Tibo · 网友叫他「重置哥」', fadeIO(t, T_TB + .1, EVD + 1, .2)); quoteCard(c, t, T_TB + .5, EVD + 1.6, { y: 760, head: 'Tibo 原帖 · 10 月 4 日立的 flag', en: 'Over the next 28 days, each day we\'ll either ship one thing that is a clear improvement and relevant for most codex/work users or ship a full reset.', zh: '接下来 28 天，每天要么上线一个对大多数人有用的改进，要么做一次完整的额度重置。', src: '来源：Tibo 在 X 的原帖，PC Watch 10 月 5 日转引' }); if (t > EVD) dayUI(c, t, dayN(t)); if (t > FAST) slam(c, t, FAST, A('坚持到第25天') + .1, '比我更勤快', '#FFD34E', 110, 380); } });
  for (let i = 0; i < 25; i += 2) sfx(DAYT(i), 'tick', -14); sfx(BIGC, 'pickup', -11); sfx(FAST, 'ding', -10);

  // ---------------------------------------------------------------- 6 · 第 25 天，宣布翻倍（真实截图）
  shot(A('坚持到第25天'), A('先别急着高兴啊'), { day: NIGHTK, fog: [30, 90], kicks: [[DBL, 1.6]],
    keys: [K(A('坚持到第25天'), [CAL.x, G + 5.4, CAL.z + 13], [CAL.x, G + 5.6, CAL.z - 3], 60), K(A('先别急着高兴啊'), [CAL.x, G + 6.4, CAL.z + 16], [CAL.x, G + 6.0, CAL.z - 3], 60)],
    act: t => { VX.sprite(TIBO[1], CAL.x + 3.4, G + 1, CAL.z + 3.4, { k: 1.75 / 87 }); VX.shadow(CAL.x + 3.4, G + 1, CAL.z + 3.4, .45); heige(CAL.x - 3.2, G + 1, CAL.z + 3.8, { ...emotions(t, [[0, 'surprised'], [DBL, 'excited']]), view: 'q' }, { tag: null });
      if (t > DBL) { firework(CAL.x - 6, G + 12, CAL.z - 2, (t - DBL) % 1.6); firework(CAL.x + 5, G + 13, CAL.z - 2, (t - DBL + .6) % 1.6); } },
    ui: (c, t) => { shotPanel(c, t, PROMI - .1, DBL + .35, 'day25', '10 月 29 日 · Tibo 第 25 天（机翻）', [[14, 176, 790, 66, '', ANN + .1]]); slam(c, t, DBL + .1, A('先别急着高兴啊') + .1, '额度翻倍！', '#FFD34E', 150, 400); } });
  sfx(PROMI, 'page', -10); sfx(DBL, 'levelup', -8); sfx(DBL + .05, 'firework', -11);

  // ---------------------------------------------------------------- 7 · 先别急着高兴，Pro 100 和 Pro 500 真翻倍，Pro 200 把抠走的还回来，Plus 看热闹
  const WAIT = P('先别急着高兴啊'), T100 = P('Pro100和Pro500'), REAL = P('是真翻倍了'), TP200 = P('Pro200呢'), BACK = P('又还回来一部分'), PLUS = P('至于Plus用户'), NOP = P('这次没你的事'), STOOL = P('搬个小板凳');
  const MROWS = [['Pro 100', '5X', '10X', T100 + .2, true], ['Pro 500', '25X', '50X', T100 + .75, true], ['Pro 200（新订）', '10X', '20X', TP200, true], ['Plus', '1X', '1X', PLUS + .1, false]];
  const colTop = (k, t) => { const c = TCOL[k]; if (c.a === c.b) return c.a; const t0 = k === 1 ? T_RETURN : T_DOUBLE + (k === 2 ? .25 : 0), n = k === 1 ? .14 : .12; return Math.min(c.b, c.a + Math.max(0, Math.floor((t - t0) / n + 1))); };
  const tierLabels = t => TCOL.forEach((c, k) => label(c.x + 1, G + 2 + colTop(k, t) + .8, TIER.z - 1.5, c.name, .32, k === 3 ? '#C8C0E0' : '#FFD34E', t, A('先别急着高兴啊') + .2));
  const tCam = (t, x, fov = 54) => K(t, [x + 1, G + 6, TIER.z + 16], [x + 1, G + 6.4, TIER.z - 2], fov);
  shot(A('先别急着高兴啊'), A('Pro100和Pro500'), { day: NIGHTK, fog: [30, 100],
    keys: [K(A('先别急着高兴啊'), [HOME.x + 1.4, G + 3.0, HOME.z + 6.4], [HOME.x, G + 2.8, HOME.z], 46), K(A('Pro100和Pro500'), [TIER.x - 2, G + 6, TIER.z + 17], [TIER.x - 2, G + 6.2, TIER.z - 2], 56)],
    act: t => { heige(HOME.x, G + 1, HOME.z, { ...emotions(t, [[0, 'suspicious']]), view: 'front', poseR: 'point' }); }, ui: (c, t) => { slam(c, t, WAIT, A('Pro100和Pro500') + .1, '先别急着高兴', '#FFFFFF', 108, 380); } });
  shot(A('Pro100和Pro500'), PLUS - .35, { day: NIGHTK, fog: [30, 100], kicks: [[T_DOUBLE, .9], [T_RETURN, .8]],
    keys: [tCam(A('Pro100和Pro500'), TIER.x - 2, 56), tCam(TP200 - .2, TIER.x - 2, 56), tCam(BACK, TIER.x - 2, 54), tCam(PLUS - .35, TIER.x - 2, 54)],
    act: t => { heige(TIER.x - 2, G + 1, TIER.z + 4, { ...emotions(t, [[0, 'neutral'], [REAL, 'happy'], [TP200, 'thinking'], [BACK, 'relieved']]), view: 'front' }); tierLabels(t);
      if (t > T_DOUBLE) for (const k of [0, 2]) { const c = TCOL[k]; burst(t, T_DOUBLE + (k === 2 ? .25 : 0), c.x + 1, G + 2 + c.b, TIER.z - 1.5, [255, 214, 90], 10); }
      if (t > T_RETURN) burst(t, T_RETURN, TCOL[1].x + 1, G + 8, TIER.z - 1.5, [255, 160, 90], 10); },
    ui: (c, t) => { tagUI(c, '额度', fadeIO(t, T100, PLUS, .2)); multTable(c, t, T100 - .1, A('所以结论很简单') - .15, MROWS); if (t > BACK - 1.0) stamp(c, t, BACK - .2, 'Pro 200：还回来', 740); } });
  for (let i = 0; i < 8; i++) { sfx(T_DOUBLE + i * .12, 'xp', -13); sfx(T_RETURN + i * .14, 'xp', -13); } sfx(REAL, 'levelup', -9); sfx(BACK, 'chest', -10);

  // ---------------------------------------------------------------- 8 · Plus 没你的事，搬个小板凳看热闹
  shot(PLUS - .35, A('所以结论很简单'), { day: NIGHTK, fog: [30, 100], kicks: [[NOP, .8]],
    keys: [K(PLUS - .35, [TIER.x + 6.4, G + 4.8, TIER.z + 13], [TIER.x + 4.4, G + 3.6, TIER.z + 2], 54), K(STOOL, [TIER.x + 5.4, G + 3.6, TIER.z + 11], [TIER.x + 4, G + 3.0, TIER.z + 4], 50), K(A('所以结论很简单'), [TIER.x + 5.2, G + 3.5, TIER.z + 10.6], [TIER.x + 4, G + 3.0, TIER.z + 4], 48)],
    act: t => { const sit = t > STOOL; heige(TIER.x + 4, G + 1 + (sit ? 1 : 0), TIER.z + 6, { ...emotions(t, [[0, 'sad'], [NOP, 'shy'], [STOOL, 'smug']]), view: 'front' });
      if (sit) VX.sprite(bucketImg, TIER.x + 2.6, G + 2.0, TIER.z + 6.4, { k: 1.75 / 87 * 1.5 });
      tierLabels(t); label(TIER.x + 4, G + 5.5, TIER.z + 6, 'Plus 没变化', .3, '#C8C0E0', t, PLUS); },
    ui: (c, t) => { multTable(c, t, T100 - .1, A('所以结论很简单') - .15, MROWS); if (t > NOP) slam(c, t, NOP, STOOL + 1.0, '这次没你的事', '#FF6A5A', 100, 660); if (t > STOOL) slam(c, t, STOOL + .6, A('所以结论很简单') + .1, '小板凳看热闹', '#FFFFFF', 84, 660); } });
  sfx(PLUS, 'villager', -12); sfx(NOP, 'sad', -11); sfx(STOOL, 'place', -9);

  // ---------------------------------------------------------------- 9 · 结论：被骂一个月，换回额度翻倍，骂人有时候真的有用
  const CON = P('所以结论很简单'), SCOLD = P('被骂一个月'), SWAP = P('换回额度翻倍'), USEF = P('有时候真的有用');
  shot(A('所以结论很简单'), A('我是黑哥'), { day: NIGHTK, fog: [30, 90], kicks: [[SWAP, 1.4], [USEF, 1.0]],
    keys: [K(A('所以结论很简单'), [HOME.x - 1.4, G + 3.4, HOME.z + 11], [HOME.x - 1.4, G + 2.8, HOME.z + 4], 54), K(SWAP, [HOME.x - 2.6, G + 4.0, HOME.z + 12.4], [HOME.x - 2.4, G + 3.0, HOME.z + 4], 52), K(A('我是黑哥'), [HOME.x - .2, G + 3.0, HOME.z + 11], [HOME.x, G + 2.8, HOME.z + 4], 52)],
    act: t => { heige(HOME.x, G + 1, HOME.z + 6, { ...emotions(t, [[0, 'neutral'], [SCOLD, 'sad'], [SWAP, 'excited'], [USEF, 'proud']]), view: 'front' });
      for (let i = 0; i < 9; i++) { const a = t - SCOLD - i * .12; if (a < 0 || t > SWAP) continue; VX.sprite(qImg, HOME.x - 4.2 + (i % 3) * 1.1, G + 4.6 + (i / 3 | 0) * .9 + .1 * Math.sin(t * 6 + i), HOME.z + 4.2, { k: 1.75 / 87 * 1.6 }); }
      if (t > SWAP && t < SWAP + 1) burst(t, SWAP, HOME.x - 4, G + 3, HOME.z + 4, [255, 214, 90], 24);
      if (t > USEF) firework(HOME.x + 1, G + 8, HOME.z, (t - USEF) % 1.6); },
    ui: (c, t) => { if (t > SCOLD) slam(c, t, SCOLD, SWAP - .05, '被骂一个月', '#FF6A5A', 128, 380); if (t > SWAP) slam(c, t, SWAP, USEF - .05, '额度翻倍', '#FFD34E', 140, 380); if (t > USEF) slam(c, t, USEF, A('我是黑哥') + .1, '骂人有用', '#FFFFFF', 140, 380); } });
  sfx(SCOLD, 'sad', -11); sfx(SWAP, 'levelup', -8); sfx(USEF, 'firework', -11); sfx(USEF + .05, 'ding', -9);

  // ---------------------------------------------------------------- 10 · 我是黑哥，不吹 AI 也不恐惧 AI，只说真话
  shot(A('我是黑哥'), END + 1, { day: t => lerp(NIGHTK(t), .05, seg01(t, LS('我是黑哥'), END)), fog: [30, 100],
    keys: [K(A('我是黑哥'), [HOME.x, G + 3.4, HOME.z + 11], [HOME.x, G + 2.8, HOME.z + 4], 52), K(END, [HOME.x, G + 9, HOME.z + 26], [HOME.x, G + 3.4, HOME.z + 4], 60)],
    act: t => { heige(HOME.x, G + 1, HOME.z + 6, { ...emotions(t, [[0, 'happy']]), view: 'front', poseR: 'wave' }); firework(HOME.x, G + 10, HOME.z, (t - LS('我是黑哥')) % 1.6); },
    ui: (c, t) => { followCard(c, t, A('我是黑哥') + .3, END - .4); const k = seg01(t, END - .6, END); if (k > 0) { c.fillStyle = `rgba(4,3,10,${k})`; c.fillRect(0, 0, W, H); } } });
  sfx(LS('我是黑哥'), 'firework', -12); sfx(LS('我是黑哥') + 1.6, 'firework', -14);

  // ======================================================================================= overlay pieces (1080 × 1440)
  const FONT = '"PingFang SC", "HarmonyOS Sans SC", sans-serif';
  function outlined(c, txt, x, y, size, fill, o = {}) {
    c.font = `${o.w || 900} ${size}px ${FONT}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
    if (o.shadow !== false) { c.fillStyle = 'rgba(8,4,12,.55)'; c.fillText(txt, x + size * .07, y + size * .07); }
    if ((o.lw ?? 1) > 0) { c.lineWidth = o.lw ?? Math.max(6, size * .16); c.strokeStyle = o.stroke || '#140A10'; c.strokeText(txt, x, y); }
    c.fillStyle = fill; c.fillText(txt, x, y);
  }
  const fadeIO = (t, t0, t1, d = .25) => sm(seg01(t, t0, t0 + d)) * (1 - sm(seg01(t, t1 - d, t1)));
  function panel(c, x, y, w, h) { c.fillStyle = '#C6C6C6'; c.fillRect(x, y, w, h); c.fillStyle = '#FFFFFF'; c.fillRect(x, y, w, 6); c.fillRect(x, y, 6, h); c.fillStyle = '#555555'; c.fillRect(x, y + h - 6, w, 6); c.fillRect(x + w - 6, y, 6, h); c.strokeStyle = '#000'; c.lineWidth = 4; c.strokeRect(x - 2, y - 2, w + 4, h + 4); }
  function panelDark(c, x, y, w, h) { c.fillStyle = 'rgba(16,10,28,.88)'; c.fillRect(x, y, w, h); c.fillStyle = '#3A1E6A'; c.fillRect(x, y, w, 5); c.fillRect(x, y + h - 5, w, 5); c.fillRect(x, y, 5, h); c.fillRect(x + w - 5, y, 5, h); }
  function subtitle(c, t) {
    for (const [a, b, txt] of DD.cues) if (t >= a && t < b) {
      c.font = `900 66px ${FONT}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.lineJoin = 'round';
      const parts = []; let i = 0;
      while (i < txt.length) { const k = DD.keys.find(w => txt.startsWith(w, i)); if (k) { parts.push([k, true]); i += k.length; } else { if (parts.length && !parts[parts.length - 1][1]) parts[parts.length - 1][0] += txt[i]; else parts.push([txt[i], false]); i++; } }
      let x = W / 2 - parts.reduce((s, [p]) => s + c.measureText(p).width, 0) / 2;
      for (const [p, key] of parts) { c.lineWidth = 14; c.strokeStyle = '#140A10'; c.strokeText(p, x, 1262); c.fillStyle = key ? '#FFD34E' : '#FFFFFF'; c.fillText(p, x, 1262); x += c.measureText(p).width; }
      break;
    }
  }
  function slam(c, t, t0, t1, txt, fill, size, y = 400) {
    if (t < t0 || t > t1) return;
    const a = t - t0, k = (1 + .9 * Math.exp(-a * 16) * Math.cos(a * 30)) * (1 - sm(seg01(t, t1 - .16, t1))), f = Math.floor(t * 24);
    if (k <= .02) return;
    c.save(); c.translate(W / 2 + (hh(f) - .5) * 14 * Math.exp(-a * 5), y + (hh(f, 2) - .5) * 14 * Math.exp(-a * 5)); c.rotate(-.04); c.scale(k, k);
    outlined(c, txt, 0, 0, size, fill, { lw: size * .14 }); c.restore();
  }
  function tagUI(c, txt, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.font = `800 38px ${FONT}`; const w = c.measureText(txt).width; panelDark(c, 36, 40, w + 56, 76); outlined(c, txt, 64 + w / 2, 80, 38, '#F2E6C8', { lw: 6, shadow: false }); c.restore(); }
  function stamp(c, t, t0, txt, y = 540) { if (t < t0) return; const a = t - t0, k = 1 + 1.2 * Math.exp(-a * 14); c.save(); c.translate(W / 2, y); c.rotate(-.1); c.scale(k, k); c.globalAlpha = Math.min(1, a * 8);
    c.font = `900 78px ${FONT}`; const w = c.measureText(txt).width + 70; c.strokeStyle = '#E83A44'; c.lineWidth = 12; c.strokeRect(-w / 2, -80, w, 160); outlined(c, txt, 0, 2, 78, '#E83A44', { stroke: '#FFF0E8', lw: 8, shadow: false }); c.restore(); }
  const levelUI = (c, t, txt, k) => { const bx = 190, by = 150, bw = 700; c.fillStyle = 'rgba(12,8,16,.75)'; c.fillRect(bx - 4, by - 4, bw + 8, 30); c.fillStyle = k < .6 ? '#E8523A' : '#E8A93A'; c.fillRect(bx, by, bw * k, 22); outlined(c, `${txt} ${Math.round(k * 100)}%`, W / 2, by - 36, 44, '#FFD34E', { lw: 8 }); };
  function counterUI(c, t, t0, label, n) { const k = sm(seg01(t, t0, t0 + 1.4)), v = Math.round(n * k), a = Math.min(1, (t - t0) * 5); c.save(); c.globalAlpha = a; panelDark(c, 250, 130, 580, 130); outlined(c, label, 400, 168, 40, '#C8C0E0', { lw: 6, shadow: false }); outlined(c, v.toLocaleString('en') + (k >= 1 ? '+' : ''), 620, 200, 74, '#FFD34E', { lw: 9, shadow: false }); c.restore(); }
  function dayUI(c, t, n) { if (!n) return; const k = 1 + .35 * Math.exp(-((t - EVD) * 24 % ((D25 + .6 - EVD) * 24 / 24)) * 0); c.save(); panelDark(c, 300, 130, 480, 130); outlined(c, `第 ${n} 天`, 540, 196, 84, n === 25 ? '#FFD34E' : '#FFFFFF', { lw: 11, shadow: false }); c.restore(); }
  function twoX(c, t, t0, rows, y0) { rows.forEach((r, i) => { const a = t - t0 - i * .35; if (a < 0) return; const k = Math.min(1, a * 6); c.save(); c.globalAlpha = k; panelDark(c, 240, y0 + i * 110, 600, 92); outlined(c, r, 540, y0 + 46 + i * 110, 54, '#FFD34E', { lw: 8, shadow: false }); c.restore(); }); }


  // the old clip's window: a light game panel with a black slot (the clip itself is laid in by composite, muted, at x 140, y 130, 800 × 450)
  function clipWin(c, t, t0, t1, title, src) {
    if (t < t0 || t > t1) return;
    panel(c, 110, 56, 860, 574); outlined(c, title, 140, 92, 34, '#3A3A3A', { lw: 0, shadow: false, align: 'left' });
    c.fillStyle = '#0B0F16'; c.fillRect(140, 130, 800, 450); c.fillStyle = '#373737'; c.fillRect(136, 126, 808, 4); c.fillRect(136, 126, 4, 458);
    c.font = `600 24px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#555555'; c.fillText(src, 540, 604);
  }

  // a real quote laid in as a paper card: where it was said, the original line, the Chinese gist, and who reported it
  function wrapTxt(c, txt, maxW) { const out = []; let cur = ''; const words = /[一-鿿]/.test(txt) ? [...txt] : txt.split(' '); const sep = /[一-鿿]/.test(txt) ? '' : ' ';
    for (const w of words) { const test = cur ? cur + sep + w : w; if (c.measureText(test).width > maxW && cur) { out.push(cur); cur = w; } else cur = test; } if (cur) out.push(cur); return out; }
  function quoteCard(c, t, t0, t1, o) {
    if (t < t0 || t > t1) return; const a = fadeIO(t, t0, t1, .25), sl = 1 - sm(seg01(t, t0, t0 + .3)), x = 90, w = 900, y = (o.y ?? 790) + sl * 120;
    c.save(); c.globalAlpha = a; c.font = `600 29px ${FONT}`; const en = wrapTxt(c, o.en, w - 70); c.font = `900 44px ${FONT}`; const zh = wrapTxt(c, o.zh, w - 70);
    const h = 74 + en.length * 38 + 18 + zh.length * 58 + 52;
    c.fillStyle = '#E8D8B0'; c.fillRect(x, y, w, h); c.fillStyle = '#C8B488'; c.fillRect(x, y, w, 10); c.fillStyle = '#6B4428'; c.fillRect(x - 14, y - 8, 14, h + 16);
    outlined(c, o.head, x + 34, y + 40, 30, '#8A5A2A', { lw: 0, shadow: false, align: 'left' });
    let yy = y + 90; c.textAlign = 'left'; c.textBaseline = 'middle'; c.font = `600 29px ${FONT}`; c.fillStyle = '#6A5A44'; for (const ln of en) { c.fillText(ln, x + 34, yy); yy += 38; }
    yy += 22; c.font = `900 44px ${FONT}`; c.fillStyle = '#3A2414'; for (const ln of zh) { c.fillText(ln, x + 34, yy); yy += 58; }
    c.font = `600 25px ${FONT}`; c.fillStyle = '#8A7A5A'; c.fillText(o.src, x + 34, y + h - 26);
    c.restore();
  }
  // the multipliers (relative to Plus): each row appears when the voice reaches it
  function multTable(c, t, t0, t1, rows) {
    if (t < t0 || t > t1) return; const a = fadeIO(t, t0, t1, .25), x = 130, w = 820, y = 150;
    c.save(); c.globalAlpha = a; panelDark(c, x, y, w, 70 + rows.length * 82 + 56);
    outlined(c, '额度倍数（Plus = 1X）', x + w / 2, y + 40, 34, '#C8C0E0', { lw: 0, shadow: false });
    rows.forEach(([name, from, to, at, hot], i) => { if (t < at) return; const k = Math.min(1, (t - at) * 6), yy = y + 100 + i * 82; c.globalAlpha = a * k;
      outlined(c, name, x + 40, yy, 44, '#FFFFFF', { lw: 0, shadow: false, align: 'left' });
      if (from === to) outlined(c, from + '  没变', x + w - 40, yy, 46, '#C8C0E0', { lw: 0, shadow: false, align: 'right' });
      else { outlined(c, to, x + w - 40, yy, 54, hot ? '#FFD34E' : '#FFFFFF', { lw: 0, shadow: false, align: 'right' }); outlined(c, from + ' →', x + w - 190, yy, 40, '#8E88A8', { lw: 0, shadow: false, align: 'right' }); } });
    c.globalAlpha = a; c.font = `600 24px ${FONT}`; c.textAlign = 'center'; c.fillStyle = '#8E88A8'; c.fillText('来源：Tibo 9 月 29 日和 10 月 29 日帖，智东西 10 月 30 日报道', x + w / 2, y + 70 + rows.length * 82 + 30);
    c.restore();
  }
  function followCard(c, t, t0, t1) { const a = fadeIO(t, t0, t1, .3); if (a <= 0) return; c.save(); c.globalAlpha = a; panelDark(c, 140, 140, 800, 250); outlined(c, '关注 问问黑哥', 540, 220, 76, '#FFD34E', { lw: 11 }); outlined(c, '把 AI 一件一件用明白', 540, 330, 46, '#FFFFFF', { lw: 7 }); c.restore(); }
  // a real post laid into a game window: the picture, yellow frames drawn over the lines the voice is on
  function shotPanel(c, t, t0, t1, key, title, boxes) {
    const a = sm(seg01(t, t0, t0 + .22)) * (1 - sm(seg01(t, t1 - .22, t1))), im = IMG[key]; if (a <= 0 || !im || !im.naturalWidth) return;
    const pw = 900, sc = (pw - 40) / im.naturalWidth, ph = im.naturalHeight * sc, x = 90, y = 330 - 0, k = .94 + .06 * a;
    c.save(); c.fillStyle = `rgba(6,4,12,${.5 * a})`; c.fillRect(0, 0, W, H); c.globalAlpha = a; c.translate(W / 2, y + ph / 2); c.scale(k, k); c.translate(-W / 2, -(y + ph / 2));
    panel(c, x, y - 78, pw, ph + 118); outlined(c, title, x + 24, y - 40, 34, '#3A3A3A', { lw: 0, shadow: false, align: 'left' });
    c.fillStyle = '#0B0F16'; c.fillRect(x + 12, y, pw - 24, ph + 12); c.drawImage(im, x + 20, y + 6, im.naturalWidth * sc, ph);
    for (const [bx, by, bw, bh, lab, at] of boxes) { const q = seg01(t, at, at + .25); if (q <= 0) continue; c.strokeStyle = '#FFD34E'; c.lineWidth = 6; c.strokeRect(x + 20 + bx * sc, y + 6 + by * sc, bw * sc * q, bh * sc); if (q >= 1 && lab) outlined(c, lab, x + pw - 40, y + 6 + (by + bh) * sc + 26, 38, '#FFD34E', { lw: 7, align: 'right', shadow: false }); }
    c.restore();
  }
  function worldText(c) {
    for (const [x, y, z, txt, col] of TAGS) { const p = VX.project(x, y, z, 6); if (!p.vis || p.cz > 24) continue; const s = Math.max(24, Math.min(46, p.k * 6 * .2));
      c.font = `800 ${s}px ${FONT}`; const w = c.measureText(txt).width; c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(p.x - w / 2 - 10, p.y - s * .75, w + 20, s * 1.4); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col || '#FFFFFF'; c.fillText(txt, p.x, p.y - s * .05); }
    for (const [x, y, z, txt, size, col, age, left] of LBLS) { const p = VX.project(x, y, z, 6); if (p.cz < .3 || p.cz > 70) continue; const s = Math.max(26, Math.min(130, p.k * 6 * size)) * (1 + .4 * Math.exp(-age * 8));
      c.save(); c.globalAlpha = Math.min(1, age * 5) * Math.min(1, left * 4); outlined(c, txt, p.x, p.y, s, col, { lw: s * .14 }); c.restore(); }
  }

  // ======================================================================================= lights, frame
  const AMBER = [1, .72, .42], CYAN = [.35, .75, 1];
  function lights(t, cam) { for (const L of LAMPS) { if (Math.abs(L[0] - cam.x) + Math.abs(L[1] - cam.y) + Math.abs(L[2] - cam.z) > 40) continue; VX.light(L[0] + .5, L[1] + .5, L[2] + .5, AMBER, 6, 1); } }
  const shotAt = t => S.find(s => t >= s.t0 && t < s.t1) || S[S.length - 1];
  const val = (v, t) => typeof v === 'function' ? v(t) : v;
  function camera(t) {
    const s = shotAt(t), c = along(s.keys, t), kicks = s.kicks || [];
    const hit = kicks.reduce((m, [t0, a]) => Math.max(m, t >= t0 ? a * Math.exp(-(t - t0) * 7) : 0), 0), f = Math.floor(t * 24), sh = hit * .06;
    c.p[0] += .03 * Math.sin(t * 1.3) + (hh(f) - .5) * sh; c.p[1] += .02 * Math.sin(t * 1.7 + 1) + (hh(f, 3) - .5) * sh;
    const L = look(c.p, c.q);
    return { x: c.p[0], y: c.p[1], z: c.p[2], yaw: L.yaw + .004 * Math.sin(t * .9), pitch: L.pitch, fov: c.fov - hit * 3, roll: .006 * Math.sin(t * .7) };
  }
  let BR = null;
  function post(c) {
    if (!BR) { BR = document.createElement('canvas'); BR.width = PW; BR.height = PH; }
    const bx = BR.getContext('2d'), id = bx.createImageData(PW, PH);
    for (let i = 0; i < PW * PH * 4; i += 4) { const l = BUF[i] * .3 + BUF[i + 1] * .55 + BUF[i + 2] * .15, k = clamp01((l - 150) / 90); id.data[i] = BUF[i] * k; id.data[i + 1] = BUF[i + 1] * k; id.data[i + 2] = BUF[i + 2] * k; id.data[i + 3] = 255; }
    bx.putImageData(id, 0, 0);
    c.save(); c.globalCompositeOperation = 'lighter'; c.imageSmoothingEnabled = true; c.filter = 'blur(20px)'; c.globalAlpha = .55; c.drawImage(BR, 0, 0, W, H); c.filter = 'blur(6px)'; c.globalAlpha = .25; c.drawImage(BR, 0, 0, W, H); c.restore();
    const g = c.createRadialGradient(W / 2, H / 2, 380, W / 2, H / 2, 900); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,6,14,.5)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  }
  function greenGuard(c) {   // no green on screen (cyan + amber mix into it): anything that comes out green goes grey
    const im = c.getImageData(0, 0, W, H), d = im.data; let n = 0;
    for (let i = 0; i < d.length; i += 4) { const r = d[i], g = d[i + 1], b = d[i + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b), dd = mx - mn; if (g !== mx || dd < 30 || mx < 45) continue; const h = 60 * ((b - r) / dd + 2); if (h < 80 || h > 160) continue; d[i] = d[i + 1] = d[i + 2] = r * .3 + g * .55 + b * .15; n++; }
    if (n) c.putImageData(im, 0, 0);
  }

  const LOOP = t => {
    if (!BUILT) buildWorld();
    VX.setMip(1.5); TAGS.length = 0; LBLS.length = 0;
    const cam = camera(t), s = shotAt(t);
    VX.setDay(val(s.day ?? .3, t)); VX.setMoonDir([-.7, .35, .55]);
    VX.frame(t, cam); lights(t, cam); s.act && s.act(t);
    const f = val(s.fog, t) || [30, 90]; VX.setFog(f[0], f[1]);
    VX.draw();
  };
  LOOP.res = [180, 240]; LOOP.px = 6; LOOP.len = DD.len;
  LOOP.overlay = (c, t) => { post(c); worldText(c); const s = shotAt(t); s.ui && s.ui(c, t); subtitle(c, t); greenGuard(c); };
  LOOPS.pxOpenai = LOOP;
})();
