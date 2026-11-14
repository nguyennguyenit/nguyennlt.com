import { categorySlug, postUrl, type Category } from '../category.ts';
import { canonicalUrl } from '../seo/canonical.ts';

/** Fields needed to address a post's Markdown copy and render it. */
export interface MarkdownCopyInput {
  title: string;
  description: string;
  category: Category;
  slug: string;
  pubDatetime: Date;
  modDatetime?: Date;
  body: string;
}

/** Site-relative path of a post's Markdown copy: `/ai/<slug>.md`. */
export const markdownPath = (category: Category, slug: string): string =>
  `/${categorySlug(category)}/${slug}.md`;

/** Absolute URL of a post's Markdown copy (no trailing slash). */
export function markdownUrl(category: Category, slug: string, site: URL | string): string {
  const origin = typeof site === 'string' ? new URL(site).origin : site.origin;
  return `${origin}${markdownPath(category, slug)}`;
}

/** Canonical HTML URL of a post (trailing slash, same as `<link rel="canonical">`). */
export const postCanonicalUrl = (category: Category, slug: string, site: URL | string): string =>
  canonicalUrl(postUrl(category, slug), site);

// Vietnam calendar day (YYYY-MM-DD), same as the dates the HTML pages show.
const vietnamDay = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Ho_Chi_Minh',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});
const day = (d: Date): string => {
  const part = (type: string): string => vietnamDay.formatToParts(d).find((p) => p.type === type)!.value;
  return `${part('year')}-${part('month')}-${part('day')}`;
};

/** Body of `/<category>/<slug>.md`: title, description, canonical + dates, then raw Markdown. */
export function buildPostMarkdown(post: MarkdownCopyInput, site: URL | string): string {
  const lines = [
    `# ${post.title}`,
    '',
    `> ${post.description}`,
    '',
    `Canonical: ${postCanonicalUrl(post.category, post.slug, site)}`,
    `Published: ${day(post.pubDatetime)}`,
  ];
  if (post.modDatetime) lines.push(`Modified: ${day(post.modDatetime)}`);
  lines.push('', post.body, '');
  return lines.join('\n');
}
