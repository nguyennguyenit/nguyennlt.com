import { describe, expect, it } from 'vitest';
import {
  charCount,
  resolveSeoTitle,
  SERP_TITLE_MAX,
  truncateAtWordBoundary,
  withSiteName,
} from '@/lib/seo/document-title';

const publishedTitles = [
  'n8n là gì? Cách hoạt động, chi phí thật và khi nào bạn chưa cần đến',
  'GoClaw là gì? Nhìn AI Agent từ góc độ Platform Engineering',
  'Agent Loop là gì? Giải phẫu vòng đời của một AI Agent chạy thật',
  'RAG có đủ cho AI Agent không? Từ Vector Search đến Knowledge và Long-term Memory',
  'Security cho AI Agent: Prompt Injection, Tool Permission, Sandbox và MCP',
  'AI Agent khác Chatbot ở điểm nào? Khi AI bắt đầu có Tool, Memory và quyền hành động',
  'Multi-Agent Orchestration là gì? Vì sao nhiều Agent chưa chắc thông minh hơn',
  'Harness Engineering là gì? Lớp kỹ thuật biến một LLM thành AI Agent thực sự',
  'Memory trong AI Agent: Vì sao Context Window không bao giờ là đủ?',
  'Vì sao AI Agent cần một platform, không chỉ một prompt?',
];

describe('resolveSeoTitle', () => {
  it('keeps titles that already fit a SERP listing', () => {
    expect(resolveSeoTitle('GoClaw là gì? Nhìn AI Agent từ góc độ Platform Engineering')).toBe(
      'GoClaw là gì? Nhìn AI Agent từ góc độ Platform Engineering',
    );
  });

  it('prefers an explicit seoTitle over the H1', () => {
    expect(
      resolveSeoTitle(
        'AI Agent khác Chatbot ở điểm nào? Khi AI bắt đầu có Tool, Memory và quyền hành động',
        'AI Agent khác chatbot ở điểm nào?',
      ),
    ).toBe('AI Agent khác chatbot ở điểm nào?');
  });

  it('shortens published AI titles to ≤60 characters without requiring frontmatter', () => {
    for (const title of publishedTitles) {
      const seo = resolveSeoTitle(title);
      expect(charCount(seo)).toBeLessThanOrEqual(SERP_TITLE_MAX);
      expect(seo.length).toBeGreaterThan(0);
      expect(title.startsWith(seo) || seo === title).toBe(true);
    }
  });
});

describe('truncateAtWordBoundary', () => {
  it('does not drop a complete last word when the cut lands on a boundary', () => {
    expect(truncateAtWordBoundary('RAG có đủ cho AI Agent không? Từ Vector Search', 46)).toBe(
      'RAG có đủ cho AI Agent không? Từ Vector Search',
    );
  });

  it('walks back when the cut lands mid-word', () => {
    const title =
      'RAG có đủ cho AI Agent không? Từ Vector Search đến Knowledge và Long-term Memory';
    const shortened = truncateAtWordBoundary(title, 60);
    expect(charCount(shortened)).toBeLessThanOrEqual(60);
    expect(shortened.endsWith('Knowle')).toBe(false);
    expect(title.startsWith(shortened)).toBe(true);
  });
});

describe('withSiteName', () => {
  it('appends the site name once', () => {
    expect(withSiteName('AI Agent và Automation cho marketer')).toBe(
      'AI Agent và Automation cho marketer — nguyennlt.com',
    );
    expect(withSiteName('AI — nguyennlt.com')).toBe('AI — nguyennlt.com');
  });
});
