import { describe, it, expect } from 'vitest';
import {
  buildLlmsTxt,
  buildLlmsFullTxt,
  type LlmsPostInput,
} from '@/lib/ai-search/generate-llms-txt';

const posts: LlmsPostInput[] = [
  {
    title: 'Bài AI',
    description: 'Mô tả AI',
    category: 'AI',
    slug: 'bai-ai',
    pubDatetime: new Date('2026-04-01'),
    body: 'Nội dung AI',
  },
  {
    title: 'Bài SEO',
    description: 'Mô tả SEO',
    category: 'SEO',
    slug: 'bai-seo',
    pubDatetime: new Date('2026-04-15'),
  },
];

describe('buildLlmsTxt', () => {
  const out = buildLlmsTxt(posts, { siteUrl: 'https://x.com/' });

  it('emits header', () => {
    expect(out).toMatch(/^# nguyennlt/);
  });

  it('lists all categories with absolute URLs', () => {
    expect(out).toContain('## Categories');
    expect(out).toContain('(https://x.com/ai/)');
    expect(out).toContain('(https://x.com/seo/)');
    expect(out).toContain('(https://x.com/digital-marketing/)');
  });

  it('lists each post with title, URL, description', () => {
    expect(out).toContain('- [Bài AI](https://x.com/ai/bai-ai/) — Mô tả AI');
    expect(out).toContain('- [Bài SEO](https://x.com/seo/bai-seo/) — Mô tả SEO');
  });

  it('sorts posts newest first', () => {
    const idxSeo = out.indexOf('Bài SEO');
    const idxAi = out.indexOf('Bài AI');
    expect(idxSeo).toBeLessThan(idxAi);
  });

  it('footer contains ISO date', () => {
    expect(out).toMatch(/Generated: \d{4}-\d{2}-\d{2}$/m);
  });
});

describe('buildLlmsFullTxt', () => {
  const out = buildLlmsFullTxt(posts, { siteUrl: 'https://x.com' });

  it('includes each post body or description', () => {
    expect(out).toContain('Nội dung AI');
    expect(out).toContain('Mô tả SEO');
  });

  it('emits canonical post URLs with a trailing slash', () => {
    expect(out).toContain('URL: https://x.com/ai/bai-ai/');
    expect(out).toContain('URL: https://x.com/seo/bai-seo/');
  });

  it('separates posts with dividers', () => {
    expect(out.match(/^---$/gm)?.length).toBeGreaterThanOrEqual(2);
  });
});
