#!/usr/bin/env python3
"""Set a pixel video's voice, sound effects and song to Blake's balance, and render the delivery mix.

Blake, 2026-11-21: every video uses his own BGM, and the voice, the effects and the song sit as they do in his own
剪映 export of V075: the effects 3.3 dB and the song 8.2 dB under the voice, as heard in the finished mix. This runs
mix.mjs with the voice raised and held under a limiter, measures how loud each part really is inside the finished mix
(every limiter included, by projecting the mix onto each part rendered on its own), and moves the effects and the
song until both gaps are right. The voice keeps every word; only its level moves.

  python3 tools/video/balance.py <data.js> <dir.js> <voice> <sfx dir> <picture.mp4> <out.mp4> --bgm=<song>
      [--sfx-under=3.3] [--bgm-under=8.2]                 the gaps under the voice, in dB of loudness
      [--voice-db=16] [--voice-limit=-2.5]               the voice: Blake's recordings sit near -22 LUFS
      [--sfx-limit=-2.5] [--limit=-3]                    the effects' own limiter and the mix's (oversampled)
      [--sfx-db=14.6] [--bgm-db=-7.4]                    where the search starts (V076's answer)
It prints the mix.mjs command it ended on, so the film can be rebuilt exactly, and writes <out>.balance.json.
"""
import json, subprocess, sys, tempfile
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
MIX = str(ROOT / 'tools/video/mix.mjs')
pos = [a for a in sys.argv[1:] if not a.startswith('--')]
opt = dict(a[2:].split('=', 1) for a in sys.argv[1:] if a.startswith('--') and '=' in a)
if len(pos) != 6 or 'bgm' not in opt:
    sys.exit(__doc__)
data, dirjs, voice, sfxdir, picture, out = pos
BGM = opt['bgm']
GAP = {'sfx': float(opt.get('sfx-under', 3.3)), 'bgm': float(opt.get('bgm-under', 8.2))}
VDB, VL, SL, ML = (float(opt.get(k, d)) for k, d in (('voice-db', 16), ('voice-limit', -2.5), ('sfx-limit', -2.5), ('limit', -3)))
G = {'sfx': float(opt.get('sfx-db', 14.6)), 'bgm': float(opt.get('bgm-db', -7.4))}
TMP = Path(tempfile.mkdtemp(prefix='balance-'))


def run(*a):
    subprocess.run(a, check=True, cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def loud(f):
    e = subprocess.run(['ffmpeg', '-nostats', '-i', str(f), '-vn', '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr.splitlines()
    pick = lambda key: float([l for l in e if l.strip().startswith(key)][-1].split()[1])
    return pick('I:'), pick('LRA:'), pick('Peak:')


def mid(f):
    raw = TMP / 'x.f32'
    run('ffmpeg', '-v', 'error', '-y', '-i', str(f), '-vn', '-ar', '48000', '-ac', '2', '-f', 'f32le', str(raw))
    return np.fromfile(raw, np.float32).astype(np.float64).reshape(-1, 2).mean(1)


# the same limiter mix.mjs uses, so the voice measured here is the voice in the mix
lim = lambda db: f'alimiter=limit={10 ** (db / 20):.4f}:attack=5:release=80:level=false:latency=true'
length = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', picture], capture_output=True, text=True, cwd=ROOT).stdout)
run('ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=mono', '-t', str(length), '-c:a', 'pcm_s16le', str(TMP / 'silent.wav'))
run('ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-t', str(length + 5), '-c:a', 'pcm_s16le', str(TMP / 'silent2.wav'))
run('ffmpeg', '-v', 'error', '-y', '-i', voice, '-af', f'aresample=48000,aformat=channel_layouts=stereo,volume={VDB}dB,{lim(VL)},apad=whole_dur={length}', str(TMP / 'voice.wav'))
voice_mid, voice_lufs = mid(TMP / 'voice.wav'), loud(TMP / 'voice.wav')[0]


def command(g):
    return ['node', MIX, data, dirjs, voice, sfxdir, picture, out, f'--bgm={BGM}', f'--bgm-db={g["bgm"]:.2f}', f'--voice-db={VDB:g}',
            f'--voice-limit={VL:g}', f'--sfx-db={g["sfx"]:.2f}', f'--sfx-limit={SL:g}', f'--limit={ML:g}', '--abr=320k']


def measure(g):
    run(*command(g))
    run('node', MIX, data, dirjs, str(TMP / 'silent.wav'), sfxdir, picture, str(TMP / 'sfx.mp4'), f'--bgm={TMP / "silent2.wav"}', '--bgm-db=-120',
        f'--sfx-db={g["sfx"]:.2f}', f'--sfx-limit={SL:g}', '--abr=320k')
    run('ffmpeg', '-v', 'error', '-y', '-stream_loop', '-1', '-i', BGM, '-t', str(length), '-af',
        f'aresample=48000,aformat=channel_layouts=stereo,volume={g["bgm"]:.2f}dB,afade=t=out:st={length - 2:.2f}:d=2', str(TMP / 'bgm.wav'))
    fin = mid(out)
    heard = {}
    for k, f, s in (('voice', None, voice_mid), ('sfx', TMP / 'sfx.mp4', None), ('bgm', TMP / 'bgm.wav', None)):
        s = s if s is not None else mid(f)
        n = min(len(s), len(fin))
        gain = np.dot(fin[:n], s[:n]) / np.dot(s[:n], s[:n])
        heard[k] = (voice_lufs if f is None else loud(f)[0]) + 20 * np.log10(gain)
    return heard, loud(out)


hist = {k: [] for k in G}
for it in range(int(opt.get('iters', 6))):
    heard, total = measure(G)
    off = {k: (heard['voice'] - GAP[k]) - heard[k] for k in G}
    print(f'{it}: effects {G["sfx"]:+.2f} dB, song {G["bgm"]:+.2f} dB -> voice {heard["voice"]:.2f}, effects {heard["sfx"]:.2f} '
          f'({heard["voice"] - heard["sfx"]:.2f} under), song {heard["bgm"]:.2f} ({heard["voice"] - heard["bgm"]:.2f} under); mix {total[0]} LUFS, peak {total[2]} dBTP')
    if max(abs(e) for e in off.values()) <= float(opt.get('tol', .15)):
        break
    for k in G:
        hist[k].append((G[k], heard[k]))
        h = hist[k]
        slope = (h[-1][1] - h[-2][1]) / (h[-1][0] - h[-2][0]) if len(h) > 1 and abs(h[-1][0] - h[-2][0]) > .05 else (.6 if k == 'sfx' else .9)
        G[k] += off[k] / min(1.0, max(.2, slope))
report = {'gains': {'voice': VDB, **G}, 'limits': {'voice': VL, 'sfx': SL, 'mix': ML}, 'heard_lufs': heard,
          'gaps': {'sfx': heard['voice'] - heard['sfx'], 'bgm': heard['voice'] - heard['bgm']},
          'mix': {'lufs': total[0], 'lra': total[1], 'true_peak': total[2]}, 'command': ' '.join(command(G))}
Path(out + '.balance.json').write_text(json.dumps(report, ensure_ascii=False, indent=1))
print('mix.mjs command:', report['command'])
if total[2] > -1:
    print(f'warning: true peak {total[2]} dBTP is over -1; lower --limit')
