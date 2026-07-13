import { test, expect, type Page } from '@playwright/test';

const themeTokens = (page: Page) =>
  page.evaluate(() => {
    const probe = document.createElement('span');
    document.body.append(probe);
    const resolveColor = (token: string) => {
      probe.style.color = `var(${token})`;
      return getComputedStyle(probe).color;
    };
    const result = {
      accent: resolveColor('--color-accent'),
      background: resolveColor('--color-bg'),
      border: resolveColor('--color-border'),
      borderStrong: resolveColor('--color-border-strong'),
      card: resolveColor('--color-card'),
      chip: resolveColor('--color-chip'),
      chipBorder: resolveColor('--color-chip-border'),
      dot: resolveColor('--color-dot'),
      faint: resolveColor('--color-faint'),
      header: resolveColor('--color-header'),
      hoverBorder: resolveColor('--color-hover-border'),
      ink: resolveColor('--color-ink'),
      keyboard: resolveColor('--color-kbd'),
      marketingFrom: resolveColor('--gradient-marketing-from'),
      marketingTo: resolveColor('--gradient-marketing-to'),
      muted: resolveColor('--color-muted'),
      overlay: resolveColor('--color-overlay'),
      seoFrom: resolveColor('--gradient-seo-from'),
      seoTo: resolveColor('--gradient-seo-to'),
      surface: resolveColor('--color-surface'),
      aiFrom: resolveColor('--gradient-ai-from'),
      aiTo: resolveColor('--gradient-ai-to'),
    };
    probe.remove();
    return result;
  });

test.describe('NameThatUI design foundation', () => {
  test('first visit stays light even when the OS prefers dark', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/preview');

    await expect(page.locator('html')).not.toHaveClass(/dark/);
    await expect(page.getByLabel('Toggle theme')).toHaveAttribute('aria-pressed', 'false');
  });

  test('stored light and invalid storage stay light under a dark OS', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.addInitScript(() => localStorage.setItem('theme', 'light'));
    await page.goto('/preview');
    await expect(page.locator('html')).not.toHaveClass(/dark/);

    await page.evaluate(() => localStorage.setItem('theme', 'invalid'));
    await page.reload();
    await expect(page.locator('html')).not.toHaveClass(/dark/);
  });

  test('places the shared bootstrap in head before body markup', async ({ request }) => {
    const response = await request.get('/');
    const html = await response.text();
    const bootstrap = html.indexOf("localStorage.getItem('theme')");
    const headEnd = html.indexOf('</head>');
    const body = html.indexOf('<body');

    expect(bootstrap).toBeGreaterThan(-1);
    expect(bootstrap).toBeLessThan(headEnd);
    expect(headEnd).toBeLessThan(body);
  });

  test('computes the approved palette in both themes', async ({ page }) => {
    await page.goto('/preview');
    expect(await themeTokens(page)).toEqual({
      accent: 'rgb(37, 99, 235)',
      background: 'rgb(250, 250, 250)',
      border: 'rgb(236, 236, 234)',
      borderStrong: 'rgb(229, 229, 227)',
      card: 'rgb(255, 255, 255)',
      chip: 'rgb(255, 255, 255)',
      chipBorder: 'rgb(229, 229, 227)',
      dot: 'rgba(17, 17, 17, 0.07)',
      faint: 'rgb(156, 160, 168)',
      header: 'rgba(250, 250, 250, 0.9)',
      hoverBorder: 'rgb(213, 213, 211)',
      ink: 'rgb(17, 17, 17)',
      keyboard: 'rgb(244, 244, 242)',
      marketingFrom: 'rgb(252, 231, 243)',
      marketingTo: 'rgb(255, 241, 242)',
      muted: 'rgb(107, 107, 112)',
      overlay: 'rgba(17, 17, 17, 0.48)',
      seoFrom: 'rgb(209, 250, 229)',
      seoTo: 'rgb(236, 253, 245)',
      surface: 'rgb(255, 255, 255)',
      aiFrom: 'rgb(219, 234, 254)',
      aiTo: 'rgb(239, 246, 255)',
    });

    await page.getByLabel('Toggle theme').click();
    expect(await themeTokens(page)).toEqual({
      accent: 'rgb(76, 141, 255)',
      background: 'rgb(14, 14, 16)',
      border: 'rgb(34, 34, 38)',
      borderStrong: 'rgb(42, 42, 46)',
      card: 'rgb(23, 23, 26)',
      chip: 'rgb(35, 35, 39)',
      chipBorder: 'rgb(51, 51, 56)',
      dot: 'rgba(255, 255, 255, 0.06)',
      faint: 'rgb(110, 110, 118)',
      header: 'rgba(14, 14, 16, 0.9)',
      hoverBorder: 'rgb(58, 58, 64)',
      ink: 'rgb(242, 242, 243)',
      keyboard: 'rgb(35, 35, 39)',
      marketingFrom: 'rgb(59, 23, 43)',
      marketingTo: 'rgb(37, 21, 29)',
      muted: 'rgb(154, 154, 158)',
      overlay: 'rgba(0, 0, 0, 0.64)',
      seoFrom: 'rgb(5, 46, 43)',
      seoTo: 'rgb(16, 33, 30)',
      surface: 'rgb(23, 23, 26)',
      aiFrom: 'rgb(23, 37, 84)',
      aiTo: 'rgb(17, 24, 39)',
    });
  });

  test('exposes the approved geometry, motion, and depth tokens', async ({ page }) => {
    await page.goto('/preview');
    const tokens = await page.evaluate(() => {
      const style = getComputedStyle(document.documentElement);
      const read = (name: string) => style.getPropertyValue(name).trim();
      return {
        controlDuration: read('--duration-control'),
        dialogShadow: read('--shadow-dialog'),
        easing: read('--ease-out-quart'),
        gridGap: read('--grid-gap'),
        headerHeight: read('--header-height'),
        heroWidth: read('--container-hero'),
        pill: read('--radius-pill'),
        proseWidth: read('--container-prose'),
        radiusLarge: read('--radius-lg'),
        radiusMedium: read('--radius-md'),
        radiusSmall: read('--radius-sm'),
        radiusExtraLarge: read('--radius-xl'),
        radiusExtraSmall: read('--radius-xs'),
        searchWidth: read('--container-search'),
        shellWidth: read('--container-shell'),
        spacingLarge: read('--spacing-24'),
        themeDuration: read('--duration-theme'),
        tileHeight: read('--tile-height'),
      };
    });

    expect(tokens).toEqual({
      controlDuration: '.12s',
      dialogShadow: '0 24px 64px #11111129',
      easing: 'cubic-bezier(.25, 1, .5, 1)',
      gridGap: '1.75rem',
      headerHeight: '3.5rem',
      heroWidth: '45rem',
      pill: '999px',
      proseWidth: '42.5rem',
      radiusLarge: '12px',
      radiusMedium: '8px',
      radiusSmall: '6px',
      radiusExtraLarge: '14px',
      radiusExtraSmall: '5px',
      searchWidth: '35rem',
      shellWidth: '77.5rem',
      spacingLarge: '6rem',
      themeDuration: '.2s',
      tileHeight: '11.875rem',
    });

    await page.getByLabel('Toggle theme').click();
    expect(
      await page.evaluate(() =>
        getComputedStyle(document.documentElement).getPropertyValue('--shadow-dialog').trim(),
      ),
    ).toBe('0 24px 64px #0000007a');
  });

  test('uses deterministic local typography and accessible controls', async ({ page }) => {
    const remoteFontRequests: string[] = [];
    page.on('request', (request) => {
      if (/fonts\.(googleapis|gstatic)\.com/.test(request.url())) {
        remoteFontRequests.push(request.url());
      }
    });
    await page.goto('/preview');
    const body = page.locator('body');
    const heading = page.getByRole('heading', { level: 1 });
    const sectionHeading = page.getByRole('heading', { name: 'Buttons' });
    const primaryButton = page.getByRole('button', { name: 'Primary' });
    const toggle = page.getByLabel('Toggle theme');

    await expect(body).toHaveCSS('font-family', /Be Vietnam Pro/);
    await expect(body).toHaveCSS('font-weight', '400');
    await expect(heading).toHaveCSS('font-family', /Be Vietnam Pro/);
    await expect(heading).toHaveCSS('font-weight', '700');
    await expect(sectionHeading).toHaveCSS('font-weight', '700');
    await expect(primaryButton).toHaveCSS('font-weight', '700');
    await expect(toggle).toHaveCSS('min-width', '44px');
    await expect(toggle).toHaveCSS('min-height', '44px');
    expect(remoteFontRequests).toEqual([]);

    await toggle.focus();
    await expect(toggle).toHaveCSS('outline-width', '2px');
    await expect(toggle).toHaveCSS('outline-color', 'rgb(37, 99, 235)');
  });

  test('collapses nonessential motion for reduced-motion users', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/preview');
    const duration = await page
      .getByLabel('Toggle theme')
      .evaluate((element) => parseFloat(getComputedStyle(element).transitionDuration));
    expect(duration).toBeLessThanOrEqual(0.00001);
  });
});
