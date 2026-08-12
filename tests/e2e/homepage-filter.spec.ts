import { test, expect } from '@playwright/test';

test('renders topic filters for the first live post', async ({ page }) => {
  await page.goto('/');
  const filters = page.getByRole('group', { name: 'Lọc bài viết theo chủ đề' });
  await expect(filters).toBeVisible();
  await expect(filters.getByRole('button')).toHaveText(['Tất cả 2', 'AI 2']);
  await expect(page.locator('[data-post-card]')).toHaveCount(2);
  await expect(page.locator('[data-filter-status]')).toHaveText('Đang hiển thị 2 bài viết.');
  await expect(page.locator('[data-empty-posts]')).toHaveCount(0);
});

test('the first live post remains visible without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('[data-empty-posts]')).toHaveCount(0);
  await expect(page.locator('[data-post-card]')).toHaveCount(2);
  await expect(
    page.getByRole('link', {
      name: 'GoClaw là gì? Nhìn AI Agent từ góc độ Platform Engineering',
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole('link', {
      name: 'Vì sao AI Agent cần một platform, không chỉ một prompt?',
      exact: true,
    }),
  ).toBeVisible();
  await context.close();
});
