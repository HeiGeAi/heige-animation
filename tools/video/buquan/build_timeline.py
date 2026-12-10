#!/usr/bin/env python3
"""
Build out/video/buquan/timeline.json and src/pixel/scenes/buquan_data.js
from out/video/buquan/voice.json (Whisper word timestamps) and out/video/buquan/script.txt.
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
VOICE_MP3 = os.path.join(ROOT, "out/video/buquan/voice.mp3")
VOICE_JSON = os.path.join(ROOT, "out/video/buquan/voice.json")
SCRIPT_TXT = os.path.join(ROOT, "out/video/buquan/script.txt")
OUT_JSON = os.path.join(ROOT, "out/video/buquan/timeline.json")
OUT_JS = os.path.join(ROOT, "src/pixel/scenes/buquan_data.js")

SOFTEN = [("他妈", "他喵")]

WHISPER_FIX = [
    ("ai", "AI"),
    ("Ai", "AI"),
    ("gpt", "GPT"),
    ("Gpt", "GPT"),
    ("token", "Token"),
    ("TOKEN", "Token"),
    ("tokens", "Token"),
    ("Bug", "bug"),
    ("BUG", "bug"),
    ("小艳", "晓燕"),
    ("晓艳", "晓燕"),
    ("刘晓艳", "晓燕"),
    ("零零后", "00后"),
    ("十岁", "10岁"),
    ("比奇成", "比奇城"),
    ("秘奇城", "比奇城"),
    ("民科", "民科"),
    ("八月底", "8月底"),
    ("一百五十九", "159"),
    ("三百", "300"),
    ("一百二十", "120"),
    ("一千", "1000"),
    ("两分多钟", "2分多钟"),
    ("一百零八", "108"),
    ("三个赞", "3个赞"),
    ("八百三十六", "836"),
    ("九百五十八", "958"),
    ("一千二百", "1200"),
    ("十一月初", "11月初"),
    ("七十万", "70万"),
    ("十二月初", "12月初"),
    ("七十五", "75"),
    ("六十多万", "60万"),
    ("十月底", "10月底"),
    ("二十秒", "20秒"),
    ("九十五万", "95万"),
    ("两万三千", "2万3千"),
    ("五百播放", "500播放"),
    ("一百一十七万", "117万"),
    ("八十一个", "81个"),
    ("一百万", "100万"),
    ("一百多万", "100多万"),
    ("四个月", "4个月"),
    ("三千零三十一", "3031"),
    ("二十四小时", "24小时"),
    ("十二点", "12点"),
    ("一百零四天", "104天"),
    ("六十四天", "64天"),
    ("三点五十九", "3点59"),
    ("乌复活", "勿复活"),
    ("无复活", "勿复活"),
    ("体湖", "鹈鹕"),
    ("提胡", "鹈鹕"),
    ("蹄胡", "鹈鹕"),
    ("太癫了", "太颠了"),
    ("算得头涂", "算得头秃"),
]

KEYS = [
    "不想劝你赶紧学 AI", "赶紧学 AI", "晓燕老师", "一样都没得到", "特别开心",
    "最优的解决方案", "没想到的事", "00 后技术天才", "比奇城", "砍稻草人",
    "过好自己的生活就好", "野路子民科", "实体店", "宇宙科普", "发懵",
    "159 篇", "300", "120 多篇", "1000 阅读", "108 次", "3 个赞",
    "836 次", "958 次", "1200 多播放", "70 万播放", "75 分钟", "大白鹅",
    "60 万播放", "哈哈哈哈太颠了", "95 万多播放", "500 播放",
    "活人感", "人味", "最稀缺", "数据库删了", "117 万多条", "记忆库",
    "81 个决定", "停掉", "删掉", "放弃", "勿复活", "100 多万播放",
    "3031 条", "晚上 12 点", "104 天", "64 天", "凌晨 3 点 59 分", "好了吗",
    "AI 的标准", "bug", "报错", "偏离计划的意外", "真正适合你的地方",
    "可以歇两天", "好好睡一觉", "一点关系都没有",
    "工作只是手段", "生活才是目的", "好好过日子", "松了口气", "那就够了", "问问黑哥",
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


ATOMIC_WORDS = [
    "一夜翻身", "底层框架", "技术天才", "解决方案", "记忆管理系统", "双倍效率",
    "比奇城", "稻草人", "大白鹅", "记忆库", "普通人", "上班族", "老天爷",
    "英文术语", "爆款公式", "评测视频", "短视频", "长图文", "自媒体", "程序员",
    "半路出家", "野路子", "民科", "天才", "消息", "翻身", "样子", "嘴里",
    "那种", "手搓", "项目", "代码", "难处", "工具", "模型", "时代", "数据",
]
HINGE_SUFFIXES = ("嘴里", "岁", "里", "后", "时候", "自己", "每天", "一只", "一条")
ATTACH_PARTICLES = ("的", "了", "着", "地", "得", "们", "吗", "呢", "啊", "吧", "呀")


def visual_len(s: str) -> float:
    tot = 0.0
    for ch in s:
        if ch.isspace():
            tot += 0.25
        elif ord(ch) < 128:
            tot += 0.55
        else:
            tot += 1.0
    return tot


def tokenize_clause(p: str):
    if HAS_JIEBA:
        tokens = []
        for m in re.finditer(r"[A-Za-z0-9.\-%]+|[^A-Za-z0-9.\-%]+", p):
            seg = m.group(0)
            if re.match(r"^[A-Za-z0-9.\-%]+$", seg):
                tokens.append(seg)
            else:
                tokens.extend(jieba.lcut(seg))
    else:
        atom_pat = "|".join(re.escape(w) for w in sorted(ATOMIC_WORDS, key=len, reverse=True))
        pat = rf"\s*[A-Za-z0-9.\-%]+\s*|{atom_pat}|."
        tokens = re.findall(pat, p)

    merged = []
    for tk in tokens:
        if merged and tk.strip() in ATTACH_PARTICLES:
            merged[-1] += tk
        else:
            merged.append(tk)
    return merged


def split_long_clause(p: str, max_vis: float = 19.2):
    p = p.strip()
    total_v = visual_len(p)
    if total_v <= max_vis:
        return [p]

    merged = tokenize_clause(p)
    if len(merged) <= 1:
        return [p]

    # Balanced midpoint split: never leave orphan 1-4 char tails or split atomic words
    mid = total_v * 0.48
    best_idx = None
    best_score = 1e9
    acc = 0.0
    for i in range(1, len(merged)):
        acc += visual_len(merged[i - 1])
        left = "".join(merged[:i]).strip()
        right = "".join(merged[i:]).strip()
        lv, rv = visual_len(left), visual_len(right)
        if lv < 5.5 or rv < 5.5:
            continue
        if lv > max_vis + 1.5 or rv > max_vis + 1.5:
            continue
        score = abs(lv - mid)
        if left.endswith(HINGE_SUFFIXES):
            score -= 1.2
        if score < best_score:
            best_score = score
            best_idx = i

    if best_idx is not None:
        left = "".join(merged[:best_idx]).strip()
        right = "".join(merged[best_idx:]).strip()
        res = []
        for half in (left, right):
            res.extend(split_long_clause(half, max_vis) if visual_len(half) > max_vis + 1.5 else [half])
        return res

    # Fallback greedy balanced accumulation
    out, cur = [], ""
    for tk in merged:
        if visual_len(cur) >= total_v * 0.45 and visual_len(cur + tk) > max_vis:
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
        raw_parts = []
        for p in parts:
            p = re.sub(r"[「」“”‘’\"'《》]", "", p).strip()
            if not p:
                continue
            for sp in split_long_clause(p, 19.2):
                if sp:
                    raw_parts.append(sp)
        # Merge ultra-short 1-2 char lead-ins (e.g. "可是" + "最近我刷到一条视频", "真的" + "一点关系都没有")
        # when combined visual width stays compact (<= 13.5 chars), preventing 0.28s-0.32s 8-frame subtitle flashes.
        LEAD_INS = {"可是", "真的", "她说", "我说", "黑哥"}
        clean_parts = []
        idx_p = 0
        while idx_p < len(raw_parts):
            cur_p = raw_parts[idx_p]
            if (
                cur_p in LEAD_INS
                and idx_p + 1 < len(raw_parts)
                and visual_len(cur_p + " " + raw_parts[idx_p + 1]) <= 13.5
            ):
                clean_parts.append(cur_p + " " + raw_parts[idx_p + 1])
                idx_p += 2
            else:
                clean_parts.append(cur_p)
                idx_p += 1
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
        gap_next = out_cues[i + 1][0] - out_cues[i][1]
        cue_dur = out_cues[i][1] - out_cues[i][0]
        if gap_next < 0.35:
            out_cues[i][1] = out_cues[i + 1][0]
        elif cue_dur < 0.60 and gap_next > 0.08:
            # Hold brief standalone answers (e.g. "可以") slightly into trailing pause so they never flash <0.5s
            out_cues[i][1] = round(min(out_cues[i + 1][0] - 0.04, out_cues[i][0] + 0.65), 3)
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
        f.write("// generated by tools/video/buquan/build_timeline.py from script.txt and voice.mp3\n")
        f.write("var BUQUAN_DATA = window.BUQUAN_DATA = ")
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
