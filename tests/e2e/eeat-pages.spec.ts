import { test, expect } from '@playwright/test';

test('/about renders with Person JSON-LD', async ({ page }) => {
  await page.goto('/about');
  await expect(page.locator('h1')).toContainText('Giới thiệu');
  const scripts = await page
    .locator('script[type="application/ld+json"]')
    .allTextContents();
  const all = scripts.join('\n');
  expect(all).toContain('"Person"');
  expect(all).toContain('Nguyễn Lê Thái Nguyên');
  expect(all).toMatch(/sameAs/);
});

test('/projects lists 3 projects with ref= query', async ({ page }) => {
  await page.goto('/projects');
  await expect(page.locator('h1')).toContainText('Projects');
  const cards = page.locator('main article');
  expect(await cards.count()).toBe(3);
  const firstLink = cards.first().locator('a').first();
  const href = await firstLink.getAttribute('href');
  expect(href).toContain('ref=nguyennlt.com');
});

test('/contact shows mailto link, no form', async ({ page }) => {
  await page.goto('/contact');
  await expect(page.getByRole('link', { name: /nguyennlt\.ncc@gmail\.com/ })).toBeVisible();
  expect(await page.locator('form:not([method="dialog"])').count()).toBe(0);
});

for (const { slug, heading } of [
  { slug: 'privacy', heading: 'Chính sách riêng tư' },
  { slug: 'terms', heading: 'Điều khoản sử dụng' },
  { slug: 'disclosure', heading: 'Công bố tiếp thị liên kết' },
]) {
  test(`/${slug} renders with Last Updated`, async ({ page }) => {
    await page.goto(`/${slug}`);
    await expect(page.locator('h1')).toContainText(heading);
    await expect(page.locator('time[datetime]').first()).toBeVisible();
    const body = await page.content();
    expect(body).toContain('không phải tư vấn pháp lý');
  });
}
