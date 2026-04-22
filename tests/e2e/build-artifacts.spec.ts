import { test, expect } from '@playwright/test';

test('pagefind library is served', async ({ request }) => {
  const res = await request.get('/pagefind/pagefind.js');
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body.length).toBeGreaterThan(1000);
});

test('pagefind entry JSON is served', async ({ request }) => {
  const res = await request.get('/pagefind/pagefind-entry.json');
  expect(res.status()).toBe(200);
});

test('llms + pagefind coexist (regression guard)', async ({ request }) => {
  const llms = await request.get('/llms.txt');
  const pagefind = await request.get('/pagefind/pagefind.js');
  expect(llms.status()).toBe(200);
  expect(pagefind.status()).toBe(200);
});
