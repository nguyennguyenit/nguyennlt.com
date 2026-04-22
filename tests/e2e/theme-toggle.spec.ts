import { test, expect } from '@playwright/test';

test.describe('theme toggle', () => {
  test('flips dark class and persists in localStorage', async ({ page }) => {
    await page.goto('/preview');

    const htmlDark = () => page.evaluate(() => document.documentElement.classList.contains('dark'));
    const storedTheme = () => page.evaluate(() => localStorage.getItem('theme'));

    const initialDark = await htmlDark();

    await page.click('[aria-label="Toggle theme"]');
    expect(await htmlDark()).toBe(!initialDark);
    expect(await storedTheme()).toBe(initialDark ? 'light' : 'dark');

    await page.reload();
    expect(await htmlDark()).toBe(!initialDark);
  });
});
