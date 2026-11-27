/**
 * The single definition of the "no trace of the source" patterns.
 * Every scanner, sanitizer, test and e2e spec imports from here.
 */
export const BRAND_RE = /\bnoti\b|noti\.vn|noti\s*education|go\.noti/i;
export const SOURCE_ID_RE = /\bP[0-5]_[A-Z0-9]{2,}\b/;
export const INVISIBLE_RE = /[\u00AD\u200B-\u200F\u202A-\u202E\u2060-\u2064\uFEFF]/;
export const INVISIBLE_RE_G = new RegExp(INVISIBLE_RE.source, "g");

export type ScanHit = "BRAND" | "SOURCE_ID" | "INVISIBLE";

/** Returns the names of the patterns that match `s`. */
export function scanText(s: string): ScanHit[] {
  const hits: ScanHit[] = [];
  if (BRAND_RE.test(s)) hits.push("BRAND");
  if (SOURCE_ID_RE.test(s)) hits.push("SOURCE_ID");
  if (INVISIBLE_RE.test(s)) hits.push("INVISIBLE");
  return hits;
}
