// scenes/suanli.js: V080「DeepSeek与字节国产算力双响炮」（2026-12-06）
// 黑哥「我的世界大电影」混合宇宙：6 大算力电影片场 + 3D 巨幕动态播放 10 段央视/一财真实新闻视频 + 12 张真实数据截图 + 480×270 零绿精细体素
(() => {
  const { B } = VX;
  const G = 12;
  const clamp01 = v => Math.max(0, Math.min(1, v));
  const sm = v => { v = clamp01(v); return v * v * (3 - 2 * v); };
  const seg01 = (t, a, b) => clamp01((t - a) / Math.max(1e-4, b - a));
  const lerp = (a, b, k) => a + (b - a) * k;
  const hh = (a, b = 0) => { const v = Math.sin(a * 91.3 + b * 47.7 + 13.1) * 43758.5453; return v - Math.floor(v); };

  const D = window.SUANLI_DATA || { cues: [], keys: [], marks: {}, len: 246.282, lines: [] };
  const MEDIA = window.SUANLI_MEDIA || { images: {}, videos: {} };
  const SFX = window.SUANLI_SFX = [];
  const sfx = (t, name, db = -12) => SFX.push([+Math.max(0, t).toFixed(3), name, db]);

  // 预加载 12 张零绿真实截图与 10 张零绿电视新闻视频图集（window.onload 前完成解码，多进程渲染 100% 确定性同步）
  const IMG = {};
  for (const [k, meta] of Object.entries(MEDIA.images || {})) {
    const im = document.createElement('img');
    im.src = meta.src;
    im.style.display = 'none';
    document.body.appendChild(im);
    IMG[k] = im;
  }
  const VID = {};
  for (const [k, meta] of Object.entries(MEDIA.videos || {})) {
    const pages = meta.pages || (meta.src ? [meta.src] : []);
    const ims = pages.map(src => {
      const im = document.createElement('img');
      im.src = src;
      im.style.display = 'none';
      document.body.appendChild(im);
      return im;
    });
    VID[k] = { ...meta, ims, im: ims[0] };
  }

  const AMBER = [1, .72, .40], WARM = [1, .80, .54], ALARM = [1, .28, .28], ICE = [.46, .74, 1], ROSE = [1, .52, .72];
  const DUSK = .34, NIGHT = .15, DAY = .58, GOLDEN = .44;
  const FONT = '"HarmonyOS Sans SC","PingFang SC","Microsoft YaHei",system-ui,sans-serif';

  const MISS = window.SUANLI_MISS = [];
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
  const A = (phrase, off = -.12, nth = 0) => Math.max(0, findAt(phrase, false, nth) + off);
  const AT = (phrase, off = 0, nth = 0) => Math.max(0, findAt(phrase, false, nth) + off);
  const PE = (phrase, off = 0, nth = 0) => Math.max(0, findAt(phrase, true, nth) + off);
  const LS = i => (D.lines[i] ? D.lines[i].s : 0);
  const LE = i => (D.lines[i] ? D.lines[i].e : 0);

  // ======================================================================================= 六大算力电影片场坐标
  const PLAZA   = { x0: 46, x1: 164, z0: 26, z1: 114 };
  const DOME    = { x: 68, z: 46, scrZ: 36 };    // 片场1：算力穹顶炸裂台 × 露天 IMAX 新闻巨幕
  const CLUSTER = { x: 104, z: 46, rackZ: 39 };  // 片场2：温室跑分玻璃房 vs 十万Token真用户智算机房
  const FORGE   = { x: 142, z: 46, wallZ: 37 };  // 片场3：DeepInfer 开源铁匠讲堂（学霸拍解题步骤）
  const VALLEY  = { x: 68, z: 84, windZ: 74 };   // 片场4：首付vs电费散热吞金炉 × 西部风光电冷凉算力峡谷
  const SEED    = { x: 140, z: 84, towerZ: 74 }; // 片场5：字节 Seed 预训练巨塔 × 1000T 筛 100T 黄金精炼厂
  const BLVD    = { x: 104, z: 92, archZ: 82 };  // 片场6：封死“模型蒸馏”试炼门 × 星光红毯终章大道

  // ======================================================================================= 定制低频零绿抗莫尔纹电影方块
  const blkH = (u, v, s = 0) => { const n = Math.sin(u * 127.1 + v * 311.7 + s * 74.7) * 43758.5453; return n - Math.floor(n); };
  VX.defBlock('slPlaza', {
    side: (u, v) => (u === 0 || v === 0) ? '#46445A' : (u === 1 || v === 1) ? '#686680' : ((u >> 3) ^ (v >> 3)) & 1 ? '#5A5870' : '#535168',
  });
  VX.defBlock('slRoad', {
    top: (u, v) => (u === 0 || u === 15) ? '#5A5872' : (u === 1 || u === 14) ? '#242236' : (u >= 7 && u <= 8 && v >= 2 && v <= 10) ? '#E2B24A' : blkH(u, v, 3) < .14 ? '#3A384E' : '#323044',
    side: (u, v) => v < 3 ? '#5A5872' : '#2A283C',
  });
  VX.defBlock('slCable', {
    top: (u, v) => (v >= 6 && v <= 9) ? ((u % 4 < 2) ? '#72C9FE' : '#4A8ED4') : (u === 0 || v === 0) ? '#222438' : '#32364E',
    side: () => '#2A2C40',
    emit: .52,
  });
  VX.defBlock('slGoldCable', {
    top: (u, v) => (v >= 5 && v <= 10) ? ((u % 4 < 2) ? '#FFE27A' : '#EAA84C') : '#2A2438',
    side: () => '#2A2438',
    emit: .68,
  });
  VX.defBlock('slRack', {
    side: (u, v) => {
      if (u === 0 || u === 15 || v === 0 || v === 15) return '#161426';
      if (v % 4 === 2 && (u === 3 || u === 4)) return '#72C9FE';
      if (v % 4 === 2 && (u >= 7 && u <= 12)) return '#343852';
      return '#22243A';
    },
    top: () => '#18162A',
    emit: .36,
  });
  VX.defBlock('slRackHot', {
    side: (u, v) => {
      if (u === 0 || u === 15 || v === 0 || v === 15) return '#22141E';
      if (v % 4 === 2 && (u === 3 || u === 4)) return '#FFD43B';
      if (v % 4 === 2 && (u >= 7 && u <= 12)) return '#B8423A';
      return '#2E1C28';
    },
    top: () => '#241420',
    emit: .55,
  });
  VX.defBlock('slSolar', {
    top: (u, v) => (u === 0 || v === 0 || u === 15 || v === 15) ? '#C8C4D8' : (u === 8 || v === 8) ? '#6A8AD0' : ((u + v) % 5 === 0 ? '#3E62B0' : '#284486'),
    side: () => '#383A52',
    emit: .24,
  });
  VX.defBlock('slMarble', {
    side: (u, v) => (u === 0 || u === 15) ? '#C8B89E' : (v <= 1 || v >= 14) ? '#F4ECE0' : (u % 4 === 0 ? '#D6C8B0' : '#EAE0CC'),
    top: () => '#F4ECE0',
    emit: .10,
  });
  VX.defBlock('slGoldTrim', {
    side: (u, v) => (u === 0 || v === 0) ? '#FFF2B8' : (u === 15 || v === 15) ? '#B87A1E' : ((u + v) % 6 === 0 ? '#FFE27A' : '#F2C14E'),
    emit: .62,
  });
  VX.defBlock('slGlass', {
    side: (u, v) => (u === 0 || v === 0 || u === 15 || v === 15) ? '#1E263C' : ((u + v) % 7 === 0 ? '#9AD0FF' : '#3E6CB0'),
    emit: .32,
  });
  VX.defBlock('slSkyWarm', {
    side: (u, v) => {
      if (u % 5 === 0 || v % 5 === 0) return '#161428';
      const r = blkH(Math.floor(u / 5), Math.floor(v / 5), 11);
      return r < .34 ? '#EAA84C' : r < .50 ? '#FFD478' : '#24223C';
    },
    top: () => '#1C1A30',
    emit: .40,
  });
  VX.defBlock('slSkyBlue', {
    side: (u, v) => {
      if (u % 5 === 0 || v % 5 === 0) return '#14182C';
      const r = blkH(Math.floor(u / 5), Math.floor(v / 5), 23);
      return r < .36 ? '#548CD0' : r < .50 ? '#78B6F2' : '#20263E';
    },
    top: () => '#1C2036',
    emit: .36,
  });
  VX.defBlock('slRoof', {
    side: (u, v) => v % 4 === 0 ? '#181428' : '#2C2448',
    top: (u, v) => (u % 4 === 0 || v % 4 === 0) ? '#201A34' : '#322A50',
  });
  VX.defBlock('slLeafGold', {
    side: (u, v) => { const r = blkH(u >> 1, v >> 1, 19); return r < .3 ? '#9E541E' : r < .7 ? '#C8782C' : '#EAA248'; },
  });
  VX.defBlock('slLeafRose', {
    side: (u, v) => { const r = blkH(u >> 1, v >> 1, 29); return r < .3 ? '#8E3856' : r < .7 ? '#C4587A' : '#EA82A2'; },
  });
  VX.defBlock('slWarn', {
    side: (u, v) => ((u + v) >> 2) % 2 ? '#E29E36' : '#201C2E',
  });

  const resolveBlk = nm => (nm ? (B[nm] ?? 0) : 0);
  const VXE = [];
  const edit = (t, x, y, z, name = 0) => VXE.push([t, x, y, z, name]);
  const fillEdit = (t, x0, y0, z0, x1, y1, z1, name = 0) => {
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) edit(t, x, y, z, name);
  };

  const LAMPS = [];
  function putLamp(x, y, z, col = AMBER, rad = 8, inten = 1.1) {
    const baseY = Math.max(G + 1, y - 2);
    VX.set(x, baseY, z, B.iron);
    for (let yy = baseY + 1; yy < y; yy++) VX.set(x, yy, z, B.log);
    VX.set(x, y, z, B.lamp);
    VX.set(x, y + 1, z, B.obsidian);
    LAMPS.push([x, y, z, col, rad, inten]);
  }
  function putTree(x, z, rose = false) {
    const lf = rose ? B.slLeafRose : B.slLeafGold;
    VX.fill(x, G + 1, z, x, G + 3, z, B.log);
    VX.fill(x - 2, G + 4, z - 2, x + 2, G + 4, z + 2, lf);
    VX.fill(x - 1, G + 5, z - 1, x + 1, G + 6, z + 1, lf);
    VX.set(x - 2, G + 4, z - 2, 0); VX.set(x + 2, G + 4, z - 2, 0);
    VX.set(x - 2, G + 4, z + 2, 0); VX.set(x + 2, G + 4, z + 2, 0);
  }
  function putTower(x, z, w, d, h, kind = 'warm') {
    const win = kind === 'blue' ? B.slSkyBlue : B.slSkyWarm;
    const topY = Math.min(VX.SY - 3, G + h);
    VX.fill(x, G + 1, z, x + w - 1, G + 3, z + d - 1, B.obsidian);
    VX.fill(x, G + 4, z, x + w - 1, topY - 2, z + d - 1, win);
    VX.fill(x + 1, topY - 1, z + 1, x + w - 2, topY, z + d - 2, B.slRoof);
    VX.set(x + Math.floor(w / 2), topY + 1, z + Math.floor(d / 2), kind === 'blue' ? B.lamp : B.redlamp);
  }

  let BUILT = false;
  function buildWorld() {
    VX.reset();
    VX.setMip(1.25);
    LAMPS.length = 0;

    // 1. 算力大都会地形基底 + 远景天际线
    const rectD = (x, z) => Math.hypot(Math.max(PLAZA.x0 - x, 0, x - PLAZA.x1), Math.max(PLAZA.z0 - z, 0, z - PLAZA.z1));
    for (let x = 0; x < VX.SX; x++) for (let z = 0; z < VX.SZ; z++) {
      const far = clamp01((rectD(x, z) - 2) / 28);
      const n = 3.0 * Math.sin(x * .05 + .4) + 2.6 * Math.cos(z * .05 + 1.1) + 3.4 * Math.max(0, Math.sin(x * .04 - z * .03));
      const h = Math.min(30, G + Math.round(Math.max(0, n + 2) * far * 1.55));
      for (let y = 0; y <= h; y++) {
        VX.set(x, y, z, y === 0 ? B.bedrock : y > G && y === h ? B.terra2 : y < G ? B.deep : (far > 0 ? B.stoneSoft : B.slPlaza));
      }
    }

    [
      [14, 6, 9, 8, 22, 'warm'], [28, 5, 10, 8, 26, 'blue'], [44, 7, 8, 7, 19, 'warm'],
      [60, 6, 9, 7, 24, 'blue'], [78, 5, 10, 8, 25, 'warm'], [98, 4, 12, 8, 27, 'blue'],
      [118, 6, 9, 8, 24, 'warm'], [136, 5, 10, 8, 22, 'blue'], [154, 6, 9, 7, 25, 'warm'],
      [172, 8, 9, 8, 21, 'blue'], [188, 10, 8, 8, 18, 'warm'],
      [12, 32, 8, 8, 20, 'blue'], [14, 56, 8, 8, 18, 'warm'], [12, 82, 9, 8, 22, 'blue'],
      [182, 34, 9, 8, 21, 'warm'], [184, 60, 8, 8, 24, 'blue'], [182, 86, 9, 8, 19, 'warm'],
      [24, 120, 9, 7, 16, 'warm'], [168, 120, 9, 7, 17, 'blue'],
    ].forEach(t => putTower(...t));

    // 光纤主干道
    VX.fill(50, G, 64, 160, G, 68, B.slRoad);
    VX.fill(101, G, 30, 107, G, 110, B.slRoad);
    for (let x = 56; x <= 156; x++) VX.set(x, G, 63, B.slCable);
    for (let z = 34; z <= 104; z++) VX.set(100, G, z, B.slCable);

    [
      [51, 34, false], [51, 58, true], [51, 74, false], [51, 102, true],
      [88, 60, true], [120, 60, false], [88, 98, false], [120, 98, true],
      [160, 34, true], [160, 60, false], [160, 98, true],
    ].forEach(t => putTree(...t));

    // ========================================================================= 片场1 DOME：算力穹顶炸裂台 × 露天双塔 IMAX 新闻屏
    VX.fill(56, G, 34, 80, G, 56, B.slPlaza);
    VX.fill(62, G + 1, 44, 74, G + 1, 49, B.slMarble); // 中央发布高台
    VX.fill(60, G + 1, 36, 76, G + 12, 36, B.obsidian); // 巨型 IMAX 屏背墙
    VX.fill(61, G + 2, 36, 75, G + 11, 36, B.slGoldTrim);
    VX.fill(62, G + 3, 36, 74, G + 10, 36, B.deep);
    // 左：DeepSeek 冰蓝灯塔；右：字节 Seed 金红灯塔
    VX.fill(57, G + 1, 39, 59, G + 9, 41, B.slGlass);
    VX.set(58, G + 10, 40, B.lamp);
    VX.fill(77, G + 1, 39, 79, G + 9, 41, B.wred);
    VX.fill(77, G + 6, 39, 79, G + 6, 41, B.slGoldTrim);
    VX.set(78, G + 10, 40, B.lamp);
    // 头顶“旧算力天花板”玻璃层（开场 0.35s 直接被金光炸穿！）
    VX.fill(64, G + 9, 44, 72, G + 9, 48, B.slGlass);
    putLamp(56, G + 4, 51, ICE, 10, 1.25);
    putLamp(80, G + 4, 51, WARM, 10, 1.25);

    // ========================================================================= 片场2 CLUSTER：左温室跑分房 vs 右高密真用户智算机房
    VX.fill(90, G, 34, 118, G, 56, B.slPlaza);
    // 左：娇气实验室玻璃温室 (x=92..97, z=40..44)
    VX.fill(92, G + 1, 40, 97, G + 5, 44, B.slGlass);
    VX.fill(93, G + 1, 41, 96, G + 4, 43, 0);
    VX.set(94, G + 1, 42, B.slGoldTrim);
    // 右：海量真用户线上算力阵列 (x=101..116, z=38..43)
    for (const rx of [101, 104, 107, 110, 113, 116]) {
      VX.fill(rx, G + 1, 38, rx + 1, G + 8, 41, B.slRack);
      VX.set(rx, G + 9, 39, B.slGoldTrim);
    }
    for (let x = 100; x <= 117; x++) VX.set(x, G, 43, B.slGoldCable);
    putLamp(92, G + 4, 50, ICE, 9, 1.15);
    putLamp(116, G + 4, 50, WARM, 10, 1.3);

    // ========================================================================= 片场3 FORGE：DeepInfer 开源铁匠讲堂
    VX.fill(128, G, 34, 158, G, 56, B.plankSoft);
    // 左：未调优黑箱服务器（冒烟抓狂区）
    VX.fill(131, G + 1, 40, 136, G + 7, 42, B.obsidian);
    VX.set(133, G + 4, 42, B.redlamp);
    // 中右：开源金殿与学霸讲台
    VX.fill(139, G + 1, 37, 154, G + 11, 37, B.obsidian);
    VX.fill(140, G + 2, 37, 153, G + 10, 37, B.slGoldTrim);
    VX.fill(141, G + 3, 37, 152, G + 9, 37, B.deep);
    VX.fill(143, G + 1, 44, 149, G + 2, 45, B.slMarble);
    VX.fill(144, G + 2, 45, 148, G + 2, 45, B.slGoldTrim);
    putLamp(130, G + 4, 51, ALARM, 9, 1.1);
    putLamp(154, G + 4, 51, WARM, 10, 1.3);

    // ========================================================================= 片场4 VALLEY：左吞金电老虎熔炉 vs 右西部风光电冷凉绿电基地
    VX.fill(54, G, 70, 88, G, 98, B.slPlaza);
    // 左：高耗电高发热熔炉机柜群 (x=56..64, z=76..80)
    VX.fill(56, G + 1, 76, 64, G + 8, 79, B.slRackHot);
    VX.fill(58, G + 1, 80, 62, G + 2, 80, B.redlamp);
    // 右：西部冷凉风车塔阵 + 蓝色光伏矩阵 (x=69..86, z=72..82)
    for (const wx of [71, 78, 85]) {
      VX.fill(wx, G + 1, 73, wx, G + 12, 73, B.slMarble); // 白色高耸风机塔筒
      VX.set(wx, G + 13, 73, B.slGoldTrim);
      VX.fill(wx - 4, G + 12, 74, wx + 4, G + 12, 74, B.slMarble); // 水平风叶
      VX.fill(wx, G + 8, 74, wx, G + 16, 74, B.slMarble);          // 垂直风叶
    }
    VX.fill(70, G + 1, 78, 85, G + 1, 81, B.slSolar); // 光伏板阵列
    for (let x = 66; x <= 85; x++) VX.set(x, G, 83, B.slGoldCable);
    putLamp(56, G + 4, 90, ALARM, 9, 1.15);
    putLamp(84, G + 4, 90, ICE, 10, 1.25);

    // ========================================================================= 片场5 SEED：字节 Seed 预训练巨塔 × 1000T 筛 100T 黄金精炼厂
    VX.fill(124, G, 70, 158, G, 98, B.slPlaza);
    // 后方字节 Seed 蓝金双子训练巨塔 (x=134..148, z=73..76)
    VX.fill(134, G + 1, 73, 148, G + 14, 75, B.obsidian);
    VX.fill(135, G + 2, 75, 147, G + 12, 75, B.slGlass);
    VX.fill(134, G + 14, 73, 148, G + 15, 76, B.slGoldTrim);
    // 前方左侧：1000T 原始合成数据漏斗塔；右侧：100T 精炼金砖台
    VX.fill(127, G + 1, 80, 132, G + 7, 83, B.slRack);
    VX.fill(133, G + 2, 81, 142, G + 2, 82, B.slCable); // 筛选传送带
    VX.fill(143, G + 1, 80, 148, G + 4, 83, B.slGoldTrim); // 100T 黄金教材底座
    putLamp(126, G + 4, 91, ICE, 10, 1.2);
    putLamp(152, G + 4, 91, WARM, 10, 1.3);

    // ========================================================================= 片场6 BLVD：左“蒸馏捷径暗门（封死）” × 中央黑哥星光红毯金门巨殿
    VX.fill(90, G, 78, 118, G, 104, B.slPlaza);
    VX.fill(96, G, 82, 112, G, 102, B.wred);
    // 左侧“蒸馏捷径暗门” (x=91..95, z=84)：讲到“坚决不做模型蒸馏”时落下警戒砖彻底焊死！
    VX.fill(91, G + 1, 84, 91, G + 6, 84, B.obsidian);
    VX.fill(95, G + 1, 84, 95, G + 6, 84, B.obsidian);
    VX.fill(91, G + 6, 84, 95, G + 6, 84, B.redlamp);
    // 中央星光金门巨殿 (x=97..111, z=82)
    VX.fill(97, G + 1, 82, 99, G + 13, 84, B.obsidian);
    VX.fill(109, G + 1, 82, 111, G + 13, 84, B.obsidian);
    VX.fill(98, G + 2, 82, 98, G + 12, 84, B.slGoldTrim);
    VX.fill(110, G + 2, 82, 110, G + 12, 84, B.slGoldTrim);
    VX.fill(97, G + 12, 82, 111, G + 14, 84, B.obsidian);
    VX.fill(98, G + 13, 82, 110, G + 13, 82, B.slGoldTrim);
    VX.fill(100, G + 3, 83, 108, G + 11, 83, B.deep);
    // 三级进阶台阶：勉强能用 -> 好用 -> 划算赚钱（靠后紧贴金门 z=85..86，留出前方开阔红毯舞台）
    VX.fill(99, G + 1, 85, 101, G + 1, 86, B.stoneSoft);
    VX.fill(103, G + 1, 85, 105, G + 2, 86, B.slGlass);
    VX.fill(107, G + 1, 85, 109, G + 3, 86, B.slGoldTrim);
    putLamp(92, G + 4, 96, WARM, 10, 1.25);
    putLamp(116, G + 4, 96, WARM, 10, 1.25);

    for (const [t, x, y, z, nm] of VXE) VX.edit(t, x, y, z, resolveBlk(nm));
    BUILT = true;
  }

  // ======================================================================================= 角色与像素道具系统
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
    if (ex.tag !== false) TAGS.push([x, y + 96 * sc, z, ex.tag || '海外旗舰卡', ex.tagCol || '#FFA882']);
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
      const nmMap = { deepseek: 'DeepSeek', doubao: '字节豆包', kimi: 'Kimi', gpt: '海外旗舰模型', qianwen: '千问', gemini: 'Gemini' };
      const defNm = nmMap[name] || name.toUpperCase();
      TAGS.push([x, y + 108 * sc, z, ex.tag || defNm, ex.tagCol || (name === 'deepseek' ? '#9DB4FF' : '#72C9FE')]);
    }
  }

  const PC = {
    工程师: { c1: '#4A628A', c2: '#364A6A', hair: '#282230', tie: '#72C9FE', glasses: true },
    老板:   { c1: '#262038', c2: '#181426', hair: '#241E2C', tie: '#E83A44' },
    高管:   { c1: '#1E2844', c2: '#141B30', hair: '#221E2C', tie: '#FFD43B', glasses: true },
    路人:   { c1: '#6C5A7C', c2: '#4E405C', hair: '#282030' },
  };
  const pplCache = new Map();
  function pplImg(role, mood = 'neutral', ph = 0) {
    const key = [role, mood, ph].join('|');
    if (pplCache.has(key)) return pplCache.get(key);
    const R = PC[role] || PC.工程师, s = new Spr(), H = -90, SK = '#E8BE9E', SKD = '#CA9E7C', D = '#241616';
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

  const PROPS = {};
  const mkProp = (fn, w = 52, h = 52, ox = 26, oy = 44) => VX.capture((X, Y) => { const s = new Spr(); fn(s); s.outline('#140A10'); s.draw(X, Y); }, w, h, ox, oy);
  PROPS.gpuDom  = mkProp(s => { s.rect(-14, -22, 28, 18, '#283868').rect(-12, -20, 24, 14, '#4A78D0').rect(-8, -17, 8, 8, '#FFD43B').rect(2, -17, 8, 8, '#72C9FE').rect(-10, -4, 20, 3, '#E8A838'); }, 48, 38, 24, 30);
  PROPS.gpuTop  = mkProp(s => { s.rect(-14, -22, 28, 18, '#382236').rect(-12, -20, 24, 14, '#883858').rect(-8, -17, 16, 8, '#FF9F43').rect(-10, -4, 20, 3, '#E8A838'); }, 48, 38, 24, 30);
  PROPS.coin    = mkProp(s => { s.ell(0, -12, 11, 11, '#C88424').ell(0, -12, 8, 8, '#FFD43B').rect(-2, -16, 3, 8, '#FFF4C2'); }, 34, 34, 17, 26);
  PROPS.hammer  = mkProp(s => { s.rect(-13, -26, 26, 12, '#5C5872').rect(-11, -24, 22, 8, '#8E8AA8').rect(-3, -14, 6, 13, '#8C5230').rect(-13, -26, 4, 12, '#FFD43B').rect(9, -26, 4, 12, '#FFD43B'); }, 46, 40, 23, 34);
  PROPS.scroll  = mkProp(s => { s.rect(-12, -24, 24, 20, '#FAF2E2').rect(-14, -25, 28, 3, '#D89824').rect(-14, -5, 28, 3, '#D89824').rect(-8, -19, 16, 2, '#3E6CB0').rect(-8, -14, 14, 2, '#E83A44').rect(-8, -9, 12, 2, '#282238'); }, 44, 38, 22, 32);
  PROPS.bolt    = mkProp(s => { s.poly([[2, -28], [-9, -13], [-1, -13], [-6, -1], [9, -16], [1, -16]], '#FFD43B'); }, 38, 40, 19, 34);
  PROPS.snow    = mkProp(s => { s.rect(-2, -26, 4, 22, '#92C2FF').rect(-11, -17, 22, 4, '#92C2FF').line(-8, -23, 8, -7, '#FAF6EE').line(8, -23, -8, -7, '#FAF6EE'); }, 40, 38, 20, 32);
  PROPS.ingot   = mkProp(s => { s.poly([[-12, -6], [-8, -16], [8, -16], [12, -6]], '#E8A228').poly([[-8, -16], [-5, -20], [5, -20], [8, -16]], '#FFF2B8').rect(-7, -14, 14, 5, '#FFD43B'); }, 40, 34, 20, 28);
  PROPS.ore     = mkProp(s => { s.ell(0, -12, 10, 9, '#3A4A78').rect(-5, -16, 4, 4, '#72C9FE').rect(2, -11, 4, 4, '#9DB4FF'); }, 34, 34, 17, 26);
  PROPS.trophy  = mkProp(s => { s.rect(-9, -24, 18, 12, '#FFD43B').rect(-13, -22, 4, 7, '#D89824').rect(9, -22, 4, 7, '#D89824').rect(-3, -12, 6, 7, '#D89824').rect(-8, -5, 16, 4, '#8C5230'); }, 42, 38, 21, 32);
  PROPS.blackbox = mkProp(s => { s.rect(-13, -25, 26, 22, '#161424').rect(-11, -23, 22, 18, '#28223C').rect(-3, -19, 6, 8, '#FF5A5A').rect(-3, -9, 6, 3, '#FF5A5A'); }, 44, 38, 22, 32);
  PROPS.scales  = mkProp(s => { s.rect(-2, -28, 4, 24, '#FFD43B').rect(-14, -25, 28, 3, '#FFD43B').ell(-12, -14, 6, 4, '#E8A838').ell(12, -14, 6, 4, '#E8A838').rect(-8, -4, 16, 3, '#B87A1E'); }, 48, 40, 24, 34);
  PROPS.pptDead = mkProp(s => { s.rect(-12, -22, 24, 18, '#FBE4E2').rect(-10, -20, 20, 4, '#E83A44').line(-7, -14, 7, -6, '#E83A44').line(7, -14, -7, -6, '#E83A44'); }, 42, 36, 21, 30);
  PROPS.thumbUp = mkProp(s => { s.rect(-9, -16, 18, 13, '#FFD43B').rect(-5, -24, 6, 8, '#FFD43B').rect(-15, -16, 6, 13, '#4A82E8'); }, 40, 34, 20, 28);
  const prop = (x, y, z, name, ex = {}) => { if (PROPS[name]) VX.sprite(PROPS[name], x, y, z, { k: ex.k ?? .026, lit: ex.lit ?? CUR_LIT_H, flip: !!ex.flip }); };

  // ======================================================================================= 粒子与能量光束
  function burst(t, t0, x, y, z, col = [255, 212, 59], n = 18) {
    const dt = t - t0; if (dt < 0 || dt > 1.0) return;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2 + hh(i, 3) * .5, spd = 2.0 + hh(i, 5) * 3.0;
      VX.pt(x + Math.cos(a) * spd * dt, y + (1.4 + hh(i, 9) * 1.6) * dt - 3.8 * dt * dt, z + Math.sin(a) * spd * dt, .11 * (1 - dt), col, true);
    }
  }
  function riseSparks(t, x, y, z, w = 1.6, h = 3.0, col = [255, 212, 59], n = 12, spd = 1.1, sz = .07) {
    for (let i = 0; i < n; i++) {
      const p = (t * spd + hh(i, 11)) % 1;
      VX.pt(x + (hh(i, 3) - .5) * w + Math.sin(t * 2 + i) * .15, y + p * h, z + (hh(i, 7) - .5) * w, sz * (1 - .4 * p), col, true);
    }
  }
  function orbitSparks(t, x, y, z, r = .8, col = [255, 212, 59], n = 5, spd = 3.2, sz = .07) {
    for (let i = 0; i < n; i++) {
      const a = t * spd + i * Math.PI * 2 / n;
      VX.pt(x + Math.cos(a) * r, y + Math.sin(a * 2 + i) * .14, z + Math.sin(a) * r, sz, col, true);
    }
  }
  function ringPulse(t, period, x, y, z, maxR = 3.0, col = [255, 212, 59], n = 16, sz = .08) {
    const p = (t % period) / period, r = .3 + p * maxR;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2 + t * .4;
      VX.pt(x + Math.cos(a) * r, y + .15 * (1 - p), z + Math.sin(a) * r, sz * (1 - p * .65), col, true);
    }
  }
  function dataStream(t, x0, y0, z0, x1, y1, z1, col = [255, 212, 59], n = 16) {
    for (let i = 0; i < n; i++) {
      const u = ((i / n) + t * .85) % 1;
      VX.pt(lerp(x0, x1, u), lerp(y0, y1, u) + Math.sin(u * Math.PI) * .9, lerp(z0, z1, u), .085, col, true);
    }
  }
  function firework(x, y, z, age) {
    for (const [k, off] of [[0, 0], [1, .38]]) {
      const b = age - off; if (b < 0 || b > 1.25) continue;
      for (let i = 0; i < 24; i++) {
        const th = i / 24 * Math.PI * 2, ph = hh(i, k) * 2 - 1, r = b * 2.6;
        const pal = [[255, 212, 59], [255, 118, 156], [140, 190, 255]][(i + k) % 3];
        VX.pt(x + Math.cos(th) * r, y + 1 + ph * r * .7 - b * b, z + Math.sin(th) * r * .6, .08, pal, true);
      }
    }
  }

  // ======================================================================================= 摄像机样条
  const cr = (p0, p1, p2, p3, u) => { const u2 = u * u, u3 = u2 * u; return .5 * (2 * p1 + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u2 + (-p0 + 3 * p1 - 3 * p2 + p3) * u3); };
  function along(keys, t) {
    if (keys.length === 1) return { p: [...keys[0][1]], q: [...keys[0][2]], fov: keys[0][3] };
    let i = 0; while (i < keys.length - 2 && t >= keys[i + 1][0]) i++;
    let k1 = keys[i], k2 = keys[i + 1], k0 = keys[Math.max(0, i - 1)], k3 = keys[Math.min(keys.length - 1, i + 2)];
    if (k2[0] - k1[0] < .12) return { p: [...k1[1]], q: [...k1[2]], fov: k1[3] };
    if (k1[0] - k0[0] < .12) k0 = k1;
    if (k3[0] - k2[0] < .12) k3 = k2;
    const u = sm(seg01(t, k1[0], k2[0])) * .42 + seg01(t, k1[0], k2[0]) * .58;
    const v = (a, b) => cr(k0[a][b], k1[a][b], k2[a][b], k3[a][b], u);
    return { p: [v(1, 0), v(1, 1), v(1, 2)], q: [v(2, 0), v(2, 1), v(2, 2)], fov: k1[3] + (k2[3] - k1[3]) * sm(u) };
  }
  const look = (p, q) => { const dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2]; return { yaw: Math.atan2(dx, -dz), pitch: Math.atan2(dy, Math.hypot(dx, dz)) }; };
  const K = (t, p, q, f = 56) => [t, p, q, f];
  const SHOTS = window.SUANLI_SHOTS = [];
  const FLS = [];
  const flash = (t, col = '#FFFFFF', a = .45, d = .25) => FLS.push([t, col, a, d]);
  const shot = (t0, t1, opt) => { if (t1 > t0) SHOTS.push({ t0, t1, ...opt }); };
  const pickShot = t => SHOTS.find(s => t >= s.t0 && t < s.t1) || SHOTS[SHOTS.length - 1];

  // ======================================================================================= 混合大电影视觉层：真实新闻视频 IMAX 屏 + 高亮截图巨幕 + 结论锤
  const fadeIO = (t, a, b, fi = .18, fo = .18) => Math.min(clamp01((t - a) / fi), clamp01((b - t) / fo));
  function outlined(c, txt, x, y, size, col = '#FFFFFF', o = {}) {
    c.save(); c.font = `${o.w || 800} ${size}px ${FONT}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle';
    if (o.shadow !== false) { c.shadowColor = 'rgba(0,0,0,.65)'; c.shadowBlur = 7; c.shadowOffsetY = 3; }
    c.lineJoin = 'round'; c.strokeStyle = o.stroke || '#140A10'; c.lineWidth = o.lw ?? Math.max(5, Math.round(size * .18));
    if (c.lineWidth > 0) c.strokeText(txt, x, y);
    c.shadowColor = 'transparent'; c.fillStyle = col; c.fillText(txt, x, y); c.restore();
  }
  function panel(c, x, y, w, h, border = '#FFD43B', bg = 'rgba(18,14,30,.92)') {
    c.save(); c.fillStyle = bg; c.beginPath(); c.roundRect(x, y, w, h, 16); c.fill();
    c.strokeStyle = border; c.lineWidth = 4; c.stroke(); c.restore();
  }
  function tagUI(c, txt, a = 1, col = '#FFD43B') {
    if (a <= 0) return;
    c.save(); c.globalAlpha = a; c.font = `800 32px ${FONT}`; const w = c.measureText(txt).width + 52;
    panel(c, 44, 34, w, 58, col); outlined(c, txt, 44 + w / 2, 63, 32, col, { lw: 0, shadow: false }); c.restore();
  }
  function slam(c, t, t0, txt, y = 210, size = 88, col = '#FFD43B', hold = 1.8, rot = -.03) {
    const dt = t - t0; if (dt < 0 || dt > hold) return;
    const s = 1 + .45 * Math.exp(-dt * 13), a = fadeIO(t, t0, t0 + hold, .08, .22);
    c.save(); c.globalAlpha = a; c.translate(960, y); c.rotate(rot); c.scale(s, s);
    outlined(c, txt, 0, 0, size, col, { lw: Math.round(size * .19) }); c.restore();
  }
  function stamp(c, t, t0, txt, x = 1460, y = 240, col = '#FF5A5A', hold = 2.4) {
    const dt = t - t0; if (dt < 0 || dt > hold) return;
    const s = 1 + .82 * Math.exp(-dt * 14), a = fadeIO(t, t0, t0 + hold, .06, .22);
    c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(-.12); c.scale(s, s);
    c.font = `900 44px ${FONT}`; const hw = Math.max(160, c.measureText(txt).width / 2 + 34);
    c.strokeStyle = col; c.lineWidth = 8; c.fillStyle = 'rgba(20,10,16,.90)';
    c.fillRect(-hw, -46, hw * 2, 92); c.strokeRect(-hw, -46, hw * 2, 92);
    outlined(c, txt, 0, 2, 44, col, { lw: 5, shadow: false }); c.restore();
  }

  // 3D 世界锚定真实截图巨幕（严控 y <= 895 绝不压字幕）
  function worldScreen(c, t, t0, t1, o) {
    const a = fadeIO(t, t0, t1, .20, .20);
    const im = IMG[o.key];
    if (a <= 0 || !im || !im.naturalWidth) return;
    let w = o.w || 820;
    let sc = (w - 32) / im.naturalWidth;
    let ih = im.naturalHeight * sc;
    const maxH = o.maxH || 690;
    if (ih > maxH) {
      ih = maxH;
      w = Math.round(ih / im.naturalHeight * im.naturalWidth + 32);
    }
    const h = ih + 78;
    let cx = o.x ?? 960, cy = o.y ?? 475;
    if (o.anchor) {
      const pr = VX.project(o.anchor[0], o.anchor[1], o.anchor[2], 4);
      if (pr && pr.cz > 1) {
        cx = lerp(cx, Math.max(w / 2 + 44, Math.min(1920 - w / 2 - 44, pr.x)), .35);
        cy = lerp(cy, Math.max(h / 2 + 102, Math.min(898 - h / 2, pr.y)), .28);
      }
    }
    cy = Math.max(h / 2 + 102, Math.min(898 - h / 2, cy));
    const popK = .93 + .07 * sm(seg01(t, t0, t0 + .26));
    c.save();
    if (o.beamFrom) {
      const bp = VX.project(o.beamFrom[0], o.beamFrom[1], o.beamFrom[2], 4);
      if (bp && bp.cz > .5) {
        const grad = c.createLinearGradient(bp.x, bp.y, cx, cy);
        grad.addColorStop(0, `rgba(255,212,59,${.32 * a})`);
        grad.addColorStop(1, `rgba(255,212,59,${.03 * a})`);
        c.fillStyle = grad;
        c.beginPath(); c.moveTo(bp.x, bp.y); c.lineTo(cx - w * popK / 2, cy - h * popK / 2); c.lineTo(cx + w * popK / 2, cy + h * popK / 2); c.closePath(); c.fill();
      }
    }
    c.globalAlpha = a;
    c.translate(cx, cy); c.scale(popK, popK); c.translate(-cx, -cy);
    const x0 = cx - w / 2, y0 = cy - h / 2;
    panel(c, x0, y0, w, h, o.border || '#FFD43B', 'rgba(14,11,24,.96)');
    const badge = o.badge || '一手实证';
    c.font = `900 20px ${FONT}`;
    const bw = Math.max(118, Math.ceil(c.measureText(badge).width + 24));
    c.fillStyle = o.border || '#FFD43B';
    c.beginPath(); c.roundRect(x0 + 16, y0 + 13, bw, 36, 8); c.fill();
    outlined(c, badge, x0 + 16 + bw / 2, y0 + 31, 20, '#140A10', { lw: 0, shadow: false, w: 900 });
    const titleX = x0 + 16 + bw + 12, maxTW = Math.max(140, w - (bw + 44));
    c.font = `800 22px ${FONT}`;
    const tW = c.measureText(o.title || '').width;
    const tSz = tW > maxTW ? Math.max(16, Math.floor(22 * maxTW / tW)) : 22;
    outlined(c, o.title || '', titleX, y0 + 31, tSz, '#FAF6EE', { align: 'left', lw: 0, shadow: false });
    c.imageSmoothingEnabled = true;
    c.drawImage(im, x0 + 16, y0 + 60, w - 32, ih);
    c.strokeStyle = '#2E2844'; c.lineWidth = 2; c.strokeRect(x0 + 16, y0 + 60, w - 32, ih);
    for (const [rx, ry, rw, rh, atT] of (o.boxes || [])) {
      const q = sm(seg01(t, atT, atT + .26));
      if (q <= 0) continue;
      const bx = x0 + 16 + (w - 32) * rx, by = y0 + 60 + ih * ry;
      const bw2 = (w - 32) * rw * q, bh2 = ih * rh;
      c.fillStyle = 'rgba(255,212,59,.16)';
      c.fillRect(bx, by, bw2, bh2);
      c.strokeStyle = '#FF5A5A'; c.lineWidth = 4;
      c.strokeRect(bx, by, bw2, bh2);
    }
    c.restore();
  }

  // 3D 世界锚定真实电视新闻视频 IMAX 播放器（原生 30fps 逐帧丝滑播放央视/第一财经新闻画面！）
  function worldVideo(c, t, t0, t1, o) {
    const a = fadeIO(t, t0, t1, .20, .20);
    const v = VID[o.key];
    if (a <= 0 || !v || !v.ims || !v.ims.length) return;
    const w = o.w || 860;
    const vw = w - 32, vh = Math.round(vw * v.fh / v.fw);
    const h = vh + 80;
    let cx = o.x ?? 960, cy = o.y ?? 465;
    if (o.anchor) {
      const pr = VX.project(o.anchor[0], o.anchor[1], o.anchor[2], 4);
      if (pr && pr.cz > 1) {
        cx = lerp(cx, Math.max(w / 2 + 44, Math.min(1920 - w / 2 - 44, pr.x)), .35);
        cy = lerp(cy, Math.max(h / 2 + 102, Math.min(898 - h / 2, pr.y)), .28);
      }
    }
    cy = Math.max(h / 2 + 102, Math.min(898 - h / 2, cy));
    const popK = .94 + .06 * sm(seg01(t, t0, t0 + .26));
    const startOff = o.offset || 0;
    const rawIdx = Math.max(0, Math.floor((Math.max(0, t - t0) + startOff + 1e-4) * v.fps));
    const idx = rawIdx < v.count ? rawIdx : (rawIdx % Math.max(1, v.count));
    const perPage = v.perPage || v.count;
    const pageIm = v.ims[Math.floor(idx / perPage)] || v.ims[0];
    if (!pageIm || !pageIm.naturalWidth) return;
    const localIdx = idx % perPage;
    const sx = (localIdx % v.cols) * v.fw, sy = Math.floor(localIdx / v.cols) * v.fh;

    c.save();
    if (o.beamFrom) {
      const bp = VX.project(o.beamFrom[0], o.beamFrom[1], o.beamFrom[2], 4);
      if (bp && bp.cz > .5) {
        const grad = c.createLinearGradient(bp.x, bp.y, cx, cy);
        grad.addColorStop(0, `rgba(114,201,254,${.30 * a})`);
        grad.addColorStop(1, `rgba(114,201,254,${.03 * a})`);
        c.fillStyle = grad;
        c.beginPath(); c.moveTo(bp.x, bp.y); c.lineTo(cx - w * popK / 2, cy - h * popK / 2); c.lineTo(cx + w * popK / 2, cy + h * popK / 2); c.closePath(); c.fill();
      }
    }
    c.globalAlpha = a;
    c.translate(cx, cy); c.scale(popK, popK); c.translate(-cx, -cy);
    const x0 = cx - w / 2, y0 = cy - h / 2;
    panel(c, x0, y0, w, h, o.border || '#72C9FE', 'rgba(12,10,22,.96)');
    const badge = o.badge || '电视新闻实拍';
    c.font = `900 20px ${FONT}`;
    const bw = Math.max(142, Math.ceil(c.measureText(badge).width + 42));
    c.fillStyle = o.border || '#72C9FE';
    c.beginPath(); c.roundRect(x0 + 16, y0 + 13, bw, 36, 8); c.fill();
    // 闪烁红点指示动态视频正在播放
    c.fillStyle = (Math.floor(t * 3) % 2 === 0) ? '#E83A44' : '#8E242C';
    c.beginPath(); c.arc(x0 + 32, y0 + 31, 6, 0, Math.PI * 2); c.fill();
    outlined(c, badge, x0 + 24 + bw / 2, y0 + 31, 20, '#140A10', { lw: 0, shadow: false, w: 900 });
    const titleX = x0 + 16 + bw + 12, maxTW = Math.max(140, w - (bw + 44));
    c.font = `800 22px ${FONT}`;
    const tW = c.measureText(o.title || '').width;
    const tSz = tW > maxTW ? Math.max(16, Math.floor(22 * maxTW / tW)) : 22;
    outlined(c, o.title || '', titleX, y0 + 31, tSz, '#FAF6EE', { align: 'left', lw: 0, shadow: false });
    c.imageSmoothingEnabled = true;
    c.drawImage(pageIm, sx, sy, v.fw, v.fh, x0 + 16, y0 + 60, vw, vh);
    c.strokeStyle = '#364468'; c.lineWidth = 2; c.strokeRect(x0 + 16, y0 + 60, vw, vh);
    // 底部视频进度细条
    const prog = ((t - t0) % Math.max(1, t1 - t0)) / Math.max(1, t1 - t0);
    c.fillStyle = o.border || '#72C9FE';
    c.fillRect(x0 + 16, y0 + 60 + vh - 4, vw * clamp01(prog), 4);
    c.restore();
  }

  function holoBoard(c, x, y, w, h, title, badge, border = '#FFD43B', rows = []) {
    c.save();
    panel(c, x - w / 2, y - h / 2, w, h, border, 'rgba(14,11,26,.94)');
    c.fillStyle = border; c.beginPath(); c.roundRect(x - w / 2 + 18, y - h / 2 + 14, 152, 36, 8); c.fill();
    outlined(c, badge, x - w / 2 + 94, y - h / 2 + 32, 21, '#140A10', { lw: 0, shadow: false, w: 900 });
    outlined(c, title, x - w / 2 + 184, y - h / 2 + 32, 25, border, { align: 'left', lw: 0, shadow: false, w: 900 });
    rows.forEach(([txt, col, bg], i) => {
      const ry = y - h / 2 + 74 + i * 54;
      if (bg) { c.fillStyle = bg; c.beginPath(); c.roundRect(x - w / 2 + 20, ry - 20, w - 40, 44, 8); c.fill(); }
      outlined(c, txt, x - w / 2 + 34, ry + 2, 24, col || '#FAF6EE', { align: 'left', lw: 0, shadow: false });
    });
    c.restore();
  }

  function yellowHammer(c, t, t0, t1, topTag, line1, line2) {
    const a = fadeIO(t, t0, t1, .10, .16); if (a <= 0) return;
    const s = 1 + .16 * Math.exp(-Math.max(0, t - t0) * 14);
    c.save(); c.globalAlpha = a;
    c.fillStyle = '#FFD43B'; c.fillRect(0, 0, 1920, 916);
    c.fillStyle = '#140A10'; c.fillRect(0, 916, 1920, 164);
    c.strokeStyle = '#1A1424'; c.lineWidth = 14; c.strokeRect(32, 32, 1856, 856);
    c.lineWidth = 4; c.strokeRect(52, 52, 1816, 816);
    c.fillStyle = '#1A1424'; c.beginPath(); c.roundRect(660, 128, 600, 74, 12); c.fill();
    outlined(c, topTag, 960, 165, 36, '#FFD43B', { lw: 0, shadow: false, w: 900 });
    c.translate(960, 455); c.scale(s, s);
    outlined(c, line1, 0, -64, 84, '#1A1424', { lw: 0, shadow: false, w: 900 });
    outlined(c, line2, 0, 72, 88, '#C82832', { lw: 0, shadow: false, w: 900 });
    c.restore();
  }

  function worldSign(c, x, y, z, title, sub, border = '#FFD43B', w = 440) {
    const p = VX.project(x, y, z, 4);
    if (!p || p.cz < 1 || p.cz > 38) return;
    const sc = clamp01(14 / p.cz) * .65 + .35;
    c.save(); c.translate(p.x, p.y); c.scale(sc, sc);
    panel(c, -w / 2, -48, w, sub ? 94 : 68, border, 'rgba(16,12,28,.90)');
    outlined(c, title, 0, -14, 29, border, { lw: 0, shadow: false, w: 900 });
    if (sub) outlined(c, sub, 0, 22, 20, '#FAF6EE', { lw: 0, shadow: false });
    c.restore();
  }

  function skyBeams(c, t, a = .22) {
    c.save();
    for (const [bx, ph, spd] of [[320, 0, .7], [960, 1.8, .55], [1600, 3.4, .65]]) {
      const ang = Math.sin(t * spd + ph) * .32;
      c.save(); c.translate(bx, 1080); c.rotate(ang);
      const g = c.createLinearGradient(0, 0, 0, -1100);
      g.addColorStop(0, `rgba(255,212,59,${a})`);
      g.addColorStop(1, 'rgba(255,212,59,0)');
      c.fillStyle = g;
      c.beginPath(); c.moveTo(-28, 0); c.lineTo(-170, -1100); c.lineTo(170, -1100); c.lineTo(28, 0); c.closePath(); c.fill();
      c.restore();
    }
    c.restore();
  }

  function drawWorldHUD(c) {
    for (const [x, y, z, txt, col] of TAGS) {
      const p = VX.project(x, y, z, 4); if (!p || !p.vis || p.cz > 34) continue;
      c.save(); c.font = `800 25px ${FONT}`; const w = c.measureText(txt).width + 28;
      c.fillStyle = 'rgba(16,12,26,.84)'; c.beginPath(); c.roundRect(p.x - w / 2, p.y - 19, w, 36, 8); c.fill();
      c.strokeStyle = col || '#FFD43B'; c.lineWidth = 2.5; c.stroke();
      outlined(c, txt, p.x, p.y - 1, 22, col || '#FFD43B', { lw: 0, shadow: false }); c.restore();
    }
    for (const [x, y, z, txt, age, rem] of BUBS) {
      const p = VX.project(x, y, z, 4); if (!p || p.cz < .4 || p.cz > 38) continue;
      const a = Math.min(clamp01(age / .15), clamp01(rem / .18));
      c.save(); c.globalAlpha = a; c.font = `800 28px ${FONT}`; const w = c.measureText(txt).width + 40;
      const bx = Math.max(w / 2 + 24, Math.min(1920 - w / 2 - 24, p.x));
      const by = Math.max(108, Math.min(875, p.y));
      c.fillStyle = '#FAF6EE'; c.strokeStyle = '#140A10'; c.lineWidth = 4;
      c.beginPath(); c.roundRect(bx - w / 2, by - 80, w, 52, 12); c.fill(); c.stroke();
      outlined(c, txt, bx, by - 54, 26, '#1A1428', { lw: 0, shadow: false }); c.restore();
    }
    for (const [x, y, z, txt, size, col, age, rem] of LBLS) {
      const p = VX.project(x, y, z, 4); if (!p || p.cz < .4 || p.cz > 46) continue;
      const a = Math.min(clamp01(age / .16), clamp01(rem / .18));
      c.save(); c.globalAlpha = a; outlined(c, txt, p.x, p.y, size || 36, col || '#FFD43B', { lw: 8 }); c.restore();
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
        const l = BUF[i] * .3 + BUF[i + 1] * .55 + BUF[i + 2] * .15, k = clamp01((l - 234) / 21);
        id.data[i] = BUF[i] * k; id.data[i + 1] = BUF[i + 1] * k; id.data[i + 2] = BUF[i + 2] * k; id.data[i + 3] = 255;
      }
      bx.putImageData(id, 0, 0);
      c.save(); c.globalCompositeOperation = 'screen'; c.imageSmoothingEnabled = true;
      c.filter = 'blur(14px)'; c.globalAlpha = .12; c.drawImage(BR, 0, 0, 1920, 1080);
      c.filter = 'blur(4px)'; c.globalAlpha = .05; c.drawImage(BR, 0, 0, 1920, 1080); c.restore();
    }
    const g = c.createRadialGradient(960, 540, 440, 960, 540, 1180);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,6,14,.44)');
    c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
  }

  function dust(t, cam) {
    for (let i = 0; i < 45; i++) {
      const x = cam.x - 8 + ((hh(i, 1) * 16 + t * .24) % 16 + 16) % 16;
      const z = cam.z - 8 + ((hh(i, 2) * 16 + .3 * Math.sin(t * .4 + i)) % 16 + 16) % 16;
      const y = cam.y - 3 + ((hh(i, 3) * 6 + .2 * Math.sin(t + i)) % 6 + 6) % 6;
      if (VX.at(Math.floor(x), Math.floor(y), Math.floor(z))) continue;
      VX.pt(x, y, z, .04, [255, 214, 160], true);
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
    VX.setMoonDir([-.7, .36, .54]);
    TAGS.length = 0; BUBS.length = 0; LBLS.length = 0;

    const S = pickShot(t);
    const cam = S ? (S.keys ? along(S.keys, t) : S.cam(t)) : { p: [BLVD.x, G + 4, BLVD.z + 8], q: [BLVD.x, G + 3, BLVD.archZ], fov: 56 };
    let shakeX = 0, shakeY = 0;
    if (S && S.kicks) for (const [kt, mag] of S.kicks) {
      const dt = t - kt; if (dt >= 0 && dt < .45) { const amp = mag * .08 * Math.exp(-dt * 8); shakeX += Math.sin(dt * 90) * amp; shakeY += Math.cos(dt * 110) * amp * .6; }
    }
    const ang = look(cam.p, cam.q);
    const camPose = {
      x: cam.p[0] + shakeX + .030 * Math.sin(t * 1.15),
      y: cam.y !== undefined ? cam.y : cam.p[1] + shakeY + .018 * Math.sin(t * 1.55),
      z: cam.p[2],
      yaw: ang.yaw + .004 * Math.sin(t * .85),
      pitch: ang.pitch + .002 * Math.cos(t * 1.1),
      fov: cam.fov || 56,
      roll: .003 * Math.sin(t * .7),
    };

    const dayVal = S && S.day !== undefined ? (typeof S.day === 'function' ? S.day(t) : S.day) : DUSK;
    CUR_LIT_M = dayVal >= DAY - .06 ? .72 : dayVal >= GOLDEN - .04 ? .76 : .80;
    CUR_LIT_H = dayVal >= DAY - .06 ? .82 : dayVal >= GOLDEN - .04 ? .86 : .90;
    VX.setDay(dayVal);
    VX.setAlert(S && S.alert !== undefined ? (typeof S.alert === 'function' ? S.alert(t) : S.alert) : false);
    const f = S && S.fog ? (typeof S.fog === 'function' ? S.fog(t) : S.fog) : [52, 165];
    VX.setFog(f[0], f[1]);

    VX.frame(t, camPose);
    for (const l of LAMPS) {
      if (Math.abs(l[0] - camPose.x) + Math.abs(l[1] - camPose.y) + Math.abs(l[2] - camPose.z) > 50) continue;
      VX.light(l[0] + .5, l[1] + .5, l[2] + .5, l[3], l[4], l[5]);
    }
    if (S && S.lights) S.lights(t);
    if (S && S.act) S.act(t);
    dust(t, camPose);
    VX.draw();
  }
  LOOP.res = [480, 270];
  LOOP.px = 4;
  LOOP.len = D.len || 246.282;
  LOOP.overlay = (c, t) => {
    post(c);
    const S = pickShot(t);
    drawWorldHUD(c);
    if (S && S.ui) S.ui(c, t);
    for (const [ft, col, a, d] of FLS) {
      const dt = t - ft; if (dt >= 0 && dt < d) { c.save(); c.globalAlpha = a * (1 - dt / d); c.fillStyle = col; c.fillRect(0, 0, 1920, 1080); c.restore(); }
    }
    drawSubtitle(c, t);
    greenGuard(c);
  };
  LOOPS.pxSuanli = LOOP;

  window.SUANLI = {
    B, G, VX, D, IMG, VID, K, shot, P, A, AT, PE, LS, LE, sfx, edit, fillEdit, flash,
    heige, clawd, model, ppl, prop, bubble, label,
    burst, riseSparks, orbitSparks, ringPulse, dataStream, firework,
    seg01, sm, lerp, hh, clamp01, fadeIO, outlined, panel, tagUI, slam, stamp,
    worldScreen, worldVideo, yellowHammer, worldSign, skyBeams, holoBoard,
    DOME, CLUSTER, FORGE, VALLEY, SEED, BLVD,
    AMBER, WARM, ALARM, ICE, ROSE, DUSK, NIGHT, DAY, GOLDEN, FONT,
  };
})();
