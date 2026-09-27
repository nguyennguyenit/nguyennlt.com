/**
 * Vietnamese-aware ranking on top of Pagefind's syllable search.
 *
 * Pagefind folds tone marks (NFD) and prefix-matches every term, so "thức" also hits "thực",
 * "ngu" hits "người", and `đ` (its own letter, not a marked `d`) never matches "d". Its quoted
 * phrase search returns nothing for Vietnamese. These helpers widen the query for `đ`, pick
 * candidates whose matched words sit next to each other, and re-rank them by whole-phrase
 * matches: tone-exact for words typed with marks, tone-insensitive (incl. đ→d) otherwise.
 */

export interface SearchData {
  url?: unknown;
  content?: unknown;
  excerpt?: unknown;
  meta?: { title?: unknown; category?: unknown; [key: string]: unknown };
  [key: string]: unknown;
}

export interface RankEntry {
  id: string;
  score: number;
  data: SearchData;
}

interface Match {
  index: number;
  end: number;
}

const MAX_D_WORDS = 3;

/**
 * `đ` only starts a Vietnamese syllable, so each word typed with a leading `d` is searched
 * both ways: every combination up to {@link MAX_D_WORDS} such words, else all-d / all-đ.
 */
export function queryVariants(query: string): string[] {
  const words = query.split(/\s+/).filter(Boolean);
  const slots = words.flatMap((word, index) => (/^d/i.test(word) ? [index] : []));
  if (!slots.length) return [words.join(' ')];
  const combine = slots.length <= MAX_D_WORDS;
  const count = combine ? 2 ** slots.length : 2;
  return Array.from({ length: count }, (_, mask) => {
    const next = [...words];
    slots.forEach((slot, bit) => {
      if (!(combine ? (mask >> bit) & 1 : mask)) return;
      const word = next[slot]!;
      next[slot] = (word[0] === 'D' ? 'Đ' : 'đ') + word.slice(1);
    });
    return next.join(' ');
  });
}

/** Number of maximal runs of at least `length` consecutive word positions. */
export function adjacentRuns(positions: readonly number[], length: number): number {
  const sorted = [...new Set(positions)].sort((a, b) => a - b);
  let runs = 0;
  let current = 0;
  for (let i = 0; i < sorted.length; i++) {
    current = i > 0 && sorted[i] === sorted[i - 1]! + 1 ? current + 1 : 1;
    if (current === length) runs += 1;
  }
  return runs;
}

/**
 * Pagefind's own order buries pages that contain the exact phrase (only folded or prefix
 * hits push others up), so a plain top-N cut can drop the best page once the site grows.
 * Positions of matched words are free on each result: pages where `wordCount` of them are
 * adjacent go first, then by Pagefind score. Stable for equal keys.
 */
export function preselect<T extends { score?: number; words?: readonly number[] }>(
  results: readonly T[],
  wordCount: number,
  limit: number,
): T[] {
  if (wordCount <= 1) return results.slice(0, limit);
  return results
    .map((result, order) => ({ result, order, runs: adjacentRuns(result.words ?? [], wordCount) }))
    .sort(
      (a, b) =>
        Number(b.runs > 0) - Number(a.runs > 0) ||
        b.runs - a.runs ||
        (b.result.score ?? 0) - (a.result.score ?? 0) ||
        a.order - b.order,
    )
    .slice(0, limit)
    .map(({ result }) => result);
}

const sameLength = (from: string, to: string) => (to.length === from.length ? to : from);

const foldChar = (ch: string) =>
  ch === 'đ' || ch === 'Đ'
    ? 'd'
    : sameLength(ch, ch.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase());

/** Lowercase without tone marks or đ. Keeps UTF-16 length so offsets map back 1:1. */
export const foldText = (text: string): string => Array.from(text, foldChar).join('');

/** Lowercase. Keeps UTF-16 length so offsets map back 1:1. */
export const lowerText = (text: string): string =>
  Array.from(text, (ch) => sameLength(ch, ch.toLowerCase())).join('');

/** NFC text with lazily computed, memoised folded/lowered keys. */
class KeyedText {
  readonly text: string;
  #folded?: string;
  #lowered?: string;

  constructor(text: string) {
    this.text = text.normalize('NFC');
  }

  get folded(): string {
    return (this.#folded ??= foldText(this.text));
  }

  get lowered(): string {
    return (this.#lowered ??= lowerText(this.text));
  }
}

type PhraseMatcher = (_keyed: KeyedText) => Match[];

function createPhraseMatcher(query: string): PhraseMatcher | null {
  const words = query.normalize('NFC').split(/\s+/).filter(Boolean);
  if (!words.length) return null;
  const exact = words.map((word) => (foldText(word) !== lowerText(word) ? lowerText(word) : null));
  // A consumed boundary group instead of lookbehind: lookbehind needs Safari 16.4+.
  const phrase = words
    .map((word) => foldText(word).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('\\s+');
  const source = `(^|[^\\p{L}\\p{N}])(${phrase})(?![\\p{L}\\p{N}])`;
  return (keyed) => {
    const found: Match[] = [];
    for (const match of keyed.folded.matchAll(new RegExp(source, 'gu'))) {
      const index = match.index! + match[1]!.length;
      const end = index + match[2]!.length;
      // Words typed with tone marks must match them; the rest match any tones.
      if (exact.some((word) => word !== null)) {
        const typed = keyed.lowered.slice(index, end).split(/\s+/);
        if (exact.some((word, i) => word !== null && typed[i] !== word)) continue;
      }
      found.push({ index, end });
    }
    return found;
  };
}

/** Text as Pagefind formats excerpts: `&`, `<`, `>` escaped so only `<mark>` is structural. */
export const escapeExcerptText = (text: string): string =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Inverse of {@link escapeExcerptText}; also reads Pagefind's own excerpts (`<`/`>` only). */
export const decodeExcerptText = (text: string): string =>
  text.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

function phraseExcerpt(content: string, matches: readonly Match[], from: number): string {
  const anchor = matches.find((match) => match.index >= from) ?? matches[0]!;
  let start = Math.max(from <= anchor.index ? from : 0, anchor.index - 80);
  let end = Math.min(content.length, anchor.end + 160);
  // Snap to word boundaries without cutting into the anchor match.
  const startSpace = content.indexOf(' ', start);
  if (start > 0 && startSpace !== -1 && startSpace < anchor.index) start = startSpace + 1;
  const endSpace = content.lastIndexOf(' ', end);
  if (end < content.length && endSpace > anchor.end) end = endSpace;
  let excerpt = start > 0 ? '… ' : '';
  let cursor = start;
  for (const match of matches) {
    if (match.index < start || match.end > end) continue;
    excerpt += `${escapeExcerptText(content.slice(cursor, match.index))}<mark>${escapeExcerptText(content.slice(match.index, match.end))}</mark>`;
    cursor = match.end;
  }
  return `${excerpt}${escapeExcerptText(content.slice(cursor, end))}${end < content.length ? ' …' : ''}`;
}

/**
 * Re-ranks fetched candidates: phrase in title, then phrase in body (more hits first), then
 * the rest; ties keep Pagefind score, then input order. Pages with a body hit get an excerpt
 * centred on the phrase. Folded content is memoised per page id for the session.
 */
export function createRanker() {
  const keyedContent = new Map<string, KeyedText>();
  const keyed = (id: string, content: string) => {
    let entry = keyedContent.get(id);
    if (!entry) keyedContent.set(id, (entry = new KeyedText(content)));
    return entry;
  };

  return (query: string, entries: readonly RankEntry[]): SearchData[] => {
    const match = createPhraseMatcher(query);
    if (!match) return entries.map(({ data }) => data);
    return entries
      .map(({ id, data, score }, order) => {
        const title = typeof data.meta?.title === 'string' ? data.meta.title.normalize('NFC') : '';
        const body = typeof data.content === 'string' ? keyed(id, data.content) : null;
        const bodyMatches = body ? match(body) : [];
        const inTitle = title ? match(new KeyedText(title)).length > 0 : false;
        const tier = inTitle ? 2 : bodyMatches.length ? 1 : 0;
        const excerpt =
          body && bodyMatches.length
            ? phraseExcerpt(
                body.text,
                bodyMatches,
                // Indexed content opens with the title, which is already shown above the excerpt.
                title && body.text.startsWith(title) ? title.length : 0,
              )
            : data.excerpt;
        return { data: { ...data, excerpt }, tier, hits: bodyMatches.length, score, order };
      })
      .sort((a, b) => b.tier - a.tier || b.hits - a.hits || b.score - a.score || a.order - b.order)
      .map(({ data }) => data);
  };
}
