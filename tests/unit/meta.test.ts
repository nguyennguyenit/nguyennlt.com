import { describe, it, expect } from 'vitest';
import { buildMetaTags } from '@/lib/seo/meta';

const base = {
  title: 'Hello',
  description: 'Desc',
  url: 'https://x/a',
};

describe('buildMetaTags', () => {
  it('emits description meta when present', () => {
    const tags = buildMetaTags(base);
    expect(tags.find((t) => t.name === 'description')?.content).toBe('Desc');
  });

  it('og:type = website by default, article when isArticle', () => {
    const wt = buildMetaTags(base);
    expect(wt.find((t) => t.property === 'og:type')?.content).toBe('website');
    const at = buildMetaTags({ ...base, isArticle: true });
    expect(at.find((t) => t.property === 'og:type')?.content).toBe('article');
  });

  it('twitter:card = summary_large_image when image present', () => {
    const tags = buildMetaTags({ ...base, image: 'https://x/og.png' });
    expect(tags.find((t) => t.name === 'twitter:card')?.content).toBe(
      'summary_large_image',
    );
    expect(tags.find((t) => t.property === 'og:image')?.content).toBe(
      'https://x/og.png',
    );
  });

  it('twitter:card = summary when no image', () => {
    const tags = buildMetaTags(base);
    expect(tags.find((t) => t.name === 'twitter:card')?.content).toBe('summary');
  });

  it('emits article:published_time when provided', () => {
    const tags = buildMetaTags({ ...base, isArticle: true, publishedTime: '2026-04-22' });
    expect(tags.find((t) => t.property === 'article:published_time')?.content).toBe(
      '2026-04-22',
    );
  });

  it('allows large image previews on every page', () => {
    const tags = buildMetaTags(base);
    expect(tags.find((t) => t.name === 'robots')?.content).toBe('max-image-preview:large');
  });
});
