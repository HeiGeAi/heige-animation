// pixel/scenes/niuma_sets.js: the sets, cast and props of V076 「牛马才是老板最顺手的大模型」, a 像素游戏动画 at 480 × 270
// (one and a half times the pixels of the 码农 sample). A factory bound to the kit, so it loads before the voice data:
//   const S = NM_SETS(pxGame(NIUMA)), { boss, worker, stage, office, myDesk, ... } = S;
// Every set has three layers (far, middle, near) and at least two things moving on their own. No green anywhere: the
// palette is 黑哥黄, ink, paper, indigo, plum, red, pink, violet and warm wood; blues only ever touch dark or cream.
window.NM_SETS = K => {
  const { R, INK, GOLD, GOLDL, GOLDD, CREAM, RED, PINK, vgrad, box, frame, chip, pop, over, sparkle } = K;
  const P = {
    ink: '#140A10', ink2: '#1A1A1D', night: '#0B0816', indigo: '#1B1530', indigo2: '#2A2048', lilac: '#3A2A5A', plum: '#2A1830', plum2: '#3A2040',
    y: '#FFD43B', yl: '#FFE58A', yd: '#C98A1A', gold: '#E8A93A', goldd: '#8A5A22', cream: '#F4F0E6', paper: '#FBF8F1', white: '#FFFFFF',
    red: '#E8384A', redd: '#9A1E2E', pink: '#FF8C9A', orange: '#FF9F43', sky: '#9BE3F7', blue: '#4A68B0', blued: '#24305A',
    wood: '#6A4028', woodl: '#8A5A3B', woodd: '#3A2418', grey: '#8C88A6', greyd: '#4A4660', greyl: '#C9C3DE', skin: '#FCDAC4', skinD: '#E9B393',
    violet: '#9A6AE8', violetl: '#D0B0FF', shade: '#2B2C36',
  };
  // ---------- helpers ----------
  const txt = (s, x, y, size = 8, color = P.white, o = {}) => pxText(s, x, y, { size, color, ...o });
  const glow = (x, y, r, a = .4, col = '#FFD86A') => pxFx({ type: 'glow', x, y, r, a, col });
  const rr = (x, y, w, h, c) => { x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); if (w < 3 || h < 3) { R(x, y, w, h, c); return; } R(x + 1, y, w - 2, h, c); R(x, y + 1, w, h - 2, c); };
  const rbox = (x, y, w, h, fill, rim = P.ink) => { rr(x, y, w, h, rim); rr(x + 1, y + 1, w - 2, h - 2, fill); };
  const TONE = {};
  // a colour darkened (k < 0) or lifted toward white (k > 0), hue kept
  const tone = (c, k) => TONE[c + k] || (TONE[c + k] = '#' + rgb(c).map(v => Math.round(clamp(k < 0 ? v * (1 + k) : v + (255 - v) * k, 0, 255)).toString(16).padStart(2, '0')).join(''));
  const blit = (s, x, y, flip = false, lean = 0) => { for (const [k, c] of s.m) { const sx = Math.floor(k / 1024) - 512, sy = (k % 1024) - 512; pset(x + (flip ? -sx : sx) + Math.round(lean * -sy / 100), y + sy, c); } };
  // a sprite turned by ang (and scaled by sc) about its origin, by looking every target pixel up in the source
  const sprRot = (s, ox, oy, ang, flip = false, sc = 1) => {
    if (s._r == null) { let m = 0; for (const k of s.m.keys()) m = Math.max(m, Math.hypot(Math.floor(k / 1024) - 512, (k % 1024) - 512)); s._r = Math.ceil(m) + 1; }
    const r = Math.ceil(s._r * sc), ca = Math.cos(ang), sa = Math.sin(ang);
    for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const c = s.get((ca * i + sa * j) / sc, (-sa * i + ca * j) / sc); if (c) pset(Math.round(ox) + (flip ? -i : i), Math.round(oy) + j, c); }
  };
  const ringPx = (cx, cy, rx, ry, col, a0 = 0, a1 = TAU) => { const n = Math.ceil((rx + ry) * 3); for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; pset(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, col); } };
  // a volumetric light beam from (x, y) at ang (0 = straight down), soft and screened over everything (fx2 layer)
  const beam = (x, y, ang, len, w0, w1, a, col = '255,236,200', z = 1.5) => fx2push(z, c => {
    const [X, Y] = fx2S(x, y), [X2, Y2] = fx2S(x + Math.sin(ang) * len, y + Math.cos(ang) * len), s = fx2S(1, 0)[0] - fx2S(0, 0)[0], nx = Math.cos(ang) * s, ny = -Math.sin(ang) * s;
    c.save(); c.globalCompositeOperation = 'screen'; c.filter = 'blur(10px)';
    const g = c.createLinearGradient(X, Y, X2, Y2); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(.7, `rgba(${col},${a * .35})`); g.addColorStop(1, `rgba(${col},0)`);
    c.fillStyle = g; c.beginPath(); c.moveTo(X - nx * w0, Y - ny * w0); c.lineTo(X + nx * w0, Y + ny * w0); c.lineTo(X2 + nx * w1, Y2 + ny * w1); c.lineTo(X2 - nx * w1, Y2 - ny * w1); c.closePath(); c.fill(); c.restore();
  });
  const hq = (x, y, o = {}) => heigeQ(Math.round(x), Math.round(y), o);                  // Q 版黑哥 (58 × 94, feet at y)
  const mdl = (key, x, y, o = {}) => modelPx(key, Math.round(x), Math.round(y), o);       // DeepSeek / 豆包 from the locked roster
  // headphones over the Q 黑哥 head (for the reviewer look in the opening)
  const phones = (x, y, o = {}) => {
    const s = new Spr(), dy = Math.round((o.dy || 0) * 4);
    for (let a = Math.PI * 1.05; a <= Math.PI * 1.95; a += .03) { s.set(Math.round(-1 + Math.cos(a) * 22), Math.round(-70 + Math.sin(a) * 25), P.shade); s.set(Math.round(-1 + Math.cos(a) * 21), Math.round(-70 + Math.sin(a) * 24), P.greyd); }
    s.rect(-27, -74, 7, 13, P.shade).rect(-26, -73, 5, 11, P.red).rect(19, -74, 7, 13, P.shade).rect(20, -73, 5, 11, P.red).vl(-25, -72, -64, P.pink).vl(21, -72, -64, P.pink);
    s.outline(P.ink); blit(s, Math.round(x), Math.round(y) + dy, !!o.flip);
  };

  // ---------- the boss: a new pixel character, about 100 px, plum suit, 黑哥黄 tie, gold-rimmed shades ----------
  const BOSS = { suit: '#5A2448', suitD: '#44183A', suitL: '#7A3462', pants: '#2A1424', shoe: '#1A1218', shoeL: '#4A3A44', shirt: '#F4F0E6', tie: '#FFD43B', tieD: '#C98A1A',
    skin: '#F2C7A5', skinD: '#DDA683', blush: '#EE9F84', flush: '#F0907A', hair: '#1D1E26', hairL: '#3E404C', hairG: '#8C88A6', lens: '#16121F', lensL: '#2E2840',
    rim: '#E8A93A', rimL: '#FFD86A', mouth: '#5A1420', tongue: '#FF8C9A', teeth: '#FFFFFF', line: '#1A0E14' };
  // arm poses: [elbow, hand] offsets from the shoulder for the right arm (the left mirrors x)
  const BOSS_POSE = { down: [[3, 12], [3, 24]], out: [[12, 2], [25, -4]], up: [[5, -12], [6, -27]], point: [[12, -2], [27, -6]], hip: [[11, 9], [3, 17]],
    mouth: [[11, 4], [-3, -12]], head: [[13, -10], [0, -34]], slam: [[13, 6], [20, 22]], raise: [[9, -10], [14, -27]], grab: [[12, -4], [24, -14]],
    hug: [[13, 6], [-5, 12]], front: [[8, 10], [-4, 14]], shrug: [[12, 0], [18, -12]], tea: [[9, 10], [-2, 6]] };
  const BOSS_MOOD = { smug: ['flat', 'smile'], happy: ['up', 'grin'], laugh: ['up', 'open'], angry: ['angry', 'teeth'], shout: ['angry', 'shout'], shock: ['up', 'o'],
    sad: ['sad', 'frown'], sip: ['flat', 'small'], think: ['sad', 'wobble'], love: ['up', 'smile'], cold: ['angry', 'flat'] };
  const poseOf = (p, tt) => {
    if (Array.isArray(p)) { const a = poseOf(p[0], tt), b = poseOf(p[1], tt), k = clamp(p[2]); return [[lerp(a[0][0], b[0][0], k), lerp(a[0][1], b[0][1], k)], [lerp(a[1][0], b[1][0], k), lerp(a[1][1], b[1][1], k)]]; }
    if (p === 'wave') return [[12, -8], [17 + Math.round(Math.sin(tt * 12) * 4), -25]];
    return BOSS_POSE[p] || BOSS_POSE.down;
  };
  // boss(x, groundY, { flip, lean, dy, mood, face: { brow, mouth }, poseL, poseR (name or [a, b, k]), hold, eyes, blush, flush, sweat })
  // returns the hands and head in world pixels so props can be held
  const boss = (x, y, o = {}) => {
    const C = BOSS, flip = !!o.flip, lean = o.lean || 0, tt = onTwos(o.t ?? T), jump = Math.round(o.dy || 0);
    x = Math.round(x); y = Math.round(y);
    if (!o.noShadow) hgShadow(x, y, -jump / 4, 24);
    const yy = y + jump, u = o.breath === false ? 0 : (Math.sin(tt * 2.4) > .35 ? -1 : 0);
    const md = BOSS_MOOD[o.mood || 'smug'] || BOSS_MOOD.smug, brow = (o.face && o.face.brow) || md[0], mouth = (o.face && o.face.mouth) || md[1];
    const s = new Spr();
    s.rect(-10, -15, 7, 13, C.pants).rect(3, -15, 7, 13, C.pants).vl(9, -15, -3, '#1E0E1A');
    s.rect(-12, -3, 9, 3, C.shoe).rect(3, -3, 9, 3, C.shoe).hl(-11, -7, -3, C.shoeL).hl(4, 8, -3, C.shoeL);
    s.ell(0, -30 + u, 21, 17, C.suit).ell(0, -45 + u, 17, 7, C.suit).rect(-17, -46 + u, 35, 12, C.suit);
    s.shade((px, py) => px >= 13 || (px >= 8 && py > -21 + u), [C.suit], C.suitD);
    s.shade((px, py) => px <= -13 && py < -32 + u, [C.suit], C.suitL);
    s.vl(0, -17 + u, -14 + u, C.suitD).hl(-14, -6, -36 + u, C.suitD).hl(6, 14, -36 + u, C.suitD);       // hem split, pocket flaps
    for (let j = 0; j < 15; j++) { const ry = -51 + j + u, w = Math.max(0, Math.round(6 - j * .42)); if (w > 0) { s.hl(-w, w, ry, C.shirt); s.set(-w - 1, ry, C.suitD).set(w + 1, ry, C.suitD); } }
    s.rect(-8, -52 + u, 4, 2, C.shirt).rect(5, -52 + u, 4, 2, C.shirt);
    s.rect(-2, -51 + u, 4, 3, C.tieD).hl(-1, 0, -51 + u, C.tie);
    for (let ry = -48; ry <= -32; ry++) { const w = ry > -36 ? 2 : 1; s.hl(-w, w, ry + u, C.tie); s.set(w, ry + u, C.tieD); }
    s.set(0, -31 + u, C.tieD);
    s.set(0, -26 + u, C.rim).set(0, -20 + u, C.rim).rect(-15, -44 + u, 4, 2, P.red).set(-14, -45 + u, P.pink).set(-12, -45 + u, P.red);
    const hy = -73 + u;
    s.rect(-6, -56 + u, 12, 4, C.skinD);
    s.ell(0, hy, 20, 17, C.skin).ell(0, hy + 9, 17, 10, C.skin).ell(-20, hy + 2, 3, 4, C.skin).ell(20, hy + 2, 3, 4, C.skin).set(-20, hy + 2, C.skinD).set(20, hy + 2, C.skinD);
    if (o.flush) s.shade((px, py) => py < hy + 6 - (1 - o.flush) * 20, [C.skin], C.flush);
    s.shade((px, py) => px >= 14 && py > hy - 8, [C.skin], C.skinD);
    s.hl(-9, 9, hy + 16, C.skinD).hl(-6, 6, hy + 17, C.skinD);
    s.ell(0, hy - 7, 21, 13, C.hair, 2, [hy - 20, hy - 9]).rect(-21, hy - 9, 3, 6, C.hair).rect(19, hy - 9, 3, 6, C.hair).hl(-1, 1, hy - 8, C.hair);
    s.set(-21, hy - 4, C.hairG).set(-20, hy - 5, C.hairG).set(21, hy - 4, C.hairG).set(20, hy - 5, C.hairG);
    s.hl(-13, -3, hy - 16, C.hairL).hl(-15, -9, hy - 14, C.hairL).hl(1, 11, hy - 17, C.hairL).hl(4, 9, hy - 15, C.hairL);
    const by0 = hy - 7;                                                     // brows, two pixels thick
    for (let i = 0; i < 8; i++) {
      const d = brow === 'angry' ? -2 + Math.round(i * .4) : brow === 'sad' ? -Math.round(i * .4) : brow === 'up' ? -3 - (i > 1 && i < 6 ? 1 : 0) : -1;
      s.set(-14 + i, by0 + d, C.hair).set(-14 + i, by0 + d + 1, C.hair).set(13 - i, by0 + d, C.hair).set(13 - i, by0 + d + 1, C.hair);
    }
    const shadesUp = !!o.eyes, l0 = shadesUp ? hy - 13 : hy - 5, l1 = shadesUp ? hy - 9 : hy + 1;
    if (shadesUp) {                                                         // shades pushed up, the eyes show
      const ey = hy - 2, E = o.eyes;
      for (const ex of [-10, 9]) {
        if (E === 'wide') { s.rect(ex - 2, ey - 2, 5, 5, P.white).rect(ex - 1, ey - 1, 2, 2, C.lens); }
        else if (E === 'closed') { s.hl(ex - 2, ex + 2, ey, C.lens).set(ex - 3, ey - 1, C.lens).set(ex + 3, ey - 1, C.lens); }
        else if (E === 'happy') { s.hl(ex - 1, ex + 1, ey - 1, C.lens).set(ex - 2, ey, C.lens).set(ex + 2, ey, C.lens); }
        else if (E === 'heart') { s.rect(ex - 2, ey - 1, 2, 2, P.red).rect(ex + 1, ey - 1, 2, 2, P.red).hl(ex - 2, ex + 2, ey + 1, P.red).hl(ex - 1, ex + 1, ey + 2, P.red).set(ex, ey + 3, P.red); }
        else if (E === 'x') { s.line(ex - 2, ey - 2, ex + 2, ey + 2, C.lens).line(ex - 2, ey + 2, ex + 2, ey - 2, C.lens); }
        else { s.rect(ex - 1, ey - 1, 3, 3, C.lens).set(ex, ey - 1, P.white); }
        if (E === 'teary') { const f = Math.floor(tt * 8) % 3; s.vl(ex - 1, ey + 2, ey + 4 + f, '#E8E4FF').vl(ex + 1, ey + 2, ey + 3 + ((f + 1) % 3), '#E8E4FF'); }
      }
    }
    for (const [x0, x1] of [[-16, -4], [3, 15]]) {
      s.hl(x0, x1, l0 - 1, C.rim).hl(x0 + 1, x1 - 1, l1 + 1, C.rim).vl(x0 - 1, l0, l1 - 1, C.rim).vl(x1 + 1, l0, l1 - 1, C.rim).set(x0, l1, C.rim).set(x1, l1, C.rim);
      s.rect(x0, l0, x1 - x0 + 1, l1 - l0, C.lens).hl(x0 + 1, x1 - 1, l1, C.lens).hl(x0 + 1, x0 + 4, l0, C.lensL).hl(x0 + 1, x1 - 1, l0 - 1, C.rimL);
    }
    s.hl(-3, 2, l0, C.rim).hl(-19, -18, l0 + 1, C.rim).hl(17, 19, l0 + 1, C.rim);
    const g = o.glint ?? ((tt * .5) % 1.5);                                 // a glint sweeping across the lenses
    if (g < 1) { const gx = Math.round(-21 + g * 42); for (let k = 0; k < 8; k++) for (const w of [0, 1]) { const px = gx + k + w, py = l1 - k; if (s.get(px, py) === C.lens || s.get(px, py) === C.lensL) s.set(px, py, '#FFF1C9'); } }
    s.set(1, hy + 2, C.skinD).hl(-1, 1, hy + 4, C.skinD);
    const my = hy + 9;
    if (mouth === 'smile') s.hl(-4, 4, my + 1, C.mouth).set(-5, my, C.mouth).set(5, my, C.mouth);
    else if (mouth === 'grin') s.rect(-6, my - 1, 13, 4, C.mouth).hl(-5, 5, my - 1, C.teeth).hl(-3, 3, my + 2, C.tongue).set(-7, my - 2, C.mouth).set(7, my - 2, C.mouth);
    else if (mouth === 'open') s.ell(0, my + 2, 5, 4, C.mouth).hl(-4, 4, my - 1, C.teeth).hl(-3, 3, my + 4, C.tongue);
    else if (mouth === 'shout') s.ell(0, my + 2, 7, 5, C.mouth).hl(-5, 5, my - 2, C.teeth).ell(0, my + 5, 4, 2, C.tongue);
    else if (mouth === 'teeth') s.rect(-5, my - 1, 11, 3, C.mouth).hl(-4, 4, my, C.teeth);
    else if (mouth === 'o') s.ell(0, my + 1, 2, 2, C.mouth);
    else if (mouth === 'frown') s.hl(-4, 4, my, C.mouth).set(-5, my + 1, C.mouth).set(5, my + 1, C.mouth);
    else if (mouth === 'wobble') { for (let i = -5; i <= 5; i++) s.set(i, my + (i & 1), C.mouth); }
    else if (mouth === 'small') s.hl(-2, 2, my, C.mouth);
    else s.hl(-4, 4, my, C.mouth);
    if (o.blush) s.hl(-15, -11, hy + 5, C.blush).hl(10, 14, hy + 5, C.blush);
    if (o.sweat) { const sy = hy - 6 + Math.floor(tt * 6) % 5; s.set(24, sy, P.white).set(24, sy + 1, '#E8E4FF').set(23, sy + 1, '#E8E4FF').set(24, sy + 2, '#D0C8F0'); }
    s.outline(C.line); blit(s, x, yy, flip, lean);
    const a = new Spr(), shY = -46 + u;
    const arm = (side, pose) => {
      const [e, h] = poseOf(pose, tt), sx = 17 * side, ex = sx + e[0] * side, ey = shY + e[1], hx = sx + h[0] * side, hy2 = shY + h[1];
      for (let k = 0; k <= 1.001; k += .125) a.ell(lerp(sx, ex, k), lerp(shY, ey, k), 3.5, 3.5, C.suit);
      for (let k = 0; k <= 1.001; k += .1) a.ell(lerp(ex, hx, k), lerp(ey, hy2, k), 3.2, 3.2, k > .8 ? C.shirt : side < 0 && k > .66 ? C.rim : C.suit);
      a.ell(hx, hy2, 3.2, 3.2, C.skin).set(hx + side * 2, hy2 - 2, C.skinD);
      return [Math.round(hx), Math.round(hy2)];
    };
    const hL = arm(-1, o.poseL || 'down'), hR = arm(1, o.poseR || 'down');
    a.outline(C.line); blit(a, x, yy, flip, lean);
    const W = ([hx, hy2]) => [x + (flip ? -hx : hx) + Math.round(lean * -hy2 / 100), yy + hy2];
    const hand = W(hR), handL = W(hL);
    if (o.hold) holdProp(o.hold, hand, flip, o, tt);
    return { hand, handL, head: W([0, hy]), mouth: W([0, my]) };
  };
  const holdProp = (kind, [hx, hy], flip, o, tt) => {
    const d = flip ? -1 : 1;
    if (kind === 'tea') { box(hx - 4, hy - 8, 9, 8, P.cream); R(hx - 3, hy - 7, 7, 1, P.gold); R(hx + 5 * d - (d < 0 ? 1 : 0), hy - 6, 2, 3, P.cream); for (let i = 0; i < 6; i++) { const ph = (tt * 1.4 + i / 6) % 1; pset(hx - 1 + Math.round(Math.sin(ph * 9 + i) * 1.5), hy - 10 - ph * 12, ph < .6 ? P.white : P.greyl); } }
    else if (kind === 'paper') {
      const ang = o.paperAng ?? 0, dx = Math.sin(ang) * d, dy = -Math.cos(ang), s = new Spr();
      for (let k = -4; k <= 22; k += .5) s.ell(dx * k, dy * k, 2.4, 2.4, k > 8 && k < 10 || k > 16 && k < 18 ? '#C9B89A' : P.paper);
      s.outline(BOSS.line); blit(s, hx, hy);
    } else if (kind === 'mega') {
      const ang = o.megaAng ?? 0, dx = Math.cos(ang) * d, dy = Math.sin(ang), nx = -dy, ny = dx, s = new Spr();
      for (let k = 0; k <= 18; k += .5) { const r = 2 + k * .42; for (let q = -r; q <= r; q += .5) s.set(dx * (k + 3) + nx * q, dy * (k + 3) + ny * q, k > 16 ? P.cream : (Math.abs(q) < 1 && k > 4 ? P.pink : P.red)); }
      s.outline(BOSS.line); blit(s, hx, hy);
    } else if (kind === 'phone') { box(hx - 3, hy - 9, 7, 11, P.ink2); R(hx - 2, hy - 8, 5, 8, P.cream); }
  };

  // ---------- coworkers: about 45 px from the hip up (o.full adds legs), seven shirts and five haircuts ----------
  const WK_SHIRT = ['#4A68B0', '#C05A3A', '#8F6CC8', '#D89A3A', '#E8D8C0', '#5A4485', '#B04A6A'], WK_HAIR = ['#1D1E26', '#3A2C2A', '#5A3A2C', '#2B2C36', '#6A4A3A'];
  // worker(x, y, { i, eyes: tired|wide|shut|happy|x|sleepy, mouth: flat|open|smile|sad, arms: type|up|phone|down|none, back, full, flip, lean, bob })
  const worker = (x, y, o = {}) => {
    const i = o.i ?? 0, sh = o.shirt || WK_SHIRT[i % 7], hr = o.hair || WK_HAIR[i % 5], tt = onTwos(o.t ?? T), sk = o.skin || (i % 3 === 1 ? '#E9B393' : '#FCDAC4'), skD = '#D49A7A';
    const s = new Spr(), style = o.style || ['short', 'bun', 'long', 'short', 'spiky'][i % 5], full = !!o.full, by = (full ? -13 : 0) + Math.round(o.bob || 0);
    if (full) { const lift = o.walk != null ? Math.floor(o.walk * 4) % 2 : 0; s.rect(-7, -13 - lift, 5, 11, o.pants || P.shade).rect(2, -13 - (1 - lift) * (o.walk != null ? 1 : 0), 5, 11, o.pants || P.shade).rect(-8, -2, 6, 2, '#1A1218').rect(2, -2, 6, 2, '#1A1218'); }
    s.ell(0, by - 9, 10, 9, sh, 2.4, [by - 18, by - 9]).rect(-10, by - 9, 21, 9, sh);
    s.shade((px, py) => px >= 6, [sh], tone(sh, -.25));
    const hy = by - 27;
    s.rect(-3, by - 20, 6, 3, skD);
    if (o.back) {
      s.ell(0, hy, 9, 9, hr).ell(-9, hy + 1, 2, 3, sk).ell(9, hy + 1, 2, 3, sk).hl(-5, 1, hy - 6, tone(hr, .2));
      if (style === 'bun') s.ell(0, hy - 10, 4, 3, hr);
    } else {
      s.hl(-3, 3, by - 18, tone(sh, -.45)).line(-3, by - 17, -1, by - 10, P.red).line(3, by - 17, 1, by - 10, P.red).rect(-2, by - 10, 5, 5, P.cream).hl(-1, 1, by - 8, P.blue);
      s.ell(0, hy, 9, 9, sk).ell(-9, hy + 1, 2, 3, sk).ell(9, hy + 1, 2, 3, sk);
      s.ell(0, hy - 3, 10, 8, hr, 2, [hy - 11, hy - 4]).hl(-8, 3, hy - 4, hr).hl(-6, -1, hy - 9, tone(hr, .2));
      if (style === 'long') s.rect(-10, hy - 4, 3, 13, hr).rect(8, hy - 4, 3, 13, hr); else s.rect(-10, hy - 4, 2, 4, hr).rect(9, hy - 4, 2, 4, hr);
      if (style === 'bun') s.ell(0, hy - 12, 4, 3, hr);
      if (style === 'spiky') for (let k = -8; k <= 6; k += 4) s.line(k, hy - 9, k + 2, hy - 13, hr);
      const E = o.eyes || 'tired', ey = hy + 1, ink = P.ink2;
      if (E === 'wide') s.rect(-6, ey - 1, 3, 3, P.white).set(-5, ey, ink).rect(3, ey - 1, 3, 3, P.white).set(4, ey, ink);
      else if (E === 'shut' || E === 'sleepy') s.hl(-6, -3, ey, ink).hl(3, 6, ey, ink);
      else if (E === 'happy') s.hl(-5, -4, ey - 1, ink).set(-6, ey, ink).set(-3, ey, ink).hl(4, 5, ey - 1, ink).set(3, ey, ink).set(6, ey, ink);
      else if (E === 'x') s.set(-6, ey - 1, ink).set(-4, ey - 1, ink).set(-5, ey, ink).set(-6, ey + 1, ink).set(-4, ey + 1, ink).set(4, ey - 1, ink).set(6, ey - 1, ink).set(5, ey, ink).set(4, ey + 1, ink).set(6, ey + 1, ink);
      else { s.hl(-6, -4, ey, ink).hl(4, 6, ey, ink).hl(-6, -4, ey - 1, skD).hl(4, 6, ey - 1, skD).hl(-6, -4, ey + 2, '#B9A6DE').hl(4, 6, ey + 2, '#B9A6DE'); }
      if (o.glasses ?? (i % 4 === 2)) { s.hl(-7, -3, ey - 2, ink).hl(3, 7, ey - 2, ink).set(-7, ey - 1, ink).set(-3, ey - 1, ink).set(3, ey - 1, ink).set(7, ey - 1, ink).hl(-2, 2, ey - 2, ink); }
      const M = o.mouth || 'flat', my = hy + 5, mc = '#8A3A3A';
      if (M === 'open') s.rect(-2, my - 1, 5, 3, '#5A1420'); else if (M === 'smile') s.hl(-2, 2, my, mc).set(-3, my - 1, mc).set(3, my - 1, mc); else if (M === 'sad') s.hl(-2, 2, my - 1, mc).set(-3, my, mc).set(3, my, mc); else s.hl(-2, 2, my, mc);
      if (o.blush) s.set(-7, my - 2, '#F09A8A').set(7, my - 2, '#F09A8A');
    }
    const A = o.arms || (o.back ? 'none' : 'type');
    if (A === 'type') { const f = Math.floor(tt * 10 + i * 3) % 2; s.rect(-12, by - 7 - f, 7, 3, sh).rect(-10, by - 5 - f, 4, 2, sk).rect(5, by - 6 - (1 - f), 7, 3, sh).rect(6, by - 4 - (1 - f), 4, 2, sk); }
    else if (A === 'up') { const w = Math.round(Math.sin(tt * 14 + i)); s.rect(-14 + w, by - 30, 4, 15, sh).rect(10 - w, by - 30, 4, 15, sh).ell(-12 + w, by - 31, 2.5, 2.5, sk).ell(12 - w, by - 31, 2.5, 2.5, sk); }
    else if (A === 'phone') { s.rect(4, by - 12, 4, 8, sh).rect(2, by - 18, 6, 9, P.ink2).rect(3, by - 17, 4, 6, P.cream); }
    else if (A === 'down') { s.rect(-13, by - 16, 3, 13, sh).rect(11, by - 16, 3, 13, sh).ell(-12, by - 2, 2, 2, sk).ell(12, by - 2, 2, 2, sk); }
    if (o.sweat) { const sy = hy - 4 + Math.floor(tt * 6) % 4; s.set(11, sy, P.white).set(11, sy + 1, '#D0C8F0'); }
    s.outline(P.ink); blit(s, Math.round(x), Math.round(y), !!o.flip, o.lean || 0);
    if (A === 'phone') glow(x + (o.flip ? -5 : 5), y + by - 14, 12, .4, '#F4E4D0');
    return { head: [Math.round(x), Math.round(y + hy)] };
  };
  // the boss's giant hand reaching in from above, palm down, fingers spread (pushes, stuffs, grabs)
  const bigHand = (x, y, o = {}) => {
    const s = new Spr(), C = BOSS;
    s.rect(-15, -120, 30, 104, C.suit).vl(10, -120, -17, C.suitD).vl(11, -120, -17, C.suitD).rect(-16, -18, 32, 6, C.shirt).hl(-16, 15, -13, '#D8CFC0');
    s.ell(0, -3, 15, 10, C.skin).rect(-14, -3, 28, 4, C.skin);
    const curl = o.grip ? 4 : 0;
    for (const [fx, fl] of [[-11, 11], [-4, 14], [3, 14], [10, 11]]) s.rect(fx - 2, 2, 5, fl - curl, C.skin).set(fx - 2, 2 + fl - curl - 1, C.skinD).hl(fx - 2, fx + 2, 6, C.skinD);
    s.rect(14, -8, 6, 10 - curl, C.skin).set(19, 1 - curl, C.skinD);
    s.outline(C.line); blit(s, Math.round(x), Math.round(y), !!o.flip, o.lean || 0);
  };
  // ---------- small UI pieces ----------
  const vlen = K.vlen;
  // the 牛马 Pro badge: a 黑哥黄 tile with two little horns
  const nmBadge = (cx, cy, t, s = 1) => {
    const w = Math.round(30 * s), h = Math.round(24 * s), x = Math.round(cx - w / 2), y = Math.round(cy - h / 2), hs = Math.max(3, Math.round(7 * s));
    for (let k = 0; k < hs; k++) { const tw = Math.max(1, Math.round(3 * s * (1 - k / hs)) + 1); R(x + Math.round(3 * s) - Math.round(k * .7), y - k, tw, 1, P.cream); R(x + w - Math.round(3 * s) - tw + Math.round(k * .7), y - k, tw, 1, P.cream); }
    rbox(x - 1, y - 1, w + 2, h + 2, P.y, P.ink); R(x + 1, y + 1, w - 2, 1, P.yl); R(x + 1, y + h - 2, w - 2, 1, P.yd);
    txt('牛马', cx, cy + .5, 9 * s, P.ink2, { stroke: false });
  };
  // a chat bubble from its left edge (o.right: from its right edge, in 黑哥黄); returns [x, y, w, h]
  const say = (s, x, y, o = {}) => {
    const size = o.size ?? 6, w = Math.round(vlen(s) * size + size * 1.8), h = Math.round(size * 1.8), x0 = Math.round(o.right ? x - w : x), y0 = Math.round(y - h / 2), fill = o.fill || (o.right ? P.y : P.white);
    rbox(x0, y0, w, h, fill, P.ink);
    if (o.tail !== false) { const tx = o.right ? x0 + w - 1 : x0; for (let k = 0; k < 3; k++) { R(o.right ? tx + k : tx - k, y0 + 3 + k, 1, 3 - k, P.ink); if (k < 2) pset(o.right ? tx + k : tx - k + 1, y0 + 4 + k, fill); } }
    txt(s, x0 + w / 2, y0 + h / 2 + .5, size, o.color || P.ink2, { stroke: false });
    return [x0, y0, w, h];
  };
  const avatar = (x, y, s, label = '老板', col = P.ink2, fg = P.y) => { rbox(x, y, s, s, col, P.ink); txt(label, x + s / 2, y + s / 2 + .5, s * .3, fg, { stroke: false }); };
  // a desktop window with a title bar and traffic lights; returns the body rect [x, y, w, h]
  // overlay type is drawn above every pixel, so anything that covers a spot drops the labels pushed before it
  const hideBehind = (x, y, w, h) => { for (let i = PX_TEXTS.length - 1; i >= 0; i--) { const T = PX_TEXTS[i]; if (T.x > x && T.x < x + w && T.y > y && T.y < y + h) PX_TEXTS.splice(i, 1); } };
  const win = (x, y, w, h, title, o = {}) => {
    x = Math.round(x); y = Math.round(y);
    if (o.occlude) hideBehind(x, y, w, h);
    if (o.shadow !== false) rr(x + 3, y + 4, w, h, '#05030A');
    rbox(x, y, w, h, o.bg || P.paper, P.ink); R(x + 1, y + 1, w - 2, 10, o.bar || '#EDE6D6'); R(x + 1, y + 11, w - 2, 1, '#D8CFC0');
    [P.red, P.y, P.greyl].forEach((c, i) => pellipse(x + 7 + i * 7, y + 6, 2, 2, c));
    if (title) txt(title, x + 29, y + 6.5, o.titleSize ?? 4.8, P.ink2, { stroke: false, align: 'left' });
    return [x + 1, y + 12, w - 2, h - 13];
  };
  // a phone: rounded body, notch, status bar (time, 3% battery); o.draw(x, y, w, h) fills the screen
  const phone = (x, y, w, h, o = {}) => {
    x = Math.round(x); y = Math.round(y);
    rr(x - 4, y - 4, w + 8, h + 8, '#05030A'); rr(x - 3, y - 3, w + 6, h + 6, o.body || P.shade); R(x - 4, y + 14, 1, 10, '#5A5670'); R(x + w + 3, y + 18, 1, 14, '#5A5670');
    R(x - 1, y - 1, w + 2, h + 2, '#05030A'); R(x, y, w, h, o.bg || P.paper);
    const bh = Math.max(7, Math.round(h * .07));
    R(x, y, w, bh, o.bar || '#EDE6D6'); R(Math.round(x + w / 2 - 9), y, 18, 3, '#05030A');
    txt(o.time || '23:47', x + 11, y + bh / 2 + .5, bh * .55, P.ink2, { stroke: false });
    box(x + w - 13, Math.round(y + bh / 2 - 2), 9, 5, P.paper, P.ink2); R(x + w - 12, Math.round(y + bh / 2 - 1), 1, 3, P.red); R(x + w - 4, Math.round(y + bh / 2 - 1), 1, 3, P.ink2);
    txt(o.batt || '3%', x + w - 20, y + bh / 2 + .5, bh * .5, P.red, { stroke: false });
    if (o.draw) o.draw(x, y + bh, w, h - bh);
  };
  const redBanner = (s, cx, cy, w, t, size = 9) => {
    const x0 = Math.round(cx - w / 2), h = 22;
    for (let i = 0; i < w; i++) { const wv = Math.sin(t * 2 + i * .09), d = Math.round(wv), c = wv > .5 ? '#C8303E' : wv < -.5 ? '#8A1A28' : '#B0202E'; R(x0 + i, cy - h / 2 + d, 1, h, c); pset(x0 + i, cy - h / 2 + d, P.gold); pset(x0 + i, cy + h / 2 - 1 + d, P.gold); }
    R(x0 - 2, cy - 14, 2, 27, P.goldd); R(x0 + w, cy - 14, 2, 27, P.goldd);
    txt(s, cx, cy, size, P.y);
  };
  const vbanner = (x, y, w, h, t, lines, col = '#7A1C2A') => {
    for (let i = 0; i < w; i++) { const wv = Math.sin(t * 1.6 + i * .2) * .9, c = wv > .4 ? tone(col, .12) : wv < -.4 ? tone(col, -.2) : col, notch = Math.max(0, Math.round(6 - Math.abs(i - w / 2) / 2)); R(x + i, y, 1, h - notch, c); }
    R(x, y, w, 2, P.gold); R(x, y + 2, w, 1, P.goldd); R(x + 2, y + 3, 1, h - 12, P.goldd); R(x + w - 3, y + 3, 1, h - 12, P.goldd);
    let ly = y + 14;   // each line steps by the mean of its own and the previous line's size, so a small 'Pro' under 马 no longer rides up into it
    lines.forEach(([s, size, c], k) => { if (k) ly += (lines[k - 1][1] + size) / 2 * 1.3 + 1; txt(s, x + w / 2, ly, size, c || P.y); });
  };
  const glassRain = (x0, y0, w, h, t, n = 40) => {
    for (let i = 0; i < n; i++) { const x = x0 + Math.floor(hash(i + 3) * w), sp = 40 + hash(i + 5) * 70, len = 3 + Math.floor(hash(i + 7) * 5), y = y0 + ((t * sp + hash(i + 9) * h) % h); for (let k = 0; k < len; k++) if (y - k >= y0 && y - k < y0 + h) pset(x, y - k, k === 0 ? '#C9C3DE' : '#6A6090'); }
    for (let i = 0; i < n / 2; i++) pset(x0 + Math.floor(hash(i + 31) * w), y0 + Math.floor(hash(i + 37) * h), '#8A80B8');
  };
  const cloudBank = (y, t, col, colL, sp, seed, amp = 1) => {
    for (let x = 0; x < PW; x++) { const u = x + t * sp, h = Math.round((10 + 7 * Math.sin(u * .045 + seed) + 5 * Math.sin(u * .113 + seed * 2.3) + 3 * Math.sin(u * .27 + seed)) * amp); R(x, y - h, 1, PH - y + h, col); pset(x, y - h, colL); if (Math.sin(u * .27 + seed) > .5) pset(x, y - h + 1, colL); }
  };

  // ---------- sets ----------
  // the 牛马 Pro launch: truss, moving-head beams, a big LED screen (o.scr(x, y, w, h, t) paints it), banners, a glossy
  // stage with a chasing LED lip, haze, and the crowd's heads in the dark under it (behind the subtitles)
  const BEAMS = [[84, '255,236,200', 0], [172, '208,176,255', 1.7], [308, '255,176,200', 3.1], [396, '255,236,200', 4.4]];
  const stage = (t, o = {}) => {
    const fy = 212, sx = o.sx ?? 104, sy = o.sy ?? 22, sw = o.sw ?? 272, sh = o.sh ?? 128;
    vgrad(0, PW, 0, fy, [[0, '#07050E'], [50, '#0E0A1C'], [130, '#191230'], [fy, '#24183A']]);
    for (let i = 0; i < 3; i++) glow(90 + i * 150 + Math.sin(t * .23 + i * 2) * 40, 150 + Math.sin(t * .31 + i) * 12, 110, .07, '#9A6AE8');
    const rail = '#4A4660', railL = '#8C88A6', zig = '#3A3650';
    for (let x = 0; x < PW; x += 12) { pline(x, 11, x + 6, 4, zig); pline(x + 6, 4, x + 12, 11, zig); }
    R(0, 3, PW, 2, railL); R(0, 11, PW, 2, rail);
    for (const tx of [22, 448]) { for (let y = 13; y < fy; y += 12) { pline(tx, y, tx + 10, y + 6, zig); pline(tx + 10, y + 6, tx, y + 12, zig); } R(tx - 1, 13, 2, fy - 13, railL); R(tx + 10, 13, 2, fy - 13, rail); }
    BEAMS.forEach(([bx, , ph], i) => { const a = Math.sin(t * .7 + ph) * .38, lx = bx + Math.round(Math.sin(a) * 3); box(bx - 5, 13, 10, 6, P.shade); R(lx - 2, 18, 5, 3, '#2B2238'); R(lx - 1, 20, 3, 1, i % 2 ? P.violetl : P.yl); });
    if (o.banners !== false) { vbanner(50, 22, 40, 118, t, [['牛', 12], ['马', 12], ['Pro', 8, P.cream]]); vbanner(390, 22, 40, 118, t, [['年', 9], ['度', 9], ['发', 9], ['布', 9], ['会', 9]]); }
    rbox(sx - 5, sy - 5, sw + 10, sh + 10, '#1A1426', '#05030A'); R(sx - 4, sy - 4, sw + 8, 1, '#3A3050'); R(sx, sy, sw, sh, P.night);
    if (o.scr) o.scr(sx, sy, sw, sh, t); else scrLogo(sx, sy, sw, sh, t);
    glow(sx + sw / 2, sy + sh / 2, sw * .55, o.scrA ?? .1, o.scrGlow || '#B48AFF');
    vgrad(0, PW, fy, fy + 22, [[0, '#3A2448'], [8, '#2A1A38'], [22, '#1A1026']]);
    R(sx + 6, fy + 3, sw - 12, 2, '#3A2A58'); R(sx + 20, fy + 7, sw - 40, 1, '#33244E'); R(0, fy, PW, 1, '#5A3A6A');
    R(0, fy + 22, PW, 3, '#140A1E');
    for (let x = 4, k = 0; x < PW; x += 16, k++) { const on = (Math.floor(t * 9) - k + 700) % 7 < 2; R(x, fy + 23, 7, 1, on ? P.y : '#4A2A18'); if (on) glow(x + 3, fy + 23, 8, .3, '#FFD86A'); }
    R(0, fy + 25, PW, PH - fy - 25, '#07050C');
    if (o.beams !== false) BEAMS.forEach(([bx, col, ph], i) => { const a = Math.sin(t * .7 + ph) * .38, len = (fy - 20) / Math.cos(a); beam(bx, 20, a, len, 3, 30, o.beamA ?? .15, col); glow(bx + Math.sin(a) * len, fy + 6, 26, .12, i % 2 ? '#D0B0FF' : '#FFE0B0'); });
    if (o.spot != null) pxFx({ type: 'spot', x: o.spot, y0: -6, y1: fy + 4, w0: 16, w1: o.spotW ?? 96, a: o.spotA ?? .32, col: '#FFE9B8' });
    if (o.crowd !== false) audience(t, o);
  };
  const scrLogo = (x, y, w, h, t) => {
    vgrad(x, x + w, y, y + h, [[0, '#120C2A'], [h, '#2A1A48']]);
    const cx = x + w / 2, cy = y + h / 2 - 8;
    nmBadge(cx, cy - 6, t, 1.5); txt('牛马 Pro', cx, cy + 32, 14, P.y); txt('年度发布会', cx, cy + 50, 6.5, P.greyl, { stroke: false });
    sparkle(cx, cy, 80, t, 14, P.yl);
  };
  const audience = (t, o = {}) => {
    for (let i = 0; i < 18; i++) {
      const x = 8 + i * 27 + Math.round(hash(i + 50) * 8), y = 262 + (i % 2) * 5, c = i % 3 ? '#140E20' : '#1A1228', bob = Math.round(Math.sin(t * (o.cheer ? 9 : 2) + i * 1.7) * (o.cheer ? 2 : .4));
      pellipse(x, y + 10 + bob, 16, 9, c); pellipse(x, y + bob, 8, 8, c);
      if (hash(i + 70) > .62 || (o.cheer && hash(i + 71) > .4)) { const px = x + 9, py = y - 14 + bob; R(px - 1, py + 6, 2, 8, c); box(px - 3, py - 2, 7, 10, P.ink2); R(px - 2, py - 1, 5, 8, Math.floor(t * 3 + i) % 5 ? P.cream : P.white); glow(px, py + 3, 10, .35, '#FFF4DE'); }
    }
  };
  // the open-plan office on a rainy night: a skyline through the glass with rain running down it, ceiling lights (one
  // dying), coworkers behind the partitions lit by their monitors; o.flash (0..1) is lightning
  const office = (t, o = {}) => {
    const wy0 = 14, wy1 = 128, fl = o.flash || 0;
    vgrad(0, PW, 0, wy0, [[0, '#120C1A'], [wy0, '#1E1428']]);
    vgrad(0, PW, wy0, wy1, fl > .05 ? [[0, '#4A3A7A'], [wy1 - wy0, '#A898D8']] : [[0, '#0A0716'], [50, '#151030'], [90, '#2A1E48'], [wy1 - wy0, '#3A2A5A']]);
    if (fl > .3) { let bx = 300 + Math.round(hash(Math.floor(t)) * 80), by = wy0; while (by < 90) { const nx = bx + Math.round((hash(by + bx) - .5) * 12), ny = by + 6; pline(bx, by, nx, ny, P.white); pline(bx + 1, by, nx + 1, ny, '#E8E0FF'); bx = nx; by = ny; } }
    for (let i = 0; i < 24; i++) { const bx = i * 21 - 6, bh = 24 + Math.floor(hash(i + 11) * 40), top = wy1 - bh; R(bx, top, 19, bh, fl > .05 ? '#5A4A88' : '#221A3C'); for (let j = 4; j < bh - 3; j += 6) for (let q = 3; q < 17; q += 5) if (hash(i * 17 + j * 3 + q) > .8) pset(bx + q, top + j, hash(i + j + q) > .5 ? P.gold : '#C9B8E8'); }
    for (let i = 0; i < 9; i++) { const bx = i * 56 - 10, bh = 44 + Math.floor(hash(i + 40) * 46), top = wy1 - bh; R(bx, top, 44, bh, fl > .05 ? '#3A2E60' : '#150F28'); R(bx + 20, top - 8, 1, 8, '#2A2240'); if (Math.sin(t * 3 + i * 2) > .6) pset(bx + 20, top - 9, P.red); for (let j = 6; j < bh - 4; j += 8) for (let q = 5; q < 40; q += 8) if (hash(i * 13 + j * 5 + q) > .7) R(bx + q, top + j, 3, 2, hash(i * 3 + j + q) > .4 ? P.gold : '#8A6A9A'); }
    glassRain(0, wy0, PW, wy1 - wy0, t, 70);
    for (const mx of [8, 162, 316, 470]) R(mx - 2, wy0, 4, wy1 - wy0, '#2A2238');
    R(0, wy0, PW, 2, '#2A2238'); R(0, wy1, PW, 3, '#3A3048'); R(0, wy1, PW, 1, '#5A4E70');
    vgrad(0, PW, wy1 + 3, 160, [[0, '#2A1E34'], [29, '#211830']]);
    [60, 180, 300, 420].forEach((lx, i) => { const off = i === (o.flicker ?? 2) && hash(Math.floor(t * 9)) > .62; R(lx - 24, 4, 48, 3, off ? '#4A4060' : P.cream); R(lx - 24, 7, 48, 1, P.grey); if (!off) glow(lx, 8, 46, .22, '#FFF1D8'); });
    const cw = o.coworkers ?? [[70, 0], [150, 1], [330, 2], [410, 3]];
    for (const [cx, i, wo] of cw) {
      const mx = cx + (i % 2 ? -23 : 23);
      worker(cx, 172, { i, t, bob: Math.sin(t * 2.5 + i * 2) > .7 ? -1 : 0, ...(wo || {}) });
      rbox(mx - 10, 140, 20, 16, P.shade, P.ink); R(mx - 8, 142, 16, 1, P.greyd); R(mx - 1, 156, 2, 3, P.shade);
      glow(cx, 146, 18, .2, '#DDE8FF');
    }
    R(0, 160, PW, 38, '#3A3450'); R(0, 158, PW, 3, P.grey); R(0, 158, PW, 1, P.greyl);
    for (let x = 80; x < PW; x += 120) R(x, 161, 2, 37, '#2A2440');
    vgrad(0, PW, 198, PH, [[0, '#2A2034'], [72, '#16101E']]); R(0, 198, PW, 1, '#1A1424');
    if (fl > .05) glow(PW / 2, 60, 300, fl * .35, '#E8E0FF');
  };
  // 黑哥's desk in the foreground (draw it after him): monitor from behind with the 牛马 logo and sticky notes (its light
  // on his face), keyboard lighting up as he types, mugs piling up (o.cups), a lamp, a bull plush, the plate 工位 A-996
  const myDesk = (x, t, o = {}) => {
    const top = o.top ?? 183, w = o.w ?? 300, x0 = Math.round(x - w / 2);
    if (o.monitor !== false) {
      const mx = Math.round(x + (o.mx ?? 66)), my = top - 46;
      R(mx - 3, my + 40, 6, 6, P.shade); R(mx - 11, top - 2, 22, 2, P.shade);
      rbox(mx - 31, my, 62, 42, P.shade, P.ink); R(mx - 29, my + 2, 58, 1, P.greyd); R(mx - 29, my + 39, 58, 1, '#1E1E28');
      nmBadge(mx, my + 21, t, .55);
      rbox(mx - 35, my + 5, 8, 8, P.y, P.ink); rbox(mx + 28, my + 12, 8, 8, P.pink, P.ink); rbox(mx + 27, my + 24, 8, 7, P.cream, P.ink);
      glow(mx - 46, my + 18, 40, o.glowA ?? .3, '#DDE8FF');
    }
    R(x0, top, w, 5, P.woodl); R(x0, top, w, 1, '#B07A50'); R(x0, top + 5, w, 2, P.woodd);
    vgrad(x0 + 6, x0 + w - 6, top + 7, PH, [[0, '#5A3A28'], [44, '#3A2418']]);
    rbox(x0 + 16, top + 14, 74, 26, '#4A2E20', '#2A1810'); R(x0 + 44, top + 25, 18, 2, P.gold); R(x0 + 44, top + 25, 18, 1, P.yl);
    if (o.plate !== false) { rbox(x0 + w - 104, top + 15, 76, 15, '#2A1A22', P.gold); txt(o.plate || '工位 A-996', x0 + w - 66, top + 22.5, 5.5, P.y, { stroke: false }); }   // false: no plate (a hard push-in drops it on the subtitle line)
    const kx = Math.round(x + (o.kx ?? -8)), ky = top - 4;
    rbox(kx - 27, ky, 54, 6, '#3A3446', P.ink); for (let i = 0; i < 10; i++) R(kx - 24 + i * 5, ky + 2, 3, 2, o.typing && hash(i * 7 + Math.floor(t * 14)) > .55 ? P.y : P.grey);
    if (o.typing) for (let i = 0; i < 4; i++) { const ph = (t * 3 + i / 4) % 1; pset(kx - 20 + Math.floor(hash(i + Math.floor(t * 3 + i / 4) * 5) * 40), ky - 1 - ph * 7, P.yl); }
    const cups = o.cups ?? 1;
    for (let i = 0; i < cups; i++) { const cx = x0 + 22 + (i % 4) * 9, cy = top - 8 - Math.floor(i / 4) * 8, c = i % 3 === 2 ? P.pink : P.cream; box(cx, cy, 8, 8, c); R(cx + 8, cy + 2, 2, 3, c); R(cx + 1, cy + 1, 6, 1, P.wood); }
    if (o.lamp !== false) { const lx = x0 + w - 26; R(lx - 6, top - 2, 12, 2, P.shade); pline(lx, top - 2, lx - 6, top - 22, P.greyd); pline(lx - 6, top - 22, lx + 6, top - 30, P.greyd); box(lx + 2, top - 34, 12, 7, P.y); glow(lx + 8, top - 26, 34, .32, '#FFD38A'); }
    if (o.plush !== false) { const px = x0 + w - 54; pellipse(px, top - 4, 6, 4, P.y); pellipse(px - 4, top - 9, 4, 4, P.y); R(px - 8, top - 15, 2, 3, P.cream); R(px - 2, top - 15, 2, 3, P.cream); pset(px - 5, top - 9, P.ink2); R(px - 6, top - 7, 3, 1, P.pink); }
  };
  // the boss's office at dusk: wood panelling, a gold-framed window onto the city, the red banner (o.banner), a shelf of
  // trophies with a waving lucky cat, a red carpet
  const bossRoom = (t, o = {}) => {
    vgrad(0, PW, 0, 152, [[0, '#3A2014'], [152, '#4A2A1A']]);
    for (let x = 0; x < PW; x += 40) { R(x, 0, 2, 152, '#2A160E'); R(x + 2, 0, 1, 152, '#5A3420'); }
    R(0, 150, PW, 4, '#7A4A2A'); R(0, 150, PW, 1, '#A06A3A'); vgrad(0, PW, 154, 200, [[0, '#3A1E12'], [46, '#2E180E']]);
    for (let x = 10; x < PW; x += 80) { R(x, 160, 60, 1, '#4A2A1A'); R(x, 160, 1, 32, '#4A2A1A'); R(x, 191, 60, 1, '#22100A'); R(x + 59, 160, 1, 32, '#22100A'); }
    frame(14, 14, 204, 128, { fill: false });
    vgrad(18, 214, 18, 138, [[0, '#3A2050'], [40, '#9A3A68'], [80, '#F07A4A'], [120, '#FFC27A']]);
    pellipse(150, 118, 14, 14, '#FFE58A'); pellipse(150, 118, 11, 11, '#FFF1C9');
    for (let i = 0; i < 4; i++) { const cx = 18 + ((i * 70 + t * 6) % 240) - 20, cy = 34 + i * 14; for (let k = -16; k <= 16; k++) { const px = Math.round(cx + k); if (px < 19 || px > 213) continue; const hh = Math.max(0, Math.round(3 - Math.abs(k) / 6)); R(px, cy - hh, 1, hh * 2 + 1, i % 2 ? '#C86A8A' : '#E08A8A'); } }
    for (let i = 0; i < 12; i++) { const bx = 18 + i * 17, bh = 14 + Math.floor(hash(i + 81) * 30); R(bx, 138 - bh, 16, bh, '#3A1A2A'); for (let j = 5; j < bh - 3; j += 6) if (hash(i * 9 + j) > .6) R(bx + 4 + (j % 2) * 6, 138 - bh + j, 2, 2, P.yl); }
    R(115, 18, 3, 120, P.gold); R(115, 18, 1, 120, P.yl); R(18, 76, 196, 3, P.gold); R(18, 76, 196, 1, P.yl);
    glow(150, 110, 120, .2, '#FFB070');
    if (o.banner !== false) redBanner(o.banner || '全面拥抱AI', 348, 30, 196, t);
    rbox(372, 54, 76, 40, '#2A1A22', P.gold); txt('年度', 410, 66, 5.5, P.yl, { stroke: false }); txt('优秀企业家', 410, 80, 6, P.y, { stroke: false });
    R(246, 106, 214, 4, '#7A4A2A'); R(246, 106, 214, 1, '#A06A3A'); R(246, 110, 214, 2, '#22100A');
    trophy(266, 106, t, 1); trophy(294, 106, t, .8);
    R(316, 86, 6, 20, '#7A1C2A'); R(323, 90, 5, 16, '#3A2A5A'); R(329, 84, 7, 22, P.goldd); R(337, 92, 4, 14, '#5A2448');
    luckyCat(426, 106, t);
    vgrad(0, PW, 200, PH, [[0, '#3A1E14'], [70, '#1E0E08']]);
    for (let y = 200; y < PH; y++) { const half = Math.round(lerp(64, 160, (y - 200) / 70)); R(240 - half, y, half * 2, 1, '#7A1C2A'); pset(240 - half + 2, y, P.gold); pset(240 + half - 3, y, P.gold); }
  };
  const trophy = (x, y, t, s = 1) => {
    const h = Math.round(22 * s), w = Math.round(14 * s);
    R(x - Math.round(w * .45), y - 3, Math.round(w * .9), 3, P.goldd); R(x - 1, y - Math.round(h * .45), 3, Math.round(h * .45) - 3, P.gold);
    for (let j = 0; j < Math.round(h * .55); j++) { const ww = Math.round(w / 2 * (1 - (j / (h * .55)) ** 2 * .6)); R(x - ww, y - h + j, ww * 2 + 1, 1, j < 2 ? P.yl : P.gold); }
    R(x - Math.round(w / 2) - 2, y - h + 2, 2, 5, P.goldd); R(x + Math.round(w / 2) + 1, y - h + 2, 2, 5, P.goldd);
    if (Math.sin(t * 2 + x) > .8) { pset(x - 2, y - h + 3, P.white); pset(x - 3, y - h + 4, P.white); }
  };
  const luckyCat = (x, y, t) => {
    const wave = Math.round(Math.sin(t * 6) * 2);
    pellipse(x, y - 7, 8, 7, P.cream); pellipse(x, y - 18, 7, 6, P.cream);
    R(x - 6, y - 26, 3, 3, P.cream); R(x + 4, y - 26, 3, 3, P.cream); pset(x - 5, y - 25, P.pink); pset(x + 5, y - 25, P.pink);
    pset(x - 3, y - 19, P.ink2); pset(x + 3, y - 19, P.ink2); R(x - 1, y - 16, 3, 1, P.redd);
    R(x - 6, y - 12, 13, 2, P.red); R(x - 1, y - 11, 3, 3, P.y);
    R(x + 7, y - 26 + wave, 4, 9, P.cream); R(x + 7, y - 27 + wave, 4, 2, P.pink);
    R(x - 6, y - 8, 4, 4, P.y); txt('福', x - 4, y - 6, 3, P.red, { stroke: false });
  };
  // the boss's desk (draw it after him): mahogany, a gold inlay, the 总经理 plate, tea steaming, a pen stand
  const bossDesk = (x, t, o = {}) => {
    const top = o.top ?? 186, w = o.w ?? 230, x0 = Math.round(x - w / 2);
    R(x0 - 6, top, w + 12, 6, '#6A2A1A'); R(x0 - 6, top, w + 12, 1, '#A04A2A'); R(x0 - 6, top + 4, w + 12, 1, P.gold);
    vgrad(x0, x0 + w, top + 6, PH, [[0, '#4A1A10'], [60, '#2A0E08']]);
    for (const px of [x0 + 12, x0 + Math.round(w / 2) + 6]) { rbox(px, top + 14, Math.round(w / 2) - 18, 36, '#3A140C', '#22080A'); R(px + 2, top + 16, Math.round(w / 2) - 22, 1, '#5A2418'); }
    if (o.plate !== false) { rbox(x - 32, top - 11, 64, 11, P.gold, P.goldd); R(x - 30, top - 10, 60, 1, P.yl); txt(o.plate || '总经理', x, top - 5.5, 5.5, P.ink2, { stroke: false }); }
    if (o.tea !== false) { const tx = x0 + w - 28; box(tx - 5, top - 9, 11, 9, P.cream); R(tx - 4, top - 8, 9, 1, P.gold); R(tx + 6, top - 7, 2, 4, P.cream); for (let i = 0; i < 8; i++) { const ph = (t * 1.2 + i / 8) % 1; pset(tx + Math.round(Math.sin(ph * 8 + i) * 2), top - 11 - ph * 16, ph < .5 ? P.white : P.greyl); } }
    R(x0 + 20, top - 12, 6, 12, P.goldd); pline(x0 + 22, top - 12, x0 + 19, top - 20, P.ink2); pline(x0 + 24, top - 12, x0 + 27, top - 19, P.red);
  };
  // 云端机房: server pods floating over violet clouds, data rising between them
  const cloudRoom = (t, o = {}) => {
    vgrad(0, PW, 0, PH, [[0, '#0E0A24'], [80, '#22194A'], [170, '#3E3070'], [PH, '#5A4A8A']]);
    for (let i = 0; i < 40; i++) { const x = Math.floor(hash(i + 3) * PW), y = Math.floor(hash(i + 9) * 120); if (Math.sin(t * (1 + hash(i)) * 3 + i) > -.3) pset(x, y, hash(i + 1) > .7 ? P.yl : P.greyl); }
    glow(240, 60, 160, .12, '#9A6AE8');
    cloudBank(150, t, '#4A3C7C', '#6A5A9A', 5, 1, 1.2);
    for (let i = 0; i < 10; i++) { const x = 20 + i * 47, ph = (t * .5 + hash(i)) % 1; for (let k = 0; k < 5; k++) pset(x, 160 - ph * 140 + k * 3, k ? '#7A6AB8' : P.violetl); }
    cloudBank(208, t, '#7A6AAE', '#B0A0E0', 12, 4, 1);
  };
  const cloudFront = t => cloudBank(266, t, '#9A8AC8', '#D0C8F0', 22, 9, .8);
  // a pod: a lit base ring, a glass capsule (rim and glints, drawn after whoever is in it), a status plate
  const podBase = (cx, fy, t, o = {}) => {
    pellipse(cx, fy + 4, 46, 9, '#1E1640'); pellipse(cx, fy + 2, 43, 7, '#3A2E66'); ringPx(cx, fy + 2, 43, 7, o.dead ? P.redd : P.gold);
    for (let k = 0; k < 10; k++) { const a = k / 10 * TAU + t * (o.dead ? 0 : 1.5), on = !o.dead || Math.floor(t * 4 + k) % 2; pset(cx + Math.cos(a) * 38, fy + 2 + Math.sin(a) * 5, o.dead ? (on ? P.red : P.redd) : P.yl); }
    glow(cx, fy, 50, o.dead ? .15 : .22, o.dead ? '#FF6A5A' : '#FFD86A');
  };
  const podGlass = (cx, fy, t, o = {}) => {
    ringPx(cx, fy - 52, 40, 52, '#B0A0E0', Math.PI, TAU); R(cx - 40, fy - 52, 1, 52, '#B0A0E0'); R(cx + 40, fy - 52, 1, 52, '#8A7AB8');
    pline(cx - 28, fy - 76, cx - 20, fy - 92, '#E8E4FF'); pline(cx - 24, fy - 70, cx - 18, fy - 82, '#E8E4FF'); pline(cx + 26, fy - 20, cx + 30, fy - 34, '#C9C3DE');
    if (o.status) { rbox(cx - 36, fy + 12, 72, 13, o.dead ? '#3A1020' : P.indigo2, o.dead ? P.red : P.gold); txt(o.status, cx, fy + 18.5, 5.5, o.dead ? P.pink : P.yl, { stroke: false }); }
  };
  // the bedroom at night: moon window, curtains moving, a moonbeam on the bed, the 23:47 clock on the nightstand
  const bedroom = (t, o = {}) => {
    vgrad(0, PW, 0, 196, [[0, '#0E0A1A'], [196, '#1C1430']]);
    rbox(36, 22, 118, 96, P.night, '#2A2238'); vgrad(39, 151, 25, 115, [[0, '#0C0822'], [90, '#2A1E4A']]);
    for (let i = 0; i < 14; i++) { const sx = 42 + Math.floor(hash(i + 5) * 104), sy = 28 + Math.floor(hash(i + 6) * 60); if (Math.sin(t * 2 + i * 1.3) > -.2) pset(sx, sy, i % 3 ? P.greyl : P.yl); }
    pellipse(120, 48, 10, 10, '#F8E9C6'); pset(116, 45, '#E0CFA6'); pset(123, 51, '#E0CFA6'); R(118, 46, 2, 2, '#E8D8B4');
    for (let i = 0; i < 7; i++) { const bx = 39 + i * 17, bh = 8 + Math.floor(hash(i + 61) * 18); R(bx, 115 - bh, 15, bh, '#140E28'); if (hash(i + 62) > .5) R(bx + 5, 115 - bh + 4, 2, 2, P.gold); }
    R(94, 25, 2, 90, '#2A2238'); R(39, 68, 112, 2, '#2A2238'); glow(120, 48, 40, .2, '#C8C0FF');
    for (const cx of [30, 160]) for (let i = 0; i < 16; i++) { const f = Math.sin(i * .9 + t * .8), h = 104 + Math.round(Math.sin(t * .9 + i * .3) * 2); R(cx - 8 + i, 16, 1, h, f > .3 ? '#4A3A6A' : f > -.4 ? '#3A2A5A' : '#2A1E44'); }
    R(18, 13, 164, 3, P.greyd);
    beam(110, 70, -.95, 280, 18, 60, .07, '220,210,255');
    R(244, 128, 228, 56, '#3A2234'); R(248, 132, 220, 48, '#4A2E40'); R(248, 132, 220, 1, '#6A4A5A'); R(240, 124, 8, 76, P.woodd); R(466, 124, 8, 76, P.woodd);
    R(236, 182, 240, 16, '#E8D8C0'); R(236, 182, 240, 1, P.white); rbox(268, 164, 64, 20, P.cream, P.grey);
    rbox(194, 176, 42, 50, P.wood, P.woodd); R(196, 178, 38, 2, P.woodl); R(210, 198, 10, 2, P.gold);
    rbox(198, 162, 24, 14, '#1A1218', P.ink); txt('23:47', 210, 169, 4.6, P.red, { stroke: false }); glow(210, 169, 14, .25, '#FF6A5A');
    vgrad(0, PW, 196, PH, [[0, '#2A1E30'], [74, '#140E1C']]); pellipse(150, 246, 110, 12, '#3A2A48');
  };
  const bedFront = (t, o = {}) => {
    const br = o.still ? 0 : Math.round(Math.sin(t * 1.8));
    for (let x = 236; x < 476; x++) { const h = 44 + Math.round(Math.sin(x * .05) * 3) + (x > 300 && x < 400 ? br : 0); R(x, 238 - h, 1, h + 40, Math.sin(x * .2) > .6 ? '#6A54A0' : '#5A4485'); pset(x, 238 - h, '#8A74C0'); }
  };
  // a block of flats at night: 8 × 9 windows lighting up one after another from o.first ([col, row]) once o.lit (s)
  // passes 0; in each lit window someone sits up and looks at a phone
  const building = (t, o = {}) => {
    vgrad(0, PW, 0, PH, [[0, '#0A0716'], [120, '#1A1236'], [225, '#2E2050'], [PH, '#3A2A5A']]);
    for (let i = 0; i < 30; i++) { const x = Math.floor(hash(i + 13) * PW), y = Math.floor(hash(i + 17) * 110); if (Math.sin(t * 2.4 + i * 1.7) > -.1) pset(x, y, i % 4 ? P.greyl : P.yl); }
    pellipse(420, 40, 11, 11, '#F8E9C6'); pellipse(425, 37, 9, 9, '#0E0A1E'); glow(418, 42, 40, .18, '#C8C0FF');
    for (let i = 0; i < 12; i++) { const bx = i * 42 - 10, bh = 60 + Math.floor(hash(i + 91) * 70); if (bx > 90 && bx < 360) continue; R(bx, 225 - bh, 38, bh, '#18122C'); for (let j = 6; j < bh - 4; j += 9) for (let q = 5; q < 34; q += 9) if (hash(i * 7 + j + q) > .75) R(bx + q, 225 - bh + j, 3, 3, hash(i + j * q) > .5 ? '#8A6A40' : '#4A3A6A'); }
    const bx = 120, bw = 240, top = 20;
    R(bx - 4, top - 4, bw + 8, 6, '#3A3050'); R(bx, top, bw, 225 - top, '#2A2240'); R(bx, top, 2, 225 - top, '#3A3254'); R(bx + bw - 2, top, 2, 225 - top, '#1E1830');
    rbox(150, top - 20, 30, 16, '#3A3050', P.ink); R(320, top - 26, 2, 22, P.greyd); if (Math.sin(t * 4) > .3) { pset(321, top - 27, P.red); glow(321, top - 27, 8, .5, '#FF5A5A'); }
    const lit = o.lit ?? 1e9, first = o.first || [4, 8];
    for (let r = 0; r < 9; r++) for (let c = 0; c < 8; c++) {
      const wx = bx + 8 + c * 29, wy = top + 8 + r * 22, d = Math.hypot(c - first[0], (r - first[1]) * 1.2), on = lit - d * (o.rate ?? .09), k = clamp(on / .25);
      R(wx - 1, wy - 1, 20, 16, '#1A1430');
      if (on <= 0) { R(wx, wy, 18, 14, '#120E24'); R(wx + 1, wy + 1, 7, 12, '#1A1430'); }
      else {
        R(wx, wy, 18, 14, k < 1 ? '#FFF4D8' : '#E8A050'); R(wx, wy + 9, 18, 5, k < 1 ? '#FFE0A0' : '#C07A40');
        const up = Math.round((1 - clamp(on / .35)) * 5), sx = wx + 6 + ((r + c) % 2) * 6;
        R(sx - 4, wy + 9 + up, 9, Math.max(0, 5 - up), '#2A1420'); pellipse(sx, wy + 6 + up, 3, 3, '#2A1420'); R(sx + 3, wy + 5 + up, 2, 3, P.white);
        if (k < 1) glow(wx + 9, wy + 7, 16, (1 - k) * .6, '#FFF1C9');
      }
      R(wx - 2, wy + 15, 22, 2, '#3A3254');
    }
    R(0, 225, PW, PH - 225, '#120E1E'); R(0, 225, PW, 1, '#2A2240');
    for (const lx of [60, 420]) { R(lx, 180, 2, 45, P.greyd); R(lx - 4, 178, 10, 3, P.greyd); glow(lx + 1, 182, 30, .3, '#FFD38A'); }
  };
  // a weekend living room: a lilac day sky through the window, curtains, a 周六 calendar, a sofa with a cat on it
  const home = (t, o = {}) => {
    vgrad(0, PW, 0, 196, [[0, '#E8D8C0'], [196, '#D4BFA0']]);
    rbox(28, 24, 136, 104, '#9AA8E8', '#8A6A4A'); vgrad(31, 161, 27, 125, [[0, '#9AA8E8'], [98, '#D8DEFA']]);
    for (let i = 0; i < 3; i++) { const cx = 31 + ((i * 60 + t * 5) % 170) - 20, cy = 44 + i * 22; for (let k = -12; k <= 12; k++) { const px = Math.round(cx + k); if (px < 32 || px > 160) continue; const hh = Math.max(0, Math.round(3 - Math.abs(k) / 5)); R(px, cy - hh, 1, hh * 2 + 1, P.white); } }
    R(95, 27, 2, 98, '#8A6A4A'); R(31, 74, 130, 2, '#8A6A4A'); glow(60, 40, 70, .3, '#FFF4D8');
    for (const cx of [24, 168]) for (let i = 0; i < 14; i++) { const f = Math.sin(i * .9 + t * 1.1); R(cx - 7 + i, 18, 1, 114 + Math.round(Math.sin(t * 1.2 + i * .4) * 2), f > .3 ? '#F0B0B8' : f > -.4 ? '#E8A0A8' : '#D08890'); }
    R(14, 15, 166, 3, '#8A6A4A');
    rbox(196, 28, 42, 46, P.paper, P.ink); R(197, 29, 40, 11, P.red); if (o.calText !== false) { txt('周六', 217, 34.5, 5, P.white, { stroke: false }); txt(o.day || '6', 217, 56, 14, P.ink2, { stroke: false }); }   // calText:false when a window covers the calendar
    rbox(262, 40, 56, 40, '#8A6A4A', P.ink); vgrad(265, 315, 43, 77, [[0, '#E8A06A'], [34, '#C05A3A']]); pellipse(290, 64, 8, 8, '#FFE58A');
    R(200, 130, 250, 50, '#C05A3A'); R(200, 130, 250, 2, '#D87050'); rbox(214, 138, 62, 38, P.y, '#9A3A26'); rbox(372, 138, 60, 38, P.cream, '#9A3A26');
    R(196, 176, 258, 22, '#A84A30'); R(196, 176, 258, 1, '#C86040'); rbox(184, 148, 22, 52, '#B0503A', '#7A2A1A'); rbox(444, 148, 22, 52, '#B0503A', '#7A2A1A');
    R(196, 198, 4, 6, P.woodd); R(450, 198, 4, 6, P.woodd);
    const tail = Math.round(Math.sin(t * 2.2) * 3);
    pellipse(330, 172, 13, 6, P.orange); pellipse(342, 167, 6, 5, P.orange); R(338, 160, 2, 3, P.orange); R(344, 160, 2, 3, P.orange); R(339, 167, 2, 1, P.ink2); R(344, 167, 2, 1, P.ink2);
    pline(317, 172, 310, 166 + tail, P.orange); pline(317, 173, 310, 167 + tail, '#E08A3A');
    vgrad(0, PW, 196, PH, [[0, '#B07A50'], [74, '#7A4A2A']]); R(0, 214, PW, 1, '#9A6A44'); R(0, 240, PW, 1, '#8A5A3B');
    pellipse(250, 240, 150, 18, '#B04A6A'); pellipse(250, 240, 138, 14, '#C05A7A');
  };
  // the meeting room: a whiteboard of KPI scribbles, a TV with a chart going up, the clock, the long table in front
  const meeting = (t, o = {}) => {
    vgrad(0, PW, 0, 196, [[0, '#2A2238'], [196, '#3A3050']]);
    rbox(36, 26, 210, 112, P.paper, P.grey); R(36, 138, 210, 4, P.grey); R(60, 134, 10, 3, P.red); R(74, 134, 10, 3, P.blue);
    txt('本周冲刺', 96, 42, 8, P.red, { stroke: false }); pline(50, 56, 220, 58, P.blued); txt('目标 ×3', 90, 74, 7, P.blued, { stroke: false }); txt('周末对齐', 170, 96, 6.5, P.red, { stroke: false });
    for (let i = 0; i < 3; i++) pline(150 + i * 4, 110 - i * 14, 210, 120 - i * 10, P.red);
    ringPx(196, 72, 22, 12, P.red);
    rbox(290, 34, 150, 86, '#120E1E', P.ink);
    for (let i = 0; i < 6; i++) { const h = Math.round((12 + i * 10) * (.85 + .15 * Math.sin(t * 2 + i))); R(306 + i * 20, 110 - h, 12, h, i === 5 ? P.y : P.violet); }
    pline(304, 104, 420, 46, P.red); pline(304, 105, 420, 47, P.red); R(414, 44, 7, 2, P.red); R(419, 44, 2, 7, P.red);
    rbox(450, 40, 22, 22, P.cream, P.ink); const a = t * 2; pline(461, 51, 461 + Math.round(Math.sin(a) * 7), 51 - Math.round(Math.cos(a) * 7), P.ink2); pline(461, 51, 466, 51, P.red);
    for (const cx of [90, 200, 310, 420]) { rbox(cx - 16, 160, 32, 40, '#24203A', P.ink); R(cx - 14, 162, 28, 2, '#3A3654'); }
    R(0, 196, PW, 8, P.woodl); R(0, 196, PW, 1, '#B07A50'); vgrad(0, PW, 204, PH, [[0, '#4A2C1C'], [66, '#2A1810']]);
  };
  // a train in a tunnel at rush hour, seen from outside: tunnel lights streak past, the car sways, a door window
  // (x 186..294, y 70..176) the shot fills with faces; glassGlare() goes on top
  const subway = (t, o = {}) => {
    R(0, 0, PW, PH, '#07050C');
    for (let i = 0; i < 7; i++) { const x = ((i * 110 - t * 1400) % 770 + 770) % 770 - 120; R(x, 14, 70, 2, '#FFE0A0'); R(x, 256, 90, 2, '#8A6A40'); glow(x + 35, 15, 30, .3, '#FFD38A'); }
    const sw = Math.round(Math.sin(t * 7) * .6);
    vgrad(0, PW, 26 + sw, 246 + sw, [[0, '#B8B0D0'], [110, '#9A94B8'], [220, '#7A7498']]);
    R(0, 26 + sw, PW, 2, P.greyl); R(0, 198 + sw, PW, 7, P.red); R(0, 205 + sw, PW, 2, P.redd);
    for (const wx of [24, 360]) { rbox(wx, 66 + sw, 100, 84, '#2A2238', '#5A5470'); for (let k = 0; k < 4; k++) { const hx = wx + 14 + k * 24, hy = 104 + sw + (k % 2) * 4; pellipse(hx, hy, 8, 8, '#1A1428'); pellipse(hx, hy + 18, 13, 10, ['#5A4485', '#3A3254', '#7A2A3A', '#2A2A3A'][k]); } }
    R(176, 40 + sw, 128, 206, '#A8A0C4'); R(239, 40 + sw, 2, 206, '#5A5470'); R(176, 40 + sw, 2, 206, '#5A5470'); R(302, 40 + sw, 2, 206, '#5A5470');
    rbox(184, 66 + sw, 112, 112, '#3A2A40', '#5A5470'); vgrad(186, 294, 68 + sw, 176 + sw, [[0, '#4A3A54'], [108, '#2A1E34']]);
    for (const [hx, i] of [[204, 4], [276, 6]]) { pellipse(hx, 104 + sw, 9, 9, '#1A1428'); pellipse(hx, 126 + sw, 15, 12, WK_SHIRT[i]); }
  };
  const glassGlare = (t, sw = 0) => { for (const [x0, w] of [[200, 3], [214, 1], [262, 2]]) for (let k = 0; k < 60; k++) { const x = x0 + Math.round(k * .5), y = 172 + sw - k; if (y > 68 + sw && x < 294) R(x, y, w, 1, '#D8D0EC'); } };
  // ---------- props ----------
  // the 黑锅: a cast-iron wok with a wooden grip, origin at the bowl's centre; sprRot it to tumble, o.gold for the reveal
  const WOK = {};
  const wokSpr = (gold = false) => {
    const key = gold ? 'g' : 'n'; if (WOK[key]) return WOK[key];
    const s = new Spr(), body = gold ? '#3A2A1A' : '#24202C', hi = gold ? '#FFD86A' : '#4A4458', hi2 = gold ? '#E8A93A' : '#3A3446', rim = gold ? '#FFE58A' : '#0E0B12';
    s.ell(0, 0, 22, 11, body, 2, [0, 11]).hl(-23, 23, -1, rim).hl(-22, 22, 0, rim);
    s.shade((x, y) => y > 0 && x < -6 && y < 6 && x > -18, [body], hi2).shade((x, y) => y > 1 && y < 4 && x > -15 && x < -9, [body, hi2], hi);
    s.rect(23, -2, 4, 3, '#2A1E18').rect(27, -3, 13, 4, '#8A5A3B').hl(28, 38, -3, '#B07A50').set(39, -1, '#5A3A2C');
    s.rect(-27, -2, 5, 3, body).set(-27, -2, rim);
    s.outline(gold ? '#5A3A12' : '#06040A'); return (WOK[key] = s);
  };
  // a document icon (16 × 20, dog-eared) with its format tag; kind: xlsx pptx docx pdf img wav mp4 zip
  const FILE = { xlsx: ['#E8A93A', 'XLS'], pptx: ['#E8384A', 'PPT'], docx: ['#4A68B0', 'DOC'], pdf: ['#B02A3A', 'PDF'], img: ['#9A6AE8', 'IMG'], wav: ['#FF8C9A', 'WAV'], mp4: ['#5A4485', 'MP4'], zip: ['#8C88A6', 'ZIP'] };
  const fileIcon = (kind, x, y, o = {}) => {
    const [col, tag] = FILE[kind] || FILE.docx, s = o.s ?? 1, w = Math.round(16 * s), h = Math.round(20 * s), x0 = Math.round(x - w / 2), y0 = Math.round(y - h / 2), d = Math.max(3, Math.round(5 * s));
    R(x0 - 1, y0 - 1, w + 2, h + 2, P.ink); R(x0, y0, w - d, h, P.paper); R(x0, y0 + d, w, h - d, P.paper);
    for (let k = 0; k < d; k++) { R(x0 + w - d + k, y0 + k, 1, 1, P.ink); R(x0 + w - d, y0 + k, k + 1, 1, '#D8CFC0'); } R(x0 + w - d, y0 + d - 1, d, 1, P.ink);
    for (let k = 0; k < 3; k++) R(x0 + 2, y0 + Math.round(4 * s) + k * Math.round(3 * s), w - d - 3 + (k ? d - 1 : 0), 1, '#C9C3DE');
    R(x0 + 1, y0 + h - Math.round(8 * s), w - 2, Math.round(7 * s), col); txt(tag, x0 + w / 2, y0 + h - Math.round(4.5 * s), 4.2 * s, P.white, { stroke: false });
    if (o.check) { box(x0 + w - 4, y0 - 4, 8, 8, P.y); txt('✓', x0 + w, y0 + .5, 5, P.ink2, { stroke: false }); }
  };
  const gear = (cx, cy, r, ang, col = P.gold, colD = P.goldd, teeth = 10) => {
    const s = new Spr(), ri = r * .78;
    s.ell(0, 0, ri, ri, col);
    for (let i = 0; i < teeth; i++) { const a = i / teeth * TAU; for (let q = -1.6; q <= 1.6; q += .5) for (let k = ri - 1; k <= r; k += .5) s.set(Math.cos(a) * k - Math.sin(a) * q, Math.sin(a) * k + Math.cos(a) * q, col); }
    s.ell(0, 0, r * .42, r * .42, colD).ell(0, 0, r * .2, r * .2, P.ink2);
    s.shade((x, y) => x + y > r * .5, [col], colD); s.outline(P.ink);
    sprRot(s, cx, cy, ang);
  };
  const pbar = (x, y, w, h, k, o = {}) => {
    rbox(x, y, w, h, o.bg || P.ink2, P.ink); const fw = Math.round((w - 4) * clamp(k));
    if (fw > 0) { R(x + 2, y + 2, fw, h - 4, o.col || P.y); R(x + 2, y + 2, fw, 1, o.colL || P.yl); }
    if (o.label) txt(o.label, x + w / 2, y + h / 2 + .5, o.size ?? h * .55, o.fg || P.white, { stroke: false });
  };
  // a tear-off calendar page; o.flip (0..1) curls it up and away
  const calPage = (x, y, w, h, o = {}) => {
    const f = o.flip || 0, hh = Math.round(h * (1 - f)), y0 = Math.round(y + h - hh);
    if (hh <= 0) return;
    R(x - 1, y0 - 1, w + 2, hh + 2, P.ink); R(x, y0, w, hh, o.bg || P.paper);
    const hb = Math.min(hh, Math.round(h * .28)); R(x, y0, w, hb, o.head || P.red);
    if (o.top && hb > 5 && !f) txt(o.top, x + w / 2, y0 + hb / 2 + .5, Math.min(hb * .6, w * .2), P.white, { stroke: false });   // a turning page shows its red head only
    if (o.big && hh > h * .55) txt(o.big, x + w / 2, y0 + hb + (hh - hb) / 2 + 1, o.bigSize ?? h * .4, o.bigCol || P.ink2, { stroke: false });
    if (f > 0) { R(x, y0, w, 1, P.white); R(x, y0 + 1, w, 1, '#D8CFC0'); }
  };
  const toggle = (x, y, k, o = {}) => {                                       // k: 0 off .. 1 on
    const w = o.w ?? 34, h = o.h ?? 16, x0 = Math.round(x - w / 2), y0 = Math.round(y - h / 2);
    rr(x0 - 1, y0 - 1, w + 2, h + 2, P.ink); rr(x0, y0, w, h, k > .5 ? P.y : P.greyd);
    const kx = Math.round(x0 + 2 + (w - h) * clamp(k)); pellipse(kx + h / 2 - 2, y0 + h / 2, h / 2 - 2, h / 2 - 2, P.white); pellipse(kx + h / 2 - 2, y0 + h / 2 + 1, h / 2 - 3, 1, '#D8CFC0');
  };
  // a heart monitor: the trace keeps beating (o.bpm), a bright head runs along it
  const ecg = (x, y, w, h, t, o = {}) => {
    rbox(x, y, w, h, '#120A16', o.rim || P.greyd); const mid = y + Math.round(h * .6), bpm = o.bpm ?? 1.6, head = (t * 60) % w;
    for (let i = 2; i < w - 2; i++) {
      const ph = ((i - head) / 40 * 1 + 100) % 1, v = ph < .05 ? -ph * 20 : ph < .08 ? -1 + (ph - .05) * 60 : ph < .11 ? .8 - (ph - .08) * 27 : 0, yy = mid + Math.round(v * h * .3 * (o.amp ?? 1));
      const age = (head - i + w) % w; if (age > w * .8) continue;
      pset(x + i, yy, age < 3 ? P.white : age < w * .3 ? P.red : P.redd);
    }
    if (o.label) txt(o.label, x + w - 14, y + 6, 4.5, P.pink, { stroke: false });
    if (bpm && Math.sin(t * bpm * TAU) > .9) pellipse(x + 6, y + 6, 2, 2, P.red);
  };
  // a cardboard box (o.gold for 高配版); open 0..1 swings the flaps out
  const cbox = (x, y, w, h, open, o = {}) => {
    const c = o.gold ? '#E8A93A' : '#C8925A', cD = o.gold ? '#8A5A22' : '#8A5A3A', cL = o.gold ? '#FFD86A' : '#E0B080', x0 = Math.round(x - w / 2), y0 = Math.round(y - h);
    const fl = Math.round(w * .5), a = clamp(open) * 2.3;
    for (const side of [-1, 1]) { const hx = side < 0 ? x0 : x0 + w, s = new Spr(); s.rect(0, -2, fl, 4, cL).hl(0, fl - 1, 1, cD); s.outline(P.ink); sprRot(s, hx, y0, side < 0 ? -a : Math.PI + a, false); }
    R(x0 - 1, y0 - 1, w + 2, h + 2, P.ink); R(x0, y0, w, h, c); R(x0 + w - 6, y0, 6, h, cD); R(x0, y0, w, 2, cL);
    R(Math.round(x - 4), y0, 8, Math.round(h * .45), o.gold ? '#FFE58A' : '#E8D0A8');
    if (o.label) { rbox(Math.round(x - o.lw / 2), Math.round(y0 + h * .5), o.lw, 14, o.gold ? P.ink2 : P.paper, P.ink); txt(o.label, x, y0 + h * .5 + 7.5, 6, o.gold ? P.y : P.ink2, { stroke: false }); }
    if (o.gold) sparkle(x, y0 + h / 2, w * .7, o.t ?? T, 8, P.yl);
  };
  const gradCap = (x, y, o = {}) => {
    const s = new Spr(); s.poly([[-16, 0], [0, -7], [16, 0], [0, 7]], P.ink2).rect(-8, 2, 16, 6, P.ink2).hl(-15, 15, 0, '#2E2A3A').set(0, 0, P.y);
    s.vl(10, 1, 9, P.y).rect(9, 9, 3, 3, P.y); s.outline('#05030A'); sprRot(s, x, y, o.ang || 0);
  };
  const cert = (x, y, w, h, o = {}) => {
    const x0 = Math.round(x - w / 2), y0 = Math.round(y - h / 2);
    R(x0 - 1, y0 - 1, w + 2, h + 2, P.ink); R(x0, y0, w, h, '#FFF6DC'); R(x0 + 2, y0 + 2, w - 4, 1, P.gold); R(x0 + 2, y0 + h - 3, w - 4, 1, P.gold); R(x0 + 2, y0 + 2, 1, h - 4, P.gold); R(x0 + w - 3, y0 + 2, 1, h - 4, P.gold);
    (o.lines || ['毕业证书']).forEach((s, k) => txt(s, x, y0 + 9 + k * (o.gap ?? 10), k ? 5.5 : 7, k ? P.ink2 : P.redd, { stroke: false }));
    pellipse(x0 + w - 12, y0 + h - 11, 7, 7, P.red); pellipse(x0 + w - 12, y0 + h - 11, 5, 5, '#C8303E'); txt('章', x0 + w - 12, y0 + h - 10.5, 4.5, P.yl, { stroke: false });
  };
  const moth = (x, y, t) => {
    const f = Math.floor(t * 16) % 2, c = '#B8A890', cD = '#8A7A68';
    R(x - 1, y - 2, 2, 6, cD);
    if (f) { R(x - 7, y - 4, 6, 4, c); R(x + 1, y - 4, 6, 4, c); pset(x - 5, y - 3, cD); pset(x + 4, y - 3, cD); }
    else { R(x - 5, y - 1, 4, 5, c); R(x + 1, y - 1, 4, 5, c); }
    pset(x - 2, y - 4, cD); pset(x + 1, y - 4, cD);
  };
  const wallet = (x, y, open, o = {}) => {
    const x0 = Math.round(x - 20), y0 = Math.round(y - 12);
    rbox(x0, y0, 40, 24, '#6A3A2A', P.ink); R(x0 + 2, y0 + 2, 36, 1, '#8A5A3B');
    if (open > 0) { const fh = Math.round(14 * clamp(open)); R(x0 + 3, y0 - fh, 34, fh, '#1A0E0A'); R(x0 + 2, y0 - fh - 1, 36, 2, '#8A5A3B'); }
    rbox(x0 + 26, y0 + 8, 14, 9, '#8A4A32', P.ink); pellipse(x0 + 34, y0 + 12, 1, 1, P.gold);
    if (o.empty) txt('空', x, y0 + 13, 7, P.cream, { stroke: false });
  };
  const coin = (x, y, t, s = 1) => {
    const w = Math.max(1, Math.round(Math.abs(Math.cos(t * 6)) * 5 * s)), h = Math.round(6 * s);
    R(Math.round(x - w), Math.round(y - h), w * 2 + 1, h * 2 + 1, P.goldd); R(Math.round(x - w + 1), Math.round(y - h + 1), Math.max(1, w * 2 - 1), h * 2 - 1, P.y); if (w > 2) R(Math.round(x - 1), Math.round(y - h + 3), 2, h * 2 - 5, P.goldd);
  };
  // the endless belt of work: rollers turning, a lit edge chasing toward 黑哥
  const conveyor = (x0, x1, y, t, o = {}) => {
    const sp = o.speed ?? 40;
    R(x0, y, x1 - x0, 10, '#2B2C36'); R(x0, y, x1 - x0, 1, P.greyl); R(x0, y + 9, x1 - x0, 1, '#14141A');
    for (let x = x0 + ((t * sp) % 14); x < x1; x += 14) R(Math.round(x), y + 1, 2, 8, '#3A3A48');
    for (let x = x0 + 8; x < x1; x += 30) { pellipse(x, y + 13, 4, 4, P.greyd); const a = t * sp / 4; pset(x + Math.round(Math.cos(a) * 3), y + 13 + Math.round(Math.sin(a) * 3), P.greyl); }
    R(x0, y + 17, x1 - x0, PH - y - 17, '#1A1624');
    for (let x = x0, k = 0; x < x1; x += 16, k++) R(x, y + 19, 8, 1, (Math.floor(t * 10) + k) % 6 < 2 ? P.y : '#4A2A18');
  };
  const podium = (cx, y, w, h, rank, o = {}) => {
    const x0 = Math.round(cx - w / 2), col = rank === 1 ? P.y : rank === 2 ? P.greyl : '#E0A070', colD = rank === 1 ? P.yd : rank === 2 ? P.grey : '#A86A40';
    R(x0 - 1, y - 1, w + 2, h + 2, P.ink); R(x0, y, w, h, col); R(x0, y, w, 2, tone(col, .4)); R(x0 + w - 6, y + 2, 6, h - 2, colD);
    txt(String(rank), cx - 3, y + Math.min(h / 2, 16) + 1, Math.min(h * .55, 16), rank === 1 ? P.ink2 : P.ink2, { stroke: false });
    if (o.label) txt(o.label, cx - 3, y + Math.min(h - 6, 30), 5.5, P.ink2, { stroke: false });
  };
  // the AI hologram the boss hugs: a violet wireframe globe turning, AI in the middle
  const holo = (cx, cy, r, t, o = {}) => {
    const a = o.a ?? 1; if (a <= 0) return;
    const col = o.col || P.violetl, colD = o.colD || '#6A4AB0';
    glow(cx, cy, r * 1.8, .3 * a, '#B48AFF');
    for (let k = 0; k < 6; k++) { const ph = t * .9 + k / 6 * Math.PI, rx = Math.abs(Math.cos(ph)) * r; ringPx(cx, cy, Math.max(1, rx), r, Math.cos(ph) > 0 ? col : colD); }
    for (const yy of [-.6, -.3, 0, .3, .6]) { const ry = Math.sqrt(1 - yy * yy) * r; ringPx(cx, cy + yy * r, ry, ry * .22, colD); }
    ringPx(cx, cy, r, r, col);
    txt('AI', cx, cy + .5, r * .55, P.white, { strokeColor: '#3A1A6A' });
    for (let i = 0; i < 6; i++) { const ph = (t * .6 + i / 6) % 1; pset(cx + Math.round(Math.sin(i * 2.1) * r * .9), cy + r - ph * r * 2.2, col); }
    if (o.base !== false) { pellipse(cx, cy + r + 12, r * .8, 4, '#2A1E44'); ringPx(cx, cy + r + 12, r * .8, 4, P.violet); beam(cx, cy + r + 12, Math.PI, r * 2.2, r * .7, r * .9, .18 * a, '208,176,255'); }
  };
  const CAR = {};
  const carSpr = () => {
    if (CAR.s) return CAR.s;
    const s = new Spr(), b = '#4A68B0', bD = '#24305A', bL = '#8AA0E0';
    s.poly([[-20, -2], [-16, -8], [-6, -10], [2, -16], [12, -16], [18, -9], [22, -7], [22, 0], [-20, 0]], b);
    s.shade((x, y) => y > -4, [b], bD).hl(-14, 16, -9, bL).rect(4, -14, 7, 4, '#C9C3DE').rect(-2, -10, 5, 3, '#C9C3DE');
    s.ell(-11, 1, 5, 5, '#14121A').ell(-11, 1, 2, 2, P.greyl).ell(13, 1, 5, 5, '#14121A').ell(13, 1, 2, 2, P.greyl);
    s.rect(-22, -9, 3, 7, bD).hl(-24, -19, -9, P.red); s.outline('#06040A'); return (CAR.s = s);
  };
  const crown = (x, y, s = 1) => {
    const sp = new Spr(); sp.poly([[-12, 0], [-14, -14], [-6, -6], [0, -17], [6, -6], [14, -14], [12, 0]], P.y).rect(-12, -2, 25, 4, P.yd);
    sp.set(0, -12, P.red).set(-10, -8, P.pink).set(10, -8, P.pink).hl(-9, -5, -3, P.yl); sp.outline(P.goldd); sprRot(sp, x, y, 0, false, s);
  };
  const star5 = (cx, cy, r, col = P.y, colD = P.yd) => {
    const s = new Spr(), pts = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * .45 : r; pts.push([Math.cos(a) * rr2, Math.sin(a) * rr2]); }
    s.poly(pts, col); s.shade((x, y) => x + y > 1, [col], colD); s.outline(P.ink); blit(s, Math.round(cx), Math.round(cy));
  };
  // a speech bubble with an arbitrary tail point [tx, ty]
  const bubble = (x, y, w, h, o = {}) => {
    x = Math.round(x); y = Math.round(y); const fill = o.fill || P.white; hideBehind(x, y, w, h);
    if (o.tail) { const [tx, ty] = o.tail, bx = clamp(tx, x + 6, x + w - 6), by = ty > y ? y + h - 2 : y + 2; const s = new Spr(); s.poly([[bx - 4 - x, by - y], [bx + 4 - x, by - y], [tx - x, ty - y]], fill); s.outline(P.ink); blit(s, x, y); }
    rbox(x, y, w, h, fill, P.ink); if (o.tail) { const [tx, ty] = o.tail, bx = clamp(tx, x + 6, x + w - 6); R(bx - 3, ty > y ? y + h - 1 : y, 7, 1, fill); }
    if (o.text) txt(o.text, x + w / 2, y + h / 2 + .5, o.size ?? 7, o.color || P.ink2, { stroke: false });
  };
  const thought = (x, y, w, h, o = {}) => {
    x = Math.round(x); y = Math.round(y); const fill = o.fill || P.white; hideBehind(x, y, w, h);
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, px = x + w / 2 + Math.cos(a) * (w / 2 - 6), py = y + h / 2 + Math.sin(a) * (h / 2 - 5); pellipse(px, py, 9, 7, P.ink); }
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, px = x + w / 2 + Math.cos(a) * (w / 2 - 6), py = y + h / 2 + Math.sin(a) * (h / 2 - 5); pellipse(px, py, 8, 6, fill); }
    pellipse(x + w / 2, y + h / 2, w / 2 - 4, h / 2 - 3, fill);
    if (o.from) { const [fx, fy] = o.from; for (let k = 1; k <= 2; k++) { const px = lerp(fx, x + w / 2, k * .28), py = lerp(fy, y + h, k * .28), r = 1 + k; pellipse(px, py, r + 1, r + 1, P.ink); pellipse(px, py, r, r, fill); } }
  };
  const likeBtn = (x, y, k, o = {}) => {                                       // k: press 0..1
    const s = 1 - .12 * clamp(k), w = Math.round(48 * s), h = Math.round(44 * s), x0 = Math.round(x - w / 2), y0 = Math.round(y - h / 2) + Math.round(clamp(k) * 2);
    rr(x0 - 1, y0 - 1, w + 2, h + 2, P.ink); rr(x0, y0, w, h, o.on ? P.red : P.ink2); R(x0 + 2, y0 + 1, w - 4, 1, o.on ? P.pink : P.greyd);
    const hx = x0 + w / 2, hy = y0 + h / 2 - 2;
    const sp = new Spr(); sp.ell(-4, -2, 5, 5, P.white).ell(4, -2, 5, 5, P.white).poly([[-9, -1], [9, -1], [0, 10]], P.white); blit(sp, Math.round(hx), Math.round(hy));
  };
  const heart = (cx, cy, r, col = P.red, colL = P.pink) => {
    const sp = new Spr(); sp.ell(-r * .5, -r * .2, r * .55, r * .55, col).ell(r * .5, -r * .2, r * .55, r * .55, col).poly([[-r * 1.02, 0], [r * 1.02, 0], [0, r * 1.05]], col);
    sp.shade((x, y) => x < -r * .3 && y < -r * .1 && y > -r * .55, [col], colL); sp.outline(P.ink); blit(sp, Math.round(cx), Math.round(cy));
  };
  const arrow = (x0, y0, x1, y1, o = {}) => {
    pline(x0, y0, x1, y1, o.col || P.woodl); pline(x0, y0 + 1, x1, y1 + 1, '#5A3A2C');
    const a = Math.atan2(y1 - y0, x1 - x0), back = (k, s) => [x0 + Math.cos(a) * k - Math.sin(a) * s, y0 + Math.sin(a) * k + Math.cos(a) * s];
    for (const s of [-3, 3]) { const [px, py] = back(2, s), [qx, qy] = back(7, s * 1.6); pline(px, py, qx, qy, P.red); }
    const [hx, hy] = [x1, y1]; const sp = new Spr(); sp.poly([[0, -3], [7, 0], [0, 3]], P.greyl); sp.outline(P.ink); sprRot(sp, hx, hy, a);
  };
  const gpuCard = (x, y, o = {}) => {
    const x0 = Math.round(x - 40), y0 = Math.round(y - 15);
    rbox(x0, y0, 80, 30, '#2B2C36', P.ink); R(x0 + 2, y0 + 2, 76, 1, '#4A4660');
    for (const fx of [x0 + 20, x0 + 52]) { pellipse(fx, y0 + 15, 10, 10, '#14121A'); const a = (o.t ?? T) * 18; for (let k = 0; k < 4; k++) pline(fx, y0 + 15, fx + Math.round(Math.cos(a + k * 1.57) * 8), y0 + 15 + Math.round(Math.sin(a + k * 1.57) * 8), P.greyd); pellipse(fx, y0 + 15, 2, 2, P.red); }
    for (let i = 0; i < 9; i++) R(x0 + 8 + i * 7, y0 + 30, 4, 4, P.gold);
    R(x0 + 70, y0 + 6, 6, 18, P.y);
  };
  const ruler = (x, y, w, o = {}) => {
    rbox(x, y, w, 14, P.y, P.ink); for (let i = 0; i <= 10; i++) { const tx = Math.round(x + 4 + i * (w - 8) / 10); R(tx, y + 1, 1, i % 5 ? 4 : 7, P.ink2); }
    txt('0', x + 4, y + 10.5, 4.5, P.red, { stroke: false });
  };
  // the hamster wheel 黑哥 runs in: spokes turn with ang
  const wheel = (cx, cy, r, ang, o = {}) => {
    for (const rr2 of [r, r - 1]) ringPx(cx, cy, rr2, rr2, P.greyl); ringPx(cx, cy, r - 5, r - 5, P.grey);
    for (let k = 0; k < 16; k++) { const a = ang + k / 16 * TAU; pline(cx + Math.cos(a) * (r - 5), cy + Math.sin(a) * (r - 5), cx + Math.cos(a) * r, cy + Math.sin(a) * r, P.grey); }
    for (let k = 0; k < 6; k++) { const a = ang + k / 6 * TAU; pline(cx, cy, cx + Math.cos(a) * (r - 5), cy + Math.sin(a) * (r - 5), '#5A5670'); }
    pellipse(cx, cy, 4, 4, P.gold); pline(cx, cy, cx - 22, cy + r + 18, P.greyd); pline(cx, cy, cx + 22, cy + r + 18, P.greyd);
    R(cx - 30, cy + r + 17, 60, 4, P.greyd);
  };
  // the interface cable: a sagging line with a lit plug and pulses running along it
  const cable = (x0, y0, x1, y1, t, o = {}) => {
    const sag = o.sag ?? 30, n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 2), k1 = clamp(o.k ?? 1);
    for (let i = 0; i <= n * k1; i++) { const u = i / n, x = lerp(x0, x1, u), y = lerp(y0, y1, u) + Math.sin(u * Math.PI) * sag; R(Math.round(x), Math.round(y), 2, 2, P.ink2); pset(x, y, '#3A3446'); }
    for (let p = 0; p < 3; p++) { const u = ((t * .8 + p / 3) % 1) * k1, x = lerp(x0, x1, u), y = lerp(y0, y1, u) + Math.sin(u * Math.PI) * sag; R(Math.round(x), Math.round(y), 2, 2, P.y); }
    const u = k1, px = lerp(x0, x1, u), py = lerp(y0, y1, u) + Math.sin(u * Math.PI) * sag; rbox(Math.round(px) - 4, Math.round(py) - 3, 9, 7, P.y, P.ink); R(Math.round(px) + 5, Math.round(py) - 2, 3, 1, P.greyl); R(Math.round(px) + 5, Math.round(py) + 1, 3, 1, P.greyl);
  };
  const clockFace = (cx, cy, r, ang, o = {}) => {
    pellipse(cx, cy, r + 1, r + 1, P.ink); pellipse(cx, cy, r, r, o.face || P.cream);
    for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; pset(cx + Math.cos(a) * (r - 2), cy + Math.sin(a) * (r - 2), P.ink2); }
    pline(cx, cy, cx + Math.round(Math.sin(ang / 12) * r * .5), cy - Math.round(Math.cos(ang / 12) * r * .5), P.ink2);
    pline(cx, cy, cx + Math.round(Math.sin(ang) * r * .8), cy - Math.round(Math.cos(ang) * r * .8), P.red);
  };
  // the boss's photo of the whiteboard: k = 0 a blur of big blocks, 1 sharp (scribbles and boxes)
  const wbPhoto = (x, y, w, h, k) => {
    R(x - 1, y - 1, w + 2, h + 2, P.ink); R(x, y, w, h, '#E8E4F0');
    if (k > .02) {
      const ink = '#24305A';
      pline(x + 8, y + 10, x + w * .55, y + 12, ink); pline(x + 8, y + 18, x + w * .4, y + 19, ink); rbox(x + w * .58, y + 8, w * .3, h * .3, '#E8E4F0', P.red);
      pline(x + w * .25, y + h * .55, x + w * .58, y + h * .45, P.red); pline(x + 10, y + h * .7, x + w * .7, y + h * .72, ink); pline(x + 10, y + h * .82, x + w * .5, y + h * .84, ink);
      txt('Q4', x + w * .73, y + h * .23, 6, P.red, { stroke: false });
    }
    if (k < .98) { const b = Math.max(4, Math.round(12 * (1 - k)) * 2 / 2 + 4); for (let j = 0; j < h; j += b) for (let i = 0; i < w; i += b) { const v = hash(Math.floor(i / b) * 7 + Math.floor(j / b) * 13 + 3); if (hash(i * 3 + j * 5) > k) R(x + i, y + j, Math.min(b, w - i), Math.min(b, h - j), v > .8 ? '#8A90B8' : v > .55 ? '#B8B4CC' : v > .3 ? '#D4D0E0' : '#C8B8C8'); } }
  };
  // a voice message: a bar with a waveform and the length; o.play (0..1) lights the bars up to that point
  const voiceMsg = (x, y, w, o = {}) => {
    rbox(x, y, w, 16, o.fill || P.white, P.ink); txt(o.len || '59″', x + w - 12, y + 8.5, 5.5, P.ink2, { stroke: false });
    for (let i = 0; i < (w - 30) / 3; i++) { const hh = 2 + Math.round(hash(i + 5) * 8), on = o.play != null && i / ((w - 30) / 3) < o.play; R(x + 6 + i * 3, y + 8 - hh / 2, 2, hh, on ? P.y : P.greyd); }
    if (o.tag) { rbox(x + 4, y - 11, vlen(o.tag) * 5 + 8, 10, P.red, P.ink); txt(o.tag, x + 8 + vlen(o.tag) * 2.5, y - 5.5, 5, P.white, { stroke: false }); }
  };
  const priceTag = (x, y, s, o = {}) => {
    const w = Math.round(vlen(s) * (o.size ?? 8) + 20), h = Math.round((o.size ?? 8) * 2), x0 = Math.round(x - w / 2), y0 = Math.round(y - h / 2);
    const sp = new Spr(); sp.poly([[0, h / 2], [8, 0], [w, 0], [w, h], [8, h]], o.fill || P.y); sp.outline(P.ink); blit(sp, x0, y0);
    pellipse(x0 + 8, y0 + h / 2, 2, 2, P.ink2); txt(s, x0 + w / 2 + 4, y0 + h / 2 + .5, o.size ?? 8, o.color || P.ink2, { stroke: false });
  };
  // an RPG equipment slot: frame, icon, label; k lights it (0..1)
  const slot = (x, y, label, k, drawIcon) => {
    const on = k > .5; rbox(x, y, 40, 40, on ? '#3A2A18' : '#1A1426', on ? P.y : P.greyd); if (on) { R(x + 1, y + 1, 38, 1, P.yl); glow(x + 20, y + 20, 30, .35 * k, '#FFD86A'); }
    drawIcon(x + 20, y + 18, on); txt(label, x + 20, y + 47, 5.5, on ? P.y : P.grey);
  };
  const signal = (x, y, t, o = {}) => {
    for (let k = 1; k <= 3; k++) { const on = (Math.floor(t * 4) % 4) >= k; ringPx(x, y, k * 5, k * 5, on ? (o.col || P.y) : P.greyd, -Math.PI * .8, -Math.PI * .2); }
    R(x - 1, y - 1, 2, 2, o.col || P.y);
  };
  // a cube (an isometric box) for the project blocks; o.crack shows a split
  const cube = (cx, cy, s, col, o = {}) => {
    const sp = new Spr(), h = s / 2;
    sp.poly([[-s, -h], [0, -s], [s, -h], [0, 0]], tone(col, .3)).poly([[-s, -h], [0, 0], [0, s], [-s, h]], col).poly([[0, 0], [s, -h], [s, h], [0, s]], tone(col, -.3));
    if (o.crack) sp.line(-2, -s + 2, 2, -2, P.ink).line(2, -2, -1, s - 2, P.ink);
    sp.outline(P.ink); sprRot(sp, cx, cy, o.ang || 0);
  };

  return {
    P, txt, glow, rr, rbox, tone, blit, sprRot, ringPx, beam, hq, mdl, phones, boss, BOSS, worker, bigHand, WK_SHIRT,
    nmBadge, say, avatar, win, phone, redBanner, vbanner, glassRain, cloudBank,
    stage, scrLogo, audience, office, myDesk, bossRoom, trophy, luckyCat, bossDesk, cloudRoom, cloudFront, podBase, podGlass,
    bedroom, bedFront, building, home, meeting, subway, glassGlare,
    wokSpr, fileIcon, gear, pbar, calPage, toggle, ecg, cbox, gradCap, cert, moth, wallet, coin, conveyor, podium, holo, carSpr, crown, star5,
    bubble, thought, likeBtn, heart, arrow, gpuCard, ruler, wheel, cable, clockFace, wbPhoto, voiceMsg, priceTag, slot, signal, cube,
  };
};
