import { describe, it, expect } from 'vitest';
import { articleSchemaImage, firstBodyImage } from '@/lib/seo/article-image';

const site = 'https://nguyennlt.com';

describe('firstBodyImage', () => {
  it('returns the first image, ignoring images inside fenced code', () => {
    const body = [
      '> **Trả lời nhanh:** câu trả lời.',
      '',
      '```md',
      '![ví dụ](/images/blog/x/in-code.webp)',
      '```',
      '',
      '![Sơ đồ (hai cột)](/images/blog/x/hero.webp "Tiêu đề")',
      '',
      '![Ảnh sau](/images/blog/x/later.webp)',
    ].join('\n');
    expect(firstBodyImage(body)).toBe('/images/blog/x/hero.webp');
  });

  it('returns undefined when the body has no image', () => {
    expect(firstBodyImage('Chỉ có chữ, và một [link](/ai/x).')).toBeUndefined();
  });
});

describe('articleSchemaImage', () => {
  const body = '![Hero](/images/blog/x/hero.webp)';

  it('prefers the author-set ogImage over the body image', () => {
    expect(articleSchemaImage('/images/blog/x/cover.webp', body, site)).toBe(
      'https://nguyennlt.com/images/blog/x/cover.webp',
    );
  });

  it('falls back to the first body image, made absolute', () => {
    expect(articleSchemaImage(undefined, body, site)).toBe(
      'https://nguyennlt.com/images/blog/x/hero.webp',
    );
  });

  it('omits the image instead of using the generated title card', () => {
    expect(articleSchemaImage(undefined, 'Không có ảnh.', site)).toBeUndefined();
  });
});
