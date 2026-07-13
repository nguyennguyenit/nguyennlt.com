import { test, expect } from '@playwright/test';

const demoTitles = [
  'Funnel marketing 101 cho SME Việt Nam',
  'Technical SEO checklist 2026',
  'Xu hướng AI 2026 cho marketer',
];

test('homepage renders the approved profile, projects, posts, and newsletter hierarchy', async ({
  page,
}) => {
  await page.goto('/');
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 1 })).toHaveText(
    'AI + SEO + Digital Marketing. Viết về tech và growth cho thị trường Việt Nam.',
  );

  const profile = page.locator('[data-profile-dashboard]');
  await expect(profile.getByRole('heading', { name: 'Nguyễn Lê Thái Nguyên' })).toBeVisible();
  await expect(profile).toContainText('Nguyễn NLT');
  await expect(profile).toContainText('ROI thực tế cho team nhỏ và freelancer Việt Nam');
  await expect(profile.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/nguyennguyenit',
  );
  await expect(profile.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
    'href',
    'https://linkedin.com/in/nguyennlt',
  );
  await expect(profile.getByRole('link', { name: 'Liên hệ' })).toHaveAttribute('href', '/contact');
  await expect(profile.locator('img')).toHaveAttribute('src', '/images/profile/nguyen-nlt.webp');

  for (const prohibited of ['Sẵn sàng nhận dự án', 'Việt Nam ·', 'Facebook', 'Substack']) {
    await expect(profile).not.toContainText(prohibited);
  }

  const projects = page.locator('[data-featured-projects] [data-project-card]');
  await expect(projects).toHaveCount(4);
  await expect(projects.locator('h3')).toHaveText([
    'GoClaw',
    'MultiClaude',
    'Sapo MCP',
    'Pancake MCP',
  ]);
  for (const card of await projects.all()) {
    const image = card.locator('img');
    await expect(image).toHaveAttribute('src', /^\/images\/projects\/[a-z0-9-]+\.webp$/);
    await expect(image).toHaveAttribute('loading', 'lazy');
    await expect(image).toHaveAttribute('decoding', 'async');
    await expect(image).toHaveAttribute('width', /\d+/);
    await expect(image).toHaveAttribute('height', /\d+/);

    const link = card.locator('h3 a');
    await expect(link).toHaveAttribute('href', /^https:\/\/[^?]+\?ref=nguyennlt\.com$/);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);
    expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  }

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
    const profile = document.querySelector('[data-profile-dashboard]');
    const projects = document.querySelector('[data-featured-projects]');
    const grid = document.querySelector('[data-home-grid]');
    const newsletter = document.querySelector('[data-newsletter-slot]');
    return Boolean(
      profile &&
      projects &&
      grid &&
      newsletter &&
      profile.compareDocumentPosition(projects) & Node.DOCUMENT_POSITION_FOLLOWING &&
      projects.compareDocumentPosition(grid) & Node.DOCUMENT_POSITION_FOLLOWING &&
      grid.compareDocumentPosition(newsletter) & Node.DOCUMENT_POSITION_FOLLOWING,
    );
  });
  expect(order).toBe(true);
  await expect(page.locator('[data-newsletter-form]')).toBeVisible();
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(3);
});

test('header search remains the shared singleton dialog', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#search-dialog')).toHaveCount(1);
  await expect(page.locator('[data-search-trigger-variant="hero"]')).toHaveCount(0);
  await page.locator('[data-search-trigger-variant="compact"]:visible').click();
  await expect(page.locator('#search-dialog')).toHaveJSProperty('open', true);
  await expect(page.locator('#search-input')).toBeFocused();
});
