import { test, expect } from '@playwright/test';

test.describe('Pagefind Vietnamese tokenization', () => {
  test('query with diacritics returns AI post', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Tìm kiếm').first().click();
    await page.getByPlaceholder(/Tìm kiếm/i).fill('Xu hướng');
    await page.waitForTimeout(500);
    const results = page.locator('#search-results a');
    await expect(results.first()).toBeVisible();
    await expect(results.first()).toHaveAttribute('href', /sample-ai-trends-2026/);
  });

  test('query with partial match returns result', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Tìm kiếm').first().click();
    await page.getByPlaceholder(/Tìm kiếm/i).fill('Technical');
    await page.waitForTimeout(500);
    const results = page.locator('#search-results a');
    await expect(results.first()).toBeVisible();
  });

  test('empty query shows placeholder', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Tìm kiếm').first().click();
    const results = page.locator('#search-results');
    await expect(results).toContainText(/Gõ để tìm/);
  });
});
