import { describe, it, expect } from 'vitest';
import { rewriteRelativeUrls } from '@/lib/seo/rss-feed';

const origin = 'https://nguyennlt.com';

describe('rewriteRelativeUrls', () => {
  it('absolutizes relative src', () => {
    const out = rewriteRelativeUrls('<img src="/img/a.png">', origin);
    expect(out).toBe('<img src="https://nguyennlt.com/img/a.png">');
  });

  it('absolutizes relative href', () => {
    const out = rewriteRelativeUrls('<a href="/post/foo">x</a>', origin);
    expect(out).toContain('href="https://nguyennlt.com/post/foo"');
  });

  it('leaves absolute URLs untouched', () => {
    const html = '<img src="https://cdn.example/a.png">';
    expect(rewriteRelativeUrls(html, origin)).toBe(html);
  });

  it('leaves protocol-relative untouched', () => {
    const html = '<img src="//cdn.example/a.png">';
    expect(rewriteRelativeUrls(html, origin)).toBe(html);
  });
});
