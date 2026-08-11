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

/** Infer an RSS enclosure MIME type from an image URL without reading the asset. */
export function imageMimeType(imageUrl: string): string {
  let pathname: string;
  try {
    pathname = new URL(imageUrl, 'https://nguyennlt.invalid').pathname.toLowerCase();
  } catch {
    return 'application/octet-stream';
  }
  if (pathname.endsWith('.webp')) return 'image/webp';
  if (pathname.endsWith('.png')) return 'image/png';
  if (pathname.endsWith('.jpg') || pathname.endsWith('.jpeg')) return 'image/jpeg';
  if (pathname.endsWith('.gif')) return 'image/gif';
  if (pathname.endsWith('.avif')) return 'image/avif';
  if (pathname.endsWith('.svg')) return 'image/svg+xml';
  return 'application/octet-stream';
}
