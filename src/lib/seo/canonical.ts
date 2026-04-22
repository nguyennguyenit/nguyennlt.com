/**
 * Build absolute canonical URL. Strips trailing slash (except root).
 */
export function canonicalUrl(pathname: string, site: URL | string): string {
  const origin = typeof site === 'string' ? new URL(site).origin : site.origin;
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  return `${origin}${clean.startsWith('/') ? '' : '/'}${clean}`;
}
