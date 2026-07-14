import { test, expect } from '@playwright/test';

test('homepage is the canonical profile and portfolio surface', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-profile-dashboard]')).toContainText('Nguyễn Lê Thái Nguyên');
  await expect(page.locator('[data-featured-projects] [data-project-card]')).toHaveCount(4);
  const schemas = (await page.locator('script[type="application/ld+json"]').allTextContents()).join(
    '\n',
  );
  expect(schemas).toContain('"Person"');
  expect(schemas).toContain('"url":"https://nguyennlt.com/"');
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
