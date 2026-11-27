import { describe, expect, it } from 'vitest';
import { EMAIL_OFF_CLOSE, EMAIL_OFF_OPEN, protectMailtoHtml } from '@/lib/seo/email-off';

const simple = '<a href="mailto:nguyennlt.ncc@gmail.com">nguyennlt.ncc@gmail.com</a>';
const icon =
  '<a href="mailto:nguyennlt.ncc@gmail.com" aria-label="Email" title="Email"><svg></svg></a>';

describe('protectMailtoHtml', () => {
  it('wraps a mailto anchor in Cloudflare email_off comments', () => {
    expect(protectMailtoHtml(`<p>Email ${simple}</p>`)).toBe(
      `<p>Email ${EMAIL_OFF_OPEN}${simple}${EMAIL_OFF_CLOSE}</p>`,
    );
  });

  it('wraps icon-only mailto links that contain nested SVG', () => {
    const out = protectMailtoHtml(icon);
    expect(out).toBe(`${EMAIL_OFF_OPEN}${icon}${EMAIL_OFF_CLOSE}`);
  });

  it('is idempotent when comments are already present', () => {
    const wrapped = `${EMAIL_OFF_OPEN}${simple}${EMAIL_OFF_CLOSE}`;
    expect(protectMailtoHtml(wrapped)).toBe(wrapped);
    expect(protectMailtoHtml(`<p>${wrapped}</p>`)).toBe(`<p>${wrapped}</p>`);
  });

  it('leaves non-mailto anchors alone', () => {
    const html = '<a href="/contact">Email</a>';
    expect(protectMailtoHtml(html)).toBe(html);
  });

  it('wraps every mailto on a page', () => {
    const html = `${simple} and ${icon}`;
    const out = protectMailtoHtml(html);
    expect(out.match(/<!--email_off-->/g)).toHaveLength(2);
    expect(out).toContain('mailto:nguyennlt.ncc@gmail.com');
    expect(out).not.toContain('/cdn-cgi/l/email-protection');
  });
});
