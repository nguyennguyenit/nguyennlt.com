import { test, expect } from '@playwright/test';

test('robots.txt exposes sitemap + allows AI crawlers', async ({ request }) => {
  const res = await request.get('/robots.txt');
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body).toContain('Sitemap:');
  expect(body).toMatch(/User-agent:\s*GPTBot/);
  expect(body).toMatch(/User-agent:\s*OAI-SearchBot/);
  expect(body).toMatch(/User-agent:\s*ClaudeBot/);
  expect(body).toMatch(/User-agent:\s*Claude-SearchBot/);
  expect(body).toMatch(/User-agent:\s*PerplexityBot/);
  expect(body).toMatch(/User-agent:\s*Google-Extended/);
  expect(body).toContain('# llms.txt:');
  expect(body).not.toContain('# BEGIN Cloudflare Managed content');
});

test('/preview is noindexed so it can stay out of search results', async ({ page }) => {
  const response = await page.goto('/preview');
  expect(response?.status()).toBe(200);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    'noindex, nofollow',
  );
});

test('sitemap-index.xml lists urls', async ({ request }) => {
  const res = await request.get('/sitemap-index.xml');
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body).toContain('<sitemapindex');
});

test('sitemap stamps lastmod from content dates, not build time', async ({ request }) => {
  const index = await request.get('/sitemap-index.xml');
  const indexBody = await index.text();
  const child = indexBody.match(/<loc>([^<]+sitemap-0\.xml)<\/loc>/)?.[1];
  expect(child).toBeTruthy();
  const sitemap = await request.get(new URL(child!).pathname);
  const body = await sitemap.text();
  const blocks = [...body.matchAll(/<url>[\s\S]*?<\/url>/g)].map((match) => match[0]);

  const goclaw = blocks.find((block) => block.includes('/ai/goclaw-la-gi'));
  expect(goclaw).toMatch(/<lastmod>2026-08-17/);

  const harness = blocks.find((block) => block.includes('/ai/harness-engineering-la-gi'));
  expect(harness).toMatch(/<lastmod>2026-08-22/);

  const contact = blocks.find((block) => /\/contact\/?</.test(block));
  expect(contact).toBeTruthy();
  expect(contact).not.toContain('<lastmod>');
});

test('rss.xml is valid RSS 2.0', async ({ request }) => {
  const res = await request.get('/rss.xml');
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body).toMatch(/<rss[\s>]/);
  expect(body).toContain('<channel>');
  expect(body).toContain(
    'url="https://nguyennlt.com/images/blog/ai-agent-khac-chatbot-o-diem-nao/chatbot-vs-agent-loop.webp"',
  );
  expect(body).toContain(
    'url="https://nguyennlt.com/images/blog/goclaw-la-gi/goclaw-platform-engineering-hero.webp"',
  );
  expect(body).toContain(
    'url="https://nguyennlt.com/images/blog/vi-sao-ai-agent-can-platform-thay-vi-prompt/hero-prompt-vs-platform.webp"',
  );
  expect(body).toContain(
    'url="https://nguyennlt.com/images/blog/harness-engineering-la-gi/model-plus-harness.webp"',
  );
  expect(body).toContain(
    'url="https://nguyennlt.com/images/blog/memory-trong-ai-agent-context-window/memory-vs-context-window-overview.webp"',
  );
  expect(body).toContain(
    'url="https://nguyennlt.com/images/blog/rag-co-du-cho-ai-agent/three-jobs-overview.webp"',
  );
  expect(body).toContain('type="image/webp"');
});

test('draft blog fixtures emit no public page or structured data', async ({ page }) => {
  const response = await page.goto('/ai/sample-ai-trends-2026');
  expect(response?.status()).toBe(404);
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(0);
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
    description:
      'Solo-builder. 10+ năm kinh nghiệm trong lĩnh vực Digital Marketing. Đam mê nghiên cứu AI & Automation, ứng dụng AI vào ngành.',
    image: 'https://nguyennlt.com/images/profile/nguyen-nlt.webp',
    sameAs: [
      'https://facebook.com/nguyennguyen.uit',
      'https://substack.com/@nguyennlt',
      'https://github.com/nguyennguyenit',
    ],
  });
  expect(JSON.stringify(people[0])).not.toContain('/about');
  expect(people[0]).not.toHaveProperty('jobTitle');

  await expect(page).toHaveTitle(
    'Viết về ứng dụng AI trong Digital Marketing — nguyennlt.com',
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    'https://nguyennlt.com/images/profile/nguyen-nlt.webp',
  );
  const org = entities.find((entity) => entity['@type'] === 'Organization');
  expect(org).toMatchObject({
    logo: 'https://nguyennlt.com/images/profile/nguyen-nlt.webp',
  });
});

for (const path of ['/ai/', '/contact/', '/newsletter/']) {
  test(`${path} canonical and Open Graph URLs resolve directly`, async ({ page, request }) => {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status()).toBe(200);

    await page.goto(path);
    const expected = `https://nguyennlt.com${path}`;
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', expected);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', expected);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      'https://nguyennlt.com/images/profile/nguyen-nlt.webp',
    );
  });
}

test('/ai/ emits CollectionPage plus BreadcrumbList', async ({ page }) => {
  await page.goto('/ai/');
  const types = await page.locator('script[type="application/ld+json"]').evaluateAll((scripts) =>
    scripts.map((script) => JSON.parse(script.textContent ?? '{}')['@type']),
  );
  expect(types).toEqual(['CollectionPage', 'BreadcrumbList']);
});

test('/contact description does not repeat giờ after h', async ({ page }) => {
  await page.goto('/contact/');
  const description = await page.locator('meta[name="description"]').getAttribute('content');
  expect(description).toBe('Email và mạng xã hội. Phản hồi trong 24–48 giờ làm việc.');
  expect(description).not.toContain('h giờ');
});
