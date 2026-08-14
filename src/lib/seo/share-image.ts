const DEFAULT_SHARE_PATH = '/images/profile/nguyen-nlt.webp';

/** Absolute URL for the site-wide share image (author portrait). */
export function defaultShareImage(site: string): string {
  const origin = new URL(site.endsWith('/') ? site : `${site}/`).origin;
  return `${origin}${DEFAULT_SHARE_PATH}`;
}
