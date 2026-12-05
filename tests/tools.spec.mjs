// The test tools in tools/: the mutant list still fits index.html, the mutation script never
// writes inside the repo, and the screenshot and balance scripts write what they say.
import { test, expect } from './fixtures.mjs';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// Without NO_COLOR: next to the FORCE_COLOR that Playwright sets, it makes Node warn on stderr, which the
// stderr checks below would read as a failure.
const { NO_COLOR, ...childEnv } = process.env;
const node = args => spawnSync(process.execPath, args, { encoding: 'utf8', env: childEnv });

test('every mutant in tools/mutants.json matches index.html exactly once', () => {
  const r = node(['tools/mutate.mjs', '--work', path.join(os.tmpdir(), 'lt-mutants-dry'), '--dry-run']);
  expect(r.stderr).toBe('');
  expect(r.status).toBe(0);
});

test('the mutation script refuses a work folder inside the repo', () => {
  const r = node(['tools/mutate.mjs', '--work', 'test-results/mut', '--dry-run']);
  expect(r.status).toBe(2);
  expect(r.stderr).toContain('outside the repo');
});

test('the mutation script needs a work folder', () => {
  expect(node(['tools/mutate.mjs', '--dry-run']).status).toBe(2);
});

// P4-2: the script empties its work folder before each run, so it must only ever empty one it made
test('the mutation script refuses a folder it did not create', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lt-not-mine-'));
  fs.writeFileSync(path.join(dir, 'keep.txt'), 'precious');
  try {
    const r = node(['tools/mutate.mjs', '--work', dir, '--dry-run']);
    expect(r.status).toBe(2);
    expect(r.stderr).toContain('not a mutation work folder');
    expect(fs.readFileSync(path.join(dir, 'keep.txt'), 'utf8')).toBe('precious');
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('the mutation script refuses a folder that holds the repo', () => {
  const r = node(['tools/mutate.mjs', '--work', path.dirname(path.resolve('.')), '--dry-run']);
  expect(r.status).toBe(2);
  expect(r.stderr).toContain('outside the repo');
});

test('the mutation script refuses the drive or file-system root', () => {
  const r = node(['tools/mutate.mjs', '--work', path.parse(path.resolve('.')).root, '--dry-run']);
  expect(r.status).toBe(2);
  expect(r.stderr).toContain('outside the repo');
});

test('the mutation script refuses the repo spelt in another case on Windows', () => {
  test.skip(process.platform !== 'win32', 'paths are case-sensitive here');
  const r = node(['tools/mutate.mjs', '--work', path.resolve('.').toUpperCase(), '--dry-run']);
  expect(r.status).toBe(2);
  expect(r.stderr).toContain('outside the repo');
});

test('the mutation script accepts an empty or missing folder and one it made before', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lt-mine-'));
  try {
    expect(node(['tools/mutate.mjs', '--work', dir, '--dry-run']).status).toBe(0);
    expect(node(['tools/mutate.mjs', '--work', path.join(dir, 'new'), '--dry-run']).status).toBe(0);
    fs.writeFileSync(path.join(dir, '.lt-mutate-work'), '');
    fs.writeFileSync(path.join(dir, 'index.html'), 'old run');
    expect(node(['tools/mutate.mjs', '--work', dir, '--dry-run']).status).toBe(0);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('the screenshot script writes one PNG per viewport and state, and rejects a bad state', () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'lt-screens-'));
  const ok = node(['tools/screens.mjs', '--out', out, '--only', 'desktop', '--states', 'main,grid']);
  expect(ok.stderr).toBe('');
  expect(ok.status).toBe(0);
  expect(fs.readdirSync(out).sort()).toEqual(['desktop-grid.png', 'desktop-main.png']);
  const bad = node(['tools/screens.mjs', '--out', out, '--states', 'nope']);
  expect(bad.status).toBe(1);
  expect(bad.stderr).toContain('unknown state');
  fs.rmSync(out, { recursive: true, force: true });
});

test('the balance script writes one row per scenario, and rejects a bad argument', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lt-balance-'));
  try {
    const out = path.join(dir, 'rows.json');
    const ok = node(['tools/balance.mjs', '--out', out, '--only', 'desktop', '--sizes', '4', '--letters', 'A', '--modes', 'lines']);
    expect(ok.stderr).toBe('');
    expect(ok.status).toBe(0);
    expect(ok.stdout).toContain('ok   an exact Lines trace earns a star: 1/1');
    const rows = JSON.parse(fs.readFileSync(out, 'utf8'));
    expect(rows.length).toBeGreaterThan(20);
    expect(rows.every(r => r.vp === 'desktop' && r.letter === 'A' && r.mode === 'lines')).toBe(true);
    for (const bad of [['--sizes', '9'], ['--letters', '1'], ['--modes', 'paint'], ['--only', 'watch'], ['--seed', 'x']]) {
      const r = node(['tools/balance.mjs', '--out', out, ...bad]);
      expect(r.status).toBe(1);
      expect(r.stderr).toMatch(/bad|unknown/);
    }
    expect(node(['tools/balance.mjs']).status).toBe(1);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

// P4-4, P4-5, P4-6, P4-11: the deploy workflow reads only, runs actions pinned by SHA, deploys only main
// and only after the test job passes.
test('the deploy workflow is read-only, pinned, main-only and gated on the tests', () => {
  const yml = fs.readFileSync('.github/workflows/deploy.yml', 'utf8');
  expect(yml).toMatch(/^permissions:\n  contents: read$/m);
  const uses = [...yml.matchAll(/uses: (\S+)/g)].map(m => m[1]);
  expect(uses.length).toBeGreaterThan(0);
  for (const u of uses) expect(u).toMatch(/@[0-9a-f]{40}$/);
  const deploy = yml.slice(yml.indexOf('\n  deploy:'));
  expect(deploy).toMatch(/^    needs: test$/m);
  expect(deploy).toMatch(/^    if: github\.ref == 'refs\/heads\/main'$/m);
  expect(yml).toMatch(/^  test:[\s\S]*npm test/m);
});

// Backlog B5: setup-node v4 ran on the deprecated Node 20; v5 and later run on Node 24.
test('every pinned action names its tag, and setup-node is a Node 24 release', () => {
  const yml = fs.readFileSync('.github/workflows/deploy.yml', 'utf8');
  const pins = [...yml.matchAll(/uses: (\S+)@[0-9a-f]{40} # v(\d+)\S*$/gm)];
  expect(pins.length).toBe([...yml.matchAll(/uses: /g)].length);
  const node = pins.find(m => m[1] === 'actions/setup-node');
  expect(Number(node[2])).toBeGreaterThanOrEqual(5);
});

// Backlog B10: the page's CSP names the script's SHA-256, so an edit to the script blocks the page until
// the hash is updated.
test('the CSP meta in index.html names the hash of the inline script', () => {
  const r = node(['tools/csp-hash.mjs']);
  expect(r.status, 'The CSP script hash is stale. Run: node tools/csp-hash.mjs --fix\n' + r.stdout).toBe(0);
});

test('csp-hash --fix repairs a stale hash, and --dry-run writes nothing', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lt-csp-'));
  const file = path.join(dir, 'index.html');
  try {
    const stale = fs.readFileSync('index.html', 'utf8').replace(/sha256-[^']*/, 'sha256-stale');
    fs.writeFileSync(file, stale);
    expect(node(['tools/csp-hash.mjs', '--file', file]).status).toBe(1);
    expect(node(['tools/csp-hash.mjs', '--file', file, '--fix', '--dry-run']).status).toBe(0);
    expect(fs.readFileSync(file, 'utf8')).toBe(stale);
    expect(node(['tools/csp-hash.mjs', '--file', file, '--fix']).status).toBe(0);
    expect(fs.readFileSync(file, 'utf8')).not.toBe(stale);
    expect(node(['tools/csp-hash.mjs', '--file', file]).status).toBe(0);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('a mutated copy gets a fresh CSP hash, and mutate.mjs applies it to each scratch copy', async () => {
  const { withCspHash, scriptHash, metaHash } = await import('../tools/csp-hash.mjs');
  const html = fs.readFileSync('index.html', 'utf8');
  const m = JSON.parse(fs.readFileSync('tools/mutants.json', 'utf8'))[0];
  const mutated = html.replace(m.find, () => m.replace);
  expect(metaHash(mutated)).not.toBe(scriptHash(mutated));
  const fixed = withCspHash(mutated);
  expect(metaHash(fixed)).toBe(scriptHash(fixed));
  // Browsers hash the parsed script, where CRLF is already LF, so a CRLF checkout keeps the same hash
  expect(scriptHash(html.replace(/\n/g, '\r\n'))).toBe(scriptHash(html));
  expect(fs.readFileSync('tools/mutate.mjs', 'utf8')).toContain('withCspHash(html.replace(m.find');
});