import { defineConfig, devices } from '@playwright/test';
import { resolvePlaywrightBaseUrl } from './src/lib/testing/playwright-base-url';

const baseURL = resolvePlaywrightBaseUrl(process.env.PLAYWRIGHT_BASE_URL);
const targetsProduction = baseURL === 'https://nguyennlt.com';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL,
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'webkit',
      testMatch: /(cross-browser-shell|pagefind-search)\.spec\.ts/,
      use: { ...devices['Desktop Safari'] },
    },
  ],
  ...(targetsProduction
    ? {}
    : {
        webServer: {
          command: 'pnpm build && pnpm preview',
          port: 4321,
          reuseExistingServer: !process.env.CI,
          timeout: 120_000,
        },
      }),
});
