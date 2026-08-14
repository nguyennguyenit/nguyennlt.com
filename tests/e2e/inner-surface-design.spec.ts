import { test, expect, type Page } from '@playwright/test';

const resolveColor = (page: Page, token: string) =>
  page.evaluate((name) => {
    const probe = document.createElement('span');
    probe.style.color = `var(${name})`;
    document.body.append(probe);
    const color = getComputedStyle(probe).color;
    probe.remove();
    return color;
  }, token);

test('legal prose keeps a 680px centered sans reading measure', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/privacy');

  const prose = page.locator('[data-prose]');
  const proseBox = await prose.boundingBox();
  const proseMax = await page.evaluate(() => {
    const probe = document.createElement('div');
    probe.style.width = 'var(--container-prose)';
    document.body.append(probe);
    const width = probe.getBoundingClientRect().width;
    probe.remove();
    return width;
  });
  expect(proseBox).not.toBeNull();
  expect(proseBox!.width).toBeLessThanOrEqual(proseMax);
  expect(proseBox!.width).toBeGreaterThan(600);
  expect(
    Math.abs(proseBox!.x + proseBox!.width / 2 - page.viewportSize()!.width / 2),
  ).toBeLessThanOrEqual(1);
  const bodyFont = await page
    .locator('body')
    .evaluate((element) => getComputedStyle(element).fontFamily);
  await expect(prose.locator('p').first()).toHaveCSS('font-family', bodyFont);
});

test('prose headings reserve sticky-header space for fragment navigation', async ({ page }) => {
  await page.goto('/privacy');
  const margin = await page.locator('[data-prose]').evaluate((prose) => {
    const heading = document.createElement('h2');
    heading.id = 'anchor-probe';
    heading.textContent = 'Anchor probe';
    const spacer = document.createElement('div');
    spacer.style.height = '100vh';
    prose.append(heading, spacer);
    return parseFloat(getComputedStyle(heading).scrollMarginTop);
  });
  const headerHeight = (await page.locator('body > header').boundingBox())!.height;
  expect(margin).toBeGreaterThanOrEqual(headerHeight);
  await page.locator('#anchor-probe').evaluate((heading) => heading.scrollIntoView());
  const headingBox = await page.locator('#anchor-probe').boundingBox();
  expect(headingBox).not.toBeNull();
  expect(headingBox!.y).toBeGreaterThanOrEqual(headerHeight);
});

test('pillar, project, and legal surfaces use the shared sans and card system', async ({
  page,
}) => {
  await page.goto('/ai');
  const bodyFont = await page
    .locator('body')
    .evaluate((element) => getComputedStyle(element).fontFamily);
  await expect(page.locator('[data-pillar-hero] p').first()).toHaveCSS('font-family', bodyFont);

  await page.goto('/');
  const project = page.locator('[data-project-card]').first();
  await expect(project).toHaveCSS('background-color', await resolveColor(page, '--color-card'));
  await expect(project.locator('p')).toHaveCSS('font-family', bodyFont);

  await page.goto('/privacy');
  await expect(page.locator('[data-prose] p').first()).toHaveCSS('font-family', bodyFont);
});

test('representative inner cards remain legible in settled dark mode', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Đổi giao diện sáng/tối').filter({ visible: true }).click();
  const project = page.locator('[data-project-card]').first();
  await expect
    .poll(() => project.evaluate((element) => getComputedStyle(element).backgroundColor))
    .toBe(await resolveColor(page, '--color-card'));
  await expect(project).toHaveCSS(
    'border-color',
    await resolveColor(page, '--color-border-strong'),
  );
  await expect(project.locator('h3')).toHaveCSS('color', await resolveColor(page, '--color-ink'));

  await page.goto('/privacy');
  const border = await resolveColor(page, '--color-border-strong');
  const muted = await resolveColor(page, '--color-muted');
  await expect(page.locator('[data-prose] hr').first()).toHaveCSS('border-color', border);
  expect(
    await page
      .locator('[data-prose] li')
      .first()
      .evaluate((element) => getComputedStyle(element, '::marker').color),
  ).toBe(muted);
});

test('preview exercises nested TOC links with standalone touch targets', async ({ page }) => {
  await page.goto('/preview');
  const toc = page.getByRole('navigation', { name: 'Mục lục' });
  const buttonsLink = toc.getByRole('link', { name: 'Buttons' });
  const tagsLink = toc.getByRole('link', { name: 'Tags' });

  await expect(buttonsLink).toHaveAttribute('href', '#buttons');
  await expect(tagsLink).toHaveAttribute('href', '#tags');
  expect((await buttonsLink.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  expect((await tagsLink.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await tagsLink.click();
  await expect(page).toHaveURL(/#tags$/);
});

test('framed Tóm tắt ngắn box uses a rounded accent panel, not a quote bar', async ({ page }) => {
  await page.goto('/privacy');
  const box = await page.locator('[data-prose]').evaluate((prose) => {
    const aside = document.createElement('aside');
    aside.setAttribute('data-quick-summary', '');
    aside.innerHTML = '<p><strong>Tóm tắt ngắn:</strong> Probe.</p>';
    prose.prepend(aside);
    const styles = getComputedStyle(aside);
    return {
      radius: styles.borderRadius,
      borderWidth: styles.borderWidth,
      fontStyle: styles.fontStyle,
      background: styles.backgroundColor,
      color: styles.color,
    };
  });

  expect(box.radius).toBe('20px');
  expect(box.borderWidth).toBe('1px');
  expect(box.fontStyle).toBe('normal');
  expect(box.background).not.toBe('rgba(0, 0, 0, 0)');
  expect(box.color).not.toBe('rgba(0, 0, 0, 0)');
});

test('newsletter fields and submit action meet the standalone touch target contract', async ({
  page,
}) => {
  await page.goto('/newsletter');
  const form = page.locator('[data-newsletter-form]');
  const inputBox = await form.getByRole('textbox', { name: 'Email' }).boundingBox();
  const buttonBox = await form.getByRole('button', { name: 'Đăng ký' }).boundingBox();

  expect(inputBox).not.toBeNull();
  expect(buttonBox).not.toBeNull();
  expect(inputBox!.height).toBeGreaterThanOrEqual(44);
  expect(buttonBox!.height).toBeGreaterThanOrEqual(44);
});
