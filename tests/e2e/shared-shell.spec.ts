import { test, expect } from '@playwright/test';

const navRoutes = ['/ai', '/seo', '/digital-marketing', '/projects', '/about', '/contact'];

test.describe('shared NameThatUI shell', () => {
  test('provides a sticky 56px header, routes, skip link, and footer contracts', async ({
    page,
  }) => {
    await page.goto('/');
    const header = page.locator('header');
    await expect(header).toHaveCSS('position', 'sticky');
    expect(Math.round((await header.boundingBox())!.height)).toBe(56);

    for (const href of navRoutes) {
      await expect(header.locator(`a[href="${href}"]`).first()).toBeAttached();
    }

    await page.keyboard.press('Tab');
    const skipLink = page.getByRole('link', { name: 'Bỏ qua điều hướng' });
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeVisible();
    await skipLink.press('Enter');
    await expect(page.locator('main#main-content')).toBeFocused();

    for (const href of ['/rss.xml', '/privacy', '/terms', '/disclosure']) {
      await expect(page.locator(`footer a[href="${href}"]`)).toBeAttached();
    }
    await expect(page.locator('footer a[target="_blank"]')).toHaveCount(2);
  });

  test('fits and operates the mobile shell at 320px', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 720 });
    await page.goto('/');

    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    for (const control of await page
      .locator('header button:visible, header summary:visible')
      .all()) {
      const box = await control.boundingBox();
      expect(box!.width).toBeGreaterThanOrEqual(44);
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }

    const disclosure = page.locator('header details');
    const summary = disclosure.locator('summary');
    await summary.click();
    await expect(disclosure).toHaveAttribute('open', '');
    await page.keyboard.press('Escape');
    await expect(disclosure).not.toHaveAttribute('open', '');
    await expect(summary).toBeFocused();
  });
});
