import { describe, expect, it } from 'vitest';
import { resolvePostCover } from '@/lib/post-cover';

describe('resolvePostCover', () => {
  it('uses a non-empty article image', () => {
    expect(resolvePostCover(' /images/blog/example.webp ')).toEqual({
      kind: 'image',
      src: '/images/blog/example.webp',
    });
  });

  it.each([undefined, '', '   '])('uses the category fallback for %s', (ogImage) => {
    expect(resolvePostCover(ogImage)).toEqual({ kind: 'fallback' });
  });
});
