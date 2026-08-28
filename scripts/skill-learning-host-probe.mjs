#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { lstatSync, realpathSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { canonicalJson } from './lib/skill-learning-contract.mjs';
import { secureExternalRoot } from './lib/skill-learning-controller.mjs';

const ROOT_ALIASES = Object.freeze([
  'privateStore',
  'approvalEvidence',
  'controllerEvidence',
  'promotionTransactions',
  'syncTransactions',
]);

export class HostCapabilityError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'HostCapabilityError';
    this.code = code;
  }
}

function pathContains(candidate, root) {
  const relative = path.relative(root, candidate);
  return relative === '' || (!relative.startsWith('..') && !path.isAbsolute(relative));
}

function assertRootSet(roots) {
  const keys = Object.keys(roots ?? {}).sort();
  const expected = [...ROOT_ALIASES].sort();
  if (keys.length !== expected.length || keys.some((key, index) => key !== expected[index])) {
    throw new HostCapabilityError(
      'ROOT_SET_INVALID',
      `host probe requires exactly: ${ROOT_ALIASES.join(', ')}`,
    );
  }
  const values = ROOT_ALIASES.map((alias) => path.resolve(roots[alias]));
  for (let left = 0; left < values.length; left += 1) {
    for (let right = left + 1; right < values.length; right += 1) {
      if (pathContains(values[left], values[right]) || pathContains(values[right], values[left])) {
        throw new HostCapabilityError(
          'ROOTS_OVERLAP',
          'host authority roots must be distinct and non-nested',
        );
      }
    }
  }
}

function assertSymlinkFreeSegments(value) {
  const resolved = path.resolve(value);
  const parsed = path.parse(resolved);
  let current = parsed.root;
  for (const segment of resolved.slice(parsed.root.length).split(path.sep).filter(Boolean)) {
    current = path.join(current, segment);
    if (lstatSync(current).isSymbolicLink()) {
      throw new HostCapabilityError(
        'ROOT_PATH_SYMLINK',
        'host authority root path contains a symlink segment',
      );
    }
  }
  if (realpathSync(resolved) !== resolved) {
    throw new HostCapabilityError(
      'ROOT_REALPATH_MISMATCH',
      'host authority root must use its canonical realpath',
    );
  }
}

function rootReceipt(alias, binding) {
  assertSymlinkFreeSegments(binding.path);
  const status = lstatSync(binding.path);
  return {
    alias,
    realpathHash: binding.realpathHash,
    mode: status.mode & 0o777,
    uid: status.uid,
    gid: status.gid,
    device: status.dev,
    inode: status.ino,
    regularDirectory: status.isDirectory(),
    symlinkFree: true,
  };
}

export function probeSkillLearningHost({ repositoryRoots, roots, provision = false }) {
  if (
    !Array.isArray(repositoryRoots) ||
    repositoryRoots.length === 0 ||
    repositoryRoots.some((item) => typeof item !== 'string' || !path.isAbsolute(item))
  ) {
    throw new HostCapabilityError(
      'REPOSITORY_ROOTS_INVALID',
      'host probe requires absolute repository/worktree roots',
    );
  }
  assertRootSet(roots);
  const forbiddenRoots = repositoryRoots.map((item) => path.resolve(item));
  const rootReceipts = ROOT_ALIASES.map((alias) => {
    const binding = secureExternalRoot(roots[alias], { forbiddenRoots, provision });
    return rootReceipt(alias, binding);
  });

  return {
    schemaVersion: 1,
    kind: 'skill-learning-host-capability-report',
    status: 'blocked',
    runtime: { node: process.version, platform: process.platform, architecture: process.arch },
    rootSeparation: {
      distinctAndNonNested: true,
      outsideRepositoryWorktrees: true,
      roots: rootReceipts,
    },
    capabilities: {
      privateExternalRoots: { status: 'verified', evidence: 'lstat-realpath-mode-device-inode' },
      traversalAndSymlinkDefense: { status: 'verified', evidence: 'canonical-root-preflight' },
      roleWriteIsolation: { status: 'blocked', reason: 'same-local-uid-has-no-role-sandbox' },
      runtimeIsolation: {
        status: 'blocked',
        reason: 'fresh-agent-process-attestation-unavailable',
      },
      toolAndNetworkIsolation: {
        status: 'blocked',
        reason: 'role-specific-tool-and-network-denial-unavailable',
      },
      singleOutputChannel: {
        status: 'blocked',
        reason: 'host-owned-output-channel-attestation-unavailable',
      },
      trustedUserRoleApprovalIngress: {
        status: 'blocked',
        reason: 'host-task-event-provenance-adapter-unavailable',
      },
    },
    blockingReasons: [
      'ROLE_WRITE_ISOLATION_UNAVAILABLE',
      'FRESH_PROCESS_ATTESTATION_UNAVAILABLE',
      'TOOL_NETWORK_DENIAL_UNAVAILABLE',
      'SINGLE_OUTPUT_CHANNEL_UNAVAILABLE',
      'TRUSTED_USER_ROLE_APPROVAL_INGRESS_UNAVAILABLE',
    ],
  };
}

function discoverGitWorktrees(repositoryRoot) {
  const result = spawnSync('git', ['worktree', 'list', '--porcelain'], {
    cwd: repositoryRoot,
    encoding: 'utf8',
  });
  if (result.status !== 0) {
    throw new HostCapabilityError('WORKTREE_DISCOVERY_FAILED', 'cannot enumerate Git worktrees');
  }
  return result.stdout
    .split('\n')
    .filter((line) => line.startsWith('worktree '))
    .map((line) => path.resolve(line.slice('worktree '.length)));
}

function defaultRoots() {
  const parent = path.join(homedir(), 'Library', 'Application Support', 'nguyennlt.com');
  return {
    privateStore: path.join(parent, 'skill-learning'),
    approvalEvidence: path.join(parent, 'skill-learning-approvals'),
    controllerEvidence: path.join(parent, 'skill-learning-controller'),
    promotionTransactions: path.join(parent, 'skill-promotion-transactions'),
    syncTransactions: path.join(parent, 'skill-sync-transactions'),
  };
}

function main() {
  const arguments_ = process.argv.slice(2);
  if (arguments_.some((item) => !['--provision'].includes(item))) {
    throw new HostCapabilityError(
      'INVALID_ARGUMENT',
      'usage: skill-learning-host-probe.mjs [--provision]',
    );
  }
  const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const report = probeSkillLearningHost({
    repositoryRoots: discoverGitWorktrees(repositoryRoot),
    roots: defaultRoots(),
    provision: arguments_.includes('--provision'),
  });
  process.stdout.write(`${canonicalJson(report)}\n`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main();
  } catch (error) {
    const code =
      error instanceof HostCapabilityError || typeof error?.code === 'string'
        ? error.code
        : 'HOST_PROBE_FAILED';
    process.stderr.write(`${JSON.stringify({ error: code, message: error.message })}\n`);
    process.exitCode = 1;
  }
}
