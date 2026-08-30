#!/usr/bin/env node
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { canonicalJson } from './lib/skill-learning-contract.mjs';
import { attestControllerSource } from './lib/skill-learning-source-attestation.mjs';

async function main() {
  if (process.argv.length !== 2) {
    throw Object.assign(new Error('usage: skill-learning-source-attestation.mjs'), {
      code: 'INVALID_ARGUMENT',
    });
  }
  const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const receipt = await attestControllerSource({ repositoryRoot });
  process.stdout.write(`${canonicalJson(receipt)}\n`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    await main();
  } catch (error) {
    process.stderr.write(
      `${JSON.stringify({ code: error?.code ?? 'SOURCE_ATTESTATION_FAILED' })}\n`,
    );
    process.exitCode = 1;
  }
}
