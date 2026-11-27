export const EMAIL_OFF_OPEN = '<!--email_off-->';
export const EMAIL_OFF_CLOSE = '<!--/email_off-->';

const MAILTO_ANCHOR_RE = /<a\b[^>]*\bhref\s*=\s*(["'])mailto:[^"']*\1[^>]*>[\s\S]*?<\/a>/gi;

function alreadyProtected(html: string, offset: number): boolean {
  const preceding = html.slice(Math.max(0, offset - 80), offset);
  return /<!--email_off-->\s*$/.test(preceding);
}

/**
 * Wrap mailto anchors in Cloudflare `email_off` comments so Scrape Shield
 * leaves the real `mailto:` href in the HTML instead of rewriting it to a
 * `/cdn-cgi/l/email-protection#…` URL.
 *
 * Comments must survive the HTML minifier: run this on built files after
 * Astro's compressHTML pass (which strips comments).
 */
export function protectMailtoHtml(html: string): string {
  return html.replace(MAILTO_ANCHOR_RE, (...args: [string, ...unknown[]]) => {
    const anchor = args[0];
    const offset = args.find((value): value is number => typeof value === 'number');
    if (offset === undefined || alreadyProtected(html, offset)) return anchor;
    return `${EMAIL_OFF_OPEN}${anchor}${EMAIL_OFF_CLOSE}`;
  });
}
