import { test, expect } from '@playwright/test';

for (const [width, columns] of [
  [320, 1],
  [768, 2],
  [1280, 3],
] as const) {
  test(`homepage uses ${columns} column(s) at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const grid = page.locator('[data-post-grid]');
    const template = await grid.evaluate(
      (element) => getComputedStyle(element).gridTemplateColumns,
    );
    expect(template.split(' ').length).toBe(columns);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await expect(page.locator('[data-post-card]')).toHaveCount(3);
  });
}
