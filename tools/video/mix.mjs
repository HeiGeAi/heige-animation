// Mix a pixel video's sound: the voice exactly as it is (no gain, no processing, unless --voice-db or --limit asks),
// plus each sound effect the direction asks for, at the moment its phrase is said, and optionally a song looped
// underneath; then mux onto the rendered picture. The voice is padded with silence to the picture's length, so the
// ending isn't cut.
//   node tools/video/mix.mjs <data.js> <dir.js> <voice> <sfx dir> <picture.mp4> <out.mp4> [--bgm=song.mp3]
//     [--bgm-below=14.16]  the song sits this many dB (integrated loudness) under the voice, as the voice is heard
//     [--bgm-db=-7]        or: the song's own gain in dB, as a fader in an editor would set it (overrides --bgm-below)
//     [--fade=2]           and fades out over the last seconds; a song makes the mix stereo, the voice in the middle
//     [--voice-db=0]       raise (or lower) the voice by this many dB; the song follows it
//     [--voice-limit=-3]   a peak limiter on the voice alone at this many dBFS, so a big raise doesn't clip; the song
//                          is set against the voice as it comes out of it
//     [--sfx-db=0]         move every sound effect by this many dB on top of its own level
//     [--sfx-limit=-3]     sum the effects on their own and hold them under a limiter at this many dBFS first
//     [--limit=-2.5]       a peak limiter on the finished mix at this many dBFS, a safety net for the sum
// The data file is align.py's output; the direction is an array of [cue, { sfx: [name, dB] }] (any var names).
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import vm from 'node:vm';
const pos = process.argv.slice(2).filter(a => !a.startsWith('--'));
const opt = Object.fromEntries(process.argv.slice(2).filter(a => a.startsWith('--')).map(a => { const [k, v] = a.slice(2).split('='); return [k, v ?? true]; }));
const [dataJs, dirJs, voice, sfxDir, picture, out] = pos;
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(readFileSync(dataJs, 'utf8') + '\n' + readFileSync(dirJs, 'utf8'), ctx);
const D = Object.values(ctx.window).find(v => v && v.marks), DIR = Object.values(ctx.window).find(Array.isArray);
// a cue is a phrase ('phrase#2' = its second time), a phrase with an offset in seconds ('phrase+0.3', 'phrase-0.4'),
// or a plain time ('@12.5')
const at = cue => {
  if (cue.startsWith('@')) return +cue.slice(1);
  const [, ph, off] = cue.match(/^(.*?)([+-]\d*\.?\d+)?$/), t = D.marks[ph] ?? D.marks[ph + '#1'];
  return t == null ? null : t + (+off || 0);
};
const all = DIR.filter(([, o]) => o.sfx).map(([ph, o]) => ({ ph, t: at(ph), name: o.sfx[0], db: o.sfx[1] ?? -8 }));
const lost = all.filter(e => e.t == null || !existsSync(`${sfxDir}/${e.name}.wav`));
if (lost.length) console.warn('skipped (no such phrase in the data, or no such sound):', lost.map(e => `${e.ph} ${e.name}`).join(' | '));
const ev = all.filter(e => !lost.includes(e));
const args = ['-y', '-i', picture, '-i', voice];
ev.forEach(e => args.push('-i', `${sfxDir}/${e.name}.wav`));
// a stereo voice (a finished mix with music) stays stereo, and a song makes the mix stereo: every input is then laid
// out as stereo, or amix falls back to mono
const stereo = !!opt.bgm || +execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'a:0', '-show_entries', 'stream=channels', '-of', 'csv=p=0', voice]).toString() > 1;
const lay = stereo ? ',aformat=channel_layouts=stereo' : '';
const vdb = +(opt['voice-db'] ?? 0), sdb = +(opt['sfx-db'] ?? 0);
// a limiter holds every peak under its line without auto-levelling, and gives back its look-ahead so the sound stays
// in sync with the picture
const limiter = db => `alimiter=limit=${Math.pow(10, +db / 20).toFixed(4)}:attack=5:release=80:level=false:latency=true`;
// the voice as it goes into the mix: raised by --voice-db and held under --voice-limit, so a big raise doesn't clip
const vchain = `aresample=48000${lay}${vdb ? `,volume=${vdb}dB` : ''}${opt['voice-limit'] != null ? ',' + limiter(opt['voice-limit']) : ''}`;
const parts = ev.map((e, i) => `[${i + 2}:a]aresample=48000${lay},adelay=${Math.max(0, Math.round((e.t - .04) * 1000))}:all=1,volume=${e.db + sdb}dB[s${i}]`);
const ins = ev.map((_, i) => `[s${i}]`);
if (opt.bgm) {
  // the song is set against the voice as it is heard in the mix: raised, limited and laid out the same way (ffmpeg
  // spreads a mono voice over both sides 3 dB down each, so its loudness doesn't change)
  const lufs = (f, chain) => +spawnSync('ffmpeg', ['-hide_banner', '-i', f, '-af', `${chain},ebur128`, '-f', 'null', '-']).stderr.toString().match(/I:\s+(-?[\d.]+) LUFS/g).pop().match(/-?[\d.]+/)[0];
  const len = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', picture]).toString();
  const heard = lufs(voice, vchain), below = +(opt['bgm-below'] ?? 14.16), fade = +(opt.fade ?? 2);
  const gain = opt['bgm-db'] != null ? +opt['bgm-db'] : heard - below - lufs(opt.bgm, `aresample=48000${lay}`);
  args.push('-stream_loop', '-1', '-i', opt.bgm);
  parts.push(`[${ev.length + 2}:a]aresample=48000${lay},volume=${gain.toFixed(2)}dB,afade=t=out:st=${(len - fade).toFixed(2)}:d=${fade}[bg]`);
  ins.push('[bg]');
  console.log(`music ${opt.bgm} at ${gain.toFixed(2)} dB (${opt['bgm-db'] != null ? 'set directly' : below + ' dB under the voice'}; the voice is heard at ${heard} LUFS), fading out over ${fade} s`);
}
if (vdb || sdb) console.log(`voice ${vdb >= 0 ? '+' : ''}${vdb} dB, sound effects ${sdb >= 0 ? '+' : ''}${sdb} dB`);
if (opt['voice-limit'] != null) console.log(`voice limiter at ${opt['voice-limit']} dBFS`);
// with --sfx-limit the effects are summed on their own and held under their own limiter first, so a loud hit is tamed
// before it reaches the mix instead of making the mix's limiter duck the voice and the song with it
if (opt['sfx-limit'] != null && ev.length) {
  parts.push(`${ins.slice(0, ev.length).join('')}amix=inputs=${ev.length}:normalize=0:duration=longest,${limiter(opt['sfx-limit'])}[sx]`);
  ins.splice(0, ev.length, '[sx]');
  console.log(`sound effect limiter at ${opt['sfx-limit']} dBFS`);
}
const lim = opt.limit != null ? `;[mx]aresample=192000,${limiter(opt.limit)},aresample=48000[a]` : '';   // four times oversampled, so it holds the peaks between samples too
if (lim) console.log(`peak limiter on the mix at ${opt.limit} dBFS`);
const mix = `[1:a]${vchain},apad[v];[v]${ins.join('')}amix=inputs=${ins.length + 1}:normalize=0:duration=first${lim ? '[mx]' + lim : '[a]'}`;
args.push('-filter_complex', [...parts, mix].join(';'), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', String(opt.abr || '192k'), '-shortest', out);   // --abr=320k for a dense finished mix
execFileSync('ffmpeg', args, { stdio: ['ignore', 'ignore', 'inherit'] });
console.log(`mixed ${ev.length} sound effects -> ${out}`);
