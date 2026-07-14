import { describe, it, expect } from 'vitest';
import {
  filterNonDraft,
  sortByDateDesc,
  byCategory,
  byTag,
  paginate,
  uniqueTags,
  postSlug,
  selectFeaturedPost,
} from '@/lib/posts';

type TestEntry = {
  id: string;
  data: {
    title: string;
    draft?: boolean;
    featured?: boolean;
    pubDatetime: Date;
    category: 'AI' | 'SEO' | 'DigitalMarketing';
    tags: string[];
  };
};

const make = (o: Partial<TestEntry['data']> & { title: string }): TestEntry => ({
  id: o.title,
  data: {
    draft: false,
    pubDatetime: new Date('2026-04-01'),
    category: 'AI',
    tags: [],
    ...o,
  },
});

describe('filterNonDraft', () => {
  it('excludes drafts', () => {
    const out = filterNonDraft([
      make({ title: 'a' }),
      make({ title: 'b', draft: true }),
    ]);
    expect(out.map((p) => p.data.title)).toEqual(['a']);
  });
});

describe('sortByDateDesc', () => {
  it('orders newest first', () => {
    const out = sortByDateDesc([
      make({ title: 'old', pubDatetime: new Date('2026-01-01') }),
      make({ title: 'new', pubDatetime: new Date('2026-04-01') }),
    ]);
    expect(out[0]!.data.title).toBe('new');
  });
});

describe('selectFeaturedPost', () => {
  it('returns undefined for empty and all-draft collections', () => {
    expect(selectFeaturedPost([])).toBeUndefined();
    expect(
      selectFeaturedPost([make({ title: 'draft', draft: true, featured: true })]),
    ).toBeUndefined();
  });

  it('falls back to the newest non-draft post', () => {
    const selected = selectFeaturedPost([
      make({ title: 'old', pubDatetime: new Date('2026-01-01') }),
      make({ title: 'new', pubDatetime: new Date('2026-04-01') }),
    ]);

    expect(selected?.data.title).toBe('new');
  });

  it('prefers the newest featured non-draft post over newer unfeatured posts', () => {
    const selected = selectFeaturedPost([
      make({ title: 'new unfeatured', pubDatetime: new Date('2026-05-01') }),
      make({
        title: 'old featured',
        featured: true,
        pubDatetime: new Date('2026-01-01'),
      }),
      make({
        title: 'new featured',
        featured: true,
        pubDatetime: new Date('2026-04-01'),
      }),
      make({
        title: 'draft featured',
        draft: true,
        featured: true,
        pubDatetime: new Date('2026-06-01'),
      }),
    ]);

    expect(selected?.data.title).toBe('new featured');
  });

  it('preserves input order for equal dates and does not mutate the input', () => {
    const first = make({ title: 'first', featured: true });
    const second = make({ title: 'second', featured: true });
    const input = [first, second] as const;

    expect(selectFeaturedPost(input)).toBe(first);
    expect(input).toEqual([first, second]);
  });
});

describe('byCategory', () => {
  it('filters by enum', () => {
    const out = byCategory(
      [
        make({ title: 'a', category: 'AI' }),
        make({ title: 'b', category: 'SEO' }),
      ],
      'AI',
    );
    expect(out).toHaveLength(1);
    expect(out[0]!.data.title).toBe('a');
  });
});

describe('byTag', () => {
  it('filters by tag membership', () => {
    const out = byTag(
      [make({ title: 'a', tags: ['x', 'y'] }), make({ title: 'b', tags: ['z'] })],
      'x',
    );
    expect(out).toHaveLength(1);
  });
});

describe('paginate', () => {
  const items = Array.from({ length: 25 }, (_, i) => i);

  it('slices page 1', () => {
    expect(paginate(items, 1, 10)).toMatchObject({
      items: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      page: 1,
      totalPages: 3,
      total: 25,
    });
  });

  it('slices last page with remainder', () => {
    const p = paginate(items, 3, 10);
    expect(p.items).toHaveLength(5);
  });

  it('clamps out-of-range page', () => {
    expect(paginate(items, 99, 10).page).toBe(3);
    expect(paginate(items, 0, 10).page).toBe(1);
  });

  it('handles empty list', () => {
    const p = paginate([] as number[], 1, 10);
    expect(p.totalPages).toBe(1);
    expect(p.items).toEqual([]);
  });
});

describe('uniqueTags', () => {
  it('deduplicates + sorts', () => {
    const out = uniqueTags([
      make({ title: 'a', tags: ['b', 'a'] }),
      make({ title: 'b', tags: ['a', 'c'] }),
    ]);
    expect(out).toEqual(['a', 'b', 'c']);
  });
});

describe('postSlug', () => {
  it('drops category segment', () => {
    expect(postSlug('ai/my-post')).toBe('my-post');
    expect(postSlug('seo/nested/path')).toBe('nested/path');
  });
});
