import { describe, it, expect } from 'vitest';
import path from 'node:path';
import { z } from 'zod';
import { blogSchema } from '@/lib/content-schema';
import { collectPosts, HANDLED_FRONTMATTER_FIELDS } from '@/lib/ai-search/collect-posts';

/**
 * Guard: when `blogSchema` grows a required field (no default, not optional),
 * the llms integration's `collectPosts` must be taught to read it —
 * otherwise llms.txt silently drops data.
 *
 * This test fails when:
 *   1. A new required field is added to blogSchema
 *   2. It is NOT listed in HANDLED_FRONTMATTER_FIELDS
 *
 * Fix: read the field in `collect-posts.ts` and add its name to the list.
 */
describe('llms-integration schema drift guard', () => {
  it('every required frontmatter field is read by collectPosts', () => {
    const shape = blogSchema.shape as Record<string, z.ZodTypeAny>;
    const requiredNoDefault: string[] = [];

    for (const [key, zType] of Object.entries(shape)) {
      const isOptional = zType.isOptional?.() === true || zType instanceof z.ZodOptional;
      const hasDefault = zType instanceof z.ZodDefault;
      if (!isOptional && !hasDefault) requiredNoDefault.push(key);
    }

    for (const field of requiredNoDefault) {
      expect(
        HANDLED_FRONTMATTER_FIELDS,
        `schema field "${field}" is required but not handled by llms integration`,
      ).toContain(field);
    }
  });

  it('collectPosts includes published posts and excludes the repository draft fixtures', async () => {
    const posts = await collectPosts(path.resolve(process.cwd(), 'src/content/blog'));
    const slugs = posts.map(({ slug }) => slug);

    expect(slugs).toContain('goclaw-la-gi');
    expect(slugs).toContain('vi-sao-ai-agent-can-platform-thay-vi-prompt');
    expect(slugs).toContain('ai-agent-khac-chatbot-o-diem-nao');
    expect(slugs).toContain('memory-trong-ai-agent-context-window');
    expect(slugs).toContain('rag-co-du-cho-ai-agent');
    expect(slugs).not.toContain('sample-ai-trends-2026');
    expect(slugs).not.toContain('sample-technical-seo');
    expect(slugs).not.toContain('sample-funnel-basics');
  });

  it('every frontmatter field is read by collectPosts (not only required ones)', () => {
    const shape = Object.keys(blogSchema.shape);
    const consumed = ['ogImage', 'featured'];
    for (const field of shape) {
      if (consumed.includes(field)) continue;
      expect(HANDLED_FRONTMATTER_FIELDS, `schema field "${field}" is not handled`).toContain(field);
    }
  });

  it('collectPosts returns tags, lang, author and a trimmed body', async () => {
    const posts = await collectPosts(path.resolve(process.cwd(), 'src/content/blog'));
    const post = posts.find(({ slug }) => slug === 'goclaw-la-gi');
    expect(post).toBeDefined();
    expect(Array.isArray(post!.tags)).toBe(true);
    expect(['vi', 'en']).toContain(post!.lang);
    expect(post!.author.length).toBeGreaterThan(0);
    expect(post!.body).toBe(post!.body.trim());
    expect(post!.body.length).toBeGreaterThan(0);
  });
});
