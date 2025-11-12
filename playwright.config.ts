import { defineConfig, devices } from '@playwright/test';

const BASE_URL = 'http://localhost:4173';

export default defineConfig({
  tsconfig: './tsconfig.playwright.json',
  testDir: './e2e',
  testMatch: /.*\.e2e\.(ts|tsx)$/,
  outputDir: 'e2e-results',
  // Run all tests in parallel.
  fullyParallel: true,

  // Fail the build on CI if you accidentally left test.only in the source code.
  forbidOnly: !!process.env.CI,

  // Retry on CI only.
  retries: process.env.CI ? 2 : 0,

  // Opt out of parallel tests on CI.
  workers: process.env.CI ? 1 : undefined,

  use: {
    // Base URL to use in actions like `await page.goto('/')`.
    baseURL: BASE_URL,

    // Collect trace when retrying the failed test.
    trace: 'on-first-retry',
  },
  globalSetup: 'e2e/config/global.setup.ts',
  globalTeardown: 'e2e/config/global.teardown.ts',

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

  webServer: {
    command:
      'CI=true ENABLE_SOURCEMAP=true DISABLE_MINIFY=true pnpm run preview',
    url: BASE_URL,
    reuseExistingServer: !process.env.CI,
    timeout: process.env.CI ? 120 * 1000 : 60 * 1000,
    // Add health check for CI environment
    stdout: 'pipe',
    stderr: 'pipe',
  },
});
