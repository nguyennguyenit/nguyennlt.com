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
  const scripts = await page
    .locator('script[type="application/ld+json"]')
    .allTextContents();
  const all = scripts.join('\n');
  expect(all).toContain('"BlogPosting"');
  expect(all).toContain('"BreadcrumbList"');
});

test('homepage emits JSON-LD WebSite + Organization', async ({ page }) => {
  await page.goto('/');
  const scripts = await page
    .locator('script[type="application/ld+json"]')
    .allTextContents();
  const all = scripts.join('\n');
  expect(all).toContain('"WebSite"');
  expect(all).toContain('"Organization"');
});
