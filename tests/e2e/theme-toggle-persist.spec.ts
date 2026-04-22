import { test, expect } from '@playwright/test';

test('theme toggle persists after reload', async ({ page }) => {
  await page.goto('/');
  const before = await page.evaluate(() =>
    document.documentElement.classList.contains('dark'),
  );
  await page.getByLabel('Toggle theme').first().click();
  const after = await page.evaluate(() =>
    document.documentElement.classList.contains('dark'),
  );
  expect(after).toBe(!before);

  await page.reload();
  const reloaded = await page.evaluate(() =>
    document.documentElement.classList.contains('dark'),
  );
  expect(reloaded).toBe(after);
});
