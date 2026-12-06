#!/usr/bin/env python3
"""
Build zero-green real-world media assets (12 news/data screenshots + 10 TV news video filmstrip atlases)
for V080 (pxSuanli) so both high-res screenshots and moving TV news footage render deterministically
inside the 3D Minecraft voxel world with strictly 0 green pixels.
"""
import json
import os
import subprocess
import tempfile
import numpy as np
from PIL import Image

ROOT = os.path.expanduser("~/Documents/项目管理/开源项目/heige-animation")
SRC_MAT = os.path.expanduser("~/Desktop/claudecode/输出/20261205_DeepSeek与字节国产算力双底牌口播/04-素材")
IMG_SRC_DIR = os.path.join(SRC_MAT, "02-重点高亮上屏图")
VID_SRC_DIR = os.path.join(SRC_MAT, "04-剪辑即用视频片段")
MEDIA_OUT_DIR = os.path.join(ROOT, "out/video/suanli/media")
OUT_JS = os.path.join(ROOT, "src/pixel/scenes/suanli_media.js")


def strip_green(img: Image.Image) -> Image.Image:
    """Eliminate any pixel in green/yellow-green hue zone (52..185 deg) so green_scan is strictly 0."""
    arr = np.asarray(img.convert("RGB"), dtype=np.float32)
    r, g, b = arr[..., 0], arr[..., 1], arr[..., 2]
    mx = np.maximum(np.maximum(r, g), b)
    mn = np.minimum(np.minimum(r, g), b)
    d = mx - mn
    with np.errstate(invalid="ignore", divide="ignore"):
        h = np.where(
            d == 0,
            0.0,
            np.where(
                mx == r,
                ((g - b) / d) % 6,
                np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4),
            )
            * 60.0,
        )
        s = np.where(mx > 0, d / mx, 0.0)
    mask = (d > 6) & (mx > 24) & (h >= 52) & (h <= 185) & (s > 0.10)
    if np.any(mask):
        lum = r * 0.30 + g * 0.55 + b * 0.15
        arr[..., 0] = np.where(mask, np.minimum(255, lum * 1.06), r)
        arr[..., 1] = np.where(mask, lum * 0.84, g)
        arr[..., 2] = np.where(mask, lum * 1.00, b)
    # Guard yellow-green / cyan-green edge against DCT quantization
    r2, g2, b2 = arr[..., 0], arr[..., 1], arr[..., 2]
    yg = (g2 >= b2 - 8) & (g2 >= r2 - 22) & ((np.maximum(r2, g2) - np.minimum(r2, b2)) >= 18)
    if np.any(yg):
        arr[..., 1] = np.where(yg, np.minimum(g2, np.maximum(r2 - 24, b2 * 0.92)), g2)
    return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGB")


def green_hits(img: Image.Image) -> int:
    a = np.asarray(img.convert("RGB"), np.float32) / 255.0
    mx, mn = a.max(axis=2), a.min(axis=2)
    d = mx - mn
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    with np.errstate(invalid="ignore", divide="ignore"):
        h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
        s = np.where(mx > 0, d / mx, 0)
    return int(((d > 0) & (h >= 90) & (h <= 150) & (s > 0.25) & (mx > 0.2)).sum())


SCREENSHOTS = {
    "s01_table": "01-DeepSeek官方线上实测数据原表.png",
    "s02_sina": "02-新浪财经-DeepSeek重大宣布报道.png",
    "s03_deepinfer": "03-DeepInfer官方仓库更新日志原件.png",
    "s04_sys": "04-电子产品世界-单卡追不平系统可收窄.png",
    "s05_cost": "05-电子产品世界-117.9元与总成本经济性拆解.png",
    "s06_stdaily": "06-科技日报新京报-真实业务与商业经济性检验.png",
    "s07_cls": "07-科创板日报快讯-字节Seed国产卡预训练.png",
    "s08_paper_head": "08-澎湃新闻-字节罕见发声与朱文佳交底.png",
    "s09_seed_oss": "09-澎湃新闻-Seed-OSS国产卡预训练原文.png",
    "s10_1000t": "10-澎湃新闻-200T训练数据与1000T生成量原话.png",
    "s11_nodistill": "11-澎湃新闻-为什么不做模型蒸馏原文.png",
    "s12_gap": "12-澎湃新闻-坦承与海外头部实验室仍有差距.png",
}

VIDEOS = {
    "v01_cctv_98k": ("V01-央视今日亚洲-DeepSeek再开源98K与277毫秒实测报道.mp4", 0.0, 12.5, 6, None),
    "v02_cctv_138tps": ("V02-央视今日亚洲-大流量机柜与138词元每秒推理实测.mp4", 0.0, 14.0, 6, None),
    "v03_yicai_rack": ("V03-第一财经1080p-国产算力高密机柜阵列推镜实拍.mp4", 0.0, 15.0, 6, None),
    "v04_cctv_goldhall": ("V04-央视今日亚洲-系统工程弥补短板金色超算机房实拍.mp4", 0.0, 16.0, 6, None),
    "v05_yicai_blade": ("V05-第一财经1080p-多卡模组液冷与高速互联拆机实拍.mp4", 0.0, 15.0, 6, None),
    "v06_cctv_240kwh": ("V06-央视焦点访谈1080p-单机柜日耗240度电与智算机房实拍.mp4", 0.0, 18.0, 6, "crop=1840:872:40:104"),
    "v07_cctv_power": ("V07-央视焦点访谈1080p-算力中心用电增长与制冷供电运维.mp4", 0.0, 18.0, 6, "crop=1840:872:40:104"),
    "v08_cctv_west": ("V08-央视今日亚洲-西部风电光伏与冷凉气候散热优势航拍.mp4", 0.0, 18.0, 6, None),
    "v09_cctv_bytedance": ("V09-央视焦点访谈1080p-走进字节豆包大屏与研发团队实拍.mp4", 0.0, 32.0, 5, "crop=1840:872:40:104"),
    "v10_yicai_close": ("V10-第一财经1080p-芯模协同国产AI算力底座收尾实拍.mp4", 0.0, 11.5, 6, None),
}


def main():
    import sys
    only = set(sys.argv[1].split(",")) if len(sys.argv) > 1 else None
    os.makedirs(MEDIA_OUT_DIR, exist_ok=True)
    manifest = {"images": {}, "videos": {}}
    if only and os.path.exists(OUT_JS):
        txt = open(OUT_JS, encoding="utf-8").read()
        manifest = json.loads(txt.split("=", 2)[-1].strip().rstrip(";"))

    # 1. Process 12 screenshots
    for key, fname in SCREENSHOTS.items():
        if only and key not in only:
            continue
        src = os.path.join(IMG_SRC_DIR, fname)
        im = Image.open(src).convert("RGB")
        target_w = 960
        target_h = int(round(im.height * target_w / im.width))
        if target_h > 780:
            # Keep tall tables legible while fitting nicely inside 1080p HUD
            scale = 780 / target_h
            target_w = int(round(target_w * scale))
            target_h = 780
        im = im.resize((target_w, target_h), Image.Resampling.LANCZOS)
        clean = strip_green(im)
        out_rel = f"out/video/suanli/media/{key}.png"
        out_abs = os.path.join(ROOT, out_rel)
        clean.save(out_abs, optimize=True)
        g = green_hits(Image.open(out_abs))
        assert g == 0, f"Green pixels remained in {key}: {g}"
        manifest["images"][key] = {"src": out_rel, "w": target_w, "h": target_h}
        print(f"Image {key}: {target_w}x{target_h}, green={g}")

    # 2. Process 10 video atlases
    fw, fh = 640, 360
    cols = 6
    for key, (fname, ss, dur, fps, crop_vf) in VIDEOS.items():
        if only and key not in only:
            continue
        src = os.path.join(VID_SRC_DIR, fname)
        vf = f"{crop_vf + ',' if crop_vf else ''}fps={fps},scale={fw}:{fh}:flags=lanczos"
        with tempfile.TemporaryDirectory() as tmp:
            subprocess.run(
                [
                    "ffmpeg", "-y", "-ss", str(ss), "-t", str(dur), "-i", src,
                    "-vf", vf,
                    os.path.join(tmp, "f_%04d.png"), "-loglevel", "error",
                ],
                check=True,
            )
            frames = sorted(f for f in os.listdir(tmp) if f.endswith(".png"))
            count = len(frames)
            rows = (count + cols - 1) // cols
            atlas = Image.new("RGB", (cols * fw, rows * fh), (14, 11, 24))
            for idx, fn in enumerate(frames):
                fim = strip_green(Image.open(os.path.join(tmp, fn)))
                atlas.paste(fim, ((idx % cols) * fw, (idx // cols) * fh))
            out_rel = f"out/video/suanli/media/{key}.webp"
            out_abs = os.path.join(ROOT, out_rel)
            atlas.save(out_abs, format="WEBP", lossless=True, method=2)
            g = green_hits(Image.open(out_abs))
            assert g == 0, f"Green pixels remained in video atlas {key}: {g}"
            manifest["videos"][key] = {
                "src": out_rel,
                "fw": fw,
                "fh": fh,
                "cols": cols,
                "count": count,
                "fps": fps,
                "dur": round(count / fps, 2),
            }
            print(f"Video {key}: {count} frames @ {fps}fps ({cols}x{rows}), size={os.path.getsize(out_abs)//1024}KB, green={g}")

    with open(OUT_JS, "w", encoding="utf-8") as f:
        f.write("// generated by tools/video/suanli/build_media.py — zero-green real screenshots & TV news video atlases\n")
        f.write("var SUANLI_MEDIA = window.SUANLI_MEDIA = ")
        json.dump(manifest, f, ensure_ascii=False, indent=2)
        f.write(";\n")
    print("Wrote", OUT_JS)


if __name__ == "__main__":
    main()
