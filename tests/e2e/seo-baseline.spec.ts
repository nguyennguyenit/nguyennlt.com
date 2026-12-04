import { test, expect } from '@playwright/test';

const META_MIN = 140;
const META_MAX = 160;
const TITLE_MAX = 60;

function charCount(value: string): number {
  return [...value].length;
}

async function documentTitle(page: import('@playwright/test').Page): Promise<string> {
  return page.title();
}

async function metaDescription(page: import('@playwright/test').Page): Promise<string> {
  const content = await page.locator('meta[name="description"]').getAttribute('content');
  expect(content).toBeTruthy();
  return content!;
}

test('homepage meta description is 140–160 characters', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Viết về ứng dụng AI trong Digital Marketing — nguyennlt.com');
  const description = await metaDescription(page);
  expect(charCount(description)).toBeGreaterThanOrEqual(META_MIN);
  expect(charCount(description)).toBeLessThanOrEqual(META_MAX);
});

for (const { path, h1, titleMin } of [
  { path: '/ai/', h1: 'AI', titleMin: 40 },
  { path: '/seo/', h1: 'SEO', titleMin: 40 },
  { path: '/digital-marketing/', h1: 'Digital Marketing', titleMin: 40 },
]) {
  test(`${path} keeps a short H1 and a descriptive SERP title + description`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('h1')).toHaveText(h1);
    const title = await documentTitle(page);
    expect(charCount(title)).toBeGreaterThanOrEqual(titleMin);
    expect(charCount(title)).toBeLessThanOrEqual(TITLE_MAX);
    expect(title).toContain('nguyennlt.com');
    const description = await metaDescription(page);
    expect(charCount(description)).toBeGreaterThanOrEqual(META_MIN);
    expect(charCount(description)).toBeLessThanOrEqual(META_MAX);
  });
}

test('long AI H1 stays intact while <title> fits SERP length', async ({ page }) => {
  await page.goto('/ai/ai-agent-khac-chatbot-o-diem-nao/');
  await expect(page.locator('[data-article-title]')).toHaveText(
    'AI Agent khác Chatbot ở điểm nào? Khi AI bắt đầu có Tool, Memory và quyền hành động',
  );
  const title = await documentTitle(page);
  expect(charCount(title)).toBeLessThanOrEqual(TITLE_MAX);
  expect(charCount(title)).toBeGreaterThanOrEqual(45);
  expect(title.toLowerCase()).toContain('ai agent');
  expect(title.toLowerCase()).toContain('chatbot');
});

test('tag archive descriptions are no longer the 21–26 character stub', async ({ page }) => {
  await page.goto('/tags/n8n/');
  const description = await metaDescription(page);
  expect(description).toContain('n8n');
  expect(description).not.toBe('Bài viết gắn tag n8n.');
  expect(charCount(description)).toBeGreaterThan(80);
});

const emailPages = ['/', '/contact/', '/privacy/', '/terms/', '/disclosure/'] as const;

for (const path of emailPages) {
  test(`${path} raw HTML keeps mailto inside email_off comments`, async ({ request }) => {
    const res = await request.get(path);
    expect(res.status()).toBe(200);
    const body = await res.text();
    expect(body).toMatch(
      /<!--email_off-->[\s\S]*?href=(["'])mailto:nguyennlt\.ncc@gmail\.com\1[\s\S]*?<!--\/email_off-->/,
    );
    expect(body).not.toContain('/cdn-cgi/l/email-protection');
  });
}
