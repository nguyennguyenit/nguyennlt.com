import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { test, expect, type Page, type TestInfo } from '@playwright/test';

const outputPath = async (testInfo: TestInfo, filename: string) => {
  const configured = process.env.FIDELITY_OUTPUT_DIR;
  if (!configured) return testInfo.outputPath(filename);

  const directory = path.resolve(configured);
  await mkdir(directory, { recursive: true });
  return path.join(directory, filename);
};

const settleVisuals = async (page: Page) => {
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (const image of document.images) image.loading = 'eager';
    await Promise.all(
      [...document.images].map((image) =>
        image.complete ? Promise.resolve() : image.decode().catch(() => undefined),
      ),
    );
  });
};

for (const width of [320, 768, 1280]) {
  for (const theme of ['light', 'dark'] as const) {
    test(`captures homepage fidelity at ${width}px in ${theme}`, async ({ page }, testInfo) => {
      await page.setViewportSize({ width, height: 1000 });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.addInitScript((storedTheme) => localStorage.setItem('theme', storedTheme), theme);
      await page.goto('/');
      await settleVisuals(page);

      await expect(page.locator('html')).toHaveClass(theme === 'dark' ? /dark/ : /^(?!.*dark)/);
      await page.screenshot({
        fullPage: true,
        path: await outputPath(testInfo, `home-${width}-${theme}.png`),
      });

      if (width === 1280) {
        for (const [name, locator] of [
          ['header', page.locator('body > header')],
          ['profile', page.locator('[data-profile-dashboard]')],
          ['projects', page.locator('[data-featured-projects]')],
        ] as const) {
          await locator.screenshot({
            path: await outputPath(testInfo, `${name}-${width}-${theme}.png`),
          });
        }
      }
    });
  }
}
