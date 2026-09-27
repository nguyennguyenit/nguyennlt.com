import { describe, it, expect } from 'vitest';
import {
  adjacentRuns,
  createRanker,
  decodeExcerptText,
  preselect,
  queryVariants,
  type RankEntry,
} from '@/lib/search/phrase-rank';

const page = (id: string, content: string, score = 1, title = id): RankEntry => ({
  id,
  score,
  data: {
    url: `/${id}/`,
    content: `${title} ${content}`,
    meta: { title },
    excerpt: `pagefind ${id}`,
  },
});

const rankIds = (query: string, entries: RankEntry[]) =>
  createRanker()(query, entries).map((data) => (data.url as string).slice(1, -1));

const marks = (excerpt: unknown) =>
  [...String(excerpt).matchAll(/<mark>([\s\S]*?)<\/mark>/g)].map((m) => decodeExcerptText(m[1]!));

describe('queryVariants', () => {
  it('adds đ for every word typed with a leading d', () => {
    expect(queryVariants('dieu phoi')).toEqual(['dieu phoi', 'đieu phoi']);
    expect(queryVariants('Dong du')).toEqual(['Dong du', 'Đong du', 'Dong đu', 'Đong đu']);
  });

  it('caps the combinations past three d-words', () => {
    expect(queryVariants('da de di do')).toEqual(['da de di do', 'đa đe đi đo']);
  });

  it('leaves queries without a leading d alone', () => {
    expect(queryVariants('  vong   lap ')).toEqual(['vong lap']);
  });
});

describe('adjacentRuns', () => {
  it('counts maximal runs of at least the phrase length', () => {
    expect(adjacentRuns([9, 1, 2, 3, 10, 2], 2)).toBe(2);
    expect(adjacentRuns([9, 1, 2, 3, 10], 3)).toBe(1);
    expect(adjacentRuns([1, 3, 5], 2)).toBe(0);
  });
});

describe('preselect', () => {
  const scattered = { id: 'scattered', score: 9, words: [1, 5, 9, 13] };
  const phrase = { id: 'phrase', score: 1, words: [40, 41] };

  it('keeps pages whose matched words are adjacent even when Pagefind ranks them last', () => {
    const many = Array.from({ length: 30 }, (_, i) => ({ ...scattered, id: `s${i}` }));
    expect(preselect([...many, phrase], 2, 20).map((r) => r.id)).toContain('phrase');
  });

  it('keeps Pagefind order for single-word queries', () => {
    expect(preselect([scattered, phrase], 1, 20)).toEqual([scattered, phrase]);
  });
});

describe('createRanker', () => {
  it('requires the typed tones when the query has them', () => {
    const entries = [page('thuc', 'kiện thực tế', 5), page('kienthuc', 'kiến thức nền', 1)];
    expect(rankIds('kiến thức', entries)).toEqual(['kienthuc', 'thuc']);
  });

  it('matches any tones and đ when the query has none', () => {
    const [top] = createRanker()('dieu phoi', [
      page('a', 'không có'),
      page('b', 'Điều phối viên', 0),
    ]);
    expect(top?.url).toBe('/b/');
    expect(marks(top?.excerpt)).toEqual(['Điều phối']);
  });

  it('checks tones per word in mixed queries', () => {
    const entries = [page('folded', 'dieu phoi', 5), page('exact', 'điều phối', 1)];
    expect(rankIds('điều phoi', entries)).toEqual(['exact', 'folded']);
  });

  it('ranks a title match above body matches, then more body hits first', () => {
    const entries = [
      page('once', 'vòng lặp', 9),
      page('twice', 'vòng lặp và vòng lặp', 1),
      page('title', 'nội dung', 0, 'Vòng lặp agent'),
    ];
    expect(rankIds('vong lap', entries)).toEqual(['title', 'twice', 'once']);
  });

  it('only matches whole words', () => {
    const entries = [page('inside', 'agentic workflows', 9), page('word', 'multi-agent', 1)];
    expect(rankIds('agent', entries)).toEqual(['word', 'inside']);
  });

  it('keeps the Pagefind excerpt when the phrase is absent', () => {
    const [only] = createRanker()('ngữ cảnh', [page('a', 'người cạnh')]);
    expect(only?.excerpt).toBe('pagefind a');
  });

  it('builds excerpts from the body, past the title', () => {
    const [top] = createRanker()('workflow', [
      page('p', 'Trả lời nhanh: một workflow tự động.', 1, 'Workflow là gì'),
    ]);
    const excerpt = String(top?.excerpt);
    expect(excerpt).not.toContain('Workflow là gì');
    expect(marks(excerpt)).toEqual(['workflow']);
  });

  it('marks exact offsets after astral, decomposed, and length-changing characters', () => {
    const content = `😀 İ ${'kiến thức'.normalize('NFD')} & <b>`;
    const [top] = createRanker()('kiến thức', [page('p', content)]);
    expect(marks(top?.excerpt)).toEqual(['kiến thức']);
  });

  it('keeps hostile content inert: only the phrase becomes <mark>', () => {
    const content = 'x <img src=x onerror=alert(1)> <mark>no</mark> a &lt; b & hostile';
    const [top] = createRanker()('hostile', [page('p', content)]);
    const excerpt = String(top?.excerpt);
    expect(excerpt.match(/<[^>]*>/g)).toEqual(['<mark>', '</mark>']);
    expect(decodeExcerptText(excerpt.replace(/<\/?mark>/g, ''))).toContain(content);
  });

  it('reuses page text across queries without leaking matches between them', () => {
    const rank = createRanker();
    const entries = [page('a', 'ngữ cảnh'), page('b', 'bộ nhớ')];
    expect(rank('ngu canh', entries)[0]?.url).toBe('/a/');
    expect(rank('bo nho', entries)[0]?.url).toBe('/b/');
  });
});
