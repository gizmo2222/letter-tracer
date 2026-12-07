// Backlog B11 (research R1): 13 letters follow the stroke order every school scheme read agrees on
// (stems first, bowls before their stem, dots last), and visitors who learned the old order are told
// once, in a dated note that OK hides for good.
import { test, expect } from './fixtures.mjs';
import { loadApp, traceLetter, state, saved, strokePoints, densify, mouseStroke, STORE_KEY } from './helpers.mjs';

// Where each stroke starts, in letter space, in the order it is drawn
const STARTS = {
  E: [[20, 5], [20, 5], [20, 50], [20, 95]],
  F: [[20, 5], [20, 5], [20, 50]],
  I: [[50, 5], [35, 5], [35, 95]],
  M: [[12, 5], [12, 5]],
  N: [[20, 5], [20, 5]],
  T: [[50, 5], [8, 5]],
  Y: [[8, 5], [92, 5]],
  d: [[78, 30], [78, 5]],
  i: [[50, 27], [50, 8]],
  j: [[60, 27], [60, 8]],
  q: [[80, 30], [80, 18]],
  u: [[20, 28], [80, 28]],
  y: [[15, 28], [85, 28]],
};

const pathOf = (page, ch) => page.evaluate(c => (c === c.toUpperCase() ? PATHS_UC : PATHS_LC)[c], ch);
const subPaths = d => d.split('M').filter(Boolean).map(s => s.trim().split(/\s+/)
  .map(tok => tok.replace(/^[LQ]/, '').split(',').map(Number)));

async function showLetter(page, ch) {
  await page.evaluate(c => {
    isDigits = false;
    isUppercase = c === c.toUpperCase();
    letterIndex = ALPHABET.indexOf(c.toUpperCase());
    renderLetter();
  }, ch);
}

test('the 13 letters start each stroke where school schemes do, in their order', async ({ page }) => {
  await loadApp(page);
  for (const [ch, starts] of Object.entries(STARTS)) {
    const subs = subPaths(await pathOf(page, ch));
    expect(subs.map(s => s[0]), ch).toEqual(starts);
  }
});

test('dots come last, straight strokes go top to bottom, and u ends going down', async ({ page }) => {
  await loadApp(page);
  for (const ch of 'ij') {
    const subs = subPaths(await pathOf(page, ch));
    const dot = subs[subs.length - 1];
    expect(dot[dot.length - 1][1], `${ch} dot is short and high`).toBeLessThan(20);
  }
  // No two-point straight stroke in these letters is drawn upward (the old M N Y y arms were)
  for (const ch of 'EFIMTYdijqy') {
    for (const s of subPaths(await pathOf(page, ch))) {
      if (s.length === 2) expect(s[1][1], `${ch} ${JSON.stringify(s)}`).toBeGreaterThanOrEqual(s[0][1]);
    }
  }
  const u = subPaths(await pathOf(page, 'u'));
  expect(u[u.length - 1]).toEqual([[80, 28], [80, 82]]);
});

test('each of the 13 letters earns a star traced in its new order, in Lines mode', async ({ page }) => {
  await loadApp(page);
  for (const ch of Object.keys(STARTS)) {
    await showLetter(page, ch);
    await traceLetter(page);
    const s = await state(page);
    expect(s, ch).toMatchObject({ letter: ch, strokeCount: STARTS[ch].length, celebrated: true });
  }
});

test('the old order does not count: T bar first leaves the stem to do', async ({ page }) => {
  await loadApp(page);
  await showLetter(page, 'T');
  const [stem, bar] = await strokePoints(page);
  await mouseStroke(page, densify(bar));
  expect((await state(page)).currentStroke).toBe(0);
  await mouseStroke(page, densify(stem));
  await mouseStroke(page, densify(bar));
  expect((await state(page)).celebrated).toBe(true);
});

test('a new visitor sees no note, and their first save marks it as already known', async ({ page }) => {
  await loadApp(page);
  await expect(page.locator('#shapes-note')).toBeHidden();
  await page.locator('#mode-btn').click();
  expect((await saved(page)).shapes).toBe(1);
});

test('a visitor with settings from before B11 sees the dated note once; OK hides it for good', async ({ page }) => {
  await loadApp(page, { upper: false, letter: 8, shapes: undefined });
  const note = page.locator('#shapes-note');
  await expect(note).toBeVisible();
  await expect(note).toContainText('6 Dec 2026');
  await expect(note).toContainText('E F I M N T Y d i j q u y');
  // The note sits above the canvas, not over it, and leaves the letter playable
  const before = await page.evaluate(() => document.getElementById('canvas-wrap').clientHeight);
  const noteBox = await note.boundingBox();
  const wrapBox = await page.locator('#canvas-wrap').boundingBox();
  expect(noteBox.y + noteBox.height).toBeLessThanOrEqual(wrapBox.y + 1);
  await traceLetter(page);
  expect(await state(page)).toMatchObject({ letter: 'i', celebrated: true });
  // Playing saves settings without marking the note seen
  expect((await saved(page)).shapes).toBe(0);
  const ink = (await state(page)).inkLog;

  await page.locator('#shapes-ok-btn').click();
  await expect(note).toBeHidden();
  expect((await saved(page)).shapes).toBe(1);
  // Its room goes back to the letter, and the ink survives the resize
  const after = await page.evaluate(() => [document.getElementById('canvas-wrap').clientHeight,
    guideCanvas.height / dpr]);
  expect(after[0]).toBeGreaterThan(before);
  expect(after[1]).toBe(after[0]);
  expect((await state(page)).inkLog).toBe(ink);

  // A later visit (a second tab, so this page's coverage is kept) does not show it again
  const again = await page.context().newPage();
  await loadApp(again);
  await expect(again.locator('#shapes-note')).toBeHidden();
});

test('a saved older revision shows the note; unreadable settings do not', async ({ page, context }) => {
  await loadApp(page, { shapes: 0 });
  await expect(page.locator('#shapes-note')).toBeVisible();

  const other = await context.newPage();
  await other.addInitScript(k => localStorage.setItem(k, 'not json'), STORE_KEY);
  await loadApp(other);
  await expect(other.locator('#shapes-note')).toBeHidden();
});
