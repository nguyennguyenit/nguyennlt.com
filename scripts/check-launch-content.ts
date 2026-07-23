#!/usr/bin/env node
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import matter from 'gray-matter';

const DEPLOYMENT_MARKER = 'Không dùng khi deploy';
const CONTENT_ROOT = path.resolve(process.cwd(), 'src/content/blog');

export interface LaunchContentViolation {
  file: string;
  reason: 'live sample filename' | 'live deployment marker';
}

export function inspectLaunchPost(file: string, raw: string): LaunchContentViolation[] {
  const { data, content } = matter(raw);
  if (data.draft === true) return [];

  const violations: LaunchContentViolation[] = [];
  const slug = path
    .basename(file)
    .replace(/\.(md|mdx)$/i, '')
    .replace(/^\d{4}-\d{2}-\d{2}-/, '');

  if (slug.startsWith('sample-')) {
    violations.push({ file, reason: 'live sample filename' });
  }
  if (content.includes(DEPLOYMENT_MARKER)) {
    violations.push({ file, reason: 'live deployment marker' });
  }

  return violations;
}

async function findContentFiles(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const candidate = path.join(directory, entry.name);
      if (entry.isDirectory()) return findContentFiles(candidate);
      return entry.isFile() && /\.(md|mdx)$/i.test(entry.name) ? [candidate] : [];
    }),
  );
  return files.flat();
}

export async function checkLaunchContent(
  contentRoot = CONTENT_ROOT,
): Promise<LaunchContentViolation[]> {
  const files = await findContentFiles(contentRoot);
  const violations = await Promise.all(
    files.map(async (file) => {
      const raw = await readFile(file, 'utf8');
      const relativeFile = path.relative(process.cwd(), file).replaceAll(path.sep, '/');
      return inspectLaunchPost(relativeFile, raw);
    }),
  );
  return violations.flat();
}

async function main() {
  const violations = await checkLaunchContent();
  if (violations.length === 0) {
    console.log('Launch content check passed.');
    return;
  }

  console.error('Launch content check failed:');
  for (const violation of violations) {
    console.error(`- ${violation.file}: ${violation.reason}`);
  }
  process.exitCode = 1;
}

const entrypoint = process.argv[1] ? pathToFileURL(path.resolve(process.argv[1])).href : undefined;
if (entrypoint === import.meta.url) {
  main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  });
}
