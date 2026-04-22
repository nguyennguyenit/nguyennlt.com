import { test, expect } from '@playwright/test';

for (const { slug, label, fixture } of [
  { slug: 'ai', label: 'AI', fixture: 'Xu hướng AI 2026' },
  { slug: 'seo', label: 'SEO', fixture: 'Technical SEO checklist 2026' },
  {
    slug: 'digital-marketing',
    label: 'Digital Marketing',
    fixture: 'Funnel marketing 101',
  },
]) {
  test(`pillar /${slug} renders hero + filtered posts`, async ({ page }) => {
    await page.goto(`/${slug}`);
    await expect(page.locator('h1')).toContainText(label);
    await expect(page.getByText(fixture)).toBeVisible();
  });
}

test('pillar /ai excludes non-AI posts', async ({ page }) => {
  await page.goto('/ai');
  await expect(page.getByText('Technical SEO checklist 2026')).toHaveCount(0);
  await expect(page.getByText('Funnel marketing 101')).toHaveCount(0);
});
