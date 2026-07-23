import { test, expect } from '@playwright/test';

test('omits post filters and renders an honest empty state without live posts', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.getByRole('group', { name: 'Lọc bài viết theo chủ đề' })).toHaveCount(0);
  await expect(page.locator('[data-post-card]')).toHaveCount(0);
  await expect(page.locator('[data-filter-status]')).toHaveText('Đang hiển thị 0 bài viết.');
  await expect(page.locator('[data-empty-posts]')).toHaveText('Chưa có bài viết được xuất bản.');
});

test('empty post state remains visible without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('[data-empty-posts]')).toBeVisible();
  await expect(page.locator('[data-post-card]')).toHaveCount(0);
  await context.close();
});
