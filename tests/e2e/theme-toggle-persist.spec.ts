import { test, expect } from '@playwright/test';

test('stored dark applies on navigation and persists after reload', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('theme', 'dark'));
  await page.reload();

  await expect(page.locator('html')).toHaveClass(/dark/);
  const toggles = page.getByLabel('Toggle theme');
  await expect(toggles).toHaveCount(2);
  for (const toggle of await toggles.all()) {
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  }

  await toggles.first().click();
  await expect(page.locator('html')).not.toHaveClass(/dark/);
  for (const toggle of await toggles.all()) {
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  }

  await page.reload();
  await expect(page.locator('html')).not.toHaveClass(/dark/);
  for (const toggle of await page.getByLabel('Toggle theme').all()) {
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  }
});
