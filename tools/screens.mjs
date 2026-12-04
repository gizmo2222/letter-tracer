// Screenshots every screen of the app at phone, tablet and desktop sizes, for the UI review.
//
//   node tools/screens.mjs --out <folder> [--only phone,tablet] [--states main,grid]
//
// Loads index.html from disk (no server) in Chromium and writes <viewport>-<state>.png into --out
// (created if missing; existing PNGs of the same name are overwritten, nothing else is touched).
// Exits 1 on a page error or a bad argument.
import { chromium } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';

const VIEWPORTS = {
  'phone':      { width: 375,  height: 667,  touch: true,  dpr: 2 },
  'phone-land': { width: 667,  height: 375,  touch: true,  dpr: 2 },
  'phone-small':{ width: 320,  height: 568,  touch: true,  dpr: 2 },
  'tablet':     { width: 768,  height: 1024, touch: true,  dpr: 2 },
  'desktop':    { width: 1366, height: 768,  touch: false, dpr: 1 },
};

// Each state: saved prefs to start from, then an in-page step
const STATES = {
  'main':        { prefs: {} },
  'lower':       { prefs: { upper: false, letter: 6 } },
  'blocks':      { prefs: { lineMode: false } },
  'traced':      { prefs: { letter: 1 }, run: 'traceHalf' },
  'grid':        { prefs: {}, run: () => openGrid() },
  'themes':      { prefs: {}, run: () => openThemes() },
  'celebrate':   { prefs: { stars: 3 }, run: () => celebrate() },
  'retry':       { prefs: {}, run: () => tryAgain() },
  'paper':       { prefs: { theme: 'Paper' } },
  'chalk':       { prefs: { theme: 'Chalk', lineMode: false } },
  'candy':       { prefs: { theme: 'Candy' } },
  'size-min':    { prefs: { size: 0 } },
  'size-max':    { prefs: { size: 6, letter: 22 } },
};

function args(argv) {
  const out = {};
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--') || i + 1 >= argv.length) throw new Error(`bad argument: ${a}`);
    out[a.slice(2)] = argv[++i];
  }
  if (!out.out) throw new Error('--out <folder> is required');
  return out;
}

function pick(all, list, what) {
  if (!list) return Object.keys(all);
  const names = list.split(',');
  for (const n of names) if (!all[n]) throw new Error(`unknown ${what}: ${n}`);
  return names;
}

async function main() {
  const a = args(process.argv);
  const vps = pick(VIEWPORTS, a.only, 'viewport');
  const sts = pick(STATES, a.states, 'state');
  fs.mkdirSync(a.out, { recursive: true });
  const url = pathToFileURL(path.resolve('index.html')).href;
  const browser = await chromium.launch();
  const errors = [];
  try {
    for (const v of vps) {
      const vp = VIEWPORTS[v];
      for (const s of sts) {
        const st = STATES[s];
        const ctx = await browser.newContext({
          viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: vp.dpr,
          hasTouch: vp.touch, isMobile: vp.touch,
        });
        await ctx.addInitScript(p => localStorage.setItem('lettertracer:v1', p), JSON.stringify(st.prefs));
        const page = await ctx.newPage();
        page.on('pageerror', e => errors.push(`${v}-${s}: ${e.message}`));
        await page.goto(url);
        await page.waitForFunction(() => typeof strokes !== 'undefined' && guideCanvas.width > 0);
        if (st.run === 'traceHalf') {
          await page.evaluate(() => {
            const pts = strokes[0].pts, n = Math.floor(pts.length / 2);
            const r = drawCanvas.getBoundingClientRect();
            const at = ([x, y]) => ({ x: x / dpr, y: y / dpr, r });
            startDraw(at(pts[0]));
            for (let i = 1; i <= n; i++) contDraw(at(pts[i]));
            endDraw();
          });
        } else if (st.run) {
          await page.evaluate(st.run);
        }
        await page.waitForTimeout(st.run ? 650 : 150);
        await page.screenshot({ path: path.join(a.out, `${v}-${s}.png`) });
        await ctx.close();
      }
    }
  } finally {
    await browser.close();
  }
  console.log(`${vps.length * sts.length} screenshots in ${a.out}`);
  if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
}

main().catch(e => { console.error(e.message); process.exit(1); });
