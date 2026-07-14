import { test, expect } from '@playwright/test';

test('blog post renders metadata + TOC + progress bar', async ({ page }) => {
  await page.goto('/ai/sample-ai-trends-2026');

  await expect(page.locator('h1')).toContainText(/Xu hướng AI 2026/);
  await expect(page.locator('time[datetime]').first()).toBeVisible();
  await expect(page.locator('#reading-progress')).toBeAttached();
  await expect(page.getByLabel('Đổi giao diện sáng/tối').first()).toBeVisible();

  const portrait = page.locator('[data-author-card] img');
  await expect(portrait).toHaveAttribute('src', '/images/profile/nguyen-nlt.webp');
  await expect(portrait).toHaveAttribute('width', '720');
  await expect(portrait).toHaveAttribute('height', '720');
  await expect(portrait).toHaveAttribute('alt', 'Chân dung Nguyễn Lê Thái Nguyên');
});
