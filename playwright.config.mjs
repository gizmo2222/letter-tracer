// Test harness for index.html. Run with: npm test
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.mjs',
  fullyParallel: true,
  retries: 0,
  timeout: 60_000,   // mouse traces are slow when the machine is busy; 30 s timed out under load
  outputDir: './test-results',
  use: {
    browserName: 'chromium',
    viewport: { width: 1024, height: 768 },
    deviceScaleFactor: 1,
  },
});
