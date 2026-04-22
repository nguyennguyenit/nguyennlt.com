export type Category = 'AI' | 'SEO' | 'DigitalMarketing';

const CATEGORY_SLUG = {
  AI: 'ai',
  SEO: 'seo',
  DigitalMarketing: 'digital-marketing',
} as const satisfies Record<Category, string>;

export const CATEGORY_SLUGS_ARRAY = Object.values(CATEGORY_SLUG) as readonly string[];

export const categorySlug = (c: Category): string => CATEGORY_SLUG[c];

export const categoryUrl = (c: Category): string => `/${CATEGORY_SLUG[c]}`;

export const postUrl = (c: Category, slug: string): string =>
  `/${CATEGORY_SLUG[c]}/${slug}`;
