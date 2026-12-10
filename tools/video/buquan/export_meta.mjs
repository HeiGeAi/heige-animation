#!/usr/bin/env node
// Validate BUQUAN_MISS === 0, verify shot continuity & 3D focal composition on all shots,
// and export src/pixel/scenes/buquan_sfx.js and out/video/buquan/shots.json
import puppeteer from 'puppeteer-core';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = resolve((await import('node:os')).homedir(), 'Documents/项目管理/开源项目/heige-animation');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--use-angle=metal', '--window-size=1920,1080'],
});
const page = await browser.newPage();
page.on('pageerror', e => console.error('[pageerror]', e.message));
page.on('console', m => { if (m.type() === 'error') console.error('[console.error]', m.text()); });

await page.goto(pathToFileURL(resolve(ROOT, 'pixel.html')).href + '?render', { waitUntil: 'networkidle0' });
await page.waitForFunction('window.ready === true', { timeout: 30000 });

const info = await page.evaluate(() => {
  window.LOOP = LOOPS.pxBuquan;
  window.renderAt(0.1, 'image/jpeg', 0.5);
  const rawShots = window.BUQUAN_SHOTS || [];
  const shots = rawShots.map((s, i) => {
    const tMid = +(0.5 * (s.t0 + Math.min(s.t1, (LOOPS.pxBuquan.len || 491.36) - 0.05))).toFixed(3);
    LOOPS.pxBuquan(tMid);
    let proj = null;
    if (s.focus) {
      const pChest = VX.project(s.focus[0], s.focus[1] + 1.0, s.focus[2], 4);
      const pFeet = VX.project(s.focus[0], s.focus[1], s.focus[2], 4);
      const pHead = VX.project(s.focus[0], s.focus[1] + 1.8, s.focus[2], 4);
      proj = {
        layout: s.layout || 'center',
        cx: pChest ? Math.round(pChest.x) : -1,
        cy: pChest ? Math.round(pChest.y) : -1,
        headY: pHead ? Math.round(pHead.y) : -1,
        feetY: pFeet ? Math.round(pFeet.y) : -1,
        vis: !!(pChest && pChest.vis),
      };
    }
    return {
      idx: i + 1,
      t0: +s.t0.toFixed(3),
      t1: +s.t1.toFixed(3),
      dur: +(s.t1 - s.t0).toFixed(3),
      proj,
    };
  });
  const sfx = (window.BUQUAN_SFX || [])
    .slice()
    .sort((a, b) => a[0] - b[0])
    .map(([t, name, db]) => [`@${t.toFixed(3)}`, { sfx: [name, db] }]);
  return {
    len: (typeof LOOPS !== 'undefined' ? LOOPS?.pxBuquan?.len : 0) || 0,
    miss: window.BUQUAN_MISS || [],
    wifeLoaded: !!(window.SPRITES && window.SPRITES.nvGf_cheer && window.SPRITES.nvGf_shy && window.SPRITES.nvGf_point),
    shots,
    sfx,
    imgsLoaded: Object.fromEntries(Object.entries(window.BUQUAN?.IMG || {}).map(([k, im]) => [k, `${im.naturalWidth}x${im.naturalHeight}`])),
  };
});

await browser.close();

console.log(`LEN=${info.len}s | SHOTS=${info.shots.length} | SFX=${info.sfx.length} | MISS=${info.miss.length} | WIFE_SPRITES=${info.wifeLoaded}`);
console.log('IMAGES:', info.imgsLoaded);
if (info.miss.length) {
  console.error('MISSING PHRASES:', info.miss);
  process.exit(1);
}
if (!info.wifeLoaded) {
  console.error('MISSING nvGf WIFE SPRITES!');
  process.exit(1);
}

let issues = 0, focusIssues = 0;
for (let i = 0; i < info.shots.length; i++) {
  const s = info.shots[i];
  if (s.dur <= 0.3) { console.warn(`SHORT SHOT S${s.idx}: ${s.t0}..${s.t1} (${s.dur}s)`); issues++; }
  if (i > 0) {
    const prev = info.shots[i - 1];
    if (Math.abs(s.t0 - prev.t1) > 0.05) {
      console.warn(`GAP/OVERLAP S${prev.idx}(${prev.t1}) -> S${s.idx}(${s.t0})`);
      issues++;
    }
  }
  if (s.proj) {
    const { layout, cx, cy, headY, feetY, vis } = s.proj;
    const xMin = layout === 'splitR' ? 180 : 320;
    const xMax = layout === 'splitR' ? 760 : 1600;
    if (!vis || cx < xMin || cx > xMax || headY < 100 || feetY > 920) {
      console.warn(`FOCUS OUT OF ZONE S${s.idx} [${layout}]: chest=(${cx},${cy}) headY=${headY} feetY=${feetY} vis=${vis}`);
      focusIssues++;
    }
  }
}
console.log(`Shot continuity issues: ${issues} | Focus composition issues: ${focusIssues}`);
for (const s of info.shots) {
  const pStr = s.proj ? `[${s.proj.layout.padEnd(6)} x=${String(s.proj.cx).padStart(4)} y=${String(s.proj.headY).padStart(3)}..${String(s.proj.feetY).padStart(3)}]` : '';
  console.log(`  S${String(s.idx).padStart(2, '0')}  ${s.t0.toFixed(2).padStart(6)} -> ${s.t1.toFixed(2).padStart(6)}  (${s.dur.toFixed(2).padStart(5)}s) ${pStr}`);
}

writeFileSync(resolve(ROOT, 'out/video/buquan/shots.json'), JSON.stringify(info.shots, null, 2));
writeFileSync(resolve(ROOT, 'out/video/buquan/miss.json'), JSON.stringify(info.miss, null, 2));
writeFileSync(
  resolve(ROOT, 'src/pixel/scenes/buquan_sfx.js'),
  `// generated from window.BUQUAN_SFX: sound effects for tools/video/mix.mjs\nvar BUQUAN_SFX_DIR = window.BUQUAN_SFX_DIR = ${JSON.stringify(info.sfx)};\n`
);
if (issues > 0 || focusIssues > 0) process.exit(1);
console.log('Wrote src/pixel/scenes/buquan_sfx.js and out/video/buquan/shots.json — ALL CHECKS PASSED!');
