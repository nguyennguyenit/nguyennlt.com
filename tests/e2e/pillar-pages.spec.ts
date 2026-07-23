import { test, expect } from '@playwright/test';

for (const { slug, label } of [
  { slug: 'ai', label: 'AI' },
  { slug: 'seo', label: 'SEO' },
  { slug: 'digital-marketing', label: 'Digital Marketing' },
]) {
  test(`pillar /${slug} renders hero + an empty live-post state`, async ({ page }) => {
    await page.goto(`/${slug}`);
    await expect(page.locator('h1')).toContainText(label);
    await expect(page.getByText('Chưa có bài trong chuyên mục này.')).toBeVisible();
    await expect(page.locator('[data-post-card]')).toHaveCount(0);
  });
}

test('pillar /ai excludes non-AI posts', async ({ page }) => {
  await page.goto('/ai');
  await expect(page.getByText('Technical SEO checklist 2026')).toHaveCount(0);
  await expect(page.getByText('Funnel marketing 101')).toHaveCount(0);
});
