import { test, expect } from '@playwright/test';

/**
 * Production smoke — runs ONLY when PLAYWRIGHT_BASE_URL points at prod.
 * CI calls this after `wrangler pages deploy` to catch regressions.
 *
 * Skipped locally because baseURL defaults to http://localhost:4321.
 */
const isProd =
  !!process.env.PLAYWRIGHT_BASE_URL &&
  process.env.PLAYWRIGHT_BASE_URL.includes('nguyennlt.com');

test.skip(!isProd, 'production-smoke runs only against live prod URL');

const pages = [
  '/',
  '/ai',
  '/seo',
  '/digital-marketing',
  '/about',
  '/projects',
  '/contact',
  '/privacy',
  '/terms',
  '/disclosure',
  '/newsletter',
];

const endpoints = [
  '/rss.xml',
  '/sitemap-index.xml',
  '/robots.txt',
  '/llms.txt',
  '/llms-full.txt',
  '/indexnow-key.txt',
];

for (const path of [...pages, ...endpoints]) {
  test(`${path} responds 200`, async ({ request }) => {
    const res = await request.get(path);
    expect(res.status(), `expected 200 for ${path}`).toBe(200);
  });
}

test('/blog returns 404 (V7 URL restructure)', async ({ request }) => {
  const res = await request.get('/blog', { maxRedirects: 0 });
  expect([404, 410]).toContain(res.status());
});

test('newsletter worker CORS OPTIONS preflight', async ({ request }) => {
  const res = await request.fetch(
    'https://api.nguyennlt.com/newsletter/subscribe',
    {
      method: 'OPTIONS',
      headers: { Origin: 'https://nguyennlt.com' },
    },
  );
  expect(res.status()).toBe(204);
  expect(res.headers()['access-control-allow-origin']).toBe(
    'https://nguyennlt.com',
  );
});

test('newsletter worker POST with empty body returns 400 (reachable)', async ({
  request,
}) => {
  const res = await request.fetch(
    'https://api.nguyennlt.com/newsletter/subscribe',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: 'https://nguyennlt.com',
      },
      data: '{}',
    },
  );
  expect([400, 502]).toContain(res.status());
  expect(res.headers()['access-control-allow-origin']).toBe(
    'https://nguyennlt.com',
  );
});
