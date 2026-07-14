import { test, expect } from '@playwright/test';

test.describe('theme toggle', () => {
  test('starts light, flips every toggle, and synchronizes aria', async ({ page }) => {
    await page.goto('/preview');

    const root = page.locator('html');
    const toggle = page.getByLabel('Đổi giao diện sáng/tối');
    await expect(root).not.toHaveClass(/dark/);
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');

    await toggle.click();
    await expect(root).toHaveClass(/dark/);
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('dark');

    await toggle.click();
    await expect(root).not.toHaveClass(/dark/);
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('light');
  });

  test('keeps DOM and aria coherent when storage is unavailable', async ({ page }) => {
    await page.addInitScript(() => {
      Storage.prototype.getItem = () => {
        throw new DOMException('denied');
      };
      Storage.prototype.setItem = () => {
        throw new DOMException('denied');
      };
    });
    await page.goto('/preview');

    const root = page.locator('html');
    const toggle = page.getByLabel('Đổi giao diện sáng/tối');
    await expect(root).not.toHaveClass(/dark/);
    await toggle.click();
    await expect(root).toHaveClass(/dark/);
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  });
});
