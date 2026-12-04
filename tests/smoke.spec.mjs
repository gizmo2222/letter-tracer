import { test, expect } from '@playwright/test';
import { loadApp, traceLetter, state, mouseStroke } from './helpers.mjs';

test('loads with defaults and no console errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await loadApp(page);
  const s = await state(page);
  expect(s.letter).toBe('A');
  expect(s.strokeCount).toBe(3);
  expect(errors).toEqual([]);
});

test('tracing A in order earns a star', async ({ page }) => {
  await loadApp(page);
  await traceLetter(page);
  const s = await state(page);
  expect(s.celebrated).toBe(true);
  expect(s.totalStars).toBe(1);
});

test('tracing A backwards does not advance', async ({ page }) => {
  await loadApp(page);
  await traceLetter(page, { reverse: true });
  const s = await state(page);
  expect(s.currentStroke).toBe(0);
  expect(s.celebrated).toBe(false);
});

test('stars are saved across a reload', async ({ page }) => {
  await loadApp(page, { stars: 4, letter: 2, upper: false });
  const s = await state(page);
  expect(s.totalStars).toBe(4);
  expect(s.letter).toBe('c');
});
