// Shared helpers: load the app from disk and drive it like a child would.
import { pathToFileURL } from 'node:url';
import path from 'node:path';

export const APP_URL = pathToFileURL(path.resolve('index.html')).href;
export const STORE_KEY = 'lettertracer:v1';

// Opens the app. prefs (optional) are written to localStorage before the script runs. Object prefs
// count as already told about the B11 stroke-order change (shapes: 1) unless they say otherwise.
export async function loadApp(page, prefs) {
  if (prefs !== undefined) {
    if (prefs && typeof prefs === 'object' && !('shapes' in prefs)) prefs = { shapes: 1, ...prefs };
    await page.addInitScript(([k, v]) => {
      if (!sessionStorage.getItem('__seeded')) {
        localStorage.setItem(k, v);
        sessionStorage.setItem('__seeded', '1');
      }
    }, [STORE_KEY, typeof prefs === 'string' ? prefs : JSON.stringify(prefs)]);
  }
  await page.goto(APP_URL);
  await page.waitForFunction(() => typeof strokes !== 'undefined' && guideCanvas.width > 0);
}

// Canvas-px stroke points of the current letter, in viewport (client) CSS px.
export async function strokePoints(page) {
  return page.evaluate(() => {
    const r = drawCanvas.getBoundingClientRect();
    return strokes.map(s => s.pts.map(([x, y]) => [r.left + x / dpr, r.top + y / dpr]));
  });
}

// Densify a polyline so no step is longer than `step` CSS px.
export function densify(pts, step = 6) {
  const out = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / step));
    for (let k = 1; k <= n; k++) out.push([x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n]);
  }
  return out;
}

// Draw one finger stroke with the mouse along client-px points.
export async function mouseStroke(page, pts) {
  await page.mouse.move(pts[0][0], pts[0][1]);
  await page.mouse.down();
  for (const [x, y] of pts.slice(1)) await page.mouse.move(x, y);
  await page.mouse.up();
}

// Trace every stroke of the current Lines-mode letter, in order, with the mouse.
export async function traceLetter(page, { reverse = false } = {}) {
  const all = await strokePoints(page);
  for (const s of all) await mouseStroke(page, densify(reverse ? [...s].reverse() : s));
}

export const state = page => page.evaluate(() => ({
  letter: getLetter(), currentStroke, strokeCount: strokes.length, celebrated,
  totalStars, retrying: !!retryTimer, coverage: getCoverage(), accuracy: accuracy(),
  inkOn, inkOff, inkLog: inkLog.length, isLineMode, isUppercase, sizeStepIndex, letterIndex,
}));

// Letter space (0-100) to client CSS px
export const toClient = (page, pt) => page.evaluate(([lx, ly]) => {
  const r = drawCanvas.getBoundingClientRect();
  const p = fromLetterSpace([lx, ly]);
  return [r.left + p.x, r.top + p.y];
}, pt);

// A zigzag of ink in the top-left corner of the canvas, well off any letter
export async function scribbleOffLetter(page, passes = 30) {
  const r = await page.evaluate(() => { const b = drawCanvas.getBoundingClientRect(); return [b.left, b.top]; });
  const pts = [];
  for (let i = 0; i < passes; i++) pts.push([r[0] + 10 + (i % 2) * 120, r[1] + 10 + i * 2]);
  await mouseStroke(page, densify(pts, 8));
}

// The saved settings, parsed
export const saved = page => page.evaluate(k => JSON.parse(localStorage.getItem(k) || 'null'), STORE_KEY);
