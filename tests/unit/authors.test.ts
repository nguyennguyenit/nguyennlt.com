import { describe, expect, it } from 'vitest';
import { getAuthor, socialLinkSchema } from '@/lib/authors';

describe('author profile', () => {
  const author = getAuthor('Nguyễn NLT');

  it('keeps the approved identity and profile copy', () => {
    expect(author.name).toBe('Nguyễn NLT');
    expect(author.fullName).toBe('Nguyễn Lê Thái Nguyên');
    expect(author.bio).toBe(
      'AI + SEO + Digital Marketing. Viết về tech và growth cho thị trường Việt Nam.',
    );
    expect(author.homepagePositioning).toEqual({
      lead: 'AI + SEO + Digital Marketing.',
      emphasis: 'Viết về tech và growth cho thị trường Việt Nam.',
    });
    expect(author.introduction).toBeTruthy();
    expect(author.expertise).toEqual(['AI', 'SEO', 'Digital Marketing']);
    expect(author.topics.length).toBeGreaterThan(0);
    expect(author.highlights).toEqual([
      'Tư vấn và triển khai SEO cho website nha khoa, giáo dục và du lịch.',
      'Xây dựng hệ thống nội dung và quy trình Obsidian để duy trì 1–2 bài mỗi tuần.',
    ]);
  });

  it('uses the supplied portrait with intrinsic metadata', () => {
    expect(author.avatar).toEqual({
      src: '/images/profile/nguyen-nlt.webp',
      alt: 'Chân dung Nguyễn Lê Thái Nguyên',
      width: 720,
      height: 720,
    });
  });

  it('publishes only the approved HTTPS social profiles', () => {
    expect(author.social).toEqual([
      { label: 'GitHub', href: 'https://github.com/nguyennguyenit' },
      { label: 'LinkedIn', href: 'https://linkedin.com/in/nguyennlt' },
    ]);
    expect(author.social.map(({ label }) => label)).not.toContain('Facebook');
  });

  it.each(['http://example.com', 'mailto:test@example.com', '//example.com'])(
    'rejects non-HTTPS social destinations: %s',
    (href) => {
      expect(() => socialLinkSchema.parse({ label: 'Unsafe', href })).toThrow();
    },
  );

  it('preserves the existing unknown-author fallback', () => {
    expect(getAuthor('Unknown')).toBe(author);
  });
});
