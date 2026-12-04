// The `test` every spec uses: Playwright's own, plus V8 JS coverage when COVERAGE_DIR is set.
// `npm run coverage` (tools/coverage.mjs) sets it and turns the raw files into a report.
import { test as base, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

export const test = base.extend({
  coverage: [async ({ page }, use) => {
    const dir = process.env.COVERAGE_DIR;
    if (!dir) return use();
    await page.coverage.startJSCoverage({ resetOnNavigation: false });
    await use();
    const entries = (await page.coverage.stopJSCoverage()).filter(e => e.url.endsWith('index.html'));
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, crypto.randomUUID() + '.json'), JSON.stringify(entries));
  }, { auto: true }],
});

export { expect };
