import { describe, expect, it } from 'vitest';
import { getAuthor, socialLinkSchema } from '@/lib/authors';

describe('author profile', () => {
  const author = getAuthor('nguyennlt');

  it('keeps the approved identity and profile copy', () => {
    expect(author.name).toBe('nguyennlt');
    expect(author.fullName).toBe('Nguyễn Lê Thái Nguyên');
    expect(author.email).toBe('nguyennlt.ncc@gmail.com');
    expect(author.bio).toBe(
      'Solo-builder. 10+ năm kinh nghiệm trong lĩnh vực Digital Marketing. Đam mê nghiên cứu AI & Automation, ứng dụng AI vào ngành.',
    );
    expect(author.homepagePositioning).toEqual({
      lead: 'AI + SEO + Digital Marketing.',
      emphasis: 'Viết về ứng dụng AI trong Digital Marketing',
      emphasisAccent: 'Digital Marketing',
    });
    expect(author.introduction).toEqual([
      'Chào, mình là Nguyên. Một Digital Marketer thuần chủng rồi tự nhiên rẽ sang Vibe Coder lúc nào không hay.',
      'Giờ mình đang lọ mọ ứng dụng AI vào Digital Marketing và Ecommerce. Bạn có cùng đam mê thì vô chém chung.',
      'Không slogan truyền cảm hứng. Chỉ kể chuyện nghề thôi. Bạn học được gì thì học, không học được gì thì too bad, nhá!',
    ]);
    expect(author.expertise).toEqual([
      'Facebook Ads',
      'Google Ads',
      'Tiktok Ads',
      'SEO',
      'AI & Automation',
      'Vibe Coding',
    ]);
    expect(author.topics.length).toBeGreaterThan(0);
    expect('highlights' in author).toBe(false);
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
      { label: 'Facebook', href: 'https://facebook.com/nguyennguyen.uit' },
      { label: 'Substack', href: 'https://substack.com/@nguyennlt' },
      { label: 'GitHub', href: 'https://github.com/nguyennguyenit' },
    ]);
    expect(author.social.map(({ label }) => label)).not.toContain('LinkedIn');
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
