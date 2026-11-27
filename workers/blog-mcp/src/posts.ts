import { createRanker, decodeExcerptText, foldText, type RankEntry } from "../../../src/lib/search/phrase-rank";
import index from "../generated/posts.json";
import type { McpIndex, McpPost, PostMeta } from "./types";

const data = index as McpIndex;

export const posts: readonly McpPost[] = data.posts;
export const siteUrl = data.site.url;

export const CATEGORY_SLUGS = ["ai", "seo", "digital-marketing"] as const;

export const SEARCH_DEFAULT_LIMIT = 5;
export const SEARCH_MAX_LIMIT = 20;
export const LIST_DEFAULT_LIMIT = 20;
export const LIST_MAX_LIMIT = 50;

/** Input caps: the fallback scans every post once per word, so bound query size on this public endpoint. */
export const MAX_QUERY_LENGTH = 200;
export const MAX_FIELD_LENGTH = 300;
const MAX_FALLBACK_WORDS = 8;

const clamp = (value: number | undefined, fallback: number, max: number) => Math.min(Math.max(value ?? fallback, 1), max);

export function meta({ body: _body, ...rest }: McpPost): PostMeta {
  return rest;
}

export interface SearchResult {
  slug: string;
  category: McpPost["category"];
  title: string;
  description: string;
  url: string;
  markdownUrl: string;
  pubDatetime: string;
  excerpt: string;
}

// Entries are static per isolate; the ranker memoises folded content per id.
const entries: RankEntry[] = posts.map((post) => ({
  id: post.url,
  score: 0,
  // Content opens with the title like the Pagefind index, so the ranker skips it when picking an excerpt.
  data: { url: post.url, content: `${post.title}\n${post.description}\n${post.body}`, meta: { title: post.title }, excerpt: "" },
}));
const byUrl = new Map(posts.map((post) => [post.url, post]));
const rank = createRanker();

/** Plain-text excerpt: the ranker's `<mark>` markup and HTML escapes removed. */
const plainExcerpt = (html: string) => decodeExcerptText(html.replace(/<\/?mark>/g, ""));

/** Posts that contain `query` as a whole phrase, best first (title hits, then body hits). */
function phraseHits(query: string): { post: McpPost; excerpt: string }[] {
  return rank(query, entries).flatMap((entry) => {
    const excerpt = typeof entry.excerpt === "string" ? entry.excerpt : "";
    const post = byUrl.get(String(entry.url));
    return post && excerpt.includes("<mark>") ? [{ post, excerpt: plainExcerpt(excerpt) }] : [];
  });
}

/**
 * Whole-phrase matches first (the ranking the site search uses). When they do not fill `limit`,
 * posts matching individual words follow, most distinct words first, so a loose query still finds something.
 */
export function search(query: string, limit?: number): SearchResult[] {
  const max = clamp(limit, SEARCH_DEFAULT_LIMIT, SEARCH_MAX_LIMIT);
  const hits = phraseHits(query);
  const seen = new Set(hits.map(({ post }) => post.url));
  const words = [...new Set(query.split(/\s+/).filter((word) => foldText(word).length > 1))].slice(0, MAX_FALLBACK_WORDS);
  if (hits.length < max && words.length > 1) {
    const partial = new Map<string, { post: McpPost; excerpt: string; matched: number; order: number }>();
    for (const word of words) {
      for (const hit of phraseHits(word)) {
        if (seen.has(hit.post.url)) continue;
        const current = partial.get(hit.post.url);
        if (current) current.matched += 1;
        else partial.set(hit.post.url, { ...hit, matched: 1, order: partial.size });
      }
    }
    hits.push(...[...partial.values()].sort((a, b) => b.matched - a.matched || a.order - b.order));
  }
  return hits.slice(0, max).map(({ post, excerpt }) => ({
    slug: post.slug,
    category: post.category,
    title: post.title,
    description: post.description,
    url: post.url,
    markdownUrl: post.markdownUrl,
    pubDatetime: post.pubDatetime,
    excerpt,
  }));
}

export interface ListFilter {
  category?: (typeof CATEGORY_SLUGS)[number];
  tag?: string;
  limit?: number;
  offset?: number;
}

/** Posts are already newest first in the index. */
export function list({ category, tag, limit, offset }: ListFilter): { total: number; posts: PostMeta[] } {
  const wanted = tag === undefined ? undefined : foldText(tag.trim());
  const matching = posts.filter(
    (post) => (!category || post.categorySlug === category) && (wanted === undefined || post.tags.some((t) => foldText(t) === wanted)),
  );
  const start = Math.max(offset ?? 0, 0);
  return { total: matching.length, posts: matching.slice(start, start + clamp(limit, LIST_DEFAULT_LIMIT, LIST_MAX_LIMIT)).map(meta) };
}

export type GetOutcome = { post: McpPost } | { error: string };

const NOT_FOUND_HINT = "Gọi `search` (theo từ khoá) hoặc `list` (theo chuyên mục/thẻ) để lấy `slug` hoặc `url` hợp lệ.";

/** `https://nguyennlt.com/ai/foo/`, `/ai/foo.md`, `ai/foo?x#y` -> `ai/foo`. */
function pathFromUrl(input: string): string | undefined {
  try {
    const url = new URL(input, siteUrl);
    if (url.origin !== siteUrl) return undefined;
    return url.pathname.replace(/^\/+|\/+$/g, "").replace(/\.md$/, "");
  } catch {
    return undefined;
  }
}

export function get({ url, slug }: { url?: string; slug?: string }): GetOutcome {
  const given = url?.trim() || slug?.trim();
  if (!given) return { error: `Cần truyền \`url\` hoặc \`slug\`. ${NOT_FOUND_HINT}` };
  const notFound = { error: `Không tìm thấy bài viết cho ${JSON.stringify(given)}. ${NOT_FOUND_HINT}` };
  const key = url?.trim() ? pathFromUrl(url.trim()) : given.replace(/^\/+|\/+$/g, "").replace(/\.md$/, "");
  const parts = key ? key.split("/") : [];
  if (parts.length < 1 || parts.length > 2 || parts.some((part) => !part)) return notFound;
  const matches = parts.length === 1 ? posts.filter((p) => p.slug === parts[0]) : posts.filter((p) => p.categorySlug === parts[0] && p.slug === parts[1]);
  if (matches.length === 1) return { post: matches[0]! };
  if (matches.length > 1) {
    return { error: `Slug "${parts[0]}" trùng ở nhiều chuyên mục: ${matches.map((p) => p.url).join(", ")}. Truyền \`url\` hoặc \`slug\` dạng "<chuyên-mục>/<slug>".` };
  }
  return notFound;
}
