#!/usr/bin/env node
/**
 * pnpm mcp:index
 *
 * Writes `workers/blog-mcp/generated/posts.json` from the shared post
 * collector (same source as llms.txt and the static `.md` copies).
 * Run before deploying the `blog-mcp` Worker.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { collectPosts } from '../src/lib/ai-search/collect-posts.ts';
import { buildMcpIndex } from '../src/lib/ai-search/mcp-index.ts';

const root = process.cwd();
const posts = await collectPosts(path.resolve(root, 'src/content/blog'));
const index = buildMcpIndex(posts);
if (index.posts.length === 0) {
  throw new Error('mcp:index found 0 posts in src/content/blog; refusing to write an empty index');
}

const outFile = path.resolve(root, 'workers/blog-mcp/generated/posts.json');
await mkdir(path.dirname(outFile), { recursive: true });
await writeFile(outFile, `${JSON.stringify(index, null, 2)}\n`, 'utf-8');

console.log(`mcp:index wrote ${index.posts.length} posts → ${path.relative(root, outFile)}`);
