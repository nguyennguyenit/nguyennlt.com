import { test, expect } from '@playwright/test';

for (const { slug, label } of [{ slug: 'digital-marketing', label: 'Digital Marketing' }]) {
  test(`pillar /${slug} renders hero + an empty live-post state`, async ({ page }) => {
    await page.goto(`/${slug}`);
    await expect(page.locator('h1')).toContainText(label);
    await expect(page.getByText('Chưa có bài trong chuyên mục này.')).toBeVisible();
    await expect(page.locator('[data-post-card]')).toHaveCount(0);
  });
}

test('pillar /seo renders the first live SEO post and excludes drafts', async ({ page }) => {
  await page.goto('/seo');
  await expect(page.locator('h1')).toContainText('SEO');
  await expect(page.getByText('Chưa có bài trong chuyên mục này.')).toHaveCount(0);
  await expect(page.locator('[data-post-card]')).toHaveCount(1);
  await expect(
    page.getByRole('link', {
      name: 'GEO là gì? Khác SEO ở đâu và những việc bạn chưa cần làm',
      exact: true,
    }),
  ).toHaveAttribute('href', '/seo/geo-la-gi');
  await expect(page.getByText('Technical SEO checklist 2026')).toHaveCount(0);
});

test('pillar /ai renders the first live AI post and excludes non-AI drafts', async ({ page }) => {
  await page.goto('/ai');
  await expect(page.locator('h1')).toContainText('AI');
  await expect(page.getByText('Chưa có bài trong chuyên mục này.')).toHaveCount(0);
  await expect(
    page.getByRole('link', {
      name: 'Multi-Agent Orchestration là gì? Vì sao nhiều Agent chưa chắc thông minh hơn',
      exact: true,
    }),
  ).toHaveAttribute('href', '/ai/multi-agent-orchestration-la-gi');
  await expect(
    page.getByRole('link', {
      name: 'RAG có đủ cho AI Agent không? Từ Vector Search đến Knowledge và Long-term Memory',
      exact: true,
    }),
  ).toHaveAttribute('href', '/ai/rag-co-du-cho-ai-agent');
  await expect(
    page.getByRole('link', {
      name: 'Memory trong AI Agent: Vì sao Context Window không bao giờ là đủ?',
      exact: true,
    }),
  ).toHaveAttribute('href', '/ai/memory-trong-ai-agent-context-window');
  await expect(
    page.getByRole('link', {
      name: 'Harness Engineering là gì? Lớp kỹ thuật biến một LLM thành AI Agent thực sự',
      exact: true,
    }),
  ).toHaveAttribute('href', '/ai/harness-engineering-la-gi');
  await expect(
    page.getByRole('link', {
      name: 'AI Agent khác Chatbot ở điểm nào? Khi AI bắt đầu có Tool, Memory và quyền hành động',
      exact: true,
    }),
  ).toHaveAttribute('href', '/ai/ai-agent-khac-chatbot-o-diem-nao');
  await expect(
    page.getByRole('link', {
      name: 'GoClaw là gì? Nhìn AI Agent từ góc độ Platform Engineering',
      exact: true,
    }),
  ).toHaveAttribute('href', '/ai/goclaw-la-gi');
  await expect(
    page.getByRole('link', {
      name: 'Vì sao AI Agent cần một platform, không chỉ một prompt?',
      exact: true,
    }),
  ).toHaveAttribute('href', '/ai/vi-sao-ai-agent-can-platform-thay-vi-prompt');
  await expect(page.getByText('Technical SEO checklist 2026')).toHaveCount(0);
  await expect(page.getByText('Funnel marketing 101')).toHaveCount(0);
});
