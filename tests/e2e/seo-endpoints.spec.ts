import { test, expect } from '@playwright/test';

test('robots.txt exposes sitemap + allows AI crawlers', async ({ request }) => {
  const res = await request.get('/robots.txt');
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body).toContain('Sitemap:');
  expect(body).toMatch(/User-agent:\s*GPTBot/);
  expect(body).toMatch(/User-agent:\s*ClaudeBot/);
});

test('sitemap-index.xml lists urls', async ({ request }) => {
  const res = await request.get('/sitemap-index.xml');
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body).toContain('<sitemapindex');
});

test('rss.xml is valid RSS 2.0', async ({ request }) => {
  const res = await request.get('/rss.xml');
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body).toMatch(/<rss[\s>]/);
  expect(body).toContain('<channel>');
});

test('blog post emits JSON-LD BlogPosting + BreadcrumbList', async ({ page }) => {
  await page.goto('/ai/sample-ai-trends-2026');
  const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
  const all = scripts.join('\n');
  expect(all).toContain('"BlogPosting"');
  expect(all).toContain('"BreadcrumbList"');
});

test('homepage emits one canonical Person, WebSite, and Organization', async ({ page }) => {
  await page.goto('/');
  const entities = await page.locator('script[type="application/ld+json"]').evaluateAll((scripts) =>
    scripts.flatMap((script) => {
      const parsed = JSON.parse(script.textContent ?? '{}');
      return Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
    }),
  );

  expect(entities.map((entity) => entity['@type'])).toEqual(['WebSite', 'Organization', 'Person']);

  const people = entities.filter((entity) => entity['@type'] === 'Person');
  expect(people).toHaveLength(1);
  expect(people[0]).toMatchObject({
    name: 'Nguyễn Lê Thái Nguyên',
    alternateName: 'nguyennlt',
    url: 'https://nguyennlt.com/',
    image: 'https://nguyennlt.com/images/profile/nguyen-nlt.webp',
    sameAs: [
      'https://facebook.com/nguyennguyen.uit',
      'https://substack.com/@nguyennlt',
      'https://github.com/nguyennguyenit',
    ],
  });
  expect(JSON.stringify(people[0])).not.toContain('/about');
  expect(people[0]).not.toHaveProperty('jobTitle');
});
