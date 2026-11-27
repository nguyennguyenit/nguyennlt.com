import { test, expect } from '@playwright/test';

test.describe('Pagefind search', () => {
  const getHeaderTrigger = (page: import('@playwright/test').Page) =>
    page
      .getByRole('navigation', { name: 'Điều hướng chính' })
      .locator('[data-search-trigger-variant="compact"]');

  test('opens idempotently and restores focus to the actual opener', async ({ page }) => {
    await page.goto('/');
    const trigger = getHeaderTrigger(page);
    await trigger.click();
    await expect(page.locator('#search-input')).toBeFocused();
    await trigger.evaluate((element) => (element as HTMLButtonElement).click());
    await page.keyboard.press('ControlOrMeta+k');
    await page.keyboard.press('Escape');
    await expect(trigger).toBeFocused();

    await page.keyboard.press('ControlOrMeta+k');
    await expect(page.locator('#search-input')).toBeFocused();
  });

  test('does not index draft Vietnamese content', async ({ page }) => {
    await page.goto('/');
    await getHeaderTrigger(page).click();
    await page.locator('#search-input').fill('Xu hướng');
    await expect(page.locator('#search-results')).toHaveAttribute('data-search-state', 'ready');
    const hrefs = await page
      .locator('#search-results a')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
    expect(hrefs).not.toContain('/ai/sample-ai-trends-2026/');
    await expect(page.locator('#search-results')).not.toContainText(
      'Xu hướng AI 2026 cho marketer',
    );
  });

  test('does not expose removed profile or legacy-project pages', async ({ page }) => {
    await page.goto('/');
    await getHeaderTrigger(page).click();
    await page.locator('#search-input').fill('guvadental.com');
    await expect(page.locator('#search-results')).toHaveAttribute('data-search-state', 'empty');
    await expect(page.locator('#search-results a')).toHaveCount(0);

    await page.locator('#search-input').fill('Nguyễn Lê Thái Nguyên');
    await expect(page.locator('#search-results')).toHaveAttribute('data-search-state', 'ready');
    const hrefs = await page
      .locator('#search-results a')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
    expect(hrefs).not.toContain('/about/');
    expect(hrefs).not.toContain('/projects/');
  });

  test('indexes article bodies only and highlights hits', async ({ page }) => {
    await page.goto('/');
    await getHeaderTrigger(page).click();
    await page.locator('#search-input').fill('n8n');
    const results = page.locator('#search-results');
    await expect(results).toHaveAttribute('data-search-state', 'ready');
    const hrefs = await results
      .locator('a')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''));
    expect(hrefs).toContain('/ai/n8n-la-gi/');
    expect(hrefs.filter((href) => !/^\/[^/]+\/[^/]+\/$/.test(href))).toEqual([]);
    await expect(results).not.toContainText('<mark>');
    await expect(results).not.toContainText('ký tự để tìm');
    await expect(results.locator('mark').first()).toBeVisible();
  });

  test('closes on the first Escape and opens the top hit on Enter', async ({ page }) => {
    await page.goto('/');
    const trigger = getHeaderTrigger(page);
    const input = page.locator('#search-input');
    await trigger.click();
    await input.fill('n8n');
    await expect(page.locator('#search-results')).toHaveAttribute('data-search-state', 'ready');
    await page.keyboard.press('Escape');
    await expect(page.locator('#search-dialog')).toHaveJSProperty('open', false);

    // Enter pressed before results arrive opens the top hit once they render.
    await trigger.click();
    await input.fill('n8n');
    await input.press('Enter');
    await expect(page).toHaveURL(/\/ai\/n8n-la-gi\/$/);
  });

  test('finds unaccented đ phrases in the real index', async ({ page }) => {
    await page.goto('/');
    await getHeaderTrigger(page).click();
    const results = page.locator('#search-results');
    // `đ` is not a tone mark; Pagefind alone returns nothing for "dieu".
    await page.locator('#search-input').fill('dieu phoi');
    await expect(results).toHaveAttribute('data-search-state', 'ready');
    await expect(results.locator('a').first().locator('mark').first()).toHaveText(/^điều phối$/i);
  });

  test('renders hostile fields as text and rejects cross-origin URLs', async ({ page }) => {
    await page.route('**/pagefind/pagefind.js', (route) =>
      route.fulfill({
        contentType: 'text/javascript',
        body: `
          export async function options() {}
          export async function search() {
            return { results: [
              { data: async () => ({
                url: '/safe',
                meta: { title: '<img src=x onerror=alert(1)>' },
                excerpt: '<script>globalThis.pwned=true</script>'
              }) },
              { data: async () => ({
                url: '/safe-content',
                meta: { title: 'content' },
                content: 'content <img src=x onerror=alert(1)> <mark>no</mark> hostile'
              }) },
              { data: async () => ({
                url: 'https://evil.example/x',
                meta: { title: 'cross origin' },
                excerpt: 'must be rejected'
              }) },
              { data: async () => ({
                meta: { title: 'missing URL' },
                excerpt: 'must be rejected'
              }) }
            ] };
          }
        `,
      }),
    );
    await page.goto('/');
    await getHeaderTrigger(page).click();
    await page.locator('#search-input').fill('hostile');
    const results = page.locator('#search-results');
    await expect(results).toHaveAttribute('data-search-state', 'ready');
    await expect(results.locator('a')).toHaveCount(2);
    await expect(results.locator('a[href="/safe"]')).toHaveCount(1);
    await expect(results.locator('a[href="/safe-content"] mark')).toHaveText(['hostile']);
    await expect(results.locator('a[href="/safe-content"]')).toContainText(
      '<img src=x onerror=alert(1)> <mark>no</mark>',
    );
    await expect(results).toContainText('<img src=x onerror=alert(1)>');
    await expect(results).toContainText('<script>globalThis.pwned=true</script>');
    await expect(results.locator('img, script')).toHaveCount(0);
    await expect(results).not.toContainText('cross origin');
    await expect(results).not.toContainText('missing URL');
    expect(await page.evaluate(() => (globalThis as { pwned?: boolean }).pwned)).not.toBe(true);
  });

  test('reports load errors and resets state when closed', async ({ page }) => {
    await page.route('**/pagefind/pagefind.js', (route) => route.abort('failed'));
    await page.goto('/');
    const trigger = getHeaderTrigger(page);
    await trigger.click();
    await page.locator('#search-input').fill('failure');
    const results = page.locator('#search-results');
    await expect(results).toHaveAttribute('data-search-state', 'error');
    await expect(results).toContainText('Không tải được');
    await page.getByLabel('Đóng tìm kiếm').click();
    await expect(page.locator('#search-dialog')).not.toHaveAttribute('open', '');
    await trigger.click();
    await expect(results).toHaveAttribute('data-search-state', 'idle');
  });

  test('prevents a stale query from replacing the latest result', async ({ page }) => {
    await page.route('**/pagefind/pagefind.js', (route) =>
      route.fulfill({
        contentType: 'text/javascript',
        body: `
          export async function options() {}
          const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
          export async function search(query) {
            if (query === 'slow') await wait(400);
            return { results: [{ data: async () => ({
              url: '/' + query,
              meta: { title: query },
              excerpt: query
            }) }] };
          }
        `,
      }),
    );
    await page.goto('/');
    await getHeaderTrigger(page).click();
    const input = page.locator('#search-input');
    await input.fill('slow');
    await expect(page.locator('#search-results')).toHaveAttribute('data-search-state', 'loading');
    await input.fill('fast');
    await expect(page.locator('#search-results')).toHaveAttribute('data-search-state', 'ready');
    await expect(page.locator('#search-results')).toContainText('fast');
    await expect(page.locator('#search-results')).not.toContainText('slow');
  });
});
