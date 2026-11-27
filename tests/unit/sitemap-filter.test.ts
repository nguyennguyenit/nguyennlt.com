import { describe, it, expect } from 'vitest';
import { sitemapFilter, sitemapSerialize } from '@/lib/seo/sitemap-config';

describe('sitemapFilter', () => {
  it('excludes drafts + preview', () => {
    expect(sitemapFilter('https://x/drafts/foo')).toBe(false);
    expect(sitemapFilter('https://x/preview')).toBe(false);
    expect(sitemapFilter('https://x/ai/foo')).toBe(true);
  });

  it('excludes Markdown copies', () => {
    expect(sitemapFilter('https://x/ai/foo.md')).toBe(false);
    expect(sitemapFilter('https://x/ai/foo.md/')).toBe(false);
  });
});

describe('sitemapSerialize', () => {
  it('assigns high priority to pillar pages', () => {
    const out = sitemapSerialize({ url: 'https://x/ai' });
    expect(out.priority).toBe(0.9);
    expect(out.changefreq).toBe('weekly');
    expect(out.priority).toBe(0.9);
  });

  it('assigns medium-high to posts', () => {
    const out = sitemapSerialize({ url: 'https://x/ai/my-post' });
    expect(out.priority).toBe(0.8);
    expect(out.changefreq).toBe('monthly');
  });

  it('assigns 0.7 to tag pages', () => {
    const out = sitemapSerialize({ url: 'https://x/tags/ai' });
    expect(out.priority).toBe(0.7);
  });

  it('assigns 0.6 to other pages', () => {
    const out = sitemapSerialize({ url: 'https://x/contact' });
    expect(out.priority).toBe(0.6);
    expect(out.changefreq).toBe('yearly');
  });

  it('assigns homepage weekly at priority 1.0', () => {
    const out = sitemapSerialize({ url: 'https://x/' });
    expect(out.priority).toBe(1.0);
    expect(out.changefreq).toBe('weekly');
  });

  it('stamps lastmod from the lookup map and skips unknown paths', () => {
    const lastmods = new Map<string, Date>([['/ai/my-post/', new Date('2026-08-11T00:00:00Z')]]);
    const stamped = sitemapSerialize({ url: 'https://x/ai/my-post/' }, lastmods);
    expect(stamped.lastmod).toBe('2026-08-11T00:00:00.000Z');
    const skipped = sitemapSerialize({ url: 'https://x/contact/' }, lastmods);
    expect(skipped.lastmod).toBeUndefined();
  });
});
