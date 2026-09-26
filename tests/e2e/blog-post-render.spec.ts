import { test, expect } from '@playwright/test';

const publishedArticlePath = '/ai/vi-sao-ai-agent-can-platform-thay-vi-prompt';

test('draft blog fixtures are not rendered as public posts', async ({ request }) => {
  const response = await request.get('/ai/sample-ai-trends-2026', {
    maxRedirects: 0,
  });
  expect(response.status()).toBe(404);
});

test('published GoClaw article renders its metadata and editorial images', async ({ page }) => {
  const response = await page.goto('/ai/goclaw-la-gi');
  expect(response?.status()).toBe(200);

  const title = page.getByRole('heading', {
    level: 1,
    name: 'GoClaw là gì? Nhìn AI Agent từ góc độ Platform Engineering',
  });
  await expect(title).toBeVisible();
  await expect(page.locator('[data-article-title]')).toHaveCSS('text-wrap', 'wrap');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://nguyennlt.com/ai/goclaw-la-gi/',
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    'https://nguyennlt.com/images/blog/goclaw-la-gi/goclaw-platform-engineering-hero.webp',
  );

  const hero = page.getByRole('img', { name: /GoClaw execution runtime/ });
  await expect(hero).toBeVisible();
  await expect
    .poll(() => hero.evaluate((element: HTMLImageElement) => element.naturalWidth))
    .toBe(1536);

  const caption = page.locator('[data-image-caption]').first();
  await expect(caption).toHaveText(
    'GoClaw nên được nhìn như một execution gateway nằm trong hệ thống platform lớn hơn, không phải toàn bộ platform.',
  );
  await expect(caption).toHaveCSS('font-style', 'italic');
  await expect(caption).toHaveCSS('text-align', 'center');
  await expect(caption).toHaveCSS('font-size', '14px');
  await expect(page.locator('[data-image-caption]')).toHaveCount(9);
  await expect(page.locator('[data-image-caption]', { hasText: /Lưu ý minh bạch/ })).toHaveCount(0);

  const imageBox = await hero.boundingBox();
  const captionBox = await caption.boundingBox();
  expect(imageBox).not.toBeNull();
  expect(captionBox).not.toBeNull();
  expect(captionBox!.y - (imageBox!.y + imageBox!.height)).toBeGreaterThanOrEqual(0);
  expect(captionBox!.y - (imageBox!.y + imageBox!.height)).toBeLessThan(12);
  expect(
    Math.abs(captionBox!.x + captionBox!.width / 2 - (imageBox!.x + imageBox!.width / 2)),
  ).toBeLessThan(4);

  await expect(page.getByRole('img', { name: /version-pinning|ĐÚNG REPO/i })).toHaveCount(0);
  await expect(page.getByRole('navigation', { name: 'Mục lục' })).toBeVisible();
  const goclawLead = page.locator('[data-prose] blockquote').filter({ hasText: 'Trả lời nhanh:' });
  await expect(goclawLead).toBeVisible();
  await expect(page.locator('[data-prose] > *').first()).toHaveJSProperty('tagName', 'BLOCKQUOTE');
  await expect(page.getByRole('heading', { name: /Trả lời nhanh/ })).toHaveCount(0);
  await expect(page.locator('[data-prose]')).toContainText('Khi mình đọc tài liệu GoClaw');
  await expect(page.locator('[data-prose]')).toContainText(
    'Mình nhìn GoClaw bằng góc Platform Engineering',
  );
});

test('published AI Agent vs chatbot article renders its metadata and editorial images', async ({
  page,
}) => {
  const response = await page.goto('/ai/ai-agent-khac-chatbot-o-diem-nao');
  expect(response?.status()).toBe(200);

  await expect(
    page.getByRole('heading', {
      level: 1,
      name: 'AI Agent khác Chatbot ở điểm nào? Khi AI bắt đầu có Tool, Memory và quyền hành động',
    }),
  ).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://nguyennlt.com/ai/ai-agent-khac-chatbot-o-diem-nao/',
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    'https://nguyennlt.com/images/blog/ai-agent-khac-chatbot-o-diem-nao/chatbot-vs-agent-loop.webp',
  );

  const loop = page.getByRole('img', { name: /chatbot đi một chiều/ });
  await expect(loop).toBeVisible();
  await expect
    .poll(() => loop.evaluate((element: HTMLImageElement) => element.naturalWidth))
    .toBe(1536);
  await expect(page.getByRole('img', { name: /Ba trục phân biệt chatbot và agent/ })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Mục lục' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Câu trả lời ngắn/ })).toHaveCount(0);
  const lead = page.locator('[data-prose] blockquote').filter({ hasText: 'Trả lời nhanh:' });
  await expect(lead).toBeVisible();
  await expect(page.locator('[data-prose] > *').first()).toHaveJSProperty('tagName', 'BLOCKQUOTE');
  await expect(lead).toHaveCSS('border-left-style', 'solid');
  await expect(page.locator('[data-prose]')).toContainText('Khi mình nhìn một ô chat');
  await expect(page.locator('[data-prose]')).toContainText(
    'Mình tách đúng chỗ khác nhau ngay dưới đây',
  );
  await expect(
    page
      .getByRole('navigation', { name: 'Mục lục' })
      .getByRole('link', { name: /Câu trả lời ngắn|Trả lời nhanh/ }),
  ).toHaveCount(0);
  await expect(page.locator('[data-image-caption]')).toHaveCount(2);
});

test('published Harness Engineering article renders its metadata and editorial images', async ({
  page,
}) => {
  const response = await page.goto('/ai/harness-engineering-la-gi');
  expect(response?.status()).toBe(200);

  await expect(
    page.getByRole('heading', {
      level: 1,
      name: 'Harness Engineering là gì? Lớp kỹ thuật biến một LLM thành AI Agent thực sự',
    }),
  ).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://nguyennlt.com/ai/harness-engineering-la-gi/',
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    'https://nguyennlt.com/images/blog/harness-engineering-la-gi/model-plus-harness.webp',
  );
  await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    'max-image-preview:large',
  );

  const overview = page.getByRole('img', { name: /Ba khối sketchnote/ });
  await expect(overview).toBeVisible();
  await expect
    .poll(() => overview.evaluate((element: HTMLImageElement) => element.naturalWidth))
    .toBe(1536);
  await expect(page.getByRole('img', { name: /Model như thực tập viết nhanh/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /Cùng câu hỏi hoàn tiền/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /Bốn bước: Model nghĩ/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /context window là bàn đầy/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /Ba khung lồng nhau/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /Hai cột: Harness gồm dựng prompt/ })).toBeVisible();
  await expect(page.locator('[data-image-caption]')).toHaveCount(7);
  await expect(page.getByRole('navigation', { name: 'Mục lục' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Câu trả lời ngắn|Trả lời nhanh/ })).toHaveCount(
    0,
  );
  const harnessLead = page.locator('[data-prose] blockquote').filter({ hasText: 'Trả lời nhanh:' });
  await expect(harnessLead).toBeVisible();
  await expect(page.locator('[data-prose] > *').first()).toHaveJSProperty('tagName', 'BLOCKQUOTE');
  await expect(page.getByRole('heading', { name: 'Câu hỏi thường gặp' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Kết luận: nhìn lớp bọc/ })).toBeVisible();
  await expect(page.locator('[data-prose]')).toContainText(
    'Nếu từng xem một sản phẩm được gắn nhãn',
  );
  await expect(page.locator('[data-prose]')).toContainText('Cùng mình tìm hiểu nhé');
});

test('published memory article renders its metadata and editorial images', async ({ page }) => {
  const response = await page.goto('/ai/memory-trong-ai-agent-context-window');
  expect(response?.status()).toBe(200);

  await expect(
    page.getByRole('heading', {
      level: 1,
      name: 'Memory trong AI Agent: Vì sao Context Window không bao giờ là đủ?',
    }),
  ).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://nguyennlt.com/ai/memory-trong-ai-agent-context-window/',
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    'https://nguyennlt.com/images/blog/memory-trong-ai-agent-context-window/memory-vs-context-window-overview.webp',
  );
  await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    'max-image-preview:large',
  );

  const overview = page.getByRole('img', { name: /Hai cột so sánh/ });
  await expect(overview).toBeVisible();
  await expect
    .poll(() => overview.evaluate((element: HTMLImageElement) => element.naturalWidth))
    .toBe(1536);
  await expect(
    page.getByRole('img', { name: /Ba khối lỗi khi coi cửa sổ là chỗ nhớ/ }),
  ).toBeVisible();
  await expect(
    page.getByRole('img', { name: /Ba lớp memory xếp theo thời gian sống/ }),
  ).toBeVisible();
  await expect(
    page.getByRole('img', { name: /Vòng ghi và lấy quanh một lần gọi model/ }),
  ).toBeVisible();
  await expect(page.getByRole('img', { name: /Ba nhầm lẫn xếp cạnh nhau/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /Bốn câu hỏi kiểm tra/ })).toBeVisible();
  await expect(page.locator('[data-image-caption]')).toHaveCount(6);

  const lead = page.locator('[data-prose] blockquote').filter({ hasText: 'Trả lời nhanh:' });
  await expect(lead).toBeVisible();
  await expect(page.locator('[data-prose] > *').first()).toHaveJSProperty('tagName', 'BLOCKQUOTE');
  await expect(page.getByRole('navigation', { name: 'Mục lục' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Trả lời nhanh/ })).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Câu hỏi thường gặp' })).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Điều cần mang đi khi một sản phẩm nói nó nhớ bạn' }),
  ).toBeVisible();
  await expect(page.locator('[data-prose]')).toContainText('Cùng mình tìm hiểu ngay nhé');
});

test('published Agent Loop article renders its metadata and editorial visuals', async ({
  page,
}) => {
  const response = await page.goto('/ai/agent-loop-la-gi');
  expect(response?.status()).toBe(200);

  await expect(
    page.getByRole('heading', {
      level: 1,
      name: 'Agent Loop là gì? Giải phẫu vòng đời của một AI Agent chạy thật',
    }),
  ).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://nguyennlt.com/ai/agent-loop-la-gi/',
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    'https://nguyennlt.com/images/blog/agent-loop-la-gi/agent-loop-overview-sketchnote.webp',
  );
  await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    'max-image-preview:large',
  );

  const overview = page.getByRole('img', { name: /Bản đồ vòng đời Agent Loop/ });
  await expect(overview).toBeVisible();
  await expect
    .poll(() => overview.evaluate((element: HTMLImageElement) => element.naturalWidth))
    .toBe(1200);
  await expect(overview).toHaveAttribute(
    'src',
    '/images/blog/agent-loop-la-gi/agent-loop-overview-sketchnote.webp',
  );
  await expect(page.getByRole('img', { name: /Năm nhịp của một vòng/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /Timeline nhiệm vụ mẫu/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /Bốn lý do Agent Loop dừng/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /Năm dấu hiệu Agent Loop/ })).toBeVisible();
  await expect(page.locator('[data-image-caption]')).toHaveCount(5);

  const lead = page.locator('[data-prose] blockquote').filter({ hasText: 'Trả lời nhanh:' });
  await expect(lead).toBeVisible();
  await expect(page.locator('[data-prose] > *').first()).toHaveJSProperty('tagName', 'BLOCKQUOTE');
  await expect(page.getByRole('navigation', { name: 'Mục lục' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Câu hỏi thường gặp' })).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Điều cần nhớ khi nhìn một AI Agent chạy thật' }),
  ).toBeVisible();
});

test('published AI Agent security article renders its metadata and editorial visuals', async ({
  page,
}) => {
  const response = await page.goto('/ai/security-cho-ai-agent');
  expect(response?.status()).toBe(200);

  await expect(
    page.getByRole('heading', {
      level: 1,
      name: 'Security cho AI Agent: Prompt Injection, Tool Permission, Sandbox và MCP',
    }),
  ).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://nguyennlt.com/ai/security-cho-ai-agent/',
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    'https://nguyennlt.com/images/blog/security-cho-ai-agent/four-security-boundaries.webp',
  );
  await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    'max-image-preview:large',
  );

  const overview = page.getByRole('img', { name: /Sơ đồ hình nan hoa với thẻ AI Agent/ });
  await expect(overview).toBeVisible();
  await expect
    .poll(() => overview.evaluate((element: HTMLImageElement) => element.naturalWidth))
    .toBe(1672);
  await expect(page.getByRole('img', { name: /Sơ đồ luồng từ trái sang phải/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /Phễu quyết định từ trên xuống/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /So sánh hai cột/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /Ba trạm kiểm tra nối tiếp nhau/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /Sáu bước theo luồng rắn/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /Lưới sáu thẻ câu hỏi/ })).toBeVisible();
  await expect(page.locator('[data-image-caption]')).toHaveCount(7);

  const lead = page.locator('[data-prose] blockquote').filter({ hasText: 'Trả lời nhanh:' });
  await expect(lead).toBeVisible();
  await expect(page.locator('[data-prose] > *').first()).toHaveJSProperty('tagName', 'BLOCKQUOTE');
  await expect(page.getByRole('navigation', { name: 'Mục lục' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Câu hỏi thường gặp' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Điều cần nhớ: giới hạn hậu quả/ })).toBeVisible();
  await expect(page.locator('[data-prose]')).toContainText(
    'Đây hoàn toàn là tình huống tưởng tượng để minh họa',
  );
});

test('published AI agent platform article renders its metadata and editorial image', async ({
  page,
}) => {
  const response = await page.goto(publishedArticlePath);
  expect(response?.status()).toBe(200);

  await expect(
    page.getByRole('heading', {
      level: 1,
      name: 'Vì sao AI Agent cần một platform, không chỉ một prompt?',
    }),
  ).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    `https://nguyennlt.com${publishedArticlePath}/`,
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    'https://nguyennlt.com/images/blog/vi-sao-ai-agent-can-platform-thay-vi-prompt/hero-prompt-vs-platform.webp',
  );

  const image = page.getByRole('img', {
    name: /Hai cột: Prompt/,
  });
  await expect(image).toBeVisible();
  await expect(image).toHaveAttribute(
    'src',
    '/images/blog/vi-sao-ai-agent-can-platform-thay-vi-prompt/hero-prompt-vs-platform.webp',
  );
  await expect
    .poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth))
    .toBe(1536);
  await expect(page.getByRole('img', { name: /Ba cột: Prompt/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /Sáu dấu hiệu/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /Ba lớp lồng nhau/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /Bốn bước hoàn tiền/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /Vòng lặp lập kế hoạch/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /Phễu guardrail/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /Từ kết quả hoàn sai/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /Ba mức: prompted feature/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /Bảy thành phần mức 2/ })).toBeVisible();
  await expect(page.locator('[data-image-caption]')).toHaveCount(10);
  await expect(page.getByRole('navigation', { name: 'Mục lục' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Câu trả lời ngắn|Trả lời nhanh/ })).toHaveCount(
    0,
  );
  const platformLead = page
    .locator('[data-prose] blockquote')
    .filter({ hasText: 'Trả lời nhanh:' });
  await expect(platformLead).toBeVisible();
  await expect(page.locator('[data-prose] > *').first()).toHaveJSProperty('tagName', 'BLOCKQUOTE');
  await expect(
    page
      .getByRole('navigation', { name: 'Mục lục' })
      .getByRole('link', { name: /Câu trả lời ngắn|Trả lời nhanh/ }),
  ).toHaveCount(0);

  const schemas = await page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((scripts) => scripts.map((script) => JSON.parse(script.textContent ?? '{}')));
  const posting = schemas.find((schema) => schema['@type'] === 'BlogPosting');
  expect(posting).toMatchObject({
    author: {
      '@type': 'Person',
      name: 'Nguyễn Lê Thái Nguyên',
      url: 'https://nguyennlt.com/',
    },
  });

  const authorCard = page.locator('[data-author-card]');
  await expect(authorCard.locator('[data-author-name]')).toHaveText('Nguyễn Lê Thái Nguyên');
  await expect(authorCard.locator('[data-author-bio]')).toHaveText(
    'Solo-builder. 10+ năm kinh nghiệm trong lĩnh vực Digital Marketing. Đam mê nghiên cứu AI & Automation, ứng dụng AI vào ngành.',
  );
});

test('article section headings fill the line instead of balancing early', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/ai/goclaw-la-gi');
  await page.evaluate(() => document.fonts.ready);

  const heading = page.getByRole('heading', {
    level: 2,
    name: 'Khi nào GoClaw là lựa chọn hợp lý?',
  });
  const subheading = page.getByRole('heading', {
    level: 3,
    name: 'GoClaw có phải là Internal Developer Platform không?',
  });
  await expect(heading).toHaveCSS('text-wrap', 'wrap');
  await expect(subheading).toHaveCSS('text-wrap', 'wrap');
  for (const level of [heading, subheading]) {
    expect(
      await level.evaluate((element) => {
        const range = document.createRange();
        range.selectNodeContents(element);
        return range.getClientRects().length;
      }),
    ).toBe(1);
  }
});

for (const width of [375, 1280] as const) {
  for (const theme of ['light', 'dark'] as const) {
    test(`published article fits at ${width}px in ${theme} mode`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.addInitScript((storedTheme) => localStorage.setItem('theme', storedTheme), theme);
      await page.goto(publishedArticlePath);

      await expect(page.locator('html')).toHaveClass(theme === 'dark' ? /dark/ : /^(?!.*dark)/);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      await expect(page.getByRole('navigation', { name: 'Mục lục' })).toBeVisible();
      await expect(page.getByRole('img', { name: /Hai cột: Prompt/ })).toBeVisible();
    });
  }
}
