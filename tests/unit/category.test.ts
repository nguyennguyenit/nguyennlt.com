import { describe, it, expect } from 'vitest';
import {
  categorySlug,
  categoryLabel,
  categoryUrl,
  postUrl,
  CATEGORY_SLUGS_ARRAY,
} from '@/lib/category';

describe('category helpers', () => {
  it('maps enum to kebab slug', () => {
    expect(categorySlug('AI')).toBe('ai');
    expect(categorySlug('SEO')).toBe('seo');
    expect(categorySlug('DigitalMarketing')).toBe('digital-marketing');
  });

  it('maps enum to a human label', () => {
    expect(categoryLabel('AI')).toBe('AI');
    expect(categoryLabel('SEO')).toBe('SEO');
    expect(categoryLabel('DigitalMarketing')).toBe('Digital Marketing');
  });

  it('builds category URL (no /blog/ prefix)', () => {
    expect(categoryUrl('AI')).toBe('/ai');
    expect(categoryUrl('DigitalMarketing')).toBe('/digital-marketing');
  });

  it('builds post URL', () => {
    expect(postUrl('SEO', 'technical-seo-2026')).toBe('/seo/technical-seo-2026');
  });

  it('CATEGORY_SLUGS_ARRAY contains all three', () => {
    expect(CATEGORY_SLUGS_ARRAY).toEqual(['ai', 'seo', 'digital-marketing']);
  });
});
