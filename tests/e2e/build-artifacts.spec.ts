import { test, expect } from '@playwright/test';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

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

test('removed authority routes have no HTML or generated discovery URLs', async () => {
  const dist = path.resolve(process.cwd(), 'dist');
  expect(existsSync(path.join(dist, 'about/index.html'))).toBe(false);
  expect(existsSync(path.join(dist, 'projects/index.html'))).toBe(false);

  const sitemap = readFileSync(path.join(dist, 'sitemap-0.xml'), 'utf8');
  expect(sitemap).not.toMatch(/https:\/\/nguyennlt\.com\/(?:about|projects)\/?</);

  const redirects = readFileSync(path.join(dist, '_redirects'), 'utf8');
  const rules = redirects
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => line.split(/\s+/));
  expect(rules.slice(0, 4)).toEqual([
    ['/about', '/', '301'],
    ['/about/', '/', '301'],
    ['/projects', '/', '301'],
    ['/projects/', '/', '301'],
  ]);
});
