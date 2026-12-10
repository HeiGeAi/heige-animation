// scenes/buquan.js: V082《我是 AI 博主，但今天我不想劝你“赶紧学 AI”》（2026-12-11 作品集升级版）
// 我的世界 480×270 零绿抗莫尔纹电影宇宙 × 精准焦点构图摄像机 × 1920×1080 动态图形设计系统
(() => {
  const { B } = VX;
  const G = 12;
  const clamp01 = v => Math.max(0, Math.min(1, v));
  const sm = v => { v = clamp01(v); return v * v * (3 - 2 * v); };
  const easeOut3 = v => { v = clamp01(v); return 1 - Math.pow(1 - v, 3); };
  const easeOut5 = v => { v = clamp01(v); return 1 - Math.pow(1 - v, 5); };
  const easeBack = v => { v = clamp01(v); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(v - 1, 3) + c1 * Math.pow(v - 1, 2); };
  const seg01 = (t, a, b) => clamp01((t - a) / Math.max(1e-4, b - a));
  const lerp = (a, b, k) => a + (b - a) * k;
  const hh = (a, b = 0) => { const v = Math.sin(a * 91.3 + b * 47.7 + 13.1) * 43758.5453; return v - Math.floor(v); };

  const D = window.BUQUAN_DATA || { cues: [], keys: [], marks: {}, len: 491.363, lines: [] };
  const MEDIA = window.BUQUAN_MEDIA || { images: {}, videos: {} };
  const SFX = window.BUQUAN_SFX = [];
  const sfx = (t, name, db = -13) => SFX.push([+Math.max(0, t).toFixed(3), name, db]);

  // 预加载全部零绿脱敏真实截图（window.onload 前完成解码，多进程渲染 100% 确定性同步）
  const IMG = {};
  for (const [k, meta] of Object.entries(MEDIA.images || {})) {
    const im = document.createElement('img');
    im.src = meta.src;
    im.style.display = 'none';
    document.body.appendChild(im);
    IMG[k] = im;
  }

  const AMBER = [1, .74, .42], WARM = [1, .84, .56], SUN = [1, .90, .62], ALARM = [1, .30, .30], ICE = [.46, .74, 1], ROSE = [1, .56, .74], VIOLET = [.74, .56, 1];
  const NIGHT = .16, DEEP = .12, DUSK = .35, GOLDEN = .48, DAWN = .56, DAY = .64;
  const FONT = '"HarmonyOS Sans SC","PingFang SC","Microsoft YaHei",system-ui,sans-serif';
  const MONO = '"SF Mono","JetBrains Mono","Menlo",monospace';

  const MISS = window.BUQUAN_MISS = [];
  function findAt(phrase, end = false, nth = 0) {
    const clean = phrase.replace(/[，。！？、；：“”‘’「」《》\s]/g, '').replace(/他妈/g, '他喵');
    let seen = 0;
    for (const L of (D.lines || [])) {
      let from = 0, idx;
      while ((idx = L.w.indexOf(clean, from)) >= 0) {
        if (seen === nth) {
          if (!end) return L.t[Math.min(idx, L.t.length - 1)] ?? L.s;
          const ei = idx + clean.length - 1;
          return (L.t[Math.min(ei, L.t.length - 1)] ?? L.e) + .08;
        }
        seen++;
        from = idx + 1;
      }
    }
    MISS.push(phrase);
    return 0;
  }
  const P = (phrase, off = 0, nth = 0) => Math.max(0, findAt(phrase, false, nth) + off);
  const A = (phrase, off = -.14, nth = 0) => Math.max(0, findAt(phrase, false, nth) + off);
  const AT = (phrase, off = 0, nth = 0) => Math.max(0, findAt(phrase, false, nth) + off);
  const PE = (phrase, off = 0, nth = 0) => Math.max(0, findAt(phrase, true, nth) + off);
  const LS = i => (D.lines[i] ? D.lines[i].s : 0);
  const LE = i => (D.lines[i] ? D.lines[i].e : 0);

  // ========================================================================= 7 大情绪电影片场坐标
  const PLAZA    = { x0: 34, x1: 174, z0: 22, z1: 132 };
  const ANXIETY  = { x: 64,  z: 44, scrZ: 34 };   // 1. 深夜焦虑广场 × 刘晓燕巨幕
  const BIQI     = { x: 108, z: 44, gateZ: 36 };  // 2. 传奇比奇城门 × 00后代码高塔 × 野路子拐弯
  const DATA     = { x: 152, z: 44, wallZ: 35 };  // 3. 后台数据冰火广场（108播3赞 vs 95万烟花）
  const VAULT    = { x: 64,  z: 90, libZ: 81 };   // 4. 删库废墟 → 117万永生金库 & 81决定减法回廊 & 宇宙天文台
  const CLOCK    = { x: 108, z: 90, twrZ: 80 };   // 5. 凌晨 3:59 巨型黑曜石金钟楼 & 3031 星河书桌
  const CONTRAST = { x: 152, z: 90, midX: 152 };  // 6. 冰冷 24h AI 流水线 vs 暖灯人生弯路
  const SUNRISE  = { x: 108, z: 120, cabZ: 111 }; // 7. 日出暖屋花园终章（工作只是手段，生活才是目的）

  // ========================================================================= 定制低频零绿抗莫尔纹电影方块
  const blkH = (u, v, s = 0) => { const n = Math.sin(u * 127.1 + v * 311.7 + s * 74.7) * 43758.5453; return n - Math.floor(n); };
  VX.defBlock('bqPlaza', {
    side: (u, v) => (u === 0 || v === 0) ? '#3E3C56' : ((u >> 3) ^ (v >> 3)) & 1 ? '#504E68' : '#494760',
  });
  VX.defBlock('bqRoad', {
    top: (u, v) => (u === 0 || u === 15) ? '#58546E' : (u === 1 || u === 14) ? '#252238' : (u >= 7 && u <= 8 && v >= 2 && v <= 10) ? '#E2B24A' : blkH(u >> 1, v >> 1, 3) < .2 ? '#3A3850' : '#323046',
    side: (u, v) => v < 3 ? '#58546E' : '#28263A',
  });
  VX.defBlock('bqSand', {
    top: (u, v) => blkH(u >> 2, v >> 2, 5) < .30 ? '#CA9E67' : blkH(u >> 2, v >> 2, 9) < .60 ? '#D8AE7A' : '#E2BC8C',
    side: (u, v) => v < 3 ? '#E2BC8C' : (v % 6 === 0 ? '#A87A48' : '#C6965E'),
  });
  VX.defBlock('bqGate', {
    side: (u, v) => (v % 8 === 0 || ((u + (v >> 3) * 8) % 16 === 0)) ? '#6E4432' : (blkH(u >> 2, v >> 2, 7) < .38 ? '#A06044' : '#B47052'),
    top: () => '#8E5238',
  });
  VX.defBlock('bqRackCold', {
    side: (u, v) => {
      if (u === 0 || u === 15 || v === 0 || v === 15) return '#16162C';
      if (v % 6 === 3 && (u === 3 || u === 4)) return '#72C9FE';
      if (v % 6 === 3 && (u >= 7 && u <= 12)) return '#323A5C';
      return '#20243E';
    },
    top: () => '#181A30',
    emit: .34,
  });
  VX.defBlock('bqRackHot', {
    side: (u, v) => {
      if (u === 0 || u === 15 || v === 0 || v === 15) return '#24141E';
      if (v % 6 === 3 && (u === 3 || u === 4)) return '#FF5A5A';
      if (v % 6 === 3 && (u >= 7 && u <= 12)) return '#A43A3A';
      return '#2C1826';
    },
    top: () => '#221420',
    emit: .50,
  });
  VX.defBlock('bqGold', {
    side: (u, v) => (u === 0 || v === 0) ? '#FFF2BA' : (u === 15 || v === 15) ? '#BA7E22' : (((u >> 2) + (v >> 2)) % 3 === 0 ? '#FFE27A' : '#F2C14E'),
    emit: .56,
  });
  VX.defBlock('bqGlass', {
    side: (u, v) => (u === 0 || v === 0 || u === 15 || v === 15) ? '#1E2640' : (((u >> 1) + (v >> 1)) % 5 === 0 ? '#9ED0FF' : '#3E6CB2'),
    emit: .32,
  });
  VX.defBlock('bqMarble', {
    side: (u, v) => (u === 0 || u === 15) ? '#C6B69C' : (v <= 1 || v >= 14) ? '#F4ECE0' : ((u >> 2) % 2 === 0 ? '#DFD3BC' : '#ECE2CE'),
    top: () => '#F4ECE0',
    emit: .10,
  });
  VX.defBlock('bqWarmWood', {
    side: (u, v) => v % 8 === 0 ? '#5C3824' : (blkH(u >> 2, v >> 2, 13) < .38 ? '#8E5A3A' : '#A06844'),
    top: (u, v) => u % 8 === 0 ? '#6A422B' : '#96603E',
  });
  VX.defBlock('bqCabinWin', {
    side: (u, v) => (u <= 1 || u >= 14 || v <= 1 || v >= 14 || u === 8 || v === 8) ? '#5A3622' : (((u >> 1) + (v >> 1)) % 3 === 0 ? '#FFF2B8' : '#FFD468'),
    emit: .80,
  });
  VX.defBlock('bqClockFace', {
    side: (u, v) => (u === 0 || u === 15 || v === 0 || v === 15) ? '#D89A2C' : ((u === 7 || u === 8) && v <= 8) ? '#181428' : ((v === 7 || v === 8) && u >= 7 && u <= 13) ? '#C8343C' : '#FAF0DC',
    emit: .65,
  });
  // 低频柔和星云块（彻底消除高频单像素椒盐噪点）
  VX.defBlock('bqCosmos', {
    side: (u, v) => {
      const cu = u >> 2, cv = v >> 2;
      if (blkH(cu, cv, 41) < .10 && (u % 4 >= 1 && u % 4 <= 2) && (v % 4 >= 1 && v % 4 <= 2)) return '#FFE07D';
      if (blkH(cu, cv, 47) < .14 && (u % 4 >= 1 && u % 4 <= 2) && (v % 4 >= 1 && v % 4 <= 2)) return '#8EC8FF';
      return ((cu + cv) % 2 === 0) ? '#231D46' : '#1B1638';
    },
    top: () => '#1D183A',
    emit: .36,
  });
  VX.defBlock('bqObsidianSoft', {
    side: (u, v) => {
      const r = blkH(u >> 2, v >> 2, 59);
      return (u === 0 || v === 0) ? '#18132A' : r < .25 ? '#2C2348' : r < .6 ? '#231C3A' : '#1E1832';
    },
    top: () => '#1C1630',
  });
  VX.defBlock('bqSkyWarm', {
    side: (u, v) => {
      if (u % 5 === 0 || v % 5 === 0) return '#18162C';
      const r = blkH(Math.floor(u / 5), Math.floor(v / 5), 11);
      return r < .34 ? '#EAA84C' : r < .48 ? '#FFD478' : '#262440';
    },
    top: () => '#1E1C34',
    emit: .36,
  });
  VX.defBlock('bqSkyBlue', {
    side: (u, v) => {
      if (u % 5 === 0 || v % 5 === 0) return '#161A2E';
      const r = blkH(Math.floor(u / 5), Math.floor(v / 5), 23);
      return r < .34 ? '#548CD0' : r < .48 ? '#78B6F2' : '#222842';
    },
    top: () => '#1E2238',
    emit: .34,
  });
  VX.defBlock('bqLeafGold', {
    side: (u, v) => { const r = blkH(u >> 2, v >> 2, 19); return r < .3 ? '#AC5E24' : r < .7 ? '#D68636' : '#F2B052'; },
  });
  VX.defBlock('bqLeafRose', {
    side: (u, v) => { const r = blkH(u >> 2, v >> 2, 29); return r < .3 ? '#983E5E' : r < .7 ? '#CE6286' : '#F48EAC'; },
  });
  VX.defBlock('bqLantern', {
    side: (u, v) => (u <= 2 || u >= 13 || v <= 2 || v >= 13) ? '#2C2234' : (((u >> 1) + (v >> 1)) % 2 === 0 ? '#FFF2C0' : '#FFD452'),
    top: () => '#2C2234',
    emit: .86,
  });
  VX.defBlock('bqWarn', {
    side: (u, v) => ((u + v) >> 2) % 2 ? '#E89E36' : '#221E32',
  });
  VX.defBlock('bqCable', {
    top: (u, v) => (v >= 6 && v <= 9) ? ((u % 4 < 2) ? '#72C9FE' : '#4A8ED4') : '#2A2C42',
    side: () => '#26283C',
    emit: .48,
  });
  VX.defBlock('bqGoldPath', {
    top: (u, v) => (u === 0 || u === 15) ? '#92683E' : (blkH(u >> 2, v >> 2, 31) < .35 ? '#CC9F68' : '#DCb480'),
    side: () => '#7C5432',
  });

  const resolveBlk = nm => (nm ? (B[nm] ?? 0) : 0);
  const VXE = [];
  const edit = (t, x, y, z, name = 0) => VXE.push([t, x, y, z, name]);
  const fillEdit = (t, x0, y0, z0, x1, y1, z1, name = 0) => {
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) edit(t, x, y, z, name);
  };

  const LAMPS = [];
  function putLamp(x, y, z, col = AMBER, rad = 9, inten = 1.15) {
    const baseY = Math.max(G + 1, y - 2);
    VX.set(x, baseY, z, B.iron);
    for (let yy = baseY + 1; yy < y; yy++) VX.set(x, yy, z, B.log);
    VX.set(x, y, z, B.bqLantern);
    VX.set(x, y + 1, z, B.bqObsidianSoft);
    LAMPS.push([x, y, z, col, rad, inten]);
  }
  function putTree(x, z, rose = false, tall = 3) {
    const lf = rose ? B.bqLeafRose : B.bqLeafGold;
    VX.fill(x, G + 1, z, x, G + tall, z, B.log);
    VX.fill(x - 2, G + tall + 1, z - 2, x + 2, G + tall + 1, z + 2, lf);
    VX.fill(x - 1, G + tall + 2, z - 1, x + 1, G + tall + 3, z + 1, lf);
    VX.set(x - 2, G + tall + 1, z - 2, 0); VX.set(x + 2, G + tall + 1, z - 2, 0);
    VX.set(x - 2, G + tall + 1, z + 2, 0); VX.set(x + 2, G + tall + 1, z + 2, 0);
  }
  function putTower(x, z, w, d, h, kind = 'warm') {
    const win = kind === 'blue' ? B.bqSkyBlue : B.bqSkyWarm;
    const topY = Math.min(VX.SY - 3, G + h);
    VX.fill(x, G + 1, z, x + w - 1, G + 3, z + d - 1, B.bqObsidianSoft);
    VX.fill(x, G + 4, z, x + w - 1, topY - 2, z + d - 1, win);
    VX.fill(x + 1, topY - 1, z + 1, x + w - 2, topY, z + d - 2, B.bqObsidianSoft);
    VX.set(x + Math.floor(w / 2), topY + 1, z + Math.floor(d / 2), kind === 'blue' ? B.lamp : B.redlamp);
  }

  let BUILT = false;
  function buildWorld() {
    VX.reset();
    VX.setMip(1.35);
    LAMPS.length = 0;

    // 0. 大世界地形基底 + 温暖远山 + 远景城市天际线
    const rectD = (x, z) => Math.hypot(Math.max(PLAZA.x0 - x, 0, x - PLAZA.x1), Math.max(PLAZA.z0 - z, 0, z - PLAZA.z1));
    for (let x = 0; x < VX.SX; x++) for (let z = 0; z < VX.SZ; z++) {
      const far = clamp01((rectD(x, z) - 2) / 26);
      const n = 3.1 * Math.sin(x * .05 + .5) + 2.5 * Math.cos(z * .05 + 1.0) + 3.2 * Math.max(0, Math.sin(x * .04 - z * .03));
      const h = Math.min(30, G + Math.round(Math.max(0, n + 2) * far * 1.5));
      for (let y = 0; y <= h; y++) {
        VX.set(x, y, z, y === 0 ? B.bedrock : y > G && y === h ? B.terra2 : y < G ? B.deep : (far > 0 ? B.stoneSoft : B.bqPlaza));
      }
    }

    // 远景天际线建筑（围绕北侧与东西两侧，给南侧 SUNRISE 留出开阔地平线看日出）
    [
      [14, 6, 9, 8, 22, 'blue'], [28, 5, 10, 8, 25, 'warm'], [44, 6, 9, 7, 21, 'blue'],
      [62, 5, 10, 8, 26, 'warm'], [82, 5, 10, 8, 24, 'blue'], [102, 4, 12, 8, 27, 'warm'],
      [122, 5, 10, 8, 24, 'blue'], [142, 6, 10, 8, 25, 'warm'], [162, 6, 9, 8, 22, 'blue'],
      [182, 8, 9, 8, 19, 'warm'], [12, 34, 8, 8, 20, 'blue'], [14, 64, 8, 8, 22, 'warm'],
      [12, 92, 9, 8, 19, 'blue'], [182, 34, 9, 8, 21, 'warm'], [184, 64, 8, 8, 23, 'blue'],
      [182, 92, 9, 8, 18, 'warm'],
    ].forEach(t => putTower(...t));

    // 主干道与光缆
    VX.fill(44, G, 64, 168, G, 68, B.bqRoad);
    VX.fill(105, G, 28, 111, G, 126, B.bqRoad);
    for (let x = 48; x <= 166; x++) VX.set(x, G, 63, B.bqCable);

    // ========================================================================= 片场 1 ANXIETY (x=64, z=44)：深夜赛博焦虑广场 × 刘晓燕巨幕 × 深夜工作室书桌
    VX.fill(48, G, 30, 80, G, 58, B.bqPlaza);
    VX.fill(55, G + 1, 34, 73, G + 11, 34, B.bqObsidianSoft);
    VX.fill(56, G + 2, 34, 72, G + 10, 34, B.bqGold);
    VX.fill(57, G + 3, 34, 71, G + 9, 34, B.deep);
    for (const sx of [51, 54, 74, 77]) {
      VX.fill(sx, G + 1, 37, sx + 1, G + 8, 41, sx < 64 ? B.bqRackCold : B.bqRackHot);
      VX.set(sx, G + 9, 39, sx < 64 ? B.lamp : B.redlamp);
    }
    // 中央低矮大理石讲台 + 后景电脑工作桌（不挡人物下半身！）
    VX.fill(60, G + 1, 44, 68, G + 1, 48, B.bqMarble);
    VX.fill(61, G + 1, 44, 67, G + 1, 44, B.bqGold);
    VX.fill(56, G + 1, 42, 58, G + 1, 42, B.bqWarmWood);
    VX.set(57, G + 2, 42, B.monitor);
    VX.fill(70, G + 1, 44, 72, G + 3, 44, B.books);
    putTree(49, 48, true, 3);
    putTree(79, 48, false, 3);
    putLamp(53, G + 4, 50, ICE, 11, 1.25);
    putLamp(75, G + 4, 50, WARM, 11, 1.35);

    // ========================================================================= 片场 2 BIQI (x=108, z=44)：左传奇比奇城门 × 右00后代码高塔 × 前方拐弯金路
    VX.fill(90, G, 30, 126, G, 58, B.bqSand);
    VX.fill(92, G + 1, 36, 106, G + 7, 38, B.bqGate);
    VX.fill(97, G + 1, 36, 101, G + 4, 38, 0); // 城门拱洞
    VX.fill(96, G + 5, 36, 102, G + 5, 38, B.bqGold); // 城门匾额底座
    for (let cx = 92; cx <= 106; cx += 2) VX.set(cx, G + 8, 36, B.bqGate);
    VX.set(95, G + 5, 39, B.bqLantern); VX.set(103, G + 5, 39, B.bqLantern);
    LAMPS.push([95, G + 5, 39, WARM, 11, 1.35], [103, G + 5, 39, WARM, 11, 1.35]);
    // 乡间木栅栏与秋金树（稻草人改由高辨识度定制像素精灵绘制，不再用笨重方块柱）
    for (const fx of [92, 94, 104, 106]) VX.set(fx, G + 1, 46, B.bqWarmWood);
    putTree(91, 49, false, 3);
    putTree(105, 42, true, 3);
    // 右半区：00后天才冰蓝代码摩天塔 (x=114..124, z=35..41)
    VX.fill(112, G, 32, 126, G, 56, B.bqPlaza);
    VX.fill(115, G + 1, 35, 123, G + 13, 39, B.bqObsidianSoft);
    VX.fill(116, G + 2, 39, 122, G + 12, 39, B.bqGlass);
    VX.fill(115, G + 13, 35, 123, G + 14, 39, B.bqGold);
    VX.set(119, G + 15, 37, B.lamp);
    LAMPS.push([119, G + 9, 41, ICE, 14, 1.4]);
    // 前方野路子拐弯路（保持视线通透无前景遮挡，灯柱立于路北侧后景）
    VX.fill(94, G, 50, 122, G, 53, B.bqGoldPath);
    putLamp(104, G + 4, 39, WARM, 12, 1.35);

    // ========================================================================= 片场 3 DATA (x=152, z=44)：后台数据冰火双广场
    VX.fill(134, G, 30, 170, G, 58, B.bqPlaza);
    VX.fill(136, G + 1, 35, 149, G + 8, 36, B.bqRackCold);
    VX.fill(137, G + 1, 41, 138, G + 2, 42, B.bqGlass);
    VX.fill(140, G + 1, 41, 141, G + 3, 42, B.bqGlass);
    VX.fill(143, G + 1, 41, 144, G + 3, 42, B.bqGlass);
    VX.fill(146, G + 1, 41, 147, G + 4, 42, B.bqGlass);
    // 书桌与书架点缀（消除空旷感）
    VX.fill(138, G + 1, 44, 140, G + 1, 44, B.bqWarmWood);
    VX.set(139, G + 2, 44, B.monitor);
    // 右半区：黑哥黄意外爆款星光广场
    VX.fill(154, G, 35, 168, G, 54, B.wred);
    VX.fill(155, G + 1, 36, 157, G + 10, 38, B.bqGold);
    VX.fill(160, G + 1, 36, 162, G + 9, 38, B.bqGold);
    VX.fill(165, G + 1, 36, 167, G + 13, 38, B.bqGold);
    VX.set(166, G + 14, 37, B.bqLantern);
    putTree(152, 39, true, 3);
    putTree(169, 47, false, 3);
    putLamp(136, G + 4, 50, ICE, 11, 1.25);
    putLamp(168, G + 4, 50, WARM, 13, 1.45);

    // ========================================================================= 片场 4 VAULT (x=64, z=90)：删库废墟 → 117万永生金库 & 81决定减法回廊 & 宇宙天文台
    VX.fill(46, G, 74, 84, G, 106, B.bqPlaza);
    VX.fill(54, G + 1, 81, 64, G + 8, 83, B.bqRackCold);
    VX.fill(55, G + 2, 83, 63, G + 7, 83, B.bqGlass);
    for (let i = 0; i < 6; i++) {
      const px = 68 + i * 2;
      VX.fill(px, G + 1, 82, px, G + 5, 82, B.bqObsidianSoft);
      VX.set(px, G + 6, 82, B.bqLantern);
    }
    // 远端左下：柔和星云天文台
    VX.fill(48, G + 1, 94, 54, G + 5, 99, B.bqCosmos);
    VX.fill(49, G + 6, 95, 53, G + 7, 98, B.bqCosmos);
    VX.set(51, G + 8, 96, B.bqGold);
    VX.fill(60, G, 98, 74, G, 101, B.bqGoldPath);
    putTree(78, 96, false, 3);
    putLamp(50, G + 4, 88, ICE, 10, 1.25);
    putLamp(79, G + 4, 88, WARM, 11, 1.35);

    // ========================================================================= 片场 5 CLOCK (x=108, z=90)：凌晨 3:59 巨型黑曜石金钟楼 & 3031 条星河书桌
    VX.fill(92, G, 74, 124, G, 104, B.bqPlaza);
    VX.fill(98, G, 82, 118, G, 98, B.bqCosmos);
    VX.fill(104, G + 1, 78, 112, G + 16, 82, B.bqObsidianSoft);
    VX.fill(105, G + 2, 82, 111, G + 15, 82, B.bqGold);
    VX.fill(106, G + 3, 82, 110, G + 14, 82, B.bqObsidianSoft);
    VX.fill(106, G + 9, 82, 110, G + 13, 82, B.bqClockFace);
    VX.fill(105, G + 17, 79, 111, G + 18, 81, B.bqGold);
    VX.set(108, G + 19, 80, B.bqLantern);
    // 后方深夜书桌与暖灯书柜（z=89，绝不遮挡站在 z=91.8 的黑哥！）
    VX.fill(105, G + 1, 89, 109, G + 1, 89, B.bqWarmWood);
    VX.set(108, G + 2, 89, B.monitor);
    VX.fill(102, G + 1, 89, 103, G + 3, 89, B.books);
    putTree(95, 88, true, 3);
    putTree(121, 88, false, 3);
    putLamp(97, G + 4, 94, WARM, 11, 1.2);
    putLamp(119, G + 4, 94, WARM, 11, 1.2);
    LAMPS.push([108, G + 11, 84, WARM, 16, 1.45]);

    // ========================================================================= 片场 6 CONTRAST (x=152, z=90)：左 24h 冰冷 AI 流水线 vs 右暖灯人生弯路
    VX.fill(136, G, 76, 151, G, 102, B.bqObsidianSoft);
    for (const mx of [138, 142, 146]) {
      VX.fill(mx, G + 1, 80, mx + 1, G + 9, 83, B.bqRackHot);
      VX.set(mx, G + 10, 81, B.redlamp);
    }
    VX.fill(137, G + 1, 87, 150, G + 1, 88, B.bqWarn);
    VX.fill(153, G, 76, 169, G, 102, B.bqSand);
    for (let z = 78; z <= 100; z++) {
      const rx = Math.round(161 + Math.sin((z - 78) * .28) * 3.0);
      VX.fill(rx - 1, G, z, rx + 1, G, z, B.bqGoldPath);
    }
    putTree(155, 81, false, 3);
    putTree(166, 84, true, 4);
    putTree(156, 95, true, 3);
    putTree(167, 96, false, 3);
    putLamp(158, G + 3, 84, WARM, 11, 1.35);
    putLamp(166, G + 3, 92, WARM, 11, 1.35);
    putLamp(137, G + 4, 86, ALARM, 12, 1.35);

    // ========================================================================= 片场 7 SUNRISE (x=108, z=120)：日出暖屋花园终章
    VX.fill(88, G, 106, 128, G, 132, B.bqSand);
    VX.fill(114, G + 1, 109, 123, G + 6, 115, B.bqWarmWood);
    VX.fill(116, G + 2, 115, 118, G + 4, 115, B.bqCabinWin);
    VX.fill(120, G + 2, 115, 121, G + 4, 115, B.bqCabinWin);
    VX.fill(113, G + 7, 108, 124, G + 7, 116, B.bqGate);
    VX.fill(115, G + 8, 110, 122, G + 8, 114, B.bqGate);
    VX.fill(117, G + 9, 111, 120, G + 9, 113, B.bqGate);
    VX.fill(121, G + 8, 110, 121, G + 11, 110, B.stoneSoft);
    VX.fill(96, G + 1, 116, 118, G + 1, 129, B.bqMarble);
    VX.fill(101, G + 1, 116, 113, G + 1, 116, B.bqGold);
    VX.fill(92, G, 118, 124, G, 120, B.bqGoldPath);
    putTree(94, 111, false, 4);
    putTree(99, 109, true, 3);
    putTree(93, 123, true, 3);
    putTree(125, 121, false, 4);
    putTree(106, 108, false, 3);
    putLamp(100, G + 4, 117, SUN, 13, 1.4);
    putLamp(114, G + 4, 117, SUN, 13, 1.4);
    LAMPS.push([118, G + 4, 116, WARM, 14, 1.5]);

    for (const [t, x, y, z, nm] of VXE) VX.edit(t, x, y, z, resolveBlk(nm));
    BUILT = true;
  }

  // ========================================================================= 角色与定制高精细像素演员系统
  const TAGS = [], BUBS = [], LBLS = [];
  const bubble = (x, y, z, txt, t, t0, t1) => { if (t >= t0 && t < t1) BUBS.push([x, y, z, txt, t - t0, t1 - t]); };
  const label = (x, y, z, txt, size, col, t, t0, t1 = 1e9) => { if (t >= t0 && t < t1) LBLS.push([x, y, z, txt, size, col, t - t0, t1 - t]); };

  let CUR_LIT_H = .90, CUR_LIT_M = .82;
  const flipCache = new WeakMap();
  function flipImg(img) {
    if (!img || !img.d) return img;
    if (flipCache.has(img)) return flipCache.get(img);
    const { w, h, ox, oy, d } = img;
    const out = new Uint8ClampedArray(w * h * 4);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const si = (y * w + x) * 4, di = (y * w + (w - 1 - x)) * 4;
        out[di] = d[si]; out[di + 1] = d[si + 1]; out[di + 2] = d[si + 2]; out[di + 3] = d[si + 3];
      }
    }
    const res = { d: out, w, h, ox: w - ox, oy };
    flipCache.set(img, res);
    return res;
  }

  const hgImg = o => VX.capture((x, y) => heigePx(x, y, { ...o, noShadow: true }));
  function heige(x, y, z, o = {}, ex = {}) {
    const sc = ex.k ?? (1.75 / 87);
    const fl = !!(o.flip || ex.flip);
    VX.sprite(hgImg({ ...o, flip: fl }), x, y + Math.max(0, ex.dy || 0), z, { k: ex.k, lit: ex.lit ?? CUR_LIT_H });
    if (!ex.noShadow) VX.shadow(x, y, z, .44);
    if (ex.tag) TAGS.push([x, y + 105 * sc, z, ex.tag, ex.tagCol || '#FFD43B']);
  }

  // V071《懂 AI 的女生》正本形象（6 姿势像素精灵 nvGf_idle / cheer / shy / point / angry / sleep）— 唯一正版黑哥老婆形象！
  const WIFE_H = 1.68, wifeSprCache = {}, wifeCapCache = new Map();
  function wifeSpriteObj(pose = 'cheer') {
    const key = 'nvGf_' + pose;
    const S = window.SPRITES && window.SPRITES[key] ? window.SPRITES[key] : (window.SPRITES && window.SPRITES.nvGf_idle);
    if (!S) return null;
    if (!wifeSprCache[key]) wifeSprCache[key] = { sp: gridSprite(S.rows, S.pal), rows: S.rows, pal: S.pal };
    return wifeSprCache[key];
  }
  function wifeImg(pose = 'cheer', flip = false, emote = '') {
    const cKey = `${pose}|${flip ? 1 : 0}|${emote}`;
    if (wifeCapCache.has(cKey)) return wifeCapCache.get(cKey);
    const W = wifeSpriteObj(pose);
    if (!W) return null;
    const h = W.rows.length;
    const img = VX.capture((x, y) => {
      W.sp.draw(x, y, flip);
      if (emote === 'heart') {
        const hs = new Spr(), hx = x + (flip ? -44 : 44), hy = y - h + 22;
        hs.rect(hx - 6, hy - 4, 5, 5, '#FF5A78').rect(hx + 1, hy - 4, 5, 5, '#FF5A78')
          .rect(hx - 8, hy - 2, 16, 5, '#FF5A78').rect(hx - 6, hy + 3, 12, 3, '#FF5A78')
          .rect(hx - 4, hy + 6, 8, 2, '#FF5A78').rect(hx - 2, hy + 8, 4, 2, '#FF5A78')
          .rect(hx - 5, hy - 3, 2, 2, '#FFD6E0');
        hs.outline('#1A0E18');
        hs.draw(0, 0);
      }
    }, 208, 206, 104, 192);
    wifeCapCache.set(cKey, img);
    return img;
  }
  function wife(x, y, z, pose = 'cheer', o = {}, ex = {}) {
    const W = wifeSpriteObj(pose);
    if (!W) return;
    const hop = o.hop ? Math.sin(clamp01(o.hop) * Math.PI) * .36 : 0;
    const sc = (WIFE_H / W.rows.length) * (ex.scale || 1);
    const fl = !!(o.flip || ex.flip);
    const im = wifeImg(pose, fl, o.emote || '');
    VX.sprite(im, x, y + hop + Math.max(0, ex.dy || 0), z, { k: sc, lit: ex.lit ?? CUR_LIT_H });
    if (!ex.noShadow) VX.shadow(x, y, z, .42);
    if (ex.tag !== false) TAGS.push([x, y + WIFE_H + .24, z, ex.tag || '我老婆', ex.tagCol || '#FFD43B']);
  }
  // 2D 卡片内嵌正版老婆像素头像徽章（精准对齐五官与黄卫衣领口）
  const wife2DCache = {};
  function drawWifePortrait(c, cx, cy, size = 64, pose = 'cheer') {
    const W = wifeSpriteObj(pose);
    if (!W) return;
    if (!wife2DCache[pose]) {
      const cv = document.createElement('canvas');
      cv.width = 96; cv.height = 112;
      const gx = cv.getContext('2d');
      W.rows.forEach((row, ry) => {
        for (let rx = 0; rx < row.length; rx++) {
          const ch = row[rx];
          if (ch === '.' || !W.pal[ch]) continue;
          gx.fillStyle = W.pal[ch];
          gx.fillRect(rx + 12, ry + 4, 1, 1);
        }
      });
      wife2DCache[pose] = cv;
    }
    c.save();
    c.beginPath(); c.arc(cx, cy, size / 2, 0, Math.PI * 2); c.fillStyle = '#241B38'; c.fill();
    c.lineWidth = 3; c.strokeStyle = '#FF85A8'; c.stroke();
    c.beginPath(); c.arc(cx, cy, size / 2 - 2, 0, Math.PI * 2); c.clip();
    c.imageSmoothingEnabled = false;
    c.drawImage(wife2DCache[pose], 24, 18, 48, 48, cx - size * .48, cy - size * .46, size * .96, size * .96);
    c.restore();
  }

  const clImg = o => VX.capture((x, y) => clawdPx(x, y, { ...o, noShadow: true }));
  function clawd(x, y, z, o = {}, ex = {}) {
    const sc = ex.k ?? .018;
    const fl = !!(o.flip || ex.flip);
    VX.sprite(clImg({ ...o, flip: fl }), x, y + Math.max(0, ex.dy || 0), z, { k: sc, lit: ex.lit ?? CUR_LIT_H });
    if (!ex.noShadow) VX.shadow(x, y, z, .36);
    if (ex.tag !== false) TAGS.push([x, y + 60 * sc, z, ex.tag || 'Claude', ex.tagCol || '#FFA882']);
  }
  const modCache = new Map();
  function modelImg(name, emo = 'happy', ph = 0) {
    const key = [name, emo, ph].join('|');
    if (modCache.has(key)) return modCache.get(key);
    const o = { ...feel(emo, ph * .18), noShadow: true };
    const img = VX.capture((x, y) => modelPx(name, x, y, o), 170, 170, 85, 160);
    modCache.set(key, img);
    return img;
  }
  function model(name, x, y, z, emo = 'happy', t = 0, ex = {}) {
    const ph = Math.floor(t * 4) % 4, sc = ex.k ?? .021;
    const raw = modelImg(name, emo, ph);
    VX.sprite(ex.flip ? flipImg(raw) : raw, x, y + Math.max(0, ex.dy || 0), z, { k: sc, lit: ex.lit ?? CUR_LIT_M });
    if (!ex.noShadow) VX.shadow(x, y, z, .46);
    if (ex.tag !== false) {
      const nmMap = { deepseek: 'DeepSeek', doubao: '豆包', kimi: 'Kimi', gpt: 'GPT', qianwen: '千问', gemini: 'Gemini' };
      const defNm = nmMap[name] || name.toUpperCase();
      TAGS.push([x, y + 104 * sc, z, ex.tag || defNm, ex.tagCol || (name === 'gpt' ? '#FFA882' : '#72C9FE')]);
    }
  }

  // 升级高精细像素配角（带发型层次、高光眼神、服饰配件，彻底告别粗糙方块人；若传入“老婆”自动路由正版 nvGf）
  const PC = {
    群友:   { c1: '#4A5E8C', c2: '#34446A', hair: '#241E30', accent: '#72C9FE', glasses: true },
    天才:   { c1: '#283862', c2: '#1C2748', hair: '#1E1A2C', accent: '#72C9FE', headset: true, glasses: true },
    上班族: { c1: '#62527C', c2: '#483B5E', hair: '#2A2030', accent: '#FFD43B' },
    钓友:   { c1: '#8C623E', c2: '#68462A', hair: '#261E22', accent: '#FFD43B', hat: '#D8AE72' },
    同事:   { c1: '#485A7A', c2: '#34425C', hair: '#221C2A', accent: '#FF9F43', glasses: true },
  };
  const pplCache = new Map();
  function pplImg(role, mood = 'neutral', ph = 0) {
    const key = [role, mood, ph].join('|');
    if (pplCache.has(key)) return pplCache.get(key);
    const R = PC[role] || PC.群友, s = new Spr(), H = -88, SK = '#F2C6A8', SKD = '#D8A686', D = '#1E1420';
    const step = (mood === 'walk' && ph % 2) ? 3 : 0;
    // 鞋裤
    s.rect(-10, -16 + step, 8, 12, '#242032').rect(2, -16 - step, 8, 12, '#1A1626');
    s.rect(-11, -5 + step, 9, 5, '#F2ECE2').rect(2, -5 - step, 9, 5, '#DFD7CA');
    // 卫衣/夹克躯干
    s.rect(-15, -54, 30, 39, R.c1).rect(7, -54, 8, 39, R.c2).rect(-15, -20, 30, 4, R.c2);
    s.rect(-5, -54, 10, 12, '#FAF4EA').rect(-2, -50, 4, 16, R.accent);
    // 手臂动作
    if (mood === 'point') s.rect(-20, -50, 6, 19, R.c1).rect(15, -53, 15, 7, R.c1).rect(28, -53, 4, 6, SK);
    else if (mood === 'panic' || mood === 'cheer') s.rect(-21, -67, 6, 20, R.c1).rect(15, -67, 6, 20, R.c2).rect(-21, -71, 6, 5, SK).rect(15, -71, 6, 5, SKD);
    else { const sw = mood === 'walk' ? (ph % 2 ? 4 : -4) : 0; s.rect(-20, -50 + sw, 6, 20, R.c1).rect(14, -50 - sw, 6, 20, R.c2).rect(-20, -31 + sw, 5, 4, SK).rect(15, -31 - sw, 5, 4, SKD); }
    // 圆润高辨识度像素头部与层次刘海
    s.rect(-14, H + 2, 28, 32, SK).rect(8, H + 2, 6, 32, SKD);
    s.rect(-16, H - 3, 32, 11, R.hair).rect(-17, H + 2, 4, 18, R.hair).rect(13, H + 2, 4, 18, R.hair);
    s.rect(-11, H + 7, 5, 4, R.hair).rect(-2, H + 7, 6, 5, R.hair).rect(7, H + 7, 4, 4, R.hair);
    if (R.hat) {
      s.rect(-19, H + 1, 38, 4, R.hat).rect(-14, H - 7, 28, 9, R.hat).rect(-14, H - 1, 28, 3, '#A8583B');
    }
    if (R.headset) {
      s.rect(-19, H + 8, 4, 11, '#72C9FE').rect(15, H + 8, 4, 11, '#72C9FE').rect(-16, H - 5, 32, 3, '#4A8ED4');
    }
    // 灵动像素五官
    const ey = H + 16;
    if (mood === 'panic' || mood === 'shock') {
      s.rect(-10, ey - 1, 6, 6, '#FFFFFF').rect(4, ey - 1, 6, 6, '#FFFFFF').rect(-8, ey + 1, 3, 3, D).rect(6, ey + 1, 3, 3, D);
    } else if (mood === 'happy' || mood === 'cheer') {
      s.rect(-10, ey + 1, 6, 2, D).rect(4, ey + 1, 6, 2, D).set(-11, ey + 2, D).set(10, ey + 2, D);
    } else {
      s.rect(-10, ey, 6, 5, D).rect(4, ey, 6, 5, D).rect(-9, ey, 2, 2, '#FFFFFF').rect(5, ey, 2, 2, '#FFFFFF');
    }
    s.rect(-12, ey + 6, 4, 2, '#F29A9A').rect(8, ey + 6, 4, 2, '#F29A9A');
    if (R.glasses) s.rect(-12, ey - 2, 10, 1, '#FFD43B').rect(2, ey - 2, 10, 1, '#FFD43B').rect(-2, ey, 4, 1, '#FFD43B');
    const my = H + 27;
    if (mood === 'happy' || mood === 'cheer') s.rect(-4, my, 8, 2, '#8A342C').set(-5, my - 1, '#8A342C').set(4, my - 1, '#8A342C');
    else if (mood === 'angry' || mood === 'panic' || mood === 'shock' || (mood === 'talk' && ph % 2)) s.rect(-4, my - 1, 8, 4, '#8A342C');
    else s.rect(-3, my, 6, 2, '#8A342C');
    s.outline('#160E18');
    const img = VX.capture((x, y) => s.draw(x, y), 84, 128, 42, 118);
    pplCache.set(key, img);
    return img;
  }
  function ppl(x, y, z, role, mood = 'neutral', t = 0, ex = {}) {
    if (role === '老婆') {
      const wp = mood === 'cheer' || mood === 'happy' ? 'cheer' : mood === 'point' ? 'point' : 'idle';
      return wife(x, y, z, wp, { flip: !!ex.flip }, ex);
    }
    const walkBob = ex.walk ? Math.abs(Math.sin(t * 7)) * .07 : 0;
    const sh = ex.shake ? Math.sin(t * 28) * .04 : 0;
    const sc = ex.k ?? (1.72 / 87);
    const raw = pplImg(role, mood, Math.floor(t * 6) % 2);
    VX.sprite(ex.flip ? flipImg(raw) : raw, x + sh, y + walkBob + Math.max(0, ex.dy || 0), z, { k: sc, lit: ex.lit ?? CUR_LIT_M });
    if (!ex.noShadow) VX.shadow(x, y, z, .42);
    if (ex.tag !== false) TAGS.push([x, y + 108 * sc, z, ex.tag || role, ex.tagCol || '#F2E6C8']);
  }

  // 定制传奇比奇城高辨识度像素稻草人（锥形草帽 + 补丁麻布衣 + 十字木架稻草束 + 受击摇晃）
  let SCARECROW_SPR = null;
  function scarecrowImg() {
    if (SCARECROW_SPR) return SCARECROW_SPR;
    const s = new Spr();
    // 独脚木桩 + 绑绳
    s.rect(-3, -24, 6, 24, '#7C4E2E').rect(0, -24, 3, 24, '#5C3820').rect(-4, -20, 8, 3, '#D8A24A');
    // 十字横木杆 + 垂落稻草束
    s.rect(-26, -54, 52, 5, '#7C4E2E').rect(-26, -49, 6, 9, '#F2C14E').rect(20, -49, 6, 9, '#F2C14E');
    s.rect(-24, -42, 2, 5, '#D89E38').rect(22, -42, 2, 5, '#D89E38');
    // 麻布破补丁长衫
    s.poly([[-14, -56], [14, -56], [17, -23], [-17, -23]], '#C98A4B');
    s.rect(-14, -39, 28, 4, '#A83834').rect(4, -34, 8, 7, '#729AD8'); // 红腰绳与蓝布补丁
    s.rect(-12, -23, 4, 5, '#F2C14E').rect(-3, -23, 3, 6, '#F2C14E').rect(7, -23, 4, 5, '#F2C14E');
    // 麻布圆头 + 缝线笑脸
    s.rect(-12, -80, 24, 24, '#E5B976').rect(6, -80, 6, 24, '#C89B58');
    s.line(-8, -72, -4, -68, '#241418').line(-4, -72, -8, -68, '#241418');
    s.line(4, -72, 8, -68, '#241418').line(8, -72, 4, -68, '#241418');
    s.rect(-6, -63, 12, 2, '#241418').rect(-4, -64, 1, 4, '#241418').rect(0, -64, 1, 4, '#241418').rect(4, -64, 1, 4, '#241418');
    // 宽檐锥形金黄草帽
    s.poly([[-22, -78], [22, -78], [14, -85], [-14, -85]], '#F2C14E');
    s.poly([[-13, -85], [13, -85], [0, -102]], '#E2A83B');
    s.rect(-13, -85, 26, 3, '#B83C36');
    s.outline('#160E14');
    SCARECROW_SPR = VX.capture((x, y) => s.draw(x, y), 76, 118, 38, 110);
    return SCARECROW_SPR;
  }
  function scarecrow(x, y, z, hitShake = 0, tagTxt = '比奇城稻草人 Lv.1') {
    const wob = hitShake > 0 ? Math.sin(hitShake * 42) * .12 * Math.exp(-hitShake * 4) : 0;
    VX.sprite(scarecrowImg(), x + wob, y, z, { k: 1.78 / 102, lit: CUR_LIT_H });
    VX.shadow(x, y, z, .42);
    if (tagTxt) TAGS.push([x, y + 1.98, z, tagTxt, '#FFD43B']);
  }

  // 定制高辨识度像素道具
  const PROPS = {};
  const mkProp = (fn, w = 54, h = 54, ox = 27, oy = 44) => VX.capture((X, Y) => { const s = new Spr(); fn(s); s.outline('#140A10'); s.draw(X, Y); }, w, h, ox, oy);
  PROPS.sword   = mkProp(s => { s.poly([[-12, -4], [10, -26], [14, -22], [-8, 0]], '#C89252').rect(-12, -10, 10, 4, '#FFD43B').rect(-15, -6, 5, 5, '#6A4024'); }, 44, 42, 22, 34);
  PROPS.heart   = mkProp(s => { s.ell(-6, -18, 7, 7, '#FF5A72').ell(6, -18, 7, 7, '#FF5A72').poly([[-13, -16], [13, -16], [0, -2]], '#FF5A72').rect(-8, -21, 3, 3, '#FFD6DC'); }, 42, 38, 21, 32);
  PROPS.rod     = mkProp(s => { s.line(-14, -2, 12, -28, '#B87A3C').line(12, -28, 12, -8, '#FAF6EE').ell(12, -6, 4, 3, '#FF5A5A'); }, 44, 42, 22, 34);
  PROPS.goose   = mkProp(s => { s.ell(-2, -12, 12, 8, '#FAF6EE').rect(5, -24, 5, 13, '#FAF6EE').ell(8, -25, 6, 5, '#FAF6EE').poly([[13, -26], [20, -24], [13, -22]], '#FF7A38').rect(9, -26, 2, 2, '#140A10').ell(-6, -3, 5, 5, '#4A628A').ell(8, -3, 5, 5, '#4A628A'); }, 54, 42, 27, 34);
  PROPS.shop    = mkProp(s => { s.rect(-14, -22, 28, 20, '#F4E6CE').rect(-16, -26, 32, 6, '#D84448').rect(-12, -26, 6, 6, '#FAF6EE').rect(0, -26, 6, 6, '#FAF6EE').rect(-9, -15, 8, 9, '#72C9FE').rect(3, -16, 7, 14, '#8C5230'); }, 50, 40, 25, 34);
  PROPS.box     = mkProp(s => { s.rect(-13, -22, 26, 20, '#D49854').rect(-13, -22, 26, 5, '#EAA85C').rect(-3, -22, 6, 20, '#F4DFB8'); }, 44, 38, 22, 32);
  PROPS.scope   = mkProp(s => { s.poly([[-12, -22], [12, -28], [14, -22], [-10, -16]], '#4A78D0').rect(-2, -18, 4, 16, '#8E8AA8').line(-2, -14, -10, -2, '#8E8AA8').line(2, -14, 10, -2, '#8E8AA8').rect(10, -27, 4, 5, '#FFD43B'); }, 48, 42, 24, 34);
  PROPS.bug     = mkProp(s => { s.ell(0, -14, 10, 11, '#E83A44').rect(-2, -25, 4, 22, '#24141E').ell(-4, -17, 2, 2, '#140A10').ell(4, -17, 2, 2, '#140A10').line(-10, -18, -16, -22, '#140A10').line(10, -18, 16, -22, '#140A10').line(-10, -12, -16, -12, '#140A10').line(10, -12, 16, -12, '#140A10'); }, 48, 40, 24, 34);
  PROPS.cup     = mkProp(s => { s.rect(-9, -18, 16, 15, '#FAF2E2').rect(7, -15, 5, 8, '#FAF2E2').rect(-7, -16, 12, 4, '#C87838').rect(-5, -24, 2, 5, '#FFD43B').rect(1, -26, 2, 6, '#FFD43B'); }, 40, 40, 20, 34);
  PROPS.laptop  = mkProp(s => { s.rect(-13, -24, 26, 16, '#28263C').rect(-11, -22, 22, 12, '#72C9FE').rect(-16, -8, 32, 4, '#8E8AA8'); }, 48, 38, 24, 32);
  PROPS.trash   = mkProp(s => { s.rect(-10, -22, 20, 20, '#5A5872').rect(-12, -25, 24, 4, '#8E8AA8').rect(-5, -18, 2, 12, '#28263C').rect(0, -18, 2, 12, '#28263C').rect(5, -18, 2, 12, '#28263C'); }, 42, 38, 21, 32);
  PROPS.star    = mkProp(s => { s.poly([[0, -28], [4, -18], [14, -18], [6, -11], [9, -2], [0, -8], [-9, -2], [-6, -11], [-14, -18], [-4, -18]], '#FFD43B'); }, 42, 40, 21, 34);
  PROPS.phone   = mkProp(s => { s.rect(-8, -26, 16, 24, '#222034').rect(-6, -23, 12, 18, '#FFD43B').rect(-2, -4, 4, 2, '#8E8AA8'); }, 36, 40, 18, 34);
  PROPS.book    = mkProp(s => { s.rect(-12, -24, 24, 20, '#D89824').rect(-10, -22, 20, 16, '#FAF2E2').rect(-2, -22, 4, 16, '#D89824'); }, 42, 38, 21, 32);
  PROPS.bulb    = mkProp(s => { s.ell(0, -19, 9, 9, '#FFD43B').rect(-5, -11, 10, 6, '#8E8AA8').rect(-3, -5, 6, 3, '#3A3852').rect(-4, -23, 3, 3, '#FFF8D6'); }, 42, 40, 21, 34);
  const prop = (x, y, z, name, ex = {}) => {
    const raw = PROPS[name];
    if (raw) VX.sprite(ex.flip ? flipImg(raw) : raw, x, y, z, { k: ex.k ?? .022, lit: ex.lit ?? CUR_LIT_H });
  };

  // ========================================================================= 3D 粒子与光效
  function burst(t, t0, x, y, z, col = [255, 212, 59], n = 20) {
    const dt = t - t0; if (dt < 0 || dt > 1.1) return;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2 + hh(i, 3) * .5, spd = 1.9 + hh(i, 5) * 3.1;
      VX.pt(x + Math.cos(a) * spd * dt, y + (1.4 + hh(i, 9) * 1.7) * dt - 3.6 * dt * dt, z + Math.sin(a) * spd * dt, .11 * (1 - dt * .9), col, true);
    }
  }
  function riseSparks(t, x, y, z, w = 2.0, h = 4.0, col = [255, 212, 59], n = 16, spd = .8, sz = .07) {
    for (let i = 0; i < n; i++) {
      const p = (t * spd + hh(i, 11)) % 1;
      VX.pt(x + (hh(i, 3) - .5) * w + Math.sin(t * 1.8 + i) * .2, y + p * h, z + (hh(i, 7) - .5) * w, sz * (1 - .4 * p), col, true);
    }
  }
  function orbitSparks(t, x, y, z, r = 1.0, col = [255, 212, 59], n = 6, spd = 2.4, sz = .07) {
    for (let i = 0; i < n; i++) {
      const a = t * spd + i * Math.PI * 2 / n;
      VX.pt(x + Math.cos(a) * r, y + Math.sin(a * 2 + i) * .16, z + Math.sin(a) * r, sz, col, true);
    }
  }
  function ringPulse(t, period, x, y, z, maxR = 3.0, col = [255, 212, 59], n = 18, sz = .08) {
    const p = (t % period) / period, r = .3 + p * maxR;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2 + t * .35;
      VX.pt(x + Math.cos(a) * r, y + .16 * (1 - p), z + Math.sin(a) * r, sz * (1 - p * .65), col, true);
    }
  }
  function dataStream(t, x0, y0, z0, x1, y1, z1, col = [255, 212, 59], n = 16) {
    for (let i = 0; i < n; i++) {
      const u = ((i / n) + t * .65) % 1;
      VX.pt(lerp(x0, x1, u), lerp(y0, y1, u) + Math.sin(u * Math.PI) * 1.1, lerp(z0, z1, u), .08, col, true);
    }
  }
  function firework(x, y, z, age) {
    for (const [k, off] of [[0, 0], [1, .35]]) {
      const b = age - off; if (b < 0 || b > 1.35) continue;
      for (let i = 0; i < 26; i++) {
        const th = i / 26 * Math.PI * 2, ph = hh(i, k) * 2 - 1, r = b * 2.9;
        const pal = [[255, 212, 59], [255, 122, 158], [132, 192, 255]][(i + k) % 3];
        VX.pt(x + Math.cos(th) * r, y + 1.1 + ph * r * .7 - b * b * .9, z + Math.sin(th) * r * .6, .085, pal, true);
      }
    }
  }
  function fireflies(t, cx, cy, cz, rx, ry, rz, col = [255, 218, 128], n = 32) {
    for (let i = 0; i < n; i++) {
      const a = t * (.35 + hh(i, 1) * .35) + hh(i, 2) * 6.28;
      const x = cx + (hh(i, 3) - .5) * rx * 2 + Math.sin(a) * .6;
      const y = cy + hh(i, 4) * ry + Math.cos(a * 1.3) * .35;
      const z = cz + (hh(i, 5) - .5) * rz * 2 + Math.cos(a * .8) * .5;
      const glow = .045 + .04 * (.5 + .5 * Math.sin(t * 2.8 + i * 1.7));
      VX.pt(x, y, z, glow, col, true);
    }
  }

  // ========================================================================= 精准焦点锁定摄像机系统（彻底根治人物裁边、下沉、失焦）
  const cr = (p0, p1, p2, p3, u) => { const u2 = u * u, u3 = u2 * u; return .5 * (2 * p1 + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u2 + (-p0 + 3 * p1 - 3 * p2 + p3) * u3); };
  function along(keys, t) {
    if (keys.length === 1) return { p: [...keys[0][1]], q: [...keys[0][2]], fov: keys[0][3] };
    let i = 0; while (i < keys.length - 2 && t >= keys[i + 1][0]) i++;
    let k1 = keys[i], k2 = keys[i + 1], k0 = keys[Math.max(0, i - 1)], k3 = keys[Math.min(keys.length - 1, i + 2)];
    if (k2[0] - k1[0] < .12) return { p: [...k1[1]], q: [...k1[2]], fov: k1[3] };
    if (k1[0] - k0[0] < .12) k0 = k1;
    if (k3[0] - k2[0] < .12) k3 = k2;
    const u = sm(seg01(t, k1[0], k2[0])) * .45 + seg01(t, k1[0], k2[0]) * .55;
    const v = (a, b) => cr(k0[a][b], k1[a][b], k2[a][b], k3[a][b], u);
    return { p: [v(1, 0), v(1, 1), v(1, 2)], q: [v(2, 0), v(2, 1), v(2, 2)], fov: k1[3] + (k2[3] - k1[3]) * sm(u) };
  }
  const look = (p, q) => { const dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2]; return { yaw: Math.atan2(dx, -dz), pitch: Math.atan2(dy, Math.hypot(dx, dz)) }; };
  const K = (t, p, q, f = 52) => [t, p, q, f];
  // CK(t, cx, floorY, cz, { d, bias, yaw, elev, lookY, fov })
  //   bias = 0     -> 主角稳居画面正中黄金焦点 (x ≈ 960, y ≈ 420..760)
  //   bias = +0.44 -> 右侧有大幅动态图形看板时，主角精准锁在左侧三分线舞台 (x ≈ 420, 绝不裁边、绝不被看板遮挡)
  //   bias = -0.44 -> 左侧有大幅动态图形看板时，主角精准锁在右侧三分线舞台 (x ≈ 1500)
  function CK(t, cx, floorY, cz, o = {}) {
    const d = (o.d ?? 6.0) * 1.25;
    const yaw = o.yaw ?? 0;
    const elev = o.elev ?? .76;
    const lookY = o.lookY ?? .74;
    const fov = o.fov ?? 52;
    const shift = (o.bias ?? 0) * .58 * d;
    const tx = cx + Math.cos(yaw) * shift;
    const tz = cz - Math.sin(yaw) * shift;
    const px = tx + Math.sin(yaw) * d;
    const pz = tz + Math.cos(yaw) * d;
    const py = floorY + lookY + elev;
    const qy = floorY + lookY;
    return [t, [px, py, pz], [tx, qy, tz], fov];
  }

  const SHOTS = window.BUQUAN_SHOTS = [];
  const FLS = [];
  const flash = (t, col = '#FFFFFF', a = .40, d = .24) => FLS.push([t, col, a, d]);
  const shot = (t0, t1, opt) => { if (t1 > t0) SHOTS.push({ t0, t1, ...opt }); };
  const pickShot = t => SHOTS.find(s => t >= s.t0 && t < s.t1) || SHOTS[SHOTS.length - 1];

  // ========================================================================= 1920×1080 作品集级动态图形设计系统
  const fadeIO = (t, a, b, fi = .20, fo = .20) => Math.min(clamp01((t - a) / Math.max(1e-3, fi)), clamp01((b - t) / Math.max(1e-3, fo)));

  function outlined(c, txt, x, y, size, col = '#FFFFFF', o = {}) {
    c.save(); c.font = `${o.w || 800} ${size}px ${o.mono ? MONO : FONT}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle';
    if (o.shadow !== false) { c.shadowColor = 'rgba(0,0,0,.62)'; c.shadowBlur = 8; c.shadowOffsetY = 3; }
    const lw = o.lw ?? Math.max(5, Math.round(size * .18));
    if (lw > 0) { c.lineJoin = 'round'; c.strokeStyle = o.stroke || '#140A10'; c.lineWidth = lw; c.strokeText(txt, x, y); }
    c.shadowColor = 'transparent'; c.fillStyle = col; c.fillText(txt, x, y); c.restore();
  }
  function fitText(c, txt, x, y, maxW, size, col = '#FAF6EE', o = {}) {
    c.save();
    c.font = `${o.w || 800} ${size}px ${o.mono ? MONO : FONT}`;
    const tw = c.measureText(txt).width;
    const sz = tw > maxW ? Math.max(14, Math.floor(size * maxW / tw)) : size;
    c.restore();
    outlined(c, txt, x, y, sz, col, o);
  }
  const HUD_ZONES = window.BUQUAN_HUD_ZONES = [];
  const addZone = (x0, y0, x1, y1, kind = 'ui') => HUD_ZONES.push({ x0, y0, x1, y1, kind });
  const hitZone = (x0, y0, x1, y1, pad = 4) => HUD_ZONES.some(z => !(x1 + pad < z.x0 || x0 - pad > z.x1 || y1 + pad < z.y0 || y0 - pad > z.y1));

  function panel(c, x, y, w, h, border = '#FFD43B', bg = 'rgba(16,13,28,.93)', r = 18, track = true) {
    if (track && w >= 260 && h >= 44) addZone(x, y, x + w, y + h, w >= 560 && h >= 280 ? 'card' : 'ui');
    c.save();
    c.shadowColor = 'rgba(0,0,0,.48)'; c.shadowBlur = 24; c.shadowOffsetY = 9;
    c.fillStyle = bg; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill();
    c.shadowColor = 'transparent';
    if (w >= 640 && h >= 320) {
      // Subtle motion-design dot grid texture inside large panels
      c.save();
      c.beginPath(); c.roundRect(x + 4, y + 66, w - 8, h - 70, Math.max(4, r - 4)); c.clip();
      c.fillStyle = 'rgba(255,255,255,.028)';
      for (let gx = x + 28; gx < x + w - 20; gx += 32) {
        for (let gy = y + 88; gy < y + h - 18; gy += 32) c.fillRect(gx, gy, 2, 2);
      }
      c.restore();
    }
    c.strokeStyle = border; c.lineWidth = 3.2;
    c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.11)'; c.lineWidth = 1.5;
    c.beginPath(); c.roundRect(x + 3, y + 3, w - 6, h - 6, Math.max(4, r - 3)); c.stroke();
    c.restore();
  }
  function cardHeader(c, x0, y0, w, badge, title, col = '#FFD43B', rightRing = null) {
    c.save();
    c.font = `900 19px ${FONT}`;
    const bw = Math.max(108, Math.ceil(c.measureText(badge).width + 26));
    c.fillStyle = col;
    c.beginPath(); c.roundRect(x0 + 20, y0 + 16, bw, 36, 9); c.fill();
    outlined(c, badge, x0 + 20 + bw / 2, y0 + 34, 19, '#140A10', { lw: 0, shadow: false, w: 900 });
    const ringPad = rightRing != null ? 58 : 0;
    fitText(c, title, x0 + 32 + bw, y0 + 34, w - bw - 54 - ringPad, 24, '#FAF6EE', { align: 'left', lw: 0, shadow: false, w: 800 });
    if (rightRing != null) {
      const rx = x0 + w - 38, ry = y0 + 34, rr = 17;
      c.strokeStyle = 'rgba(255,255,255,.15)'; c.lineWidth = 4;
      c.beginPath(); c.arc(rx, ry, rr, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = col; c.lineWidth = 4; c.lineCap = 'round';
      c.beginPath(); c.arc(rx, ry, rr, -Math.PI / 2, -Math.PI / 2 + clamp01(rightRing) * Math.PI * 2); c.stroke();
      outlined(c, `${Math.round(clamp01(rightRing) * 100)}`, rx, ry + 1, 12, '#FAF6EE', { lw: 0, shadow: false, mono: true, w: 800 });
    }
    c.strokeStyle = 'rgba(250,246,238,.12)'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(x0 + 20, y0 + 64); c.lineTo(x0 + w - 20, y0 + 64); c.stroke();
    c.restore();
  }
  function tagUI(c, txt, a = 1, col = '#FFD43B') {
    if (a <= 0) return;
    c.save(); c.globalAlpha = a; c.font = `800 26px ${FONT}`; const w = c.measureText(txt).width + 46;
    panel(c, 42, 32, w, 50, col, 'rgba(14,11,24,.90)', 12);
    outlined(c, txt, 42 + w / 2, 57, 26, col, { lw: 0, shadow: false }); c.restore();
  }
  function slam(c, t, t0, txt, y = 162, size = 76, col = '#FFD43B', hold = 2.0, rot = -.015, cx = 960) {
    const dt = t - t0; if (dt < 0 || dt > hold) return;
    const s = 1 + .34 * Math.exp(-dt * 12), a = fadeIO(t, t0, t0 + hold, .08, .22);
    c.save(); c.font = `800 ${size}px ${FONT}`;
    const hw = (c.measureText(txt).width * s) / 2 + 28, hh2 = (size * s) * .62 + 12;
    addZone(cx - hw, y - hh2, cx + hw, y + hh2, 'slam');
    c.globalAlpha = a; c.translate(cx, y); c.rotate(rot); c.scale(s, s);
    outlined(c, txt, 0, 0, size, col, { lw: Math.round(size * .18) }); c.restore();
  }
  function stamp(c, t, t0, txt, x = 1580, y = 780, col = '#FF5A5A', hold = 2.4) {
    const dt = t - t0; if (dt < 0 || dt > hold) return;
    const s = 1 + .62 * Math.exp(-dt * 14), a = fadeIO(t, t0, t0 + hold, .06, .22);
    c.save(); c.font = `900 36px ${FONT}`;
    const hw = Math.max(136, c.measureText(txt).width / 2 + 28);
    addZone(x - hw - 14, y - 48, x + hw + 14, y + 48, 'stamp');
    c.globalAlpha = a; c.translate(x, y); c.rotate(-.07); c.scale(s, s);
    c.strokeStyle = col; c.lineWidth = 5.5; c.fillStyle = 'rgba(20,10,18,.95)';
    c.beginPath(); c.roundRect(-hw, -38, hw * 2, 76, 10); c.fill(); c.stroke();
    outlined(c, txt, 0, 2, 36, col, { lw: 4, shadow: false }); c.restore();
  }
  function letterbox(c, k = 1) {
    if (k <= 0) return;
    const h = Math.round(70 * k);
    addZone(0, 0, 1920, h, 'letterbox');
    c.save(); c.fillStyle = `rgba(10,8,16,${.86 * k})`;
    c.fillRect(0, 0, 1920, h);
    c.restore();
  }

  // 顶部极简电影章节进度条
  const CHAPTERS = window.BUQUAN_CHAPTERS = [];
  function progressRibbon(c, t) {
    if (!CHAPTERS.length) return;
    let active = 0;
    for (let i = 0; i < CHAPTERS.length; i++) if (t >= CHAPTERS[i][0]) active = i;
    const xR = 1876, gap = 24;
    const totalW = (CHAPTERS.length - 1) * gap + 190;
    const x0 = xR - totalW;
    c.save();
    panel(c, x0 - 18, 32, totalW + 36, 50, 'rgba(255,212,59,.38)', 'rgba(14,11,24,.82)', 12);
    outlined(c, CHAPTERS[active][1], x0 + 82, 57, 21, '#FFD43B', { lw: 0, shadow: false, w: 800 });
    for (let i = 0; i < CHAPTERS.length; i++) {
      const dx = x0 + 180 + i * gap;
      c.fillStyle = i === active ? '#FFD43B' : i < active ? 'rgba(255,212,59,.55)' : 'rgba(250,246,238,.25)';
      c.beginPath(); c.arc(dx, 57, i === active ? 6.5 : 4.2, 0, Math.PI * 2); c.fill();
    }
    c.restore();
  }

  function chapterBanner(c, t, t0, t1, num, title, sub, col = '#FFD43B') {
    const a = fadeIO(t, t0, t1, .24, .30); if (a <= 0) return;
    addZone(0, 275, 1920, 555, 'banner');
    const p = easeOut5(seg01(t, t0, t0 + .60));
    c.save(); c.globalAlpha = a;
    c.fillStyle = 'rgba(12,10,22,.78)'; c.fillRect(0, 290, 1920, 250);
    const lw = 760 * p;
    c.fillStyle = col; c.fillRect(960 - lw / 2, 312, lw, 3); c.fillRect(960 - lw / 2, 516, lw, 3);
    outlined(c, num, 960, 352, 25, col, { lw: 0, shadow: false, mono: true, w: 700 });
    c.save(); c.beginPath(); c.rect(180, 374, 1560, 98); c.clip();
    outlined(c, title, 960, 424 + (1 - p) * 56, 66, '#FAF6EE', { lw: 6, w: 900 });
    c.restore();
    outlined(c, sub, 960, 484, 26, '#D8D0E8', { lw: 0, shadow: false, w: 600 });
    c.restore();
  }

  function editorialQuote(c, t, t0, t1, kicker, line1, line2 = '', o = {}) {
    const a = fadeIO(t, t0, t1, .30, .32); if (a <= 0) return;
    addZone(0, 90, 1920, 918, 'quote');
    const p1 = easeOut5(seg01(t, t0, t0 + .70));
    const p2 = easeOut5(seg01(t, t0 + .40, t0 + 1.1));
    const bgA = o.bgA ?? .78;
    const col1 = o.col1 || '#FAF6EE', col2 = o.col2 || '#FFD43B';
    c.save(); c.globalAlpha = a;
    const g = c.createRadialGradient(960, 450, 80, 960, 450, 980);
    g.addColorStop(0, `rgba(14,11,24,${bgA})`);
    g.addColorStop(1, `rgba(10,8,18,${bgA * .65})`);
    c.fillStyle = g; c.fillRect(0, 0, 1920, 918);
    if (kicker) {
      c.font = `700 24px ${FONT}`;
      const halfK = c.measureText(kicker).width / 2 + 28;
      const kw = 140 * p1;
      c.fillStyle = col2;
      c.fillRect(960 - halfK - kw, 314, kw, 2.5);
      c.fillRect(960 + halfK, 314, kw, 2.5);
      outlined(c, kicker, 960, 314, 24, col2, { lw: 0, shadow: false, w: 700 });
    }
    const y1 = line2 ? 416 : 455;
    c.save(); c.beginPath(); c.rect(100, y1 - 76, 1720, 152); c.clip();
    fitText(c, line1, 960, y1 + (1 - p1) * 68, 1680, o.size1 || 86, col1, { lw: 8, w: 900 });
    c.restore();
    if (line2) {
      const y2 = 544;
      c.save(); c.beginPath(); c.rect(100, y2 - 76, 1720, 152); c.clip();
      fitText(c, line2, 960, y2 + (1 - p2) * 68, 1680, o.size2 || 90, col2, { lw: 8, w: 900 });
      c.restore();
    }
    if (o.foot) fitText(c, o.foot, 960, 650, 1560, 28, '#D8D0E8', { lw: 0, shadow: false, w: 600 });
    c.restore();
  }

  // 真实截图巨幕（带流光与高亮框）
  function worldScreen(c, t, t0, t1, o) {
    const a = fadeIO(t, t0, t1, .22, .22);
    const im = IMG[o.key];
    if (a <= 0 || !im || !im.naturalWidth) return;
    let w = o.w || 880;
    let sc = (w - 36) / im.naturalWidth;
    let ih = im.naturalHeight * sc;
    const maxH = o.maxH || 660;
    if (ih > maxH) { ih = maxH; w = Math.round(ih / im.naturalHeight * im.naturalWidth + 36); }
    const h = ih + 82;
    let cx = o.x ?? 1330, cy = o.y ?? 492;
    cy = Math.max(h / 2 + 104, Math.min(902 - h / 2, cy));
    const popK = .93 + .07 * easeOut3(seg01(t, t0, t0 + .30));
    c.save();
    if (o.beamFrom) {
      const bp = VX.project(o.beamFrom[0], o.beamFrom[1], o.beamFrom[2], 4);
      if (bp && bp.cz > .5) {
        const grad = c.createLinearGradient(bp.x, bp.y, cx, cy);
        grad.addColorStop(0, `rgba(255,212,59,${.26 * a})`);
        grad.addColorStop(1, `rgba(255,212,59,${.02 * a})`);
        c.fillStyle = grad;
        c.beginPath(); c.moveTo(bp.x, bp.y); c.lineTo(cx - w * popK / 2, cy - h * popK / 2); c.lineTo(cx + w * popK / 2, cy + h * popK / 2); c.closePath(); c.fill();
      }
    }
    c.globalAlpha = a;
    c.translate(cx, cy); c.scale(popK, popK); c.translate(-cx, -cy);
    const x0 = cx - w / 2, y0 = cy - h / 2;
    panel(c, x0, y0, w, h, o.border || '#FFD43B', 'rgba(14,11,24,.96)', 18);
    cardHeader(c, x0, y0, w, o.badge || '真实素材', o.title || '', o.border || '#FFD43B');
    c.imageSmoothingEnabled = true;
    c.drawImage(im, x0 + 18, y0 + 68, w - 36, ih);
    c.strokeStyle = '#342E4E'; c.lineWidth = 2; c.strokeRect(x0 + 18, y0 + 68, w - 36, ih);
    const shineU = seg01(t, t0 + .12, t0 + .82);
    if (shineU > 0 && shineU < 1) {
      c.save(); c.beginPath(); c.rect(x0 + 18, y0 + 68, w - 36, ih); c.clip();
      const sx = x0 + 18 + (w + 180) * shineU - 90;
      const sg = c.createLinearGradient(sx - 60, y0, sx + 60, y0 + ih);
      sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(.5, 'rgba(255,244,200,.18)'); sg.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = sg; c.fillRect(sx - 90, y0 + 68, 180, ih); c.restore();
    }
    for (const [rx, ry, rw, rh, atT, bCol] of (o.boxes || [])) {
      const q = easeOut3(seg01(t, atT, atT + .30)); if (q <= 0) continue;
      const bx = x0 + 18 + (w - 36) * rx, by = y0 + 68 + ih * ry;
      c.fillStyle = 'rgba(255,212,59,.15)'; c.fillRect(bx, by, (w - 36) * rw * q, ih * rh);
      c.strokeStyle = bCol || '#FFD43B'; c.lineWidth = 4; c.strokeRect(bx, by, (w - 36) * rw * q, ih * rh);
    }
    c.restore();
  }

  // 动态柱状对比看板
  function kineticBars(c, t, t0, t1, o) {
    const a = fadeIO(t, t0, t1, .20, .20); if (a <= 0) return;
    const x = o.x ?? 1320, y = o.y ?? 492, w = o.w ?? 980, h = o.h ?? 540;
    const x0 = x - w / 2, y0 = y - h / 2;
    c.save(); c.globalAlpha = a;
    panel(c, x0, y0, w, h, o.border || '#72C9FE', 'rgba(14,11,26,.95)', 18);
    cardHeader(c, x0, y0, w, o.badge || '后台实测', o.title || '', o.border || '#72C9FE');
    const baseLineY = y0 + h - 84, topLineY = y0 + 118, maxBarH = baseLineY - topLineY;
    c.strokeStyle = 'rgba(250,246,238,.20)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x0 + 36, baseLineY); c.lineTo(x0 + w - 36, baseLineY); c.stroke();
    const items = o.items || [], n = items.length;
    const slotW = (w - 88) / Math.max(1, n), barW = Math.min(122, slotW * .58);
    items.forEach((it, idx) => {
      const k = easeOut5(seg01(t, it.at ?? t0, (it.at ?? t0) + .60));
      const bh = Math.max(10, maxBarH * (it.ratio || .1) * k);
      const bx = x0 + 44 + slotW * idx + (slotW - barW) / 2;
      const by = baseLineY - bh;
      const bg = c.createLinearGradient(bx, by, bx, baseLineY);
      bg.addColorStop(0, it.col || '#72C9FE');
      bg.addColorStop(1, it.col2 || 'rgba(74,132,232,.28)');
      c.fillStyle = bg;
      c.beginPath(); c.roundRect(bx, by, barW, bh, [10, 10, 2, 2]); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.stroke();
      if (k > .05) {
        const curVal = it.num != null ? Math.round(it.num * k) : null;
        const disp = it.fmt ? it.fmt(curVal, k) : (it.valText || '');
        outlined(c, disp, bx + barW / 2, by - 22, it.big ? 30 : 25, it.col || '#FFD43B', { lw: 4, mono: true });
      }
      fitText(c, it.label, bx + barW / 2, baseLineY + 26, slotW - 8, 21, '#FAF6EE', { lw: 0, shadow: false, w: 700 });
      if (it.sub) fitText(c, it.sub, bx + barW / 2, baseLineY + 54, slotW - 6, 17, '#B0A8C8', { lw: 0, shadow: false, w: 600 });
    });
    c.restore();
  }

  // “108 次播放 · 3 个赞”专属弹出卡片（内嵌正版懂AI女生老婆像素头像！）
  function threeLikesCard(c, t, t0, t1, tA, tB, tC, o = {}) {
    const a = fadeIO(t, t0, t1, .20, .22); if (a <= 0) return;
    const w = o.w ?? 830, h = 560;
    const x = o.x ?? 1435, y = o.y ?? 476;
    const x0 = x - w / 2, y0 = y - h / 2;
    c.save(); c.globalAlpha = a;
    panel(c, x0, y0, w, h, '#FFD43B', 'rgba(15,12,28,.95)', 20);
    cardHeader(c, x0, y0, w, '真实战绩', 'V004《Token 到底是什么》 · 2 分 42 秒硬核科普', '#FFD43B');
    outlined(c, '总播放  108 次     ·     总点赞  3 个', x0 + w / 2, y0 + 110, 34, '#FAF6EE', { lw: 0, shadow: false, w: 900 });
    const rows = [
      [tA, '♥  第 1 个赞', '我自己含泪点的', '#72C9FE', 'self'],
      [tB, '♥  第 2 个赞', '懂 AI 的老婆点的', '#FF85A8', 'wife'],
      [tC, '♥  第 3 个赞', '发给一起钓鱼的朋友，让他点的', '#FFD43B', 'fish'],
    ];
    rows.forEach(([rt, left, right, col, kind], i) => {
      if (t < rt - .05) return;
      const q = easeBack(seg01(t, rt - .05, rt + .35));
      const ry = y0 + 162 + i * 122;
      c.save(); c.translate(x0 + w / 2, ry + 48); c.scale(.86 + .14 * q, .86 + .14 * q); c.translate(-(x0 + w / 2), -(ry + 48));
      panel(c, x0 + 28, ry, w - 56, 98, col, 'rgba(28,22,46,.94)', 14, false);
      if (kind === 'wife') {
        drawWifePortrait(c, x0 + 78, ry + 49, 64, 'cheer');
        outlined(c, left, x0 + 126, ry + 49, 27, col, { align: 'left', lw: 0, shadow: false, w: 900 });
      } else {
        c.fillStyle = 'rgba(255,255,255,.08)'; c.beginPath(); c.arc(x0 + 78, ry + 49, 30, 0, Math.PI * 2); c.fill();
        c.strokeStyle = col; c.lineWidth = 2.5; c.stroke();
        outlined(c, kind === 'self' ? '黑' : '钓', x0 + 78, ry + 50, 24, col, { lw: 0, shadow: false, w: 900 });
        outlined(c, left, x0 + 126, ry + 49, 27, col, { align: 'left', lw: 0, shadow: false, w: 900 });
      }
      fitText(c, right, x0 + w - 48, ry + 49, 390, 25, '#FAF6EE', { align: 'right', lw: 0, shadow: false, w: 800 });
      c.restore();
    });
    c.restore();
  }

  // 凌晨 3:59 · 24 小时径向极坐标钟盘 + 104 天凌晨日历热力矩阵（64/104 天高亮，指针与数字时钟 100% 同步！）
  function midnightDial(c, t, t0, t1, tPeak, tLate, o = {}) {
    const a = fadeIO(t, t0, t1, .24, .24); if (a <= 0) return;
    const w = 920, h = 650;
    const x = o.x ?? 1385, y = o.y ?? 480;
    const x0 = x - w / 2, y0 = y - h / 2;
    c.save(); c.globalAlpha = a;
    panel(c, x0, y0, w, h, 'rgba(255,212,59,.70)', 'rgba(13,10,25,.95)', 22);
    cardHeader(c, x0, y0, w, '记忆库复盘', '4 个月 3,031 条 AI 对话真实时间分布', '#FFD43B');

    // 左半：24h 极坐标雷达钟盘
    const cx = x0 + 250, cy = y0 + 352, R = 172;
    const dist = [1.0, .62, .44, .32, .02, .01, .02, .06, .18, .32, .48, .55, .52, .46, .58, .66, .74, .96, .72, .64, .68, .75, .82, .88];
    const sweep = easeOut3(seg01(t, t0 + .15, t0 + 1.6));
    for (const r of [R * .45, R * .75, R]) {
      c.strokeStyle = 'rgba(250,246,238,.12)'; c.lineWidth = 1.5;
      c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke();
    }
    for (let hr = 0; hr < 24; hr++) {
      const ang = -Math.PI / 2 + hr / 24 * Math.PI * 2;
      const isNight = hr <= 3 || hr === 23;
      const isPeak = hr === 0 && t >= tPeak - .2;
      const isLate = hr === 3 && t >= tLate - .2;
      const len = (20 + dist[hr] * (R - 44)) * sweep;
      c.strokeStyle = isPeak ? '#FFD43B' : isLate ? '#FF6B78' : isNight ? '#72C9FE' : 'rgba(180,174,210,.34)';
      c.lineWidth = isPeak || isLate ? 10 : 5.5; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(cx + Math.cos(ang) * 44, cy + Math.sin(ang) * 44);
      c.lineTo(cx + Math.cos(ang) * (44 + len * .78), cy + Math.sin(ang) * (44 + len * .78));
      c.stroke();
    }
    for (const [hr, lbl] of [[0, '00:00'], [6, '06:00'], [12, '12:00'], [18, '18:00']]) {
      const ang = -Math.PI / 2 + hr / 24 * Math.PI * 2;
      outlined(c, lbl, cx + Math.cos(ang) * (R + 26), cy + Math.sin(ang) * (R + 26), 18, hr === 0 ? '#FFD43B' : '#A6A0BE', { lw: 0, shadow: false, mono: true });
    }
    // 指针在 tPeak 精准停驻在 00:00，讲到“最晚的一条”时再扫向 03:59，使指针与中心时间读数完全一致！
    const lateSweepT0 = Math.max(tPeak + 1.2, tLate - 1.15);
    const handH = t < tPeak ? lerp(18, 24, sm(seg01(t, t0, tPeak)))
      : t < lateSweepT0 ? 0
      : t < tLate ? lerp(0, 3.9834, sm(seg01(t, lateSweepT0, tLate)))
      : 3.9834;
    const hAng = -Math.PI / 2 + (handH % 24) / 24 * Math.PI * 2;
    c.strokeStyle = t >= tLate - .1 ? '#FF6B78' : '#FFD43B'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(hAng) * (R - 20), cy + Math.sin(hAng) * (R - 20)); c.stroke();
    const msgCnt = Math.round(3031 * easeOut3(seg01(t, t0, t0 + 1.4)));
    let centerTxt = `${msgCnt} 条`;
    if (t >= tPeak) {
      const hhMod = Math.floor(handH % 24);
      const mmMod = Math.min(59, Math.floor(((handH % 24) - hhMod) * 60));
      centerTxt = t >= tLate ? '03:59' : `${String(hhMod).padStart(2, '0')}:${String(mmMod).padStart(2, '0')}`;
    }
    outlined(c, centerTxt, cx, cy, 29, t >= tLate - .1 ? '#FF6B78' : '#FFD43B', { lw: 4, mono: true });
    outlined(c, t >= tLate ? '最晚一条发在凌晨 03:59' : t >= tPeak ? '0 点 251 条 · 全天峰值' : '24 小时对话密度雷达', cx, y0 + h - 38, 21, t >= tLate ? '#FF6B78' : '#FFD43B', { lw: 0, shadow: false, w: 800 });

    // 右半：104 天凌晨日历热力矩阵（13 列 × 8 行 = 104 天，64 天亮琥珀金）
    const gx0 = x0 + 505, gy0 = y0 + 126, cell = 25, gap = 5;
    outlined(c, '104 天凌晨在线记录（64 天亮灯）', gx0 + 188, gy0 - 24, 21, '#72C9FE', { lw: 0, shadow: false, w: 800 });
    let litCount = 0;
    const revealN = Math.round(104 * easeOut3(seg01(t, t0 + .25, t0 + 1.8)));
    for (let idx = 0; idx < 104; idx++) {
      const col = idx % 13, row = Math.floor(idx / 13);
      const isMid = ((idx * 37 + 11) % 104) < 64;
      const show = idx < revealN;
      if (show && isMid) litCount++;
      const cxCell = gx0 + col * (cell + gap), cyCell = gy0 + row * (cell + gap);
      c.fillStyle = !show ? 'rgba(255,255,255,.04)' : (idx === 97 && t >= tLate - .1) ? '#FF5A6E' : isMid ? '#FFD43B' : 'rgba(114,201,254,.14)';
      c.beginPath(); c.roundRect(cxCell, cyCell, cell, cell, 5); c.fill();
    }
    const statY = gy0 + 8 * (cell + gap) + 22;
    panel(c, gx0, statY, 386, 108, t >= tLate ? '#FF6B78' : '#72C9FE', 'rgba(24,19,42,.92)', 14, false);
    outlined(c, `凌晨敲字天数：${litCount} / 104 天`, gx0 + 193, statY + 34, 23, '#FAF6EE', { lw: 0, shadow: false, w: 800 });
    outlined(c, t >= tLate ? '最晚发送时刻：03:59 AM' : '累计发送消息：3,031 条', gx0 + 193, statY + 74, 24, t >= tLate ? '#FF6B78' : '#FFD43B', { lw: 0, shadow: false, w: 900 });
    c.restore();
  }

  // 组件 A：级联通知/弹幕流卡片 feedCascade（焦虑轰炸、早起新模型瀑布、观众弹幕狂欢、耳边催促声）
  function feedCascade(c, t, t0, t1, o) {
    const a = fadeIO(t, t0, t1, .18, .20); if (a <= 0) return;
    const x = o.x ?? 1340, y = o.y ?? 490, w = o.w ?? 880, items = o.items || [];
    const rowH = o.rowH ?? 84, gap = o.gap ?? 14;
    const h = 92 + items.length * (rowH + gap);
    const x0 = x - w / 2, y0 = Math.max(108, Math.min(902 - h, y - h / 2));
    c.save(); c.globalAlpha = a;
    panel(c, x0, y0, w, h, o.border || '#FFD43B', 'rgba(14,11,26,.94)', 20);
    cardHeader(c, x0, y0, w, o.badge || '实时信息流', o.title || '', o.border || '#FFD43B');
    items.forEach((it, i) => {
      const at = it.at ?? (t0 + .12 + i * .26);
      if (t < at) return;
      const p = easeBack(seg01(t, at, at + .34));
      const ry = y0 + 82 + i * (rowH + gap);
      c.save();
      c.globalAlpha = a * clamp01((t - at) / .16);
      c.translate(x0 + w / 2 + (1 - p) * 70, ry + rowH / 2);
      c.scale(.92 + .08 * p, .92 + .08 * p);
      c.translate(-(x0 + w / 2), -(ry + rowH / 2));
      const col = it.col || o.border || '#FFD43B';
      panel(c, x0 + 22, ry, w - 44, rowH, col, it.bg || 'rgba(26,21,44,.94)', 13);
      if (it.tag) {
        c.font = `900 18px ${FONT}`;
        const tw = Math.max(84, c.measureText(it.tag).width + 22);
        c.fillStyle = col; c.beginPath(); c.roundRect(x0 + 38, ry + (rowH - 34) / 2, tw, 34, 8); c.fill();
        outlined(c, it.tag, x0 + 38 + tw / 2, ry + rowH / 2, 18, '#140A10', { lw: 0, shadow: false, w: 900 });
        fitText(c, it.text, x0 + 54 + tw, ry + rowH / 2, w - tw - 110, 25, '#FAF6EE', { align: 'left', lw: 0, shadow: false, w: 800 });
      } else {
        fitText(c, it.text, x0 + 42, ry + rowH / 2, w - 120, 26, '#FAF6EE', { align: 'left', lw: 0, shadow: false, w: 800 });
      }
      if (it.right) outlined(c, it.right, x0 + w - 42, ry + rowH / 2, 22, col, { align: 'right', lw: 0, shadow: false, mono: true, w: 800 });
      c.restore();
    });
    c.restore();
  }

  // 组件 B：暗色代码终端 / 满屏英文新工具 / 删库报错窗口 terminalIDE（红黄蓝三圆点，严格零绿！）
  function terminalIDE(c, t, t0, t1, o) {
    const a = fadeIO(t, t0, t1, .20, .20); if (a <= 0) return;
    const x = o.x ?? 1340, y = o.y ?? 492, w = o.w ?? 920, h = o.h ?? 540;
    const x0 = x - w / 2, y0 = Math.max(108, Math.min(902 - h, y - h / 2));
    const popK = .94 + .06 * easeOut3(seg01(t, t0, t0 + .28));
    c.save(); c.globalAlpha = a;
    c.translate(x, y); c.scale(popK, popK); c.translate(-x, -y);
    panel(c, x0, y0, w, h, o.border || '#72C9FE', 'rgba(11,10,22,.96)', 18);
    // 窗口顶栏（红、琥珀黄、冰蓝三点，零绿！）
    c.fillStyle = 'rgba(32,27,54,.95)';
    c.beginPath(); c.roundRect(x0 + 3, y0 + 3, w - 6, 52, [15, 15, 0, 0]); c.fill();
    [['#FF5A5A', 28], ['#FFD43B', 54], ['#72C9FE', 80]].forEach(([dc, dx]) => {
      c.fillStyle = dc; c.beginPath(); c.arc(x0 + dx, y0 + 29, 8, 0, Math.PI * 2); c.fill();
    });
    fitText(c, o.title || 'terminal', x0 + 106, y0 + 29, w - (o.status ? 275 : 135), 21, '#D8D0E8', { align: 'left', lw: 0, shadow: false, mono: true, w: 700 });
    if (o.status) outlined(c, o.status, x0 + w - 24, y0 + 29, 19, o.border || '#FFD43B', { align: 'right', lw: 0, shadow: false, mono: true, w: 800 });

    const lines = o.lines || [];
    const lineH = o.lineH ?? 42;
    lines.forEach((ln, i) => {
      const at = ln.at ?? (t0 + .12 + i * .18);
      if (t < at) return;
      const ly = y0 + 86 + i * lineH;
      if (ly > y0 + h - 38) return;
      const u = clamp01((t - at) / (ln.typeDur || .25));
      const txt = ln.text || '';
      const shown = ln.instant ? txt : txt.slice(0, Math.max(1, Math.ceil(txt.length * u)));
      if (ln.hi) {
        c.fillStyle = ln.hi;
        c.beginPath(); c.roundRect(x0 + 18, ly - 18, w - 36, lineH - 4, 7); c.fill();
      }
      outlined(c, String(i + 1).padStart(2, '0'), x0 + 36, ly, 18, '#665E86', { lw: 0, shadow: false, mono: true });
      fitText(c, shown, x0 + 68, ly, w - 96, o.fontSize || 22, ln.col || '#FAF6EE', { align: 'left', lw: 0, shadow: false, mono: ln.mono !== false, w: ln.bold ? 800 : 600 });
    });

    if (o.alertText && t >= (o.alertAt ?? t0 + .6)) {
      const qa = easeBack(seg01(t, o.alertAt ?? t0 + .6, (o.alertAt ?? t0 + .6) + .34));
      const aw = w - 120, ah = 104, ax = x0 + 60, ay = y0 + h - 134;
      c.save(); c.translate(x, ay + ah / 2); c.scale(qa, qa); c.translate(-x, -(ay + ah / 2));
      panel(c, ax, ay, aw, ah, o.alertCol || '#FF5A5A', 'rgba(32,12,22,.96)', 14);
      fitText(c, o.alertText, x, ay + 36, aw - 40, 28, o.alertCol || '#FF5A5A', { lw: 0, shadow: false, w: 900 });
      if (o.alertSub) fitText(c, o.alertSub, x, ay + 74, aw - 40, 21, '#FAF6EE', { lw: 0, shadow: false, w: 700 });
      c.restore();
    }
    c.restore();
  }

  // 组件 C：双栏强反差对比看板 vsSplitCard（升级动态能量对照条与徽章层次）
  function vsSplitCard(c, t, t0, t1, o) {
    const a = fadeIO(t, t0, t1, .20, .22); if (a <= 0) return;
    const x = o.x ?? 1335, y = o.y ?? 492, w = o.w ?? 950, h = o.h ?? 550;
    const x0 = x - w / 2, y0 = Math.max(108, Math.min(902 - h, y - h / 2));
    c.save(); c.globalAlpha = a;
    panel(c, x0, y0, w, h, o.border || '#FFD43B', 'rgba(14,11,26,.95)', 20);
    cardHeader(c, x0, y0, w, o.badge || '鲜明对比', o.title || '', o.border || '#FFD43B');
    const colW = (w - 76) / 2, cy0 = y0 + 82, ch = h - 104;
    const L = o.left || {}, R = o.right || {};
    [[L, x0 + 24, t0 + .10, 0], [R, x0 + 52 + colW, o.rightAt ?? (t0 + .35), 1]].forEach(([side, sx, sat, sIdx]) => {
      const p = easeOut5(seg01(t, sat, sat + .45));
      if (p <= 0) return;
      c.save(); c.globalAlpha = a * p;
      const scol = side.col || '#72C9FE';
      const yShift = (1 - p) * 22;
      panel(c, sx, cy0 + yShift, colW, ch, scol, side.bg || 'rgba(24,20,42,.92)', 16, false);
      c.fillStyle = scol;
      c.beginPath(); c.roundRect(sx + 16, cy0 + 16 + yShift, colW - 32, 48, 10); c.fill();
      fitText(c, side.head || '', sx + colW / 2, cy0 + 40 + yShift, colW - 48, 25, '#140A10', { lw: 0, shadow: false, w: 900 });
      (side.rows || []).forEach((r, idx) => {
        const ry = cy0 + 96 + idx * 68 + yShift;
        if (ry > cy0 + ch - 68) return;
        c.fillStyle = 'rgba(255,255,255,.055)';
        c.beginPath(); c.roundRect(sx + 16, ry - 23, colW - 32, 50, 10); c.fill();
        c.fillStyle = scol;
        c.beginPath(); c.roundRect(sx + 16, ry - 15, 5, 34, 3); c.fill();
        fitText(c, r, sx + colW / 2 + 3, ry + 2, colW - 56, 22, '#FAF6EE', { lw: 0, shadow: false, w: 700 });
      });
      // 底部动态对比量表条
      const mVal = side.meter ?? (sIdx === 0 ? .58 : .90);
      const my = cy0 + ch - 58 + yShift;
      c.fillStyle = 'rgba(255,255,255,.08)';
      c.beginPath(); c.roundRect(sx + 20, my, colW - 40, 11, 5); c.fill();
      c.fillStyle = scol;
      c.beginPath(); c.roundRect(sx + 20, my, Math.max(14, (colW - 40) * mVal * p), 11, 5); c.fill();
      if (side.foot) {
        fitText(c, side.foot, sx + colW / 2, cy0 + ch - 25 + yShift, colW - 36, 22, scol, { lw: 0, shadow: false, w: 900 });
      }
      c.restore();
    });
    const vp = easeBack(seg01(t, t0 + .25, t0 + .60));
    if (vp > 0) {
      c.save(); c.translate(x, cy0 + ch / 2); c.scale(vp, vp);
      c.fillStyle = '#140A10'; c.beginPath(); c.arc(0, 0, 32, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#FFD43B'; c.lineWidth = 4; c.stroke();
      outlined(c, o.vsText || 'VS', 0, 1, 22, '#FFD43B', { lw: 0, shadow: false, w: 900 });
      c.restore();
    }
    c.restore();
  }

  // 组件 D：动态蜿蜒路径与人生节点地图 journeyMap（升级实时游标彗星 + 呼吸光环）
  function journeyMap(c, t, t0, t1, o) {
    const a = fadeIO(t, t0, t1, .20, .22); if (a <= 0) return;
    const x = o.x ?? 1335, y = o.y ?? 492, w = o.w ?? 950, h = o.h ?? 535;
    const x0 = x - w / 2, y0 = Math.max(108, Math.min(902 - h, y - h / 2));
    c.save(); c.globalAlpha = a;
    panel(c, x0, y0, w, h, o.border || '#FFD43B', 'rgba(14,11,26,.95)', 20);
    cardHeader(c, x0, y0, w, o.badge || '人生轨迹', o.title || '', o.border || '#FFD43B');

    const nodes = (o.nodes || []).map(nd => ({
      ...nd,
      px: x0 + 74 + nd.nx * (w - 148),
      py: y0 + 118 + nd.ny * (h - 196),
    }));

    if (o.straightLine && nodes.length >= 2) {
      c.save();
      c.strokeStyle = 'rgba(114,201,254,.36)'; c.lineWidth = 4; c.setLineDash([12, 10]);
      c.beginPath(); c.moveTo(nodes[0].px, nodes[0].py); c.lineTo(nodes[nodes.length - 1].px, nodes[nodes.length - 1].py); c.stroke();
      outlined(c, o.straightLabel || 'AI 算出的理论直线最优解', (nodes[0].px + nodes[nodes.length - 1].px) / 2, Math.min(nodes[0].py, nodes[nodes.length - 1].py) - 24, 19, '#72C9FE', { lw: 0, shadow: false, w: 700 });
      c.restore();
    }

    let cometPos = null;
    for (let i = 0; i < nodes.length - 1; i++) {
      const n1 = nodes[i], n2 = nodes[i + 1];
      const segU = easeOut3(seg01(t, n2.at != null ? n2.at - .35 : (t0 + .2 + i * .35), n2.at != null ? n2.at + .15 : (t0 + .6 + i * .35)));
      if (segU <= 0) continue;
      const mx = (n1.px + n2.px) / 2, my = (n1.py + n2.py) / 2 + (i % 2 === 0 ? -42 : 42);
      c.save();
      c.strokeStyle = n2.dead ? 'rgba(160,150,185,.32)' : (n2.col || '#FFD43B');
      c.lineWidth = n2.dead ? 4 : 7; c.lineCap = 'round';
      c.beginPath(); c.moveTo(n1.px, n1.py);
      const steps = 24, maxStep = Math.ceil(steps * segU);
      let lx = n1.px, ly = n1.py;
      for (let s = 1; s <= maxStep; s++) {
        const u = (s / steps) * segU;
        lx = (1 - u) * (1 - u) * n1.px + 2 * (1 - u) * u * mx + u * u * n2.px;
        ly = (1 - u) * (1 - u) * n1.py + 2 * (1 - u) * u * my + u * u * n2.py;
        c.lineTo(lx, ly);
      }
      c.stroke(); c.restore();
      if (!n2.dead) cometPos = [lx, ly, n2.col || '#FFD43B'];
    }
    if (cometPos) {
      const [cx2, cy2, cCol] = cometPos;
      const pr = 13 + 5 * Math.sin(t * 7);
      c.save();
      c.fillStyle = 'rgba(255,212,59,.26)'; c.beginPath(); c.arc(cx2, cy2, pr, 0, Math.PI * 2); c.fill();
      c.fillStyle = cCol; c.beginPath(); c.arc(cx2, cy2, 7, 0, Math.PI * 2); c.fill();
      c.restore();
    }

    nodes.forEach((nd, i) => {
      const at = nd.at ?? (t0 + .12 + i * .32);
      if (t < at - .05) return;
      const p = easeBack(seg01(t, at - .05, at + .32));
      const ncol = nd.dead ? '#8E88A8' : (nd.col || '#FFD43B');
      c.save(); c.translate(nd.px, nd.py); c.scale(p, p);
      if (!nd.dead) {
        c.strokeStyle = 'rgba(255,212,59,.25)'; c.lineWidth = 2.5;
        c.beginPath(); c.arc(0, 0, 32 + 3 * Math.sin(t * 4 + i), 0, Math.PI * 2); c.stroke();
      }
      c.fillStyle = '#18132C'; c.beginPath(); c.arc(0, 0, 26, 0, Math.PI * 2); c.fill();
      c.strokeStyle = ncol; c.lineWidth = 4.5; c.stroke();
      outlined(c, nd.icon || String(i + 1), 0, 1, 20, ncol, { lw: 0, shadow: false, w: 900 });
      const boxW = nd.w || 204;
      const dy = nd.above ? -66 : 56;
      panel(c, -boxW / 2, dy - 28, boxW, nd.sub ? 70 : 50, ncol, 'rgba(22,18,40,.95)', 12, false);
      fitText(c, nd.label, 0, dy - (nd.sub ? 8 : 3), boxW - 22, 22, nd.dead ? '#B0A8C8' : '#FAF6EE', { lw: 0, shadow: false, w: 800 });
      if (nd.sub) fitText(c, nd.sub, 0, dy + 22, boxW - 20, 17, ncol, { lw: 0, shadow: false, w: 700 });
      if (nd.dead) {
        c.strokeStyle = '#FF5A5A'; c.lineWidth = 4;
        c.beginPath(); c.moveTo(-boxW / 2 + 14, dy - 16); c.lineTo(boxW / 2 - 14, dy + 24); c.stroke();
      }
      c.restore();
    });

    if (o.foot) fitText(c, o.foot, x, y0 + h - 28, w - 60, 22, '#FFD43B', { lw: 0, shadow: false, w: 800 });
    c.restore();
  }

  // 组件 E：流水线清单 / 标签叠印 pipelineChecklist（升级纵向流光时间脊线 + 顶栏进度圆环）
  function pipelineChecklist(c, t, t0, t1, o) {
    const a = fadeIO(t, t0, t1, .18, .20); if (a <= 0) return;
    const x = o.x ?? 1335, y = o.y ?? 492, w = o.w ?? 900, steps = o.steps || [];
    const rowH = o.rowH ?? 76, gap = o.gap ?? 12;
    const extraBar = o.meterLabel ? 78 : 20;
    const h = 94 + steps.length * (rowH + gap) + extraBar;
    const x0 = x - w / 2, y0 = Math.max(108, Math.min(902 - h, y - h / 2));
    let doneCnt = 0;
    steps.forEach((st, i) => { if (t >= (st.at ?? (t0 + .12 + i * .25))) doneCnt++; });
    const mk = steps.length ? doneCnt / steps.length : 1;

    c.save(); c.globalAlpha = a;
    panel(c, x0, y0, w, h, o.border || '#FFD43B', 'rgba(14,11,26,.95)', 20);
    cardHeader(c, x0, y0, w, o.badge || '执行清单', o.title || '', o.border || '#FFD43B', mk);

    if (steps.length > 1) {
      const sy0 = y0 + 82 + rowH / 2, sy1 = y0 + 82 + (steps.length - 1) * (rowH + gap) + rowH / 2;
      c.strokeStyle = 'rgba(255,255,255,.10)'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(x0 + 64, sy0); c.lineTo(x0 + 64, sy1); c.stroke();
      if (doneCnt > 1) {
        const fy = y0 + 82 + (doneCnt - 1) * (rowH + gap) + rowH / 2;
        c.strokeStyle = o.border || '#FFD43B'; c.lineWidth = 4;
        c.beginPath(); c.moveTo(x0 + 64, sy0); c.lineTo(x0 + 64, fy); c.stroke();
      }
    }

    steps.forEach((st, i) => {
      const at = st.at ?? (t0 + .12 + i * .25);
      const active = t >= at;
      const p = active ? easeBack(seg01(t, at, at + .32)) : 1;
      const ry = y0 + 82 + i * (rowH + gap);
      const scol = active ? (st.col || o.border || '#FFD43B') : 'rgba(160,154,190,.28)';
      c.save();
      if (active) { c.translate(x, ry + rowH / 2); c.scale(.94 + .06 * p, .94 + .06 * p); c.translate(-x, -(ry + rowH / 2)); }
      panel(c, x0 + 24, ry, w - 48, rowH, scol, active ? (st.bg || 'rgba(28,22,48,.94)') : 'rgba(18,15,32,.65)', 13, false);
      c.fillStyle = scol;
      c.beginPath(); c.roundRect(x0 + 42, ry + (rowH - 40) / 2, 44, 40, 9); c.fill();
      outlined(c, active ? (st.mark || '✓') : String(i + 1), x0 + 64, ry + rowH / 2 + 1, 23, active ? '#140A10' : '#8E88A8', { lw: 0, shadow: false, w: 900 });
      fitText(c, st.label, x0 + 104, ry + rowH / 2, w - 280, 26, active ? '#FAF6EE' : '#7E7898', { align: 'left', lw: 0, shadow: false, w: 800 });
      if (st.tag && active) {
        outlined(c, st.tag, x0 + w - 46, ry + rowH / 2, 22, scol, { align: 'right', lw: 0, shadow: false, w: 900 });
      }
      c.restore();
    });

    if (o.meterLabel) {
      const my = y0 + h - 54;
      c.fillStyle = 'rgba(255,255,255,.08)'; c.beginPath(); c.roundRect(x0 + 28, my - 14, w - 56, 32, 10); c.fill();
      c.fillStyle = o.meterCol || o.border || '#FFD43B';
      if (mk > 0) { c.beginPath(); c.roundRect(x0 + 30, my - 12, (w - 60) * mk, 28, 8); c.fill(); }
      outlined(c, `${o.meterLabel}  ${Math.round(mk * 100)}%`, x, my + 2, 20, '#FAF6EE', { lw: 4, w: 800 });
    }
    c.restore();
  }

  // 组件 F：3D 翻转炼金卡片 flipAlchemyCard
  function flipAlchemyCard(c, t, t0, t1, flipAt, o) {
    const a = fadeIO(t, t0, t1, .20, .22); if (a <= 0) return;
    const x = o.x ?? 1335, y = o.y ?? 492, w = o.w ?? 900, h = o.h ?? 480;
    const u = sm(seg01(t, flipAt - .22, flipAt + .28));
    const after = u >= .5;
    const scaleX = Math.max(.06, Math.abs(Math.cos(u * Math.PI)));
    const side = after ? o.after : o.before;
    const col = side.col || (after ? '#FFD43B' : '#FF6B78');
    addZone(x - w / 2, y - h / 2, x + w / 2, y + h / 2, 'card');
    c.save(); c.globalAlpha = a;
    if (after) {
      const glowA = (1 - Math.abs(u - .65)) * .28;
      const rg = c.createRadialGradient(x, y, 40, x, y, 520);
      rg.addColorStop(0, `rgba(255,212,59,${Math.max(.10, glowA)})`);
      rg.addColorStop(1, 'rgba(255,212,59,0)');
      c.fillStyle = rg; c.fillRect(x - 540, y - 360, 1080, 720);
    }
    c.translate(x, y); c.scale(scaleX, 1 + (1 - scaleX) * .08); c.translate(-x, -y);
    const x0 = x - w / 2, y0 = y - h / 2;
    panel(c, x0, y0, w, h, col, side.bg || (after ? 'rgba(24,19,38,.96)' : 'rgba(26,14,24,.95)'), 22, false);
    cardHeader(c, x0, y0, w, side.badge || (after ? '今日护城河' : '昔日心结'), side.kicker || '', col);
    fitText(c, side.main || '', x, y0 + 188, w - 80, 56, col, { lw: 6, w: 900 });
    (side.bullets || []).forEach((b, idx) => {
      const by = y0 + 292 + idx * 66;
      panel(c, x0 + 48, by - 26, w - 96, 52, 'rgba(255,255,255,.16)', 'rgba(255,255,255,.05)', 11, false);
      fitText(c, b, x, by, w - 130, 25, '#FAF6EE', { lw: 0, shadow: false, w: 800 });
    });
    c.restore();
  }

  // 组件 G：爆款数据与创作现场看板 viralDashboard（升级动态指数增长波形图 + 弹窗交互按钮）
  function viralDashboard(c, t, t0, t1, o) {
    const a = fadeIO(t, t0, t1, .18, .20); if (a <= 0) return;
    const x = o.x ?? 1335, y = o.y ?? 492, w = o.w ?? 920, h = o.h ?? 525;
    const x0 = x - w / 2, y0 = Math.max(108, Math.min(902 - h, y - h / 2));
    const col = o.border || '#FFD43B';
    c.save(); c.globalAlpha = a;
    panel(c, x0, y0, w, h, col, 'rgba(14,11,26,.95)', 20);
    cardHeader(c, x0, y0, w, o.badge || '真实战绩', o.title || '', col);

    if (o.bigNum != null) {
      const k = easeOut5(seg01(t, o.countAt ?? t0 + .15, (o.countAt ?? t0 + .15) + (o.countDur || .95)));
      // 动态增长面积曲线（让大数字看板具备真正的动态数据可视化质感）
      if (o.sparkline !== false && !o.progress) {
        const sx0 = x0 + 54, sw = w - 108, syBase = y0 + 360, sh = 76;
        c.save();
        c.strokeStyle = 'rgba(255,255,255,.08)'; c.lineWidth = 1;
        c.beginPath(); c.moveTo(sx0, syBase); c.lineTo(sx0 + sw, syBase); c.stroke();
        const pts = [];
        const steps = 28, maxS = Math.max(2, Math.round(steps * k));
        for (let i = 0; i <= maxS; i++) {
          const u = i / steps;
          const curve = Math.pow(u, 2.3) * .86 + Math.sin(u * 11) * .04 * u + .08;
          pts.push([sx0 + sw * u, syBase - sh * clamp01(curve)]);
        }
        const ag = c.createLinearGradient(0, syBase - sh, 0, syBase);
        ag.addColorStop(0, col === '#72C9FE' ? 'rgba(114,201,254,.26)' : 'rgba(255,212,59,.28)');
        ag.addColorStop(1, 'rgba(255,212,59,0)');
        c.fillStyle = ag;
        c.beginPath(); c.moveTo(pts[0][0], syBase);
        pts.forEach(([px2, py2]) => c.lineTo(px2, py2));
        c.lineTo(pts[pts.length - 1][0], syBase); c.closePath(); c.fill();
        c.strokeStyle = col; c.lineWidth = 3.5; c.lineCap = 'round';
        c.beginPath(); pts.forEach(([px2, py2], idx) => idx ? c.lineTo(px2, py2) : c.moveTo(px2, py2)); c.stroke();
        const [lx, ly] = pts[pts.length - 1];
        c.fillStyle = col; c.beginPath(); c.arc(lx, ly, 6, 0, Math.PI * 2); c.fill();
        c.restore();
      }
      const val = Math.round(o.bigNum * k);
      const disp = o.fmt ? o.fmt(val) : val.toLocaleString('en-US');
      outlined(c, disp, x, y0 + 168, o.bigSize || 88, col, { lw: 8, mono: true, w: 900 });
      if (o.bigSub) fitText(c, o.bigSub, x, y0 + 244, w - 80, 27, '#FAF6EE', { lw: 0, shadow: false, w: 800 });
    } else if (o.heroText) {
      fitText(c, o.heroText, x, y0 + 166, w - 80, o.heroSize || 52, col, { lw: 6, w: 900 });
      if (o.bigSub) fitText(c, o.bigSub, x, y0 + 236, w - 80, 26, '#FAF6EE', { lw: 0, shadow: false, w: 700 });
      if (o.modalBtns) {
        const by = y0 + 286;
        panel(c, x - 270, by, 240, 56, '#72C9FE', 'rgba(24,22,44,.95)', 12, false);
        outlined(c, o.modalBtns[0], x - 150, by + 28, 22, '#D8D0E8', { lw: 0, shadow: false, w: 800 });
        const pulse = .95 + .05 * Math.sin(t * 9);
        c.save(); c.translate(x + 150, by + 28); c.scale(pulse, pulse);
        panel(c, -125, -28, 250, 56, '#FF5A5A', 'rgba(84,18,30,.96)', 12, false);
        outlined(c, o.modalBtns[1], 0, 1, 23, '#FFD43B', { lw: 0, shadow: false, w: 900 });
        c.restore();
      }
    }

    if (o.progress) {
      const pk = lerp(o.progress.from ?? 0, o.progress.to ?? 1, sm(seg01(t, t0 + .15, t1 - .35)));
      const py = y0 + 306;
      c.fillStyle = 'rgba(255,255,255,.10)'; c.beginPath(); c.roundRect(x0 + 48, py, w - 96, 40, 12); c.fill();
      c.fillStyle = o.progress.col || col;
      c.beginPath(); c.roundRect(x0 + 52, py + 4, Math.max(18, (w - 104) * pk), 32, 9); c.fill();
      outlined(c, o.progress.label ? o.progress.label(pk) : `${Math.round(pk * 100)}%`, x, py + 20, 22, '#FAF6EE', { lw: 4, mono: true });
    }

    const chips = o.chips || [];
    if (chips.length) {
      const cy = y0 + h - 100, cw = (w - 72 - (chips.length - 1) * 16) / chips.length;
      chips.forEach(([kLbl, vLbl, cCol], idx) => {
        const cxChip = x0 + 36 + idx * (cw + 16);
        panel(c, cxChip, cy, cw, 76, cCol || col, 'rgba(26,21,46,.94)', 13, false);
        fitText(c, kLbl, cxChip + cw / 2, cy + 24, cw - 20, 19, '#B8B0D0', { lw: 0, shadow: false, w: 700 });
        fitText(c, vLbl, cxChip + cw / 2, cy + 54, cw - 20, 24, cCol || '#FAF6EE', { lw: 0, shadow: false, w: 900 });
      });
    }
    c.restore();
  }

  // 组件 H：81 个决定减法矩阵看板 subtractionBoard
  function subtractionBoard(c, t, t0, t1, cutAt, o = {}) {
    const a = fadeIO(t, t0, t1, .20, .22); if (a <= 0) return;
    const x = o.x ?? 1335, y = o.y ?? 492, w = 920, h = 550;
    const x0 = x - w / 2, y0 = y - h / 2;
    c.save(); c.globalAlpha = a;
    panel(c, x0, y0, w, h, '#FFD43B', 'rgba(14,11,26,.95)', 20);
    cardHeader(c, x0, y0, w, 'DECISIONS 复盘', '81 个真实拍板决定 · 加法 vs 减法', '#FFD43B');

    const gx0 = x0 + 42, gy0 = y0 + 104, cell = 38, gap = 7;
    const appearN = Math.round(81 * easeOut3(seg01(t, t0 + .1, t0 + 1.1)));
    const cutN = t >= cutAt ? Math.round(40 * easeOut3(seg01(t, cutAt, cutAt + .9))) : 0;
    for (let i = 0; i < 81; i++) {
      const r = Math.floor(i / 9), cl = i % 9;
      const cxCell = gx0 + cl * (cell + gap), cyCell = gy0 + r * (cell + gap);
      const shown = i < appearN;
      const isCut = i >= 41 && (i - 41) < cutN;
      c.fillStyle = !shown ? 'rgba(255,255,255,.04)' : isCut ? 'rgba(255,90,90,.20)' : '#72C9FE';
      c.beginPath(); c.roundRect(cxCell, cyCell, cell, cell, 7); c.fill();
      if (isCut) {
        c.strokeStyle = '#FF5A5A'; c.lineWidth = 3;
        c.beginPath(); c.moveTo(cxCell + 8, cyCell + 8); c.lineTo(cxCell + cell - 8, cyCell + cell - 8); c.stroke();
      }
    }

    const rx = x0 + 472, rw = 414;
    panel(c, rx, y0 + 104, rw, 122, '#72C9FE', 'rgba(24,20,44,.92)', 15, false);
    outlined(c, '做加法 · 追新风口', rx + rw / 2, y0 + 144, 24, '#72C9FE', { lw: 0, shadow: false, w: 900 });
    outlined(c, '连一半都不到（41 条）', rx + rw / 2, y0 + 188, 26, '#FAF6EE', { lw: 0, shadow: false, w: 800 });

    const cutActive = t >= cutAt - .1;
    panel(c, rx, y0 + 246, rw, 154, cutActive ? '#FF6B78' : 'rgba(255,255,255,.15)', 'rgba(28,16,28,.94)', 15, false);
    outlined(c, '停掉 · 删掉 · 放弃', rx + rw / 2, y0 + 290, 28, cutActive ? '#FF6B78' : '#8E88A8', { lw: 0, shadow: false, w: 900 });
    outlined(c, cutActive ? `果断砍掉  ${cutN} / 81 条` : '猜猜占了多少？', rx + rw / 2, y0 + 346, 30, cutActive ? '#FFD43B' : '#8E88A8', { lw: 0, shadow: false, w: 900 });

    fitText(c, '真正跑得顺，靠的不是全都要，是敢砍掉不适合的', rx + rw / 2, y0 + 458, rw, 21, '#FFD43B', { lw: 0, shadow: false, w: 800 });
    c.restore();
  }

  // 组件 I：终章温柔松绑问答明信片 permissionQA
  function permissionQA(c, t, t0, t1, ansAt, o) {
    const a = fadeIO(t, t0, t1, .20, .24); if (a <= 0) return;
    const x = o.x ?? 1335, y = o.y ?? 485, w = o.w ?? 920, h = o.h ?? 440;
    const x0 = x - w / 2, y0 = y - h / 2;
    const col = o.col || '#FFD43B';
    c.save(); c.globalAlpha = a;
    panel(c, x0, y0, w, h, col, 'rgba(18,14,30,.93)', 22);
    cardHeader(c, x0, y0, w, o.badge || '实在话', o.kicker || '给屏幕前疲惫的你', col);
    fitText(c, o.q1 || '', x, y0 + 144, w - 80, 34, '#FAF6EE', { lw: 0, shadow: false, w: 800 });
    if (o.q2) fitText(c, o.q2, x, y0 + 198, w - 80, 34, '#FAF6EE', { lw: 0, shadow: false, w: 800 });
    if (t >= ansAt - .08) {
      const p = easeBack(seg01(t, ansAt - .08, ansAt + .34));
      c.save(); c.translate(x, y0 + 324); c.scale(p, p);
      panel(c, -340, -56, 680, 112, col, 'rgba(255,212,59,.15)', 18, false);
      fitText(c, o.ans || '可以。', 0, 2, 620, o.ansSize || 62, col, { lw: 6, w: 900 });
      c.restore();
    }
    c.restore();
  }

  // 组件 J：复古传奇 RPG 战斗实况宽屏 HUD（比奇城门砍稻草人 + 同屏跨代对比条）
  function rpgBattleHUD(c, t, t0, t1, o = {}) {
    const a = fadeIO(t, t0, t1, .18, .20); if (a <= 0) return;
    c.save(); c.globalAlpha = a;
    // 左上：10 岁少年黑哥状态栏
    panel(c, 42, 102, 470, 118, '#FFD43B', 'rgba(16,12,26,.92)', 16);
    outlined(c, 'Lv.1  10 岁的黑哥 · 新手乌木剑', 64, 134, 23, '#FFD43B', { align: 'left', lw: 0, shadow: false, w: 900 });
    const expK = clamp01(.22 + (o.hits || 0) * .22);
    c.fillStyle = 'rgba(255,255,255,.10)'; c.beginPath(); c.roundRect(64, 162, 424, 24, 8); c.fill();
    c.fillStyle = '#FFD43B'; c.beginPath(); c.roundRect(66, 164, 420 * expK, 20, 6); c.fill();
    outlined(c, `经验值 EXP +${(o.hits || 0) * 2}  (比奇城郊外)`, 276, 174, 16, '#140A10', { lw: 0, shadow: false, mono: true, w: 900 });

    // 右上：比奇城稻草人怪物血条
    panel(c, 1408, 102, 470, 118, '#FF6B78', 'rgba(24,12,22,.92)', 16);
    outlined(c, 'Lv.1  比奇城稻草人 [新手怪]', 1430, 134, 23, '#FF85A8', { align: 'left', lw: 0, shadow: false, w: 900 });
    const hpK = Math.max(.18, 1 - (o.hits || 0) * .26);
    c.fillStyle = 'rgba(255,255,255,.10)'; c.beginPath(); c.roundRect(1430, 162, 424, 24, 8); c.fill();
    c.fillStyle = '#FF5A5A'; c.beginPath(); c.roundRect(1432, 164, 420 * hpK, 20, 6); c.fill();
    outlined(c, `HP  ${Math.round(hpK * 15)} / 15`, 1642, 174, 16, '#FAF6EE', { lw: 3, mono: true, w: 900 });

    // 讲到“人家已经能做项目了”时，底部弹出跨代双栏反差横幅（留足阅读时长，不切碎镜头！）
    if (o.compareAt && t >= o.compareAt - .12) {
      const p = easeBack(seg01(t, o.compareAt - .12, o.compareAt + .30));
      const bw = 1360, bh = 128, bx0 = 960 - bw / 2, by0 = 780;
      c.save(); c.translate(960, by0 + bh / 2); c.scale(.9 + .1 * p, .9 + .1 * p); c.translate(-960, -(by0 + bh / 2));
      panel(c, bx0, by0, bw, bh, '#FFD43B', 'rgba(14,11,26,.95)', 18);
      panel(c, bx0 + 20, by0 + 18, 620, 92, '#FF9F43', 'rgba(34,20,28,.92)', 13, false);
      outlined(c, '我的 10 岁：比奇城挥木剑砍稻草人 (+2 经验)', bx0 + 330, by0 + 64, 25, '#FFD43B', { lw: 0, shadow: false, w: 900 });
      panel(c, bx0 + 720, by0 + 18, 620, 92, '#72C9FE', 'rgba(20,24,46,.92)', 13, false);
      outlined(c, '00 后 10 岁：手写代码独立搓完整项目！', bx0 + 1030, by0 + 64, 25, '#72C9FE', { lw: 0, shadow: false, w: 900 });
      c.fillStyle = '#140A10'; c.beginPath(); c.arc(960, by0 + 64, 28, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#FFD43B'; c.lineWidth = 3.5; c.stroke();
      outlined(c, 'VS', 960, by0 + 65, 20, '#FFD43B', { lw: 0, shadow: false, w: 900 });
      c.restore();
    }
    c.restore();
  }

  function holoBoard(c, x, y, w, h, title, badge, border = '#FFD43B', rows = []) {
    c.save();
    panel(c, x - w / 2, y - h / 2, w, h, border, 'rgba(14,11,26,.94)', 18);
    cardHeader(c, x - w / 2, y - h / 2, w, badge, title, border);
    rows.forEach(([txt, col, bg], i) => {
      const ry = y - h / 2 + 96 + i * 58;
      if (bg) { c.fillStyle = bg; c.beginPath(); c.roundRect(x - w / 2 + 20, ry - 22, w - 40, 46, 8); c.fill(); }
      fitText(c, txt, x - w / 2 + 34, ry + 1, w - 68, 24, col || '#FAF6EE', { align: 'left', lw: 0, shadow: false });
    });
    c.restore();
  }

  function worldSign(c, x, y, z, title, sub, border = '#FFD43B', w = 420) {
    const p = VX.project(x, y, z, 4);
    if (!p || p.cz < 1 || p.cz > 42) return;
    const sc = clamp01(14 / p.cz) * .62 + .38;
    const py = Math.max(138, Math.min(860, p.y));
    c.save(); c.translate(p.x, py); c.scale(sc, sc);
    panel(c, -w / 2, -46, w, sub ? 90 : 64, border, 'rgba(16,12,28,.92)', 14);
    outlined(c, title, 0, sub ? -14 : 0, 28, border, { lw: 0, shadow: false, w: 900 });
    if (sub) outlined(c, sub, 0, 21, 19, '#FAF6EE', { lw: 0, shadow: false });
    c.restore();
  }

  function skyBeams(c, t, a = .22, colRgb = '255,212,59') {
    c.save();
    for (const [bx, ph, spd] of [[340, 0, .55], [960, 1.8, .45], [1580, 3.4, .52]]) {
      const ang = Math.sin(t * spd + ph) * .28;
      c.save(); c.translate(bx, 1080); c.rotate(ang);
      const g = c.createLinearGradient(0, 0, 0, -1100);
      g.addColorStop(0, `rgba(${colRgb},${a})`);
      g.addColorStop(1, `rgba(${colRgb},0)`);
      c.fillStyle = g;
      c.beginPath(); c.moveTo(-28, 0); c.lineTo(-180, -1100); c.lineTo(180, -1100); c.lineTo(28, 0); c.closePath(); c.fill();
      c.restore();
    }
    c.restore();
  }

  function warmBokeh(c, t, a = .26, colRgb = '255,214,132', n = 16) {
    c.save();
    for (let i = 0; i < n; i++) {
      const bx = (hh(i, 21) * 1920 + Math.sin(t * (.22 + hh(i, 22) * .2) + i) * 70 + 1920) % 1920;
      const by = (hh(i, 23) * 860 - t * (12 + hh(i, 24) * 14) + 1720) % 860;
      const r = 18 + hh(i, 25) * 44;
      const pulse = .55 + .45 * Math.sin(t * 1.4 + i * 2.1);
      const g = c.createRadialGradient(bx, by, 2, bx, by, r);
      g.addColorStop(0, `rgba(${colRgb},${a * pulse})`);
      g.addColorStop(1, `rgba(${colRgb},0)`);
      c.fillStyle = g;
      c.beginPath(); c.arc(bx, by, r, 0, Math.PI * 2); c.fill();
    }
    c.restore();
  }

  function drawWorldHUD(c) {
    // 1. 先绘制气泡 BUBS（避开顶部 UI 与右侧面板，并写入碰撞保护区）
    for (const [x, y, z, txt, age, rem] of BUBS) {
      const p = VX.project(x, y, z, 4); if (!p || p.cz < .4 || p.cz > 36) continue;
      const a = Math.min(clamp01(age / .15), clamp01(rem / .18));
      c.save(); c.globalAlpha = a; c.font = `800 24px ${FONT}`; const w = c.measureText(txt).width + 34;
      let bx = Math.max(w / 2 + 28, Math.min(1920 - w / 2 - 28, p.x));
      let by = Math.max(176, Math.min(868, p.y));
      if (hitZone(bx - w / 2, by - 76, bx + w / 2, by - 26, 4)) {
        // 若与顶部条重叠，轻微下移到安全带
        if (!hitZone(bx - w / 2, 110, bx + w / 2, 160, 4)) by = 186;
        else { c.restore(); continue; }
      }
      addZone(bx - w / 2, by - 78, bx + w / 2, by - 24, 'bubble');
      c.fillStyle = '#FAF6EE'; c.strokeStyle = '#140A10'; c.lineWidth = 4;
      c.beginPath(); c.roundRect(bx - w / 2, by - 76, w, 48, 12); c.fill(); c.stroke();
      outlined(c, txt, bx, by - 52, 23, '#1A1428', { lw: 0, shadow: false }); c.restore();
    }
    // 2. 绘制 3D 浮动数字/标签 LBLS
    for (const [x, y, z, txt, size, col, age, rem] of LBLS) {
      const p = VX.project(x, y, z, 4); if (!p || p.cz < .4 || p.cz > 42) continue;
      const a = Math.min(clamp01(age / .16), clamp01(rem / .18));
      const sz = size || 32;
      c.save(); c.font = `800 ${sz}px ${FONT}`;
      const hw = c.measureText(txt).width / 2 + 12;
      const py = Math.max(138, Math.min(872, p.y));
      if (hitZone(p.x - hw, py - sz * .6, p.x + hw, py + sz * .6, 2)) { c.restore(); continue; }
      addZone(p.x - hw, py - sz * .6, p.x + hw, py + sz * .6, 'lbl');
      c.globalAlpha = a; outlined(c, txt, p.x, py, sz, col || '#FFD43B', { lw: 7 }); c.restore();
    }
    // 3. 最后绘制角色头顶铭牌 TAGS（遇到 slam/quote/banner/bubble/panel 或相邻铭牌碰撞时自动退让或隐藏，彻底零叠字！）
    for (const [x, y, z, txt, col] of TAGS) {
      const p = VX.project(x, y, z, 4); if (!p || !p.vis || p.cz > 32) continue;
      if (p.x < 56 || p.x > 1864 || p.y < 104 || p.y > 896) continue;
      c.save(); c.font = `800 21px ${FONT}`; const w = c.measureText(txt).width + 26;
      const tx = Math.max(w / 2 + 16, Math.min(1920 - w / 2 - 16, p.x));
      let ty = p.y;
      if (hitZone(tx - w / 2, ty - 18, tx + w / 2, ty + 18, 5)) {
        if (ty - 36 >= 104 && !hitZone(tx - w / 2, ty - 54, tx + w / 2, ty - 18, 5)) ty -= 36;
        else { c.restore(); continue; }
      }
      addZone(tx - w / 2, ty - 18, tx + w / 2, ty + 18, 'tag');
      c.fillStyle = 'rgba(16,12,26,.88)'; c.beginPath(); c.roundRect(tx - w / 2, ty - 17, w, 34, 8); c.fill();
      c.strokeStyle = col || '#FFD43B'; c.lineWidth = 2.4; c.stroke();
      outlined(c, txt, tx, ty, 20, col || '#FFD43B', { lw: 0, shadow: false }); c.restore();
    }
  }

  const KEYS = (D.keys || []).slice().sort((a, b) => b.length - a.length);
  function drawSubtitle(c, t) {
    const cue = (D.cues || []).find(([s, e]) => t >= s && t < e);
    if (!cue) return;
    const txt = cue[2], marks = new Array(txt.length).fill(false);
    for (const kw of KEYS) {
      let idx = 0;
      while ((idx = txt.indexOf(kw, idx)) >= 0) {
        for (let k = idx; k < idx + kw.length; k++) marks[k] = true;
        idx += kw.length;
      }
    }
    c.save(); c.font = `800 54px ${FONT}`; c.textAlign = 'left'; c.textBaseline = 'middle';
    const widths = [...txt].map(ch => c.measureText(ch).width);
    const total = widths.reduce((a, b) => a + b, 0);
    const sc = total > 1720 ? 1720 / total : 1;
    let x = 960 - total * sc / 2; const y = 984;
    c.fillStyle = 'rgba(12,9,22,.80)';
    c.beginPath(); c.roundRect(x - 28, y - 38, total * sc + 56, 76, 16); c.fill();
    for (let i = 0; i < txt.length; i++) {
      const ch = txt[i], w = widths[i] * sc;
      c.save(); c.translate(x, y); if (sc < 1) c.scale(sc, sc);
      c.lineJoin = 'round'; c.strokeStyle = '#140A10'; c.lineWidth = 10; c.strokeText(ch, 0, 0);
      c.fillStyle = marks[i] ? '#FFD43B' : '#FFFFFF'; c.fillText(ch, 0, 0);
      c.restore();
      x += w;
    }
    c.restore();
  }

  let BR = null;
  function post(c) {
    if (!BR && typeof BUF !== 'undefined') { BR = document.createElement('canvas'); BR.width = PW; BR.height = PH; }
    if (BR && typeof BUF !== 'undefined') {
      const bx = BR.getContext('2d'), id = bx.createImageData(PW, PH);
      for (let i = 0, n = PW * PH * 4; i < n; i += 4) {
        const l = BUF[i] * .3 + BUF[i + 1] * .55 + BUF[i + 2] * .15, k = clamp01((l - 232) / 23);
        id.data[i] = BUF[i] * k; id.data[i + 1] = BUF[i + 1] * k; id.data[i + 2] = BUF[i + 2] * k; id.data[i + 3] = 255;
      }
      bx.putImageData(id, 0, 0);
      c.save(); c.globalCompositeOperation = 'screen'; c.imageSmoothingEnabled = true;
      c.filter = 'blur(15px)'; c.globalAlpha = .12; c.drawImage(BR, 0, 0, 1920, 1080);
      c.filter = 'blur(4px)'; c.globalAlpha = .05; c.drawImage(BR, 0, 0, 1920, 1080); c.restore();
    }
    const g = c.createRadialGradient(960, 540, 460, 960, 540, 1180);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,6,14,.38)');
    c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
  }

  function dust(t, cam) {
    for (let i = 0; i < 38; i++) {
      const x = cam.x - 8 + ((hh(i, 1) * 16 + t * .22) % 16 + 16) % 16;
      const z = cam.z - 8 + ((hh(i, 2) * 16 + .3 * Math.sin(t * .4 + i)) % 16 + 16) % 16;
      const y = cam.y - 3 + ((hh(i, 3) * 6 + .2 * Math.sin(t + i)) % 6 + 6) % 6;
      if (VX.at(Math.floor(x), Math.floor(y), Math.floor(z))) continue;
      VX.pt(x, y, z, .036, [255, 218, 166], true);
    }
  }

  function greenGuard(c) {
    const id = c.getImageData(0, 0, 1920, 1080), d = id.data;
    let dirty = false;
    for (let i = 0, n = d.length; i < n; i += 4) {
      const r = d[i], g = d[i + 1], b = d[i + 2];
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b), dd = mx - mn;
      if (mx < 30 || dd < 12) continue;
      if (g === mx) {
        const h = 60 * ((b - r) / dd + 2);
        if (h >= 56 && h <= 178) {
          const y = r * .3 + g * .55 + b * .15;
          d[i] = Math.min(255, Math.round(y * 1.04));
          d[i + 1] = Math.round(y * .88);
          d[i + 2] = Math.round(y);
          dirty = true;
          continue;
        }
      }
      if (r >= g && g > r - 22 && r - b >= 20) {
        d[i + 1] = Math.max(b, r - 22);
        dirty = true;
      }
    }
    if (dirty) c.putImageData(id, 0, 0);
  }

  function poseForShot(S, t) {
    const cam = S ? (S.keys ? along(S.keys, t) : S.cam(t)) : { p: [SUNRISE.x, G + 4, SUNRISE.z + 8], q: [SUNRISE.x, G + 3, SUNRISE.z], fov: 52 };
    let shakeX = 0, shakeY = 0;
    if (S && S.kicks) for (const [kt, mag] of S.kicks) {
      const dt = t - kt; if (dt >= 0 && dt < .45) { const amp = mag * .07 * Math.exp(-dt * 8); shakeX += Math.sin(dt * 90) * amp; shakeY += Math.cos(dt * 110) * amp * .6; }
    }
    const ang = look(cam.p, cam.q);
    return {
      x: cam.p[0] + shakeX + .022 * Math.sin(t * 1.05),
      y: cam.y !== undefined ? cam.y : cam.p[1] + shakeY + .014 * Math.sin(t * 1.45),
      z: cam.p[2],
      yaw: ang.yaw + .003 * Math.sin(t * .80),
      pitch: ang.pitch + .0018 * Math.cos(t * 1.05),
      fov: cam.fov || 52,
      roll: .002 * Math.sin(t * .65),
    };
  }

  function LOOP(t) {
    if (!BUILT) buildWorld();
    VX.setMip(1.35);
    VX.setMoonDir([-.65, .38, .55]);
    TAGS.length = 0; BUBS.length = 0; LBLS.length = 0;

    const S = pickShot(t);
    const camPose = poseForShot(S, t);

    const dayVal = S && S.day !== undefined ? (typeof S.day === 'function' ? S.day(t) : S.day) : DUSK;
    CUR_LIT_M = dayVal >= DAY - .06 ? .74 : dayVal >= GOLDEN - .04 ? .78 : .82;
    CUR_LIT_H = dayVal >= DAY - .06 ? .84 : dayVal >= GOLDEN - .04 ? .88 : .92;
    VX.setDay(dayVal);
    VX.setAlert(S && S.alert !== undefined ? (typeof S.alert === 'function' ? S.alert(t) : S.alert) : false);
    const f = S && S.fog ? (typeof S.fog === 'function' ? S.fog(t) : S.fog) : [52, 168];
    VX.setFog(f[0], f[1]);

    VX.frame(t, camPose);
    for (const l of LAMPS) {
      if (Math.abs(l[0] - camPose.x) + Math.abs(l[1] - camPose.y) + Math.abs(l[2] - camPose.z) > 54) continue;
      VX.light(l[0] + .5, l[1] + .5, l[2] + .5, l[3], l[4], l[5]);
    }
    if (S && S.lights) S.lights(t);
    if (S && S.act) S.act(t);
    dust(t, camPose);
    VX.draw();
  }
  LOOP.res = [480, 270];
  LOOP.px = 4;
  LOOP.len = D.len || 491.363;
  LOOP.overlay = (c, t) => {
    HUD_ZONES.length = 0;
    post(c);
    const S = pickShot(t);
    if (S && S.ui) S.ui(c, t);
    progressRibbon(c, t);
    drawWorldHUD(c);
    for (const [ft, col, a, d] of FLS) {
      const dt = t - ft; if (dt >= 0 && dt < d) { c.save(); c.globalAlpha = a * (1 - dt / d); c.fillStyle = col; c.fillRect(0, 0, 1920, 1080); c.restore(); }
    }
    drawSubtitle(c, t);
    greenGuard(c);
  };
  LOOPS.pxBuquan = LOOP;

  window.BUQUAN = {
    B, G, VX, D, IMG, K, CK, shot, P, A, AT, PE, LS, LE, sfx, edit, fillEdit, flash, CHAPTERS, HUD_ZONES,
    heige, wife, drawWifePortrait, clawd, model, ppl, scarecrow, prop, bubble, label,
    burst, riseSparks, orbitSparks, ringPulse, dataStream, firework, fireflies,
    seg01, sm, easeOut3, easeOut5, easeBack, lerp, hh, clamp01, fadeIO,
    outlined, fitText, panel, cardHeader, tagUI, slam, stamp, letterbox, chapterBanner, editorialQuote,
    worldScreen, kineticBars, threeLikesCard, midnightDial, holoBoard, worldSign, skyBeams, warmBokeh,
    feedCascade, terminalIDE, vsSplitCard, journeyMap, pipelineChecklist, flipAlchemyCard, viralDashboard, subtractionBoard, permissionQA, rpgBattleHUD,
    ANXIETY, BIQI, DATA, VAULT, CLOCK, CONTRAST, SUNRISE,
    AMBER, WARM, SUN, ALARM, ICE, ROSE, VIOLET, DEEP, NIGHT, DUSK, GOLDEN, DAWN, DAY, FONT, MONO,
  };
})();
