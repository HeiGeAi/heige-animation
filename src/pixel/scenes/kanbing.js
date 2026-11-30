// scenes/kanbing.js: V064「爸妈拿 AI 看病，只信 AI 不信医生」（黑哥 Dots HQ20 本地克隆声音 2026-10-27）, the third film of the
// 「把 AI 用明白」series in the block world (voxel.js), after V053 and V058. A hospital at night built of soft blocks: the
// lobby notice board (the fake notice), the ER with a CT ring and a light box, the waiting bench, a consulting room, and a
// small test stage where DeepSeek meets a robot playing the 62-year-old auntie. The AI is the phone in the patient's hand.
// Real material (the notice photo, news pages, the regulation, DeepSeek's real answers) is rendered by V064 工程's Remotion
// project and laid into the game window's slot afterwards (window.KANBING_SLOTS lists when).
// Anti-moiré (V053 fan feedback): VX.setMip, the soft block set, no bright tiled walls, emissive blocks only as accents.
//   node render.mjs --page=pixel.html --loop=pxKanbing --stills=3,9.2 --out=out/x
(() => {
  const { B } = VX;
  const G = 12;
  const clamp01 = v => Math.max(0, Math.min(1, v)), sm = v => { v = clamp01(v); return v * v * (3 - 2 * v); };
  const seg01 = (t, a, b) => clamp01((t - a) / (b - a)), lerp = (a, b, k) => a + (b - a) * k;
  const hh = (a, b = 0) => { const v = Math.sin(a * 91.3 + b * 47.7 + 13.1) * 43758.5453; return v - Math.floor(v); };
  const DD = window.KANBING_DATA;
  const SFX = window.KANBING_SFX = [];     // [t, sound, dB] for the mixer (sounds: out/video/shuohua/sfx, synthesized)
  const sfx = (t, name, db = -12) => SFX.push([+t.toFixed(3), name, db]);
  const SLOTS = window.KANBING_SLOTS = []; // [t0, t1, inlay]: when the GUI slot is open and which Remotion inlay plays in it
  const GUI = { x: 300, y: 150, w: 1320, h: 750 };
  const VXE = [];   // block edits the shots ask for: [t, x, y, z, block name]
  let BUILT = false;

  // ======================================================================================= the hospital
  // lobby wall with the notice board in the north; the ER in the west; the waiting bench along the corridor; the
  // consulting room in the east; the test stage south-east; the entrance south of the lobby.
  const NB = { x: 104.5, y: G + 4.5, z: 43.05 };          // notice board centre, front face
  const ER = { x: 82, z: 58 }, BED = { x: 82, z: 61 }, LBOX = { x: 88, z: 55 }, ERDOOR = { x: 84, z: 66 };
  const BENCH = { x0: 92, x1: 110, z: 71 };
  const ROOM = { x: 121, z: 58 };                          // the consulting desk
  const LAB = { x: 124, z: 86 };                           // the test stage
  const GATE = { x: 104, z: 50 };
  const PLAZA = { x0: 66, x1: 150, z0: 30, z1: 118 };
  function buildWorld() {
    VX.reset();
    VX.setMip(1.5);
    const rectD = (x, z) => Math.hypot(Math.max(PLAZA.x0 - x, 0, x - PLAZA.x1), Math.max(PLAZA.z0 - z, 0, z - PLAZA.z1));
    for (let x = 0; x < VX.SX; x++) for (let z = 0; z < VX.SZ; z++) {
      const far = clamp01((rectD(x, z) - 2) / 26);
      const n = 3 * Math.sin(x * .06 + .4) + 2.6 * Math.cos(z * .05 + 1.1) + 4 * Math.max(0, Math.sin(x * .045 + z * .03));
      const h = Math.min(30, G + Math.round(Math.max(0, n + 2) * far * 1.6));
      for (let y = 0; y <= h; y++) VX.set(x, y, z, y === 0 ? B.bedrock : y === h && y > G ? B.terra : y < G ? B.stoneSoft : (far > 0 ? B.stoneSoft : B.floorSoft));
    }
    // the lobby wall and the notice board; a 黑哥青 sign with a cream cross above it
    VX.fill(94, G + 1, 40, 114, G + 8, 41, B.stoneSoft);
    VX.fill(101, G + 3, 41, 107, G + 6, 41, B.plankSoft); VX.fill(102, G + 3, 42, 106, G + 5, 42, B.paperSoft);
    VX.fill(102, G + 8, 41, 106, G + 10, 41, B.bannerBlue); VX.fill(104, G + 8, 42, 104, G + 10, 42, B.paperSoft); VX.fill(103, G + 9, 42, 105, G + 9, 42, B.paperSoft);
    for (const x of [97, 111]) { VX.set(x, G + 1, 44, B.log); VX.set(x, G + 2, 44, B.lamp); }
    // the ER: low walls so the camera sees in, the CT ring with its bed, the light box, the door gap
    for (let x = 76; x <= 90; x++) for (const z of [52, 66]) if (!(z === 66 && Math.abs(x - ERDOOR.x) <= 1)) VX.fill(x, G + 1, z, x, G + 2, z, B.stoneSoft);
    for (let z = 52; z <= 66; z++) { VX.fill(76, G + 1, z, 76, G + 2, z, B.stoneSoft); VX.fill(90, G + 1, z, 90, G + 2, z, B.stoneSoft); }
    for (let dx = -2; dx <= 2; dx++) for (let dy = 0; dy <= 4; dy++) { const edge = Math.abs(dx) === 2 || dy === 0 || dy === 4; if (edge) VX.set(ER.x + dx, G + 1 + dy, ER.z, B.paperSoft); }
    VX.fill(BED.x, G + 1, ER.z + 1, BED.x, G + 1, BED.z + 2, B.plankSoft); VX.fill(BED.x, G + 2, ER.z + 1, BED.x, G + 2, BED.z + 2, B.paperSoft);
    VX.set(LBOX.x, G + 2, LBOX.z, B.monitor); VX.set(LBOX.x - 1, G + 2, LBOX.z, B.monitor); VX.fill(LBOX.x - 1, G + 1, LBOX.z, LBOX.x, G + 1, LBOX.z, B.box);
    VX.set(78, G + 1, 54, B.log); VX.set(78, G + 2, 54, B.lamp);
    // the waiting bench along the corridor
    VX.fill(BENCH.x0, G + 1, BENCH.z, BENCH.x1, G + 1, BENCH.z, B.plankSoft);
    for (const x of [BENCH.x0 - 2, BENCH.x1 + 2]) { VX.set(x, G + 1, BENCH.z - 1, B.log); VX.set(x, G + 2, BENCH.z - 1, B.lamp); }
    // the consulting room: a desk, a screen, a chair block, a lamp
    VX.fill(ROOM.x - 1, G + 1, ROOM.z, ROOM.x + 1, G + 1, ROOM.z, B.plankSoft); VX.set(ROOM.x + 1, G + 2, ROOM.z, B.monitor);
    VX.set(ROOM.x + 4, G + 1, ROOM.z - 2, B.log); VX.set(ROOM.x + 4, G + 2, ROOM.z - 2, B.lamp);
    for (let x = ROOM.x - 5; x <= ROOM.x + 5; x++) VX.fill(x, G + 1, ROOM.z - 4, x, G + 3, ROOM.z - 4, B.stoneSoft);
    // the test stage: two plinths, two lamps
    for (const dx of [-2, 2]) VX.fill(LAB.x + dx - 1, G + 1, LAB.z - 1, LAB.x + dx, G + 1, LAB.z, B.box);
    for (const [x, z] of [[LAB.x - 5, LAB.z - 2], [LAB.x + 5, LAB.z - 2]]) { VX.set(x, G + 1, z, B.log); VX.set(x, G + 2, z, B.lamp); }
    // the entrance: two pillars
    for (const x of [GATE.x - 3, GATE.x + 3]) VX.fill(x, G + 1, GATE.z, x, G + 4, GATE.z, B.stoneSoft);
    VX.fill(GATE.x - 3, G + 5, GATE.z, GATE.x + 3, G + 5, GATE.z, B.bannerBlue);
    for (let x = 0; x < VX.SX; x++) for (let y = 1; y < VX.SY; y++) for (let z = 0; z < VX.SZ; z++) { const id = VX.get(x, y, z); if (id === B.lamp) LAMPS.push([x, y, z, AMBER, 7, 1.1]); }
    for (const [t, x, y, z, nm] of VXE) VX.edit(t, x, y, z, nm ? B[nm] : 0);
    BUILT = true;
  }

  // ======================================================================================= sprites
  const hgImg = o => VX.capture((x, y) => heigePx(x, y, { ...o, noShadow: true }));
  function heige(x, y, z, o = {}, ex = {}) { VX.sprite(hgImg(o), x, y, z); VX.shadow(x, y, z, .42); if (ex.tag) TAGS.push([x, y + 2.05, z, ex.tag, ex.tagCol]); }
  const dsImg = o => VX.capture((x, y) => modelPx('deepseek', x, y, { ...o, noShadow: true }), 170, 170, 85, 160);
  function deepseek(x, y, z, o = {}, ex = {}) { VX.sprite(dsImg(o), x, y, z); VX.shadow(x, y, z, .5); if (ex.tag !== false) TAGS.push([x, y + 2.25, z, ex.tag || 'DeepSeek V4.1', '#9DB4FF']); }

  // people: one blocky body with a role's colours (white coat, scrubs, a patient, the auntie, an old man, a young man)
  const PC = {
    医生: { c1: '#EEF0F4', c2: '#C8CCD8', hair: '#2A2230' }, 神经外科: { c1: '#3E6A9A', c2: '#2E5078', hair: '#2A2230', cap: '#3E6A9A' },
    男人: { c1: '#5E4A6E', c2: '#4A3A58', hair: '#2A1E18', band: true }, 阿姨: { c1: '#D88A6A', c2: '#B86E52', hair: '#3A2418', curl: true },
    老人: { c1: '#6E7A8A', c2: '#566270', hair: '#C8C8D0' }, 小伙: { c1: '#3A3550', c2: '#2A2640', hair: '#1A1420', phones: true },
    病人: { c1: '#8A7A9A', c2: '#6E6080', hair: '#2A1E18' }, 女病人: { c1: '#B87A9A', c2: '#9A5E7E', hair: '#2A1E18', curl: true },
  };
  const pplCache = new Map();
  function pplImg(role, mood = 'neutral', ph = 0) {
    const key = [role, mood, ph].join('|'); if (pplCache.has(key)) return pplCache.get(key);
    const P = PC[role] || PC.病人, s = new Spr(), H = -92, SK = mood === 'drunk' ? '#E09A80' : '#C8946A', SKD = '#B07A55', D = '#3A2418';
    s.rect(-14, -54, 28, 54, P.c1).rect(6, -54, 8, 54, P.c2).rect(-14, -6, 28, 6, P.c2).rect(-16, -44, 32, 10, P.c2).rect(-6, -43, 12, 8, SK);
    if (role === '医生') { s.rect(-2, -54, 4, 30, '#C8CCD8').line(-8, -50, -4, -36, '#3A3550').line(8, -50, 4, -36, '#3A3550').rect(-5, -36, 3, 3, '#6E6A88'); }
    s.rect(-12, H, 24, 36, SK).rect(6, H, 6, 36, SKD).rect(-12, H, 24, 7, P.hair);
    if (P.curl) for (let i = 0; i < 6; i++) s.ell(-12 + i * 5, H + 1, 3, 3, P.hair);
    if (P.cap) s.rect(-13, H - 2, 26, 8, P.cap);
    if (role === '医生') s.ell(-7, H + 3, 3, 3, '#BFE6F2').ell(-7, H + 3, 1, 1, '#FFFFFF');
    if (P.band) { s.rect(-13, H + 4, 26, 5, '#F2F0EC').rect(4, H + 4, 4, 5, '#E05A5A'); }
    if (P.phones) { s.rect(-14, H + 8, 4, 9, '#2A2640').rect(10, H + 8, 4, 9, '#2A2640').rect(-12, H - 2, 24, 3, '#2A2640'); }
    if (role === '老人') s.rect(-9, H + 13, 18, 3, '#3A3550');
    const ey = H + 15, closed = mood === 'tired';
    if (mood === 'dizzy' || mood === 'drunk') { for (const ex of [-9, 3]) { s.line(ex, ey, ex + 4, ey + 4, D); s.line(ex, ey + 4, ex + 4, ey, D); } }
    else if (closed) s.rect(-9, ey + 2, 5, 1, D).rect(3, ey + 2, 5, 1, D);
    else if (mood === 'shock') s.rect(-10, ey - 1, 6, 6, '#FFFFFF').rect(3, ey - 1, 6, 6, '#FFFFFF').rect(-8, ey + 1, 2, 2, D).rect(5, ey + 1, 2, 2, D);
    else s.rect(-9, ey, 5, 4, '#FFFFFF').rect(3, ey, 5, 4, '#FFFFFF').rect(-6, ey, 2, 4, '#3A6A8A').rect(3, ey, 2, 4, '#3A6A8A');
    if (mood === 'angry') s.line(-10, ey - 4, -3, ey - 1, D).line(9, ey - 4, 2, ey - 1, D); else if (!P.cap) s.rect(-10, ey - 3, 19, 2, D);
    if (mood === 'tired') s.rect(-10, ey + 4, 6, 1, '#7A5A8A').rect(3, ey + 4, 6, 1, '#7A5A8A');
    s.rect(-2, ey + 3, 5, 12, '#A8704C');
    const my = H + 31;
    if (mood === 'happy') s.rect(-5, my, 11, 1, '#5A2E20').set(-6, my - 1, '#5A2E20').set(6, my - 1, '#5A2E20');
    else if (mood === 'angry' || mood === 'talk' && ph % 2 || mood === 'shock') s.rect(-4, my - 1, 9, 3, '#5A2E20');
    else s.rect(-4, my, 9, 1, '#5A2E20');
    if (mood === 'drunk') s.rect(-11, ey + 6, 5, 3, '#E86A6A').rect(6, ey + 6, 5, 3, '#E86A6A');
    s.outline('#24140E');
    const img = VX.capture((x, y) => s.draw(x, y), 70, 124, 35, 116); pplCache.set(key, img); return img;
  }
  function ppl(x, y, z, role, mood = 'neutral', t = 0, ex = {}) {
    const bob = ex.walk ? -Math.abs(Math.sin(t * 7)) * .06 : 0;
    VX.sprite(pplImg(role, mood, Math.floor(t * 5) % 2), x, y + bob + (ex.dy || 0), z); VX.shadow(x, y, z, .4);
    if (ex.tag !== false) TAGS.push([x, y + 2.05, z, ex.tag || role, ex.tagCol]);
  }
  // the AI in the phone: idle (cyan screen), talking (red glow, a waveform), answering (lines scrolling)
  const phCache = new Map();
  function phoneImg(state = 'idle', ph = 0) {
    const key = state + ph; if (phCache.has(key)) return phCache.get(key);
    const s = new Spr(), scr = state === 'talk' ? '#3A1218' : '#0E1A2A', glow = state === 'talk' ? '#FF5A5A' : '#3EC3EE';
    s.rect(-11, -40, 22, 40, '#1A1622').rect(-9, -37, 18, 32, scr).rect(-3, -4, 6, 2, '#3A3550');
    if (state === 'talk') for (let i = 0; i < 5; i++) { const h = 3 + Math.round(6 * Math.abs(Math.sin(ph * 1.7 + i * 1.3))); s.rect(-7 + i * 3, -21 - h / 2 | 0, 2, h, glow); }
    else if (state === 'answer') for (let i = 0; i < 7; i++) s.rect(-7, -34 + ((i * 4 + ph * 2) % 28), 6 + (i * 5) % 9, 1, '#8FD8F0');
    else s.rect(-5, -26, 3, 3, glow).rect(2, -26, 3, 3, glow).rect(-4, -18, 8, 2, glow);
    s.outline('#05040A');
    const img = VX.capture((x, y) => s.draw(x, y), 30, 46, 15, 43); phCache.set(key, img); return img;
  }
  function phone(x, y, z, state, t, ex = {}) { VX.sprite(phoneImg(state, Math.floor(t * 6) % 6), x, y, z, { k: ex.k ?? 1.75 / 87 * .55 }); if (state === 'talk') VX.light(x, y + .6, z + .3, [1, .35, .35], 2.6, .9); if (ex.tag) TAGS.push([x, y + 1.0, z, ex.tag, ex.tagCol || '#FF8A80']); }
  // the robot that plays the auntie: a dark command-block robot with a curly wig
  const raCache = new Map();
  function robotAuntieImg(mood = 'neutral', ph = 0) {
    const key = mood + ph; if (raCache.has(key)) return raCache.get(key);
    const s = new Spr(), bob = ph % 2;
    s.rect(-12, -8, 8, 8, '#3A3550').rect(4, -8, 8, 8, '#3A3550');
    s.rect(-22, -58, 44, 50, '#2A2640').rect(-22, -58, 44, 4, '#4A4466').rect(16, -58, 6, 50, '#1E1B30').rect(-17, -52, 34, 30, '#0E1428');
    const C = '#F5A524';
    if (mood === 'shock') s.rect(-12, -46, 7, 7, C).rect(5, -46, 7, 7, C).rect(-4, -32, 8, 4, C);
    else if (mood === 'think') s.rect(-12, -42, 7, 2, C).rect(5, -42, 7, 2, C).rect(-4, -32, 8, 2, C).set(10, -48, C);
    else s.rect(-11, -44, 5, 5, C).rect(6, -44, 5, 5, C).rect(-4, -32, 8, 2, C);
    for (let i = 0; i < 8; i++) s.ell(-21 + i * 6, -60, 4, 4, '#3A2418');
    s.ell(-22, -52, 4, 6, '#3A2418').ell(22, -52, 4, 6, '#3A2418');
    s.outline('#0A0812');
    const img = VX.capture((X, Y) => s.draw(X, Y + bob), 90, 100, 45, 92); raCache.set(key, img); return img;
  }
  function robotAuntie(x, y, z, mood, t, ex = {}) { VX.sprite(robotAuntieImg(mood, Math.floor(t * 4) % 2), x, y, z); VX.shadow(x, y, z, .5); if (ex.tag !== false) TAGS.push([x, y + 1.85, z, ex.tag || 'AI 演的病人 · 62 岁阿姨', '#F5A524']); }
  const pillImg = VX.capture((X, Y) => { const s = new Spr(); s.rect(-4, -10, 8, 10, '#F2E6C8').rect(-4, -12, 8, 3, '#E8A93A').rect(-3, -7, 6, 2, '#3E6A9A'); s.outline('#2A1A10'); s.draw(X, Y); }, 14, 16, 7, 14);
  const paperImg = VX.capture((X, Y) => { const s = new Spr(); s.rect(-9, -24, 18, 24, '#F2E6C8'); for (let i = 0; i < 6; i++) s.rect(-6, -20 + i * 3, i % 3 === 2 ? 7 : 12, 1, '#7A6A58'); s.outline('#3A2414'); s.draw(X, Y); }, 26, 30, 13, 27);
  const scrollImg = n => VX.capture((X, Y) => { const s = new Spr(); s.rect(-10, -14 - n, 20, 14 + n, '#F2E6C8').rect(-12, -16 - n, 24, 3, '#C8925A').rect(-12, -2, 24, 3, '#C8925A');
    for (let i = 0; i < (n + 10) / 3; i++) s.rect(-7, -11 - n + i * 3, i % 4 === 3 ? 7 : 13, 1, i === 4 ? '#E05A5A' : '#7A5A3A'); s.outline('#3A2414'); s.draw(X, Y); }, 32, 30 + n, 16, 27);
  const SCROLL = [0, 8, 16, 26, 36].map(scrollImg);
  const bookImg = VX.capture((X, Y) => { const s = new Spr(); s.rect(-12, -18, 24, 18, '#3E5AA8').rect(-12, -18, 24, 3, '#9DB4FF').rect(-1, -18, 2, 18, '#1E2A50').rect(-9, -12, 7, 1, '#E8E6F8').rect(3, -12, 7, 1, '#E8E6F8').rect(-9, -8, 7, 1, '#E8E6F8'); s.outline('#0E1428'); s.draw(X, Y); }, 34, 26, 17, 23);
  const glassImg = VX.capture((X, Y) => { const s = new Spr(); s.ell(0, -12, 8, 8, '#BFE6F2').ell(0, -12, 6, 6, '#E8F8FC').line(5, -6, 11, 0, '#6B4428').line(6, -6, 12, 0, '#6B4428'); s.outline('#2A1A10'); s.draw(X, Y); }, 30, 26, 15, 22);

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
  const K = (t, p, q, f = 62) => [t, p, q, f];
  const TAGS = [], BUBS = [], LBLS = [];
  const bubble = (x, y, z, txt, t, t0, t1) => { if (t >= t0 && t < t1) BUBS.push([x, y, z, txt, t - t0, t1 - t]); };
  const label = (x, y, z, txt, size, col, t, t0, t1 = 1e9) => { if (t >= t0 && t < t1) LBLS.push([x, y, z, txt, size, col, t - t0, t1 - t]); };
  const S = window.KANBING_SHOTS = [];
  const shot = (t0, t1, o) => { S.push({ t0, t1, ...o }); if (t0 > .1 && !o.noWhoosh) sfx(t0 - .12, 'whoosh', -15); };
  const slot = (t0, t1, inlay) => SLOTS.push([+t0.toFixed(3), +t1.toFixed(3), inlay]);
  // a GUI-window shot: the world dims behind the window, the Remotion inlay plays in the slot
  const winShot = (t0, t1, id, title, o = {}) => { slot(t0 + .25, t1 - .25, id); return (c, t) => { guiWin(c, t, t0, t1, title); }; };   // the inlay owns everything inside the slot (it is laid on top)

  // ======================================================================================= phrases
  const ALLW = DD.lines.map(l => l.w);
  function F(sub, nth = 0) { let n = 0; for (let i = 0; i < ALLW.length; i++) { let from = 0, k; while ((k = ALLW[i].indexOf(sub, from)) >= 0) { if (n === nth) return { i, t: DD.lines[i].t[[...ALLW[i].slice(0, k)].length] }; n++; from = k + 1; } } console.warn('F miss', sub, nth); return { i: 0, t: 0 }; }
  const P = (s, n) => F(s, n).t, LS = (s, n) => DD.lines[F(s, n).i].s, LE = (s, n) => DD.lines[F(s, n).i].e;
  const A = (s, n) => LS(s, n) - .3;
  const NIGHT = .16;
  // a paper notice panel (requirements, papers, checklists)
  function notice(c, t, t0, t1, title, lines, o = {}) {
    if (t < t0 || t > t1) return; const a = fadeIO(t, t0, t1, .25), x = o.x ?? 560, y = o.y ?? 150, w = o.w ?? 800, lh = o.lh ?? 92, fs = o.fs ?? 54;
    c.save(); c.globalAlpha = a; c.fillStyle = '#E8D8B0'; c.fillRect(x, y, w, 120 + lines.length * lh); c.fillStyle = '#C8B488'; c.fillRect(x, y, w, 12); c.fillStyle = '#6B4428'; c.fillRect(x - 16, y - 8, 16, 136 + lines.length * lh);
    outlined(c, title, x + w / 2, y + 64, 44, '#7A5A3A', { lw: 0, shadow: false });
    lines.forEach((ln, i) => { const [txt, at, col, strike] = Array.isArray(ln) ? ln : [ln, t0 + .25 + i * .35]; const k = seg01(t, at, at + .25); if (k <= 0) return;
      c.globalAlpha = a * k; outlined(c, txt, x + w / 2, y + 140 + i * lh, fs, col || '#3A2414', { lw: 0, shadow: false });
      if (strike && t > strike) { c.font = `900 ${fs}px ${FONT}`; const tw = c.measureText(txt).width, kk = seg01(t, strike, strike + .25); c.fillStyle = '#C8323C'; c.fillRect(x + w / 2 - tw / 2, y + 140 + i * lh - 4, tw * kk, 8); } });
    c.restore();
  }
  // character card: a portrait sprite drawn flat on the overlay, a name and a line
  function introCard(c, t, t0, t1, name, sub, col, side) {
    if (t < t0 || t > t1) return; const a = fadeIO(t, t0, t1, .2), sl = 1 - sm(seg01(t, t0, t0 + .3)), x = side ? 1180 + sl * 300 : 120 - sl * 300;
    c.save(); c.globalAlpha = a; panel(c, x, 680, 620, 150); outlined(c, name, x + 40, 732, 56, col, { align: 'left', lw: 9, shadow: false }); outlined(c, sub, x + 40, 796, 34, '#F2E6C8', { align: 'left', lw: 6, shadow: false }); c.restore();
  }

  function scoreBars(c, t, t0, t1, title, rows) {
    if (t < t0 || t > t1) return; const a = fadeIO(t, t0, t1, .25);
    c.save(); c.globalAlpha = a; panel(c, 360, 120, 1200, 110 + rows.length * 110); outlined(c, title, 960, 172, 42, '#FFD34E', { lw: 7, shadow: false });
    rows.forEach(([name, v, max, col, at, note], i) => { const y = 250 + i * 110, k = sm(seg01(t, at, at + .8)), n = Math.round(v * k);
      outlined(c, name, 640, y, 40, '#FFFFFF', { lw: 7, shadow: false, align: 'right' });
      c.fillStyle = '#1A0E1A'; c.fillRect(670, y - 20, 620, 40); c.fillStyle = col; c.fillRect(674, y - 16, 612 * v / max * k, 32); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(674, y - 16, 612 * v / max * k, 8);
      if (t > at) outlined(c, `${n}/${max}`, 1300, y, 42, col, { lw: 7, shadow: false, align: 'left' });
      if (note && t > at + .8) outlined(c, note, 1430, y, 30, '#C8C0E0', { lw: 5, shadow: false, align: 'left' }); });
    c.restore();
  }

  // ---------------------------------------------------------------- 1 · 前几天，一张医院门诊告示冲上了热搜 …… 请改向千问或者元宝咨询。
  const HOT = P('冲上了热搜'), QUOTE = P('已经在AI豆姐'), QW = P('请改向千问');
  shot(0, A('这张图其实是假的') + .3, { day: NIGHT, fog: [34, 100], noWhoosh: true, kicks: [[HOT, .8]],
    keys: [K(0, [104.5, G + 3.2, 66], [104.5, G + 4.2, 43], 60), K(HOT, [104.5, G + 4.0, 56], [104.5, G + 4.4, 43], 56), K(QUOTE - .3, [104.5, G + 4.4, 50], [104.5, G + 4.5, 43], 52)],
    act: t => { for (const [x, z, r] of [[100, 49, '病人'], [109, 50, '老人'], [96, 53, '女病人']]) ppl(x, G + 1, z, r, 'neutral', t, { tag: false });
      phone(100.6, G + 2.2, 49.3, t > QUOTE ? 'answer' : 'idle', t); },
    ui: (c, t) => { if (t > HOT) toast(c, t, HOT, QUOTE + .4, '热搜', '网传门诊告示', 'bolt');
      if (t > QUOTE - .4) guiWin(c, t, QUOTE - .4, A('这张图其实是假的') + .3, '网传门诊告示'); } });
  slot(QUOTE - .15, A('这张图其实是假的') + .3, 'notice');
  sfx(HOT, 'toast', -10); sfx(QUOTE - .4, 'page', -10); sfx(QW, 'ding', -14);

  // ---------------------------------------------------------------- 2 · 这张图其实是假的 …… 病人先拿 AI 查过一遍再来看病。
  const FAKE = P('这张图其实是假的'), PS = P('网友P出来'), REAL = P('但背后的现象是真的'), FUDAN = P('复旦大学有个团队'), N75 = P('75位医生'), SEVEN = P('差不多七成');
  shot(A('这张图其实是假的') + .3, A('那今天这期视频'), { day: NIGHT, fog: [34, 100],
    keys: [K(A('这张图其实是假的') + .3, [104.5, G + 4.4, 50], [104.5, G + 4.5, 43], 52)],
    ui: winShot(A('这张图其实是假的') + .3, A('那今天这期视频'), 'zxw1', '中新网 · 2026-10-21', { ui: (c, t) => { if (t > PS) stamp(c, t, PS, '网友 P 图'); } }) });
  // slot override: notice stays through the stamp, then the news page
  SLOTS.pop(); slot(A('这张图其实是假的') + .55, REAL - .2, 'notice'); slot(REAL - .2, A('那今天这期视频') - .25, 'zxw1');
  sfx(PS, 'thud', -8); sfx(REAL, 'chime', -12); sfx(N75, 'pop', -12); sfx(SEVEN, 'levelup', -12);

  // ---------------------------------------------------------------- 3 · 那今天这期视频，我会给你一段可以直接存到爸妈手机里的提示词 …… 还是得听医生的。
  const GIFT = P('存到爸妈手机里的提示词'), COPY = P('你复制就能用'), FAM = P('也有个人不舒服'), SAVE = P('把这段话给他存上'), TRIED = P('我试下来'), NODIAG = P('替医生直接下诊断'), BUT = P('当然这也打不了包票'), MED = P('吃什么药');
  shot(A('那今天这期视频'), A('如果你家里'), { day: NIGHT, fog: [30, 90], kicks: [[GIFT, .6]],
    keys: [K(A('那今天这期视频'), [GATE.x + 3.4, G + 2.8, GATE.z + 5.4], [GATE.x, G + 2.1, GATE.z + 1.4], 58), K(A('如果你家里'), [GATE.x + 2.2, G + 2.4, GATE.z + 4.2], [GATE.x, G + 2.2, GATE.z + 1.4], 52)],
    act: t => { heige(GATE.x, G + 1, GATE.z + 1.4, { ...emotions(t, [[0, 'happy'], [GIFT, 'excited'], [COPY, 'proud']]), view: 'q', poseR: t > GIFT ? 'point' : undefined });
      if (t > GIFT) { const u = sm(seg01(t, GIFT, GIFT + .5)); phone(GATE.x + 1.0, G + 1.4 + u * .8 + .05 * Math.sin(t * 3), GATE.z + 1.7, 'idle', t); } },
    ui: (c, t) => { if (t > GIFT + .2) itemCard(c, t, GIFT + .2, A('如果你家里') + .3, '看病提示词', '存到爸妈手机里 · 复制就能用'); if (t > COPY) stamp(c, t, COPY, '复制就能用'); } });
  sfx(GIFT, 'pickup', -9); sfx(GIFT + .2, 'toast', -12); sfx(COPY, 'thud', -8);
  shot(A('如果你家里'), A('先说清楚'), { day: NIGHT, fog: [30, 90],
    keys: [K(A('如果你家里'), [101.5, G + 2.6, 56.4], [102.5, G + 2.0, 52.5], 58), K(TRIED, [102.2, G + 2.5, 56.0], [102.5, G + 2.0, 52.5], 54), K(A('先说清楚'), [102.6, G + 2.5, 55.6], [102.5, G + 2.1, 52.5], 50)],
    act: t => { ppl(101.6, G + 1, 52.6, '老人', t > SAVE ? 'happy' : 'neutral', t, { tag: '你爸妈' });
      phone(102.5, G + 2.1, 52.9, t > FAM && t < SAVE ? 'answer' : 'idle', t);
      heige(103.6, G + 1, 53.2, { ...emotions(t, [[0, 'thinking'], [SAVE, 'happy'], [NODIAG, 'determined'], [BUT, 'determined']]), view: 'q', flip: true });
      if (t > SAVE && t < SAVE + .9) burst(t, SAVE, 102.5, G + 2.3, 53, [62, 195, 238], 14); },
    ui: (c, t) => { if (t > NODIAG - .2) stamp(c, t, NODIAG - .2, '不急着替医生下诊断');
      if (t > BUT) notice(c, t, BUT, A('先说清楚') + .3, '打不了包票', [['吃什么药', MED], ['要不要马上去医院', P('要不要马上去医院')], ['还是得听医生的', P('还是得听医生的'), '#C8323C']], { x: 1180, y: 150, w: 620, fs: 46, lh: 78 }); } });
  sfx(SAVE, 'place', -10); sfx(NODIAG - .2, 'thud', -8); sfx(BUT, 'page', -11);

  // ---------------------------------------------------------------- 4 · 先说清楚，今天不比哪个 AI 看病最准，就讲一件事，AI 到底该怎么帮你看病。
  const RANK = P('不比哪个AI看病最准'), ONE = P('就讲一件事'), HOW = P('到底该怎么帮你看病');
  shot(A('先说清楚'), A('我先给你讲一个真事'), { day: NIGHT, fog: [30, 90],
    keys: [K(A('先说清楚'), [104.5, G + 2.8, 57.5], [104.5, G + 1.8, 51], 58), K(A('我先给你讲一个真事'), [104.5, G + 2.6, 56.2], [104.5, G + 1.9, 51], 52)],
    act: t => { [-2.4, -.8, .8, 2.4].forEach((dx, i) => { const y = G + 1.2 + [.6, 1.0, .8, .4][i]; phone(104.5 + dx, y + .04 * Math.sin(t * 2 + i), 51, 'idle', t + i * .3);
        if (t < RANK + .6) label(104.5 + dx, y + 1.0, 51.1, `第 ${[3, 1, 2, 4][i]}`, .7, '#FFD34E', t, A('先说清楚') + .2, RANK + .6); }); },
    ui: (c, t) => { if (t > RANK && t < ONE + .2) crossOut(c, t, RANK + .4, '谁看病最准'); if (t > ONE + .2) titleCard(c, t, ONE + .2, A('我先给你讲一个真事') + .3, '今天只讲一件事', 'AI 到底该怎么帮你看病'); } });
  sfx(RANK + .4, 'slap', -9); sfx(ONE + .2, 'toast', -11);

  // ---------------------------------------------------------------- 5 · 我先给你讲一个真事 …… 让他先去打破伤风针。
  const TRUE = P('我先给你讲一个真事'), NIGHT718 = P('7月18号凌晨'), DRUNK = P('喝酒打架'), CT = P('拍了CT'), NOBLEED = P('确认脑子里没有出血'), SHOT = P('打破伤风针');
  shot(A('我先给你讲一个真事'), A('7月18号凌晨'), { day: NIGHT, fog: [30, 90],
    keys: [K(A('我先给你讲一个真事'), [104.5, G + 2.4, 52], [104.5, G + 4.5, 43], 54)],
    ui: winShot(A('我先给你讲一个真事'), A('7月18号凌晨'), 'fh1', '凤凰网 · 2026-08-20') });
  const manX = t => t < NIGHT718 + 1.2 ? lerp(ERDOOR.x, ER.x + 1.6, sm(seg01(t, NIGHT718, NIGHT718 + 1.2))) : ER.x + 1.6;
  shot(A('7月18号凌晨'), A('结果男人刚回到诊室门口'), { day: NIGHT, fog: [26, 80], kicks: [[NOBLEED, .6]],
    keys: [K(A('7月18号凌晨'), [ER.x + 6.5, G + 5.2, ER.z + 9.5], [ER.x + .5, G + 1.5, ER.z + 3], 62), K(CT, [ER.x + 3.6, G + 3.6, ER.z + 5.6], [ER.x, G + 2.6, ER.z + 1], 56), K(A('结果男人刚回到诊室门口'), [ER.x + 3.0, G + 3.0, ER.z + 4.8], [ER.x, G + 2.8, ER.z], 52)],
    act: t => { const onBed = t > CT;
      if (!onBed) ppl(manX(t), G + 1, lerp(ERDOOR.z, ER.z + 3, sm(seg01(t, NIGHT718, NIGHT718 + 1.2))), '男人', 'drunk', t, { walk: t < NIGHT718 + 1.2, tag: '喝酒打架 · 头上流血' });
      else VX.sprite(pplImg('男人', 'tired', 0), BED.x, G + 2.2, lerp(BED.z, ER.z + 1.2, sm(seg01(t, CT, CT + 1.2))));
      ppl(ER.x + 2.6, G + 1, ER.z + 2.2, '医生', 'neutral', t, { tag: '急诊医生' });
      if (t > CT + .6 && t < NOBLEED + .3) { const u = ((t - CT - .6) * 1.4) % 1; for (let i = -2; i <= 2; i++) VX.pt(ER.x + i * .4, G + 1.5 + u * 3, ER.z + .6, .08, [62, 195, 238], true); } },
    ui: (c, t) => { clockUI(c, '7 月 18 日 凌晨', fadeIO(t, NIGHT718, A('结果男人刚回到诊室门口'), .25));
      if (t > NOBLEED) toast(c, t, NOBLEED, A('结果男人刚回到诊室门口') + .3, 'CT 结果', '没有颅内出血', 'star', '#3EC3EE'); } });
  for (let i = 0; i < 5; i++) sfx(NIGHT718 + i * .3, 'step', -15); sfx(CT + .5, 'powerup', -11); sfx(NOBLEED, 'ding', -10); sfx(SHOT, 'click', -12);

  // ---------------------------------------------------------------- 6 · 结果男人刚回到诊室门口，他手机里的 AI 就出声了 …… 可能是医生的诊断错误。
  const BACK = P('结果男人刚回到诊室门口'), VOICE = P('他手机里的AI就出声了'), ORIG = P('根据目前影像报告'), WRONG = P('可能是医生的诊断错误');
  shot(A('结果男人刚回到诊室门口'), ORIG - .2, { day: NIGHT, fog: [26, 80], kicks: [[VOICE, 1.0]],
    keys: [K(A('结果男人刚回到诊室门口'), [ERDOOR.x + 2.6, G + 2.6, ERDOOR.z + 3.2], [ERDOOR.x, G + 2.0, ERDOOR.z - .4], 58), K(ORIG - .2, [ERDOOR.x + 1.4, G + 2.4, ERDOOR.z + 1.8], [ERDOOR.x - .1, G + 2.3, ERDOOR.z - .3], 46)],
    act: t => { ppl(ERDOOR.x, G + 1, ERDOOR.z - .4, '男人', t > VOICE ? 'shock' : 'tired', t, { tag: false });
      phone(ERDOOR.x + .55, G + 2.0, ERDOOR.z - .1, t > VOICE ? 'talk' : 'idle', t); if (t > VOICE) TAGS.push([ERDOOR.x + .55, G + 2.75, ERDOOR.z - .1, 'AI 出声了', '#FF8A80']); } });
  shot(ORIG - .2, A('问题就出在报告上的一句话'), { day: NIGHT, fog: [26, 80], noWhoosh: true,
    keys: [K(ORIG - .2, [ERDOOR.x + 1.4, G + 2.4, ERDOOR.z + 1.8], [ERDOOR.x - .1, G + 2.3, ERDOOR.z - .3], 46)],
    ui: winShot(ORIG - .2, A('问题就出在报告上的一句话'), 'fh2', '报道里记下的 AI 原话', { ui: (c, t) => { if (t > WRONG) pow(c, t, WRONG, '诊断错误？', 960, 980); } }) });
  sfx(VOICE, 'glitch', -9); sfx(ORIG - .2, 'page', -10); sfx(WRONG, 'hit', -8);

  // ---------------------------------------------------------------- 7 · 问题就出在报告上的一句话，叫颅内可见高密度影 …… 连那位医生也说不清。
  const HD = P('叫颅内可见高密度影'), CAL = P('可能提示钙化'), BLD = P('也可能提示出血'), PICK = P('AI给的是出血的判断'), WHY = P('它为什么这么判断');
  shot(A('问题就出在报告上的一句话'), A('医生怎么解释都没用'), { day: NIGHT, fog: [26, 80],
    keys: [K(A('问题就出在报告上的一句话'), [LBOX.x - .5, G + 3.4, LBOX.z + 7.6], [LBOX.x - .5, G + 2.2, LBOX.z], 56), K(A('医生怎么解释都没用'), [LBOX.x - .5, G + 3.2, LBOX.z + 6.4], [LBOX.x - .5, G + 2.3, LBOX.z], 52)],
    act: t => { ppl(LBOX.x - 2.4, G + 1, LBOX.z + 1.8, '医生', 'neutral', t, { tag: '急诊医生' }); ppl(LBOX.x + 1.6, G + 1, LBOX.z + 2.2, '男人', 'tired', t, { tag: false }); },
    ui: (c, t) => { forkUI(c, t, CAL, A('医生怎么解释都没用') + .3, '钙化', '出血', CAL, BLD, PICK); if (t > WHY) toast(c, t, WHY, A('医生怎么解释都没用') + .3, '为什么判出血', '连那位医生也说不清', 'book', '#C8C0E0'); } });
  sfx(HD, 'page', -10); sfx(CAL, 'pop', -12); sfx(BLD, 'pop', -12); sfx(PICK, 'thud', -8); sfx(WHY, 'toast', -12);

  // ---------------------------------------------------------------- 8 · 医生怎么解释都没用 …… 是平时看一个病人三倍的时间。
  const NOUSE = P('医生怎么解释都没用'), CALL = P('神经外科的医生也叫过来'), FILM = P('又看了一遍片子'), SAMEC = P('结论一模一样'), HALF = P('折腾了半个小时'), X3 = P('三倍的时间');
  shot(A('医生怎么解释都没用'), A('所以有时候'), { day: NIGHT, fog: [26, 80], kicks: [[SAMEC, .6]],
    keys: [K(A('医生怎么解释都没用'), [ER.x + 7, G + 3.4, ER.z + 4.2], [ER.x + 3.2, G + 2.0, ER.z - .2], 58), K(CALL, [ER.x + 7.4, G + 3.8, ER.z + 5.6], [ER.x + 4, G + 2.0, ER.z - .5], 60), K(A('所以有时候'), [ER.x + 6.4, G + 3.2, ER.z + 4.4], [LBOX.x - .5, G + 2.3, LBOX.z], 56)],
    act: t => { ppl(ER.x + 3.0, G + 1, ER.z + 1.2, '男人', t < SAMEC ? 'angry' : 'tired', t, { tag: false }); phone(ER.x + 3.5, G + 2.0, ER.z + 1.5, t < SAMEC ? 'talk' : 'idle', t);
      ppl(ER.x + 4.6, G + 1, ER.z + .6, '医生', 'talk', t, { tag: '急诊医生' });
      if (t > CALL) { const u = sm(seg01(t, CALL, CALL + 1.0)); ppl(lerp(ER.x + 9, LBOX.x - 1.2, u), G + 1, lerp(ER.z + 7, LBOX.z + 1.6, u), '神经外科', 'neutral', t, { walk: u < 1, tag: '神经外科医生' }); }
      if (t > FILM) TAGS.push([LBOX.x - .5, G + 3.4, LBOX.z + .3, '再看一遍片子', '#F2E6C8']); },
    ui: (c, t) => { if (t > SAMEC) stamp(c, t, SAMEC, '结论一模一样'); if (t > HALF - .2) timeCompare(c, t, HALF - .2, A('所以有时候') + .3, X3); } });
  sfx(NOUSE, 'grunt', -12); for (let i = 0; i < 5; i++) sfx(CALL + i * .22, 'step', -14); sfx(SAMEC, 'thud', -8); sfx(HALF, 'tick', -10); sfx(X3, 'hit', -9);

  // ---------------------------------------------------------------- 9 · 所以有时候你在门口排队多等的那一会儿，可能就是这么被耽误出来的。
  const QUEUE = P('你在门口排队'), DELAY = P('被耽误出来的');
  shot(A('所以有时候'), A('那为什么大家越来越信AI呢'), { day: NIGHT, fog: [30, 90],
    keys: [K(A('所以有时候'), [BENCH.x0 + 4, G + 3.6, BENCH.z + 8], [BENCH.x0 + 9, G + 1.6, BENCH.z], 58), K(A('那为什么大家越来越信AI呢'), [BENCH.x0 + 13, G + 3.2, BENCH.z + 7.6], [BENCH.x0 + 9, G + 1.6, BENCH.z], 58)],
    act: t => { const n = 2 + Math.floor(5 * seg01(t, QUEUE, DELAY + .5)); const roles = ['病人', '女病人', '老人', '小伙', '病人', '女病人', '老人'];
      for (let i = 0; i < n; i++) ppl(BENCH.x0 + 1.5 + i * 2.4, G + 1.4, BENCH.z + .3, roles[i], i === n - 1 ? 'tired' : 'neutral', t + i, { tag: false }); },
    ui: (c, t) => { clockUI(c, `已等 ${10 + Math.floor(seg01(t, QUEUE, DELAY + .6) * 20)} 分钟`, fadeIO(t, QUEUE - .2, A('那为什么大家越来越信AI呢') + .3, .25)); if (t > DELAY) slam(c, t, DELAY, A('那为什么大家越来越信AI呢') + .3, '后面的人跟着等', '#F2E6C8', 110, 300); } });
  for (let i = 0; i < 5; i++) sfx(QUEUE + i * .5, 'place', -15); sfx(DELAY, 'sad', -12);

  // ---------------------------------------------------------------- 10 · 那为什么大家越来越信 AI 呢？…… 方便去医院就诊沟通。
  const GOOD = P('其实AI确实有它的好'), TEN = P('同一个问题你问10遍'), PLAIN = P('还用大白话'), FIVE = P('很多时候就5分钟'), CYD = P('中国青年报'), N92 = P('92%都用AI');
  shot(A('那为什么大家越来越信AI呢'), A('中国青年报做过一个'), { day: NIGHT, fog: [30, 90],
    keys: [K(A('那为什么大家越来越信AI呢'), [ROOM.x - 6, G + 2.8, ROOM.z + 6], [ROOM.x - 4, G + 2.0, ROOM.z + 2], 56), K(FIVE, [ROOM.x + 1, G + 3.0, ROOM.z + 6.4], [ROOM.x, G + 2.0, ROOM.z], 58), K(A('中国青年报做过一个'), [ROOM.x + 1.4, G + 3.0, ROOM.z + 6], [ROOM.x, G + 2.0, ROOM.z], 56)],
    act: t => { ppl(ROOM.x - 4.4, G + 1, ROOM.z + 2.2, '老人', 'happy', t, { tag: '问了 10 遍' }); phone(ROOM.x - 3.7, G + 2.0, ROOM.z + 2.5, 'answer', t);
      ppl(ROOM.x, G + 1, ROOM.z - 1.2, '医生', 'talk', t, { tag: '门诊医生' }); ppl(ROOM.x, G + 1, ROOM.z + 1.4, '病人', 'neutral', t, { tag: false }); },
    ui: (c, t) => { if (t > TEN) counterUI(c, t, TEN, FIVE - .2, '同一个问题', 10, PLAIN); if (t > FIVE) clockUI(c, '一个病人 5 分钟左右', fadeIO(t, FIVE, A('中国青年报做过一个') + .3, .25)); } });
  sfx(GOOD, 'chime', -12); for (let i = 0; i < 10; i++) sfx(TEN + i * .2, 'chat', -16); sfx(FIVE, 'tick', -10);
  shot(A('中国青年报做过一个'), A('但AI有一个大坑'), { day: NIGHT, fog: [30, 90],
    keys: [K(A('中国青年报做过一个'), [ROOM.x + 1.4, G + 3.0, ROOM.z + 6], [ROOM.x, G + 2.0, ROOM.z], 56)],
    ui: winShot(A('中国青年报做过一个'), A('但AI有一个大坑'), 'cnr', '央广网 · 2026-08-12', { ui: (c, t) => { if (t > N92) bigNum(c, t, N92, A('但AI有一个大坑'), '92%', '用 AI 查过病情', 1560, 880); } }) });
  sfx(N92, 'levelup', -10);

  // ---------------------------------------------------------------- 11 · 但 AI 有一个大坑 …… 她报出来一串降压药。
  const PIT = P('但AI有一个大坑'), ONESIDE = P('单方面听你说'), WUHAN = P('武汉一位内分泌科医生'), Q1 = P('他去问一个女病人做没做过手术'), A1 = P('她说没做过'), CS = P('才知道她生孩子是剖腹产'), NOTOP = P('她自己觉得剖腹产不算手术'), Q2 = P('医生又问她血压高不高'), A2 = P('她说不高'), Q3 = P('再问她在吃什么药'), PILLS = P('她报出来一串降压药');
  shot(A('但AI有一个大坑'), A('我给你讲个真实的例子'), { day: NIGHT, fog: [30, 90], kicks: [[ONESIDE, .6]],
    keys: [K(A('但AI有一个大坑'), [102, G + 2.6, 57], [102, G + 2.0, 53], 50), K(A('我给你讲个真实的例子'), [102, G + 2.5, 56], [102, G + 2.0, 53], 46)],
    act: t => { ppl(101.2, G + 1, 53, '小伙', 'neutral', t, { tag: false }); phone(102, G + 2.0, 53.3, 'answer', t);
      for (let i = 0; i < 6; i++) { const a = ((t - PIT) * .9 + i / 6) % 1; if (t > PIT) VX.pt(101.6 + a * .4, G + 2.2 + a * .4, 53.4, .06, [62, 195, 238], true); } },
    ui: (c, t) => { if (t > ONESIDE) slam(c, t, ONESIDE, A('我给你讲个真实的例子') + .3, '只能单方面听你说', '#FFD34E', 110, 300); } });
  sfx(PIT, 'hit', -10); sfx(ONESIDE, 'thud', -9);
  shot(A('我给你讲个真实的例子'), A('你看医生当面问都会漏'), { day: NIGHT, fog: [30, 90],
    keys: [K(A('我给你讲个真实的例子'), [ROOM.x + .2, G + 3.4, ROOM.z + 8], [ROOM.x, G + 2.4, ROOM.z], 56), K(Q1, [ROOM.x + 3.4, G + 3.2, ROOM.z + 6.6], [ROOM.x, G + 2.6, ROOM.z + .2], 54), K(PILLS, [ROOM.x - 3.0, G + 3.0, ROOM.z + 6.2], [ROOM.x, G + 2.2, ROOM.z + .4], 54), K(A('你看医生当面问都会漏'), [ROOM.x - 3.2, G + 3.0, ROOM.z + 6.4], [ROOM.x, G + 2.1, ROOM.z + .4], 54)],
    act: t => { ppl(ROOM.x, G + 1, ROOM.z - 1.2, '医生', t > Q1 ? 'talk' : 'neutral', t, { tag: '内分泌科医生' }); ppl(ROOM.x, G + 1, ROOM.z + 1.4, '女病人', t > CS && t < Q2 ? 'shock' : 'neutral', t, { tag: false });
      bubble(ROOM.x - .4, G + 3.2, ROOM.z - 1.2, '做过手术吗？', t, Q1, A1); bubble(ROOM.x + .4, G + 3.2, ROOM.z + 1.4, '没做过', t, A1, CS);
      bubble(ROOM.x + .4, G + 3.2, ROOM.z + 1.4, '生孩子剖腹产……那不算吧', t, CS, Q2);
      bubble(ROOM.x - .4, G + 3.2, ROOM.z - 1.2, '血压高不高？', t, Q2, A2); bubble(ROOM.x + .4, G + 3.2, ROOM.z + 1.4, '不高', t, A2, Q3); bubble(ROOM.x - .4, G + 3.2, ROOM.z - 1.2, '在吃什么药？', t, Q3, PILLS);
      if (t > PILLS) for (let i = 0; i < 6; i++) { const u = sm(seg01(t, PILLS + i * .12, PILLS + i * .12 + .4)); if (u > 0) VX.sprite(pillImg, ROOM.x - .9 + i * .36, G + 1 + 1.2 * (1 - u) + .02, ROOM.z + .3); } },
    ui: (c, t) => { introCard(c, t, WUHAN, Q1 + .2, '武汉 · 内分泌科医生', '跟记者讲的真实例子', '#9DB4FF', 1); if (t > PILLS + .5) iconPop(c, t, PILLS + .5, 'heart', '一串降压药', 1560, 300); } });
  slot(PILLS + 1.2, A('你看医生当面问都会漏') - .05, 'fh3');
  sfx(Q1, 'chat', -12); sfx(A1, 'chat', -12); sfx(CS, 'hit', -9); sfx(Q2, 'chat', -12); sfx(A2, 'chat', -12); sfx(Q3, 'chat', -12); for (let i = 0; i < 6; i++) sfx(PILLS + i * .12, 'pop', -14);

  // ---------------------------------------------------------------- 12 · 你看，医生当面问都会漏 …… 完全是两回事。
  const MISS = P('医生当面问都会漏'), TYPE = P('你自己打字描述'), NOFILL = P('AI不一定能帮你补全'), PHOTO = P('就算它能看照片'), TOUCH = P('摸摸你哪儿疼'), N81 = P('81%的医生都觉得'), NOTP = P('就是不看具体的人'), HEAD = P('同样是头疼'), OLD = P('70岁天天吃好几种药的老人'), YOUNG = P('20岁熬夜的小伙子'), TWO = P('完全是两回事');
  shot(A('你看医生当面问都会漏'), A('复旦那个调研里'), { day: NIGHT, fog: [30, 90],
    keys: [K(A('你看医生当面问都会漏'), [101.2, G + 2.8, 58.4], [101.6, G + 2.3, 53], 52), K(PHOTO, [101.6, G + 2.7, 57.6], [101.6, G + 2.4, 53.2], 50), K(A('复旦那个调研里'), [101.6, G + 2.7, 57.4], [101.6, G + 2.4, 53.2], 50)],
    act: t => { ppl(101.2, G + 1, 53, '女病人', 'neutral', t, { tag: false }); phone(102, G + 2.0, 53.3, 'answer', t);
    },
    ui: (c, t) => { typingUI(c, t, TYPE, PHOTO, NOFILL); if (t > PHOTO) senseUI(c, t, PHOTO, A('复旦那个调研里') + .3, TOUCH); } });
  sfx(TYPE, 'click', -12); sfx(NOFILL, 'break_glass', -12); sfx(TOUCH, 'slap', -11);
  shot(A('复旦那个调研里'), A('同样是头疼'), { day: NIGHT, fog: [30, 90],
    keys: [K(A('复旦那个调研里'), [101.6, G + 2.7, 57.4], [101.6, G + 2.4, 53.2], 50)],
    ui: winShot(A('复旦那个调研里'), A('同样是头疼'), 'zxw2', '中新网 · 复旦申琦团队调研', { ui: (c, t) => { if (t > N81) bigNum(c, t, N81 + .3, A('同样是头疼'), '81%', '医生：AI 建议不看具体的人', 1560, 880); } }) });
  sfx(N81, 'levelup', -10);
  shot(A('同样是头疼'), A('而且AI碰到它不懂的'), { day: NIGHT, fog: [30, 90],
    keys: [K(A('同样是头疼'), [BENCH.x0 + 9, G + 2.8, BENCH.z + 7], [BENCH.x0 + 9, G + 1.9, BENCH.z + 1], 52), K(A('而且AI碰到它不懂的'), [BENCH.x0 + 9, G + 2.6, BENCH.z + 6], [BENCH.x0 + 9, G + 1.9, BENCH.z + 1], 48)],
    act: t => { ppl(BENCH.x0 + 7.4, G + 1, BENCH.z + 1.4, '老人', 'tired', t, { tag: '70 岁 · 天天吃好几种药' }); ppl(BENCH.x0 + 10.6, G + 1, BENCH.z + 1.4, '小伙', 'tired', t, { tag: '20 岁 · 熬夜' });
      label(BENCH.x0 + 7.4, G + 3.6, BENCH.z + 1.5, '头疼', .9, '#FF8A70', t, HEAD); label(BENCH.x0 + 10.6, G + 3.6, BENCH.z + 1.5, '头疼', .9, '#FF8A70', t, HEAD + .2);
      if (t > OLD) for (let i = 0; i < 4; i++) VX.sprite(pillImg, BENCH.x0 + 6.6 + i * .4, G + 1.02, BENCH.z + 2.2); },
    ui: (c, t) => { if (t > TWO) slam(c, t, TWO, A('而且AI碰到它不懂的') + .3, '完全是两回事', '#FFD34E', 130, 300); } });
  sfx(HEAD, 'pop', -12); sfx(TWO, 'thud', -8);

  // ---------------------------------------------------------------- 13 · 而且 AI 碰到它不懂的，还会编一套听起来很专业的答案糊弄人，这个我下期专门讲。
  const FOOL = P('还会编一套听起来很专业的答案糊弄人'), NEXT = P('这个我下期专门讲');
  shot(A('而且AI碰到它不懂的'), A('说到这儿你可能觉得'), { day: NIGHT, fog: [30, 90],
    keys: [K(A('而且AI碰到它不懂的'), [104.5, G + 2.6, 56], [104.5, G + 2.0, 51.5], 50), K(A('说到这儿你可能觉得'), [104.5, G + 2.6, 55], [104.5, G + 2.2, 51.5], 46)],
    act: t => { phone(104.5, G + 1.6, 51.5, t > FOOL ? 'talk' : 'idle', t, { k: 1.75 / 87 * 1.1 });
      if (t > FOOL) { const u = sm(seg01(t, FOOL, FOOL + .8)); VX.sprite(bookImg, 104.5 + u * .8, G + 1.6 + u * 1.3, 51.6); label(105.3, G + 3.4, 51.7, '很专业的答案', .6, '#9DB4FF', t, FOOL + .5); } },
    ui: (c, t) => { if (t > NEXT) stamp(c, t, NEXT, '下期专门讲'); } });
  sfx(FOOL, 'magic', -11); sfx(NEXT, 'thud', -9);

  // ---------------------------------------------------------------- 14 · 说到这儿你可能觉得 …… 为什么跟 AI 说的不一样。
  const ONLY = P('都只信AI不信医生了'), NOT = P('其实也没有'), N143 = P('143位中老年人'), N43 = P('43%的人直接听医生的'), N35 = P('35%的人大体也相信医生的'), EXPL = P('只是希望医生能解释一下');
  shot(A('说到这儿你可能觉得'), A('复旦那个团队还问了'), { day: NIGHT, fog: [30, 90],
    keys: [K(A('说到这儿你可能觉得'), [104.5, G + 4.0, 55], [104.5, G + 4.5, 43], 54), K(A('复旦那个团队还问了'), [104.5, G + 4.2, 52], [104.5, G + 4.5, 43], 52)],
    act: t => { label(NB.x, NB.y, NB.z + .1, '只信 AI 不信医生？', 1.0, '#FFFFFF', t, ONLY - .2); },
    ui: (c, t) => { if (t > NOT) slam(c, t, NOT, A('复旦那个团队还问了') + .3, '其实也没有', '#3EC3EE', 140, 300); } });
  sfx(NOT, 'chime', -10);
  shot(A('复旦那个团队还问了'), A('申琦教授觉得'), { day: NIGHT, fog: [30, 90],
    keys: [K(A('复旦那个团队还问了'), [104.5, G + 4.2, 52], [104.5, G + 4.5, 43], 52)],
    ui: winShot(A('复旦那个团队还问了'), A('申琦教授觉得'), 'zxw3', '中新网 · 143 位中老年居民', { ui: (c, t) => { if (t > N43) trustBars(c, t, N43, N35, A('申琦教授觉得')); } }) });
  sfx(N43, 'xp', -11); sfx(N35, 'xp', -11); sfx(EXPL, 'chat', -12);

  // ---------------------------------------------------------------- 15 · 申琦教授觉得 …… 他们不知道 AI 的正确打开方式。
  const WANT = P('是想把自己的病弄明白'), RIGHT = P('AI的正确打开方式');
  shot(A('申琦教授觉得'), A('好了接下来就是今天最重要的干货了'), { day: NIGHT, fog: [30, 90],
    keys: [K(A('申琦教授觉得'), [GATE.x + 3.4, G + 2.8, GATE.z + 5.4], [GATE.x, G + 2.1, GATE.z + 1.4], 58), K(A('好了接下来就是今天最重要的干货了'), [GATE.x + 2.2, G + 2.5, GATE.z + 4], [GATE.x, G + 2.2, GATE.z + 1.4], 50)],
    act: t => { heige(GATE.x, G + 1, GATE.z + 1.4, { ...emotions(t, [[0, 'thinking'], [WANT, 'neutral'], [RIGHT, 'idea']]), view: 'q' }); },
    ui: (c, t) => { introCard(c, t, A('申琦教授觉得') + .2, WANT + .8, '申琦', '复旦大学老龄研究院教授', '#FFD34E', 0); if (t > RIGHT) titleCard(c, t, RIGHT, A('好了接下来就是今天最重要的干货了') + .3, '问题出在', 'AI 的正确打开方式'); } });
  sfx(RIGHT, 'toast', -11);

  // ---------------------------------------------------------------- 16 · 好了，接下来就是今天最重要的干货了，你仔细听好。
  const LOOT = P('今天最重要的干货');
  VXE.push([A('好了接下来就是今天最重要的干货了') - .05, GATE.x + 1, G + 1, GATE.z + 1, 'chest']); VXE.push([A('先说哪些事可以交给AI') + 4, GATE.x + 1, G + 1, GATE.z + 1, null]);
  shot(A('好了接下来就是今天最重要的干货了'), A('先说哪些事可以交给AI'), { day: NIGHT, fog: [30, 90], kicks: [[LOOT, .8]],
    keys: [K(A('好了接下来就是今天最重要的干货了'), [GATE.x + 2.4, G + 2.6, GATE.z + 4.8], [GATE.x + 1.6, G + 1.4, GATE.z + 1.8], 56), K(A('先说哪些事可以交给AI'), [GATE.x + 1.8, G + 1.9, GATE.z + 3.0], [GATE.x + 1.6, G + 1.3, GATE.z + 1.8], 44)],
    pre: t => { if (t > LOOT) VX.light(GATE.x + 1.6, G + 1.6, GATE.z + 1.8, AMBER, 4, 1.2); },
    act: t => { heige(GATE.x - .6, G + 1, GATE.z + 1.4, { ...feel('excited', t), view: 'q' });
      if (t > LOOT) for (let i = 0; i < 8; i++) { const a = ((t * 1.2 + i / 8) % 1); VX.pt(GATE.x + 1.5 + Math.sin(i * 2.1) * .5, G + 2 + a * 1.4, GATE.z + 1.5, .06, [255, 211, 78], true); } },
    ui: (c, t) => { if (t > LOOT) tipBanner(c, t, LOOT, A('先说哪些事可以交给AI') + .3, '今天最重要的干货', '你仔细听好'); } });
  sfx(LOOT, 'chest', -8);

  // ---------------------------------------------------------------- 17 · 先说哪些事可以交给 AI …… 让它帮你看懂医嘱。
  const CAN = P('先说哪些事可以交给AI'), THREE = P('建议过三个用法'), U1 = P('第一个去医院之前'), U2 = P('第二个拿到体检报告'), U3 = P('第三个医生开了药');
  shot(A('先说哪些事可以交给AI'), A('那哪些事不能交给AI呢'), { day: NIGHT, fog: [30, 90],
    keys: [K(A('先说哪些事可以交给AI'), [GATE.x + 1.8, G + 2.2, GATE.z + 4.6], [GATE.x + .4, G + 1.9, GATE.z + 1.4], 56)],
    act: t => { heige(GATE.x - .2, G + 1, GATE.z + 1.4, { ...emotions(t, [[0, 'happy'], [U1, 'proud']]), view: 'q' }); },
    ui: (c, t) => { introCard(c, t, THREE - .3, U1, '申琦教授的三个用法', '中新网 2026-10-21', '#FFD34E', 1);
      hotbar(c, t, [['理清单', '症状和要问的问题', U1], ['看懂报告', '体检报告 化验单的名词', U2], ['看懂医嘱', '医生开的药', U3]], A('那哪些事不能交给AI呢') + .3); } });
  [U1, U2, U3].forEach(x => sfx(x, 'pickup', -9));

  // ---------------------------------------------------------------- 18 · 那哪些事不能交给 AI 呢？…… 也不能自动开处方。
  const NO3 = P('诊断是什么病'), TODOC = P('这些都得交给医生'), LAW = P('国家的规定也是这个意思'), RX = P('也不能自动开处方');
  shot(A('那哪些事不能交给AI呢'), LAW - .3, { day: NIGHT, fog: [30, 90], kicks: [[TODOC, .6]],
    keys: [K(A('那哪些事不能交给AI呢'), [ROOM.x + .2, G + 3.2, ROOM.z + 6.4], [ROOM.x, G + 2.2, ROOM.z - .4], 56), K(LAW - .3, [ROOM.x + .2, G + 2.8, ROOM.z + 4.6], [ROOM.x, G + 2.2, ROOM.z - .4], 48)],
    act: t => { ppl(ROOM.x, G + 1, ROOM.z - 1.2, '医生', 'neutral', t, { tag: '交给医生' });
      ['诊断', '治疗方案', '停药换药'].forEach((w, i) => { const at = NO3 + i * .7, u = sm(seg01(t, TODOC, TODOC + .8)); if (t < at) return; label(lerp(ROOM.x - 1.6 + i * 1.6, ROOM.x - .6 + i * .6, u), lerp(G + 2.8, G + 2.0, u), lerp(ROOM.z + 2, ROOM.z - .5, u), w, .13, '#FFD34E', t, at); }); },
    ui: (c, t) => { if (t > TODOC) stamp(c, t, TODOC, '交给医生'); } });
  [0, 1, 2].forEach(i => sfx(NO3 + i * .7, 'pop', -11)); sfx(TODOC, 'thud', -8);
  shot(LAW - .3, A('然后就是我说的那段提示词了'), { day: NIGHT, fog: [30, 90], noWhoosh: true,
    keys: [K(LAW - .3, [ROOM.x + .2, G + 2.8, ROOM.z + 4.6], [ROOM.x, G + 2.2, ROOM.z - .4], 48)],
    ui: winShot(LAW - .3, A('然后就是我说的那段提示词了'), 'reg', '《互联网诊疗监管细则（试行）》', { ui: (c, t) => { if (t > RX) stamp(c, t, RX + .2, '严禁 AI 自动开处方'); } }) });
  sfx(LAW, 'page', -10); sfx(RX + .2, 'thud', -8);

  // ---------------------------------------------------------------- 19 · 然后就是我说的那段提示词了 …… 再列 3 个我应该问医生的问题。
  const MEMO = P('存到爸妈手机的备忘录里'), PR0 = P('我要去医院看病你帮我做准备');
  shot(A('然后就是我说的那段提示词了'), PR0 - .3, { day: NIGHT, fog: [30, 90],
    keys: [K(A('然后就是我说的那段提示词了'), [103.2, G + 2.8, 58.4], [102.2, G + 2.2, 52.6], 54), K(PR0 - .3, [102.8, G + 2.5, 56.4], [102.4, G + 2.2, 52.8], 46)],
    act: t => { ppl(101.6, G + 1, 52.6, '老人', 'happy', t, { tag: '你爸妈' }); phone(102.5, G + 2.1, 52.9, 'idle', t, { tag: t > MEMO ? '备忘录 · 看病提示词' : undefined, tagCol: '#9DB4FF' }); } });
  sfx(MEMO, 'click', -10);
  shot(PR0 - .3, A('这段话我自己拿DeepSeek试过'), { day: NIGHT, fog: [30, 90], noWhoosh: true,
    keys: [K(PR0 - .3, [102.8, G + 2.5, 56.4], [102.4, G + 2.2, 52.8], 46)],
    ui: winShot(PR0 - .3, A('这段话我自己拿DeepSeek试过'), 'prompt', '看病提示词 · 复制给 AI') });
  sfx(PR0 - .3, 'page', -10);

  // ---------------------------------------------------------------- 20 · 这段话我自己拿 DeepSeek 试过 …… 后面的还能记住多少？
  const TRY = P('这段话我自己拿DeepSeek试过'), AUNT = P('一位62岁的阿姨'), PLAY = P('让另一个AI来演她'), BARE = P('先不给它这段提示词'), N3 = P('我问了3遍'), LUDE = P('其中一遍还列到了颅内问题'), PRO = P('它说得其实挺专业'), SCARE = P('看到颅内两个字'), REMEM = P('后面的还能记住多少');
  shot(A('这段话我自己拿DeepSeek试过'), BARE - .3, { day: NIGHT, fog: [30, 90],
    keys: [K(A('这段话我自己拿DeepSeek试过'), [LAB.x - .4, G + 3.8, LAB.z + 10], [LAB.x - .4, G + 3.0, LAB.z - .4], 56), K(PLAY, [LAB.x + 1.2, G + 3.6, LAB.z + 8], [LAB.x + .4, G + 3.0, LAB.z - .4], 54), K(BARE - .3, [LAB.x, G + 3.6, LAB.z + 8.6], [LAB.x, G + 3.0, LAB.z - .4], 56)],
    act: t => { deepseek(LAB.x - 2.4, G + 2, LAB.z - .4, { ...emotions(t, [[0, 'neutral'], [TRY, 'happy']]) });
      if (t > AUNT) robotAuntie(LAB.x + 1.6, G + 2, LAB.z - .4, 'neutral', t, { tag: t > PLAY ? 'AI 演的病人 · 62 岁阿姨' : '62 岁阿姨 · 头疼 3 天' });
      if (t > AUNT && t < AUNT + .9) burst(t, AUNT, LAB.x + 1.6, G + 2.6, LAB.z - .3, [245, 165, 36], 16); },
    ui: (c, t) => { toast(c, t, TRY, AUNT, '黑哥实测', 'DeepSeek V4.1 · 2026-10-26', 'star', '#3EC3EE'); if (t > PLAY) iconPop(c, t, PLAY, 'star', '病人也是 AI 演的', 1560, 300); } });
  sfx(TRY, 'toast', -12); sfx(AUNT, 'poof', -10); sfx(PLAY, 'pop', -11);
  shot(BARE - .3, PRO - .3, { day: NIGHT, fog: [30, 90],
    keys: [K(BARE - .3, [LAB.x, G + 3.6, LAB.z + 8.6], [LAB.x, G + 3.0, LAB.z - .4], 56)],
    ui: winShot(BARE - .3, PRO - .3, 'ds1', 'DeepSeek V4.1 · 不给提示词，直接问', { ui: (c, t) => { if (t > N3) iconPop(c, t, N3, 'clock', '问了 3 遍', 1600, 240); } }) });
  sfx(BARE, 'chat', -12); sfx(LUDE, 'hit', -9);
  shot(PRO - .3, A('第二次贴上这段提示词之后再问'), { day: NIGHT, fog: [30, 90], kicks: [[SCARE, 1.2]],
    keys: [K(PRO - .3, [LAB.x + 3.6, G + 2.9, LAB.z + 4.2], [LAB.x + 1.6, G + 2.8, LAB.z - .4], 52), K(SCARE, [LAB.x + 2.4, G + 3.0, LAB.z + 2.6], [LAB.x + 1.6, G + 3.0, LAB.z - .4], 40)],
    act: t => { robotAuntie(LAB.x + 1.6, G + 2, LAB.z - .4, t > SCARE ? 'shock' : 'neutral', t); deepseek(LAB.x - 2.4, G + 2, LAB.z - .4, { ...feel('proud', t) }, { tag: false });
      if (t > SCARE) label(LAB.x + 1.6, G + 4.4, LAB.z - .2, '颅内', 1.8, '#FF5A5A', t, SCARE); },
    ui: (c, t) => { if (t > REMEM) slam(c, t, REMEM, A('第二次贴上这段提示词之后再问') + .3, '后面的还能记住多少？', '#FFFFFF', 100, 300); } });
  sfx(SCARE, 'boom', -9); sfx(REMEM, 'sad', -12);

  // ---------------------------------------------------------------- 21 · 第二次贴上这段提示词之后再问 …… 你自己还得再过一遍。
  const SECOND = P('第二次贴上这段提示词之后再问'), NOLIST = P('它一上来就不列可能了'), ONEBY = P('一个问题一个问题地问'), N12 = P('一共问了12轮'), REMIND = P('它照着提示词提醒了一句'), CSALSO = P('剖腹产也算'), LIST = P('最后给了一张单子'), CARD = P('连带上药盒和医保卡都提醒了'), LATE = P('不过演病人的那个AI'), FIXED = P('它马上就把单子改了'), SLIP = P('人还是会说漏'), CHECK = P('你自己还得再过一遍');
  shot(A('第二次贴上这段提示词之后再问'), A('最后给了一张单子'), { day: NIGHT, fog: [30, 90],
    keys: [K(A('第二次贴上这段提示词之后再问'), [LAB.x - .4, G + 4.0, LAB.z + 10], [LAB.x - .4, G + 3.4, LAB.z - .4], 56), K(N12, [LAB.x - 1.0, G + 3.8, LAB.z + 8.4], [LAB.x - .6, G + 3.4, LAB.z - .4], 54), K(A('最后给了一张单子'), [LAB.x - 1.2, G + 3.8, LAB.z + 8.0], [LAB.x - .6, G + 3.4, LAB.z - .4], 52)],
    act: t => { deepseek(LAB.x - 2.4, G + 2, LAB.z - .4, { ...emotions(t, [[0, 'neutral'], [ONEBY, 'thinking']]) }); robotAuntie(LAB.x + 1.6, G + 2, LAB.z - .4, 'think', t);
      const n = Math.min(12, Math.max(0, Math.floor(1 + 11 * seg01(t, ONEBY, N12 + .3))));
      if (t > ONEBY) bubble(LAB.x - 2.4, G + 4.2, LAB.z - .4, `第 ${n} 个问题`, t, ONEBY, A('最后给了一张单子'));
      if (t > REMIND) label(LAB.x - 2.4, G + 5.2, LAB.z - .3, '剖腹产也算手术', .6, '#FFD34E', t, CSALSO - .2); },
    ui: (c, t) => { if (t > NOLIST - .2 && t < ONEBY + 1) slam(c, t, NOLIST - .2, ONEBY + 1, '不列可能了', '#3EC3EE', 120, 300);
      if (t > ONEBY) counterUI(c, t, ONEBY, A('最后给了一张单子') + .3, '一问一答', 12, N12 + .3, '轮'); } });
  slot(SECOND - .1, ONEBY + .8, 'ds2');
  sfx(SECOND, 'page', -10); for (let i = 0; i < 12; i++) sfx(ONEBY + (N12 + .3 - ONEBY) * i / 11, 'chat', -16); sfx(CSALSO, 'ding', -11);
  shot(A('最后给了一张单子'), SLIP - .3, { day: NIGHT, fog: [30, 90],
    keys: [K(A('最后给了一张单子'), [LAB.x - 1.2, G + 3.8, LAB.z + 8.0], [LAB.x - .6, G + 3.4, LAB.z - .4], 52)],
    ui: winShot(A('最后给了一张单子'), SLIP - .3, 'ds3', 'DeepSeek 交出的就诊单', { ui: (c, t) => { if (t > FIXED) stamp(c, t, FIXED + .2, '马上改了'); } }) });
  sfx(LIST, 'page', -10); sfx(CARD, 'pickup', -11); sfx(LATE, 'hit', -11); sfx(FIXED + .2, 'thud', -9);
  shot(SLIP - .3, A('最后送大家一句话'), { day: NIGHT, fog: [30, 90],
    keys: [K(SLIP - .3, [GATE.x + 2.6, G + 2.6, GATE.z + 4.6], [GATE.x, G + 2.1, GATE.z + 1.4], 54), K(A('最后送大家一句话'), [GATE.x + 1.6, G + 2.3, GATE.z + 3.4], [GATE.x, G + 2.2, GATE.z + 1.4], 44)],
    act: t => { heige(GATE.x, G + 1, GATE.z + 1.4, { ...emotions(t, [[0, 'thinking'], [CHECK, 'determined']]), view: 'q' });
      VX.sprite(paperImg, GATE.x + .7, G + 1.9, GATE.z + 1.7); if (t > CHECK) VX.sprite(glassImg, GATE.x + .9 + .15 * Math.sin(t * 3), G + 2.0, GATE.z + 1.8); },
    ui: (c, t) => { if (t > CHECK) stamp(c, t, CHECK, '自己再过一遍'); } });
  sfx(CHECK, 'thud', -9);

  // ---------------------------------------------------------------- 22 · 最后送大家一句话 …… 更信任医生的方案。
  const GIFT2 = P('最后送大家一句话'), NOFIGHT = P('别跟医生吵'), ASK = P('医生AI说可能是这个'), WHYNOT = P('您看为什么不是呢'), CALM = P('你心里也就踏实了'), SHEN = P('申琦教授也说');
  shot(A('最后送大家一句话'), A('申琦教授也说'), { day: NIGHT, fog: [30, 90],
    keys: [K(A('最后送大家一句话'), [ROOM.x + 3.2, G + 3.4, ROOM.z + 7.6], [ROOM.x, G + 2.5, ROOM.z + .2], 56), K(ASK, [ROOM.x + 2.4, G + 3.3, ROOM.z + 6.6], [ROOM.x, G + 2.7, ROOM.z + .4], 54), K(A('申琦教授也说'), [ROOM.x - 2.4, G + 3.2, ROOM.z + 6.6], [ROOM.x, G + 2.5, ROOM.z], 54)],
    act: t => { ppl(ROOM.x, G + 1, ROOM.z - 1.2, '医生', t > WHYNOT + .4 ? 'talk' : 'neutral', t, { tag: '门诊医生' }); ppl(ROOM.x, G + 1, ROOM.z + 1.4, '老人', t > CALM ? 'happy' : 'neutral', t, { tag: false });
      bubble(ROOM.x + .4, G + 3.3, ROOM.z + 1.4, '医生，AI 说可能是这个，您看为什么不是呢？', t, ASK, WHYNOT + 1.2);
      if (t > WHYNOT + .6) VX.sprite(paperImg, ROOM.x - .2, G + 2.1, ROOM.z - .2); },
    ui: (c, t) => { if (t > NOFIGHT && t < ASK) crossOut(c, t, NOFIGHT + .2, '跟医生吵'); if (t > CALM) toast(c, t, CALM, A('申琦教授也说') + .3, '医生讲清楚了', '心里也就踏实了', 'heart', '#3EC3EE'); } });
  sfx(GIFT2, 'pickup', -11); sfx(NOFIGHT + .2, 'slap', -10); sfx(ASK, 'chat', -12); sfx(CALM, 'chime', -11);
  shot(A('申琦教授也说'), A('肯定有人会说'), { day: NIGHT, fog: [30, 90],
    keys: [K(A('申琦教授也说'), [ROOM.x - 2.4, G + 3.2, ROOM.z + 6.6], [ROOM.x, G + 2.5, ROOM.z], 54)],
    ui: winShot(A('申琦教授也说'), A('肯定有人会说'), 'zxw5', '中新网 · 申琦') });
  sfx(SHEN, 'page', -10);

  // ---------------------------------------------------------------- 23 · 肯定有人会说 …… 医生要学会培养学习型病人。
  const BAN = P('干脆不让爸妈用AI'), CANT = P('拦是拦不住的'), N9 = P('超过9成的人'), FLOW = P('堵不如疏'), KEY = P('教他们正确的使用才是关键'), PKU = P('北大也有教授说过');
  shot(A('肯定有人会说'), A('我们再回到开头那张网传告示'), { day: NIGHT, fog: [30, 90],
    keys: [K(A('肯定有人会说'), [GATE.x - .3, G + 2.6, GATE.z + 5.8], [GATE.x - 1.2, G + 2.1, GATE.z + 1.4], 58), K(A('我们再回到开头那张网传告示'), [GATE.x - .5, G + 2.5, GATE.z + 5.0], [GATE.x - 1.3, G + 2.1, GATE.z + 1.4], 54)],
    act: t => { heige(GATE.x, G + 1, GATE.z + 1.4, { ...emotions(t, [[0, 'angry'], [CANT, 'sad'], [FLOW, 'idea'], [KEY, 'proud']]), view: 'q' }); },
    ui: (c, t) => { if (t > BAN) damUI(c, t, BAN, A('我们再回到开头那张网传告示') + .3, CANT, FLOW); if (t > N9) bigNum(c, t, N9, FLOW, '超过 9 成', '用 AI 查过病情', 520, 300); if (t > PKU) toast(c, t, PKU, A('我们再回到开头那张网传告示') + .3, '北大 王岳教授', '医生要培养学习型病人', 'book'); } });
  sfx(BAN, 'door', -10); sfx(CANT, 'break', -10); sfx(FLOW, 'powerup', -10); sfx(KEY, 'thud', -9);

  // ---------------------------------------------------------------- 24 · 我们再回到开头那张网传告示 …… 判断留给专业的医生。
  const BACKN = P('我们再回到开头那张网传告示'), SEE = P('AI没法当面看看你'), ROLE = P('所以AI的定位'), CLEAR = P('帮你把话说清楚'), JUDGE = P('判断留给专业的医生');
  shot(A('我们再回到开头那张网传告示'), SEE - .3, { day: NIGHT, fog: [34, 100],
    keys: [K(A('我们再回到开头那张网传告示'), [104.5, G + 4.4, 50], [104.5, G + 4.5, 43], 52)],
    ui: winShot(A('我们再回到开头那张网传告示'), SEE - .3, 'notice2', '网传门诊告示') });
  shot(SEE - .3, A('那你家里有人拿AI看过病吗'), { day: NIGHT, fog: [34, 100],
    keys: [K(SEE - .3, [104.5, G + 3.0, 62], [104.5, G + 3.4, 43], 60), K(A('那你家里有人拿AI看过病吗'), [104.5, G + 3.6, 70], [104.5, G + 3.6, 43], 64)],
    act: t => { ppl(102.4, G + 1, 52.6, '老人', 'happy', t, { tag: false }); phone(103.1, G + 2.1, 52.9, 'idle', t); ppl(106.6, G + 1, 52.4, '医生', 'neutral', t, { tag: false });
      label(103.1, G + 3.6, 53, '把话说清楚', .7, '#3EC3EE', t, CLEAR); label(106.6, G + 3.6, 52.6, '判断', .7, '#FFD34E', t, JUDGE); },
    ui: (c, t) => { if (t > ROLE) titleCard(c, t, ROLE, A('那你家里有人拿AI看过病吗') + .3, 'AI 的定位', '帮你把话说清楚 · 判断留给专业的医生'); } });
  sfx(SEE, 'whoosh', -12); sfx(CLEAR, 'pop', -11); sfx(JUDGE, 'thud', -9);

  // ---------------------------------------------------------------- 25 到 28 · 评论、关注、转发、签名
  const ASKC = P('那你家里有人拿AI看过病吗'), FOLLOW = P('就关注一下问问黑哥'), NEXTEP = P('下一期我讲AI一本正经瞎编'), LIKE = P('喜欢的话点个赞'), SHARE = P('转发给你爸妈'), SIGN = P('我是黑哥');
  shot(A('那你家里有人拿AI看过病吗'), A('如果你也想把AI一件一件用明白'), { day: NIGHT, fog: [34, 100],
    keys: [K(A('那你家里有人拿AI看过病吗'), [104.5, G + 3.6, 70], [104.5, G + 3.6, 43], 64)],
    act: t => { ppl(102.4, G + 1, 52.6, '老人', 'happy', t, { tag: false }); ppl(106.6, G + 1, 52.4, '医生', 'neutral', t, { tag: false }); },
    ui: (c, t) => questionCard(c, t, ASKC, A('如果你也想把AI一件一件用明白') + .3, '?', '你家里有人拿 AI 看过病吗？') });
  shot(A('如果你也想把AI一件一件用明白'), A('喜欢的话点个赞'), { day: NIGHT, fog: [34, 100],
    keys: [K(A('如果你也想把AI一件一件用明白'), [GATE.x + 2.6, G + 2.6, GATE.z + 5], [GATE.x, G + 2.1, GATE.z + 1.4], 56)],
    act: t => { heige(GATE.x, G + 1, GATE.z + 1.4, { ...emotions(t, [[0, 'happy'], [NEXTEP, 'mischief']]), view: 'q' }); },
    ui: (c, t) => { followCard2(c, t, FOLLOW - .2, NEXTEP); if (t > NEXTEP) toast(c, t, NEXTEP, A('喜欢的话点个赞') + .3, '下一期', 'AI 一本正经瞎编', 'bolt'); } });
  sfx(FOLLOW, 'levelup', -10); sfx(NEXTEP, 'toast', -11);
  shot(A('喜欢的话点个赞'), SIGN - .3, { day: NIGHT, fog: [34, 100],
    keys: [K(A('喜欢的话点个赞'), [102.6, G + 2.4, 56.4], [102.5, G + 2.0, 52.6], 52)],
    act: t => { ppl(103.4, G + 1, 52.6, '老人', 'happy', t, { tag: '你爸妈' }); phone(102.6, G + 2.1, 52.9, t > SHARE ? 'answer' : 'idle', t); heige(101.4, G + 1, 53.2, { ...feel('happy', t), view: 'q' }); },
    ui: (c, t) => { likeUI(c, t, LIKE); if (t > SHARE) iconPop(c, t, SHARE, 'heart', '转发给爸妈', 960, 260); } });
  sfx(LIKE, 'pop', -10); sfx(SHARE, 'chime', -11);
  shot(SIGN - .3, DD.len + 1, { day: NIGHT, fog: [34, 100],
    keys: [K(SIGN - .3, [104.5, G + 5, 62], [104.5, G + 7, 43], 62), K(DD.len, [104.5, G + 6, 58], [104.5, G + 8.5, 43], 58)],
    act: t => { heige(GATE.x, G + 1, GATE.z + 1.4, { ...feel('happy', t), view: 'front' }); },
    ui: (c, t) => { const a = fadeIO(t, SIGN, DD.len + 1, .3); c.save(); c.globalAlpha = a; outlined(c, '问问黑哥', 960, 300, 120, '#FFD34E', { lw: 16 }); outlined(c, '不吹 AI 也不恐惧 AI，只说真话', 960, 420, 52, '#FFFFFF', { lw: 8 }); c.restore(); } });
  sfx(SIGN, 'chime', -10);

  // ======================================================================================= V064 overlay pieces
  function itemCard(c, t, t0, t1, title, sub) {
    if (t < t0 || t > t1) return; const a = fadeIO(t, t0, t1, .2), k = 1 + .25 * Math.exp(-(t - t0) * 10);
    c.save(); c.globalAlpha = a; c.translate(1460, 300); c.scale(k, k); panel(c, -300, -110, 600, 220, true); icon(c, 'book', -270, -70, 12);
    outlined(c, title, -150, -40, 58, '#3A2414', { lw: 0, shadow: false, align: 'left' }); outlined(c, sub, -150, 40, 34, '#5A4A3A', { lw: 0, shadow: false, align: 'left' }); c.restore();
  }
  function forkUI(c, t, t0, t1, a1, a2, at1, at2, pickAt) {
    if (t < t0 || t > t1) return; const a = fadeIO(t, t0, t1, .25);
    c.save(); c.globalAlpha = a; panel(c, 560, 140, 800, 300); outlined(c, '颅内可见高密度影', 960, 196, 46, '#F2E6C8', { lw: 7, shadow: false });
    [[a1, at1, 700], [a2, at2, 1220]].forEach(([w, at, x], i) => { if (t < at) return; const picked = i === 1 && t > pickAt;
      c.fillStyle = picked ? '#5A1418' : '#1E2A50'; c.fillRect(x - 130, 280, 260, 110); if (picked) { c.strokeStyle = '#FF5A5A'; c.lineWidth = 6; c.strokeRect(x - 130, 280, 260, 110); }
      outlined(c, `可能是${w}`, x, 335, 44, picked ? '#FF8A80' : '#9DB4FF', { lw: 7, shadow: false }); });
    if (t > pickAt) { const k = sm(seg01(t, pickAt, pickAt + .4)); c.strokeStyle = '#FF5A5A'; c.lineWidth = 8; c.beginPath(); c.moveTo(960, 250); c.lineTo(960 + 220 * k, 270); c.stroke(); outlined(c, 'AI 选了这个', 1220, 430, 34, '#FF8A80', { lw: 6, shadow: false }); }
    c.restore();
  }
  function timeCompare(c, t, t0, t1, x3) {
    if (t < t0 || t > t1) return; const a = fadeIO(t, t0, t1, .25), k = sm(seg01(t, t0, t0 + 1.2));
    c.save(); c.globalAlpha = a; panel(c, 560, 130, 800, 260);
    outlined(c, '平时', 660, 210, 40, '#C8C0E0', { lw: 6, shadow: false, align: 'left' }); c.fillStyle = '#3EC3EE'; c.fillRect(800, 190, 160, 40); outlined(c, '约 10 分钟', 980, 210, 34, '#9DB4FF', { lw: 5, shadow: false, align: 'left' });
    outlined(c, '这一次', 660, 310, 40, '#FFFFFF', { lw: 6, shadow: false, align: 'left' }); c.fillStyle = '#FF5A5A'; c.fillRect(800, 290, 480 * k, 40); outlined(c, '半小时', 1290, 310, 40, '#FF8A80', { lw: 6, shadow: false, align: 'right' });
    c.restore(); if (t > x3) slam(c, t, x3, t1, '平时 3 倍', '#FF6A5A', 130, 520);
  }
  function counterUI(c, t, t0, t1, title, max, end, unit = '遍') {
    if (t < t0 || t > t1) return; const a = fadeIO(t, t0, t1, .2), n = Math.min(max, Math.max(1, Math.ceil(max * seg01(t, t0, end))));
    c.save(); c.globalAlpha = a; panel(c, 40, 40, 420, 110); outlined(c, `${title} · 第 ${n} ${unit}`, 250, 95, 40, '#FFD34E', { lw: 7, shadow: false }); c.restore();
  }
  function bigNum(c, t, t0, t1, num, sub, x, y) {
    if (t < t0 || t > t1) return; const a = fadeIO(t, t0, t1, .2), k = 1 + .6 * Math.exp(-(t - t0) * 12);
    c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(k, k); outlined(c, num, 0, -20, 130, '#FFD34E', { lw: 16 }); outlined(c, sub, 0, 70, 38, '#FFFFFF', { lw: 7 }); c.restore();
  }
  function typingUI(c, t, t0, t1, missAt) {   // a phone screen: the patient types, the surgery part falls out
    if (t < t0 || t > t1) return; const a = fadeIO(t, t0, t1, .2), txt = ['头疼三天', '没做过手术', '血压不高'];
    c.save(); c.globalAlpha = a; c.fillStyle = '#1A1622'; c.fillRect(1380, 120, 420, 520); c.fillStyle = '#0E1A2A'; c.fillRect(1400, 150, 380, 460);
    let k = Math.floor((t - t0) / .12); txt.forEach((w, i) => { const n = Math.max(0, Math.min(w.length, k)); k -= w.length; if (!n) return;
      const miss = i === 1 && t > missAt, dy = miss ? (t - missAt) * 600 : 0; c.globalAlpha = a * (miss ? Math.max(0, 1 - (t - missAt) * 1.5) : 1);
      c.fillStyle = '#3EC3EE'; c.fillRect(1440, 190 + i * 110 + dy, 300, 80); outlined(c, w.slice(0, n), 1590, 230 + i * 110 + dy, 40, '#0B0F16', { lw: 0, shadow: false }); });
    c.globalAlpha = a; if (t > missAt) outlined(c, '说漏了', 1590, 580, 40, '#FF6A5A', { lw: 6, shadow: false }); c.restore();
  }
  function senseUI(c, t, t0, t1, touchAt) {
    if (t < t0 || t > t1) return; const a = fadeIO(t, t0, t1, .25);
    c.save(); c.globalAlpha = a; panel(c, 1340, 120, 520, 280);
    [['看照片', '能', t0, '#3EC3EE'], ['当面看你', '不能', t0 + .8, '#FF6A5A'], ['摸你哪儿疼', '不能', touchAt, '#FF6A5A']].forEach(([w, ok, at, col], i) => { if (t < at) return;
      outlined(c, w, 1390, 190 + i * 76, 40, '#FFFFFF', { lw: 6, shadow: false, align: 'left' }); outlined(c, ok, 1810, 190 + i * 76, 40, col, { lw: 6, shadow: false, align: 'right' }); });
    c.restore();
  }
  function trustBars(c, t, t43, t35, t1) {
    const a = fadeIO(t, t43, t1, .25); if (a <= 0) return;
    c.save(); c.globalAlpha = a; panel(c, 1240, 640, 640, 230);
    [['直接听医生', 43, t43, '#3EC3EE'], ['大体相信医生，想要解释', 35, t35, '#FFD34E']].forEach(([w, v, at, col], i) => { if (t < at) return; const k = sm(seg01(t, at, at + .7)), y = 700 + i * 96;
      c.fillStyle = '#1A0E1A'; c.fillRect(1270, y, 400, 36); c.fillStyle = col; c.fillRect(1272, y + 2, 396 * v / 50 * k, 32); outlined(c, `${Math.round(v * k)}%`, 1690, y + 18, 40, col, { lw: 6, shadow: false, align: 'left' });
      outlined(c, w, 1270, y - 18, 28, '#FFFFFF', { lw: 5, shadow: false, align: 'left' }); });
    c.restore();
  }
  function hotbar(c, t, items, t1) {
    const t0 = items[0][2]; if (t < t0 - .3 || t > t1) return; const a = fadeIO(t, t0 - .3, t1, .25);
    c.save(); c.globalAlpha = a; items.forEach(([name, sub, at], i) => { const x = 420 + i * 380, y = 640;
      c.fillStyle = '#8B8B8B'; c.fillRect(x, y, 340, 220); c.fillStyle = '#373737'; c.fillRect(x, y, 340, 6); c.fillRect(x, y, 6, 220);
      if (t < at) return; const k = 1 + .4 * Math.exp(-(t - at) * 10); c.save(); c.translate(x + 170, y + 110); c.scale(k, k);
      outlined(c, `${['一', '二', '三'][i]} · ${name}`, 0, -30, 50, '#FFD34E', { lw: 8, shadow: false }); outlined(c, sub, 0, 40, 30, '#FFFFFF', { lw: 5, shadow: false }); c.restore(); });
    c.restore();
  }
  function damUI(c, t, t0, t1, cantAt, flowAt) {
    if (t < t0 || t > t1) return; const a = fadeIO(t, t0, t1, .25);
    c.save(); c.globalAlpha = a; c.translate(-300, 0); panel(c, 360, 560, 820, 330);
    const wave = (x0, x1, y, k, col) => { c.fillStyle = col; for (let x = x0; x < x1; x += 20) { const h = 18 + 8 * Math.sin(x * .04 + t * 6); c.fillRect(x, y - h * k, 18, h * k); } };
    if (t < flowAt) { c.fillStyle = '#6B4428'; c.fillRect(760, 600, 40, 250); outlined(c, '堵', 780, 590, 40, '#F2E6C8', { lw: 6, shadow: false }); wave(400, 760, 820, 1, '#3E6A9A');
      if (t > cantAt) { const k = seg01(t, cantAt, cantAt + .8); wave(800, 800 + 340 * k, 840, .8, '#3E6A9A'); outlined(c, '漫过去了', 980, 700, 40, '#FF8A80', { lw: 6, shadow: false }); } }
    else { const k = seg01(t, flowAt, flowAt + 1); c.fillStyle = '#4A3A2A'; c.fillRect(400, 760, 740, 60); wave(400, 400 + 740 * k, 800, .9, '#3EC3EE'); outlined(c, '疏：教他们用对', 770, 640, 56, '#FFD34E', { lw: 8, shadow: false }); }
    c.restore();
  }
  function guiWin(c, t, t0, t1, title) {
    const a = sm(seg01(t, t0, t0 + .22)) * (1 - sm(seg01(t, t1 - .22, t1)));
    if (a <= 0) return;
    const { x, y, w, h } = GUI, k = .92 + .08 * a;
    c.save(); c.fillStyle = `rgba(6,4,12,${.55 * a})`; c.fillRect(0, 0, 1920, 1080);
    c.globalAlpha = a; c.translate(960, 540); c.scale(k, k); c.translate(-960, -540);
    panel(c, x - 26, y - 86, w + 52, h + 112, true);
    outlined(c, title, x + 4, y - 44, 38, '#3A3A3A', { lw: 0, shadow: false, align: 'left' });
    c.fillStyle = '#0B0F16'; c.fillRect(x, y, w, h);
    c.fillStyle = '#373737'; c.fillRect(x - 4, y - 4, w + 8, 4); c.fillRect(x - 4, y - 4, 4, h + 8);
    c.restore();
  }

  // ======================================================================================= the overlay pieces
  const FONT = '"PingFang SC", "HarmonyOS Sans SC", sans-serif';
  function outlined(c, txt, x, y, size, fill, o = {}) {
    c.font = `${o.w || 900} ${size}px ${FONT}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
    if (o.shadow !== false) { c.fillStyle = 'rgba(8,4,12,.55)'; c.fillText(txt, x + size * .07, y + size * .07); }
    if ((o.lw ?? 1) > 0) { c.lineWidth = o.lw ?? Math.max(6, size * .16); c.strokeStyle = o.stroke || '#140A10'; c.strokeText(txt, x, y); }
    c.fillStyle = fill; c.fillText(txt, x, y);
  }
  const fadeIO = (t, t0, t1, d = .25) => sm(seg01(t, t0, t0 + d)) * (1 - sm(seg01(t, t1 - d, t1)));
  const D = window.KANBING_DATA || { cues: [], keys: [] };
  function subtitle(c, t) {
    for (const [a, b, txt] of D.cues) if (t >= a && t < b) {
      c.font = `900 64px ${FONT}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.lineJoin = 'round';
      const parts = []; let i = 0;
      while (i < txt.length) { const k = D.keys.find(w => txt.startsWith(w, i)); if (k) { parts.push([k, true]); i += k.length; } else { if (parts.length && !parts[parts.length - 1][1]) parts[parts.length - 1][0] += txt[i]; else parts.push([txt[i], false]); i++; } }
      let x = 960 - parts.reduce((s, [p]) => s + c.measureText(p).width, 0) / 2;
      for (const [p, key] of parts) { c.lineWidth = 14; c.strokeStyle = '#140A10'; c.strokeText(p, x, 1006); c.fillStyle = key ? '#FFD34E' : '#FFFFFF'; c.fillText(p, x, 1006); x += c.measureText(p).width; }
      break;
    }
  }
  function slam(c, t, t0, t1, txt, fill, size, y = 470) {
    if (t < t0 || t > t1) return;
    const a = t - t0, k = (1 + .9 * Math.exp(-a * 16) * Math.cos(a * 30)) * (1 - sm(seg01(t, t1 - .16, t1))), f = Math.floor(t * 24);
    if (k <= .02) return;
    c.save(); c.translate(960 + (hh(f) - .5) * 14 * Math.exp(-a * 5), y + (hh(f, 2) - .5) * 14 * Math.exp(-a * 5)); c.rotate(-.04); c.scale(k, k);
    outlined(c, txt, 0, 0, size, fill, { lw: size * .14 }); c.restore();
  }
  const pow = (c, t, t0, txt, x, y) => { const a = t - t0; if (a < 0 || a > .5) return; c.save(); c.globalAlpha = 1 - a * 2; c.translate(x, y - a * 80); const k = 1 + .6 * Math.exp(-a * 12); c.scale(k, k); outlined(c, txt, 0, 0, 110, '#FFFFFF', { stroke: '#C8323C', lw: 16 }); c.restore(); };
  const floatTxt = (c, t, t0, txt, x, y) => { const a = t - t0; if (a < 0 || a > .8) return; c.save(); c.globalAlpha = 1 - a / .8; outlined(c, txt, x, y - a * 120, 48, '#F2D29A', { lw: 8 }); c.restore(); };
  const label2 = (c, t, t0, txt, x, y, t1 = 1e9) => { if (t < t0 || t > t1) return; const a = t - t0; c.save(); c.globalAlpha = Math.min(1, a * 4); const k = 1 + .3 * Math.exp(-a * 10); c.translate(x, y); c.scale(k, k); outlined(c, txt, 0, 0, 96, '#FFD34E', { lw: 14 }); c.restore(); };
  function panel(c, x, y, w, h, light = false) {
    if (light) { c.fillStyle = '#C6C6C6'; c.fillRect(x, y, w, h); c.fillStyle = '#FFFFFF'; c.fillRect(x, y, w, 6); c.fillRect(x, y, 6, h); c.fillStyle = '#555555'; c.fillRect(x, y + h - 6, w, 6); c.fillRect(x + w - 6, y, 6, h); c.strokeStyle = '#000'; c.lineWidth = 4; c.strokeRect(x - 2, y - 2, w + 4, h + 4); }
    else { c.fillStyle = 'rgba(16,10,28,.88)'; c.fillRect(x, y, w, h); c.fillStyle = '#3A1E6A'; c.fillRect(x, y, w, 5); c.fillRect(x, y + h - 5, w, 5); c.fillRect(x, y, 5, h); c.fillRect(x + w - 5, y, 5, h); }
  }
  const ICON = {
    briefcase: ['..aaaa..', '..a..a..', 'bbbbbbbb', 'bbbbbbbb', 'ccccdccc', 'bbbbbbbb', 'bbbbbbbb'], book: ['aaaaaaa.', 'abbbbbba', 'abccccba', 'abbbbbba', 'abccccba', 'abbbbbba', 'aaaaaaa.'],
    heart: ['.aa..aa.', 'abbaabba', 'abbbbbba', 'abbbbbba', '.abbbba.', '..abba..', '...aa...'], clock: ['..aaaa..', '.abbbba.', 'abbcbbba', 'abbcccba', 'abbbbbba', '.abbbba.', '..aaaa..'],
    star: ['...a....', '..aba...', 'aabbbaa.', '.abbba..', '.ab.ba..', 'a.....a.'], axe: ['.aaa....', 'abbba...', 'abbbad..', '.aa.d...', '...d....', '..d.....'],
    bolt: ['....aa..', '...ab...', '..abb...', '.abbbba.', '...bba..', '...ba...', '..a.....'], moon: ['..aaa...', '.abba...', 'abb.....', 'abb.....', 'abba....', '.abbaaa.', '..aaa...'],
    lead: ['aa......', 'abaa....', '.abba...', '..abba..', '...abba.', '....abba', '.....aa.'],
  };
  const ICOL = { briefcase: ['#5E3E28', '#B07B45', '#F2C14E', '#6B4428'], book: ['#4A2E1C', '#B23A3A', '#F2E6C8'], heart: ['#5A1418', '#E83A54'], clock: ['#5A3E10', '#F2C14E', '#3A2A20'], star: ['#5A3E10', '#FFD34E'], axe: ['#5E6172', '#C8CCD8', '#6B4428', '#6B4428'], bolt: ['#5A3E10', '#FFE070'], moon: ['#2A3060', '#E8E6F8'], lead: ['#3A2414', '#B07B45'] };
  function icon(c, name, x, y, s) { const rows = ICON[name] || ICON.book, cols = ICOL[name] || ICOL.book; rows.forEach((r, j) => [...r].forEach((ch, i) => { const k = 'abcd'.indexOf(ch); if (k < 0) return; c.fillStyle = cols[Math.min(k, cols.length - 1)]; c.fillRect(x + i * s, y + j * s, s, s); })); }
  function toast(c, t, t0, t1, title, text, ic = 'briefcase', rim = '#E8A93A') {
    if (t < t0 || t > t1) return;
    const slide = 1 - sm(seg01(t, t0, t0 + .22)) + sm(seg01(t, t1 - .25, t1)), x = 1340 + slide * 620, y = 70;
    c.fillStyle = '#1E1B30'; c.fillRect(x, y, 520, 124); c.fillStyle = rim; c.fillRect(x, y, 520, 6); c.fillRect(x, y + 118, 520, 6); c.fillRect(x, y, 6, 124); c.fillRect(x + 514, y, 6, 124);
    icon(c, ic, x + 26, y + 30, 9);
    outlined(c, title, x + 124, y + 42, 32, '#FFD34E', { align: 'left', lw: 6, shadow: false }); outlined(c, text, x + 124, y + 86, 38, '#FFFFFF', { align: 'left', lw: 6, shadow: false });
  }
  function titleCard(c, t, t0, t1, big, small) {
    if (t < t0 || t > t1) return; const a = fadeIO(t, t0, t1, .3);
    c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(6,4,12,.35)'; c.fillRect(0, 300, 1920, 360);
    outlined(c, big, 960, 430, 120, '#FFFFFF', { lw: 18 }); outlined(c, small, 960, 560, 64, '#FFD34E', { lw: 11 }); c.restore();
  }
  const questionCard = (c, t, t0, t1, n, q) => { if (t < t0 || t > t1) return; const a = fadeIO(t, t0, t1, .3); c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(6,4,12,.4)'; c.fillRect(0, 160, 1920, 300); outlined(c, n, 960, 240, 92, '#FFD34E', { lw: 14 }); outlined(c, q, 960, 370, 70, '#FFFFFF', { lw: 12 }); c.restore(); };
  function chatLines(c, t, msgs, max = 6) {
    const shown = msgs.filter(([t0]) => t >= t0 && t - t0 < 9).slice(-max);
    shown.forEach(([t0, segs], i) => { const y = 880 - (shown.length - 1 - i) * 54, a = Math.min(1, (t - t0) * 6);
      c.save(); c.globalAlpha = a; c.font = `800 38px ${FONT}`; c.textAlign = 'left'; c.textBaseline = 'middle';
      const w = segs.reduce((s, [txt]) => s + c.measureText(txt).width, 0); c.fillStyle = 'rgba(10,8,14,.6)'; c.fillRect(40, y - 26, w + 40, 52);
      let x = 60; for (const [txt, col] of segs) { c.fillStyle = '#000'; c.fillText(txt, x + 3, y + 3); c.fillStyle = col; c.fillText(txt, x, y); x += c.measureText(txt).width; } c.restore(); });
  }
  function chatPanel(c, t, title, msgs) {
    if (t < msgs[0][0] - .4) return; const shown = msgs.filter(([t0]) => t >= t0).slice(-6);
    const x = 1300, w = 560, a = Math.min(1, (t - msgs[0][0] + .4) * 4); c.save(); c.globalAlpha = a;
    panel(c, x, 120, w, 70 + 6 * 96); outlined(c, title, x + w / 2, 156, 36, '#FFD34E', { lw: 6, shadow: false });
    shown.forEach(([t0, who, txt, tag], i) => { const y = 210 + i * 96, k = Math.min(1, (t - t0) * 6), me = who === '码农朋友', ox = x + 34 + (me ? 60 : 0);
      c.globalAlpha = a * k; c.fillStyle = me ? '#2E4A7A' : '#3A2E4A'; c.fillRect(x + 20 + (me ? 60 : 0), y, w - 100, 82);
      c.font = `700 26px ${FONT}`; c.textAlign = 'left'; c.textBaseline = 'top'; c.fillStyle = '#C8C0E0'; c.fillText(who, ox, y + 8);
      if (tag) { c.fillStyle = '#FFD34E'; c.fillText(tag, ox + c.measureText(who + '  ').width, y + 8); }
      c.font = `800 32px ${FONT}`; c.fillStyle = '#FFFFFF'; c.fillText(txt, ox, y + 40); });
    c.restore();
  }
  const hhmm = h => { const H = Math.floor(h) % 24, M = Math.floor((h % 1) * 60); return `${String(H).padStart(2, '0')}:${String(M).padStart(2, '0')}`; };
  function clockUI(c, txt, a) { c.save(); c.globalAlpha = a; panel(c, 40, 40, 300, 100); icon(c, 'clock', 62, 58, 9); outlined(c, txt, 230, 92, 54, '#FFFFFF', { lw: 8, shadow: false }); c.restore(); }
  const tagUI = (c, txt, a) => { if (a <= 0) return; c.save(); c.globalAlpha = a; c.font = `800 40px ${FONT}`; const w = c.measureText(txt).width; panel(c, 40, 40, w + 60, 80); outlined(c, txt, 70 + w / 2, 82, 40, '#F2E6C8', { lw: 6, shadow: false }); c.restore(); };
  const dayCounter = (c, txt, a) => { if (a <= 0) return; c.save(); c.globalAlpha = a; outlined(c, txt, 960, 120, 58, '#F2E6C8', { lw: 9 }); c.restore(); };
  function dream(c, t, t0, t1) { const a = fadeIO(t, t0, t1, .3); const g = c.createRadialGradient(960, 540, 300, 960, 540, 1100); g.addColorStop(0, 'rgba(255,190,230,0)'); g.addColorStop(1, `rgba(200,120,220,${.55 * a})`); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080); tagUI(c, '脑补中', a); }
  function bookUI(c, t, t0, t1, lines, by) {
    if (t < t0 || t > t1) return; const a = fadeIO(t, t0, t1, .3);
    c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(6,4,12,.5)'; c.fillRect(0, 0, 1920, 1080);
    c.fillStyle = '#E8D8B0'; c.fillRect(620, 120, 680, 760); c.fillStyle = '#C8B488'; c.fillRect(620, 120, 680, 14); c.fillRect(620, 866, 680, 14); c.fillStyle = '#6B4428'; c.fillRect(600, 110, 20, 780);
    lines.forEach((ln, i) => { const k = seg01(t, t0 + .3 + i * .5, t0 + .6 + i * .5); c.globalAlpha = a * k; c.font = `900 76px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#3A2414'; c.fillText(ln, 960, 330 + i * 140); });
    c.globalAlpha = a * seg01(t, t0 + 2, t0 + 2.4); c.font = `700 38px ${FONT}`; c.fillStyle = '#7A5A3A'; c.fillText(by, 960, 790); c.restore();
  }
  function effects(c, t, list) {
    list.forEach(([name, col, gone, born = -1], i) => { if (t < born) return; const pop = gone > 0 && t > gone ? 1 - seg01(t, gone, gone + .3) : 1; if (pop <= 0) return;
      const x = 1500, y = 70 + i * 120, k = born > 0 ? Math.min(1, (t - born) * 5) : 1; c.save(); c.globalAlpha = pop * k; c.translate(x + 180, y + 50); c.scale(1 + (1 - pop) * .5, 1 + (1 - pop) * .5); c.translate(-x - 180, -y - 50);
      panel(c, x, y, 360, 100); c.fillStyle = col; c.fillRect(x + 22, y + 22, 56, 56); outlined(c, name, x + 210, y + 52, 44, '#FFFFFF', { lw: 7, shadow: false });
      if (gone > 0 && t > gone) { c.strokeStyle = '#E83A44'; c.lineWidth = 12; c.beginPath(); c.moveTo(x + 10, y + 10); c.lineTo(x + 350, y + 90); c.stroke(); } c.restore(); });
  }
  function bossBar(c, t, name, k) {
    const w = 900, x = 510, y = 80, low = k < .15 && Math.floor(t * 8) % 2;
    outlined(c, name, 960, 50, 44, '#FFFFFF', { lw: 8 }); c.fillStyle = '#1A0E1A'; c.fillRect(x - 6, y - 6, w + 12, 36);
    c.fillStyle = low ? '#FF3A3A' : '#E85AA8'; c.fillRect(x, y, w * k, 24); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(x, y, w * k, 6);
  }
  function inventory(c, t, items, thr) {
    if (t < items[0][0] - .3 || t > thr + .5) return; const a = Math.min(1, (t - items[0][0] + .3) * 4) * (1 - seg01(t, thr, thr + .5));
    c.save(); c.globalAlpha = a; panel(c, 560, 200, 800, 520, true); outlined(c, '背包', 960, 250, 44, '#3A3A3A', { lw: 0, shadow: false });
    items.forEach(([t0, name, n, ic], i) => { const x = 600 + (i % 2) * 380, y = 300 + Math.floor(i / 2) * 200; c.fillStyle = '#8B8B8B'; c.fillRect(x, y, 340, 170); c.fillStyle = '#373737'; c.fillRect(x, y, 340, 6); c.fillRect(x, y, 6, 170);
      if (t < t0) return; const k = Math.min(1, (t - t0) * 6), fly = t > thr ? sm(seg01(t, thr, thr + .5)) : 0;
      c.save(); c.translate(fly * (960 - x - 170) * .8, fly * 300); c.globalAlpha = a * k; icon(c, ic, x + 26, y + 40, 12); outlined(c, name, x + 230, y + 62, 40, '#FFFFFF', { lw: 7, shadow: false }); outlined(c, '×' + n, x + 230, y + 122, 40, '#FFD34E', { lw: 7, shadow: false }); c.restore(); });
    c.restore();
  }
  function worldUI(c, t, t0, tDel, t1, o = {}) {
    if (t < t0 || t > t1) return; const a = fadeIO(t, t0, t1, .25);
    c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(8,6,14,.72)'; c.fillRect(0, 0, 1920, 1080);
    outlined(c, '选择世界', 960, 130, 56, '#FFFFFF', { lw: 8 });
    const gone = o.deleted && t > o.deleted;
    c.fillStyle = gone ? 'rgba(80,20,24,.8)' : 'rgba(30,26,46,.9)'; c.fillRect(520, 200, 880, 150); c.strokeStyle = '#FFFFFF'; c.lineWidth = 4; c.strokeRect(520, 200, 880, 150);
    icon(c, 'clock', 548, 238, 10); outlined(c, '码农的十年', 640, 250, 52, '#FFFFFF', { align: 'left', lw: 8, shadow: false }); outlined(c, '生存模式  第 3650 天', 640, 312, 36, '#C8C0E0', { align: 'left', lw: 6, shadow: false });
    if (gone) { c.strokeStyle = '#E83A44'; c.lineWidth = 12; c.beginPath(); c.moveTo(520, 275); c.lineTo(1400, 275); c.stroke(); outlined(c, '存档已删除', 960, 420, 60, '#FF6A5A', { lw: 9 }); }
    if (tDel > 0 && t > tDel) {
      const k = Math.min(1, (t - tDel) * 5); c.globalAlpha = a * k; panel(c, 460, 400, 1000, 420, true);
      outlined(c, '确定要删除这个世界吗', 960, 470, 50, '#3A3A3A', { lw: 0, shadow: false }); outlined(c, '码农的十年 将永久消失', 960, 548, 44, '#B23A3A', { lw: 0, shadow: false });
      c.fillStyle = '#B23A3A'; c.fillRect(530, 650, 400, 110); c.fillStyle = '#8B8B8B'; c.fillRect(990, 650, 400, 110);
      outlined(c, '永久删除', 730, 705, 46, '#FFFFFF', { lw: 6, shadow: false }); outlined(c, '取消', 1190, 705, 46, '#FFFFFF', { lw: 6, shadow: false });
      // the cursor drifts to the button and hovers, trembling, never clicking
      const u = sm(seg01(t, tDel + .6, tDel + 2.2)), tr = t > tDel + 2.2 ? 5 * Math.sin(t * 47) : 0, cx = lerp(1250, 735, u) + tr, cy = lerp(880, 690, u) + tr * .6;
      c.fillStyle = '#FFFFFF'; c.strokeStyle = '#000'; c.lineWidth = 4; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx, cy + 70); c.lineTo(cx + 18, cy + 54); c.lineTo(cx + 32, cy + 82); c.lineTo(cx + 44, cy + 76); c.lineTo(cx + 30, cy + 50); c.lineTo(cx + 52, cy + 48); c.closePath(); c.fill(); c.stroke();
    }
    c.restore();
  }
  const levelUI = (c, t, txt, k) => { const bx = 560, by = 930, bw = 800; c.fillStyle = 'rgba(12,8,16,.75)'; c.fillRect(bx - 4, by - 4, bw + 8, 26); c.fillStyle = '#E8A93A'; c.fillRect(bx, by, bw * k, 18); outlined(c, txt, 960, by - 34, 50, '#FFD34E', { lw: 8 }); };
  function reqCard(c, t, flips, t1) {
    if (t < flips[0] - .2 || t > t1) return; const n = Math.max(1, flips.filter(f => t >= f).length), a = Math.min(1, (t - flips[0] + .2) * 5), f = flips[n - 1];
    c.save(); c.globalAlpha = a; c.translate(330, 330); c.scale(Math.max(.05, Math.min(1, (t - f) * 5 + (t < f ? 1 : 0))), 1); panel(c, -230, -110, 460, 220, true);
    outlined(c, `需求 v${n}`, 0, -50, 54, '#3A3A3A', { lw: 0, shadow: false }); outlined(c, ['先做 A', '改成 B', '还是 A 吧'][n - 1] || '', 0, 40, 50, '#B23A3A', { lw: 0, shadow: false }); c.restore();
  }
  function phoneUI(c, t, t0, t1, who) {
    if (t < t0 || t > t1 + .3) return; const a = fadeIO(t, t0, t1 + .3, .2), sh = Math.sin(t * 50) * 6 * (t < t1 ? 1 : 0);
    c.save(); c.globalAlpha = a; c.translate(sh, 0); c.fillStyle = '#1A1826'; c.fillRect(160, 220, 380, 640); c.fillStyle = '#2E2A48'; c.fillRect(184, 260, 332, 540);
    outlined(c, who, 350, 420, 52, '#FFFFFF', { lw: 7, shadow: false }); outlined(c, '来电中', 350, 500, 40, '#C8C0E0', { lw: 6, shadow: false });
    c.fillStyle = '#E83A44'; c.beginPath(); c.arc(270, 700, 46, 0, 7); c.fill(); c.fillStyle = '#3EC3EE'; c.beginPath(); c.arc(430, 700, 46, 0, 7); c.fill(); c.restore();
  }
  function timerUI(c, t, t0) { if (t < t0) return; const s = Math.max(0, 3600 - Math.floor((t - t0) * 60)), txt = `${Math.floor(s / 3600)}:${String(Math.floor(s % 3600 / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; c.save(); c.globalAlpha = Math.min(1, (t - t0) * 4); panel(c, 40, 40, 380, 100); icon(c, 'clock', 62, 58, 9); outlined(c, txt, 260, 92, 54, '#FFD34E', { lw: 8, shadow: false }); c.restore(); }
  function cold(c, t, t0) { if (t < t0) return; c.fillStyle = `rgba(70,46,130,${.2 * Math.min(1, (t - t0) * 2)})`; c.fillRect(0, 0, 1920, 1080); }
  function lossUI(c, t, t0) { if (t < t0) return; const n = Math.floor((t - t0) * 1.2e5 + 12000); c.save(); c.globalAlpha = Math.min(1, (t - t0) * 4); panel(c, 1300, 60, 580, 150); outlined(c, '每分钟损失', 1590, 104, 40, '#C8C0E0', { lw: 6, shadow: false }); outlined(c, '¥ ' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' '), 1590, 166, 56, '#FFD34E', { lw: 8, shadow: false }); c.restore(); }
  function crossOut(c, t, t0, txt) { if (t < t0 - .5) return; const a = Math.min(1, (t - t0 + .5) * 4); c.save(); c.globalAlpha = a; panel(c, 760, 200, 400, 150); outlined(c, txt, 960, 275, 80, '#FFD34E', { lw: 10, shadow: false });
    if (t > t0) { const k = Math.min(1, (t - t0) * 6); c.strokeStyle = '#E83A44'; c.lineWidth = 16; c.beginPath(); c.moveTo(780, 220); c.lineTo(780 + 360 * k, 220 + 110 * k); c.stroke(); if (k >= 1) { c.beginPath(); c.moveTo(1140, 220); c.lineTo(780, 330); c.stroke(); } } c.restore(); }
  function stamp(c, t, t0, txt) { if (t < t0) return; const a = t - t0, k = 1 + 1.2 * Math.exp(-a * 14); c.save(); c.translate(960, 380); c.rotate(-.12); c.scale(k, k); c.globalAlpha = Math.min(1, a * 8);
    c.strokeStyle = '#E83A44'; c.lineWidth = 14; c.strokeRect(-330, -90, 660, 180); outlined(c, txt, 0, 0, 96, '#E83A44', { stroke: '#FFF0E8', lw: 8, shadow: false }); c.restore(); }
  function tradeUI(c, t, t0, t1) {
    if (t < t0 || t > t1) return; const a = fadeIO(t, t0, t1, .25); c.save(); c.globalAlpha = a; panel(c, 460, 140, 1000, 640, true); outlined(c, '交易', 960, 200, 48, '#3A3A3A', { lw: 0, shadow: false });
    [['简历', '面试邀请'], ['作品', '内推机会'], ['经验', '行情参考']].forEach(([a1, b1], i) => { const y = 260 + i * 160, k = seg01(t, t0 + .4 + i * .5, t0 + .6 + i * .5); c.globalAlpha = a * k;
      c.fillStyle = '#8B8B8B'; c.fillRect(520, y, 880, 130); outlined(c, a1, 680, y + 65, 48, '#FFFFFF', { lw: 7, shadow: false }); outlined(c, '→', 960, y + 65, 60, '#FFD34E', { lw: 7, shadow: false }); outlined(c, b1, 1220, y + 65, 48, '#FFFFFF', { lw: 7, shadow: false }); });
    c.restore();
  }
  function iconPop(c, t, t0, ic, txt, x, y) { if (t < t0) return; const a = t - t0, k = (1 + .5 * Math.exp(-a * 10)) * 1; if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); icon(c, ic, -72, -100, 18); outlined(c, txt, 0, 110, 64, '#FFFFFF', { lw: 10 }); c.restore(); }
  function followCard(c, t, t0, t1) { const a = fadeIO(t, t0, t1, .3); c.save(); c.globalAlpha = a; panel(c, 560, 140, 800, 220); outlined(c, '关注 问问黑哥', 960, 210, 72, '#FFD34E', { lw: 11 }); outlined(c, '打工人和 AI 的破事 一件件讲明白', 960, 300, 42, '#FFFFFF', { lw: 7 }); c.restore(); }
  function likeUI(c, t, t0) { if (t < t0) return; const a = t - t0, k = 1 + .6 * Math.exp(-a * 9); c.save(); c.globalAlpha = Math.min(1, a * 6) * (1 - seg01(t, t0 + 4, t0 + 4.5)); c.translate(1640, 300); c.scale(k, k);
    const rows = ['....aa..', '...abba.', '...abba.', 'aaaabbaa', 'abbbbbba', 'abbbbbba', 'abbbbbba', '.aaaaaa.']; rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch === '.') return; c.fillStyle = ch === 'a' ? '#5A3E10' : '#FFD34E'; c.fillRect(-96 + i * 24, -96 + j * 24, 24, 24); }));
    outlined(c, '点个赞', 0, 150, 56, '#FFFFFF', { lw: 9 }); c.restore(); }
  // world-anchored text: name tags, speech bubbles, labels
  function worldText(c) {
    for (const [x, y, z, txt, col] of TAGS) { const p = VX.project(x, y, z, 6); if (!p.vis || p.cz > 22) continue; const s = Math.max(22, Math.min(44, p.k * 6 * .2));
      c.font = `800 ${s}px ${FONT}`; const w = c.measureText(txt).width; c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(p.x - w / 2 - 10, p.y - s * .75, w + 20, s * 1.4); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col || '#FFFFFF'; c.fillText(txt, p.x, p.y - s * .05); }
    for (const [x, y, z, txt, size, col, age, left] of LBLS) { const p = VX.project(x, y, z, 6); if (p.cz < .3 || p.cz > 70) continue; const s = Math.max(26, Math.min(220, p.k * 6 * size)) * (1 + .4 * Math.exp(-age * 8));
      c.save(); c.globalAlpha = Math.min(1, age * 5) * Math.min(1, left * 4); outlined(c, txt, p.x, p.y, s, col, { lw: s * .14, stroke: col === '#3A1E10' ? '#F2D29A' : '#140A10' }); c.restore(); }
    for (const [x, y, z, txt, age, left] of BUBS) { const p = VX.project(x, y, z, 6); if (p.cz < .3) continue; const k = Math.min(1, age * 6) * Math.min(1, left * 5), s = 50;
      c.save(); c.globalAlpha = k; c.font = `900 ${s}px ${FONT}`; const w = c.measureText(txt).width + 60, bx = Math.max(20, Math.min(1900 - w, p.x - w / 2)), by = p.y - 150;
      c.fillStyle = '#FFFFFF'; c.strokeStyle = '#140A10'; c.lineWidth = 6; c.beginPath(); c.roundRect(bx, by, w, 96, 18); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(p.x - 18, by + 94); c.lineTo(p.x, by + 130); c.lineTo(p.x + 18, by + 94); c.fill(); c.stroke(); c.fillStyle = '#FFFFFF'; c.fillRect(p.x - 15, by + 88, 30, 8);
      c.fillStyle = '#140A10'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, bx + w / 2, by + 50); c.restore(); }
  }
  function rope(x0, y0, z0, x1, y1, z1, slack = .35) { for (let i = 0; i <= 22; i++) { const u = i / 22; VX.pt(lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(u * Math.PI) * slack, lerp(z0, z1, u), .06, [150, 100, 60]); } }
  function firework(x, y, z, a) { for (const [k, off] of [[0, 0], [1, .35]]) { const b = a - off; if (b < 0 || b > 1.2) continue; for (let i = 0; i < 26; i++) { const th = i / 26 * Math.PI * 2, ph = hh(i, k) * 2 - 1, r = b * 2.2; VX.pt(x + Math.cos(th) * r * .8, y + 1 + ph * r * .7 - b * b, z + Math.sin(th) * r * .5, .07, [[255, 210, 90], [255, 120, 160], [180, 140, 255]][(i + k) % 3], true); } } }

  // ======================================================================================= V058 overlay pieces
  // a WeChat-moments style post an AI wrote: the template phrases light up red once the voice says 那股 AI 味
  function tipBanner(c, t, t0, t1, big, small) {
    if (t < t0 || t > t1) return; const a = fadeIO(t, t0, t1, .25), sl = 1 - sm(seg01(t, t0, t0 + .3));
    c.save(); c.globalAlpha = a; c.translate(0, -sl * 160); c.fillStyle = '#1E1B30'; c.fillRect(460, 60, 1000, small ? 190 : 140); c.fillStyle = '#E8A93A'; c.fillRect(460, 60, 1000, 8); c.fillRect(460, (small ? 242 : 192), 1000, 8);
    icon(c, 'bolt', 500, 96, 11); outlined(c, big, small ? 620 : 960, 130, 76, '#FFD34E', { lw: 10, shadow: false, align: small ? 'left' : 'center' }); if (small) outlined(c, small, 620, 205, 46, '#FFFFFF', { lw: 7, shadow: false, align: 'left' });
    c.restore();
  }

  // ---------------------------------------------------------------- chunk 5 overlay pieces
  function commentBox(c, t, t0, t1) {
    if (t < t0 || t > t1) return; const a = fadeIO(t, t0, t1, .2), n = Math.max(0, Math.floor((t - t0 - .3) * 10)), txt = '在这个快节奏的时代……';
    c.save(); c.globalAlpha = a; c.fillStyle = '#F7F8FA'; c.fillRect(460, 640, 1000, 110); c.strokeStyle = '#94A3B8'; c.lineWidth = 4; c.strokeRect(460, 640, 1000, 110);
    c.font = `700 40px ${FONT}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = '#9CA3AF'; c.fillText('评论区说一句：', 500, 695); c.fillStyle = '#111827'; c.fillText([...txt].slice(0, n).join(''), 790, 695);
    c.restore();
  }
  function followCard2(c, t, t0, t1) { if (t < t0 || t > t1) return; const a = fadeIO(t, t0, t1, .3); c.save(); c.globalAlpha = a; panel(c, 560, 140, 800, 220); outlined(c, '关注 问问黑哥', 960, 210, 72, '#FFD34E', { lw: 11 }); outlined(c, '把 AI 一件一件用明白', 960, 300, 46, '#FFFFFF', { lw: 7 }); c.restore(); }

  // ======================================================================================= lights, particles, the frame
  const AMBER = [1, .72, .42], CYAN = [.35, .75, 1], VIOLET = [.7, .45, 1];
  const LAMPS = [];
  function lights(t, cam) {
    for (const L of LAMPS) { if (Math.abs(L[0] - cam.x) + Math.abs(L[1] - cam.y) + Math.abs(L[2] - cam.z) > 44) continue; VX.light(L[0] + .5, L[1] + .5, L[2] + .5, L[3], L[4], L[5]); }
    VX.light(NB.x, NB.y, NB.z + 1.2, [.95, .97, 1], 5, .45);                       // the notice board's spotlight
    VX.light(LBOX.x - .5, G + 2.5, LBOX.z + 1.2, [.8, .92, 1], 4, .9);               // the light box
    VX.light(ROOM.x + 1, G + 2.5, ROOM.z + 1, CYAN, 3.5, .8);                        // the consulting screen
    VX.light(ER.x, G + 3, ER.z + 2, [.85, .95, 1], 6, .7); VX.light(LAB.x, G + 4, LAB.z + 2, [.9, .9, 1], 7, .8);
  }
  function burst(t, t0, x, y, z, col, n = 18) { const a = t - t0; if (a < 0 || a > .9) return; for (let i = 0; i < n; i++) {
    const vx = (hh(i, t0) - .5) * 4, vz = (hh(i, t0 + 1) - .5) * 4, vy = 2 + hh(i, t0 + 2) * 3;
    VX.pt(x + vx * a, y + vy * a - 9 * a * a, z + vz * a, .09 + .05 * hh(i), col.map(c => c * (.75 + .3 * hh(i, 9)))); } }
  function dust(t, cam) { for (let i = 0; i < 70; i++) {   // a few warm motes near the camera (sparse: no fine noise)
    const x = cam.x - 8 + ((hh(i, 1) * 16 + t * .25) % 16 + 16) % 16, z = cam.z - 8 + ((hh(i, 2) * 16 + .3 * Math.sin(t * .4 + i)) % 16 + 16) % 16, y = cam.y - 3 + ((hh(i, 3) * 6 + .2 * Math.sin(t + i)) % 6 + 6) % 6;
    if (VX.at(Math.floor(x), Math.floor(y), Math.floor(z))) continue; VX.pt(x, y, z, .04, [255, 214, 160], true); } }
  const shotAt = t => S.find(s => t >= s.t0 && t < s.t1) || S[S.length - 1];
  const val = (v, t) => typeof v === 'function' ? v(t) : v;
  function camera(t) {
    const s = shotAt(t), c = along(s.keys, t), kicks = s.kicks || [];
    const hit = kicks.reduce((m, [t0, a]) => Math.max(m, t >= t0 ? a * Math.exp(-(t - t0) * 7) : 0), 0);
    const f = Math.floor(t * 24), sh = hit * .06;
    c.p[0] += .03 * Math.sin(t * 1.3) + (hh(f) - .5) * sh; c.p[1] += .02 * Math.sin(t * 1.7 + 1) + (hh(f, 3) - .5) * sh;
    const L = look(c.p, c.q);
    return { x: c.p[0], y: c.p[1], z: c.p[2], yaw: L.yaw + .004 * Math.sin(t * .9), pitch: L.pitch, fov: c.fov - hit * 3, roll: .006 * Math.sin(t * .7) };
  }
  let BR = null;
  const FLASH = [[PS, '255,255,255', .2], [VOICE, '255,120,120', .25], [SCARE, '255,140,140', .25], [LOOT, '255,230,170', .25]];
  function post(c, t) {
    if (!BR) { BR = document.createElement('canvas'); BR.width = PW; BR.height = PH; }
    const bx = BR.getContext('2d'), id = bx.createImageData(PW, PH);
    for (let i = 0; i < PW * PH * 4; i += 4) { const l = BUF[i] * .3 + BUF[i + 1] * .55 + BUF[i + 2] * .15, k = clamp01((l - 150) / 90); id.data[i] = BUF[i] * k; id.data[i + 1] = BUF[i + 1] * k; id.data[i + 2] = BUF[i + 2] * k; id.data[i + 3] = 255; }
    bx.putImageData(id, 0, 0);
    c.save(); c.globalCompositeOperation = 'lighter'; c.imageSmoothingEnabled = true; c.filter = 'blur(22px)'; c.globalAlpha = .55; c.drawImage(BR, 0, 0, 1920, 1080); c.filter = 'blur(6px)'; c.globalAlpha = .25; c.drawImage(BR, 0, 0, 1920, 1080); c.restore();
    const g = c.createRadialGradient(960, 540, 420, 960, 540, 1150); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,6,14,.5)'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
    for (const [t0, col, a] of FLASH) { const k = t >= t0 ? Math.exp(-(t - t0) * 9) * a : 0; if (k > .01) { c.fillStyle = `rgba(${col},${k})`; c.fillRect(0, 0, 1920, 1080); } }
  }
  function greenGuard(c) {
    const im = c.getImageData(0, 0, 1920, 1080), d = im.data; let n = 0;
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i], g = d[i + 1], b = d[i + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b), dd = mx - mn;
      if (g !== mx || dd < 30 || mx < 45) continue;
      const h = 60 * ((b - r) / dd + 2); if (h < 80 || h > 160) continue;
      const y = r * .3 + g * .55 + b * .15; d[i] = d[i + 1] = d[i + 2] = y; n++;
    }
    if (n) c.putImageData(im, 0, 0);
  }

  const LOOP = t => {
    if (!BUILT) buildWorld();
    VX.setMip(1.5);
    TAGS.length = 0; BUBS.length = 0; LBLS.length = 0;
    const cam = camera(t), s = shotAt(t);
    VX.setDay(val(s.day ?? DUSK, t));
    VX.setMoonDir([-.7, .35, .55]);
    VX.frame(t, cam);
    if (s.pre) s.pre(t);
    lights(t, cam);
    s.act && s.act(t);
    dust(t, cam);
    const f = val(s.fog, t) || [30, 90]; VX.setFog(f[0], f[1]);
    VX.draw();
  };
  LOOP.res = [320, 180]; LOOP.px = 6; LOOP.len = DD.len;
  LOOP.overlay = (c, t) => {
    post(c, t);
    worldText(c);
    const s = shotAt(t); s.ui && s.ui(c, t);
    subtitle(c, t);
    greenGuard(c);
  };
  LOOPS.pxKanbing = LOOP;
})();
