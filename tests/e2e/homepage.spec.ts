import { test, expect } from '@playwright/test';

const demoTitles = [
  'Funnel marketing 101 cho SME Việt Nam',
  'Technical SEO checklist 2026',
  'Xu hướng AI 2026 cho marketer',
];

test('homepage renders only current demo posts and keeps newsletter after the grid', async ({
  page,
}) => {
  await page.goto('/');
  await expect(
    page.getByRole('main').getByRole('heading', { level: 1 }),
  ).toHaveText('Hôm nay đọc gì?');
  await expect(page.getByRole('main').locator('section').first().locator('p')).toContainText(
    'Tôi viết về những gì tôi triển khai thật',
  );

  const cards = page.locator('[data-home-grid] [data-post-card]');
  await expect(cards).toHaveCount(3);
  await expect(cards.locator('h3')).toHaveText(demoTitles);
  for (const card of await cards.all()) {
    await expect(card.locator('a[href^="/"]').first()).toHaveAttribute(
      'href',
      /^\/(ai|seo|digital-marketing)\/sample-/,
    );
  }

  const order = await page.evaluate(() => {
    const grid = document.querySelector('[data-home-grid]');
    const newsletter = document.querySelector('[data-newsletter-slot]');
    return Boolean(
      grid &&
      newsletter &&
      grid.compareDocumentPosition(newsletter) & Node.DOCUMENT_POSITION_FOLLOWING,
    );
  });
  expect(order).toBe(true);
  await expect(page.locator('[data-newsletter-form]')).toBeVisible();
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(2);
});

test('hero search opens the shared singleton dialog', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#search-dialog')).toHaveCount(1);
  await page.locator('[data-search-trigger-variant="hero"]').click();
  await expect(page.locator('#search-dialog')).toHaveJSProperty('open', true);
  await expect(page.locator('#search-input')).toBeFocused();
});
