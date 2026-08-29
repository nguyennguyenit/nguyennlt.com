#!/usr/bin/env node
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { canonicalJson } from './lib/skill-learning-contract.mjs';
import {
  qualifyClaudeSubscriptionSandbox,
  sanitizeClaudeSubscriptionError,
} from './lib/skill-learning-claude-subscription-sandbox.mjs';

export function parseClaudeSubscriptionQualificationArguments(arguments_) {
  if (
    arguments_.length !== 2 ||
    arguments_[0] !== '--attempt-id' ||
    !/^[a-f0-9]{8}-[a-f0-9]{4}-[1-5][a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(
      arguments_[1] ?? '',
    )
  ) {
    throw Object.assign(
      new Error('usage: skill-learning-claude-subscription-qualification.mjs --attempt-id <uuid>'),
      { code: 'INVALID_ARGUMENT' },
    );
  }
  return { attemptId: arguments_[1] };
}

async function main() {
  const options = parseClaudeSubscriptionQualificationArguments(process.argv.slice(2));
  const receipt = await qualifyClaudeSubscriptionSandbox(options);
  process.stdout.write(`${canonicalJson(receipt)}\n`);
  if (receipt.status === 'blocked') process.exitCode = 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    await main();
  } catch (error) {
    process.stderr.write(`${canonicalJson(sanitizeClaudeSubscriptionError(error))}\n`);
    process.exitCode = 1;
  }
}
