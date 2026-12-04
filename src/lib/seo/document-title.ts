/** Unicode code-point length — Vietnamese NFC letters count as one. */
export function charCount(value: string): number {
  return [...value].length;
}

/** Google SERP listings are typically ~50–60 characters before truncation. */
export const SERP_TITLE_MAX = 60;

/**
 * Document `<title>` for an article. Visible H1 stays `title`.
 * `seoTitle` wins when editors set it; otherwise a long H1 is shortened
 * at a word boundary so the SERP title fits ~60 characters.
 */
export function resolveSeoTitle(title: string, seoTitle?: string): string {
  const override = seoTitle?.trim();
  if (override) return override;
  if (charCount(title) <= SERP_TITLE_MAX) return title;
  return truncateAtWordBoundary(title, SERP_TITLE_MAX);
}

export function withSiteName(title: string, siteName = 'nguyennlt.com'): string {
  const suffix = ` — ${siteName}`;
  if (title.endsWith(suffix)) return title;
  return `${title}${suffix}`;
}

export function truncateAtWordBoundary(value: string, max: number): string {
  const chars = [...value];
  if (chars.length <= max) return value;

  const next = chars[max];
  let slice = chars.slice(0, max);
  const endedAtBoundary = next === undefined || /\s/u.test(next);
  if (!endedAtBoundary) {
    const cut = slice.join('').replace(/\s+\S*$/u, '');
    if (charCount(cut) >= Math.min(40, max - 15)) {
      slice = [...cut];
    }
  }

  return slice
    .join('')
    .replace(/[\s,;:–—-]+$/u, '')
    .trim();
}
