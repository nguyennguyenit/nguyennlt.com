import { test, expect } from '@playwright/test';

test('homepage renders the approved profile, projects, posts, and newsletter hierarchy', async ({
  page,
}) => {
  await page.goto('/');
  const main = page.getByRole('main');
  await expect(main.locator('[data-profile-lead]')).toHaveText('AI + SEO + Digital Marketing.');
  await expect(main.locator('[data-profile-emphasis]')).toHaveText(
    'Viết về ứng dụng AI trong Digital Marketing',
  );
  const headlineAccent = main.locator('[data-profile-emphasis-accent]');
  await expect(headlineAccent).toHaveText('Digital Marketing');
  await expect(headlineAccent).toHaveCSS('color', 'rgb(37, 99, 235)');

  const profile = page.locator('[data-profile-dashboard]');
  await expect(profile).toHaveAttribute('id', 'gioi-thieu');
  await expect(profile.getByRole('heading', { name: 'Nguyễn Lê Thái Nguyên' })).toBeVisible();
  await expect(profile).toContainText('nguyennlt');
  const introduction = profile.locator('[data-profile-introduction]');
  await expect(introduction.getByRole('heading', { name: 'Giới thiệu' })).toBeVisible();
  await expect(introduction.locator('p')).toHaveText([
    'Chào, mình là Nguyên. Một Digital Marketer thuần chủng rồi tự nhiên rẽ sang Vibe Coder lúc nào không hay.',
    'Giờ mình đang lọ mọ ứng dụng AI vào Digital Marketing và Ecommerce. Bạn có cùng đam mê thì vô chém chung.',
    'Không slogan truyền cảm hứng. Chỉ kể chuyện nghề thôi. Bạn học được gì thì học, không học được gì thì too bad, nhá!',
  ]);
  await expect(profile.getByRole('link', { name: 'Facebook' })).toHaveAttribute(
    'href',
    'https://facebook.com/nguyennguyen.uit',
  );
  await expect(profile.getByRole('link', { name: 'Email' })).toHaveAttribute(
    'href',
    'mailto:nguyennlt.ncc@gmail.com',
  );
  await expect(profile.getByRole('link', { name: 'Substack' })).toHaveAttribute(
    'href',
    'https://substack.com/@nguyennlt',
  );
  await expect(profile.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/nguyennguyenit',
  );
  const profileIconLinks = profile.locator('[data-profile-icon-link]');
  await expect(profileIconLinks).toHaveCount(4);
  expect(
    await profileIconLinks.evaluateAll((links) => links.map((link) => link.ariaLabel)),
  ).toEqual(['Facebook', 'Email', 'Substack', 'GitHub']);
  for (const [index, link] of (await profileIconLinks.all()).entries()) {
    const label = ['Facebook', 'Email', 'Substack', 'GitHub'][index]!;
    await expect(link).toHaveAttribute('title', label);
    await expect(link.locator('svg')).toHaveCount(1);
    await expect(link.locator('svg')).toHaveAttribute('aria-hidden', 'true');
    await expect(link).toHaveText('');
    const box = await link.boundingBox();
    expect(Math.round(box!.width)).toBe(44);
    expect(Math.round(box!.height)).toBe(44);
    if (label === 'Email') {
      expect(await link.getAttribute('target')).toBeNull();
      expect(await link.getAttribute('rel')).toBeNull();
    } else {
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener me');
    }
  }
  await expect(profile.getByRole('link', { name: 'Liên hệ' })).toHaveAttribute('href', '/contact');
  await expect(profile.locator('[data-profile-card] img')).toHaveAttribute(
    'src',
    '/images/profile/nguyen-nlt.webp',
  );

  for (const prohibited of [
    'Sẵn sàng nhận dự án',
    'Việt Nam ·',
    'LinkedIn',
    'Tư vấn và triển khai SEO cho website nha khoa, giáo dục và du lịch.',
    'Xây dựng hệ thống nội dung và quy trình Obsidian để duy trì 1–2 bài mỗi tuần.',
  ]) {
    await expect(profile).not.toContainText(prohibited);
  }

  const expertiseTopics = profile.locator('[data-expertise-topics]');
  await expect(
    expertiseTopics.getByRole('heading', { name: 'Chuyên môn', level: 2 }),
  ).toBeVisible();
  await expect(expertiseTopics.locator('[data-expertise-icon]')).toHaveAttribute(
    'aria-hidden',
    'true',
  );
  await expect(expertiseTopics.locator('[data-expertise-chip]')).toHaveText([
    'Facebook Ads',
    'Google Ads',
    'Tiktok Ads',
    'SEO',
    'AI & Automation',
    'Vibe Coding',
  ]);
  await expect(
    expertiseTopics.getByRole('heading', { name: 'Chủ đề chính', level: 3 }),
  ).toBeVisible();
  await expect(expertiseTopics).toContainText('Technical SEO');

  const preview = profile.locator('[data-featured-post-preview]');
  await expect(preview).toBeVisible();
  await expect(preview).toContainText(
    'Memory trong AI Agent: Vì sao Context Window không bao giờ là đủ?',
  );
  await expect(preview.getByRole('link')).toHaveAttribute(
    'href',
    '/ai/memory-trong-ai-agent-context-window',
  );
  const previewCover = preview.locator('[data-post-cover="image"] img');
  await expect(previewCover).toHaveAttribute(
    'src',
    '/images/blog/memory-trong-ai-agent-context-window/memory-vs-context-window-overview.webp',
  );
  await expect(previewCover).toHaveAttribute('alt', '');
  await expect(previewCover).toHaveAttribute('loading', 'lazy');
  await expect(previewCover).toHaveAttribute('decoding', 'async');
  await expect(previewCover).toHaveAttribute('width', '1536');
  await expect(previewCover).toHaveAttribute('height', '1024');
  await expect(previewCover).toHaveCSS('object-fit', 'cover');

  const projects = page.locator('[data-featured-projects] [data-project-card]');
  await expect(projects).toHaveCount(4);
  await expect(projects.locator('h3')).toHaveText([
    'GoClaw',
    'MultiClaude',
    'Sapo MCP',
    'Pancake MCP',
  ]);
  await expect(projects.locator('[data-project-category]')).toHaveText([
    'AI/ML',
    'AI/ML',
    'MCP',
    'MCP',
  ]);
  await expect(projects.locator('[data-project-tech]')).toHaveText([
    'Go',
    'PostgreSQL',
    'pgvector',
    'WebSocket',
    'TypeScript',
    'Node.js',
    'Claude API',
    'TypeScript',
    'MCP',
    'Sapo API',
    'TypeScript',
    'MCP',
    'Pancake API',
  ]);
  for (const [index, card] of (await projects.all()).entries()) {
    const image = card.locator('img');
    await expect(image).toHaveAttribute('src', /^\/images\/projects\/[a-z0-9-]+\.webp$/);
    await expect(image).toHaveAttribute('loading', 'lazy');
    await expect(image).toHaveAttribute('decoding', 'async');
    await expect(image).toHaveAttribute('width', /\d+/);
    await expect(image).toHaveAttribute('height', /\d+/);

    const links = card.getByRole('link');
    await expect(links).toHaveCount(1);
    const link = links.first();
    await expect(link).toHaveAccessibleName(
      `${index < 2 ? 'View Code' : 'View Project'}: ${['GoClaw', 'MultiClaude', 'Sapo MCP', 'Pancake MCP'][index]}`,
    );
    await expect(link).toHaveAttribute('href', /^https:\/\/[^?]+\?ref=nguyennlt\.com$/);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);
    await link.scrollIntoViewIfNeeded();
    const linkBox = (await link.boundingBox())!;
    expect(linkBox.height).toBeLessThanOrEqual(24);
    expect(
      await link.evaluate((element) => {
        const hitArea = getComputedStyle(element, '::after');
        return (
          element.getBoundingClientRect().height -
          parseFloat(hitArea.top) -
          parseFloat(hitArea.bottom)
        );
      }),
    ).toBeGreaterThanOrEqual(44);
    if (index === 0) {
      await link.evaluate((element) => {
        element.addEventListener(
          'click',
          (event) => {
            event.preventDefault();
            document.body.dataset.projectExpandedHit = 'true';
          },
          { once: true },
        );
      });
      await page.mouse.click(linkBox.x + linkBox.width / 2, linkBox.y - 8);
      await expect(page.locator('body')).toHaveAttribute('data-project-expanded-hit', 'true');
    }
    await expect(card.locator('h3')).toHaveCSS('font-size', '19px');
    await expect(card.locator('img')).toHaveCSS('object-fit', 'cover');
    await expect(card.locator('img')).toHaveCSS('border-radius', '10px');
    await expect(card.locator('[data-project-category]')).toHaveCSS('color', 'rgb(37, 99, 235)');
    expect(Math.round((await card.locator('[data-project-media]').boundingBox())!.height)).toBe(
      240,
    );
    expect(
      Math.round(
        parseFloat(
          await card
            .locator('[data-project-media-shell]')
            .evaluate((element) => getComputedStyle(element).paddingTop),
        ),
      ),
    ).toBe(18);
    for (const chip of await card.locator('[data-project-tech]').all()) {
      expect(Math.round((await chip.boundingBox())!.height)).toBeLessThanOrEqual(24);
      await expect(chip).toHaveCSS('border-radius', '6px');
    }
    expect(
      Math.round(
        parseFloat(
          await card
            .locator('[data-project-content]')
            .evaluate((element) => getComputedStyle(element).paddingLeft),
        ),
      ),
    ).toBe(26);
  }
  for (const card of await projects.all()) {
    expect(await card.evaluate((element) => element.scrollHeight <= element.clientHeight + 1)).toBe(
      true,
    );
  }
  await expect(page.locator('[data-projects-heading-icon] rect')).toHaveCount(2);

  const cards = page.locator('[data-home-grid] [data-post-card]');
  await expect(cards).toHaveCount(6);
  await expect(cards.nth(0)).toContainText(
    'Memory trong AI Agent: Vì sao Context Window không bao giờ là đủ?',
  );
  await expect(cards.nth(1)).toContainText(
    'Agent Loop là gì? Giải phẫu vòng đời của một AI Agent chạy thật',
  );
  await expect(cards.nth(2)).toContainText(
    'Harness Engineering là gì? Lớp kỹ thuật biến một LLM thành AI Agent thực sự',
  );
  await expect(cards.nth(3)).toContainText(
    'AI Agent khác Chatbot ở điểm nào? Khi AI bắt đầu có Tool, Memory và quyền hành động',
  );
  await expect(cards.nth(4)).toContainText('GoClaw là gì? Nhìn AI Agent từ góc độ Platform Engineering');
  await expect(cards.nth(5)).toContainText('Vì sao AI Agent cần một platform, không chỉ một prompt?');
  const cardCover = cards.nth(0).locator('[data-post-cover="image"] img');
  await expect(cardCover).toHaveAttribute(
    'src',
    '/images/blog/memory-trong-ai-agent-context-window/memory-vs-context-window-overview.webp',
  );
  await expect(cardCover).toHaveAttribute('alt', '');
  await expect(cardCover).toHaveAttribute('loading', 'lazy');
  await expect(cardCover).toHaveCSS('object-fit', 'contain');
  await expect(cards.locator('[data-post-cover="fallback"]')).toHaveCount(0);
  await expect(page.locator('[data-empty-posts]')).toHaveCount(0);
  await expect(page.locator('[data-filter-group]')).toBeVisible();

  const order = await page.evaluate(() => {
    const profile = document.querySelector('[data-profile-dashboard]');
    const projects = document.querySelector('[data-featured-projects]');
    const grid = document.querySelector('[data-home-grid]');
    const newsletter = document.querySelector('[data-newsletter-slot]');
    return Boolean(
      profile &&
      projects &&
      grid &&
      newsletter &&
      profile.compareDocumentPosition(projects) & Node.DOCUMENT_POSITION_FOLLOWING &&
      projects.compareDocumentPosition(grid) & Node.DOCUMENT_POSITION_FOLLOWING &&
      grid.compareDocumentPosition(newsletter) & Node.DOCUMENT_POSITION_FOLLOWING,
    );
  });
  expect(order).toBe(true);
  await expect(page.locator('[data-newsletter-form]')).toBeVisible();

  const newsletterBand = page.locator('[data-newsletter-band]');
  const footerNewsletter = newsletterBand.locator('[data-newsletter-variant="footer"]');
  await expect(footerNewsletter).toBeVisible();
  await expect(footerNewsletter.getByRole('heading')).toHaveText('Đăng ký nhận bản tin.');
  await expect(footerNewsletter.locator('[data-newsletter-layout]')).toHaveCSS(
    'grid-template-columns',
    /.+ .+/,
  );
  const formShell = footerNewsletter.locator('[data-newsletter-form-shell]');
  expect(Math.round((await formShell.boundingBox())!.height)).toBe(54);
  await expect(formShell).toHaveCSS('border-radius', '14px');
  const submit = footerNewsletter.getByRole('button', { name: 'Đăng ký' });
  expect(Math.round((await submit.boundingBox())!.height)).toBeGreaterThanOrEqual(44);
  expect(
    Math.round((await submit.locator('[data-newsletter-button-chrome]').boundingBox())!.height),
  ).toBe(40);
  await expect(footerNewsletter.locator('[data-newsletter-assurance]')).toHaveText(
    'Không spam · Hủy đăng ký 1 click',
  );
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(3);
});

test('header search remains the shared singleton dialog', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#search-dialog')).toHaveCount(1);
  await expect(page.locator('[data-search-trigger-variant="hero"]')).toHaveCount(0);
  await page.locator('[data-search-trigger-variant="compact"]:visible').click();
  await expect(page.locator('#search-dialog')).toHaveJSProperty('open', true);
  await expect(page.locator('#search-input')).toBeFocused();
});

test('article covers remain contained across responsive light and dark layouts', async ({
  page,
}) => {
  for (const width of [320, 768, 1280]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const theme of ['light', 'dark'] as const) {
      await page.goto('/');
      await page.evaluate((value) => {
        localStorage.setItem('theme', value);
        document.documentElement.classList.toggle('dark', value === 'dark');
      }, theme);

      const layout = await page.evaluate(() => {
        const featured = document.querySelector('[data-featured-post-preview]');
        const featuredCover = featured?.querySelector('[data-post-cover="image"]');
        const featuredImage = featuredCover?.querySelector('img');
        const card = document.querySelector('[data-home-grid] [data-post-card]');
        const cardCover = card?.querySelector('[data-post-cover="image"]');
        const contained = (child: Element | null | undefined, parent: Element | null) => {
          if (!child || !parent) return false;
          const childBox = child.getBoundingClientRect();
          const parentBox = parent.getBoundingClientRect();
          return childBox.left >= parentBox.left && childBox.right <= parentBox.right;
        };
        return {
          horizontalOverflow: document.body.scrollWidth > document.documentElement.clientWidth,
          featuredContained: contained(featuredCover, featured),
          cardContained: contained(cardCover, card),
          featuredSafeAreaVisible:
            featuredImage instanceof HTMLImageElement && featuredCover
              ? (() => {
                  const box = featuredCover.getBoundingClientRect();
                  const containerAspect = box.width / box.height;
                  const imageAspect = featuredImage.naturalWidth / featuredImage.naturalHeight;
                  const verticalCrop = Math.max(0, (1 - imageAspect / containerAspect) / 2);
                  return verticalCrop <= 0.08 && 1 - verticalCrop >= 0.92;
                })()
              : false,
          theme: document.documentElement.classList.contains('dark') ? 'dark' : 'light',
        };
      });

      expect(layout).toEqual({
        horizontalOverflow: false,
        featuredContained: true,
        cardContained: true,
        featuredSafeAreaVisible: true,
        theme,
      });
    }
  }
});
