import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
dotenv.config();

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 5_000 },


  // jalankan paralel
  fullyParallel: true,

  // retry kalau flake
  retries: process.env.CI ? 2 : 0,

  // reporter
  reporter: [['html', { open: 'never' }], ['list']],

  // artifacts
  use: {
    headless: false,
    baseURL: 'https://www.saucedemo.com',
    trace: 'on-first-retry',
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
    // ini penting: supaya bisa pakai getByTestId untuk [data-test="..."]
    testIdAttribute: 'data-test',
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox',  use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit',   use: { ...devices['Desktop Safari'] } },
  ],

  // jalankan di CI headless
  workers: process.env.CI ? 4 : undefined,
});
