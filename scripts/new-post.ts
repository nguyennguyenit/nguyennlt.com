#!/usr/bin/env node
/**
 * pnpm new:post <slug>
 *
 * Scaffolds a draft Markdown post under src/content/blog/<category>/
 * with filename `YYYY-MM-DD-<slug>.md` (Phase 3 V6 convention).
 * Prompts interactively for category.
 */
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const CATEGORIES = {
  '1': { enum: 'AI', slug: 'ai', label: 'AI' },
  '2': { enum: 'SEO', slug: 'seo', label: 'SEO' },
  '3': { enum: 'DigitalMarketing', slug: 'digital-marketing', label: 'Digital Marketing' },
} as const;

function slugify(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

async function main() {
  const rawSlug = process.argv[2];
  if (!rawSlug) {
    console.error('Usage: pnpm new:post <slug>');
    process.exit(1);
  }
  const slug = slugify(rawSlug);

  const rl = readline.createInterface({ input, output });
  console.log('\nChọn chuyên mục:');
  for (const [k, v] of Object.entries(CATEGORIES)) {
    console.log(`  ${k}) ${v.label}`);
  }
  const choice = (await rl.question('→ ')).trim();
  rl.close();

  const cat = CATEGORIES[choice as keyof typeof CATEGORIES];
  if (!cat) {
    console.error(`Invalid choice: ${choice}`);
    process.exit(1);
  }

  const date = new Date().toISOString().slice(0, 10);
  const isoTime = new Date().toISOString();
  const filename = `${date}-${slug}.md`;

  const dir = path.resolve(process.cwd(), 'src/content/blog', cat.slug);
  mkdirSync(dir, { recursive: true });
  const filepath = path.join(dir, filename);

  if (existsSync(filepath)) {
    console.error(`File exists: ${filepath}`);
    process.exit(1);
  }

  const body = `---
title: ""
description: ""
pubDatetime: ${isoTime}
category: ${cat.enum}
tags: []
draft: true
---

Viết nội dung tại đây.
`;

  writeFileSync(filepath, body, 'utf-8');
  console.log(`\n✓ Created: ${path.relative(process.cwd(), filepath)}`);
  console.log(`  URL preview: /${cat.slug}/${slug}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
