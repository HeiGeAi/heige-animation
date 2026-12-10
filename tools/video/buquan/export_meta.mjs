#!/usr/bin/env node
// Validate BUQUAN_MISS === 0, verify shot continuity, export src/pixel/scenes/buquan_sfx.js and out/video/buquan/shots.json
import puppeteer from 'puppeteer-core';
import { writeFileSync, existsSync } from 'node:fs';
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
  const shots = (window.BUQUAN_SHOTS || []).map((s, i) => ({
    idx: i + 1,
    t0: +s.t0.toFixed(3),
    t1: +s.t1.toFixed(3),
    dur: +(s.t1 - s.t0).toFixed(3),
  }));
  const sfx = (window.BUQUAN_SFX || [])
    .slice()
    .sort((a, b) => a[0] - b[0])
    .map(([t, name, db]) => [`@${t.toFixed(3)}`, { sfx: [name, db] }]);
  return {
    len: (typeof LOOPS !== 'undefined' ? LOOPS?.pxBuquan?.len : 0) || 0,
    miss: window.BUQUAN_MISS || [],
    shots,
    sfx,
    imgsLoaded: Object.fromEntries(Object.entries(window.BUQUAN?.IMG || {}).map(([k, im]) => [k, `${im.naturalWidth}x${im.naturalHeight}`])),
  };
});

await browser.close();

console.log(`LEN=${info.len}s | SHOTS=${info.shots.length} | SFX=${info.sfx.length} | MISS=${info.miss.length}`);
console.log('IMAGES:', info.imgsLoaded);
if (info.miss.length) {
  console.error('MISSING PHRASES:', info.miss);
  process.exit(1);
}

// Check gaps/overlaps
let issues = 0;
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
}
console.log(`Shot continuity issues: ${issues}`);
for (const s of info.shots) {
  console.log(`  S${String(s.idx).padStart(2, '0')}  ${s.t0.toFixed(2).padStart(6)} -> ${s.t1.toFixed(2).padStart(6)}  (${s.dur.toFixed(2)}s)`);
}

writeFileSync(resolve(ROOT, 'out/video/buquan/shots.json'), JSON.stringify(info.shots, null, 2));
writeFileSync(resolve(ROOT, 'out/video/buquan/miss.json'), JSON.stringify(info.miss, null, 2));
writeFileSync(
  resolve(ROOT, 'src/pixel/scenes/buquan_sfx.js'),
  `// generated from window.BUQUAN_SFX: sound effects for tools/video/mix.mjs\nvar BUQUAN_SFX_DIR = window.BUQUAN_SFX_DIR = ${JSON.stringify(info.sfx)};\n`
);
console.log('Wrote src/pixel/scenes/buquan_sfx.js and out/video/buquan/shots.json');
