// pixel/scenes/niuma.js: V076 「牛马才是老板最顺手的大模型」 as a 像素游戏动画 at 480 × 270, shots 1 to 15.
// The film is a 「牛马 Pro 年度发布会」: keynote beats on the launch stage cut against demos at the desk, in the boss's
// office, in the cloud and at home. Q 黑哥 plays the 牛马, DeepSeek and 豆包 come from the locked roster, the boss and the
// coworkers are new (niuma_sets.js). niuma_b.js and niuma_c.js carry on from the shared kit in window.NM_CTX; niuma_c.js
// registers the loop.
//   node render.mjs --page=pixel.html --loop=pxNiuma --clip --fps=24 --out=out/video/niuma/picture.mp4
(() => {
  if (!window.NIUMA || !window.NM_SETS) return;
  const D = NIUMA, K = pxGame(D), S = NM_SETS(K);
  // Overlay text draws above every pixel, the chapter bar along the top is only 72% opaque, and the kit sets a shot's
  // camera after the shot draws. So once the camera is known, drop the words that would land under the bar (inside its
  // top 46 screen pixels) rather than let them show through it or get cut in half. Wraps this film's own K.shot only.
  const BAR = 48;
  const underBar = ([, cy, z]) => {
    z = Math.max(1, z); const vh = PH / z, sy = clamp(cy - vh / 2, 0, PH - vh), s = 1080 / vh;
    for (let i = PX_TEXTS.length - 1; i >= 0; i--) { const T = PX_TEXTS[i], y = (T.y - sy) * s, h = (T.size || 8) * s * .6; if (y - h < BAR && y + h > 0) PX_TEXTS.splice(i, 1); }
  };
  const shot0 = K.shot;
  K.shot = (ph, draw, o = {}) => { const cf = o.cam || K.push(PW / 2, PH / 2 + 6); return shot0(ph, draw, { ...o, cam: (lt, t, d) => { const r = cf(lt, t, d); underBar(r); return r; } }); };
  const { at, since, shot, ramp, pop, over, kick, feelT, vgrad, R } = K;
  const { P, txt, glow, rbox } = S;
  const W = [480, 270];
  // a phrase time plus an offset, or null when the phrase has no time (ramp drops null keys)
  const ad = (v, d) => v == null ? null : v + d;
  const gap = (a, b) => { const x = at(a), y = at(b); return x == null || y == null ? 99 : y - x; };
  // the fx2 wrappers, timed from a phrase (phrases.mjs reads the phrase after `t, `)
  const slam = (s, t, ph, o = {}) => { const a = at(ph); if (a != null) fx2Slam(s, t - a - (o.off || 0), o); };
  const burst = (kind, t, ph, o = {}) => { const a = at(ph); if (a != null) fx2Burst(kind, t - a - (o.off || 0), o); };
  // a camera through keys [time, x, y, z]
  const cam = keys => (lt, t) => { const f = i => ramp(t, keys.map(k => [k[0], k[i]])); return [f(1), f(2), f(3)]; };
  // Q 黑哥 typing: the hands take turns popping up over the desk
  const typ = (t, f = 10) => Math.floor(t * f) % 2 ? { poseL: 'out', poseR: 'down' } : { poseL: 'down', poseR: 'out' };
  // draw, then keep only what landed inside the rectangle (a character dropping through a trapdoor, a face behind glass)
  const clipTo = (x0, y0, x1, y1, draw) => {
    const keep = BUF.slice(); draw();
    const row = PW * 4, X0 = clamp(Math.round(x0), 0, PW), X1 = clamp(Math.round(x1), 0, PW), Y0 = clamp(Math.round(y0), 0, PH), Y1 = clamp(Math.round(y1), 0, PH);
    if (Y0 > 0) BUF.set(keep.subarray(0, Y0 * row), 0);
    if (Y1 < PH) BUF.set(keep.subarray(Y1 * row), Y1 * row);
    for (let y = Y0; y < Y1; y++) { if (X0 > 0) BUF.set(keep.subarray(y * row, y * row + X0 * 4), y * row); if (X1 < PW) BUF.set(keep.subarray(y * row + X1 * 4, (y + 1) * row), y * row + X1 * 4); }
  };
  const under = (y0, draw) => clipTo(0, 0, PW, y0, draw);
  // a big red X slammed over something (k: 0..1 scale-in)
  const XS = {};
  const bigX = (cx, cy, r, k) => {
    if (k <= 0) return;
    const s = XS[r] || (XS[r] = (() => { const q = new Spr(); for (const sg of [1, -1]) q.poly([[-r - 3, -r * sg + 3 * sg], [-r + 3, -r * sg - 3 * sg], [r + 3, r * sg - 3 * sg], [r - 3, r * sg + 3 * sg]], P.red); q.shade((x, y) => y < -r * .4, [P.red], P.pink); q.outline(P.ink); return q; })());
    S.sprRot(s, cx, cy, -.05, false, 1 + (1 - k) * .9);
  };
  // the 牛马 OS desktop behind the UI demos: an indigo wallpaper with drifting light and a menu bar
  const osBg = (t, o = {}) => {
    vgrad(0, PW, 0, PH, [[0, '#1A1236'], [140, '#2A1A44'], [PH, '#3A2040']]);
    for (let i = 0; i < 5; i++) glow(60 + i * 96 + Math.sin(t * .3 + i) * 30, 90 + (i % 2) * 100 + Math.cos(t * .4 + i) * 20, 90, .1, i % 2 ? '#FF8C9A' : '#9A6AE8');
    R(0, 12, PW, 11, '#120C1E'); R(0, 23, PW, 1, '#2A2040');
    txt('牛马 OS', 24, 17.5, 5.5, P.y, { stroke: false }); txt('文件　工作群　周报', 92, 17.5, 5, P.greyl, { stroke: false });
    txt(o.clock || '电量 3%　周日 23:47', 428, 17.5, 5, P.greyl, { stroke: false });
  };
  // a laptop on a table, lid 0 (shut) .. 1 (open toward the camera); o.draw(x, y, w, h) paints the screen
  const laptop = (x, y, lid, o = {}) => {
    const w = o.w ?? 40, x0 = Math.round(x - w / 2);
    rbox(x0 - 3, y - 4, w + 6, 5, '#5A5670', P.ink); R(x0 - 2, y - 3, w + 4, 1, P.greyl);
    const h = Math.round((o.h ?? 28) * clamp(lid)); if (h < 2) return;
    rbox(x0, y - 4 - h, w, h + 1, P.shade, P.ink);
    if (h > 5) { R(x0 + 2, y - 2 - h, w - 4, h - 3, o.bg || '#F4F0E6'); if (o.draw && lid > .9) o.draw(x0 + 2, y - 2 - h, w - 4, h - 3); glow(x, y - h / 2, w * .8, .25 * lid, '#FFF1D8'); }
  };
  const CW = [[52, 0], [128, 1], [380, 2], [446, 3]];                         // coworkers clear of 黑哥's desk
  const CONF = ['#FFD34E', '#FF6A5A', '#FFF1C9', '#FF8CB0', '#C0A0FF'];      // confetti without the sky blue
  window.NM_CTX = { D, K, S, W, ad, gap, slam, burst, cam, typ, clipTo, under, bigX, osBg, laptop, CW, CONF };

  // ---------- 开场 ----------
  // 1 测了一年 AI 我才悟透: the launch stage; a year of test days flies off the big screen, 黑哥 in headphones; it clicks
  shot(null, (lt, t) => {
    const idea = since(t, '我才悟透'), n = Math.min(365, 1 + Math.floor(364 * clamp(lt / 1.05) ** 1.5));
    S.stage(t, { spot: 240, spotW: 110, scr: (x, y, w, h) => {
      vgrad(x, x + w, y, y + h, [[0, '#160F30'], [h, '#2E1E50']]);
      txt('AI 测评日历', x + w / 2, y + 12, 6, P.greyl, { stroke: false });
      const cx = x + w / 2 - 36, f = (lt * 8) % 1;
      S.calPage(cx, y + 20, 72, 64, { top: '测评第', big: n >= 365 || f >= .45 ? String(n) : '', bigSize: 22 });   // hidden while the turning page still covers it: overlay type would print through
      if (n < 365) S.calPage(cx, y + 20, 72, 64, { top: '测评第', big: String(Math.max(1, n - 1)), bigSize: 22, flip: f });
      txt('天', cx + 86, y + 62, 10, P.y);
      S.pbar(x + 46, y + h - 40, w - 92, 11, n / 365, { label: idea >= 0 ? '测评完成' : '测评中' });
    } });
    const j = idea >= 0 ? -Math.sin(clamp(idea / .35) * Math.PI) * 1.5 : 0;
    S.hq(240, 221, idea >= 0 ? feelT('idea', t, { eyes: 'spark', mouth: 'grin', poseR: 'point', poseL: 'down', emote: 'bulb', emoteK: pop(idea, .2), dy: j }) : feelT('thinking', t, { poseR: 'chin', poseL: 'down', eyes: 'narrow', lookY: -.4 }));
    S.phones(240, 221, { dy: j });
    fx2Bokeh(t, { n: 10, a: .1 });
    if (idea >= 0) {
      fx2Rays([240, 120], 0, t, { a: .26 * clamp(idea / .25), n: 16 });
      fx2Ring([240, 118], 0, idea, { r: 520, col: '255,228,160' });
      burst('star', t, '我才悟透', { at: [240, 112], n: 22, speed: 760, gravity: 300 });
      kick(idea, 2.4);
      slam('悟透', t, '我才悟透', { at: [364, 92], size: 170, off: .1, rot: -.07 });
    }
  }, { res: W, in: { type: 'cut' }, grade: 'neon', bloom: .55, cam: cam([[0, 240, 126, 1.02], [at('我才悟透'), 240, 134, 1.1], [ad(at('我才悟透'), .5), 244, 138, 1.18]]) });

  // 2 老板最顺手的大模型，压根轮不到 DeepSeek 和豆包: the two on the winners' blocks get a red X, then the trapdoors open
  shot('老板最顺手的大模型', (lt, t) => {
    const no = since(t, '压根轮不到'), dr = since(t, '和豆包');
    S.stage(t, { scr: (x, y, w, h) => {
      vgrad(x, x + w, y, y + h, [[0, '#1A1238'], [h, '#2A1A48']]);
      rbox(x + 10, y + 8, 46, 12, P.y, P.ink); txt('年度横评', x + 33, y + 14.5, 6, P.ink2, { stroke: false });
      txt('老板视角 · 大模型选购指南', x + 64, y + 14.5, 5.5, P.greyl, { stroke: false, align: 'left' });
      if (no < 0 || no > gap('压根轮不到', '和豆包') + .55) txt('老板最顺手的大模型', x + w / 2, y + 42, 15, P.white);   // the slam takes the headline's place while it is up
    } });
    const fa = dr < .2 ? 0 : (dr - .2) ** 2 * 1500, fb = dr < .32 ? 0 : (dr - .32) ** 2 * 1500;
    const face = (d, f) => no < 0 ? feelT('proud', t, { poseR: 'wave', seed: d }) : f > 0 ? feelT('scared', t, { emote: '!!', emoteK: 1 }) : feelT('surprised', t, { emote: '!', emoteK: 1, seed: d });
    under(180, () => S.mdl('deepseek', 168, 180 + fa, face(1, fa)));
    under(190, () => S.mdl('doubao', 312, 190 + fb, face(2, fb)));
    S.podium(168, 180, 72, 40, 1); S.podium(312, 190, 72, 30, 2);
    if (dr >= .16) { R(146, 180, 44, 2, '#05030A'); R(290, 190, 44, 2, '#05030A'); }
    txt('DeepSeek', 166, 227, 5.5, P.greyl, { stroke: false }); txt('豆包', 310, 227, 5.5, P.greyl, { stroke: false });
    if (no >= 0 && dr < .2) { bigX(168, 132, 26, pop(no, .18)); bigX(312, 146, 26, pop(no - .12, .18)); }
    fx2Bokeh(t, { n: 8, a: .1 });
    slam('压根轮不到', t, '压根轮不到', { pal: 'red', at: [240, 64], size: 120, out: gap('压根轮不到', '和豆包') + .2 });
    kick(no, 3); kick(dr - .2, 2.5);
    burst('dust', t, '和豆包', { off: .22, at: [168, 182], n: 12, speed: 320, gravity: -60, life: .8 });
    burst('dust', t, '和豆包', { off: .34, at: [312, 192], n: 12, speed: 320, gravity: -60, life: .8, seed: 4 });
  }, { res: W, in: { type: 'slide', dur: .3 }, grade: 'neon', bloom: .5, cam: cam([[at('老板最顺手的大模型'), 196, 140, 1.12], [at('压根轮不到'), 240, 138, 1.1], [ad(at('和豆包'), .7), 256, 146, 1.16]]) });

  // 3 真正好使的，还得是工位上的牛马: a whip into the rainy office, lightning, a spotlight finds 黑哥 typing like mad
  shot('真正好使的', (lt, t) => {
    const hit = since(t, '还得是工位上的牛马');
    S.office(t, { flash: hit >= 0 && hit < .3 ? 1 - hit / .3 : 0, coworkers: CW });
    if (hit >= 0) pxFx({ type: 'spot', x: 240, y0: -6, y1: 226, w0: 12, w1: 120 * clamp(hit / .2), a: .34, col: '#FFE9B8' });
    S.hq(240, 222, feelT(hit >= 0 ? 'determined' : 'neutral', t, { ...typ(t, hit >= 0 ? 14 : 8), eyes: hit >= 0 ? 'determined' : 'narrow', lookY: .5 }));
    S.myDesk(240, t, { typing: true, cups: 3 });
    if (hit >= 0) {
      fx2Stream('spark', t, { at: [232, 184], w: 520, h: 360, n: 22 });
      slam('工位上的牛马', t, '还得是工位上的牛马', { y: 236, size: 136, off: .25 });
      kick(hit - .25, 2);
    }
  }, { res: W, in: { type: 'whip', dur: .32 }, grade: 'night', bloom: .5, cam: cam([[at('真正好使的'), 240, 146, 1.0], [at('还得是工位上的牛马'), 240, 156, 1.14], [ad(at('还得是工位上的牛马'), 1.4), 240, 162, 1.26]]) });

  // 4 没错，说的就是我，还有屏幕前的你: a thumb at himself, then a point right down the lens as the camera rushes in
  shot('没错', (lt, t) => {
    const me = since(t, '说的就是我'), you = since(t, '还有屏幕前的你');
    S.office(t, { coworkers: CW });
    S.hq(240, 222, you >= 0 ? feelT('excited', t, { poseR: 'point', poseL: 'down', eyes: 'shine', mouth: 'grin', dy: -over(you / .25) * .5 }) : feelT('proud', t, { poseR: me >= 0 ? 'chin' : 'down', poseL: 'down', mouth: 'smirk' }));
    S.myDesk(240, t, { cups: 3, plate: false });
    fx2Speed(960, 470, t, you >= 0 ? clamp(you / .2) : 0);
    slam('就是我', t, '说的就是我', { at: [150, 88], size: 120, out: gap('说的就是我', '还有屏幕前的你') });
    slam('屏幕前的你', t, '还有屏幕前的你', { y: 820, size: 130, pal: 'pink', off: .1 });
    kick(you - .1, 2);
  }, { res: W, in: { type: 'cut' }, grade: 'warm', bloom: .45, cam: cam([[at('没错'), 240, 160, 1.12], [at('说的就是我'), 232, 152, 1.3], [at('还有屏幕前的你'), 236, 150, 1.34], [ad(at('还有屏幕前的你'), .3), 244, 148, 2.0]]) });

  // ---------- 为啥是牛马 ----------
  // 5 你看老板嘴上天天喊拥抱 AI: under the 全面拥抱AI banner the boss throws his arms round a glowing AI globe; the camera
  // drifts with the banner in view, then punches in on the hug and the banner leaves the frame
  shot('你看老板嘴上天天喊拥抱', (lt, t) => {
    const hug = since(t, '拥抱'), k = clamp(hug / .3);
    S.bossRoom(t, { banner: '全面拥抱AI' });
    const bx = ramp(t, [[at('你看老板嘴上天天喊拥抱'), 214], [at('拥抱'), 262]]);
    const gx = lerp(330, bx + 2, ease(k)), gy = lerp(150, 188, ease(k));
    if (hug < 0) S.holo(gx, gy, 24, t);
    S.boss(bx, 224, { t, mood: hug >= 0 ? 'love' : 'happy', eyes: hug >= 0 ? 'heart' : undefined, poseL: hug >= 0 ? ['out', 'hug', k] : 'out', poseR: hug >= 0 ? ['out', 'hug', k] : 'out', dy: hug < 0 ? -Math.abs(Math.sin(t * 9)) * 2 : 0, blush: hug >= 0 });
    if (hug >= 0) {
      S.holo(gx, gy, 24, t, { base: false });
      fx2Stream('heart', t, { at: [272, 150], w: 420, h: 520, n: 12 });
      slam('拥抱AI', t, '拥抱', { at: [150, 80], size: 120, pal: 'pink', off: .1 });
      burst('heart', t, '拥抱', { at: [264, 170], n: 18, speed: 600, gravity: 200, off: .2 });
    }
  }, { res: W, in: { type: 'iris', dur: .45, x: 1180, y: 560 }, grade: 'warm', bloom: .5, cam: cam([[at('你看老板嘴上天天喊拥抱'), 246, 134, 1.05], [ad(at('拥抱'), -.1), 262, 134, 1.08], [ad(at('拥抱'), .4), 272, 150, 1.2]]) });

  // 6 为什么转头还是紧抓着活人不放: he lets the globe go, spins round and hauls 黑哥 up by the collar; the AI is left alone.
  // The banner hangs in view while he turns, the grab punches in and pushes it out of the top
  shot('为什么转头还是紧抓着活人不放', (lt, t) => {
    const grab = since(t, '紧抓着活人不放'), turn = lt > .45, lift = grab >= 0 ? over(grab / .3) * 3 : 0;
    S.bossRoom(t, { banner: '全面拥抱AI' });
    S.holo(386, 150, 24, t, { a: ramp(t, [[at('为什么转头还是紧抓着活人不放'), 1], [at('紧抓着活人不放'), .45]]) });
    if (turn) txt('？', 408, 112, 12, P.violetl);
    S.hq(196, 222, feelT(grab >= 0 ? 'scared' : 'neutral', t, { dy: -lift, poseL: grab >= 0 ? 'out' : 'down', poseR: grab >= 0 ? 'out' : 'down', emote: grab >= 0 ? '!' : undefined, emoteK: 1 }));
    S.boss(ramp(t, [[at('为什么转头还是紧抓着活人不放'), 300], [ad(at('为什么转头还是紧抓着活人不放'), .6), 262]]), 224, { t, flip: turn, mood: grab >= 0 ? 'happy' : 'smug', poseR: grab >= 0 ? 'grab' : turn ? 'out' : 'hip', poseL: 'hip' });
    if (grab >= 0) { slam('活人', t, '紧抓着活人不放', { at: [110, 76], size: 150, pal: 'red' }); kick(grab, 2.5); burst('dust', t, '紧抓着活人不放', { at: [196, 222], n: 10, speed: 260, life: .7 }); }
  }, { res: W, in: { type: 'cut' }, grade: 'warm', bloom: .45, cam: cam([[at('为什么转头还是紧抓着活人不放'), 330, 134, 1.12], [ad(at('为什么转头还是紧抓着活人不放'), .55), 232, 134, 1.12], [at('紧抓着活人不放'), 226, 150, 1.22]]) });

  // 7 因为真 AI 充钱才能跑，问急了还报错罢工: in the cloud DeepSeek runs only while coins drop in; 豆包 drowns in question marks
  shot('因为真', (lt, t) => {
    const pay = since(t, '充钱才能跑'), ask = since(t, '问急了还报错罢工'), broke = pay >= .6, jam = ask >= .7;
    S.cloudRoom(t);
    S.podBase(150, 204, t, { dead: broke }); S.podBase(330, 204, t, { dead: jam });
    S.mdl('deepseek', 150, 204, broke ? feelT('ko', t, { eyes: 'x', emote: 'sweat', emoteK: 1, sq: .12 }) : feelT('determined', t, { dy: pay >= 0 ? -Math.abs(Math.sin(t * 12)) * .75 : 0, poseL: 'out', poseR: 'out' }));
    if (pay >= 0) for (let i = 0; i < 4; i++) { const c = pay - i * .12; if (c > 0 && c < .26) S.coin(196, lerp(70, 190, c / .26), t + i, 1.2); }
    rbox(186, 186, 22, 14, P.indigo2, P.gold); R(191, 190, 12, 2, '#05030A'); txt('投币', 197, 196, 4.5, P.yl, { stroke: false });
    const qs = ask >= 0 ? Math.min(14, Math.floor(ask / .06)) : 0;
    for (let i = 0; i < qs; i++) { const age = ask - i * .06, x = 330 + (hash(i + 3) - .5) * 70, y = lerp(60, 112 + hash(i + 5) * 70, clamp(age / .25)); txt('？', x, y, 9 + hash(i) * 6, i % 2 ? P.y : P.pink); }
    S.mdl('doubao', 330, 204, jam ? feelT('dizzy', t, { eyes: 'swirl', emote: 'steam', emoteK: 1 }) : ask >= 0 ? feelT('nervous', t, { emote: 'sweat', emoteK: 1 }) : feelT('neutral', t));
    S.podGlass(150, 204, t, { status: broke ? '余额不足 · 停机' : '运行中 · 计费', dead: broke });
    S.podGlass(330, 204, t, { status: jam ? '服务繁忙 · 罢工' : '在线', dead: jam });
    txt('DeepSeek', 150, 88, 6, P.greyl, { stroke: false }); txt('豆包', 330, 88, 6, P.greyl, { stroke: false });
    S.cloudFront(t);
    if (jam) fx2Burst('dust', ask - .7, { at: [330, 120], n: 18, speed: 240, gravity: -220, col: '#8C88A6', life: 1.4 });
    slam('余额不足', t, '充钱才能跑', { off: .6, at: [150, 72], size: 110, pal: 'red', out: gap('充钱才能跑', '问急了还报错罢工') - .6 });   // gone as the camera pans to 豆包
    slam('报错罢工', t, '问急了还报错罢工', { off: .7, at: [330, 72], size: 110, pal: 'red' });
    kick(pay - .6, 2); kick(ask - .7, 2.5);
  }, { res: W, in: { type: 'glitch', dur: .35 }, grade: 'neon', bloom: .55, cam: cam([[at('因为真'), 170, 148, 1.22], [at('充钱才能跑'), 160, 148, 1.28], [ad(at('问急了还报错罢工'), -.1), 160, 148, 1.28], [ad(at('问急了还报错罢工'), .35), 320, 148, 1.28]]) });   // cy 148 keeps the pod status plates above the subtitles

  // 8 哪他妈有我们牛马省心: back at the desk 黑哥 just keeps shipping; five stars land, 省心 in gold
  shot('哪他妈有我们牛马省心', (lt, t) => {
    const ok = since(t, '省心');
    S.office(t, { coworkers: CW });
    S.hq(240, 222, feelT('cool', t, { ...typ(t, 9), eyes: 'shades', mouth: 'smirk' }));
    S.myDesk(240, t, { typing: true, cups: 3 });
    for (let i = 0; i < 5; i++) { const k = over((lt - .2 - i * .1) / .25); if (k > 0) S.star5(176 + i * 32, 60 - (1 - Math.min(1, k)) * 20, 10 * Math.max(.3, k)); }
    slam('省心', t, '省心', { y: 800, size: 170 });
    burst('confetti', t, '省心', { y: 320, n: 50, speed: 1000, cols: CONF });
    kick(ok, 1.5);
  }, { res: W, in: { type: 'flash', dur: .3 }, grade: 'gold', bloom: .5, cam: K.push(240, 150, 1.06, 1.16) });

  // ---------- 随叫随到 ----------
  // 9 置顶的工作群就是现成的接口: the pinned work chat is the API; a cable snakes out of the phone into 黑哥's hand
  shot('置顶的工作群就是现成的接口', (lt, t) => {
    const plug = since(t, '就是现成的接口'), k = clamp(plug / .5);
    osBg(t);
    S.phone(64, 34, 118, 206, { draw: (x, y, w, h) => {
      R(x, y, w, 18, '#EDE6D6'); rbox(x + 4, y + 4, 18, 11, P.y, P.ink); txt('置顶', x + 13, y + 10, 5, P.ink2, { stroke: false });
      txt('项目冲刺群（38）', x + 26, y + 10, 5.2, P.ink2, { stroke: false, align: 'left' });
      [['明早要方案'], ['周报呢'], ['这个再改改'], ['在吗']].forEach(([s], i) => { if (lt < .1 + i * .16) return; const my = y + 28 + i * 34; S.avatar(x + 4, my, 18, '老板'); S.say(s, x + 28, my + 9, { size: 6.5 }); });
    } });
    S.hq(356, 230, feelT(k >= 1 ? 'excited' : 'neutral', t, { eyes: k >= 1 ? 'spark' : 'normal', poseL: 'out', poseR: 'down', lookX: -.6 }));
    if (plug >= 0) S.cable(124, 244, 332, 186, t, { k, sag: 26 });
    if (k >= 1) { rbox(300, 86, 112, 18, P.y, P.ink); txt('接口已连接', 356, 95.5, 7, P.ink2, { stroke: false }); }
    burst('spark', t, '就是现成的接口', { off: .5, at: [332, 186], n: 26, speed: 700 });
    slam('现成的接口', t, '就是现成的接口', { at: [272, 54], size: 120, off: .45 });
    fx2Bokeh(t, { n: 8, a: .1 });
  }, { res: W, in: { type: 'zoom', dur: .4 }, grade: 'neon', bloom: .5, cam: K.push(240, 140, 1.04, 1.14) });

  // 10 老板半夜发俩字“在吗”: 23:47; the phone on the blanket lights up and buzzes, 黑哥 sits bolt upright
  shot('老板半夜发俩字', (lt, t) => {
    const ping = since(t, '在吗'), up = ping >= 0 ? over(ping / .3) : 0;
    S.bedroom(t);
    S.hq(318, 238, ping >= 0 ? feelT('surprised', t, { dy: -up * 3, eyes: 'wide', mouth: 'O', emote: '!!', emoteK: 1, poseL: 'down', poseR: 'down' }) : feelT('sleepy', t, { eyes: 'closed', mouth: 'flat', emote: 'zzz', emoteK: 1 }));
    S.bedFront(t, { still: ping >= 0 });
    const jit = ping >= 0 && ping < 1.2 ? Math.round(Math.sin(t * 60)) : 0;
    rbox(372 + jit, 184, 24, 11, P.shade, P.ink); R(374 + jit, 186, 20, 7, ping >= 0 ? P.paper : '#1A1426');
    if (ping >= 0) {
      glow(384, 186, 34, .55, '#FFF1D8');
      S.bubble(352, 150, 46, 20, { text: '在吗', tail: [382, 182], size: 8 });
      fx2Ring([384, 189], 0, ping, { r: 320, col: '255,240,210' }); fx2Ring([384, 189], 0, ping - .3, { r: 320, col: '255,240,210' });
      slam('在吗', t, '在吗', { at: [196, 92], size: 200, pal: 'cream' });
      kick(ping, 2);
    }
  }, { res: W, in: { type: 'dissolve', dur: .4 }, grade: 'night', bloom: .55, cam: cam([[at('老板半夜发俩字'), 300, 160, 1.15], [at('在吗'), 310, 158, 1.25], [ad(at('在吗'), .4), 300, 150, 1.32]]) });

  // 11 随时调用任意一台牛马: one window lights up; pull back and the whole block follows, someone sitting up in every one
  shot('随时调用任意一台牛马', (lt, t) => {
    const go = since(t, '随时调用任意一台牛马');
    S.building(t, { lit: go - .05, first: [4, 6], rate: .11 });
    slam('任意一台', t, '任意一台牛马', { y: 840, size: 120 });
    if (go > .1) fx2Rays([253, 167], 0, t, { a: .12, col: [255, 214, 140] });
  }, { res: W, in: { type: 'cut' }, grade: 'night', bloom: .6, cam: cam([[at('随时调用任意一台牛马'), 253, 166, 2.6], [ad(at('随时调用任意一台牛马'), .35), 253, 166, 2.4], [ad(at('任意一台牛马'), .25), 240, 128, 1.0]]) });

  // 12 周一到周五塞工位上本地部署: a giant hand stuffs 黑哥 into his cubicle like a server into a rack; 本地部署, Mon to Fri
  shot('周一到周五塞工位上本地部署', (lt, t) => {
    const dep = since(t, '本地部署'), push = clamp(lt / .75), fy = lerp(140, 222, ease(push));
    S.office(t, { coworkers: [[60, 0], [420, 3]] });
    const rx = 168, ry = 56, rw = 144, rh = 168;
    rbox(rx - 6, ry - 6, rw + 12, rh + 8, '#2A2238', P.ink); R(rx, ry, rw, rh, '#120E1E');
    for (let y = ry + 8; y < ry + rh - 4; y += 14) { R(rx + 3, y, 4, 1, P.greyd); R(rx + rw - 7, y, 4, 1, P.greyd); }
    for (let i = 0; i < 6; i++) pset(rx + rw - 12, ry + 14 + i * 22, Math.floor(t * 5 + i) % 3 ? P.y : P.red);
    glow(240, 150, 70, .18, '#9A6AE8');
    S.hq(240, fy, feelT(push < 1 ? 'dizzy' : 'nervous', t, { eyes: push < 1 ? 'squeeze' : 'normal', sq: push < 1 ? .15 : 0, poseL: 'down', poseR: 'down' }));
    R(rx, 196, rw, 28, P.woodl); R(rx, 196, rw, 1, '#B07A50'); R(rx, 199, rw, 25, P.wood);
    R(rx - 6, ry - 6, 6, rh + 8, '#3A3050'); R(rx + rw, ry - 6, 6, rh + 8, '#2A2240');
    const hy = lt < .85 ? fy - 108 : fy - 108 - (lt - .85) * 400;
    S.bigHand(240, hy, { grip: lt < .85 });
    const k = over(dep / .25);
    if (dep >= 0) { rbox(196, 34, 88, 18, P.y, P.ink); txt('本地部署', 240, 43.5, 9 * Math.max(.4, k), P.ink2, { stroke: false }); }
    ['周一', '周二', '周三', '周四', '周五'].forEach((d, i) => { const on = lt > .15 + i * .14; rbox(104, 66 + i * 26, 40, 18, on ? P.y : P.indigo2, P.ink); txt(d, 124, 75.5 + i * 26, 6.5, on ? P.ink2 : P.grey, { stroke: false }); });
    rbox(336, 66, 64, 18, '#1A1426', P.greyd); txt('周末 · 待定', 368, 75.5, 5.5, P.grey, { stroke: false });
    if (push >= 1 && lt < 1) { kick(lt - .75, 2.5); fx2Ring([240, 214], 0, lt - .75, { r: 400, flat: .4 }); }
    slam('本地部署', t, '本地部署', { at: [384, 132], size: 110 });
  }, { res: W, in: { type: 'slide', dur: .3 }, grade: 'night', bloom: .5, cam: K.push(240, 140, 1.04, 1.14) });

  // 13 周末两天自动切换远程云电脑模式: Saturday on the sofa; the laptop opens on its own, a cloud and a signal over his head
  shot('周末两天自动切换远程云电脑模式', (lt, t) => {
    const sw = since(t, '远程云电脑模式'), lid = clamp((lt - .35) / .35), k = clamp(sw / .25);
    S.home(t, { calText: false });
    S.hq(262, 236, sw >= 0 ? feelT('determined', t, { eyes: 'spark', ...typ(t, 12), lookX: .7 }) : feelT('relieved', t, { eyes: 'happy', mouth: 'smile', poseL: 'down', poseR: 'down' }));
    R(236, 214, 176, 6, P.woodl); R(236, 214, 176, 1, '#B07A50'); R(244, 220, 4, 18, P.woodd); R(400, 220, 4, 18, P.woodd);
    laptop(338, 214, lid, { draw: (x, y, w, h) => { R(x, y, w, 4, P.y); txt('远程桌面', x + w / 2, y + h / 2 + 2, 5, P.ink2, { stroke: false }); } });
    if (sw >= 0) {
      const cy = 112 - (1 - over(sw / .3)) * 10;
      for (const [dx, dy, r] of [[-8, 2, 7], [0, -2, 9], [9, 2, 7]]) pellipse(262 + dx, cy + dy, r + 1, r * .7 + 1, P.ink);
      for (const [dx, dy, r] of [[-8, 2, 7], [0, -2, 9], [9, 2, 7]]) pellipse(262 + dx, cy + dy, r, r * .7, '#E8E4FF');
      S.signal(282, cy - 6, t);
    }
    const [bx, by] = S.win(66, 40, 156, 72, '模式切换');
    txt('本地部署', bx + 36, by + 14, 6, P.grey, { stroke: false }); S.toggle(bx + 120, by + 14, 1 - k);
    txt('远程云电脑', bx + 40, by + 40, 6.5, k > .5 ? P.ink2 : P.grey, { stroke: false }); S.toggle(bx + 120, by + 40, k);
    slam('远程云电脑', t, '远程云电脑模式', { y: 820, size: 120 });
    if (sw >= 0) fx2Ring([262, 112], 0, sw, { r: 360, col: '255,232,180' });
  }, { res: W, in: { type: 'pixelate', dur: .45 }, grade: 'warm', bloom: .45, cam: K.push(262, 150, 1.04, 1.16) });

  // 14 随时在线索命，哦不对，是随时待命: his own reply glitches; 索M is struck out in red, 随时待命 snaps in, he stands to attention
  shot('随时在线索命', (lt, t) => {
    const oops = since(t, '哦不对'), fix = since(t, '是随时待命');
    S.home(t, { calText: false }); pxFx({ type: 'tint', col: '#140A20', a: .5 });
    const [bx, by, bw] = S.win(60, 36, 330, 124, '项目冲刺群（38）');
    S.avatar(bx + 8, by + 6, 20, '老板'); S.say('在吗', bx + 34, by + 16, { size: 7 });
    const g = oops >= 0 && oops < .4 ? Math.round((hash(Math.floor(t * 30)) - .5) * 8) : 0;
    S.avatar(bx + bw - 28, by + 36, 20, '牛马', P.y, P.ink2);
    const [rx0, ry0, rw0, rh0] = S.say('在的老板，随时在线索M', bx + bw - 34 + g, by + 46, { right: true, size: 7 });
    if (oops >= 0) { const k = clamp((oops - .08) / .25); R(rx0 + 3, ry0 + Math.round(rh0 / 2), Math.round((rw0 - 6) * k), 2, P.red); }
    if (fix >= 0) { S.avatar(bx + bw - 28, by + 72, 20, '牛马', P.y, P.ink2); S.say('随时待命！', bx + bw - 34, by + 84, { right: true, size: 9 * Math.max(.4, over(fix / .25)) }); }
    S.hq(410, 236, fix >= 0 ? feelT('determined', t, { poseR: 'point', poseL: 'down', dy: -over(fix / .2) * .5 }) : oops >= 0 ? feelT('nervous', t, { emote: 'sweat', emoteK: 1 }) : feelT('happy', t, { poseR: 'wave' }));
    if (oops >= 0 && oops < .3) fx2Hit(.9);
    slam('哦不对', t, '哦不对', { pal: 'red', at: [170, 196], size: 110, out: gap('哦不对', '是随时待命') });
    slam('随时待命', t, '是随时待命', { at: [200, 196], size: 130 });
  }, { res: W, in: { type: 'glitch', dur: .35 }, grade: 'dream', bloom: .45, cam: K.push(250, 132, 1.04, 1.14) });

  // ---------- 出厂预训练 ----------
  // 15 连他妈预训练经费都替公司省了: the big screen shows the 预训练经费, ¥10亿 is struck out to ¥0, the boss laughs, coins rain
  shot('连他妈预训练经费都替公司省了', (lt, t) => {
    const save = since(t, '都替公司省了');
    S.stage(t, { spot: 118, scr: (x, y, w, h) => {
      vgrad(x, x + w, y, y + h, [[0, '#160F30'], [h, '#2E1E50']]);
      txt('预训练经费', x + w / 2, y + 22, 12, P.greyl);
      txt('¥10亿', x + w / 2, y + 62, 26, save >= 0 ? P.grey : P.y);
      if (save >= 0) R(x + w / 2 - 66, y + 61, Math.round(132 * clamp((save - .05) / .22)), 4, P.red);
      if (save > .35) txt('¥0', x + w / 2, y + 102, 24 * Math.max(.3, over((save - .35) / .25)), P.y);
    } });
    S.hq(118, 220, feelT('smug', t, { poseR: 'point', poseL: 'down' }));
    S.boss(388, 224, { t, mood: save >= .35 ? 'laugh' : 'smug', poseL: save >= .35 ? 'up' : 'hip', poseR: save >= .35 ? 'up' : 'hip', dy: save >= .35 ? -Math.abs(Math.sin(t * 10)) * 3 : 0 });
    if (save > .35) fx2Stream('coin', t, { n: 24 });
    burst('coin', t, '都替公司省了', { off: .35, at: [240, 100], n: 30, speed: 900 });
    slam('经费 ¥0', t, '都替公司省了', { off: .35, y: 790, size: 120 });
    fx2Bokeh(t, { n: 8, a: .1 });
  }, { res: W, in: { type: 'wipe', dur: .4 }, grade: 'neon', bloom: .5, cam: K.push(240, 130, 1.02, 1.12) });
})();
