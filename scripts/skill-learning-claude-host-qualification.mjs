#!/usr/bin/env node
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { qualifyClaudeHostSandbox } from './lib/skill-learning-claude-host-sandbox.mjs';
import { canonicalJson } from './lib/skill-learning-contract.mjs';
import { buildSkillQualificationPacket } from './lib/skill-learning-skill-packet.mjs';
import { attestControllerSource } from './lib/skill-learning-source-attestation.mjs';

async function main() {
  if (process.argv.length !== 2) {
    throw Object.assign(new Error('usage: skill-learning-claude-host-qualification.mjs'), {
      code: 'INVALID_ARGUMENT',
    });
  }
  const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const lockedSkillPacket = await buildSkillQualificationPacket({
    repositoryRoot,
    skillNames: ['blog-write', 'blog-audit', 'blog-visuals'],
  });
  const sourceAttestation = await attestControllerSource({ repositoryRoot });
  const receipt = await qualifyClaudeHostSandbox({ lockedSkillPacket, sourceAttestation });
  process.stdout.write(`${canonicalJson(receipt)}\n`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    await main();
  } catch (error) {
    process.stderr.write(
      `${JSON.stringify({ code: error?.code ?? 'CLAUDE_HOST_QUALIFICATION_FAILED' })}\n`,
    );
    process.exitCode = 1;
  }
}
