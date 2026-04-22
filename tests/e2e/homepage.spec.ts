import { test, expect } from '@playwright/test';

test('homepage lists latest posts and newsletter slot', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('h1')).toContainText(/nguyennlt/i);

  const cards = page.locator('main article');
  const count = await cards.count();
  expect(count).toBeGreaterThan(0);
  expect(count).toBeLessThanOrEqual(5);

  await expect(page.locator('[data-newsletter-slot]')).toBeVisible();
});
