/**
 * Strip leading `YYYY-MM-DD-` date prefix from the final path segment
 * of a content entry id. Idempotent when no prefix present.
 *
 * Example: `ai/2026-05-01-my-post` → `ai/my-post`
 */
export function stripDatePrefix(entryId: string): string {
  return entryId.replace(/(^|\/)\d{4}-\d{2}-\d{2}-/, '$1');
}
