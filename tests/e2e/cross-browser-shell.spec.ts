import { test, expect } from '@playwright/test';

test('dialog, disclosure, theme, and overflow shell contract', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto('/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);

  const search = page.locator('[data-search-trigger-variant="compact"]:visible');
  await search.click();
  await expect(page.locator('#search-dialog')).toHaveJSProperty('open', true);
  await expect(page.locator('#search-input')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(search).toBeFocused();

  const toggle = page.locator('[data-theme-toggle]:visible');
  await toggle.click();
  await expect(page.locator('html')).toHaveClass(/dark/);

  const details = page.locator('header details');
  await details.locator('summary').click();
  await page.keyboard.press('Escape');
  await expect(details).not.toHaveAttribute('open', '');
  await expect(details.locator('summary')).toBeFocused();

  const projects = page.locator('[data-featured-projects] [data-project-card]');
  await expect(projects).toHaveCount(4);
  await expect(projects.locator('img')).toHaveCount(4);
  for (const image of await projects.locator('img').all()) {
    await expect(image).toHaveCSS('object-fit', 'cover');
  }
  await expect(projects.getByRole('link', { name: 'View Code: GoClaw' })).toHaveAttribute(
    'href',
    /^https:\/\/github\.com\/nextlevelbuilder\/goclaw\?ref=nguyennlt\.com$/,
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('article body copy uses the available mobile reading measure', async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 852 });
  await page.goto('/privacy');
  await page.evaluate(() => document.fonts.ready);

  await page.locator('[data-prose]').evaluate((prose) => {
    const paragraph = document.createElement('p');
    paragraph.dataset.wrapProbe = 'paragraph';
    paragraph.textContent =
      'Tên sản phẩm có thể khác nhau, nhưng một platform cho agent thường phải giải quyết bảy nhóm năng lực dưới đây.';

    const list = document.createElement('ul');
    const item = document.createElement('li');
    item.dataset.wrapProbe = 'list-item';
    item.textContent = paragraph.textContent;
    list.append(item);
    prose.append(paragraph, list);
  });

  const paragraph = page.locator('[data-wrap-probe="paragraph"]');

  await expect(paragraph).toHaveCSS('text-wrap', 'wrap');
  await expect(page.locator('[data-wrap-probe="list-item"]')).toHaveCSS('text-wrap', 'wrap');
  expect(
    await paragraph.evaluate((element) => {
      const measure = element.getBoundingClientRect().width;
      const range = document.createRange();
      range.selectNodeContents(element);
      const widestLine = Math.max(...Array.from(range.getClientRects(), (rect) => rect.width));
      return widestLine / measure;
    }),
  ).toBeGreaterThan(0.9);
});
