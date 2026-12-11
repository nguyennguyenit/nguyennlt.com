import { normalizeVi } from "../core/normalize";

/** Fraction of chunks above which a term is left out of the index (Vietnamese function words). */
export const STOP_DF = 0.4;

/** Diacritic- and case-insensitive tokens. */
export function tokenize(s: string): string[] {
  return normalizeVi(s)
    .split(/[^\p{L}\p{N}]+/u)
    .filter((t) => t.length > 0);
}

const foldCache = new Map<string, string>();

/** `normalizeVi` per code unit, so indexes into the result are indexes into `s`. */
export function foldKeepLength(s: string): string {
  return s.replace(/[^\x20-\x7E]|[A-Z]/g, (ch) => {
    let f = foldCache.get(ch);
    if (f === undefined) {
      const n = normalizeVi(ch);
      // Anything that does not fold to exactly one code unit stays as is.
      f = n.length === 1 ? n : ch;
      foldCache.set(ch, f);
    }
    return f;
  });
}
