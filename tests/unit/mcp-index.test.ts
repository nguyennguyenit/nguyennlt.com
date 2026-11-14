import { describe, it, expect } from 'vitest';
import path from 'node:path';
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
