/** Build the absolute URL served directly by static directory routes. */
export function canonicalUrl(pathname: string, site: URL | string): string {
  const origin = typeof site === 'string' ? new URL(site).origin : site.origin;
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const clean = normalized === '/' ? '/' : `${normalized.replace(/\/+$/, '')}/`;
  return `${origin}${clean.startsWith('/') ? '' : '/'}${clean}`;
}
