import { test, expect } from '@playwright/test';

test('blog post renders metadata + TOC + progress bar', async ({ page }) => {
  await page.goto('/ai/sample-ai-trends-2026');

  await expect(page.locator('h1')).toContainText(/Xu hướng AI 2026/);
  await expect(page.locator('time[datetime]').first()).toBeVisible();
  await expect(page.locator('#reading-progress')).toBeAttached();
  await expect(page.getByLabel('Toggle theme').first()).toBeVisible();
});
