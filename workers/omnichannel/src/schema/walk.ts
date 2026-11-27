/** Calls `visit(value, path)` for every string reachable from `value` (object keys excluded). */
export function walkStrings(value: unknown, visit: (s: string, path: string) => void, path = "$"): void {
  if (typeof value === "string") {
    visit(value, path);
  } else if (Array.isArray(value)) {
    value.forEach((v, i) => walkStrings(v, visit, `${path}[${i}]`));
  } else if (value !== null && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) walkStrings(v, visit, `${path}.${k}`);
  }
}
