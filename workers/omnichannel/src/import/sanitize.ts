import { INVISIBLE_RE_G } from "../schema/patterns";

/** NFC, drop invisible code points, collapse whitespace, trim. */
export function clean(s: string): string {
  return s.normalize("NFC").replace(INVISIBLE_RE_G, "").replace(/\s+/g, " ").trim();
}
