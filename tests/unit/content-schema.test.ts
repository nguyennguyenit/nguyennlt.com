import { describe, it, expect } from 'vitest';
import { blogSchema } from '@/lib/content-schema';

const valid = {
  title: 'Hello',
  description: 'A concise description under 160 chars.',
  pubDatetime: new Date('2026-04-22'),
  category: 'AI',
};

describe('blogSchema', () => {
  it('parses minimal valid frontmatter with defaults', () => {
    const parsed = blogSchema.parse(valid);
    expect(parsed.draft).toBe(false);
    expect(parsed.featured).toBe(false);
    expect(parsed.author).toBe('nguyennlt');
    expect(parsed.lang).toBe('vi');
    expect(parsed.tags).toEqual([]);
  });

  it('rejects description longer than 160 chars', () => {
    expect(() => blogSchema.parse({ ...valid, description: 'a'.repeat(161) })).toThrow();
  });

  it('rejects unknown category', () => {
    expect(() => blogSchema.parse({ ...valid, category: 'crypto' })).toThrow();
  });

  it('coerces date strings', () => {
    const parsed = blogSchema.parse({ ...valid, pubDatetime: '2026-04-22' });
    expect(parsed.pubDatetime).toBeInstanceOf(Date);
  });

  it('rejects title longer than 120 chars', () => {
    expect(() => blogSchema.parse({ ...valid, title: 'x'.repeat(121) })).toThrow();
  });

  it('accepts optional seoTitle up to 60 chars', () => {
    const parsed = blogSchema.parse({ ...valid, seoTitle: 'AI Agent khác chatbot ở điểm nào?' });
    expect(parsed.seoTitle).toBe('AI Agent khác chatbot ở điểm nào?');
  });

  it('rejects seoTitle longer than 60 chars', () => {
    expect(() => blogSchema.parse({ ...valid, seoTitle: 'x'.repeat(61) })).toThrow();
  });

  it('accepts lang=en', () => {
    const parsed = blogSchema.parse({ ...valid, lang: 'en' });
    expect(parsed.lang).toBe('en');
  });

  it.each(['', '   '])('rejects an empty ogImage override: %j', (ogImage) => {
    expect(() => blogSchema.parse({ ...valid, ogImage })).toThrow();
  });
});
