/** Indel-based similarity, equal to `int(rapidfuzz.fuzz.ratio(a, b))`. */

/** Length of the longest common subsequence of two code point arrays. */
function lcsLength(a, b) {
  if (a.length < b.length) [a, b] = [b, a];
  let prev = new Int32Array(b.length + 1);
  let cur = new Int32Array(b.length + 1);
  for (let i = 1; i <= a.length; i++) {
    const ai = a[i - 1];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = ai === b[j - 1] ? prev[j - 1] + 1 : Math.max(prev[j], cur[j - 1]);
    }
    [prev, cur] = [cur, prev];
  }
  return prev[b.length];
}

/** Integer 0-100 similarity on code points; two empty strings score 100. */
export function ratio(a, b) {
  const x = Array.from(String(a), (c) => c.codePointAt(0));
  const y = Array.from(String(b), (c) => c.codePointAt(0));
  const total = x.length + y.length;
  if (total === 0) return 100;
  const indel = total - 2 * lcsLength(x, y);
  return Math.trunc((1 - indel / total) * 100);
}
