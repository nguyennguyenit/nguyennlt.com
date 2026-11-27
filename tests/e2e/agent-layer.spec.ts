import { test, expect } from '@playwright/test';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const blogRoot = path.resolve(process.cwd(), 'src/content/blog');

const categorySlugs: Record<string, string> = {
  AI: 'ai',
  SEO: 'seo',
  DigitalMarketing: 'digital-marketing',
};

function publishedPosts() {
  const posts: { category: string; slug: string; title: string; body: string }[] = [];
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(md|mdx)$/.test(entry.name)) {
        const { data, content } = matter(readFileSync(full, 'utf-8'));
        if (data.draft === true) continue;
        const slug = entry.name.replace(/\.(md|mdx)$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, '');
        posts.push({
          category: categorySlugs[data.category as string]!,
          slug,
          title: data.title as string,
          body: content.trim(),
        });
      }
    }
  };
  walk(blogRoot);
  return posts;
}

const posts = publishedPosts();

test('there are published posts to check', () => {
  expect(posts.length).toBeGreaterThan(0);
});

for (const post of posts) {
  test(`/${post.category}/${post.slug}.md serves the Markdown copy`, async ({ request }) => {
    const res = await request.get(`/${post.category}/${post.slug}.md`);
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('text/markdown');
    const body = await res.text();
    expect(body.startsWith(`# ${post.title}\n`)).toBe(true);
    expect(body).toContain(`Canonical: https://nguyennlt.com/${post.category}/${post.slug}/`);
    expect(body).toContain(post.body.slice(0, 200));
  });

  test(`/${post.category}/${post.slug} advertises its Markdown alternate`, async ({ request }) => {
    const res = await request.get(`/${post.category}/${post.slug}`);
    const html = await res.text();
    expect(html).toMatch(
      new RegExp(
        `<link[^>]*rel="alternate"[^>]*type="text/markdown"[^>]*href="https://nguyennlt\\.com/${post.category}/${post.slug}\\.md"`,
      ),
    );
  });
}

test('draft fixtures have no Markdown copy', async ({ request }) => {
  const res = await request.get('/ai/sample-ai-trends-2026.md');
  expect(res.status()).toBe(404);
});

test('sitemap does not list .md URLs', async ({ request }) => {
  const index = await (await request.get('/sitemap-index.xml')).text();
  const child = index.match(/<loc>([^<]+sitemap-0\.xml)<\/loc>/)?.[1];
  expect(child).toBeTruthy();
  const body = await (await request.get(new URL(child!).pathname)).text();
  expect(body).not.toMatch(/\.md\/?</);
  expect(body).toContain('/ket-noi-mcp');
});

test('llms.txt links Markdown copies and has an MCP section', async ({ request }) => {
  const body = await (await request.get('/llms.txt')).text();
  expect(body).toContain('## MCP');
  expect(body).toContain('https://nguyennlt.com/mcp');
  expect(body).toContain('https://nguyennlt.com/ket-noi-mcp/');
  expect(body).toContain('https://nguyennlt.com/ai/goclaw-la-gi.md');
});

test('/ket-noi-mcp explains how to connect', async ({ page }) => {
  const res = await page.goto('/ket-noi-mcp');
  expect(res?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: 'Kết nối MCP' })).toBeVisible();
  await expect(page.locator('main')).toContainText('https://nguyennlt.com/mcp');
  await expect(page.locator('main')).toContainText(
    'claude mcp add --transport http nguyennlt https://nguyennlt.com/mcp',
  );
  await expect(page.locator('main')).toContainText('~/.cursor/mcp.json');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://nguyennlt.com/ket-noi-mcp/',
  );
  await expect(page.locator('footer a[href="/ket-noi-mcp"]')).toBeAttached();
});
