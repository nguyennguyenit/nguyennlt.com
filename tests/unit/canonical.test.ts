import { describe, expect, it } from 'vitest';
import { canonicalUrl } from '@/lib/seo/canonical';

describe('canonicalUrl', () => {
  it('keeps the homepage canonical at the origin root', () => {
    expect(canonicalUrl('/', 'https://nguyennlt.com')).toBe('https://nguyennlt.com/');
  });

  it('adds one trailing slash to static directory routes', () => {
    expect(canonicalUrl('/ai', 'https://nguyennlt.com')).toBe('https://nguyennlt.com/ai/');
    expect(canonicalUrl('/contact/', new URL('https://nguyennlt.com'))).toBe(
      'https://nguyennlt.com/contact/',
    );
  });
});
