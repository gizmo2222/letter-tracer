// Backlog B14 (research R8): numbers 0-9 as a third set. The case button cycles capitals, small letters
// and numbers; the numbers keep their own place, are saved, and trace in both modes.
import { test, expect } from './fixtures.mjs';
import { loadApp, traceLetter, state, saved, densify, mouseStroke } from './helpers.mjs';

const digitState = page => page.evaluate(() => ({ isDigits, digitIndex, letter: getLetter() }));
const caseBtn = page => page.locator('#case-btn');
const display = page => page.locator('#letter-display');

// Colours the solid Blocks letter in row by row with the mouse, `gap` CSS px apart
async function colourIn(page, gap = 12) {
  const rows = await page.evaluate(g => {
    const r = drawCanvas.getBoundingClientRect(), out = [];
    for (let cy = 0; cy < mapHeight / dpr; cy += g) {
      const y = Math.round(cy * dpr);
      for (let x = 0; x < mapWidth;) {
        while (x < mapWidth && !solidAt(x, y)) x++;
        const a = x;
        while (x < mapWidth && solidAt(x, y)) x++;
        if (x > a) out.push([[r.left + a / dpr, r.top + cy], [r.left + (x - 1) / dpr, r.top + cy]]);
      }
    }
    return out;
  }, gap);
  for (const run of rows) await mouseStroke(page, densify(run));
}

test('the case button cycles capitals, small letters and numbers, each with its own label and colour', async ({ page }) => {
  await loadApp(page);
  const btn = caseBtn(page);
  await expect(btn).toHaveAttribute('aria-label', 'Switch between capital letters, small letters and numbers');
  const colour = () => btn.evaluate(b => b.style.color);
  await expect(btn).toHaveText('Aa');
  const capColour = await colour();
  await btn.click();
  await expect(btn).toHaveText('aA');
  const smallColour = await colour();
  await btn.click();
  await expect(btn).toHaveText('12');
  expect(await colour()).toBe('var(--accent)');
  expect(new Set([capColour, smallColour, await colour()]).size).toBe(3);
  expect(await digitState(page)).toEqual({ isDigits: true, digitIndex: 0, letter: '0' });
  await expect(display(page)).toHaveText('0');
  await expect(display(page)).toHaveAttribute('aria-label', 'Number 0: pick a number');
  await expect(display(page)).toHaveAttribute('title', 'Pick a number');
  expect(await saved(page)).toMatchObject({ digits: true, digit: 0 });
  await btn.click();
  await expect(btn).toHaveText('Aa');
  expect(await state(page)).toMatchObject({ letter: 'A', isUppercase: true });
  await expect(display(page)).toHaveAttribute('aria-label', 'Letter A: pick a letter');
  expect((await saved(page)).digits).toBe(false);
});

test('switching sets keeps each set\'s place', async ({ page }) => {
  await loadApp(page, { letter: 4, digits: true, digit: 7 });
  expect((await state(page)).letter).toBe('7');
  await caseBtn(page).click();                                // to capitals
  expect((await state(page)).letter).toBe('E');
  await caseBtn(page).click();
  await caseBtn(page).click();                                // small, then numbers
  expect((await state(page)).letter).toBe('7');
});

test('tracing each digit in order earns a star in Lines mode', async ({ page }) => {
  await loadApp(page, { digits: true });
  for (let d = 0; d <= 9; d++) {
    expect((await state(page)).letter).toBe(String(d));
    await traceLetter(page);
    const s = await state(page);
    expect(s.celebrated, `digit ${d}`).toBe(true);
    expect(s.totalStars).toBe(d + 1);
    await page.click('#next-btn');
  }
});

test('a digit traced backwards does not advance', async ({ page }) => {
  await loadApp(page, { digits: true, digit: 2 });
  await traceLetter(page, { reverse: true });
  expect(await state(page)).toMatchObject({ letter: '2', currentStroke: 0, celebrated: false });
});

test('Blocks mode completes a digit coloured in', async ({ page }) => {
  await loadApp(page, { digits: true, digit: 3, lineMode: false });
  await colourIn(page);
  expect(await state(page)).toMatchObject({ letter: '3', isLineMode: false, celebrated: true });
});

test('◀ ▶ wrap round 0-9 and leave the letters alone', async ({ page }) => {
  await loadApp(page, { letter: 2, digits: true, digit: 9 });
  await page.click('#next-btn');
  expect(await digitState(page)).toMatchObject({ digitIndex: 0, letter: '0' });
  await page.click('#prev-btn');
  expect(await digitState(page)).toMatchObject({ digitIndex: 9, letter: '9' });
  await page.click('#prev-btn');
  expect((await digitState(page)).digitIndex).toBe(8);
  expect((await state(page)).letterIndex).toBe(2);
  expect((await saved(page)).digit).toBe(8);
});

test('the picker shows the ten digits and picks one; back in letters it shows the alphabet', async ({ page }) => {
  await loadApp(page, { digits: true, digit: 4 });
  await display(page).click();
  await expect(page.locator('#grid-title')).toHaveText('PICK A NUMBER');
  const shown = page.locator('.letter-pick-btn:visible');
  await expect(shown).toHaveText(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']);
  await expect(page.locator('.letter-pick-btn.active')).toBeFocused();
  await expect(page.locator('.letter-pick-btn.active')).toHaveText('4');
  await expect(page.locator('.letter-pick-btn.active')).toHaveAttribute('aria-pressed', 'true');
  await shown.nth(6).click();
  await expect(page.locator('#grid-overlay')).not.toHaveClass(/open/);
  expect(await digitState(page)).toEqual({ isDigits: true, digitIndex: 6, letter: '6' });
  expect((await state(page)).letterIndex).toBe(0);

  await display(page).click();
  await page.keyboard.press('Escape');
  await expect(page.locator('#grid-overlay')).not.toHaveClass(/open/);
  await caseBtn(page).click();                                // to capitals
  await display(page).click();
  await expect(page.locator('#grid-title')).toHaveText('PICK A LETTER');
  await expect(page.locator('.letter-pick-btn:visible')).toHaveCount(26);
  await expect(page.locator('.letter-pick-btn.active')).toHaveText('A');
});

test('a reload keeps the numbers set and the digit', async ({ page }) => {
  await loadApp(page);
  for (let i = 0; i < 2; i++) await caseBtn(page).click();
  for (let i = 0; i < 5; i++) await page.click('#next-btn');
  await page.reload();
  await page.waitForFunction(() => typeof strokes !== 'undefined' && guideCanvas.width > 0);
  expect(await digitState(page)).toEqual({ isDigits: true, digitIndex: 5, letter: '5' });
  await expect(caseBtn(page)).toHaveText('12');
  await expect(display(page)).toHaveText('5');
});

const BAD = [
  ['digits that is no boolean', { digits: 'yes', digit: 3 },   { isDigits: false, digitIndex: 3 }],
  ['a digit past 9',            { digits: true, digit: 10 },   { isDigits: true, digitIndex: 0 }],
  ['a negative digit',          { digits: true, digit: -1 },   { isDigits: true, digitIndex: 0 }],
  ['a fractional digit',        { digits: true, digit: 2.5 },  { isDigits: true, digitIndex: 0 }],
  ['a digit that is a string',  { digits: true, digit: '4' },  { isDigits: true, digitIndex: 0 }],
];
for (const [name, prefs, want] of BAD) {
  test(`stored prefs with ${name} fall back to defaults`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await loadApp(page, prefs);
    expect(await digitState(page)).toMatchObject(want);
    expect(errors).toEqual([]);
  });
}

test('word mode leaves the numbers set, and the case button stays disabled in it', async ({ page }) => {
  await loadApp(page, { digits: true, digit: 3 });
  await display(page).click();
  await page.fill('#word-input', 'Bo');
  await page.click('#word-btn');
  expect(await digitState(page)).toMatchObject({ isDigits: false, letter: 'B' });
  await expect(caseBtn(page)).toBeDisabled();
  await expect(caseBtn(page)).toHaveText('Aa');
  await expect(display(page)).toHaveAttribute('title', 'Pick a letter');
  await page.click('#next-btn');
  expect((await state(page)).letter).toBe('o');
  expect(await saved(page)).toMatchObject({ digits: false, digit: 3, wordOn: true });

  // A saved word mode wins over a saved numbers set on load
  await page.evaluate(k => localStorage.setItem(k, JSON.stringify({ digits: true, digit: 3, word: 'Bo', wordOn: true })), 'lettertracer:v1');
  await page.reload();
  await page.waitForFunction(() => typeof strokes !== 'undefined' && guideCanvas.width > 0);
  expect(await digitState(page)).toMatchObject({ isDigits: false, letter: 'B' });
});
