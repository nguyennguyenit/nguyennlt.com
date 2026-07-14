import type { CollectionEntry } from 'astro:content';
import type { Category } from './category';

export type BlogEntry = CollectionEntry<'blog'>;

export function filterNonDraft<T extends { data: { draft?: boolean } }>(
  items: readonly T[],
): T[] {
  return items.filter((i) => !i.data.draft);
}

export function sortByDateDesc<T extends { data: { pubDatetime: Date } }>(
  items: readonly T[],
): T[] {
  return [...items].sort(
    (a, b) => b.data.pubDatetime.getTime() - a.data.pubDatetime.getTime(),
  );
}

export function selectFeaturedPost<
  T extends { data: { draft?: boolean; featured?: boolean; pubDatetime: Date } },
>(items: readonly T[]): T | undefined {
  const published = sortByDateDesc(filterNonDraft(items));
  return published.find((item) => item.data.featured) ?? published[0];
}

export function byCategory<T extends { data: { category: Category } }>(
  items: readonly T[],
  category: Category,
): T[] {
  return items.filter((i) => i.data.category === category);
}

export function byTag<T extends { data: { tags: string[] } }>(
  items: readonly T[],
  tag: string,
): T[] {
  return items.filter((i) => i.data.tags.includes(tag));
}

export interface Page<T> {
  items: T[];
  page: number;
  totalPages: number;
  total: number;
  pageSize: number;
}

export function paginate<T>(items: readonly T[], page: number, pageSize: number): Page<T> {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    page: safePage,
    totalPages,
    total,
    pageSize,
  };
}

export function uniqueTags<T extends { data: { tags: string[] } }>(
  items: readonly T[],
): string[] {
  const set = new Set<string>();
  for (const i of items) for (const t of i.data.tags) set.add(t);
  return [...set].sort();
}

/** From a post entry id like `ai/my-post`, return the slug part `my-post`. */
export function postSlug(id: string): string {
  const [, ...rest] = id.split('/');
  return rest.join('/') || id;
}
