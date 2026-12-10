#!/usr/bin/env python3
"""Build strictly zero-green, properly anonymized real-world media assets for V082 (pxBuquan)."""
import json
import os
import numpy as np
from PIL import Image, ImageFilter

ROOT = os.path.expanduser("~/Documents/项目管理/开源项目/heige-animation")
PROJ = os.path.expanduser("~/Documents/项目管理/问问黑哥/视频/082-今天不劝你赶紧学AI")
OUT_DIR = os.path.join(ROOT, "out/video/buquan/media")
OUT_JS = os.path.join(ROOT, "src/pixel/scenes/buquan_media.js")
os.makedirs(OUT_DIR, exist_ok=True)


def green_hits(img: Image.Image) -> int:
    a = np.asarray(img.convert("RGB"), np.float32) / 255.0
    mx, mn = a.max(axis=2), a.min(axis=2)
    d = mx - mn
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    with np.errstate(invalid="ignore", divide="ignore"):
        h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
        s = np.where(mx > 0, d / mx, 0)
    return int(((d > 0) & (h >= 90) & (h <= 150) & (s > 0.25) & (mx > 0.2)).sum())


def strip_green(img: Image.Image, to_gold: bool = False) -> Image.Image:
    """Eliminate any green hue (50..185 deg); optionally remap WeChat green bubbles to Heige Gold #FFD43B."""
    arr = np.asarray(img.convert("RGB"), dtype=np.float32)
    r, g, b = arr[..., 0], arr[..., 1], arr[..., 2]
    mx = np.maximum(np.maximum(r, g), b)
    mn = np.minimum(np.minimum(r, g), b)
    d = mx - mn
    with np.errstate(invalid="ignore", divide="ignore"):
        h = np.where(
            d == 0, 0.0,
            np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60.0
        )
        s = np.where(mx > 0, d / mx, 0.0)
    mask = (d > 5) & (mx > 20) & (h >= 50) & (h <= 185) & (s > 0.08)
    if np.any(mask):
        if to_gold:
            # Map WeChat bright green bubbles cleanly into crisp Heige Gold #FFD43B while preserving anti-aliased dark text
            lum = (r * 0.25 + g * 0.60 + b * 0.15) / 255.0
            # Scale gold proportionally to original green brightness so edges stay crisp and dark text stays legible
            ratio = np.clip((g - mn) / 140.0, 0.0, 1.0)
            gr = np.clip(lum * 255.0 * 1.48, 0, 255)
            gg = np.clip(lum * 255.0 * 1.16, 0, 212)
            gb = np.clip(lum * 255.0 * 0.34, 0, 68)
            arr[..., 0] = np.where(mask, r * (1 - ratio) + gr * ratio, r)
            arr[..., 1] = np.where(mask, g * (1 - ratio) + gg * ratio, g)
            arr[..., 2] = np.where(mask, b * (1 - ratio) + gb * ratio, b)
        else:
            lum = r * 0.30 + g * 0.55 + b * 0.15
            arr[..., 0] = np.where(mask, np.minimum(255, lum * 1.06), r)
            arr[..., 1] = np.where(mask, lum * 0.80, g)
            arr[..., 2] = np.where(mask, np.minimum(255, lum * 1.02), b)

    # Final safety guard around yellow-green boundary
    r2, g2, b2 = arr[..., 0], arr[..., 1], arr[..., 2]
    yg = (g2 >= b2 - 10) & (g2 >= r2 - 22) & ((np.maximum(r2, g2) - np.minimum(r2, b2)) >= 12)
    if np.any(yg):
        arr[..., 1] = np.where(yg, np.minimum(g2, np.maximum(r2 - 24, b2 * 0.88)), g2)
    return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGB")


def pixel_mosaic(im: Image.Image, box, block: int = 10):
    x0, y0, x1, y1 = box
    crop = im.crop((x0, y0, x1, y1))
    cw, ch = crop.size
    small = crop.resize((max(2, cw // block), max(2, ch // block)), Image.Resampling.BOX)
    # Slight blur before pixelation ensures text/face cannot be reconstructed
    small = small.filter(ImageFilter.GaussianBlur(radius=0.6))
    mos = small.resize((cw, ch), Image.Resampling.NEAREST)
    im.paste(mos, (x0, y0))


def resize_fit(im: Image.Image, max_w: int = 960, max_h: int = 860) -> Image.Image:
    w, h = im.size
    sc = min(1.0, max_w / w, max_h / h)
    if sc < 1.0:
        im = im.resize((round(w * sc), round(h * sc)), Image.Resampling.LANCZOS)
    return im


def main():
    meta = {"images": {}, "videos": {}}

    # 1. 刘晓燕老师视频截图（不打码，只去零星压缩绿点）
    im1 = Image.open(os.path.join(PROJ, "04-素材/真实截图/01-刘晓燕视频-原图.jpg")).convert("RGB")
    im1 = strip_green(resize_fit(im1, 960, 720), to_gold=False)
    assert green_hits(im1) == 0, f"m01 still has green: {green_hits(im1)}"
    p1 = os.path.join(OUT_DIR, "m01_xiaoyan.png")
    im1.save(p1, optimize=True)
    meta["images"]["m01_xiaoyan"] = {"src": "out/video/buquan/media/m01_xiaoyan.png", "w": im1.width, "h": im1.height}

    # 2. 群聊截图：严格打码群里其他人头像和名字（5 处），不打码群名与黑哥本人！
    im2 = Image.open(os.path.join(PROJ, "04-素材/真实截图/02-群聊-原图.jpg")).convert("RGB")
    # 5 left-side other-user rows: avatars x=[20..84], names x=[96..170]
    other_avatars = [
        (20, 88, 84, 152),   # row 1 财猫 avatar
        (20, 211, 84, 275),  # row 2 财猫 avatar
        (20, 334, 84, 398),  # row 3 财猫 avatar
        (20, 546, 84, 610),  # row 4 陈梓健 avatar
        (20, 849, 84, 913),  # row 5 陈梓健 avatar
    ]
    other_names = [
        (96, 90, 168, 120),  # row 1 财猫 name
        (96, 213, 168, 243), # row 2 财猫 name
        (96, 336, 168, 366), # row 3 财猫 name
        (96, 548, 175, 578), # row 4 陈梓健 name
        (96, 851, 175, 881), # row 5 陈梓健 name
    ]
    for box in other_avatars:
        pixel_mosaic(im2, box, block=11)
    for box in other_names:
        pixel_mosaic(im2, box, block=9)
    im2 = strip_green(resize_fit(im2, 920, 860), to_gold=True)
    assert green_hits(im2) == 0, f"m02 still has green: {green_hits(im2)}"
    p2 = os.path.join(OUT_DIR, "m02_groupchat.png")
    im2.save(p2, optimize=True)
    # Also save a copy into project 04-素材/真实截图/ for Blake's records
    im2.save(os.path.join(PROJ, "04-素材/真实截图/02-群聊-脱敏去绿.png"), optimize=True)
    meta["images"]["m02_groupchat"] = {"src": "out/video/buquan/media/m02_groupchat.png", "w": im2.width, "h": im2.height}

    # 3-6. 黑哥真实旧视频封面（用于数据打脸广场真实展示！）
    covers = {
        (os.path.basename(os.getenv("BUQUAN_COVER_ID", "")) or "m03_token"): os.path.expanduser("~/Documents/项目管理/问问黑哥/视频/004-Token到底是个啥/02-封面/封面-16比9.png"),  # 封面索引可配置，须与场景引用一致，默认兼容原素材。
        "m04_input": os.path.expanduser("~/Documents/项目管理/问问黑哥/视频/019-输入法和大模型差在哪/02-封面/封面-16比9.png"),
        "m05_mem":   os.path.expanduser("~/Documents/项目管理/问问黑哥/视频/020-内存涨价/02-封面/封面-16比9.png"),
        "m06_suanli":os.path.expanduser("~/Documents/项目管理/问问黑哥/视频/080-国产算力真跑通了/02-封面/封面-16比9.png"),
    }
    for key, src_path in covers.items():
        if not os.path.exists(src_path):
            print("MISSING:", src_path)
            continue
        im = Image.open(src_path).convert("RGB")
        im = strip_green(resize_fit(im, 768, 432), to_gold=False)
        assert green_hits(im) == 0, f"{key} still has green: {green_hits(im)}"
        out_p = os.path.join(OUT_DIR, f"{key}.png")
        im.save(out_p, optimize=True)
        meta["images"][key] = {"src": f"out/video/buquan/media/{key}.png", "w": im.width, "h": im.height}

    # Optional: m07_goose if already extracted
    goose_src = os.path.join(PROJ, "04-素材/真实截图/07-大白鹅实拍帧.png")
    if os.path.exists(goose_src):
        im = Image.open(goose_src).convert("RGB")
        im = strip_green(resize_fit(im, 768, 480), to_gold=False)
        assert green_hits(im) == 0
        out_p = os.path.join(OUT_DIR, "m07_goose.png")
        im.save(out_p, optimize=True)
        meta["images"]["m07_goose"] = {"src": "out/video/buquan/media/m07_goose.png", "w": im.width, "h": im.height}

    with open(OUT_JS, "w", encoding="utf-8") as f:
        f.write("// generated by tools/video/buquan/build_media.py — zero-green anonymized screenshots\n")
        f.write("var BUQUAN_MEDIA = window.BUQUAN_MEDIA = ")
        json.dump(meta, f, ensure_ascii=False, indent=2)
        f.write(";\n")
    print("Built media:", {k: (v["w"], v["h"]) for k, v in meta["images"].items()})


if __name__ == "__main__":
    main()
