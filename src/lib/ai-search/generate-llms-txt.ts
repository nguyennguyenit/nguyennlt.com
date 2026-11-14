import { categoryUrl, postUrl, type Category } from '../category.ts';
import { canonicalUrl } from '../seo/canonical.ts';
import { markdownUrl } from './markdown-copy.ts';

export interface LlmsPostInput {
  title: string;
  description: string;
  category: Category;
  slug: string;
  pubDatetime: Date;
  body?: string;
}

export interface LlmsOptions {
  siteName?: string;
  siteUrl: string;
  authorName?: string;
}

const CATEGORIES: Category[] = ['AI', 'SEO', 'DigitalMarketing'];
const CATEGORY_LABELS: Record<Category, string> = {
  AI: 'AI',
  SEO: 'SEO',
  DigitalMarketing: 'Digital Marketing',
};

export function buildLlmsTxt(posts: LlmsPostInput[], opts: LlmsOptions): string {
  const siteName = opts.siteName ?? 'nguyennlt';
  const nowIso = new Date().toISOString().slice(0, 10);
  const origin = opts.siteUrl;

  const sorted = [...posts].sort(
    (a, b) => b.pubDatetime.getTime() - a.pubDatetime.getTime(),
  );

  const header = [
    `# ${siteName}`,
    '',
    `> AI, SEO và Digital Marketing cho thị trường Việt Nam.`,
    '',
  ].join('\n');

  const categorySection = [
    '## Categories',
    '',
    ...CATEGORIES.map(
      (c) => `- [${CATEGORY_LABELS[c]}](${canonicalUrl(categoryUrl(c), origin)})`,
    ),
    '',
  ].join('\n');

  const postsSection = [
    '## Posts',
    '',
    ...sorted.map(
      (p) =>
        `- [${p.title}](${canonicalUrl(postUrl(p.category, p.slug), origin)}) — ${p.description} ([Markdown](${markdownUrl(p.category, p.slug, origin)}))`,
    ),
    '',
  ].join('\n');

  const mcpSection = [
    '## MCP',
    '',
    `- Endpoint: ${new URL(origin).origin}/mcp (read-only, no auth)`,
    '- Tools: search, list, get',
    `- Setup: ${canonicalUrl('/ket-noi-mcp', origin)}`,
    '',
  ].join('\n');

  const footer = `Generated: ${nowIso}`;

  return [header, categorySection, postsSection, mcpSection, footer].join('\n');
}

export function buildLlmsFullTxt(posts: LlmsPostInput[], opts: LlmsOptions): string {
  const siteName = opts.siteName ?? 'nguyennlt';
  const nowIso = new Date().toISOString().slice(0, 10);
  const origin = opts.siteUrl;

  const sorted = [...posts].sort(
    (a, b) => b.pubDatetime.getTime() - a.pubDatetime.getTime(),
  );

  const parts: string[] = [`# ${siteName} — Full content archive`, ''];

  for (const p of sorted) {
    parts.push(
      `## ${p.title}`,
      '',
      `URL: ${canonicalUrl(postUrl(p.category, p.slug), origin)}`,
      `Category: ${CATEGORY_LABELS[p.category]}`,
      `Published: ${p.pubDatetime.toISOString().slice(0, 10)}`,
      '',
      p.body ?? p.description,
      '',
      '---',
      '',
    );
  }

  parts.push(`Generated: ${nowIso}`);
  return parts.join('\n');
}
