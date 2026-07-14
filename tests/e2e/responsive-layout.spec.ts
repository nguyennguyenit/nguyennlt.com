import { test, expect } from '@playwright/test';

for (const [width, columns] of [
  [320, 1],
  [768, 2],
  [1280, 3],
] as const) {
  test(`homepage uses ${columns} column(s) at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const grid = page.locator('[data-post-grid]');
    const template = await grid.evaluate(
      (element) => getComputedStyle(element).gridTemplateColumns,
    );
    expect(template.split(' ').length).toBe(columns);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await expect(page.locator('[data-post-card]')).toHaveCount(3);
  });
}

for (const [width, profileColumns, projectColumns] of [
  [320, 1, 1],
  [768, 1, 1],
  [1280, 2, 2],
] as const) {
  for (const theme of ['light', 'dark'] as const) {
    test(`homepage profile/projects use ${profileColumns}/${projectColumns} columns at ${width}px in ${theme}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 1000 });
      await page.addInitScript((storedTheme) => localStorage.setItem('theme', storedTheme), theme);
      await page.goto('/');

      const profile = page.locator('[data-profile-layout]');
      const profileCard = page.locator('[data-profile-card]');
      const lowerDashboard = page.locator('[data-profile-lower]');
      const projects = page.locator('[data-project-grid]');
      const countColumns = async (locator: typeof profile) =>
        locator.evaluate(
          (element) => getComputedStyle(element).gridTemplateColumns.split(' ').length,
        );

      expect(await countColumns(profile)).toBe(profileColumns);
      expect(await countColumns(lowerDashboard)).toBe(width >= 768 ? 2 : 1);
      expect(await countColumns(projects)).toBe(projectColumns);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      await expect(page.locator('html')).toHaveClass(theme === 'dark' ? /dark/ : /^(?!.*dark)/);

      const cardBox = (await profileCard.boundingBox())!;
      expect(cardBox.x).toBeGreaterThanOrEqual(-1);
      expect(cardBox.x + cardBox.width).toBeLessThanOrEqual(width + 1);
      if (width === 768) {
        expect(cardBox.width).toBeLessThanOrEqual(360);
        expect(Math.abs(cardBox.x - (width - cardBox.width) / 2)).toBeLessThanOrEqual(1);
      }

      for (const image of await page.locator('[data-project-card] img').all()) {
        await expect(image).toHaveCSS('object-fit', 'cover');
        await image.scrollIntoViewIfNeeded();
        await expect
          .poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth))
          .toBeGreaterThan(0);
      }

      for (const card of await page.locator('[data-project-card]').all()) {
        const cardBox = (await card.boundingBox())!;
        for (const child of await card
          .locator('[data-project-media], [data-project-content], img, li, a')
          .all()) {
          const box = await child.boundingBox();
          if (!box) continue;
          expect(box.x).toBeGreaterThanOrEqual(cardBox.x - 1);
          expect(box.x + box.width).toBeLessThanOrEqual(cardBox.x + cardBox.width + 1);
          expect(box.width).toBeGreaterThan(0);
        }

        const columns = await card.evaluate(
          (element) => getComputedStyle(element).gridTemplateColumns,
        );
        expect(columns.split(' ').length).toBe(width >= 768 ? 2 : 1);
      }
    });
  }
}

test('homepage keeps a content-safe stack at the 640px reflow proxy', async ({ page }) => {
  await page.setViewportSize({ width: 640, height: 1000 });
  await page.goto('/');

  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(640);
  expect(
    await page
      .locator('[data-project-grid]')
      .evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(' ').length),
  ).toBe(1);
  for (const card of await page.locator('[data-project-card]').all()) {
    expect(
      await card.evaluate(
        (element) => getComputedStyle(element).gridTemplateColumns.split(' ').length,
      ),
    ).toBe(1);
    expect(
      await card.getByRole('link').evaluate((element) => {
        const hitArea = getComputedStyle(element, '::after');
        return (
          element.getBoundingClientRect().height -
          parseFloat(hitArea.top) -
          parseFloat(hitArea.bottom)
        );
      }),
    ).toBeGreaterThanOrEqual(44);
  }
});

for (const route of ['/ai/sample-ai-trends-2026', '/ai', '/contact', '/privacy']) {
  for (const width of [320, 768, 1280]) {
    for (const theme of ['light', 'dark'] as const) {
      test(`${route} has no horizontal overflow at ${width}px in ${theme}`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.addInitScript((storedTheme) => {
          localStorage.setItem('theme', storedTheme);
        }, theme);
        await page.goto(route);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
        await expect(page.locator('html')).toHaveClass(theme === 'dark' ? /dark/ : /^(?!.*dark)/);
        await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toBeVisible();
      });
    }
  }
}
