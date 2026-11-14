import type { AstroIntegration } from 'astro';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import * as pagefind from 'pagefind';

/**
 * Pagefind build-time indexing. Runs on `astro:build:done` AFTER
 * `llmsTxtIntegration` (same hook name, execution order = array order
 * in `integrations: [...]`). Emits `dist/pagefind/*`.
 *
 * Note: static import — dynamic `await import('pagefind')` fails because
 * the Vite module runner closes before `build:done` fires.
 */
export function pagefindIntegration(): AstroIntegration {
  return {
    name: 'pagefind',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const outDir = fileURLToPath(dir);

        const { index, errors: createErrors } = await pagefind.createIndex({});
        if (!index || (createErrors && createErrors.length)) {
          throw new Error(
            `pagefind createIndex failed: ${JSON.stringify(createErrors)}`,
          );
        }

        const addResult = await index.addDirectory({ path: outDir, glob: '**/*.html' });
        if (addResult.errors && addResult.errors.length) {
          throw new Error(
            `pagefind addDirectory failed: ${JSON.stringify(addResult.errors)}`,
          );
        }

        await index.writeFiles({ outputPath: path.join(outDir, 'pagefind') });
      },
    },
  };
}
