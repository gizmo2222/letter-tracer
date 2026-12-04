// Line and function coverage of the inline script in index.html.
// Runs the Playwright suite with V8 coverage on, merges every test's counts, and prints the
// functions and lines no test reached. Usage: node tools/coverage.mjs [--json out.json] [--no-run]
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const jsonOut = args.includes('--json') ? args[args.indexOf('--json') + 1] : null;
const dir = path.resolve('test-results', 'coverage-raw');

if (!args.includes('--no-run')) {
  fs.rmSync(dir, { recursive: true, force: true });
  const r = spawnSync('npx playwright test --reporter=dot', {
    stdio: 'inherit', shell: true, env: { ...process.env, COVERAGE_DIR: dir },
  });
  if (r.status !== 0) { console.error('Suite failed; coverage not reported.'); process.exit(r.status || 1); }
}

const html = fs.readFileSync('index.html', 'utf8');
let source = null, base = 0, counts = null;
const files = fs.existsSync(dir) ? fs.readdirSync(dir) : [];
if (!files.length) { console.error('No coverage files in ' + dir); process.exit(1); }

for (const f of files) {
  for (const entry of JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))) {
    if (!entry.source || entry.source.length < 1000) continue;   // the main script only
    if (source === null) {
      source = entry.source;
      base = html.indexOf(source);
      if (base < 0) { console.error('Script source not found in index.html'); process.exit(1); }
      counts = new Uint32Array(source.length);
    }
    if (entry.source !== source) continue;
    // V8 block coverage: within a function, later (nested) ranges override earlier ones.
    const local = new Int32Array(source.length).fill(-1);
    for (const fn of entry.functions)
      for (const r of fn.ranges) local.fill(r.count, r.startOffset, r.endOffset);
    for (let i = 0; i < local.length; i++) if (local[i] > 0) counts[i] += local[i];
  }
}

// Offset to 1-based line in index.html
const lineStarts = [0];
for (let i = 0; i < html.length; i++) if (html[i] === '\n') lineStarts.push(i + 1);
const lineOf = off => { let lo = 0, hi = lineStarts.length - 1;
  while (lo < hi) { const m = (lo + hi + 1) >> 1; if (lineStarts[m] <= off) lo = m; else hi = m - 1; }
  return lo + 1; };

// A line is uncovered if it has code and none of its non-blank, non-comment characters ran.
const uncovered = [], lineHasCode = new Map(), lineHit = new Map();
for (let i = 0; i < source.length; i++) {
  const ch = source[i];
  if (/\s/.test(ch)) continue;
  const ln = lineOf(base + i);
  lineHasCode.set(ln, true);
  if (counts[i] > 0) lineHit.set(ln, true);
}
const htmlLines = html.split('\n');
for (const ln of lineHasCode.keys()) {
  const t = htmlLines[ln - 1].trim();
  if (t.startsWith('//') || /^[})\];,]+$/.test(t)) continue;
  if (!lineHit.get(ln)) uncovered.push(ln);
}
const codeLines = [...lineHasCode.keys()].filter(ln => {
  const t = htmlLines[ln - 1].trim(); return !t.startsWith('//') && !/^[})\];,]+$/.test(t); });

// Functions never called
const fnRe = /function\s+([A-Za-z0-9_$]+)\s*\(/g, deadFns = [];
let m; while ((m = fnRe.exec(source))) {
  const body = source.indexOf('{', m.index);
  if (counts[body + 1] === 0 && counts[body] === 0) deadFns.push(`${m[1]} (line ${lineOf(base + m.index)})`);
}

const pct = (100 * (codeLines.length - uncovered.length) / codeLines.length).toFixed(1);
console.log(`\nLine coverage of index.html script: ${pct}% (${codeLines.length - uncovered.length}/${codeLines.length} lines, ${files.length} tests)`);
console.log(`Functions never called: ${deadFns.length ? deadFns.join(', ') : 'none'}`);
// Group uncovered lines into ranges
const ranges = []; for (const ln of uncovered.sort((a, b) => a - b)) {
  const last = ranges[ranges.length - 1];
  if (last && ln <= last[1] + 1) last[1] = ln; else ranges.push([ln, ln]); }
console.log('Uncovered lines:');
for (const [a, b] of ranges) console.log(`  ${a === b ? a : a + '-' + b}: ${htmlLines[a - 1].trim().slice(0, 90)}`);
if (jsonOut) fs.writeFileSync(jsonOut, JSON.stringify({ pct: +pct, uncovered, deadFns }, null, 1));
