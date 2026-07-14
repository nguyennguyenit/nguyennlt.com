import { test, expect } from '@playwright/test';

const navRoutes = ['/ai', '/seo', '/digital-marketing', '/#gioi-thieu'];

const routeSequence = (page: import('@playwright/test').Page, label: string) =>
  page
    .locator(`nav[aria-label="${label}"] a`)
    .evaluateAll((links) => links.map((link) => link.getAttribute('href')));

test.describe('shared NameThatUI shell', () => {
  test('provides a sticky 56px header, routes, skip link, and footer contracts', async ({
    page,
  }) => {
    await page.goto('/');
    const header = page.getByRole('banner');
    await expect(header).toHaveCSS('position', 'sticky');
    expect(Math.round((await header.boundingBox())!.height)).toBe(56);

    expect(await routeSequence(page, 'Điều hướng chính')).toEqual(navRoutes);
    expect(await routeSequence(page, 'Điều hướng di động')).toEqual(navRoutes);
    await expect(
      page.getByRole('navigation', { name: 'Điều hướng chính' }).getByRole('link').last(),
    ).toHaveText('Giới thiệu');
    await expect(header.locator('a[href="/about"], a[href="/projects"]')).toHaveCount(0);
    await expect(header.getByRole('link', { name: 'nguyen nlt blog', exact: true })).toBeAttached();
    const navList = page.getByRole('navigation', { name: 'Điều hướng chính' }).locator('ul');
    await expect(navList).toHaveCSS('column-gap', '22px');
    const navLink = navList.getByRole('link').first();
    await expect(navLink).toHaveCSS('font-size', '13px');
    await expect(navLink).toHaveCSS('font-weight', '500');

    const search = header.locator('[data-search-trigger-variant="compact"]:visible');
    const searchChrome = search.locator('[data-control-chrome="search"]');
    const theme = header.getByLabel('Đổi giao diện sáng/tối').filter({ visible: true });
    const themeChrome = theme.locator('[data-control-chrome="theme"]');
    expect(Math.round((await search.boundingBox())!.height)).toBeGreaterThanOrEqual(44);
    expect(Math.round((await searchChrome.boundingBox())!.width)).toBe(210);
    expect(Math.round((await searchChrome.boundingBox())!.height)).toBe(34);
    await expect(searchChrome).toHaveCSS('box-shadow', 'rgba(0, 0, 0, 0.03) 0px 1px 2px 0px');
    expect(Math.round((await theme.boundingBox())!.height)).toBeGreaterThanOrEqual(44);
    expect(Math.round((await themeChrome.boundingBox())!.width)).toBe(34);
    expect(Math.round((await themeChrome.boundingBox())!.height)).toBe(34);
    await expect(themeChrome).toHaveCSS('border-radius', '8px');
    expect(Math.round((await themeChrome.locator('svg:visible').boundingBox())!.width)).toBe(14);

    for (const link of await page
      .getByRole('navigation', { name: 'Điều hướng chính' })
      .getByRole('link')
      .all()) {
      const box = await link.boundingBox();
      expect(box!.width).toBeGreaterThanOrEqual(44);
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }

    await page.keyboard.press('Tab');
    const skipLink = page.getByRole('link', { name: 'Bỏ qua điều hướng' });
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeVisible();
    await skipLink.press('Enter');
    await expect(page.locator('main#main-content')).toBeFocused();

    await search.click({ position: { x: 2, y: 2 } });
    await expect(page.locator('#search-dialog')).toHaveJSProperty('open', true);
    await page.keyboard.press('Escape');
    await theme.click({ position: { x: 2, y: 2 } });
    await expect(page.locator('html')).toHaveClass(/dark/);

    for (const href of ['/rss.xml', '/privacy', '/terms', '/disclosure']) {
      await expect(page.locator(`footer a[href="${href}"]`)).toBeAttached();
    }
    expect(await routeSequence(page, 'Điều hướng chân trang')).toEqual([
      '/rss.xml',
      '/#gioi-thieu',
      '/contact',
      'https://facebook.com/nguyennguyen.uit',
      'https://substack.com/@nguyennlt',
      'https://github.com/nguyennguyenit',
    ]);
    expect(await routeSequence(page, 'Liên kết pháp lý')).toEqual([
      '/privacy',
      '/terms',
      '/disclosure',
    ]);
    await expect(page.locator('footer a[target="_blank"]')).toHaveCount(3);
    const footerRow = page.locator('[data-footer-primary]');
    await expect(footerRow).toHaveCSS('display', 'flex');
    expect(Math.round((await footerRow.boundingBox())!.height)).toBeGreaterThanOrEqual(64);
  });

  test('root introduction anchor works from home and an article route', async ({ page }) => {
    await page.goto('/');
    await page
      .getByRole('navigation', { name: 'Điều hướng chính' })
      .getByRole('link', {
        name: 'Giới thiệu',
      })
      .click();
    await expect(page).toHaveURL(/\/#gioi-thieu$/);
    expect((await page.locator('#gioi-thieu').boundingBox())!.y).toBeGreaterThanOrEqual(56);

    await page.goto('/ai/sample-ai-trends-2026');
    await expect(
      page.getByRole('navigation', { name: 'Điều hướng chính' }).getByRole('link', {
        name: 'Giới thiệu',
      }),
    ).toHaveAttribute('href', '/#gioi-thieu');
  });

  test('fits and operates the mobile shell at 320px', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 720 });
    await page.goto('/');

    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    expect(
      (await page.locator('[data-newsletter-layout]').boundingBox())!.width,
    ).toBeLessThanOrEqual(288);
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
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    for (const link of await page
      .getByRole('navigation', { name: 'Điều hướng di động' })
      .getByRole('link')
      .all()) {
      const box = await link.boundingBox();
      expect(box!.width).toBeGreaterThanOrEqual(44);
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }
    await page.keyboard.press('Escape');
    await expect(disclosure).not.toHaveAttribute('open', '');
    await expect(summary).toBeFocused();
  });
});
