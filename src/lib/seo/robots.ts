/** Crawlers allowed for citation, search indexing, and (separately) training. */
export const AI_CRAWLER_USER_AGENTS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Google-Extended',
] as const;

export function buildRobotsTxt(site: string): string {
  const base = site.replace(/\/+$/, '');
  const aiGroups = AI_CRAWLER_USER_AGENTS.map((ua) => `User-agent: ${ua}\nAllow: /`).join(
    '\n',
  );

  return `User-agent: *
Allow: /

# AI crawlers — explicit allow (we want citation)
${aiGroups}

Sitemap: ${base}/sitemap-index.xml
# llms.txt: ${base}/llms.txt
`;
}
