/** Vietnamese text helpers shared by the keyword skills. */

/** Canonical composed form; the form every stored keyword and comparison starts from. */
export function nfc(text) {
  return String(text).normalize("NFC");
}

const MARK = /\p{M}/u;

/**
 * True when the code point has a non-zero canonical combining class, like Python's
 * `unicodedata.combining(c) != 0`. A mark with class k is reordered against a mark of
 * class 1 (k > 1) or class 230 (k < 230) under NFD; class 0 never is.
 */
function isCombining(ch) {
  if (!MARK.test(ch)) return false;
  const after = ch + "\u0334";
  if (after.normalize("NFD") !== after) return true;
  const before = "\u0300" + ch;
  return before.normalize("NFD") !== before;
}

/**
 * Exact port of Python `''.join(c for c in unicodedata.normalize('NFKD', s) if not unicodedata.combining(c))`.
 * Keeps `đ`/`Đ` (they have no decomposition), so `đầu` and `dầu` stay distinct. Python-parity code only.
 */
export function stripAccentsPy(text) {
  let out = "";
  for (const ch of String(text).normalize("NFKD")) {
    if (!isCombining(ch)) out += ch;
  }
  return out;
}

/** Accent-insensitive form for new code: drops all marks and maps `đ`→`d`. */
export function fold(text) {
  return String(text)
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D");
}

/**
 * Case-insensitive regex that matches `pattern` only between non-letters. ASCII `\b` treats
 * `ă`, `ề`... as non-word characters and would cut Vietnamese words in the middle.
 */
export function viWordRegex(pattern) {
  return new RegExp(`(?<![\\p{L}\\p{M}\\p{N}_])(?:${pattern})(?![\\p{L}\\p{M}\\p{N}_])`, "iu");
}
