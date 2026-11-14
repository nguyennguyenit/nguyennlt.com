import { test, expect } from '@playwright/test';

/**
 * Production smoke — runs ONLY when PLAYWRIGHT_BASE_URL points at prod.
 * CI calls this after `wrangler pages deploy` to catch regressions.
 *
 * Skipped locally because baseURL defaults to http://localhost:4321.
 */
const isProd = Boolean(process.env.PLAYWRIGHT_BASE_URL);

test.skip(!isProd, 'production-smoke runs only against live prod URL');

const pages = [
  '/',
  '/ai',
  '/seo',
  '/digital-marketing',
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

for (const path of ['/about', '/about/', '/projects', '/projects/']) {
  test(`${path} permanently redirects to the canonical homepage`, async ({ request }) => {
    const res = await request.get(path, { maxRedirects: 0 });
    expect(res.status()).toBe(301);
    const destination = new URL(res.headers().location!, 'https://nguyennlt.com');
    expect(destination.origin).toBe('https://nguyennlt.com');
    expect(destination.pathname).toBe('/');
    expect(destination.search).toBe('');
    expect(destination.hash).toBe('');

    const followed = await request.get(path);
    expect(followed.status()).toBe(200);
  });
}

test('post Markdown copy is served as noindex text/markdown with a canonical Link', async ({ request }) => {
  const res = await request.get('/ai/goclaw-la-gi.md');
  expect(res.status()).toBe(200);
  const headers = res.headers();
  expect(headers['content-type']).toContain('text/markdown');
  expect(headers['x-robots-tag']).toContain('noindex');
  expect(headers['link']).toContain('<https://nguyennlt.com/ai/goclaw-la-gi/>');
  expect(headers['link']).toContain('rel="canonical"');
});

test('robots.txt is origin-controlled, not Cloudflare-managed', async ({ request }) => {
  const res = await request.get('/robots.txt');
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(
    body,
    'Disable Cloudflare managed robots.txt / Content Signals Policy so origin Allow rules are not prepended with Disallow: / for GPTBot, ClaudeBot, and Google-Extended. Dashboard: Security Settings → Bot traffic → Set your preference to block training in robots.txt → Off. Docs: https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/',
  ).not.toContain('# BEGIN Cloudflare Managed content');
  expect(body).toMatch(/User-agent:\s*OAI-SearchBot/);
  expect(body).toMatch(/User-agent:\s*Claude-SearchBot/);
});

test('AI search crawlers are not blocked at the edge', async ({ request }) => {
  const userAgents = ['GPTBot', 'OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot'];
  for (const ua of userAgents) {
    const res = await request.get('/', { headers: { 'User-Agent': ua } });
    expect(
      res.status(),
      `${ua} received ${res.status()}. Set Security Settings → Configure AI bot policies → Allow (do not block) for Search (and Training if origin robots.txt allows GPTBot/ClaudeBot). Docs: https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/`,
    ).not.toBe(403);
  }
});

test('/blog returns 404 (V7 URL restructure)', async ({ request }) => {
  const res = await request.get('/blog', { maxRedirects: 0 });
  expect([404, 410]).toContain(res.status());
});

test('newsletter worker CORS OPTIONS preflight', async ({ request }) => {
  const res = await request.fetch('https://api.nguyennlt.com/newsletter/subscribe', {
    method: 'OPTIONS',
    headers: { Origin: 'https://nguyennlt.com' },
  });
  expect(res.status()).toBe(204);
  expect(res.headers()['access-control-allow-origin']).toBe('https://nguyennlt.com');
});

test('newsletter worker POST with empty body returns 400 (reachable)', async ({ request }) => {
  const res = await request.fetch('https://api.nguyennlt.com/newsletter/subscribe', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Origin: 'https://nguyennlt.com',
    },
    data: '{}',
  });
  expect([400, 502]).toContain(res.status());
  expect(res.headers()['access-control-allow-origin']).toBe('https://nguyennlt.com');
});
