import { describe, expect, it } from 'vitest';
import { AI_CRAWLER_USER_AGENTS, buildRobotsTxt } from '@/lib/seo/robots';

describe('buildRobotsTxt', () => {
  const out = buildRobotsTxt('https://nguyennlt.com/');

  it('allows all user-agents and points at the sitemap', () => {
    expect(out).toContain('User-agent: *\nAllow: /');
    expect(out).toContain('Sitemap: https://nguyennlt.com/sitemap-index.xml');
  });

  it('comments the llms.txt location without treating it as a robots directive', () => {
    expect(out).toContain('# llms.txt: https://nguyennlt.com/llms.txt');
    expect(out).not.toMatch(/^llms\.txt:/m);
  });

  it('explicitly allows search and training crawlers as separate groups', () => {
    for (const ua of AI_CRAWLER_USER_AGENTS) {
      expect(out).toContain(`User-agent: ${ua}\nAllow: /`);
    }
    expect(out).toContain('User-agent: OAI-SearchBot');
    expect(out).toContain('User-agent: Claude-SearchBot');
  });

  it('does not disallow /preview so crawlers can observe noindex', () => {
    expect(out).not.toMatch(/Disallow:\s*\/preview/);
  });
});
