#!/usr/bin/env node
// Validate BUQUAN_MISS === 0, verify shot continuity & 3-phase (start/mid/late) tight sprite/prop/voxel-depth/2D-panel
// focal composition on 100% of shots, and export src/pixel/scenes/buquan_sfx.js and out/video/buquan/shots.json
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

  const bboxCache = new WeakMap();
  function tightBounds(img) {
    if (!img || !img.d) return { uMin: 0, vMin: 0, uMax: 10, vMax: 10 };
    if (bboxCache.has(img)) return bboxCache.get(img);
    let uMin = img.w, vMin = img.h, uMax = 0, vMax = 0, hit = false;
    for (let v = 0; v < img.h; v++) {
      for (let u = 0; u < img.w; u++) {
        if (img.d[(v * img.w + u) * 4 + 3] > 0) {
          if (u < uMin) uMin = u;
          if (u > uMax) uMax = u;
          if (v < vMin) vMin = v;
          if (v > vMax) vMax = v;
          hit = true;
        }
      }
    }
    const res = hit ? { uMin, vMin, uMax, vMax } : { uMin: 0, vMin: 0, uMax: img.w - 1, vMax: img.h - 1 };
    bboxCache.set(img, res);
    return res;
  }

  let capturedSprites = [];
  const origSprite = VX.sprite;
  VX.sprite = (img, x, y, z, o = {}) => {
    capturedSprites.push({ img, x, y, z, k: o.k ?? (1.75 / 87) });
    return origSprite(img, x, y, z, o);
  };

  const uiCanvas = document.createElement('canvas');
  uiCanvas.width = 1920; uiCanvas.height = 1080;
  const uiCtx = uiCanvas.getContext('2d');

  const rawShots = window.BUQUAN_SHOTS || [];
  const maxLen = (LOOPS.pxBuquan.len || 491.363) - 0.04;
  const auditErrors = [];

  const shots = rawShots.map((s, i) => {
    const idx = i + 1;
    const layout = s.layout || 'center';
    const tEnd = Math.min(s.t1, maxLen);
    const dur = Math.max(0.05, tEnd - s.t0);
    const samples = [
      ['start', +(s.t0 + Math.min(0.28, dur * 0.2)).toFixed(3)],
      ['mid',   +(s.t0 + dur * 0.5).toFixed(3)],
      ['late',  +(s.t0 + dur * 0.82).toFixed(3)],
    ];

    let midSummary = null;
    for (const [phase, ts] of samples) {
      capturedSprites = [];
      LOOPS.pxBuquan(ts);
      uiCtx.clearRect(0, 0, 1920, 1080);
      if (LOOPS.pxBuquan.overlay) LOOPS.pxBuquan.overlay(uiCtx, ts);

      const zones = (window.BUQUAN_HUD_ZONES || []).filter(z => z.kind === 'card' || z.kind === 'stamp');
      const cardZones = zones.filter(z => z.kind === 'card');
      const stampZones = zones.filter(z => z.kind === 'stamp');

      const chars = [], props = [];
      for (const sp of capturedSprites) {
        const p = VX.project(sp.x, sp.y, sp.z, 4);
        const tb = tightBounds(sp.img);
        const sc = sp.k * p.k * 4;
        const x0 = Math.round(p.x - (sp.img.ox - tb.uMin) * sc);
        const x1 = Math.round(p.x + (tb.uMax + 1 - sp.img.ox) * sc);
        const y0 = Math.round(p.y - (sp.img.oy - tb.vMin) * sc);
        const y1 = Math.round(p.y + (tb.vMax + 1 - sp.img.oy) * sc);
        const isProp = sp.img && sp.img.h < 100;
        if (isProp) {
          props.push({ x0, y0, x1, y1, cz: p.cz });
        } else {
          const pHead = VX.project(sp.x, sp.y + 1.35, sp.z, 4);
          const pWaist = VX.project(sp.x, sp.y + 0.75, sp.z, 4);
          chars.push({
            x0, y0, x1, y1,
            cx: Math.round((x0 + x1) / 2),
            cy: Math.round((y0 + y1) / 2),
            headVis: !!(pHead && pHead.vis),
            waistVis: !!(pWaist && pWaist.vis),
          });
        }
      }

      if (phase === 'mid') {
        const c0 = chars[0];
        midSummary = {
          layout,
          charCount: chars.length,
          propCount: props.length,
          cx: c0 ? c0.cx : -1,
          cy: c0 ? c0.cy : -1,
          headY: c0 ? c0.y0 : -1,
          feetY: c0 ? c0.y1 : -1,
          vis: c0 ? (c0.headVis && c0.waistVis) : (layout === 'banner'),
        };
      }

      if (layout !== 'banner' && chars.length === 0) {
        auditErrors.push(`S${idx}@${phase}(${ts}s) [${layout}]: ZERO CHARACTERS RENDERED`);
      }

      chars.forEach((ch, ci) => {
        if (!ch.headVis || !ch.waistVis) {
          auditErrors.push(`S${idx}@${phase}(${ts}s) [${layout}] char#${ci}: VOXEL OCCLUDED (headVis=${ch.headVis}, waistVis=${ch.waistVis}, box=[${ch.x0},${ch.y0}..${ch.x1},${ch.y1}])`);
        }
        if (ch.x0 < 16 || ch.x1 > 1904) {
          auditErrors.push(`S${idx}@${phase}(${ts}s) [${layout}] char#${ci}: HORIZONTAL CLIP [${ch.x0}..${ch.x1}]`);
        }
        if (ch.y0 < 82 || ch.y1 > 940) {
          auditErrors.push(`S${idx}@${phase}(${ts}s) [${layout}] char#${ci}: VERTICAL CLIP/BAR COLLISION [${ch.y0}..${ch.y1}]`);
        }
        if (layout === 'splitR') {
          for (const cz of cardZones) {
            if (ch.x1 > cz.x0 + 18) {
              auditErrors.push(`S${idx}@${phase}(${ts}s) [splitR] char#${ci}: OVERLAPS RIGHT CARD (char.x1=${ch.x1} > card.x0=${Math.round(cz.x0)})`);
            }
          }
        } else if (layout === 'splitL') {
          for (const cz of cardZones) {
            if (ch.x0 < cz.x1 - 18) {
              auditErrors.push(`S${idx}@${phase}(${ts}s) [splitL] char#${ci}: OVERLAPS LEFT CARD (char.x0=${ch.x0} < card.x1=${Math.round(cz.x1)})`);
            }
          }
        }
        for (const sz of stampZones) {
          if (ch.x0 < sz.x1 && ch.x1 > sz.x0 && ch.y0 < sz.y1 && ch.y1 > sz.y0) {
            auditErrors.push(`S${idx}@${phase}(${ts}s) [${layout}] char#${ci}: STAMP COVERS CHARACTER`);
          }
        }
      });

      const sortedChars = chars.slice().sort((a, b) => a.x0 - b.x0);
      for (let ci = 1; ci < sortedChars.length; ci++) {
        const ov = sortedChars[ci - 1].x1 - sortedChars[ci].x0;
        if (ov > 36) {
          auditErrors.push(`S${idx}@${phase}(${ts}s) [${layout}]: CHARACTERS CROWD/OVERLAP (${ov}px)`);
        }
      }

      props.forEach((pr, pi) => {
        if (pr.x0 < 16 || pr.x1 > 1904) {
          auditErrors.push(`S${idx}@${phase}(${ts}s) [${layout}] prop#${pi}: HORIZONTAL CLIP [${pr.x0}..${pr.x1}]`);
        }
        if (pr.y0 < 84 || pr.y1 > 940) {
          auditErrors.push(`S${idx}@${phase}(${ts}s) [${layout}] prop#${pi}: VERTICAL CLIP/BAR COLLISION [${pr.y0}..${pr.y1}]`);
        }
        if (layout === 'splitR') {
          for (const cz of cardZones) {
            if (pr.x1 > cz.x0 + 16) {
              auditErrors.push(`S${idx}@${phase}(${ts}s) [splitR] prop#${pi}: OVERLAPS RIGHT CARD (prop.x1=${pr.x1} > card.x0=${Math.round(cz.x0)})`);
            }
          }
        } else if (layout === 'splitL') {
          for (const cz of cardZones) {
            if (pr.x0 < cz.x1 - 16) {
              auditErrors.push(`S${idx}@${phase}(${ts}s) [splitL] prop#${pi}: OVERLAPS LEFT CARD (prop.x0=${pr.x0} < card.x1=${Math.round(cz.x1)})`);
            }
          }
        }
      });
    }

    return {
      idx,
      t0: +s.t0.toFixed(3),
      t1: +s.t1.toFixed(3),
      dur: +(s.t1 - s.t0).toFixed(3),
      proj: midSummary,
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
    auditErrors,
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

let issues = 0;
const layoutCounts = {};
for (let i = 0; i < info.shots.length; i++) {
  const s = info.shots[i];
  const ly = s.proj?.layout || 'center';
  layoutCounts[ly] = (layoutCounts[ly] || 0) + 1;
  if (s.dur < 0.85) { console.warn(`SHORT SHOT S${s.idx}: ${s.t0}..${s.t1} (${s.dur}s)`); issues++; }
  if (i > 0) {
    const prev = info.shots[i - 1];
    if (Math.abs(s.t0 - prev.t1) > 0.05) {
      console.warn(`GAP/OVERLAP S${prev.idx}(${prev.t1}) -> S${s.idx}(${s.t0})`);
      issues++;
    }
  }
}

console.log('LAYOUT DISTRIBUTION:', layoutCounts);
if (info.auditErrors.length) {
  console.error(`3-PHASE SPRITE/PROP/OCCLUSION/CARD AUDIT ERRORS (${info.auditErrors.length}):`);
  for (const err of info.auditErrors) console.error('  ✗', err);
}
console.log(`Shot continuity/duration issues: ${issues} | 3-phase composition errors: ${info.auditErrors.length}`);

for (const s of info.shots) {
  const p = s.proj;
  const pStr = p ? `[${p.layout.padEnd(6)} chars=${p.charCount} props=${p.propCount} x=${String(p.cx).padStart(4)} y=${String(p.headY).padStart(3)}..${String(p.feetY).padStart(3)}]` : '';
  console.log(`  S${String(s.idx).padStart(2, '0')}  ${s.t0.toFixed(2).padStart(6)} -> ${s.t1.toFixed(2).padStart(6)}  (${s.dur.toFixed(2).padStart(5)}s) ${pStr}`);
}

writeFileSync(resolve(ROOT, 'out/video/buquan/shots.json'), JSON.stringify(info.shots, null, 2));
writeFileSync(resolve(ROOT, 'out/video/buquan/miss.json'), JSON.stringify(info.miss, null, 2));
writeFileSync(
  resolve(ROOT, 'src/pixel/scenes/buquan_sfx.js'),
  `// generated from window.BUQUAN_SFX: sound effects for tools/video/mix.mjs\nvar BUQUAN_SFX_DIR = window.BUQUAN_SFX_DIR = ${JSON.stringify(info.sfx)};\n`
);
if (issues > 0 || info.auditErrors.length > 0) process.exit(1);
console.log('Wrote src/pixel/scenes/buquan_sfx.js and out/video/buquan/shots.json — ALL 3-PHASE CHECKS PASSED!');
