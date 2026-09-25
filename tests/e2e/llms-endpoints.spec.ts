import { test, expect } from '@playwright/test';

test('/llms.txt is served without draft fixtures', async ({ request }) => {
  const res = await request.get('/llms.txt');
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body).toContain('# nguyennlt');
  expect(body).toContain('## Categories');
  expect(body).toContain('## Posts');
  expect(body).toContain('https://nguyennlt.com/ai/');
  expect(body).toContain('https://nguyennlt.com/seo/');
  expect(body).toContain('https://nguyennlt.com/digital-marketing/');
  expect(body).toContain('https://nguyennlt.com/ai/multi-agent-orchestration-la-gi/');
  expect(body).toContain('https://nguyennlt.com/ai/harness-engineering-la-gi/');
  expect(body).toContain('https://nguyennlt.com/ai/memory-trong-ai-agent-context-window/');
  expect(body).toContain('https://nguyennlt.com/ai/rag-co-du-cho-ai-agent/');
  expect(body).not.toContain('(https://nguyennlt.com/ai)');
  expect(body).not.toContain('/ai/sample-ai-trends-2026');
});

test('/llms-full.txt is served without draft fixture bodies', async ({ request }) => {
  const res = await request.get('/llms-full.txt');
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body).toContain('# nguyennlt');
  expect(body).not.toContain('Xu hướng AI 2026 cho marketer');
  expect(body).not.toContain('Không dùng khi deploy');
});

test('/indexnow-key.txt is present (32-hex key)', async ({ request }) => {
  const res = await request.get('/indexnow-key.txt');
  expect(res.status()).toBe(200);
  const key = (await res.text()).trim();
  expect(key).toMatch(/^[a-f0-9]{32}$/);
});

test('/og/<slug>.png is absent for a draft fixture', async ({ request }) => {
  const res = await request.get('/og/sample-ai-trends-2026.png');
  expect(res.status()).toBe(404);
});
