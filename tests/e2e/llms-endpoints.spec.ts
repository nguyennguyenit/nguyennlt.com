import { test, expect } from '@playwright/test';

test('/llms.txt is served and lists posts', async ({ request }) => {
  const res = await request.get('/llms.txt');
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body).toContain('# Nguyễn NLT');
  expect(body).toContain('## Categories');
  expect(body).toContain('## Posts');
  expect(body).toContain('/ai/sample-ai-trends-2026');
});

test('/llms-full.txt is served and includes post body', async ({ request }) => {
  const res = await request.get('/llms-full.txt');
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body).toContain('Xu hướng AI 2026 cho marketer');
  expect(body).toContain('Tiếng Việt có dấu');
});

test('/indexnow-key.txt is present (32-hex key)', async ({ request }) => {
  const res = await request.get('/indexnow-key.txt');
  expect(res.status()).toBe(200);
  const key = (await res.text()).trim();
  expect(key).toMatch(/^[a-f0-9]{32}$/);
});

test('/og/<slug>.png returns PNG', async ({ request }) => {
  const res = await request.get('/og/sample-ai-trends-2026.png');
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('image/png');
  const buf = await res.body();
  expect(buf.length).toBeGreaterThan(10_000);
});
