#!/usr/bin/env python3
"""
Build out/video/suanli/timeline.json and src/pixel/scenes/suanli_data.js
from out/video/suanli/voice.json (Whisper word timestamps) and out/video/suanli/script.txt.
"""
import difflib
import json
import os
import re
import subprocess

try:
    import jieba
    HAS_JIEBA = True
except Exception:
    HAS_JIEBA = False

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../.."))
VOICE_MP3 = os.path.join(ROOT, "out/video/suanli/voice.mp3")
VOICE_JSON = os.path.join(ROOT, "out/video/suanli/voice.json")
SCRIPT_TXT = os.path.join(ROOT, "out/video/suanli/script.txt")
OUT_JSON = os.path.join(ROOT, "out/video/suanli/timeline.json")
OUT_JS = os.path.join(ROOT, "src/pixel/scenes/suanli_data.js")

SOFTEN = [("他妈", "他喵")]

WHISPER_FIX = [
    ("deep seek", "DeepSeek"),
    ("deepseek", "DeepSeek"),
    ("Deepseek", "DeepSeek"),
    ("seed-oss", "Seed-OSS"),
    ("SeedOSS", "Seed-OSS"),
    ("seedoss", "Seed-OSS"),
    ("seed", "Seed"),
    ("SEED", "Seed"),
    ("Token", "token"),
    ("TOKEN", "token"),
    ("tokens", "token"),
    ("PPT", "PPT"),
    ("ppt", "PPT"),
    ("ai", "AI"),
    ("Ai", "AI"),
    ("一百一十八", "118"),
    ("三百一十八", "318"),
    ("十万", "10万"),
    ("十二月一号", "12月1号"),
    ("十二月三号", "12月3号"),
    ("两百T", "200T"),
    ("二百T", "200T"),
    ("一百T", "100T"),
    ("一千T", "1000T"),
    ("200t", "200T"),
    ("100t", "100T"),
    ("1000t", "1000T"),
    ("朱文嘉", "朱文佳"),
    ("朱文家", "朱文佳"),
    ("重火", "重活"),
    ("豪秃", "薅秃"),
    ("刁不利索", "调不利索"),
    ("薅途", "薅秃"),
    ("趴握", "趴窝"),
    ("非蠢既坏", "非蠢即坏"),
    ("未给", "喂给"),
    ("10个", "十个"),
    ("便宜的跑", "便宜地跑"),
    ("彻底蒙了", "彻底懵了"),
    ("超劲道", "抄近道"),
    ("董行", "懂行"),
    ("丛林训练", "从零训练"),
    ("SEED OSS", "Seed-OSS"),
    ("Seed OSS", "Seed-OSS"),
    ("讲的很实在", "讲得很实在"),
    ("不而须", "不玩虚"),
    ("为了一堆", "喂了一堆"),
]

KEYS = [
    "炸穿了天花板", "DeepSeek", "字节", "重磅消息", "实打实的答案",
    "12 月 1 号", "真实运营数据", "真实产出", "118", "318", "打个锤子",
    "坐不住了", "海量真用户", "10 万 token", "半秒不到",
    "当场趴窝", "跑通落地", "推理代码", "免费开源", "直接拿去用",
    "反而划算", "顶多算个首付", "烧钱的无底洞", "电费", "机房散热费", "运维费",
    "便宜一大截", "软件优化跑通", "成本优势",
    "12 月 3 号", "Seed", "朱文佳", "Seed-OSS", "预训练", "更大的新模型",
    "200T", "100T", "1000T", "十个里面挑一个", "低成本造出海量数据",
    "坚决不做", "模型蒸馏", "推理过程藏起来", "彻底懵了",
    "冷水照样得泼", "全面反超", "非蠢即坏",
    "商业上跑通", "死磕底层自研", "好用、划算", "问问黑哥",
]

CN_DIGITS = {"0": "零", "1": "一", "2": "二", "3": "三", "4": "四", "5": "五", "6": "六", "7": "七", "8": "八", "9": "九"}


def get_duration():
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", VOICE_MP3],
        text=True,
    ).strip()
    return round(float(out), 3)


def soften(text):
    for a, b in SOFTEN:
        text = text.replace(a, b)
    return text


def split_long_clause(p, max_len=21):
    if len(p) <= max_len:
        return [p]
    tokens = []
    if HAS_JIEBA:
        for m in re.finditer(r"[A-Za-z0-9.\-%]+|[^A-Za-z0-9.\-%]+", p):
            seg = m.group(0)
            if re.match(r"^[A-Za-z0-9.\-%]+$", seg):
                tokens.append(seg)
            else:
                tokens.extend(jieba.lcut(seg))
    else:
        tokens = re.findall(r"[A-Za-z0-9.\-%]+|\s+|.", p)

    merged = []
    for tk in tokens:
        if merged and tk.strip() in ("的", "了", "着", "地", "得", "们", "吗", "呢", "啊", "吧", "呀"):
            merged[-1] += tk
        else:
            merged.append(tk)

    out = []
    cur = ""
    target = max(12, min(17, len(p) // 2 + 2))
    for tk in merged:
        if len(cur) >= target and len(cur + tk) > max_len:
            out.append(cur.strip())
            cur = tk.lstrip()
        else:
            cur += tk
    if cur.strip():
        out.append(cur.strip())
    return out


def extract_whisper_chars(voice):
    chars = []
    for seg in voice.get("segments", []):
        words = seg.get("words") or []
        if not words:
            txt = re.sub(r"[，。！？、,.!?;:\s]+", "", seg.get("text", ""))
            if not txt:
                continue
            s0, e0 = float(seg["start"]), float(seg["end"])
            dt = max(0.02, e0 - s0) / len(txt)
            for idx, ch in enumerate(txt):
                chars.append((ch, s0 + idx * dt, s0 + (idx + 1) * dt))
            continue
        for w in words:
            raw = w.get("word", "").strip()
            raw = re.sub(r"[，。！？、,.!?;:“”\"'「」《》\s]+", "", raw)
            if not raw:
                continue
            ws, we = float(w["start"]), float(w["end"])
            dt = max(0.01, we - ws) / max(1, len(raw))
            for idx, ch in enumerate(raw):
                chars.append((ch, ws + idx * dt, ws + (idx + 1) * dt))

    arr = list(chars)
    for bad, good in WHISPER_FIX:
        bad_clean = bad.replace(" ", "")
        good_clean = good.replace(" ", "")
        s_joined = "".join(c for c, _, _ in arr)
        start = 0
        while True:
            idx = s_joined.find(bad_clean, start)
            if idx < 0:
                break
            b_s = arr[idx][1]
            b_e = arr[idx + len(bad_clean) - 1][2]
            step = max(0.005, b_e - b_s) / max(1, len(good_clean))
            rep = [(ch, b_s + k * step, b_s + (k + 1) * step) for k, ch in enumerate(good_clean)]
            arr = arr[:idx] + rep + arr[idx + len(bad_clean):]
            s_joined = "".join(c for c, _, _ in arr)
            start = idx + len(good_clean)
    return arr


def norm_char(ch):
    ch = ch.lower()
    return CN_DIGITS.get(ch, ch)


def parse_script(raw_lines):
    lines_out = []
    for raw in raw_lines:
        raw = raw.strip()
        if not raw:
            continue
        disp = soften(raw)
        parts = [p.strip() for p in re.split(r"[，。！？；：、]+", disp) if p.strip()]
        clean_parts = []
        for p in parts:
            p = re.sub(r"[「」“”‘’\"'《》]", "", p).strip()
            if not p:
                continue
            for sp in split_long_clause(p, 21):
                if sp:
                    clean_parts.append(sp)
        w_for_align = re.sub(r"[「」“”‘’\"'《》，。！？；：、\s]+", "", raw)
        w_for_disp = soften(w_for_align)
        if w_for_disp:
            lines_out.append({
                "raw": raw,
                "w_align": w_for_align,
                "w": w_for_disp,
                "parts": clean_parts,
            })
    return lines_out


def main():
    dur = get_duration()
    with open(VOICE_JSON, "r", encoding="utf-8") as f:
        voice = json.load(f)
    with open(SCRIPT_TXT, "r", encoding="utf-8") as f:
        raw_lines = f.read().splitlines()

    wchars = extract_whisper_chars(voice)
    slines = parse_script(raw_lines)

    s_chars = []
    line_spans = []
    for ln in slines:
        i0 = len(s_chars)
        for ch in ln["w_align"]:
            s_chars.append(ch)
        line_spans.append((i0, len(s_chars)))

    a_norm = [norm_char(c) for c in s_chars]
    b_norm = [norm_char(c) for c, _, _ in wchars]

    sm = difflib.SequenceMatcher(None, a_norm, b_norm, autojunk=False)
    matched_t = [None] * len(s_chars)
    matched_end = [None] * len(s_chars)
    matched_count = 0
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "equal":
            for k in range(i2 - i1):
                matched_t[i1 + k] = wchars[j1 + k][1]
                matched_end[i1 + k] = wchars[j1 + k][2]
                matched_count += 1

    n = len(s_chars)
    anchors = [(i, matched_t[i], matched_end[i]) for i in range(n) if matched_t[i] is not None]
    if not anchors:
        raise RuntimeError("Alignment found 0 matching characters!")

    times = [0.0] * n
    ends = [0.0] * n
    first_i, first_s, first_e = anchors[0]
    for i in range(first_i + 1):
        times[i] = round(first_s * (i / max(1, first_i)), 3) if first_i > 0 else round(first_s, 3)
        ends[i] = round(first_e, 3)
    for idx in range(len(anchors) - 1):
        i1, t1s, t1e = anchors[idx]
        i2, t2s, _ = anchors[idx + 1]
        times[i1] = round(t1s, 3)
        ends[i1] = round(t1e, 3)
        gap = i2 - i1
        if gap > 1:
            span = max(0.01, t2s - t1e)
            for k in range(1, gap):
                times[i1 + k] = round(t1e + span * (k - 0.5) / gap, 3)
                ends[i1 + k] = round(t1e + span * k / gap, 3)
    li, lts, lte = anchors[-1]
    times[li] = round(lts, 3)
    ends[li] = round(lte, 3)
    if li < n - 1:
        rem = max(0.05, dur - lte)
        gap = n - 1 - li
        for k in range(1, gap + 1):
            times[li + k] = round(lte + rem * (k - 1) / gap, 3)
            ends[li + k] = round(lte + rem * k / gap, 3)

    for i in range(1, n):
        if times[i] < times[i - 1]:
            times[i] = times[i - 1]
        if ends[i] < times[i]:
            ends[i] = round(times[i] + 0.05, 3)

    out_lines = []
    out_cues = []
    for idx, ln in enumerate(slines):
        i0, i1 = line_spans[idx]
        ts = times[i0:i1]
        s_t = round(ts[0], 3)
        e_t = round(max(ends[i1 - 1], ts[-1] + 0.08), 3)
        out_lines.append({"s": s_t, "e": e_t, "w": ln["w"], "t": ts})

        cursor = i0
        for part in ln["parts"]:
            clean_part = re.sub(r"\s+", "", part)
            if not clean_part:
                continue
            pos = cursor
            end_pos = min(i1, pos + len(clean_part))
            cs = round(times[pos], 3)
            ce = round(ends[end_pos - 1] if end_pos > pos else cs + 0.3, 3)
            out_cues.append([cs, ce, part])
            cursor = end_pos

    for i in range(len(out_cues) - 1):
        if out_cues[i + 1][0] - out_cues[i][1] < 0.35:
            out_cues[i][1] = out_cues[i + 1][0]
        if out_cues[i][1] > out_cues[i + 1][0]:
            out_cues[i][1] = out_cues[i + 1][0]
    if out_cues:
        out_cues[-1][1] = min(dur, round(max(out_cues[-1][1], dur - 0.5), 3))

    data = {
        "cues": out_cues,
        "keys": KEYS,
        "marks": {},
        "len": dur,
        "lines": out_lines,
    }
    with open(OUT_JSON, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    with open(OUT_JS, "w", encoding="utf-8") as f:
        f.write("// generated by tools/video/suanli/build_timeline.py from script.txt and voice.mp3\n")
        f.write("var SUANLI_DATA = window.SUANLI_DATA = ")
        json.dump(data, f, ensure_ascii=False)
        f.write(";\n")

    ratio = matched_count / max(1, n) * 100
    print(f"Duration: {dur}s | Script chars: {n} | Whisper chars: {len(wchars)} | Exact match: {matched_count}/{n} ({ratio:.1f}%)")
    print(f"Lines: {len(out_lines)} | Cues: {len(out_cues)}")
    for idx, ln in enumerate(slines):
        i0, i1 = line_spans[idx]
        m = sum(1 for k in range(i0, i1) if matched_t[k] is not None)
        tot = i1 - i0
        if m / max(1, tot) < 0.75:
            print(f"  [LOW MATCH {m}/{tot}] @ {out_lines[idx]['s']:.2f}s: {ln['w']}")


if __name__ == "__main__":
    main()
