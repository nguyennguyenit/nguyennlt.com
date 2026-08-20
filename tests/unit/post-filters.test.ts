import { describe, it, expect } from 'vitest';
import {
  filterNonDraft,
  sortByDateDesc,
  byCategory,
  byTag,
  paginate,
  uniqueTags,
  postSlug,
  selectLatestPosts,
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

describe('selectLatestPosts', () => {
  it('returns an empty list for empty and all-draft collections', () => {
    expect(selectLatestPosts([])).toEqual([]);
    expect(
      selectLatestPosts([make({ title: 'draft', draft: true, featured: true })]),
    ).toEqual([]);
  });

  it('returns the newest published posts up to the limit', () => {
    const selected = selectLatestPosts(
      [
        make({ title: 'old', pubDatetime: new Date('2026-01-01') }),
        make({ title: 'mid', pubDatetime: new Date('2026-03-01') }),
        make({ title: 'new', pubDatetime: new Date('2026-04-01') }),
        make({ title: 'newest', pubDatetime: new Date('2026-05-01') }),
        make({
          title: 'draft newest',
          draft: true,
          pubDatetime: new Date('2026-06-01'),
        }),
      ],
      3,
    );

    expect(selected.map((item) => item.data.title)).toEqual(['newest', 'new', 'mid']);
  });

  it('returns every published post when fewer than the limit exist', () => {
    const selected = selectLatestPosts([
      make({ title: 'old', pubDatetime: new Date('2026-01-01') }),
      make({ title: 'new', pubDatetime: new Date('2026-04-01') }),
    ]);

    expect(selected.map((item) => item.data.title)).toEqual(['new', 'old']);
  });

  it('ignores the featured flag and still excludes drafts', () => {
    const selected = selectLatestPosts(
      [
        make({ title: 'new unfeatured', pubDatetime: new Date('2026-05-01') }),
        make({
          title: 'old featured',
          featured: true,
          pubDatetime: new Date('2026-01-01'),
        }),
        make({
          title: 'draft featured',
          draft: true,
          featured: true,
          pubDatetime: new Date('2026-06-01'),
        }),
      ],
      3,
    );

    expect(selected.map((item) => item.data.title)).toEqual([
      'new unfeatured',
      'old featured',
    ]);
  });

  it('preserves input order for equal dates and does not mutate the input', () => {
    const first = make({ title: 'first' });
    const second = make({ title: 'second' });
    const input = [first, second] as const;

    expect(selectLatestPosts(input)).toEqual([first, second]);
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
