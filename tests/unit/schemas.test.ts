import { describe, it, expect } from 'vitest';
import {
  buildBlogPostingSchema,
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildPersonSchema,
  buildWebsiteSchema,
  buildOrganizationSchema,
  buildFaqSchema,
} from '@/lib/seo/schemas';

describe('buildBlogPostingSchema', () => {
  const base = {
    title: 'Hello',
    description: 'Desc',
    url: 'https://x/a',
    datePublished: '2026-04-22',
    authorName: 'Nguyễn',
    siteUrl: 'https://x',
  };

  it('emits required fields', () => {
    const s = buildBlogPostingSchema(base) as Record<string, unknown>;
    expect(s['@context']).toBe('https://schema.org');
    expect(s['@type']).toBe('BlogPosting');
    expect(s.headline).toBe('Hello');
    expect(s.datePublished).toBe('2026-04-22');
    expect((s.author as Record<string, unknown>)['@type']).toBe('Person');
    expect((s.author as Record<string, unknown>).name).toBe('Nguyễn');
  });

  it('omits optional fields when absent', () => {
    const s = buildBlogPostingSchema(base) as Record<string, unknown>;
    expect('image' in s).toBe(false);
    expect('dateModified' in s).toBe(false);
  });

  it('includes image + dateModified + author url when provided', () => {
    const s = buildBlogPostingSchema({
      ...base,
      image: 'https://x/og.png',
      dateModified: '2026-05-01',
      authorUrl: 'https://x/',
    }) as Record<string, unknown>;
    expect(s.image).toBe('https://x/og.png');
    expect(s.dateModified).toBe('2026-05-01');
    expect((s.author as Record<string, unknown>).url).toBe('https://x/');
  });
});

describe('buildBreadcrumbSchema', () => {
  it('numbers items from 1', () => {
    const s = buildBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'AI', url: '/ai' },
    ]) as Record<string, unknown>;
    const items = s.itemListElement as Array<Record<string, unknown>>;
    expect(items).toHaveLength(2);
    expect(items[0]!.position).toBe(1);
    expect(items[1]!.position).toBe(2);
  });
});

describe('buildPersonSchema', () => {
  it('emits sameAs when present', () => {
    const s = buildPersonSchema({
      name: 'X',
      url: 'https://x',
      sameAs: ['https://gh/x'],
    }) as Record<string, unknown>;
    expect(s.sameAs).toEqual(['https://gh/x']);
  });

  it('omits empty sameAs', () => {
    const s = buildPersonSchema({ name: 'X', url: 'https://x', sameAs: [] }) as Record<
      string,
      unknown
    >;
    expect('sameAs' in s).toBe(false);
  });
});

describe('buildWebsiteSchema', () => {
  it('includes SearchAction when searchUrl set', () => {
    const s = buildWebsiteSchema({
      name: 'X',
      url: 'https://x',
      searchUrl: 'https://x/search',
    }) as Record<string, unknown>;
    expect(s.potentialAction).toBeDefined();
  });
});

describe('buildOrganizationSchema', () => {
  it('emits minimal org', () => {
    const s = buildOrganizationSchema({ name: 'X', url: 'https://x' }) as Record<
      string,
      unknown
    >;
    expect(s['@type']).toBe('Organization');
    expect(s.name).toBe('X');
  });
});

describe('buildCollectionPageSchema', () => {
  it('emits CollectionPage with name, description, and url', () => {
    const s = buildCollectionPageSchema({
      name: 'AI',
      description: 'Ứng dụng AI',
      url: 'https://x/ai/',
    }) as Record<string, unknown>;
    expect(s['@type']).toBe('CollectionPage');
    expect(s.name).toBe('AI');
    expect(s.url).toBe('https://x/ai/');
  });
});

describe('buildFaqSchema', () => {
  it('wraps items as Question/Answer', () => {
    const s = buildFaqSchema([{ question: 'Q?', answer: 'A.' }]) as Record<
      string,
      unknown
    >;
    const items = s.mainEntity as Array<Record<string, unknown>>;
    expect(items[0]!['@type']).toBe('Question');
    expect((items[0]!.acceptedAnswer as Record<string, unknown>).text).toBe('A.');
  });
});
