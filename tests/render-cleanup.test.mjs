import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const renderer = new URL('../render.mjs', import.meta.url).href;
const puppeteer = import.meta.resolve('puppeteer-core');

function failAtPage(mode, env = {}) {
  // Run the CLI with a failing client. No real browser process is started.
  const code = `
    import puppeteer from ${JSON.stringify(puppeteer)};
    puppeteer.launch = async options => ({
      newPage: async () => { throw new Error('fixture page failure'); },
      close: async () => console.log('closed', options.executablePath),
    });
    process.argv = ['node', 'render.mjs', ${JSON.stringify(mode)}];
    await import(${JSON.stringify(renderer)});
  `;
  return spawnSync(process.execPath, ['--input-type=module', '--eval', code], {
    env: { ...process.env, CHROME_PATH: process.execPath, ...env },
    encoding: 'utf8', timeout: 10000,
  });
}

test('every render mode closes the browser on page failure', () => {
  for (const flag of ['--sheet=0', '--strip=0:1', '--png', '--stills=0', '--clip', '--frames']) {
    const result = failAtPage(flag);
    assert.ifError(result.error);
    assert.notEqual(result.status, 0, flag);
    assert.match(result.stderr, /fixture page failure/);
    assert.equal(result.stdout.trim(), 'closed ' + process.execPath, flag);
  }
});

test('an explicit Playwright cache supports macOS and headless-shell layouts', (t) => {
  const cwd = mkdtempSync(join(tmpdir(), 'render-cache-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const folder = join(cwd, 'chromium_headless_shell-888', 'chrome-headless-shell-mac-arm64');
  mkdirSync(folder, { recursive: true });
  const executable = join(folder, 'chrome-headless-shell');
  writeFileSync(executable, '');
  const result = failAtPage('--stills=0', { CHROME_PATH: '', PLAYWRIGHT_BROWSERS_PATH: cwd });
  assert.equal(result.stdout.trim(), 'closed ' + executable, result.stderr);
});
