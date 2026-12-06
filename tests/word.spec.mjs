// Backlog B13 (research R2): trace your own name or word. A parent types it in the letter picker, it is
// kept in localStorage, and the child traces it letter by letter with the case as typed.
import { test, expect } from './fixtures.mjs';
import { loadApp, traceLetter, state, saved } from './helpers.mjs';

const wordState = page => page.evaluate(() => ({ word, wordPos, wordOn }));
const display = page => page.locator('#letter-display');

// Opens the picker, types into the word box and presses "Trace it"
async function enterWord(page, text) {
  await page.click('#letter-display');
  await page.fill('#word-input', text);
  await page.click('#word-btn');
}

// Loads the app with a fake clock, then stops time so timers fire only on runFor
const T0 = new Date('2026-01-01T00:00:00Z');
async function loadPaused(page, prefs) {
  await page.clock.install({ time: T0 });
  await loadApp(page, prefs);
  await page.clock.pauseAt(new Date(T0.getTime() + 60_000));
}

test('a typed word starts word mode at its first letter, shows the word and is saved', async ({ page }) => {
  await loadApp(page);
  await enterWord(page, 'Sam');
  await expect(page.locator('#grid-overlay')).not.toHaveClass(/open/);
  expect(await wordState(page)).toEqual({ word: 'Sam', wordPos: 0, wordOn: true });
  expect(await state(page)).toMatchObject({ letter: 'S', isUppercase: true });
  await expect(display(page)).toHaveText('Sam');
  await expect(display(page)).toHaveClass(/word/);
  await expect(page.locator('#letter-display .cur')).toHaveText('S');
  await expect(display(page)).toHaveAttribute('aria-label', 'Word Sam, letter 1 of 3: S. Pick a letter');
  await expect(page.locator('#case-btn')).toBeDisabled();
  expect(await saved(page)).toMatchObject({ word: 'Sam', wordPos: 0, wordOn: true });
});

test('the case is kept as typed and the arrows move within the word, wrapping', async ({ page }) => {
  await loadApp(page);
  await page.click('#letter-display');
  await page.fill('#word-input', 'Sam');
  await page.press('#word-input', 'Enter');                  // Enter in the box is "Trace it"
  await page.click('#next-btn');
  expect(await state(page)).toMatchObject({ letter: 'a', isUppercase: false });
  await expect(page.locator('#letter-display .cur')).toHaveText('a');
  await expect(display(page)).toHaveAttribute('aria-label', 'Word Sam, letter 2 of 3: a. Pick a letter');
  await expect(page.locator('#case-btn')).toHaveText('aA');
  await page.click('#next-btn');
  expect((await state(page)).letter).toBe('m');
  await page.click('#next-btn');
  expect((await state(page)).letter).toBe('S');            // wraps to the first letter
  await page.click('#prev-btn');
  expect((await state(page)).letter).toBe('m');            // and back round to the last
  expect((await wordState(page)).wordPos).toBe(2);
  expect((await saved(page)).wordPos).toBe(2);
});

test.describe('with a fake clock', () => {
  test('a star moves on to the next letter; the last one says "You wrote" and goes back to the first', async ({ page }) => {
    await loadPaused(page, { word: 'Hi', wordOn: true });
    expect((await state(page)).letter).toBe('H');
    await traceLetter(page);
    expect((await state(page)).celebrated).toBe(true);
    expect(await page.evaluate(() => CELEB_MESSAGES)).toContain(await page.locator('#celebration-msg').textContent());
    await page.clock.runFor(1700);
    expect((await state(page)).letter).toBe('H');
    await page.clock.runFor(200);
    expect(await state(page)).toMatchObject({ letter: 'i', celebrated: false });
    expect((await wordState(page)).wordPos).toBe(1);

    await traceLetter(page);
    expect((await state(page)).totalStars).toBe(2);
    await expect(page.locator('#celebration-msg')).toHaveText('You wrote Hi!');
    await page.clock.runFor(1900);
    expect(await state(page)).toMatchObject({ letter: 'H', celebrated: false });
    expect(await wordState(page)).toEqual({ word: 'Hi', wordPos: 0, wordOn: true });
  });

  test('an arrow during the star message cancels the move, so the word does not skip a letter', async ({ page }) => {
    await loadPaused(page, { word: 'Hit', wordOn: true });
    await traceLetter(page);
    await page.click('#next-btn');
    expect((await state(page)).letter).toBe('i');
    await page.clock.runFor(2000);
    expect((await state(page)).letter).toBe('i');
  });

  test('out of word mode a star leaves the letter where it is', async ({ page }) => {
    await loadPaused(page, { word: 'Hi', wordOn: false, letter: 7 });
    await traceLetter(page);
    expect((await state(page)).celebrated).toBe(true);
    await page.clock.runFor(2000);
    expect(await state(page)).toMatchObject({ letter: 'H', celebrated: true });
  });
});

test('picking a letter leaves word mode but keeps the word; "Trace it" goes back to letter 1', async ({ page }) => {
  await loadApp(page, { word: 'Sam', wordPos: 2, wordOn: true });
  await page.click('#letter-display');
  await expect(page.locator('#word-input')).toHaveValue('Sam');
  await page.locator('.letter-pick-btn').nth(3).click();
  expect(await wordState(page)).toEqual({ word: 'Sam', wordPos: 2, wordOn: false });
  expect((await state(page)).letterIndex).toBe(3);
  await expect(display(page)).not.toHaveClass(/word/);
  await expect(page.locator('#case-btn')).toBeEnabled();
  await page.click('#next-btn');
  expect((await state(page)).letterIndex).toBe(4);          // ▶ steps the alphabet again
  expect(await saved(page)).toMatchObject({ word: 'Sam', wordOn: false });

  await page.click('#letter-display');
  await expect(page.locator('#word-input')).toHaveValue('Sam');
  await page.click('#word-btn');
  expect(await wordState(page)).toEqual({ word: 'Sam', wordPos: 0, wordOn: true });
  expect((await state(page)).letter).toBe('S');
});

test('a reload keeps the word, the place in it and word mode', async ({ page }) => {
  await loadApp(page);
  await enterWord(page, 'Sam');
  await page.click('#next-btn');
  await page.reload();
  await page.waitForFunction(() => typeof strokes !== 'undefined' && guideCanvas.width > 0);
  expect(await wordState(page)).toEqual({ word: 'Sam', wordPos: 1, wordOn: true });
  expect((await state(page)).letter).toBe('a');
  await expect(page.locator('#letter-display .cur')).toHaveText('a');
});

test('on a 320 px phone a 12-letter word shrinks until it fits the bar', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await loadApp(page, { word: 'Christabella', wordOn: true });
  const fit = await page.evaluate(() => {
    const d = document.getElementById('letter-display');
    return { fits: d.scrollWidth <= d.clientWidth, px: parseFloat(d.style.fontSize) };
  });
  expect(fit.fits).toBe(true);
  expect(fit.px).toBeLessThan(27);
});

const BAD = [
  ['a digit in the word',      { word: 'Sam1', wordPos: 0, wordOn: true },           { word: '', wordPos: 0, wordOn: false }],
  ['a space in the word',      { word: 'Sa m', wordOn: true },                       { word: '', wordPos: 0, wordOn: false }],
  ['more than 12 letters',     { word: 'Abcdefghijklm', wordOn: true },              { word: '', wordPos: 0, wordOn: false }],
  ['a word that is no string', { word: ['Sam'], wordOn: true },                      { word: '', wordPos: 0, wordOn: false }],
  ['an empty word',            { word: '', wordOn: true },                           { word: '', wordPos: 0, wordOn: false }],
  ['a place past the end',     { word: 'Sam', wordPos: 3, wordOn: true },            { word: 'Sam', wordPos: 0, wordOn: true }],
  ['a negative place',         { word: 'Sam', wordPos: -1, wordOn: true },           { word: 'Sam', wordPos: 0, wordOn: true }],
  ['a fractional place',       { word: 'Sam', wordPos: 1.5, wordOn: true },          { word: 'Sam', wordPos: 0, wordOn: true }],
  ['wordOn that is no boolean', { word: 'Sam', wordPos: 1, wordOn: 'yes' },          { word: 'Sam', wordPos: 1, wordOn: false }],
];
for (const [name, prefs, want] of BAD) {
  test(`stored prefs with ${name} fall back to defaults`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await loadApp(page, prefs);
    expect(await wordState(page)).toEqual(want);
    expect(errors).toEqual([]);
  });
}

test('only A-Z and a-z are kept, at most 12', async ({ page }) => {
  await loadApp(page);
  await enterWord(page, ' Al-ex 2!é');
  expect((await wordState(page)).word).toBe('Alex');
  await page.click('#letter-display');
  await page.evaluate(() => { document.getElementById('word-input').value = 'abcdefghijklmnop'; });
  await page.click('#word-btn');
  expect((await wordState(page)).word).toBe('abcdefghijkl');
});

test('"Trace it" with nothing left after stripping turns word mode off and forgets the word', async ({ page }) => {
  await loadApp(page, { word: 'Sam', wordPos: 1, wordOn: true });
  await enterWord(page, ' 12 ');
  expect(await wordState(page)).toEqual({ word: '', wordPos: 0, wordOn: false });
  expect((await state(page)).letter).toBe('a');             // the letter that was up stays
  await expect(display(page)).toHaveText('a');
  await expect(page.locator('#case-btn')).toBeEnabled();
  expect(await saved(page)).toMatchObject({ word: '', wordOn: false });
});

test('typing in the word box changes nothing else, and Escape still closes the picker', async ({ page }) => {
  await loadApp(page);
  await page.click('#letter-display');
  await page.click('#word-input');
  await page.keyboard.type('Bo b');
  expect(await state(page)).toMatchObject({ letter: 'A', isUppercase: true, isLineMode: true });
  expect((await wordState(page)).wordOn).toBe(false);
  await page.keyboard.press('Escape');
  await expect(page.locator('#grid-overlay')).not.toHaveClass(/open/);
  expect((await wordState(page)).word).toBe('');             // closing does not trace the word
});
