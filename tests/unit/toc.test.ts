import { describe, it, expect } from 'vitest';
import { buildToc } from '@/lib/toc';

describe('buildToc', () => {
  it('returns empty for no headings', () => {
    expect(buildToc([])).toEqual([]);
  });

  it('nests h3 under preceding h2', () => {
    const tree = buildToc([
      { depth: 2, slug: 'a', text: 'A' },
      { depth: 3, slug: 'a1', text: 'A1' },
    ]);
    expect(tree).toEqual([
      {
        slug: 'a',
        text: 'A',
        depth: 2,
        children: [{ slug: 'a1', text: 'A1', depth: 3, children: [] }],
      },
    ]);
  });

  it('skips h1 and depth > 4 by default', () => {
    const tree = buildToc([
      { depth: 1, slug: 'page', text: 'Page' },
      { depth: 2, slug: 'a', text: 'A' },
      { depth: 5, slug: 'noise', text: 'Noise' },
    ]);
    expect(tree).toHaveLength(1);
    expect(tree[0]!.slug).toBe('a');
  });

  it('handles skipped depth (h2 → h4)', () => {
    const tree = buildToc([
      { depth: 2, slug: 'a', text: 'A' },
      { depth: 4, slug: 'a-deep', text: 'Deep' },
    ]);
    expect(tree[0]!.children).toHaveLength(1);
    expect(tree[0]!.children[0]!.slug).toBe('a-deep');
  });

  it('pops siblings when depth decreases', () => {
    const tree = buildToc([
      { depth: 2, slug: 'a', text: 'A' },
      { depth: 3, slug: 'a1', text: 'A1' },
      { depth: 2, slug: 'b', text: 'B' },
    ]);
    expect(tree).toHaveLength(2);
    expect(tree[1]!.slug).toBe('b');
    expect(tree[0]!.children).toHaveLength(1);
  });
});
