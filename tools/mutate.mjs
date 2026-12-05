// Mutation check for the test suite: applies each mutant in tools/mutants.json to a scratch copy of
// index.html (never the checkout), runs the Playwright suite there, and reports which mutants the
// tests kill. A surviving mutant is a change to the app that no test notices.
// Usage: node tools/mutate.mjs --work <scratch dir> [--only M1,M2] [--json out.json] [--dry-run]
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { withCspHash } from './csp-hash.mjs';

const args = process.argv.slice(2);
const opt = name => (args.includes(name) ? args[args.indexOf(name) + 1] : null);
const repo = path.resolve('.');
const work = opt('--work') && path.resolve(opt('--work'));
const dryRun = args.includes('--dry-run');
if (!work) { console.error('Give --work <scratch dir> (outside this repo).'); process.exit(2); }
// The work folder is emptied before each run, so it must not hold the repo, sit inside it, or be a
// folder this script did not make (it leaves MARKER there). Windows paths compare in any case.
const MARKER = '.lt-mutate-work';
const fold = p => (process.platform === 'win32' ? p.toLowerCase() : p).replace(/[\\/]+$/, '') + path.sep;
if (fold(work).startsWith(fold(repo)) || fold(repo).startsWith(fold(work))) {
  console.error('--work must be outside the repo.'); process.exit(2);
}
if (fs.existsSync(work) && fs.readdirSync(work).length && !fs.existsSync(path.join(work, MARKER))) {
  console.error(`--work ${work} is not empty and not a mutation work folder (no ${MARKER}); give a new folder.`);
  process.exit(2);
}

const only = opt('--only') ? new Set(opt('--only').split(',')) : null;
const mutants = JSON.parse(fs.readFileSync(path.join(repo, 'tools', 'mutants.json'), 'utf8'))
  .filter(m => !only || only.has(m.id));
const html = fs.readFileSync(path.join(repo, 'index.html'), 'utf8');

// Every mutant must match exactly once, or it tests nothing
let bad = 0;
for (const m of mutants) {
  const n = html.split(m.find).length - 1;
  if (n !== 1) { console.error(`${m.id}: find text matches ${n} times`); bad++; }
}
if (bad) process.exit(1);
if (dryRun) { console.log(`${mutants.length} mutants, each matching once. Would run them in ${work}.`); process.exit(0); }

// Scratch copy: the app, the tests and config, and a junction to node_modules
fs.rmSync(work, { recursive: true, force: true });
fs.mkdirSync(work, { recursive: true });
fs.writeFileSync(path.join(work, MARKER), 'Made by tools/mutate.mjs; it empties this folder on each run.\n');
// README.md: a test checks the documented constants against the page
for (const f of ['package.json', 'playwright.config.mjs', 'README.md']) fs.copyFileSync(path.join(repo, f), path.join(work, f));
// tools.spec.mjs checks the tools themselves, which the scratch copy does not have
fs.cpSync(path.join(repo, 'tests'), path.join(work, 'tests'), {
  recursive: true, filter: src => path.basename(src) !== 'tools.spec.mjs',
});
fs.symlinkSync(path.join(repo, 'node_modules'), path.join(work, 'node_modules'), 'junction');

const run = () => spawnSync('npx playwright test --reporter=line --max-failures=1', {
  cwd: work, shell: true, encoding: 'utf8',
});

// The unmutated copy must pass first
fs.writeFileSync(path.join(work, 'index.html'), html);
const base = run();
if (base.status !== 0) {
  console.error('The suite fails on the unmutated copy; fix that first.');
  console.error((base.stdout.match(/^\s+\d+\) .+$/m) || [''])[0].trim());
  process.exit(1);
}

const results = [];
for (const m of mutants) {
  // The mutant changes the script, so the CSP hash is recomputed or the browser would block it
  fs.writeFileSync(path.join(work, 'index.html'), withCspHash(html.replace(m.find, () => m.replace)));
  const t0 = Date.now(), r = run();
  const killer = (r.stdout.match(/\d+\) (tests[\\/][^\n]+?) ›(.+)/) || [])[0];
  const status = r.status === 0 ? 'survived' : 'killed';
  results.push({ id: m.id, area: m.area, status, by: killer ? killer.replace(/^\d+\) /, '').trim() : '' });
  console.log(`${m.id} ${m.area}: ${status} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
}
fs.writeFileSync(path.join(work, 'index.html'), html);

const killed = results.filter(r => r.status === 'killed').length;
console.log(`\nKilled ${killed} of ${results.length} mutants.`);
const survivors = results.filter(r => r.status === 'survived');
if (survivors.length) console.log('Survivors: ' + survivors.map(r => r.id).join(', '));
if (opt('--json')) fs.writeFileSync(opt('--json'), JSON.stringify(results, null, 1));
process.exit(survivors.length ? 3 : 0);
