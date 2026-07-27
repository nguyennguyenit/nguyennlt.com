import { test, expect } from '@playwright/test';

test('draft blog fixtures are not rendered as public posts', async ({ request }) => {
  const response = await request.get('/ai/sample-ai-trends-2026', {
    maxRedirects: 0,
  });
  expect(response.status()).toBe(404);
});
