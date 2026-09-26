import { test, expect } from '@playwright/test';

test('renders topic filters for the first live post', async ({ page }) => {
  await page.goto('/');
  const filters = page.getByRole('group', { name: 'Lọc bài viết theo chủ đề' });
  await expect(filters).toBeVisible();
  await expect(filters.getByRole('button')).toHaveText([
    'Tất cả 11',
    'Digital Marketing 1',
    'AI 10',
  ]);
  await expect(page.locator('[data-post-card]')).toHaveCount(11);
  await expect(page.locator('[data-filter-status]')).toHaveText('Đang hiển thị 11 bài viết.');
  await expect(page.locator('[data-empty-posts]')).toHaveCount(0);
});

test('the first live post remains visible without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('[data-empty-posts]')).toHaveCount(0);
  await expect(page.locator('[data-post-card]')).toHaveCount(11);
  const grid = page.locator('#home-post-grid');
  await expect(
    grid.getByRole('link', {
      name: 'ChatGPT Ads là gì? Cách quảng cáo trên ChatGPT hoạt động và cách bắt đầu ở Việt Nam',
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    grid.getByRole('link', {
      name: 'Multi-Agent Orchestration là gì? Vì sao nhiều Agent chưa chắc thông minh hơn',
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    grid.getByRole('link', {
      name: 'RAG có đủ cho AI Agent không? Từ Vector Search đến Knowledge và Long-term Memory',
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    grid.getByRole('link', {
      name: 'Memory trong AI Agent: Vì sao Context Window không bao giờ là đủ?',
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    grid.getByRole('link', {
      name: 'Agent Loop là gì? Giải phẫu vòng đời của một AI Agent chạy thật',
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    grid.getByRole('link', {
      name: 'Harness Engineering là gì? Lớp kỹ thuật biến một LLM thành AI Agent thực sự',
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    grid.getByRole('link', {
      name: 'AI Agent khác Chatbot ở điểm nào? Khi AI bắt đầu có Tool, Memory và quyền hành động',
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    grid.getByRole('link', {
      name: 'GoClaw là gì? Nhìn AI Agent từ góc độ Platform Engineering',
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    grid.getByRole('link', {
      name: 'Vì sao AI Agent cần một platform, không chỉ một prompt?',
      exact: true,
    }),
  ).toBeVisible();
  await context.close();
});
