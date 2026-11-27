import type { AstroIntegration } from 'astro';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { protectMailtoHtml } from './email-off';

async function walkHtmlFiles(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const candidate = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === 'pagefind') return [];
        return walkHtmlFiles(candidate);
      }
      return entry.isFile() && entry.name.endsWith('.html') ? [candidate] : [];
    }),
  );
  return files.flat();
}

/**
 * Post-build pass: re-insert `email_off` comments around mailto links in
 * built HTML after compressHTML has already stripped any source comments.
 */
export function emailOffIntegration(): AstroIntegration {
  return {
    name: 'email-off',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const outDir = fileURLToPath(dir);
        const htmlFiles = await walkHtmlFiles(outDir);
        await Promise.all(
          htmlFiles.map(async (file) => {
            const raw = await readFile(file, 'utf8');
            const next = protectMailtoHtml(raw);
            if (next !== raw) await writeFile(file, next, 'utf8');
          }),
        );
      },
    },
  };
}
