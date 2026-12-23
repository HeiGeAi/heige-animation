import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { linkSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

const renderer = fileURLToPath(new URL('../render.mjs', import.meta.url));

// Exercise the real CLI and Chrome with a small, deterministic local canvas.
function fixture(t) {
  const cwd = mkdtempSync(join(tmpdir(), 'clip-test-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const out = join(cwd, 'existing.mp4');
  writeFileSync(out, 'previous movie');
  writeFileSync(join(cwd, 'studio.html'), `<canvas width="96" height="64"></canvas><script>
    window.ready = true; window.DUR = 1; window.PROJECT = {};
    window.renderAt = async (t, type) => {
      if (location.search && t === 0) await new Promise(r => setTimeout(r, 100));
      const canvas = document.querySelector('canvas'), ctx = canvas.getContext('2d');
      ctx.fillStyle = '#025'; ctx.fillRect(0, 0, 96, 64);
      ctx.fillStyle = '#fc0'; ctx.fillRect(t * 64, 8, 24, 24);
      return canvas.toDataURL(type);
    };
  </script>`);
  const run = (mode, extra = [], bin = process.env.PATH) => {
    const result = spawnSync(process.execPath, [renderer, mode, '--fps=4', '--out=' + out, ...extra], {
      cwd, env: { ...process.env, PATH: bin }, encoding: 'utf8', timeout: 20000,
    });
    assert.ifError(result.error);
    return result;
  };
  return { cwd, out, run };
}

const fakeEncoders = [
  ['exit 7', "process.stdin.on('end', () => process.exit(7)); process.stdin.resume();", /exited 7/],
  ['exit before reading', 'process.exit(0);', /input|pipe|close|premature|EPIPE/i],
  ['termination signal', "process.stdin.on('end', () => process.kill(process.pid, 'SIGTERM')); process.stdin.resume();", /SIGTERM/],
  ['invalid output despite success', 'process.stdin.resume();', /ffprobe|invalid|frame/i],
];
for (const [name, action, diagnostic] of fakeEncoders) {
  test('clip rejects ' + name + ' without replacing the old movie', (t) => {
    const { cwd, out, run } = fixture(t);
    writeFileSync(join(cwd, 'ffmpeg'), `#!${process.execPath}
      require('node:fs').writeFileSync(process.argv.at(-1), 'incomplete');
      ${action}
    `, { mode: 0o755 });
    const result = run('--clip', [], cwd + delimiter + process.env.PATH);
    assert.notEqual(result.status, 0, result.stdout + result.stderr);
    assert.doesNotMatch(result.stdout, /wrote /);
    assert.match(result.stderr, diagnostic);
    assert.equal(readFileSync(out, 'utf8'), 'previous movie');
    assert.deepEqual(readdirSync(cwd).sort(), ['existing.mp4', 'ffmpeg', 'studio.html']);
  });
}

test('missing ffmpeg is a clean failure, not a hang or a successful write', (t) => {
  const { cwd, out, run } = fixture(t);
  const result = run('--clip', [], cwd);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /spawn ffmpeg ENOENT/);
  assert.doesNotMatch(result.stderr, /Unhandled 'error' event/);
  assert.doesNotMatch(result.stdout, /wrote /);
  assert.equal(readFileSync(out, 'utf8'), 'previous movie');
});

test('the real encoder writes every frame on both clip and reusable-frame paths', (t) => {
  const { out, run } = fixture(t);
  for (const mode of ['--clip', '--frames', '--encode']) {
    const result = run(mode, ['--workers=1']);
    assert.equal(result.status, 0, result.stderr);
    if (mode === '--frames') continue;
    assert.match(result.stdout, /wrote /);
    const count = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-count_frames',
      '-show_entries', 'stream=nb_read_frames', '-of', 'json', out], { encoding: 'utf8' });
    assert.equal(Number(JSON.parse(count).streams[0].nb_read_frames), 4);
  }
  const failure = run('--encode', ['--audio=absent.wav']);
  assert.notEqual(failure.status, 0);
  assert.doesNotMatch(failure.stdout, /wrote /);
  assert.ok(readFileSync(out).length > 100);
});

test('a successful encoder process cannot publish a short but valid movie', (t) => {
  const { cwd, out, run } = fixture(t);
  const short = join(cwd, 'short.mp4');
  execFileSync('ffmpeg', ['-loglevel', 'error', '-f', 'lavfi', '-i', 'color=size=96x64:rate=4',
    '-frames:v', '1', '-c:v', 'libx264', short]);
  writeFileSync(join(cwd, 'ffmpeg'), `#!${process.execPath}
    require('node:fs').copyFileSync('short.mp4', process.argv.at(-1));
    process.stdin.resume();
  `, { mode: 0o755 });
  const result = run('--clip', [], cwd + delimiter + process.env.PATH);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Expected 4 video frames, got 1/);
  assert.doesNotMatch(result.stdout, /wrote /);
  assert.equal(readFileSync(out, 'utf8'), 'previous movie');
});

test('a broken pipe during a large frame terminates promptly and preserves the destination', (t) => {
  const { cwd, out, run } = fixture(t);
  writeFileSync(join(cwd, 'studio.html'), `<script>
    window.ready = true; window.DUR = 2; window.PROJECT = {};
    window.renderAt = () => 'data:image/jpeg;base64,' + 'YQAA'.repeat(300000);
  </script>`);
  writeFileSync(join(cwd, 'ffmpeg'), `#!${process.execPath}
    process.stdin.once('data', () => process.exit(7));
  `, { mode: 0o755 });
  const result = run('--clip', [], cwd + delimiter + process.env.PATH);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /EPIPE|ECONNRESET|exited 7|premature close/i);
  assert.doesNotMatch(result.stderr, /Unhandled 'error' event/);
  assert.doesNotMatch(result.stdout, /wrote /);
  assert.equal(readFileSync(out, 'utf8'), 'previous movie');
});

test('a renderer failure releases the child and does not leave a partial file', (t) => {
  const { cwd, out, run } = fixture(t);
  writeFileSync(join(cwd, 'studio.html'), `<script>
    window.ready = true; window.DUR = 1; window.PROJECT = {};
    window.renderAt = () => { throw new Error('frame failed'); };
  </script>`);
  const result = run('--clip');
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /frame failed/);
  assert.doesNotMatch(result.stdout, /wrote /);
  assert.equal(readFileSync(out, 'utf8'), 'previous movie');
  assert.deepEqual(readdirSync(cwd).sort(), ['existing.mp4', 'studio.html']);
});

function audioSource(cwd) {
  const input = join(cwd, 'source.mp4');
  execFileSync('ffmpeg', ['-loglevel', 'error', '-f', 'lavfi', '-i', 'sine=frequency=440:duration=3',
    '-c:a', 'aac', input]);
  return input;
}

function rejectOverwrite(result, input, original) {
  assert.ok(readFileSync(input).equals(original), 'the source was replaced');
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /audio.*output|output.*audio/i);
  assert.doesNotMatch(result.stdout, /wrote /);
}

test('clip refuses to replace a project audio source with its rendered output', (t) => {
  const { cwd, run } = fixture(t);
  const input = audioSource(cwd);
  const page = join(cwd, 'studio.html');
  writeFileSync(page, readFileSync(page, 'utf8') + '<script>PROJECT.audio="./source.mp4"</script>');
  const original = readFileSync(input);
  rejectOverwrite(run('--clip', ['--out=' + input]), input, original);
  rejectOverwrite(run('--clip', ['--audio=file:' + input, '--out=./source.mp4']), input, original);
  const separate = run('--clip');
  assert.equal(separate.status, 0, separate.stderr);
  assert.ok(readFileSync(input).equals(original));
});

test('encode protects saved and explicit audio paths, including aliases', (t) => {
  const { cwd, run } = fixture(t);
  const input = audioSource(cwd);
  const original = readFileSync(input);
  const rendered = run('--frames', ['--workers=1', '--audio=' + input]);
  assert.equal(rendered.status, 0, rendered.stderr);
  rejectOverwrite(run('--encode', ['--out=source.mp4']), input, original);
  const alias = join(cwd, 'alias.mp4');
  linkSync(input, alias);
  rejectOverwrite(run('--encode', ['--audio=' + alias, '--out=' + input]), input, original);
  if (process.platform !== 'win32') {
    const link = join(cwd, 'link.mp4');
    symlinkSync(input, link);
    rejectOverwrite(run('--encode', ['--audio=' + link, '--out=' + input]), input, original);
  }
  const result = run('--encode');
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(readFileSync(input), original);
});

test('encoded file URLs, equals signs and saved audio share the same overwrite check', (t) => {
  const { cwd, run } = fixture(t);
  const source = audioSource(cwd);
  const named = join(cwd, '音 轨=1.mp4');
  linkSync(source, named);
  const original = readFileSync(source);
  const url = pathToFileURL(named).href;
  rejectOverwrite(run('--clip', ['--audio=' + url, '--out=' + source]), source, original);
  const frames = run('--frames', ['--workers=1', '--audio=' + url]);
  assert.equal(frames.status, 0, frames.stderr);
  rejectOverwrite(run('--encode', ['--out=' + named]), named, original);
  const copy = join(cwd, '副本=2.mp4');
  const result = run('--encode', ['--out=' + copy]);
  assert.equal(result.status, 0, result.stderr);
  assert.ok(readFileSync(copy).length > 100);
  assert.deepEqual(readFileSync(named), original);
});

test('frame jobs preserve complete remote audio URLs without fetching them', (t) => {
  const { cwd, run } = fixture(t);
  const audio = 'https://example.test/music?a=1&b=2';
  const result = run('--frames', ['--workers=1', '--audio=' + audio]);
  assert.equal(result.status, 0, result.stderr);
  const job = JSON.parse(readFileSync(join(cwd, 'out/frames/latest.json'), 'utf8'));
  assert.equal(job.audio, audio);
});

test('PNG sequences reject zero workers or empty ranges before reporting success', t => {
  const { cwd, run } = fixture(t);
  for (const invalid of ['--workers=0', '--range=0:0']) {
    const result = run('--png', ['--out=' + join(cwd, 'sequence'), invalid]);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /range|worker/i);
    assert.doesNotMatch(result.stdout, /frames →/);
  }
});
