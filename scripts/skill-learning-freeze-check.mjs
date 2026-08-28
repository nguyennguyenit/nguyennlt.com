#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { lstatSync, readFileSync, readdirSync, realpathSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HISTORICAL_COMMIT = '8c84bf988489534eef11bc3e79516b8494502a94';
const HISTORICAL_TREE = 'eac83ef9729fd33e98403a4b9ad3aa34b14e1dd1';
const HISTORICAL_AGGREGATE = 'e6aaf4488289228fb0667f4ea70db6bd27951c064f9bfcfef34c52b245715a53';
const OPERATIONAL_AGGREGATE = 'c42a76a7f61e1909a920ffb2db37a78ce9c66ebd6e73a37775191cb5511b7df9';
const MUTABLE_FROZEN_SHA = '99c3d2e5b195c72f28b8408b0149996395ddcdb8b0733e57293f64920e595dba';
const MUTABLE_APPROVED_SHA = '9ba64a26d967fc1fadc8409630448723b9aec6237de694fab1af92b99464d9f5';
const PROJECTION_UPDATE_COMMIT = '9a996722a06dcd1c26ff65f6f6188f77ade7ad33';
const BASELINE_REALPATH_HASH = 'db6c14004295026a8d169fec1d1d745f20b6594115a6ce7c96a74a2e36ca7c72';
const CANDIDATE_REALPATH_HASH = '6bcfb9f7a5199d5c9762aeff83c4821f6d0c75375e23d0be674a9311d7a3c830';
const MUTABLE_PROJECTION =
  'plans/260827-1837-skill-learning-loop/phase-01-baseline-and-eval-contracts.md';
const MUTABLE_RATIONALE =
  'The file records phase status, completed checklists, and completion evidence. Its drift does not alter the 13 frozen behavior-bearing contract, evaluator, fixture, or test paths.';
const AGGREGATE_ALGORITHM =
  'Sort repo-relative paths lexicographically; emit lowercase SHA-256, two spaces, path, and LF for each file; SHA-256 the concatenated bytes including final LF.';
const CANDIDATE_REATTESTATION =
  'Re-attest clean commit, tree, operational aggregate, and host isolation before any candidate edit.';
const BLOCKING_REASONS = [
  'FRESH_PROCESS_ATTESTATION_UNAVAILABLE',
  'ROLE_WRITE_ISOLATION_UNAVAILABLE',
  'SINGLE_OUTPUT_CHANNEL_UNAVAILABLE',
  'TOOL_NETWORK_DENIAL_UNAVAILABLE',
  'TRUSTED_USER_ROLE_APPROVAL_INGRESS_UNAVAILABLE',
];
const DEFAULT_ATTESTATION =
  'plans/260827-1837-skill-learning-loop/reports/phase-02-freeze-governance-attestation.json';

export class FreezeGovernanceError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'FreezeGovernanceError';
    this.code = code;
  }
}

function fail(code, message) {
  throw new FreezeGovernanceError(code, message);
}

function sha256(bytes) {
  return createHash('sha256').update(bytes).digest('hex');
}

function aggregate(entries) {
  return sha256(
    [...entries]
      .sort((left, right) => left.path.localeCompare(right.path))
      .map((entry) => `${entry.sha256}  ${entry.path}\n`)
      .join(''),
  );
}

function hasExactKeys(value, expected) {
  return (
    value &&
    typeof value === 'object' &&
    !Array.isArray(value) &&
    JSON.stringify(Object.keys(value).sort()) === JSON.stringify([...expected].sort())
  );
}

function readJson(filePath) {
  try {
    return JSON.parse(readFileSync(filePath, 'utf8'));
  } catch {
    fail('ATTESTATION_UNREADABLE', 'freeze governance attestation must be readable JSON');
  }
}

function gitOutput(repositoryRoot, arguments_, encoding = 'utf8') {
  try {
    return execFileSync('git', arguments_, {
      cwd: repositoryRoot,
      encoding,
      maxBuffer: 16 * 1024 * 1024,
    });
  } catch {
    fail('GIT_EVIDENCE_UNAVAILABLE', 'required immutable Git evidence cannot be resolved');
  }
}

function readRegularFile(repositoryRoot, repoPath, code) {
  const absolute = path.join(repositoryRoot, repoPath);
  let stat;
  try {
    stat = lstatSync(absolute);
  } catch {
    fail(code, `required path is unavailable: ${repoPath}`);
  }
  if (!stat.isFile() || stat.isSymbolicLink()) {
    fail(code, `required path must be a regular non-symlink file: ${repoPath}`);
  }
  return { bytes: readFileSync(absolute), executable: (stat.mode & 0o111) !== 0 };
}

function readHistoricalFile(repositoryRoot, repoPath) {
  const listing = gitOutput(repositoryRoot, ['ls-tree', HISTORICAL_COMMIT, '--', repoPath]).trim();
  const [metadata, listedPath, extra] = listing.split('\t');
  const [mode, type] = metadata?.split(' ') ?? [];
  if (
    extra !== undefined ||
    listedPath !== repoPath ||
    type !== 'blob' ||
    (mode !== '100644' && mode !== '100755')
  ) {
    fail('HISTORICAL_PATH_UNSAFE', `historical path is not a regular Git blob: ${repoPath}`);
  }
  return {
    bytes: gitOutput(repositoryRoot, ['show', `${HISTORICAL_COMMIT}:${repoPath}`], null),
    executable: mode === '100755',
  };
}

function verifyApprovedShape(record) {
  const claimKeys = [
    'abExecutionAuthorized',
    'candidateMutationAuthorized',
    'corpusInvalidated',
    'homeSyncAuthorized',
    'ownerApprovalForCandidateAuthorized',
    'phase2Status',
    'phase3Authorized',
    'promotionAuthorized',
    'publicationAuthorized',
    'repositorySyncAuthorized',
  ];
  if (!hasExactKeys(record?.claims, claimKeys)) {
    fail('AUTHORITY_EXPANSION', 'governance claims must use the exact denied-authority schema');
  }
  if (
    !hasExactKeys(record, [
      'approval',
      'claims',
      'historicalFreeze',
      'kind',
      'mutableProjection',
      'operationalAttestation',
      'remainingBlockers',
      'schemaVersion',
      'status',
      'worktreeIdentities',
    ]) ||
    !hasExactKeys(record?.approval, [
      'channel',
      'hostEventReference',
      'nonCryptographic',
      'observedAt',
      'scope',
      'statement',
    ]) ||
    !hasExactKeys(record?.historicalFreeze, [
      'aggregateSha256',
      'commit',
      'pathCount',
      'preservedAsHistoricalEvidence',
      'tree',
    ]) ||
    !hasExactKeys(record?.operationalAttestation, [
      'aggregateAlgorithm',
      'aggregateSha256',
      'currentCheckoutMatches',
      'entries',
      'pathCount',
      'sourceCommit',
    ]) ||
    !hasExactKeys(record?.mutableProjection, [
      'changedByCommit',
      'classification',
      'currentSha256',
      'frozenSha256',
      'path',
      'rationale',
    ]) ||
    !hasExactKeys(record?.worktreeIdentities, ['baseline', 'candidateShell']) ||
    !hasExactKeys(record?.worktreeIdentities?.baseline, [
      'clean',
      'commit',
      'locked',
      'logicalName',
      'ownerWritableEntryCount',
      'realpathHash',
      'tree',
    ]) ||
    !hasExactKeys(record?.worktreeIdentities?.candidateShell, [
      'clean',
      'commit',
      'eligibleForMutation',
      'locked',
      'logicalName',
      'realpathHash',
      'requiredBeforeUse',
      'tree',
    ]) ||
    !Array.isArray(record?.operationalAttestation?.entries) ||
    record.operationalAttestation.entries.some((entry) => !hasExactKeys(entry, ['path', 'sha256']))
  ) {
    fail('GOVERNANCE_SCOPE_MISMATCH', 'attestation contains fields outside the approved scope');
  }
  if (
    record?.schemaVersion !== 1 ||
    record?.kind !== 'skill-learning-freeze-governance-attestation' ||
    record?.status !== 'approved' ||
    record?.approval?.scope !== 'dual-attestation-only' ||
    record?.approval?.statement !== 'Phê duyệt' ||
    record?.approval?.observedAt !== '2026-08-28T15:49:17+07:00' ||
    record?.approval?.channel !== 'controller-session-user-role-message' ||
    record?.approval?.nonCryptographic !== true ||
    record?.approval?.hostEventReference !== null ||
    record?.historicalFreeze?.commit !== HISTORICAL_COMMIT ||
    record?.historicalFreeze?.tree !== HISTORICAL_TREE ||
    record?.historicalFreeze?.pathCount !== 14 ||
    record?.historicalFreeze?.aggregateSha256 !== HISTORICAL_AGGREGATE ||
    record?.historicalFreeze?.preservedAsHistoricalEvidence !== true ||
    record?.operationalAttestation?.sourceCommit !== HISTORICAL_COMMIT ||
    record?.operationalAttestation?.pathCount !== 13 ||
    record?.operationalAttestation?.aggregateSha256 !== OPERATIONAL_AGGREGATE ||
    record?.operationalAttestation?.aggregateAlgorithm !== AGGREGATE_ALGORITHM ||
    record?.operationalAttestation?.currentCheckoutMatches !== true ||
    record?.mutableProjection?.path !== MUTABLE_PROJECTION ||
    record?.mutableProjection?.frozenSha256 !== MUTABLE_FROZEN_SHA ||
    record?.mutableProjection?.currentSha256 !== MUTABLE_APPROVED_SHA ||
    record?.mutableProjection?.changedByCommit !== PROJECTION_UPDATE_COMMIT ||
    record?.mutableProjection?.classification !== 'mutable-controller-state-projection' ||
    record?.mutableProjection?.rationale !== MUTABLE_RATIONALE ||
    JSON.stringify([...record.remainingBlockers].sort()) !== JSON.stringify(BLOCKING_REASONS)
  ) {
    fail('GOVERNANCE_SCOPE_MISMATCH', 'attestation does not match the approved dual-freeze scope');
  }
  const deniedAuthority = [
    'phase3Authorized',
    'candidateMutationAuthorized',
    'abExecutionAuthorized',
    'ownerApprovalForCandidateAuthorized',
    'promotionAuthorized',
    'repositorySyncAuthorized',
    'homeSyncAuthorized',
    'publicationAuthorized',
  ];
  if (
    record.claims?.corpusInvalidated !== false ||
    record.claims?.phase2Status !== 'blocked' ||
    deniedAuthority.some((key) => record.claims?.[key] !== false)
  ) {
    fail('AUTHORITY_EXPANSION', 'governance approval cannot authorize later lifecycle actions');
  }
  const baseline = record.worktreeIdentities?.baseline;
  const candidate = record.worktreeIdentities?.candidateShell;
  if (
    baseline?.logicalName !== 'skill-learning-baseline' ||
    baseline?.realpathHash !== BASELINE_REALPATH_HASH ||
    baseline?.commit !== HISTORICAL_COMMIT ||
    baseline?.tree !== HISTORICAL_TREE ||
    baseline?.clean !== true ||
    baseline?.locked !== true ||
    baseline?.ownerWritableEntryCount !== 0 ||
    candidate?.logicalName !== 'skill-learning-candidate' ||
    candidate?.realpathHash !== CANDIDATE_REALPATH_HASH ||
    candidate?.commit !== HISTORICAL_COMMIT ||
    candidate?.tree !== HISTORICAL_TREE ||
    candidate?.clean !== true ||
    candidate?.locked !== false ||
    candidate?.eligibleForMutation !== false ||
    candidate?.requiredBeforeUse !== CANDIDATE_REATTESTATION
  ) {
    fail('WORKTREE_POLICY_MISMATCH', 'attestation redefines the approved worktree identities');
  }
}

function verifyHistoricalAndOperationalBytes(repositoryRoot, record) {
  const historicalTree = gitOutput(repositoryRoot, [
    'rev-parse',
    `${HISTORICAL_COMMIT}^{tree}`,
  ]).trim();
  if (historicalTree !== HISTORICAL_TREE) {
    fail('HISTORICAL_TREE_MISMATCH', 'historical commit does not resolve to the approved tree');
  }
  const entries = record.operationalAttestation.entries;
  if (
    !Array.isArray(entries) ||
    entries.length !== 13 ||
    new Set(entries.map((entry) => entry.path)).size !== 13 ||
    entries.some(
      (entry) =>
        typeof entry?.path !== 'string' ||
        !/^[a-f0-9]{64}$/.test(entry?.sha256 ?? '') ||
        path.isAbsolute(entry.path) ||
        entry.path.split('/').includes('..') ||
        /[\0\r\n\t]/.test(entry.path) ||
        entry.path === MUTABLE_PROJECTION,
    )
  ) {
    fail('OPERATIONAL_MANIFEST_INVALID', 'operational manifest must contain 13 safe unique paths');
  }

  for (const entry of entries) {
    const frozen = readHistoricalFile(repositoryRoot, entry.path);
    const current = readRegularFile(repositoryRoot, entry.path, 'OPERATIONAL_PATH_UNSAFE');
    if (
      frozen.executable !== current.executable ||
      sha256(frozen.bytes) !== entry.sha256 ||
      sha256(current.bytes) !== entry.sha256
    ) {
      fail('OPERATIONAL_PATH_MISMATCH', `operational path drifted: ${entry.path}`);
    }
  }
  if (aggregate(entries) !== OPERATIONAL_AGGREGATE) {
    fail('OPERATIONAL_AGGREGATE_MISMATCH', 'operational 13-path aggregate does not match approval');
  }

  const mutable = record.mutableProjection;
  const frozenProjection = readHistoricalFile(repositoryRoot, MUTABLE_PROJECTION);
  const currentProjection = readRegularFile(
    repositoryRoot,
    MUTABLE_PROJECTION,
    'MUTABLE_PROJECTION_MISMATCH',
  );
  if (
    frozenProjection.executable !== currentProjection.executable ||
    sha256(frozenProjection.bytes) !== mutable.frozenSha256 ||
    sha256(currentProjection.bytes) !== mutable.currentSha256
  ) {
    fail('MUTABLE_PROJECTION_MISMATCH', 'mutable projection hashes do not match the approval');
  }
  const historicalEntries = [
    ...entries,
    { path: MUTABLE_PROJECTION, sha256: mutable.frozenSha256 },
  ];
  if (aggregate(historicalEntries) !== HISTORICAL_AGGREGATE) {
    fail('HISTORICAL_AGGREGATE_MISMATCH', 'historical 14-path aggregate does not match approval');
  }
}

function countOwnerWritableEntries(root) {
  const owner = typeof process.getuid === 'function' ? process.getuid() : undefined;
  if (owner === undefined) return undefined;
  let count = 0;
  const pending = [root];
  while (pending.length > 0) {
    const current = pending.pop();
    const stat = lstatSync(current);
    if (stat.uid === owner && (stat.mode & 0o200) !== 0) count += 1;
    if (stat.isDirectory() && !stat.isSymbolicLink()) {
      for (const entry of readdirSync(current)) pending.push(path.join(current, entry));
    }
  }
  return count;
}

function verifyWorktree(repositoryRoot, name, worktreeRoot, identity, entries) {
  let resolved;
  try {
    resolved = realpathSync(worktreeRoot);
  } catch {
    fail('WORKTREE_IDENTITY_MISMATCH', `${name} worktree cannot be resolved`);
  }
  if (sha256(resolved) !== identity.realpathHash) {
    fail('WORKTREE_IDENTITY_MISMATCH', `${name} realpath hash does not match approval`);
  }
  const commit = gitOutput(repositoryRoot, ['-C', resolved, 'rev-parse', 'HEAD']).trim();
  const tree = gitOutput(repositoryRoot, ['-C', resolved, 'rev-parse', 'HEAD^{tree}']).trim();
  const status = gitOutput(repositoryRoot, [
    '-C',
    resolved,
    'status',
    '--porcelain=v1',
    '--untracked-files=all',
  ]);
  if (commit !== identity.commit || tree !== identity.tree || status !== '') {
    fail('WORKTREE_IDENTITY_MISMATCH', `${name} commit, tree, or clean state drifted`);
  }
  for (const entry of entries) {
    const file = readRegularFile(resolved, entry.path, 'WORKTREE_IDENTITY_MISMATCH');
    if (sha256(file.bytes) !== entry.sha256) {
      fail('WORKTREE_IDENTITY_MISMATCH', `${name} path drifted: ${entry.path}`);
    }
  }
  if (name === 'baseline') {
    const worktreeList = gitOutput(repositoryRoot, ['worktree', 'list', '--porcelain']);
    const block = worktreeList
      .split('\n\n')
      .find((item) => item.split('\n')[0] === `worktree ${resolved}`);
    if (!block?.split('\n').some((line) => line.startsWith('locked'))) {
      fail('WORKTREE_IDENTITY_MISMATCH', 'baseline worktree is not Git-locked');
    }
    if ((lstatSync(resolved).mode & 0o200) !== 0) {
      fail('WORKTREE_IDENTITY_MISMATCH', 'baseline root regained owner write permission');
    }
    if (countOwnerWritableEntries(resolved) !== identity.ownerWritableEntryCount) {
      fail('WORKTREE_IDENTITY_MISMATCH', 'baseline contains owner-writable entries');
    }
  }
}

export function verifyFreezeGovernance({ repositoryRoot, attestationPath, worktreeRoots } = {}) {
  const root = path.resolve(
    repositoryRoot ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'),
  );
  const record = readJson(path.resolve(attestationPath ?? path.join(root, DEFAULT_ATTESTATION)));
  verifyApprovedShape(record);
  verifyHistoricalAndOperationalBytes(root, record);

  if (worktreeRoots) {
    if (!worktreeRoots.baseline || !worktreeRoots.candidateShell) {
      fail('WORKTREE_ARGUMENTS_INCOMPLETE', 'baseline and candidate worktree roots are required');
    }
    verifyWorktree(
      root,
      'baseline',
      worktreeRoots.baseline,
      record.worktreeIdentities.baseline,
      record.operationalAttestation.entries,
    );
    verifyWorktree(
      root,
      'candidateShell',
      worktreeRoots.candidateShell,
      record.worktreeIdentities.candidateShell,
      record.operationalAttestation.entries,
    );
  }

  return {
    schemaVersion: 1,
    kind: 'skill-learning-freeze-verification',
    status: 'pass',
    historicalPaths: 14,
    operationalPaths: 13,
    historicalAggregateSha256: HISTORICAL_AGGREGATE,
    operationalAggregateSha256: OPERATIONAL_AGGREGATE,
    worktreesVerified: Boolean(worktreeRoots),
  };
}

function parseArguments(arguments_) {
  const options = {};
  const normalized = arguments_[0] === '--' ? arguments_.slice(1) : arguments_;
  for (let index = 0; index < normalized.length; index += 2) {
    const flag = normalized[index];
    const value = normalized[index + 1];
    if (!value) fail('INVALID_ARGUMENTS', 'every freeze-check flag requires a value');
    if (flag === '--attestation') options.attestationPath = value;
    else if (flag === '--baseline-root') {
      options.worktreeRoots ??= {};
      options.worktreeRoots.baseline = value;
    } else if (flag === '--candidate-root') {
      options.worktreeRoots ??= {};
      options.worktreeRoots.candidateShell = value;
    } else fail('INVALID_ARGUMENTS', `unknown freeze-check flag: ${flag}`);
  }
  return options;
}

function main() {
  const options = parseArguments(process.argv.slice(2));
  process.stdout.write(`${JSON.stringify(verifyFreezeGovernance(options))}\n`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main();
  } catch (error) {
    const code = error instanceof FreezeGovernanceError ? error.code : 'FREEZE_CHECK_FAILED';
    process.stderr.write(`${JSON.stringify({ error: code, message: error.message })}\n`);
    process.exitCode = 1;
  }
}
