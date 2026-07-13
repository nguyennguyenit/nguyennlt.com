import { test, expect } from '@playwright/test';

test('dialog, disclosure, theme, and overflow shell contract', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto('/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);

  const search = page.locator('[data-search-trigger-variant="compact"]:visible');
  await search.click();
  await expect(page.locator('#search-dialog')).toHaveJSProperty('open', true);
  await expect(page.locator('#search-input')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(search).toBeFocused();

  const toggle = page.locator('[data-theme-toggle]:visible');
  await toggle.click();
  await expect(page.locator('html')).toHaveClass(/dark/);

  const details = page.locator('header details');
  await details.locator('summary').click();
  await page.keyboard.press('Escape');
  await expect(details).not.toHaveAttribute('open', '');
  await expect(details.locator('summary')).toBeFocused();
});
