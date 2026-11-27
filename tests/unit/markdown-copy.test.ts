import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { buildPostMarkdown, markdownPath, markdownUrl } from '@/lib/ai-search/markdown-copy';

const post = {
  title: 'Bài SEO',
  description: 'Mô tả SEO',
  category: 'SEO' as const,
  slug: 'bai-seo',
  pubDatetime: new Date('2026-04-15T03:00:00.000Z'),
  body: '## Mục 1\n\nNội dung.',
};

describe('markdown copy', () => {
  it('addresses the copy without a trailing slash', () => {
    expect(markdownPath('SEO', 'bai-seo')).toBe('/seo/bai-seo.md');
    expect(markdownUrl('SEO', 'bai-seo', 'https://x.com/')).toBe('https://x.com/seo/bai-seo.md');
  });

  it('renders title, description, canonical, dates and the raw body', () => {
    const out = buildPostMarkdown(post, 'https://x.com');
    expect(out.startsWith('# Bài SEO\n\n> Mô tả SEO\n')).toBe(true);
    expect(out).toContain('Canonical: https://x.com/seo/bai-seo/');
    expect(out).toContain('Published: 2026-04-15');
    expect(out).not.toContain('Modified:');
    expect(out).toContain('## Mục 1\n\nNội dung.');
  });

  it('shows dates in Vietnam time (+07:00), not UTC', () => {
    const out = buildPostMarkdown(
      {
        ...post,
        pubDatetime: new Date('2026-08-11T05:07:39+07:00'),
        modDatetime: new Date('2026-08-12T00:30:00+07:00'),
      },
      'https://x.com',
    );
    expect(out).toContain('Published: 2026-08-11');
    expect(out).toContain('Modified: 2026-08-12');
  });

  it('adds Modified when set', () => {
    const out = buildPostMarkdown(
      { ...post, modDatetime: new Date('2026-05-02T00:00:00Z') },
      'https://x.com',
    );
    expect(out).toContain('Modified: 2026-05-02');
  });
});

describe('public/_headers', () => {
  const headers = readFileSync('public/_headers', 'utf-8');

  it('serves .md copies as noindex markdown with a canonical Link', () => {
    expect(headers).toContain('/:category/:slug.md');
    expect(headers).toContain('Content-Type: text/markdown; charset=utf-8');
    expect(headers).toContain('X-Robots-Tag: noindex');
    expect(headers).toContain('Link: <https://nguyennlt.com/:category/:slug/>; rel="canonical"');
  });
});
