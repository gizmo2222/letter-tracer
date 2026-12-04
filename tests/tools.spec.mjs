// The test tools in tools/ (no browser): the mutant list still fits index.html, and the
// mutation script never writes inside the repo.
import { test, expect } from './fixtures.mjs';
import { spawnSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';

const node = args => spawnSync(process.execPath, args, { encoding: 'utf8' });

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
