import { test, expect } from '@playwright/test';
import { livePosts } from './helpers/blog-content-posts';

test('renders topic filters for the first live post', async ({ page }) => {
  expect(livePosts.length).toBeGreaterThan(0);
  await page.goto('/');
  const filters = page.getByRole('group', { name: 'Lọc bài viết theo chủ đề' });
  await expect(filters).toBeVisible();
  const cards = page.locator('[data-post-card]');
  await expect(cards).toHaveCount(livePosts.length);

  // One button per topic that has a live post, in the order topics first
  // appear in the grid, each showing how many live posts it holds.
  const cardCategories = await cards.evaluateAll((elements) =>
    elements.map((element) => (element as HTMLElement).dataset.category),
  );
  const topicButtons = [...new Set(cardCategories)].map((category) => {
    const posts = livePosts.filter((post) => post.category === category);
    return `${posts[0]?.categoryLabel} ${posts.length}`;
  });
  await expect(filters.getByRole('button')).toHaveText([
    `Tất cả ${livePosts.length}`,
    ...topicButtons,
  ]);
  expect(topicButtons).toHaveLength(new Set(livePosts.map((post) => post.category)).size);
  await expect(page.locator('[data-filter-status]')).toHaveText(
    `Đang hiển thị ${livePosts.length} bài viết.`,
  );
  await expect(page.locator('[data-empty-posts]')).toHaveCount(0);
});

test('the first live post remains visible without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('[data-empty-posts]')).toHaveCount(0);
  await expect(page.locator('[data-post-card]')).toHaveCount(livePosts.length);
  const grid = page.locator('#home-post-grid');
  for (const post of livePosts) {
    await expect(grid.getByRole('link', { name: post.title, exact: true })).toBeVisible();
  }
  await context.close();
});
