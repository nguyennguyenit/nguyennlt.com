/**
 * Rewrite relative `src="..."` / `href="..."` in HTML to absolute using `siteOrigin`.
 * Used by RSS feed so reader apps render embedded images correctly.
 */
export function rewriteRelativeUrls(html: string, siteOrigin: string): string {
  const origin = siteOrigin.replace(/\/+$/, '');
  return html.replace(/\b(src|href)="(\/[^"]*)"/g, (_m, attr, path) => {
    if (path.startsWith('//')) return `${attr}="${path}"`;
    return `${attr}="${origin}${path}"`;
  });
}
