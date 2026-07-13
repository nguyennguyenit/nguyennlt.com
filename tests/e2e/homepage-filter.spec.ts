import { test, expect } from '@playwright/test';

test('filters cards with one pressed button and a live count', async ({ page }) => {
  await page.goto('/');
  const group = page.getByRole('group', { name: 'Lọc bài viết theo chủ đề' });
  const buttons = group.getByRole('button');
  await expect(buttons).toHaveCount(4);
  await expect(group.getByRole('button', { name: /Tất cả.*3/ })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(group.locator('[aria-pressed="true"]')).toHaveCount(1);

  await group.getByRole('button', { name: /AI.*1/ }).click();
  await expect(group.getByRole('button', { name: /AI.*1/ })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(group.locator('[aria-pressed="true"]')).toHaveCount(1);
  await expect(group.locator('[aria-pressed="false"]')).toHaveCount(3);
  await expect(page.locator('[data-post-card]:visible')).toHaveCount(1);
  await expect(page.locator('[data-post-card][hidden]')).toHaveCount(2);
  await expect(page.locator('[data-filter-status]')).toHaveText('Đang hiển thị 1 bài viết.');

  const aiButton = group.getByRole('button', { name: /AI.*1/ });
  await page.keyboard.press('Tab');
  await expect(page.locator('[data-post-card]:visible h3 a')).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(aiButton).toBeFocused();
  expect(await aiButton.evaluate((element) => getComputedStyle(element).outlineStyle)).toBe(
    'solid',
  );
  await page.keyboard.press('Tab');
  await expect(page.locator('[data-post-card]:visible h3 a')).toBeFocused();

  await group.getByRole('button', { name: /Tất cả.*3/ }).press('Enter');
  await expect(page.locator('[data-post-card]:visible')).toHaveCount(3);
  await expect(page.locator('[data-filter-status]')).toHaveText('Đang hiển thị 3 bài viết.');

  await group.getByRole('button', { name: /SEO.*1/ }).press('Space');
  await expect(group.locator('[aria-pressed="true"]')).toHaveCount(1);
  await expect(page.locator('[data-post-card]:visible')).toHaveCount(1);
  await expect(page.locator('[data-filter-status]')).toHaveText('Đang hiển thị 1 bài viết.');

  await page.evaluate(() => document.documentElement.classList.add('dark'));
  await expect
    .poll(() =>
      group.locator('[aria-pressed="true"]').evaluate((element) => {
        const style = getComputedStyle(element);
        return { background: style.backgroundColor, text: style.color };
      }),
    )
    .toEqual({
      background: 'rgb(76, 141, 255)',
      text: 'rgb(14, 14, 16)',
    });
});

test('all demo cards remain visible and navigable without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('[data-post-card]')).toHaveCount(3);
  await expect(page.locator('[data-post-card]:visible')).toHaveCount(3);
  await expect(page.locator('[data-post-card] h3 a')).toHaveCount(3);
  await context.close();
});
