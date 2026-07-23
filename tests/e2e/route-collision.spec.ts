import { test, expect } from '@playwright/test';

test('/ai resolves to pillar page (not 404)', async ({ request }) => {
  const res = await request.get('/ai');
  expect(res.status()).toBe(200);
});

test('/tags/ai is absent when its only source post is draft', async ({ request }) => {
  const res = await request.get('/tags/ai');
  expect(res.status()).toBe(404);
});

test('/blog returns 404 (URL restructure V7)', async ({ request }) => {
  const res = await request.get('/blog', { maxRedirects: 0 });
  expect([404, 301, 302]).toContain(res.status());
});

test('unknown routes render the custom not-found response', async ({ request }) => {
  const res = await request.get('/missing-launch-route', { maxRedirects: 0 });
  expect(res.status()).toBe(404);
  expect(await res.text()).toContain('Không tìm thấy trang');
});

test('/blog/ai/sample-ai-trends-2026 returns 404', async ({ request }) => {
  const res = await request.get('/blog/ai/sample-ai-trends-2026', {
    maxRedirects: 0,
  });
  expect([404, 301, 302]).toContain(res.status());
});

for (const path of ['/about', '/about/', '/projects', '/projects/']) {
  test(`${path} is absent from the local Astro preview`, async ({ request }) => {
    const res = await request.get(path, { maxRedirects: 0 });
    expect(res.status()).toBe(404);
  });
}
