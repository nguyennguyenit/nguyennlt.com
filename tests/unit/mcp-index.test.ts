import { describe, it, expect } from 'vitest';
import path from 'node:path';
import { readFileSync } from 'node:fs';
import { collectPosts, type CollectedPost } from '@/lib/ai-search/collect-posts';
import { buildMcpIndex, toMcpPost } from '@/lib/ai-search/mcp-index';

const base: CollectedPost = {
  title: 'Bài AI',
  description: 'Mô tả',
  category: 'DigitalMarketing',
  slug: 'bai-ai',
  pubDatetime: new Date('2026-04-01T00:00:00.000Z'),
  tags: ['a'],
  lang: 'vi',
  author: 'nguyennlt',
  body: 'Nội dung',
};

describe('toMcpPost', () => {
  it('maps category, canonical url and markdown url', () => {
    const post = toMcpPost(base);
    expect(post.categorySlug).toBe('digital-marketing');
    expect(post.categoryLabel).toBe('Digital Marketing');
    expect(post.url).toBe('https://nguyennlt.com/digital-marketing/bai-ai/');
    expect(post.markdownUrl).toBe('https://nguyennlt.com/digital-marketing/bai-ai.md');
    expect(post.pubDatetime).toBe('2026-04-01T00:00:00.000Z');
  });

  it('omits modDatetime unless set', () => {
    expect('modDatetime' in toMcpPost(base)).toBe(false);
    const withMod = toMcpPost({ ...base, modDatetime: new Date('2026-05-01T00:00:00.000Z') });
    expect(withMod.modDatetime).toBe('2026-05-01T00:00:00.000Z');
  });
});

describe('buildMcpIndex', () => {
  it('sorts newest first and stamps site + generatedAt', () => {
    const older = { ...base, slug: 'older', pubDatetime: new Date('2026-01-01') };
    const index = buildMcpIndex([older, base], new Date('2026-06-01T00:00:00.000Z'));
    expect(index.site).toEqual({ name: 'nguyennlt', url: 'https://nguyennlt.com' });
    expect(index.generatedAt).toBe('2026-06-01T00:00:00.000Z');
    expect(index.posts.map((p) => p.slug)).toEqual(['bai-ai', 'older']);
  });

  it('indexes every published post and no draft fixture', async () => {
    const posts = await collectPosts(path.resolve(process.cwd(), 'src/content/blog'));
    const index = buildMcpIndex(posts);
    expect(index.posts).toHaveLength(posts.length);
    expect(index.posts.map((p) => p.slug)).not.toContain('sample-ai-trends-2026');
  });
});

describe('worker fixture drift guard', () => {
  const fixture = JSON.parse(
    readFileSync(path.resolve(process.cwd(), 'workers/blog-mcp/tests/fixtures/posts.json'), 'utf-8'),
  ) as { posts: Record<string, unknown>[] };
  const sortedKeys = (o: object) => Object.keys(o).sort();

  it('builds an index with the same top-level keys as the worker fixture', () => {
    const index = buildMcpIndex([base]);
    expect(sortedKeys(index)).toEqual(sortedKeys(fixture));
  });

  it('builds posts with the same keys as the worker fixture posts', () => {
    // modDatetime is optional: the fixture may carry it on some posts only.
    const withMod = toMcpPost({ ...base, modDatetime: new Date('2026-05-01T00:00:00.000Z') });
    const fixtureKeys = new Set(fixture.posts.flatMap(sortedKeys));
    expect(sortedKeys(withMod)).toEqual([...fixtureKeys].sort());
    for (const post of fixture.posts) {
      const required = sortedKeys(post).filter((k) => k !== 'modDatetime');
      expect(required).toEqual(sortedKeys(toMcpPost(base)).filter((k) => k !== 'modDatetime'));
    }
  });
});
