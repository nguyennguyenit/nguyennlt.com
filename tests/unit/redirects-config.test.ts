import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const rules = readFileSync(path.resolve(process.cwd(), 'public/_redirects'), 'utf8')
  .split('\n')
  .map((line) => line.trim())
  .filter((line) => line && !line.startsWith('#'))
  .map((line) => line.split(/\s+/));

describe('Cloudflare Pages redirects', () => {
  it('permanently consolidates both profile and project route variants on home', () => {
    expect(
      rules.filter(([from]) => ['/about', '/about/', '/projects', '/projects/'].includes(from!)),
    ).toEqual([
      ['/about', '/', '301'],
      ['/about/', '/', '301'],
      ['/projects', '/', '301'],
      ['/projects/', '/', '301'],
    ]);
  });

  it('preserves WordPress retirement and feed rules', () => {
    expect(rules).toEqual(
      expect.arrayContaining([
        ['/wp-admin/*', '/', '410'],
        ['/wp-login.php', '/', '410'],
        ['/wp-json/*', '/', '410'],
        ['/feed', '/rss.xml', '301'],
        ['/feed/', '/rss.xml', '301'],
      ]),
    );
  });
});
