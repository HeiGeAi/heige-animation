// scenes/buquan.js: V082《我是 AI 博主，但今天我不想劝你“赶紧学 AI”》（2026-12-10）
// 我的世界 480×270 零绿抗莫尔纹电影宇宙 × 7 大情绪片场 × 1920×1080 电影级动态图形作品集引擎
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
  const NIGHT = .14, DEEP = .10, DUSK = .33, GOLDEN = .47, DAWN = .56, DAY = .64;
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
  const ANXIETY  = { x: 64,  z: 44, scrZ: 34 };  // 1. 深夜焦虑广场 × 刘晓燕巨幕
  const BIQI     = { x: 108, z: 44, gateZ: 36 }; // 2. 传奇比奇城门 × 00后代码高塔 × 野路子拐弯
  const DATA     = { x: 152, z: 44, wallZ: 35 }; // 3. 后台数据冰火广场（108播3赞 vs 95万烟花）
  const VAULT    = { x: 64,  z: 90, libZ: 81 };  // 4. 删库废墟 → 117万永生金库 & 81决定减法回廊 & 宇宙天文台
  const CLOCK    = { x: 108, z: 90, twrZ: 80 };  // 5. 凌晨 3:59 巨型黑曜石金钟楼 & 3031 星河书桌
  const CONTRAST = { x: 152, z: 90, midX: 152 }; // 6. 冰冷 24h AI 流水线 vs 暖灯人生弯路
  const SUNRISE  = { x: 108, z: 120, cabZ: 111 }; // 7. 日出暖屋花园终章（工作只是手段，生活才是目的）

  // ========================================================================= 定制低频零绿抗莫尔纹电影方块
  const blkH = (u, v, s = 0) => { const n = Math.sin(u * 127.1 + v * 311.7 + s * 74.7) * 43758.5453; return n - Math.floor(n); };
  VX.defBlock('bqPlaza', {
    side: (u, v) => (u === 0 || v === 0) ? '#3A3850' : (u === 1 || v === 1) ? '#5A5872' : ((u >> 3) ^ (v >> 3)) & 1 ? '#4E4C64' : '#47455C',
  });
  VX.defBlock('bqRoad', {
    top: (u, v) => (u === 0 || u === 15) ? '#58546E' : (u === 1 || u === 14) ? '#232036' : (u >= 7 && u <= 8 && v >= 2 && v <= 10) ? '#E2B24A' : blkH(u, v, 3) < .14 ? '#38364C' : '#302E42',
    side: (u, v) => v < 3 ? '#58546E' : '#28263A',
  });
  VX.defBlock('bqSand', {
    top: (u, v) => blkH(u >> 1, v >> 1, 5) < .28 ? '#C99B63' : blkH(u >> 1, v >> 1, 9) < .55 ? '#D8AE78' : '#E2BC8A',
    side: (u, v) => v < 3 ? '#E2BC8A' : (v % 5 === 0 ? '#A67846' : '#C6965E'),
  });
  VX.defBlock('bqGate', {
    side: (u, v) => (v % 4 === 0 || ((u + (v >> 2) * 4) % 8 === 0)) ? '#6C4230' : (blkH(u >> 1, v >> 1, 7) < .35 ? '#9E5E42' : '#B46F50'),
    top: () => '#8E5238',
  });
  VX.defBlock('bqStraw', {
    side: (u, v) => (v === 5 || v === 10) ? '#B83C36' : (u % 3 === 0 ? '#D49E3C' : '#E8B852'),
    top: (u, v) => ((u + v) % 3 === 0) ? '#D49E3C' : '#ECC05E',
  });
  VX.defBlock('bqRackCold', {
    side: (u, v) => {
      if (u === 0 || u === 15 || v === 0 || v === 15) return '#141428';
      if (v % 4 === 2 && (u === 3 || u === 4)) return '#72C9FE';
      if (v % 4 === 2 && (u >= 7 && u <= 12)) return '#2E3454';
      return '#1E223A';
    },
    top: () => '#16182C',
    emit: .34,
  });
  VX.defBlock('bqRackHot', {
    side: (u, v) => {
      if (u === 0 || u === 15 || v === 0 || v === 15) return '#24141E';
      if (v % 4 === 2 && (u === 3 || u === 4)) return '#FF5A5A';
      if (v % 4 === 2 && (u >= 7 && u <= 12)) return '#A43A3A';
      return '#2C1826';
    },
    top: () => '#221420',
    emit: .52,
  });
  VX.defBlock('bqGold', {
    side: (u, v) => (u === 0 || v === 0) ? '#FFF2BA' : (u === 15 || v === 15) ? '#B6781C' : ((u + v) % 6 === 0 ? '#FFE27A' : '#F2C14E'),
    emit: .58,
  });
  VX.defBlock('bqGlass', {
    side: (u, v) => (u === 0 || v === 0 || u === 15 || v === 15) ? '#1C243C' : ((u + v) % 7 === 0 ? '#A2D4FF' : '#3C6AB0'),
    emit: .32,
  });
  VX.defBlock('bqMarble', {
    side: (u, v) => (u === 0 || u === 15) ? '#C6B69C' : (v <= 1 || v >= 14) ? '#F4ECE0' : (u % 4 === 0 ? '#D4C6AE' : '#EAE0CC'),
    top: () => '#F4ECE0',
    emit: .08,
  });
  VX.defBlock('bqWarmWood', {
    side: (u, v) => v % 4 === 0 ? '#5C3824' : (blkH(u >> 1, v >> 1, 13) < .35 ? '#8C5838' : '#9E6642'),
    top: (u, v) => u % 4 === 0 ? '#6A422B' : '#945E3C',
  });
  VX.defBlock('bqCabinWin', {
    side: (u, v) => (u <= 1 || u >= 14 || v <= 1 || v >= 14 || u === 8 || v === 8) ? '#5A3622' : ((u + v) % 5 === 0 ? '#FFF2B8' : '#FFD468'),
    emit: .78,
  });
  VX.defBlock('bqClockFace', {
    side: (u, v) => (u === 0 || u === 15 || v === 0 || v === 15) ? '#D89A2C' : ((u === 7 || u === 8) && v <= 8) ? '#181428' : ((v === 7 || v === 8) && u >= 7 && u <= 13) ? '#C8343C' : '#FAF0DC',
    emit: .65,
  });
  VX.defBlock('bqCosmos', {
    side: (u, v) => blkH(u, v, 41) < .05 ? '#FFD43B' : blkH(u, v, 47) < .08 ? '#86C6FF' : ((u + v) % 9 === 0 ? '#241E48' : '#181434'),
    top: () => '#1A1638',
    emit: .42,
  });
  VX.defBlock('bqSkyWarm', {
    side: (u, v) => {
      if (u % 5 === 0 || v % 5 === 0) return '#161428';
      const r = blkH(Math.floor(u / 5), Math.floor(v / 5), 11);
      return r < .34 ? '#EAA84C' : r < .48 ? '#FFD478' : '#24223C';
    },
    top: () => '#1C1A30',
    emit: .36,
  });
  VX.defBlock('bqSkyBlue', {
    side: (u, v) => {
      if (u % 5 === 0 || v % 5 === 0) return '#14182C';
      const r = blkH(Math.floor(u / 5), Math.floor(v / 5), 23);
      return r < .34 ? '#548CD0' : r < .48 ? '#78B6F2' : '#20263E';
    },
    top: () => '#1C2036',
    emit: .34,
  });
  VX.defBlock('bqLeafGold', {
    side: (u, v) => { const r = blkH(u >> 1, v >> 1, 19); return r < .3 ? '#A65820' : r < .7 ? '#D28232' : '#F0AC4E'; },
  });
  VX.defBlock('bqLeafRose', {
    side: (u, v) => { const r = blkH(u >> 1, v >> 1, 29); return r < .3 ? '#943A5A' : r < .7 ? '#CA5E82' : '#F28AA8'; },
  });
  VX.defBlock('bqLantern', {
    side: (u, v) => (u <= 2 || u >= 13 || v <= 2 || v >= 13) ? '#2C2234' : ((u + v) % 4 === 0 ? '#FFF2C0' : '#FFD452'),
    top: () => '#2C2234',
    emit: .86,
  });
  VX.defBlock('bqWarn', {
    side: (u, v) => ((u + v) >> 2) % 2 ? '#E89E36' : '#201C2E',
  });
  VX.defBlock('bqCable', {
    top: (u, v) => (v >= 6 && v <= 9) ? ((u % 4 < 2) ? '#72C9FE' : '#4A8ED4') : '#2A2C42',
    side: () => '#26283C',
    emit: .48,
  });
  VX.defBlock('bqGoldPath', {
    top: (u, v) => (u === 0 || u === 15) ? '#8C6239' : (blkH(u >> 1, v >> 1, 31) < .3 ? '#C89B64' : '#D8AF7A'),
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
    VX.set(x, y + 1, z, B.obsidian);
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
    VX.fill(x, G + 1, z, x + w - 1, G + 3, z + d - 1, B.obsidian);
    VX.fill(x, G + 4, z, x + w - 1, topY - 2, z + d - 1, win);
    VX.fill(x + 1, topY - 1, z + 1, x + w - 2, topY, z + d - 2, B.obsidian);
    VX.set(x + Math.floor(w / 2), topY + 1, z + Math.floor(d / 2), kind === 'blue' ? B.lamp : B.redlamp);
  }

  let BUILT = false;
  function buildWorld() {
    VX.reset();
    VX.setMip(1.25);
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

    // 远景天际线建筑（围绕北侧与东西两侧，给南侧 SUNRISE 留出开阔地平线看日出！）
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

    // ========================================================================= 片场 1 ANXIETY (x=64, z=44)：深夜赛博焦虑广场 × 刘晓燕巨幕
    VX.fill(48, G, 30, 80, G, 58, B.bqPlaza);
    // 后方黑曜石 IMAX 巨幕背墙
    VX.fill(55, G + 1, 34, 73, G + 12, 34, B.obsidian);
    VX.fill(56, G + 2, 34, 72, G + 11, 34, B.bqGold);
    VX.fill(57, G + 3, 34, 71, G + 10, 34, B.deep);
    // 两侧压迫感赛博服务器塔
    for (const sx of [51, 54, 74, 77]) {
      VX.fill(sx, G + 1, 37, sx + 1, G + 9, 41, sx < 64 ? B.bqRackCold : B.bqRackHot);
      VX.set(sx, G + 10, 39, sx < 64 ? B.lamp : B.redlamp);
    }
    // 中央黑哥讲台
    VX.fill(61, G + 1, 44, 67, G + 1, 47, B.bqMarble);
    VX.fill(62, G + 1, 44, 66, G + 1, 44, B.bqGold);
    putLamp(52, G + 4, 51, ICE, 10, 1.25);
    putLamp(76, G + 4, 51, AMBER, 10, 1.25);

    // ========================================================================= 片场 2 BIQI (x=108, z=44)：左传奇比奇城门与稻草人 × 右00后代码高塔
    VX.fill(90, G, 30, 126, G, 58, B.bqSand);
    // 左半区：传奇比奇城古城墙与城楼 (x=92..106, z=36..38)
    VX.fill(92, G + 1, 36, 106, G + 7, 38, B.bqGate);
    VX.fill(97, G + 1, 36, 101, G + 4, 38, 0); // 城门拱洞
    VX.fill(96, G + 5, 36, 102, G + 5, 38, B.bqGold); // 城门匾额“比奇城”底座
    for (let cx = 92; cx <= 106; cx += 2) VX.set(cx, G + 8, 36, B.bqGate); // 城墙垛口
    // 城楼火把
    VX.set(95, G + 5, 39, B.bqLantern); VX.set(103, G + 5, 39, B.bqLantern);
    LAMPS.push([95, G + 5, 39, WARM, 10, 1.3], [103, G + 5, 39, WARM, 10, 1.3]);
    // 真实 3D 体素稻草人（立在城门前金黄草地 x=98, z=44）
    VX.fill(98, G + 1, 43, 98, G + 2, 43, B.log);       // 木桩腿
    VX.set(98, G + 3, 43, B.bqStraw);                    // 稻草躯干
    VX.set(97, G + 3, 43, B.bqWarmWood); VX.set(99, G + 3, 43, B.bqWarmWood); // 稻草人木手臂
    VX.set(98, G + 4, 43, B.bqLantern);                  // 稻草人南瓜灯头
    // 乡间木栅栏
    for (const fx of [92, 94, 96, 102, 104]) VX.set(fx, G + 1, 47, B.bqWarmWood);
    putTree(91, 51, false, 3);
    // 右半区：00后天才冰蓝代码摩天塔 (x=114..124, z=35..41)
    VX.fill(112, G, 32, 126, G, 56, B.bqPlaza);
    VX.fill(115, G + 1, 35, 123, G + 14, 39, B.obsidian);
    VX.fill(116, G + 2, 39, 122, G + 13, 39, B.bqGlass);
    VX.fill(115, G + 14, 35, 123, G + 15, 39, B.bqGold);
    VX.set(119, G + 16, 37, B.lamp);
    LAMPS.push([119, G + 10, 41, ICE, 14, 1.4]);
    // 前方野路子拐弯路（实体店 -> 电商栈 -> 宇宙站 -> 讲台）
    VX.fill(95, G, 50, 121, G, 53, B.bqGoldPath);
    putLamp(112, G + 4, 52, WARM, 10, 1.25);

    // ========================================================================= 片场 3 DATA (x=152, z=44)：后台数据冰火双广场
    VX.fill(134, G, 30, 170, G, 58, B.bqPlaza);
    // 左半区：冰冷最优解实验室 (x=136..149, z=35..44)
    VX.fill(136, G + 1, 35, 149, G + 9, 36, B.bqRackCold);
    VX.fill(137, G + 1, 41, 138, G + 2, 42, B.bqGlass); // 低矮柱子 108
    VX.fill(140, G + 1, 41, 141, G + 3, 42, B.bqGlass); // 836
    VX.fill(143, G + 1, 41, 144, G + 3, 42, B.bqGlass); // 958
    VX.fill(146, G + 1, 41, 147, G + 4, 42, B.bqGlass); // 1225
    // 右半区：黑哥黄意外爆款星光喷泉广场 (x=154..168, z=35..46)
    VX.fill(154, G, 35, 168, G, 54, B.wred);
    VX.fill(155, G + 1, 36, 157, G + 11, 38, B.bqGold); // 70万金柱
    VX.fill(160, G + 1, 36, 162, G + 10, 38, B.bqGold); // 60万大白鹅金柱
    VX.fill(165, G + 1, 36, 167, G + 15, 38, B.bqGold); // 95.5万冲天金塔！
    VX.set(166, G + 16, 37, B.bqLantern);
    putLamp(136, G + 4, 51, ICE, 11, 1.25);
    putLamp(168, G + 4, 51, WARM, 13, 1.45);

    // ========================================================================= 片场 4 VAULT (x=64, z=90)：删库废墟 → 117万永生金库 & 81决定减法回廊 & 宇宙天文台
    VX.fill(46, G, 74, 84, G, 106, B.bqPlaza);
    // 左中：初始“老数据库玻璃巨墙”(x=54..64, y=G+1..G+9, z=81..83) -> 讲“数据库删了”时实时崩塌，再升起 117 万黑曜石金库！
    VX.fill(54, G + 1, 81, 64, G + 9, 83, B.bqRackCold);
    VX.fill(55, G + 2, 83, 63, G + 8, 83, B.bqGlass);
    // 右侧：81 个决定减法回廊（6 根工具灯柱，讲到“停掉删掉放弃”时熄灭一半！）
    for (let i = 0; i < 6; i++) {
      const px = 68 + i * 2;
      VX.fill(px, G + 1, 82, px, G + 5, 82, B.obsidian);
      VX.set(px, G + 6, 82, B.bqLantern);
    }
    // 远端左下：宇宙科普 100 万+ 星空天文台 (x=48..54, z=94..99)
    VX.fill(48, G + 1, 94, 54, G + 6, 99, B.bqCosmos);
    VX.fill(49, G + 7, 95, 53, G + 8, 98, B.bqCosmos);
    VX.set(51, G + 9, 96, B.bqGold);
    putLamp(50, G + 4, 88, ICE, 10, 1.2);
    putLamp(79, G + 4, 88, WARM, 11, 1.3);

    // ========================================================================= 片场 5 CLOCK (x=108, z=90)：凌晨 3:59 巨型黑曜石金钟楼 & 3031 条星河书桌
    VX.fill(92, G, 74, 124, G, 104, B.bqPlaza);
    VX.fill(98, G, 82, 118, G, 98, B.bqCosmos); // 脚下深邃星空镜面地砖！
    // 巨型黑曜石镶金钟楼 (x=104..112, z=78..82, 巍峨冲天 y=G+1..G+18)
    VX.fill(104, G + 1, 78, 112, G + 17, 82, B.obsidian);
    VX.fill(105, G + 2, 82, 111, G + 16, 82, B.bqGold);
    VX.fill(106, G + 3, 82, 110, G + 15, 82, B.obsidian);
    // 巨大发光表盘 (x=106..110, y=G+10..G+14, z=82)
    VX.fill(106, G + 10, 82, 110, G + 14, 82, B.bqClockFace);
    VX.fill(105, G + 18, 79, 111, G + 19, 81, B.bqGold);
    VX.set(108, G + 20, 80, B.bqLantern);
    // 前方深夜书桌平台
    VX.fill(106, G + 1, 90, 110, G + 1, 91, B.bqWarmWood);
    VX.set(108, G + 2, 90, B.bqGlass); // 深夜微光电脑屏
    putLamp(96, G + 4, 94, WARM, 10, 1.1);
    putLamp(120, G + 4, 94, WARM, 10, 1.1);
    LAMPS.push([108, G + 12, 84, WARM, 16, 1.45]);

    // ========================================================================= 片场 6 CONTRAST (x=152, z=90)：左 24h 冰冷 AI 流水线 vs 右暖灯人生弯路
    // 左半：冷硬钢灰算法流水线 (x=136..151, z=76..102)
    VX.fill(136, G, 76, 151, G, 102, B.obsidian);
    for (const mx of [138, 142, 146]) {
      VX.fill(mx, G + 1, 80, mx + 1, G + 10, 83, B.bqRackHot);
      VX.set(mx, G + 11, 81, B.redlamp);
    }
    VX.fill(137, G + 1, 87, 150, G + 1, 88, B.bqWarn); // 红色警示传送带
    // 右半：温柔蜿蜒的暖灯人生弯路 (x=153..169, z=76..102)
    VX.fill(153, G, 76, 169, G, 102, B.bqSand);
    for (let z = 78; z <= 100; z++) {
      const rx = Math.round(161 + Math.sin((z - 78) * .28) * 3.2);
      VX.fill(rx - 1, G, z, rx + 1, G, z, B.bqGoldPath);
    }
    putTree(155, 81, false, 3);
    putTree(166, 84, true, 4);
    putTree(156, 95, true, 3);
    putTree(167, 96, false, 3);
    putLamp(158, G + 3, 86, WARM, 11, 1.35);
    putLamp(164, G + 3, 93, WARM, 11, 1.35);
    putLamp(143, G + 4, 92, ALARM, 11, 1.3);

    // ========================================================================= 片场 7 SUNRISE (x=108, z=120)：日出暖屋花园终章
    VX.fill(88, G, 106, 128, G, 132, B.bqSand);
    // 温馨木屋（右侧靠后 x=114..123, z=109..115，亮着暖黄格子窗和烟囱）
    VX.fill(114, G + 1, 109, 123, G + 6, 115, B.bqWarmWood);
    VX.fill(116, G + 2, 115, 118, G + 4, 115, B.bqCabinWin);
    VX.fill(120, G + 2, 115, 121, G + 4, 115, B.bqCabinWin);
    VX.fill(113, G + 7, 108, 124, G + 7, 116, B.bqGate);
    VX.fill(115, G + 8, 110, 122, G + 8, 114, B.bqGate);
    VX.fill(117, G + 9, 111, 120, G + 9, 113, B.bqGate);
    VX.fill(121, G + 8, 110, 121, G + 11, 110, B.stoneSoft); // 温暖烟囱
    // 中央开阔暖石露台（面向日出）
    VX.fill(101, G + 1, 116, 113, G + 1, 122, B.bqMarble);
    VX.fill(102, G + 1, 116, 112, G + 1, 116, B.bqGold);
    VX.fill(92, G, 118, 124, G, 120, B.bqGoldPath);
    // 秋金与樱粉树林环绕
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

  // ========================================================================= 角色与定制像素道具系统
  const TAGS = [], BUBS = [], LBLS = [];
  const bubble = (x, y, z, txt, t, t0, t1) => { if (t >= t0 && t < t1) BUBS.push([x, y, z, txt, t - t0, t1 - t]); };
  const label = (x, y, z, txt, size, col, t, t0, t1 = 1e9) => { if (t >= t0 && t < t1) LBLS.push([x, y, z, txt, size, col, t - t0, t1 - t]); };

  let CUR_LIT_H = .90, CUR_LIT_M = .80;
  const hgImg = o => VX.capture((x, y) => heigePx(x, y, { ...o, noShadow: true }));
  function heige(x, y, z, o = {}, ex = {}) {
    const sc = ex.k ?? (1.75 / 87);
    VX.sprite(hgImg(o), x, y + (ex.dy || 0), z, { k: ex.k, lit: ex.lit ?? CUR_LIT_H, flip: !!o.flip });
    if (!ex.noShadow) VX.shadow(x, y, z, .44);
    if (ex.tag) TAGS.push([x, y + 108 * sc, z, ex.tag, ex.tagCol || '#FFD43B']);
  }
  const clImg = o => VX.capture((x, y) => clawdPx(x, y, { ...o, noShadow: true }));
  function clawd(x, y, z, o = {}, ex = {}) {
    const sc = ex.k ?? .017;
    VX.sprite(clImg(o), x, y + (ex.dy || 0), z, { k: sc, lit: ex.lit ?? CUR_LIT_H, flip: !!o.flip });
    if (!ex.noShadow) VX.shadow(x, y, z, .36);
    if (ex.tag !== false) TAGS.push([x, y + 96 * sc, z, ex.tag || 'Claude', ex.tagCol || '#FFA882']);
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
    const ph = Math.floor(t * 4) % 4, sc = ex.k ?? .022;
    VX.sprite(modelImg(name, emo, ph), x, y + (ex.dy || 0), z, { k: sc, lit: ex.lit ?? CUR_LIT_M, flip: !!ex.flip });
    if (!ex.noShadow) VX.shadow(x, y, z, .46);
    if (ex.tag !== false) {
      const nmMap = { deepseek: 'DeepSeek', doubao: '豆包', kimi: 'Kimi', gpt: 'GPT', qianwen: '千问', gemini: 'Gemini' };
      const defNm = nmMap[name] || name.toUpperCase();
      TAGS.push([x, y + 108 * sc, z, ex.tag || defNm, ex.tagCol || (name === 'gpt' ? '#FFA882' : '#72C9FE')]);
    }
  }

  const PC = {
    群友:   { c1: '#546488', c2: '#3A4868', hair: '#282230', tie: '#72C9FE', glasses: true },
    天才:   { c1: '#283658', c2: '#1C2642', hair: '#221E2C', tie: '#FFD43B', glasses: true },
    上班族: { c1: '#645478', c2: '#483C58', hair: '#282030', tie: '#EAA84C' },
    老婆:   { c1: '#C85878', c2: '#9E3E5A', hair: '#2A1E24' },
    钓友:   { c1: '#8A6240', c2: '#66462C', hair: '#241E22', tie: '#FFD43B' },
    同事:   { c1: '#4C5C78', c2: '#36445C', hair: '#241E2C', glasses: true },
  };
  const pplCache = new Map();
  function pplImg(role, mood = 'neutral', ph = 0) {
    const key = [role, mood, ph].join('|');
    if (pplCache.has(key)) return pplCache.get(key);
    const R = PC[role] || PC.群友, s = new Spr(), H = -90, SK = '#E8BE9E', SKD = '#CA9E7C', D = '#241616';
    const step = (mood === 'walk' && ph % 2) ? 3 : 0;
    s.rect(-10, -16 + step, 8, 12, '#221E2E').rect(2, -16 - step, 8, 12, '#181422');
    s.rect(-11, -5 + step, 9, 5, '#12101A').rect(2, -5 - step, 9, 5, '#12101A');
    s.rect(-14, -56, 28, 40, R.c1).rect(6, -56, 8, 40, R.c2).rect(-6, -56, 12, 8, SK);
    s.rect(-4, -54, 8, 13, '#F4EFE6');
    if (R.tie) s.rect(-2, -51, 4, 20, R.tie);
    if (mood === 'point') s.rect(-20, -50, 6, 18, R.c1).rect(14, -54, 15, 7, R.c1).rect(27, -54, 4, 6, SK);
    else if (mood === 'panic' || mood === 'cheer') s.rect(-20, -68, 6, 20, R.c1).rect(14, -68, 6, 20, R.c2).rect(-20, -72, 6, 4, SK).rect(14, -72, 6, 4, SKD);
    else { const sw = mood === 'walk' ? (ph % 2 ? 4 : -4) : 0; s.rect(-19, -50 + sw, 5, 20, R.c1).rect(14, -50 - sw, 5, 20, R.c2); }
    s.rect(-12, H, 24, 34, SK).rect(6, H, 6, 34, SKD).rect(-12, H, 24, 8, R.hair).rect(-13, H + 2, 2, 12, R.hair).rect(11, H + 2, 2, 12, R.hair);
    const ey = H + 15;
    if (mood === 'panic' || mood === 'shock') s.rect(-10, ey - 1, 6, 6, '#FFFFFF').rect(4, ey - 1, 6, 6, '#FFFFFF').rect(-8, ey + 1, 2, 2, D).rect(6, ey + 1, 2, 2, D);
    else if (mood === 'happy' || mood === 'cheer') s.rect(-9, ey + 1, 5, 2, D).rect(4, ey + 1, 5, 2, D);
    else s.rect(-9, ey, 5, 4, '#FFFFFF').rect(4, ey, 5, 4, '#FFFFFF').rect(-6, ey + 1, 2, 3, D).rect(5, ey + 1, 2, 3, D);
    if (R.glasses) s.rect(-11, ey - 2, 9, 1, '#D89C2A').rect(2, ey - 2, 9, 1, '#D89C2A').rect(-11, ey + 4, 9, 1, '#D89C2A').rect(2, ey + 4, 9, 1, '#D89C2A').rect(-2, ey, 4, 1, '#D89C2A');
    const my = H + 28;
    if (mood === 'happy' || mood === 'cheer') s.rect(-5, my, 10, 2, '#7A3028');
    else if (mood === 'angry' || mood === 'panic' || (mood === 'talk' && ph % 2)) s.rect(-4, my - 1, 8, 4, '#7A3028');
    else s.rect(-4, my, 8, 1, '#7A3028');
    s.outline('#160E14');
    const img = VX.capture((x, y) => s.draw(x, y), 80, 128, 40, 118);
    pplCache.set(key, img);
    return img;
  }
  function ppl(x, y, z, role, mood = 'neutral', t = 0, ex = {}) {
    const walkBob = ex.walk ? -Math.abs(Math.sin(t * 7)) * .07 : 0;
    const sh = ex.shake ? Math.sin(t * 28) * .04 : 0;
    const sc = ex.k ?? (1.75 / 87);
    VX.sprite(pplImg(role, mood, Math.floor(t * 6) % 2), x + sh, y + walkBob + (ex.dy || 0), z, { k: ex.k, lit: ex.lit ?? CUR_LIT_M, flip: !!ex.flip });
    if (!ex.noShadow) VX.shadow(x, y, z, .42);
    if (ex.tag !== false) TAGS.push([x, y + 114 * sc, z, ex.tag || role, ex.tagCol || '#F2E6C8']);
  }

  // 定制高辨识度像素道具（木剑、钓鱼竿、红心、大白鹅、实体店牌、电商包裹、望远镜、BUG虫、茶杯、月亮、太阳）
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
  const prop = (x, y, z, name, ex = {}) => { if (PROPS[name]) VX.sprite(PROPS[name], x, y, z, { k: ex.k ?? .026, lit: ex.lit ?? CUR_LIT_H, flip: !!ex.flip }); };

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
  // 慢漂浮萤火粒子（用于凌晨钟楼与日出花园的情感呼吸）
  function fireflies(t, cx, cy, cz, rx, ry, rz, col = [255, 218, 128], n = 36) {
    for (let i = 0; i < n; i++) {
      const a = t * (.35 + hh(i, 1) * .35) + hh(i, 2) * 6.28;
      const x = cx + (hh(i, 3) - .5) * rx * 2 + Math.sin(a) * .6;
      const y = cy + hh(i, 4) * ry + Math.cos(a * 1.3) * .35;
      const z = cz + (hh(i, 5) - .5) * rz * 2 + Math.cos(a * .8) * .5;
      const glow = .045 + .04 * (.5 + .5 * Math.sin(t * 2.8 + i * 1.7));
      VX.pt(x, y, z, glow, col, true);
    }
  }

  // ========================================================================= 摄像机平滑样条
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
  const K = (t, p, q, f = 56) => [t, p, q, f];
  const SHOTS = window.BUQUAN_SHOTS = [];
  const FLS = [];
  const flash = (t, col = '#FFFFFF', a = .42, d = .25) => FLS.push([t, col, a, d]);
  const shot = (t0, t1, opt) => { if (t1 > t0) SHOTS.push({ t0, t1, ...opt }); };
  const pickShot = t => SHOTS.find(s => t >= s.t0 && t < s.t1) || SHOTS[SHOTS.length - 1];

  // ========================================================================= 1920×1080 作品集级动态图形套件
  const fadeIO = (t, a, b, fi = .22, fo = .22) => Math.min(clamp01((t - a) / fi), clamp01((b - t) / fo));

  function outlined(c, txt, x, y, size, col = '#FFFFFF', o = {}) {
    c.save(); c.font = `${o.w || 800} ${size}px ${o.mono ? MONO : FONT}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle';
    if (o.shadow !== false) { c.shadowColor = 'rgba(0,0,0,.62)'; c.shadowBlur = 8; c.shadowOffsetY = 3; }
    c.lineJoin = 'round'; c.strokeStyle = o.stroke || '#140A10'; c.lineWidth = o.lw ?? Math.max(5, Math.round(size * .18));
    if (c.lineWidth > 0) c.strokeText(txt, x, y);
    c.shadowColor = 'transparent'; c.fillStyle = col; c.fillText(txt, x, y); c.restore();
  }
  function panel(c, x, y, w, h, border = '#FFD43B', bg = 'rgba(16,13,28,.92)', r = 16) {
    c.save(); c.fillStyle = bg; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill();
    c.strokeStyle = border; c.lineWidth = 3.5; c.stroke(); c.restore();
  }
  function tagUI(c, txt, a = 1, col = '#FFD43B') {
    if (a <= 0) return;
    c.save(); c.globalAlpha = a; c.font = `800 28px ${FONT}`; const w = c.measureText(txt).width + 48;
    panel(c, 44, 34, w, 52, col, 'rgba(14,11,24,.88)', 12);
    outlined(c, txt, 44 + w / 2, 60, 28, col, { lw: 0, shadow: false }); c.restore();
  }
  function slam(c, t, t0, txt, y = 210, size = 86, col = '#FFD43B', hold = 2.0, rot = -.025) {
    const dt = t - t0; if (dt < 0 || dt > hold) return;
    const s = 1 + .42 * Math.exp(-dt * 12), a = fadeIO(t, t0, t0 + hold, .09, .24);
    c.save(); c.globalAlpha = a; c.translate(960, y); c.rotate(rot); c.scale(s, s);
    outlined(c, txt, 0, 0, size, col, { lw: Math.round(size * .18) }); c.restore();
  }
  function stamp(c, t, t0, txt, x = 1440, y = 235, col = '#FF5A5A', hold = 2.4) {
    const dt = t - t0; if (dt < 0 || dt > hold) return;
    const s = 1 + .78 * Math.exp(-dt * 14), a = fadeIO(t, t0, t0 + hold, .06, .24);
    c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(-.11); c.scale(s, s);
    c.font = `900 42px ${FONT}`; const hw = Math.max(150, c.measureText(txt).width / 2 + 32);
    c.strokeStyle = col; c.lineWidth = 7; c.fillStyle = 'rgba(20,10,16,.90)';
    c.fillRect(-hw, -44, hw * 2, 88); c.strokeRect(-hw, -44, hw * 2, 88);
    outlined(c, txt, 0, 2, 42, col, { lw: 4, shadow: false }); c.restore();
  }

  // 1. 电影遮幅黑边（安静走心段落，压住画面质感但不挡字幕）
  function letterbox(c, k = 1) {
    if (k <= 0) return;
    c.save(); c.fillStyle = `rgba(10,8,16,${.86 * k})`;
    c.fillRect(0, 0, 1920, Math.round(74 * k));
    c.restore();
  }

  // 2. 顶部极简电影章节进度条（右上方克制指示，不和左上 tagUI 撞车）
  const CHAPTERS = window.BUQUAN_CHAPTERS = [];
  function progressRibbon(c, t) {
    if (!CHAPTERS.length) return;
    let active = 0;
    for (let i = 0; i < CHAPTERS.length; i++) if (t >= CHAPTERS[i][0]) active = i;
    const xR = 1876, y = 58, gap = 24;
    const totalW = (CHAPTERS.length - 1) * gap + 190;
    const x0 = xR - totalW;
    c.save();
    panel(c, x0 - 18, 34, totalW + 36, 50, 'rgba(255,212,59,.35)', 'rgba(14,11,24,.78)', 12);
    outlined(c, CHAPTERS[active][1], x0 + 82, 59, 21, '#FFD43B', { lw: 0, shadow: false, w: 800 });
    for (let i = 0; i < CHAPTERS.length; i++) {
      const dx = x0 + 180 + i * gap;
      c.fillStyle = i === active ? '#FFD43B' : i < active ? 'rgba(255,212,59,.55)' : 'rgba(250,246,238,.25)';
      c.beginPath(); c.arc(dx, 59, i === active ? 6.5 : 4.2, 0, Math.PI * 2); c.fill();
    }
    c.restore();
  }

  // 3. 电影章节动态扉页卡（克制金色细线展开 + 蒙版滑出排字）
  function chapterBanner(c, t, t0, t1, num, title, sub, col = '#FFD43B') {
    const a = fadeIO(t, t0, t1, .28, .35); if (a <= 0) return;
    const p = easeOut5(seg01(t, t0, t0 + .65));
    c.save(); c.globalAlpha = a;
    c.fillStyle = 'rgba(12,10,22,.64)'; c.fillRect(0, 290, 1920, 250);
    const lw = 680 * p;
    c.fillStyle = col; c.fillRect(960 - lw / 2, 314, lw, 3); c.fillRect(960 - lw / 2, 514, lw, 3);
    outlined(c, num, 960, 354, 26, col, { lw: 0, shadow: false, mono: true, w: 700 });
    c.save(); c.beginPath(); c.rect(200, 376, 1520, 96); c.clip();
    outlined(c, title, 960, 424 + (1 - p) * 56, 66, '#FAF6EE', { lw: 6, w: 900 });
    c.restore();
    outlined(c, sub, 960, 482, 26, '#D4CCE2', { lw: 0, shadow: false, w: 600 });
    c.restore();
  }

  // 4. 电影级编辑排版金句卡（用于《好了吗？》《工作只是手段，生活才是目的》等全片最高情感瞬间）
  function editorialQuote(c, t, t0, t1, kicker, line1, line2 = '', o = {}) {
    const a = fadeIO(t, t0, t1, .35, .38); if (a <= 0) return;
    const p1 = easeOut5(seg01(t, t0, t0 + .75));
    const p2 = easeOut5(seg01(t, t0 + .45, t0 + 1.2));
    const bgA = o.bgA ?? .78;
    const col1 = o.col1 || '#FAF6EE', col2 = o.col2 || '#FFD43B';
    c.save(); c.globalAlpha = a;
    // 柔暗幕布衬托纯净字形
    const g = c.createRadialGradient(960, 450, 80, 960, 450, 980);
    g.addColorStop(0, `rgba(14,11,24,${bgA})`);
    g.addColorStop(1, `rgba(10,8,18,${bgA * .62})`);
    c.fillStyle = g; c.fillRect(0, 0, 1920, 912);
    // 细金标尺与小眉题（实测文字宽度，绝不穿线！）
    if (kicker) {
      c.font = `700 24px ${FONT}`;
      const halfK = c.measureText(kicker).width / 2 + 28;
      const kw = 130 * p1;
      c.fillStyle = col2;
      c.fillRect(960 - halfK - kw, 316, kw, 2);
      c.fillRect(960 + halfK, 316, kw, 2);
      outlined(c, kicker, 960, 316, 24, col2, { lw: 0, shadow: false, w: 700 });
    }
    // 主句 1 遮罩升起
    const y1 = line2 ? 416 : 455;
    c.save(); c.beginPath(); c.rect(120, y1 - 74, 1680, 148); c.clip();
    outlined(c, line1, 960, y1 + (1 - p1) * 70, o.size1 || 88, col1, { lw: 8, w: 900 });
    c.restore();
    // 主句 2 遮罩升起
    if (line2) {
      const y2 = 542;
      c.save(); c.beginPath(); c.rect(120, y2 - 74, 1680, 148); c.clip();
      outlined(c, line2, 960, y2 + (1 - p2) * 70, o.size2 || 92, col2, { lw: 8, w: 900 });
      c.restore();
    }
    if (o.foot) outlined(c, o.foot, 960, 648, 28, '#D6CEE6', { lw: 0, shadow: false, w: 600 });
    c.restore();
  }

  // 5. 高质感真实截图巨幕（支持流光扫边与动态高亮框，严控 y <= 895 不压字幕）
  function worldScreen(c, t, t0, t1, o) {
    const a = fadeIO(t, t0, t1, .24, .24);
    const im = IMG[o.key];
    if (a <= 0 || !im || !im.naturalWidth) return;
    let w = o.w || 840;
    let sc = (w - 32) / im.naturalWidth;
    let ih = im.naturalHeight * sc;
    const maxH = o.maxH || 690;
    if (ih > maxH) { ih = maxH; w = Math.round(ih / im.naturalHeight * im.naturalWidth + 32); }
    const h = ih + 76;
    let cx = o.x ?? 960, cy = o.y ?? 475;
    cy = Math.max(h / 2 + 100, Math.min(896 - h / 2, cy));
    const popK = .92 + .08 * easeOut3(seg01(t, t0, t0 + .32));
    c.save();
    if (o.beamFrom) {
      const bp = VX.project(o.beamFrom[0], o.beamFrom[1], o.beamFrom[2], 4);
      if (bp && bp.cz > .5) {
        const grad = c.createLinearGradient(bp.x, bp.y, cx, cy);
        grad.addColorStop(0, `rgba(255,212,59,${.28 * a})`);
        grad.addColorStop(1, `rgba(255,212,59,${.02 * a})`);
        c.fillStyle = grad;
        c.beginPath(); c.moveTo(bp.x, bp.y); c.lineTo(cx - w * popK / 2, cy - h * popK / 2); c.lineTo(cx + w * popK / 2, cy + h * popK / 2); c.closePath(); c.fill();
      }
    }
    c.globalAlpha = a;
    c.translate(cx, cy); c.scale(popK, popK); c.translate(-cx, -cy);
    const x0 = cx - w / 2, y0 = cy - h / 2;
    panel(c, x0, y0, w, h, o.border || '#FFD43B', 'rgba(14,11,24,.96)', 18);
    const badge = o.badge || '真实素材';
    c.font = `900 20px ${FONT}`;
    const bw = Math.max(114, Math.ceil(c.measureText(badge).width + 24));
    c.fillStyle = o.border || '#FFD43B';
    c.beginPath(); c.roundRect(x0 + 16, y0 + 13, bw, 36, 8); c.fill();
    outlined(c, badge, x0 + 16 + bw / 2, y0 + 31, 20, '#140A10', { lw: 0, shadow: false, w: 900 });
    const titleX = x0 + 16 + bw + 12, maxTW = Math.max(120, w - (bw + 44));
    c.font = `800 22px ${FONT}`;
    const tW = c.measureText(o.title || '').width;
    const tSz = tW > maxTW ? Math.max(16, Math.floor(22 * maxTW / tW)) : 22;
    outlined(c, o.title || '', titleX, y0 + 31, tSz, '#FAF6EE', { align: 'left', lw: 0, shadow: false });
    c.imageSmoothingEnabled = true;
    c.drawImage(im, x0 + 16, y0 + 58, w - 32, ih);
    c.strokeStyle = '#322C4A'; c.lineWidth = 2; c.strokeRect(x0 + 16, y0 + 58, w - 32, ih);
    // 流光扫面
    const shineU = seg01(t, t0 + .15, t0 + .85);
    if (shineU > 0 && shineU < 1) {
      c.save(); c.beginPath(); c.rect(x0 + 16, y0 + 58, w - 32, ih); c.clip();
      const sx = x0 + 16 + (w + 180) * shineU - 90;
      const sg = c.createLinearGradient(sx - 60, y0, sx + 60, y0 + ih);
      sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(.5, 'rgba(255,244,200,.18)'); sg.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = sg; c.fillRect(sx - 90, y0 + 58, 180, ih); c.restore();
    }
    for (const [rx, ry, rw, rh, atT, bCol] of (o.boxes || [])) {
      const q = easeOut3(seg01(t, atT, atT + .32)); if (q <= 0) continue;
      const bx = x0 + 16 + (w - 32) * rx, by = y0 + 58 + ih * ry;
      c.fillStyle = 'rgba(255,212,59,.14)'; c.fillRect(bx, by, (w - 32) * rw * q, ih * rh);
      c.strokeStyle = bCol || '#FFD43B'; c.lineWidth = 4; c.strokeRect(bx, by, (w - 32) * rw * q, ih * rh);
    }
    c.restore();
  }

  // 6. 作品集级动态柱状对比看板（弹簧动画 + 数字滚动 + 实证标签）
  function kineticBars(c, t, t0, t1, o) {
    const a = fadeIO(t, t0, t1, .22, .22); if (a <= 0) return;
    const x = o.x ?? 960, y = o.y ?? 485, w = o.w ?? 900, h = o.h ?? 500;
    const x0 = x - w / 2, y0 = y - h / 2;
    c.save(); c.globalAlpha = a;
    panel(c, x0, y0, w, h, o.border || '#72C9FE', 'rgba(14,11,26,.94)', 18);
    // 顶栏
    c.fillStyle = o.border || '#72C9FE'; c.beginPath(); c.roundRect(x0 + 20, y0 + 16, 154, 36, 8); c.fill();
    outlined(c, o.badge || '后台实测', x0 + 97, y0 + 34, 20, '#140A10', { lw: 0, shadow: false, w: 900 });
    outlined(c, o.title || '', x0 + 190, y0 + 34, 25, '#FAF6EE', { align: 'left', lw: 0, shadow: false, w: 800 });
    // 基线
    const baseLineY = y0 + h - 76, topLineY = y0 + 96, maxBarH = baseLineY - topLineY;
    c.strokeStyle = 'rgba(250,246,238,.18)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x0 + 36, baseLineY); c.lineTo(x0 + w - 36, baseLineY); c.stroke();
    const items = o.items || [], n = items.length;
    const slotW = (w - 88) / Math.max(1, n), barW = Math.min(118, slotW * .56);
    items.forEach((it, idx) => {
      const k = easeOut5(seg01(t, it.at ?? t0, (it.at ?? t0) + .65));
      const bh = Math.max(8, maxBarH * (it.ratio || .1) * k);
      const bx = x0 + 44 + slotW * idx + (slotW - barW) / 2;
      const by = baseLineY - bh;
      const bg = c.createLinearGradient(bx, by, bx, baseLineY);
      bg.addColorStop(0, it.col || '#72C9FE');
      bg.addColorStop(1, it.col2 || 'rgba(74,132,232,.35)');
      c.fillStyle = bg;
      c.beginPath(); c.roundRect(bx, by, barW, bh, [10, 10, 2, 2]); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.stroke();
      // 动态滚数
      if (k > .05) {
        const curVal = it.num != null ? Math.round(it.num * k) : null;
        const disp = it.fmt ? it.fmt(curVal, k) : (it.valText || '');
        outlined(c, disp, bx + barW / 2, by - 22, it.big ? 30 : 24, it.col || '#FFD43B', { lw: 4, mono: true });
      }
      outlined(c, it.label, bx + barW / 2, baseLineY + 26, 21, '#FAF6EE', { lw: 0, shadow: false, w: 700 });
      if (it.sub) outlined(c, it.sub, bx + barW / 2, baseLineY + 52, 17, '#A6A0BE', { lw: 0, shadow: false, w: 600 });
    });
    c.restore();
  }

  // 7. “108 次播放 · 3 个赞”专属弹出卡片（逐个跳出：我 / 我老婆 / 钓鱼朋友）
  function threeLikesCard(c, t, t0, t1, tA, tB, tC) {
    const a = fadeIO(t, t0, t1, .20, .22); if (a <= 0) return;
    const x0 = 1120, y0 = 190, w = 720, h = 520;
    c.save(); c.globalAlpha = a;
    panel(c, x0, y0, w, h, '#FFD43B', 'rgba(16,12,28,.95)', 18);
    outlined(c, 'Token 科普 · 真实战绩', x0 + 360, y0 + 46, 30, '#FFD43B', { lw: 0, shadow: false, w: 900 });
    outlined(c, '播放 108 次   ·   点赞 3 个', x0 + 360, y0 + 96, 36, '#FAF6EE', { lw: 0, shadow: false, w: 900 });
    const rows = [
      [tA, '♥  第 1 个赞', '我自己点的', '#72C9FE'],
      [tB, '♥  第 2 个赞', '我老婆点的', '#FF789A'],
      [tC, '♥  第 3 个赞', '发给一起钓鱼的朋友，让他点的', '#FFD43B'],
    ];
    rows.forEach(([rt, left, right, col], i) => {
      const q = easeBack(seg01(t, rt, rt + .36));
      if (t < rt) return;
      const ry = y0 + 158 + i * 108;
      c.save(); c.translate(x0 + 360, ry + 42); c.scale(.86 + .14 * q, .86 + .14 * q); c.translate(-(x0 + 360), -(ry + 42));
      panel(c, x0 + 36, ry, w - 72, 84, col, 'rgba(30,24,48,.92)', 14);
      outlined(c, left, x0 + 64, ry + 42, 26, col, { align: 'left', lw: 0, shadow: false, w: 900 });
      outlined(c, right, x0 + w - 62, ry + 42, 26, '#FAF6EE', { align: 'right', lw: 0, shadow: false, w: 800 });
      c.restore();
    });
    c.restore();
  }

  // 8. 凌晨 3:59 · 24 小时径向极坐标钟盘 + 3031 条消息实时计数动画
  function midnightDial(c, t, t0, t1, tPeak, tLate) {
    const a = fadeIO(t, t0, t1, .28, .28); if (a <= 0) return;
    const cx = 1440, cy = 470, R = 215;
    c.save(); c.globalAlpha = a;
    panel(c, cx - 310, cy - 305, 620, 610, 'rgba(255,212,59,.55)', 'rgba(12,10,24,.90)', 24);
    outlined(c, '4 个月真实对话时间分布', cx, cy - 262, 25, '#FFD43B', { lw: 0, shadow: false, w: 800 });
    // 24 小时实测相对活跃轮廓（0 点最高 251，17 点次高 245，0..3 点高活跃）
    const dist = [1.0, .62, .44, .28, .02, .01, .02, .06, .18, .32, .48, .55, .52, .46, .58, .66, .74, .96, .72, .64, .68, .75, .82, .88];
    const sweep = easeOut3(seg01(t, t0 + .2, t0 + 2.2));
    // 极坐标底环
    for (const r of [R * .45, R * .75, R]) {
      c.strokeStyle = 'rgba(250,246,238,.12)'; c.lineWidth = 1.5;
      c.beginPath(); c.arc(cx, cy + 12, r, 0, Math.PI * 2); c.stroke();
    }
    // 24 根辐射柱
    for (let h = 0; h < 24; h++) {
      const ang = -Math.PI / 2 + h / 24 * Math.PI * 2;
      const isNight = h <= 3 || h === 23;
      const isPeak = h === 0 && t >= tPeak - .2;
      const isLate = h === 3 && t >= tLate - .2;
      const len = (24 + dist[h] * (R - 54)) * sweep;
      c.strokeStyle = isPeak ? '#FFD43B' : isLate ? '#FF6B78' : isNight ? '#72C9FE' : 'rgba(180,174,210,.36)';
      c.lineWidth = isPeak || isLate ? 11 : 6; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(cx + Math.cos(ang) * 46, cy + 12 + Math.sin(ang) * 46);
      c.lineTo(cx + Math.cos(ang) * (46 + len * .78), cy + 12 + Math.sin(ang) * (46 + len * .78));
      c.stroke();
    }
    // 钟点标签
    for (const [h, lbl] of [[0, '00:00'], [6, '06:00'], [12, '12:00'], [18, '18:00']]) {
      const ang = -Math.PI / 2 + h / 24 * Math.PI * 2;
      outlined(c, lbl, cx + Math.cos(ang) * (R + 28), cy + 12 + Math.sin(ang) * (R + 28), 19, h === 0 ? '#FFD43B' : '#A6A0BE', { lw: 0, shadow: false, mono: true });
    }
    // 动态扫针（指向 00:00 → 缓缓移向 03:59）
    const handH = t < tPeak ? lerp(18, 24, sm(seg01(t, t0, tPeak))) : t < tLate ? lerp(0, 3.98, sm(seg01(t, tPeak, tLate))) : 3.98;
    const hAng = -Math.PI / 2 + (handH % 24) / 24 * Math.PI * 2;
    c.strokeStyle = '#FFD43B'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(cx, cy + 12); c.lineTo(cx + Math.cos(hAng) * (R - 26), cy + 12 + Math.sin(hAng) * (R - 26)); c.stroke();
    // 中心实时数字
    const msgCnt = Math.round(3031 * easeOut3(seg01(t, t0, t0 + 1.8)));
    outlined(c, t >= tLate ? '03:59' : t >= tPeak ? '00:00' : `${msgCnt}`, cx, cy + 8, 34, t >= tLate ? '#FF6B78' : '#FFD43B', { lw: 4, mono: true });
    // 底部汇总条
    const footTxt = t >= tLate ? '最晚消息 03:59 · 64/104 天凌晨在线' : t >= tPeak ? '0 点最活跃 · 104 天里 64 天凌晨敲字' : `累计发给 AI：${msgCnt} 条真实消息`;
    outlined(c, footTxt, cx, cy + 266, 22, '#FAF6EE', { lw: 0, shadow: false, w: 700 });
    c.restore();
  }

  function holoBoard(c, x, y, w, h, title, badge, border = '#FFD43B', rows = []) {
    c.save();
    panel(c, x - w / 2, y - h / 2, w, h, border, 'rgba(14,11,26,.94)', 18);
    c.fillStyle = border; c.beginPath(); c.roundRect(x - w / 2 + 18, y - h / 2 + 14, 154, 36, 8); c.fill();
    outlined(c, badge, x - w / 2 + 95, y - h / 2 + 32, 20, '#140A10', { lw: 0, shadow: false, w: 900 });
    outlined(c, title, x - w / 2 + 186, y - h / 2 + 32, 24, border, { align: 'left', lw: 0, shadow: false, w: 900 });
    rows.forEach(([txt, col, bg], i) => {
      const ry = y - h / 2 + 76 + i * 56;
      if (bg) { c.fillStyle = bg; c.beginPath(); c.roundRect(x - w / 2 + 20, ry - 20, w - 40, 44, 8); c.fill(); }
      outlined(c, txt, x - w / 2 + 34, ry + 2, 24, col || '#FAF6EE', { align: 'left', lw: 0, shadow: false });
    });
    c.restore();
  }

  function worldSign(c, x, y, z, title, sub, border = '#FFD43B', w = 420) {
    const p = VX.project(x, y, z, 4);
    if (!p || p.cz < 1 || p.cz > 42) return;
    const sc = clamp01(14 / p.cz) * .62 + .38;
    c.save(); c.translate(p.x, p.y); c.scale(sc, sc);
    panel(c, -w / 2, -46, w, sub ? 90 : 64, border, 'rgba(16,12,28,.90)', 14);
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

  // 暖光散景光斑（温柔情感和日出段加高级摄影氛围）
  function warmBokeh(c, t, a = .28, colRgb = '255,214,132', n = 16) {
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
    for (const [x, y, z, txt, col] of TAGS) {
      const p = VX.project(x, y, z, 4); if (!p || !p.vis || p.cz > 34) continue;
      c.save(); c.font = `800 24px ${FONT}`; const w = c.measureText(txt).width + 26;
      c.fillStyle = 'rgba(16,12,26,.84)'; c.beginPath(); c.roundRect(p.x - w / 2, p.y - 18, w, 34, 8); c.fill();
      c.strokeStyle = col || '#FFD43B'; c.lineWidth = 2.5; c.stroke();
      outlined(c, txt, p.x, p.y - 1, 21, col || '#FFD43B', { lw: 0, shadow: false }); c.restore();
    }
    for (const [x, y, z, txt, age, rem] of BUBS) {
      const p = VX.project(x, y, z, 4); if (!p || p.cz < .4 || p.cz > 38) continue;
      const a = Math.min(clamp01(age / .15), clamp01(rem / .18));
      c.save(); c.globalAlpha = a; c.font = `800 26px ${FONT}`; const w = c.measureText(txt).width + 38;
      const bx = Math.max(w / 2 + 24, Math.min(1920 - w / 2 - 24, p.x));
      const by = Math.max(108, Math.min(875, p.y));
      c.fillStyle = '#FAF6EE'; c.strokeStyle = '#140A10'; c.lineWidth = 4;
      c.beginPath(); c.roundRect(bx - w / 2, by - 78, w, 50, 12); c.fill(); c.stroke();
      outlined(c, txt, bx, by - 53, 25, '#1A1428', { lw: 0, shadow: false }); c.restore();
    }
    for (const [x, y, z, txt, size, col, age, rem] of LBLS) {
      const p = VX.project(x, y, z, 4); if (!p || p.cz < .4 || p.cz > 46) continue;
      const a = Math.min(clamp01(age / .16), clamp01(rem / .18));
      c.save(); c.globalAlpha = a; outlined(c, txt, p.x, p.y, size || 34, col || '#FFD43B', { lw: 8 }); c.restore();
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
    c.fillStyle = 'rgba(12,9,22,.76)';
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
      c.filter = 'blur(15px)'; c.globalAlpha = .13; c.drawImage(BR, 0, 0, 1920, 1080);
      c.filter = 'blur(4px)'; c.globalAlpha = .05; c.drawImage(BR, 0, 0, 1920, 1080); c.restore();
    }
    const g = c.createRadialGradient(960, 540, 440, 960, 540, 1180);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,6,14,.42)');
    c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
  }

  function dust(t, cam) {
    for (let i = 0; i < 42; i++) {
      const x = cam.x - 8 + ((hh(i, 1) * 16 + t * .22) % 16 + 16) % 16;
      const z = cam.z - 8 + ((hh(i, 2) * 16 + .3 * Math.sin(t * .4 + i)) % 16 + 16) % 16;
      const y = cam.y - 3 + ((hh(i, 3) * 6 + .2 * Math.sin(t + i)) % 6 + 6) % 6;
      if (VX.at(Math.floor(x), Math.floor(y), Math.floor(z))) continue;
      VX.pt(x, y, z, .038, [255, 218, 166], true);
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
        if (h >= 58 && h <= 176) {
          const y = r * .3 + g * .55 + b * .15;
          d[i] = Math.min(255, Math.round(y * 1.04));
          d[i + 1] = Math.round(y * .90);
          d[i + 2] = Math.round(y);
          dirty = true;
          continue;
        }
      }
      if (r >= g && g > r - 20 && r - b >= 20) {
        d[i + 1] = Math.max(b, r - 20);
        dirty = true;
      }
    }
    if (dirty) c.putImageData(id, 0, 0);
  }

  function LOOP(t) {
    if (!BUILT) buildWorld();
    VX.setMip(1.25);
    VX.setMoonDir([-.65, .38, .55]);
    TAGS.length = 0; BUBS.length = 0; LBLS.length = 0;

    const S = pickShot(t);
    const cam = S ? (S.keys ? along(S.keys, t) : S.cam(t)) : { p: [SUNRISE.x, G + 4, SUNRISE.z + 10], q: [SUNRISE.x, G + 3, SUNRISE.cabZ], fov: 56 };
    let shakeX = 0, shakeY = 0;
    if (S && S.kicks) for (const [kt, mag] of S.kicks) {
      const dt = t - kt; if (dt >= 0 && dt < .45) { const amp = mag * .08 * Math.exp(-dt * 8); shakeX += Math.sin(dt * 90) * amp; shakeY += Math.cos(dt * 110) * amp * .6; }
    }
    const ang = look(cam.p, cam.q);
    const camPose = {
      x: cam.p[0] + shakeX + .026 * Math.sin(t * 1.05),
      y: cam.y !== undefined ? cam.y : cam.p[1] + shakeY + .016 * Math.sin(t * 1.45),
      z: cam.p[2],
      yaw: ang.yaw + .0035 * Math.sin(t * .80),
      pitch: ang.pitch + .002 * Math.cos(t * 1.05),
      fov: cam.fov || 56,
      roll: .0025 * Math.sin(t * .65),
    };

    const dayVal = S && S.day !== undefined ? (typeof S.day === 'function' ? S.day(t) : S.day) : DUSK;
    CUR_LIT_M = dayVal >= DAY - .06 ? .72 : dayVal >= GOLDEN - .04 ? .76 : .80;
    CUR_LIT_H = dayVal >= DAY - .06 ? .82 : dayVal >= GOLDEN - .04 ? .86 : .90;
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
    post(c);
    const S = pickShot(t);
    drawWorldHUD(c);
    if (S && S.ui) S.ui(c, t);
    progressRibbon(c, t);
    for (const [ft, col, a, d] of FLS) {
      const dt = t - ft; if (dt >= 0 && dt < d) { c.save(); c.globalAlpha = a * (1 - dt / d); c.fillStyle = col; c.fillRect(0, 0, 1920, 1080); c.restore(); }
    }
    drawSubtitle(c, t);
    greenGuard(c);
  };
  LOOPS.pxBuquan = LOOP;

  window.BUQUAN = {
    B, G, VX, D, IMG, K, shot, P, A, AT, PE, LS, LE, sfx, edit, fillEdit, flash, CHAPTERS,
    heige, clawd, model, ppl, prop, bubble, label,
    burst, riseSparks, orbitSparks, ringPulse, dataStream, firework, fireflies,
    seg01, sm, easeOut3, easeOut5, easeBack, lerp, hh, clamp01, fadeIO,
    outlined, panel, tagUI, slam, stamp, letterbox, chapterBanner, editorialQuote,
    worldScreen, kineticBars, threeLikesCard, midnightDial, holoBoard, worldSign, skyBeams, warmBokeh,
    ANXIETY, BIQI, DATA, VAULT, CLOCK, CONTRAST, SUNRISE,
    AMBER, WARM, SUN, ALARM, ICE, ROSE, VIOLET, DEEP, NIGHT, DUSK, GOLDEN, DAWN, DAY, FONT, MONO,
  };
})();
