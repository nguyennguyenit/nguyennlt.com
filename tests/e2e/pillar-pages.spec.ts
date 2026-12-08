import { test, expect } from '@playwright/test';
import {
  allPosts,
  isNewestFirst,
  livePostsIn,
  postsByRenderedUrls,
} from './helpers/blog-content-posts';

const EMPTY_PILLAR_TEXT = 'Chưa có bài trong chuyên mục này.';

for (const { slug, label, category } of [
  { slug: 'ai', label: 'AI', category: 'AI' },
  { slug: 'seo', label: 'SEO', category: 'SEO' },
  { slug: 'digital-marketing', label: 'Digital Marketing', category: 'DigitalMarketing' },
] as const) {
  test(`pillar /${slug} renders hero + its live posts, excluding drafts and other pillars`, async ({
    page,
  }) => {
    const pillarPosts = livePostsIn(category);
    await page.goto(`/${slug}`);
    await expect(page.locator('h1')).toContainText(label);
    // Pillar pages use list cards, never the homepage tile cards.
    await expect(page.locator('[data-post-card]')).toHaveCount(0);

    const postLinks = page.getByRole('main').locator('article h3 a');
    await expect(postLinks).toHaveCount(pillarPosts.length);
    await expect(page.getByText(EMPTY_PILLAR_TEXT)).toHaveCount(pillarPosts.length === 0 ? 1 : 0);
    if (pillarPosts.length === 0) {
      await expect(page.getByText(EMPTY_PILLAR_TEXT)).toBeVisible();
    }

    for (const post of pillarPosts) {
      await expect(page.getByRole('link', { name: post.title, exact: true })).toHaveAttribute(
        'href',
        post.url,
      );
    }
    const listedPosts = postsByRenderedUrls(
      await postLinks.evaluateAll((links) => links.map((link) => link.getAttribute('href'))),
    );
    expect(isNewestFirst(listedPosts)).toBe(true);

    // Drafts and posts that belong to another pillar stay off this page.
    for (const post of allPosts.filter((candidate) => !pillarPosts.includes(candidate))) {
      await expect(page.getByText(post.title, { exact: true })).toHaveCount(0);
    }
  });
}
