#!/usr/bin/env node
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { homedir } from 'node:os';
import {
  runDirectClaude,
  runDirectClaudeWithArtifact,
} from './lib/skill-learning-claude-direct.mjs';
import { fileURLToPath } from 'node:url';

import { canonicalJson } from './lib/skill-learning-contract.mjs';
import {
  diagnoseClaudeSubscriptionTrustedHost,
  qualifyClaudeSubscriptionNetworkHost,
  qualifyClaudeSubscriptionSandbox,
  qualifyClaudeSubscriptionTrustedAdapterSandbox,
  qualifyClaudeSubscriptionTrustedHostAdapterV2,
  sanitizeClaudeSubscriptionError,
} from './lib/skill-learning-claude-subscription-sandbox.mjs';

export function parseClaudeSubscriptionQualificationArguments(arguments_) {
  if (arguments_.length === 1 && arguments_[0] === '--direct') return { direct: true };
  if (
    arguments_.length === 4 &&
    arguments_[0] === '--direct-store' &&
    arguments_[2] === '--retain-until' &&
    /^[a-z][a-z0-9-]{2,127}$/.test(arguments_[1])
  ) {
    const deadline = arguments_[3];
    if (
      typeof deadline !== 'string' ||
      !Number.isFinite(Date.parse(deadline)) ||
      new Date(deadline).toISOString() !== deadline ||
      Date.parse(deadline) <= Date.now()
    )
      throw Object.assign(new Error('invalid retention deadline'), { code: 'INVALID_ARGUMENT' });
    return { directStore: true, artifactId: arguments_[1], retentionDeadline: deadline };
  }
  const subscriptionNetwork = arguments_[0] === '--subscription-network-host';
  const diagnostic = arguments_[0] === '--diagnose-trusted-host';
  const trustedAdapter = arguments_[0] === '--trusted-adapter';
  const trustedHostAdapterV2 = arguments_[0] === '--trusted-host-adapter-v2';
  const offset =
    subscriptionNetwork || diagnostic || trustedAdapter || trustedHostAdapterV2 ? 1 : 0;
  if (
    arguments_.length !== offset + 2 ||
    arguments_[offset] !== '--attempt-id' ||
    !/^[a-f0-9]{8}-[a-f0-9]{4}-[1-5][a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(
      arguments_[offset + 1] ?? '',
    )
  ) {
    throw Object.assign(
      new Error('usage: skill-learning-claude-subscription-qualification.mjs --attempt-id <uuid>'),
      { code: 'INVALID_ARGUMENT' },
    );
  }
  return {
    attemptId: arguments_[offset + 1],
    ...(subscriptionNetwork ? { subscriptionNetwork: true } : {}),
    ...(diagnostic ? { diagnostic: true } : {}),
    ...(trustedAdapter ? { trustedAdapter: true } : {}),
    ...(trustedHostAdapterV2 ? { trustedHostAdapterV2: true } : {}),
  };
}

async function main() {
  const options = parseClaudeSubscriptionQualificationArguments(process.argv.slice(2));
  const hostParent = path.join(homedir(), 'Library', 'Application Support', 'nguyennlt.com');
  const receipt = options.directStore
    ? await runDirectClaudeWithArtifact({
        storageOptions: {
          root: path.join(hostParent, 'skill-learning'),
          forbiddenRoots: [
            ...execFileSync('git', ['worktree', 'list', '--porcelain', '-z'], {
              cwd: path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'),
              encoding: 'utf8',
            })
              .split('\0')
              .filter((line) => line.startsWith('worktree '))
              .map((line) => line.slice(9)),
            path.join(hostParent, 'skill-learning-approvals'),
            path.join(hostParent, 'skill-learning-controller'),
          ],
        },
        request: {
          artifactId: options.artifactId,
          idempotencyKey: options.artifactId,
          retentionDeadline: options.retentionDeadline,
        },
      })
    : options.direct
      ? await runDirectClaude()
      : options.subscriptionNetwork
        ? await qualifyClaudeSubscriptionNetworkHost({ attemptId: options.attemptId })
        : options.diagnostic
          ? await diagnoseClaudeSubscriptionTrustedHost({ attemptId: options.attemptId })
          : options.trustedHostAdapterV2
            ? await qualifyClaudeSubscriptionTrustedHostAdapterV2({ attemptId: options.attemptId })
            : options.trustedAdapter
              ? await qualifyClaudeSubscriptionTrustedAdapterSandbox({
                  attemptId: options.attemptId,
                })
              : await qualifyClaudeSubscriptionSandbox(options);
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
