import type { UrlKind } from "./types";

export function urlFor(baseUrl: string, kind: UrlKind, id: string): string {
  return `${baseUrl}/?${kind}=${encodeURIComponent(id)}`;
}
