import { test, expect } from '@playwright/test';

test.describe('newsletter signup', () => {
  test('happy path: valid email → success message', async ({ page }) => {
    await page.route('**/newsletter/subscribe', (route) =>
      route.fulfill({
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
        body: JSON.stringify({ ok: true }),
      }),
    );

    await page.goto('/newsletter');
    await page.getByPlaceholder(/email@/).fill('test@example.com');
    await page.getByRole('button', { name: /Đăng ký/ }).click();

    await expect(page.locator('[data-newsletter-status]').first()).toContainText(
      /Kiểm tra email/,
    );
  });

  test('honeypot: fills hidden field → still shows success (silent bot handling)', async ({
    page,
  }) => {
    await page.route('**/newsletter/subscribe', (route) =>
      route.fulfill({
        status: 200,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ok: true, bot: true }),
      }),
    );

    await page.goto('/newsletter');
    await page.getByPlaceholder(/email@/).fill('bot@example.com');
    // fill hidden honeypot via JS
    await page.evaluate(() => {
      const el = document.querySelector('input[name="website"]');
      if (el instanceof HTMLInputElement) el.value = 'http://evil.com';
    });
    await page.getByRole('button', { name: /Đăng ký/ }).click();
    await expect(page.locator('[data-newsletter-status]').first()).not.toContainText(
      /lỗi/i,
    );
  });

  test('network error → user-facing error message', async ({ page }) => {
    await page.route('**/newsletter/subscribe', (route) => route.abort('failed'));
    await page.goto('/newsletter');
    await page.getByPlaceholder(/email@/).fill('test@example.com');
    await page.getByRole('button', { name: /Đăng ký/ }).click();
    await expect(page.locator('[data-newsletter-status]').first()).toContainText(
      /Không kết nối/,
    );
  });
});
