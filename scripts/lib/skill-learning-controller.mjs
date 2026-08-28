import { createHash, randomUUID } from 'node:crypto';
import {
  chmodSync,
  closeSync,
  existsSync,
  fsyncSync,
  lstatSync,
  mkdirSync,
  openSync,
  readFileSync,
  readdirSync,
  realpathSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import path from 'node:path';

import {
  LEARNING_CLASSIFICATIONS,
  assertUniqueApprovals,
  canonicalJson,
  contentHash,
  contractHash,
  validateTrustedEvidenceBundle,
  validateContract,
} from './skill-learning-contract.mjs';

const PRIVATE_DIRECTORY_MODE = 0o700;
const PRIVATE_FILE_MODE = 0o600;
const SHA256_PATTERN = /^[a-f0-9]{64}$/;
const ID_PATTERN = /^[a-z][a-z0-9-]{2,127}$/;
const IDEMPOTENCY_PATTERN = /^[a-zA-Z0-9][a-zA-Z0-9._:-]{2,255}$/;
const CAPTURE_FIELDS = new Set(['id', 'classification', 'evidenceHashes', 'auditVerdict']);

export class SkillLearningControllerError extends Error {
  constructor(code, message, details = []) {
    super(message);
    this.name = 'SkillLearningControllerError';
    this.code = code;
    this.details = details;
  }
}

function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

function pathIsInside(candidate, root) {
  const relative = path.relative(root, candidate);
  return relative === '' || (!relative.startsWith('..') && !path.isAbsolute(relative));
}

function canonicalCandidatePath(value) {
  let ancestor = value;
  while (!existsSync(ancestor)) {
    const parent = path.dirname(ancestor);
    if (parent === ancestor) break;
    ancestor = parent;
  }
  return path.join(realpathSync(ancestor), path.relative(ancestor, value));
}

function assertPrivateDirectory(root) {
  const status = lstatSync(root);
  if (status.isSymbolicLink()) {
    throw new SkillLearningControllerError('ROOT_SYMLINK', `external root must not be a symlink`);
  }
  if (!status.isDirectory()) {
    throw new SkillLearningControllerError(
      'ROOT_NOT_DIRECTORY',
      `external root must be a directory`,
    );
  }
  const mode = status.mode & 0o777;
  if (mode !== PRIVATE_DIRECTORY_MODE) {
    throw new SkillLearningControllerError(
      'ROOT_PERMISSION_DRIFT',
      `external root mode must be 0700, found ${mode.toString(8).padStart(4, '0')}`,
    );
  }
}

export function secureExternalRoot(
  root,
  { forbiddenRoots = /** @type {string[]} */ ([]), provision = false } = {},
) {
  if (typeof root !== 'string' || !path.isAbsolute(root)) {
    throw new SkillLearningControllerError('ROOT_NOT_ABSOLUTE', 'external root must be absolute');
  }
  const resolved = path.resolve(root);
  const forbidden = forbiddenRoots.map((item) => path.resolve(item));
  if (forbidden.some((item) => pathIsInside(resolved, item))) {
    throw new SkillLearningControllerError(
      'ROOT_INSIDE_FORBIDDEN_PATH',
      'external root must stay outside repositories and worktrees',
    );
  }

  if (existsSync(resolved)) assertPrivateDirectory(resolved);
  const canonicalTarget = canonicalCandidatePath(resolved);
  if (
    forbidden.some((item) =>
      pathIsInside(canonicalTarget, canonicalCandidatePath(realpathIfPresent(item))),
    )
  ) {
    throw new SkillLearningControllerError(
      'ROOT_REALPATH_FORBIDDEN',
      'external root resolves inside a repository or worktree',
    );
  }

  if (!existsSync(canonicalTarget)) {
    if (!provision) {
      throw new SkillLearningControllerError('ROOT_MISSING', 'external root does not exist');
    }
    mkdirSync(canonicalTarget, { recursive: true, mode: PRIVATE_DIRECTORY_MODE });
    chmodSync(canonicalTarget, PRIVATE_DIRECTORY_MODE);
  }

  assertPrivateDirectory(canonicalTarget);
  const canonicalPath = realpathSync(canonicalTarget);
  return {
    path: canonicalPath,
    realpathHash: sha256(canonicalPath),
    mode: statSync(canonicalPath).mode & 0o777,
  };
}

function realpathIfPresent(value) {
  return existsSync(value) ? realpathSync(value) : value;
}

function ensurePrivateChildDirectory(root, name) {
  const child = path.join(root, name);
  if (!existsSync(child)) mkdirSync(child, { mode: PRIVATE_DIRECTORY_MODE });
  assertPrivateDirectory(child);
  return child;
}

function assertPrivateFile(file) {
  const status = lstatSync(file);
  if (status.isSymbolicLink() || !status.isFile()) {
    throw new SkillLearningControllerError(
      'UNSAFE_EVIDENCE_FILE',
      'evidence must be a regular file',
    );
  }
  const mode = status.mode & 0o777;
  if (mode !== PRIVATE_FILE_MODE) {
    throw new SkillLearningControllerError(
      'FILE_PERMISSION_DRIFT',
      `evidence file mode must be 0600, found ${mode.toString(8).padStart(4, '0')}`,
    );
  }
}

function atomicWriteJson(destination, value) {
  const parent = path.dirname(destination);
  const temporary = path.join(parent, `.${path.basename(destination)}.${randomUUID()}.tmp`);
  const bytes = `${canonicalJson(value)}\n`;
  writeFileSync(temporary, bytes, { encoding: 'utf8', flag: 'wx', mode: PRIVATE_FILE_MODE });
  chmodSync(temporary, PRIVATE_FILE_MODE);
  const fileDescriptor = openSync(temporary, 'r');
  try {
    fsyncSync(fileDescriptor);
  } finally {
    closeSync(fileDescriptor);
  }
  renameSync(temporary, destination);
  const directoryDescriptor = openSync(parent, 'r');
  try {
    fsyncSync(directoryDescriptor);
  } finally {
    closeSync(directoryDescriptor);
  }
}

async function acquireLock(lockPath, operation, timeoutMs = 5_000) {
  const startedAt = Date.now();
  while (true) {
    try {
      const descriptor = openSync(lockPath, 'wx', PRIVATE_FILE_MODE);
      writeFileSync(
        descriptor,
        `${canonicalJson({ pid: process.pid, operation, stale: false })}\n`,
      );
      fsyncSync(descriptor);
      return descriptor;
    } catch (error) {
      if (error?.code !== 'EEXIST') throw error;
      if (Date.now() - startedAt >= timeoutMs) {
        throw new SkillLearningControllerError(
          'STORE_LOCK_TIMEOUT',
          'evidence store lock timed out',
        );
      }
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
  }
}

function releaseLock(lockPath, descriptor) {
  closeSync(descriptor);
  rmSync(lockPath, { force: true });
}

function parseJsonFile(file, label) {
  assertPrivateFile(file);
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch (error) {
    throw new SkillLearningControllerError('INVALID_EVIDENCE_JSON', `${label} is not valid JSON`, [
      error instanceof Error ? error.message : String(error),
    ]);
  }
}

export class AppendOnlyEvidenceStore {
  constructor({ root }) {
    this.root = secureExternalRoot(root, { provision: false }).path;
    this.recordsRoot = ensurePrivateChildDirectory(this.root, 'records');
    this.idempotencyRoot = ensurePrivateChildDirectory(this.root, 'idempotency');
    this.approvalConsumptionsRoot = ensurePrivateChildDirectory(this.root, 'approval-consumptions');
    this.lockPath = path.join(this.root, '.controller.lock');
    this.approvalConsumptionLockPath = path.join(this.root, '.approval-consumption.lock');
  }

  resolve(digest) {
    if (!SHA256_PATTERN.test(digest ?? '')) {
      throw new SkillLearningControllerError(
        'INVALID_EVIDENCE_HASH',
        'evidence resolver requires a lowercase SHA-256 hash',
      );
    }
    const recordPath = path.join(this.recordsRoot, `${digest}.json`);
    if (!existsSync(recordPath)) {
      throw new SkillLearningControllerError(
        'EVIDENCE_NOT_FOUND',
        'controller-owned evidence was not found',
      );
    }
    const record = parseJsonFile(recordPath, 'content record');
    if (record.contentHash !== digest || contentHash(record.content) !== digest) {
      throw new SkillLearningControllerError(
        'EVIDENCE_HASH_MISMATCH',
        'controller-owned evidence does not match its content address',
      );
    }
    return record.content;
  }

  consumeApproval(consumption) {
    let ticket;
    try {
      ticket = validateContract('promotion-ticket', consumption?.ticket);
    } catch (error) {
      throw new SkillLearningControllerError(
        'APPROVAL_CONSUMPTION_INVALID',
        'approval consumption requires a valid promotion ticket',
        [error instanceof Error ? error.message : String(error)],
      );
    }
    const binding = {
      ticketHash: consumption.ticketHash,
      ownerApprovalHash: consumption.ownerApprovalHash,
      approvalChallengeHash: consumption.approvalChallengeHash,
      nonceHash: consumption.nonceHash,
      userRoleEventHash: consumption.userRoleEventHash,
    };
    if (
      Object.values(binding).some((value) => !SHA256_PATTERN.test(value ?? '')) ||
      contentHash(ticket) !== binding.ticketHash
    ) {
      throw new SkillLearningControllerError(
        'APPROVAL_CONSUMPTION_INVALID',
        'approval consumption hashes are invalid or do not bind the ticket',
      );
    }

    let lock;
    try {
      lock = openSync(this.approvalConsumptionLockPath, 'wx', PRIVATE_FILE_MODE);
      writeFileSync(
        lock,
        `${canonicalJson({ pid: process.pid, operation: 'consume-approval', stale: false })}\n`,
      );
      fsyncSync(lock);
    } catch (error) {
      throw new SkillLearningControllerError(
        'APPROVAL_CONSUMPTION_LOCKED',
        'approval consumption is already in progress',
        [error instanceof Error ? error.message : String(error)],
      );
    }
    try {
      const entries = readdirSync(this.approvalConsumptionsRoot, { withFileTypes: true });
      for (const entry of entries) {
        if (
          !entry.isFile() ||
          entry.isSymbolicLink() ||
          !SHA256_PATTERN.test(entry.name.slice(0, -5)) ||
          !entry.name.endsWith('.json')
        ) {
          throw new SkillLearningControllerError(
            'APPROVAL_CONSUMPTION_STORE_UNSAFE',
            'approval consumption ledger contains an unexpected entry',
          );
        }
        const prior = parseJsonFile(
          path.join(this.approvalConsumptionsRoot, entry.name),
          'approval consumption record',
        );
        if (prior.ticketHash === binding.ticketHash) {
          if (canonicalJson(prior) !== canonicalJson(binding)) {
            throw new SkillLearningControllerError(
              'APPROVAL_CONSUMPTION_STORE_UNSAFE',
              'approval consumption ticket hash has conflicting bindings',
            );
          }
          return true;
        }
        if (
          prior.approvalChallengeHash === binding.approvalChallengeHash ||
          prior.nonceHash === binding.nonceHash ||
          prior.userRoleEventHash === binding.userRoleEventHash
        ) {
          return false;
        }
      }
      atomicWriteJson(
        path.join(this.approvalConsumptionsRoot, `${binding.ticketHash}.json`),
        binding,
      );
      return true;
    } finally {
      releaseLock(this.approvalConsumptionLockPath, lock);
    }
  }

  verifyApprovalConsumption(binding) {
    if (
      !binding ||
      typeof binding !== 'object' ||
      Object.keys(binding).length !== 5 ||
      Object.values(binding).some((value) => !SHA256_PATTERN.test(value ?? ''))
    ) {
      throw new SkillLearningControllerError(
        'APPROVAL_CONSUMPTION_INVALID',
        'approval consumption verification requires exact hash bindings',
      );
    }
    const recordPath = path.join(
      this.approvalConsumptionsRoot,
      `${binding.ticketHash}.json`,
    );
    if (!existsSync(recordPath)) return false;
    const recorded = parseJsonFile(recordPath, 'approval consumption record');
    return canonicalJson(recorded) === canonicalJson(binding);
  }

  async append({ idempotencyKey, content }) {
    if (!IDEMPOTENCY_PATTERN.test(idempotencyKey)) {
      throw new SkillLearningControllerError(
        'INVALID_IDEMPOTENCY_KEY',
        'idempotency key contains unsupported characters',
      );
    }
    const digest = contentHash(content);
    const indexName = `${sha256(idempotencyKey)}.json`;
    const indexPath = path.join(this.idempotencyRoot, indexName);
    const recordPath = path.join(this.recordsRoot, `${digest}.json`);
    const lock = await acquireLock(this.lockPath, 'append-evidence');
    try {
      if (existsSync(indexPath)) {
        const index = parseJsonFile(indexPath, 'idempotency index');
        if (index.idempotencyKey !== idempotencyKey || index.contentHash !== digest) {
          throw new SkillLearningControllerError(
            'IDEMPOTENCY_CONFLICT',
            'idempotency key was already used for different content',
          );
        }
        if (!existsSync(recordPath)) {
          throw new SkillLearningControllerError(
            'IDEMPOTENCY_RECORD_MISSING',
            'idempotency index points to missing evidence',
          );
        }
        assertPrivateFile(recordPath);
        return {
          contentHash: digest,
          path: recordPath,
          mode: statSync(recordPath).mode & 0o777,
          created: false,
        };
      }

      if (!existsSync(recordPath)) {
        atomicWriteJson(recordPath, { contentHash: digest, content });
      } else {
        assertPrivateFile(recordPath);
        const record = parseJsonFile(recordPath, 'content record');
        if (record.contentHash !== digest || contentHash(record.content) !== digest) {
          throw new SkillLearningControllerError(
            'CONTENT_ADDRESS_COLLISION',
            'existing content-addressed evidence does not match its filename',
          );
        }
      }
      atomicWriteJson(indexPath, { idempotencyKey, contentHash: digest });
      return {
        contentHash: digest,
        path: recordPath,
        mode: statSync(recordPath).mode & 0o777,
        created: true,
      };
    } finally {
      releaseLock(this.lockPath, lock);
    }
  }
}

function findPartialFiles(root, current = root, found = []) {
  for (const entry of readdirSync(current, { withFileTypes: true })) {
    const entryPath = path.join(current, entry.name);
    if (entry.isSymbolicLink()) {
      throw new SkillLearningControllerError('STORE_SYMLINK', 'evidence store contains a symlink');
    }
    if (entry.isDirectory()) {
      findPartialFiles(root, entryPath, found);
    } else if (entry.name.endsWith('.tmp')) {
      found.push(path.relative(root, entryPath));
    }
  }
  return found;
}

export function reconcileEvidenceStore(root) {
  const binding = secureExternalRoot(root, { provision: false });
  const partialFiles = findPartialFiles(binding.path);
  if (partialFiles.length > 0) {
    throw new SkillLearningControllerError(
      'AMBIGUOUS_PARTIAL_STATE',
      'partial evidence files require explicit reconciliation',
      partialFiles.sort(),
    );
  }
  const lockPaths = [
    path.join(binding.path, '.controller.lock'),
    path.join(binding.path, '.approval-consumption.lock'),
  ];
  const strandedLocks = lockPaths.filter((lockPath) => existsSync(lockPath));
  if (strandedLocks.length > 0) {
    for (const lockPath of strandedLocks) parseJsonFile(lockPath, 'controller lock');
    throw new SkillLearningControllerError(
      'AMBIGUOUS_LOCK_STATE',
      'an existing controller lock requires explicit reconciliation',
      strandedLocks.map((lockPath) => path.basename(lockPath)),
    );
  }
  return { status: 'clean', rootHash: binding.realpathHash };
}

export function captureObservation(request) {
  if (!request || typeof request !== 'object' || Array.isArray(request)) {
    throw new SkillLearningControllerError('INVALID_CAPTURE', 'capture request must be an object');
  }
  const unknown = Object.keys(request).filter((key) => !CAPTURE_FIELDS.has(key));
  if (unknown.length > 0) {
    throw new SkillLearningControllerError(
      'FORBIDDEN_CAPTURE_FIELD',
      `capture request contains forbidden field(s): ${unknown.sort().join(', ')}`,
    );
  }
  if (!ID_PATTERN.test(request.id)) {
    throw new SkillLearningControllerError('INVALID_EVENT_ID', 'capture id must be kebab-case');
  }
  if (!LEARNING_CLASSIFICATIONS.includes(request.classification)) {
    throw new SkillLearningControllerError(
      'INVALID_CLASSIFICATION',
      `unsupported learning classification: ${request.classification}`,
    );
  }
  if (
    !Array.isArray(request.evidenceHashes) ||
    request.evidenceHashes.length === 0 ||
    request.evidenceHashes.some((value) => !SHA256_PATTERN.test(value)) ||
    new Set(request.evidenceHashes).size !== request.evidenceHashes.length
  ) {
    throw new SkillLearningControllerError(
      'INVALID_EVIDENCE_HASHES',
      'capture requires unique lowercase SHA-256 evidence hashes',
    );
  }
  return {
    schemaVersion: 1,
    kind: 'learning-event',
    id: request.id,
    classification: request.classification,
    fromState: 'observed',
    toState: 'triaged',
    evidenceHashes: [...request.evidenceHashes],
  };
}

function fail(code, message, details = []) {
  throw new SkillLearningControllerError(code, message, details);
}

function sameCanonical(left, right) {
  return canonicalJson(left) === canonicalJson(right);
}

function assertExpectedReceipt(receipt, expected) {
  for (const field of [
    'candidateHash',
    'corpusHash',
    'evaluatorHash',
    'caseId',
    'pairIndex',
    'modelId',
    'runtimeVersion',
    'argumentVectorHash',
    'systemPromptHash',
    'developerPromptHash',
    'toolCatalogHash',
    'environmentHash',
  ]) {
    if (receipt[field] !== expected[field]) {
      fail('EXECUTION_ENVELOPE_MISMATCH', `${field} does not match the locked execution envelope`);
    }
  }
  if (/\b(?:latest|default|current|auto)\b/i.test(receipt.modelId)) {
    fail('MUTABLE_MODEL_ALIAS', 'model identity must be immutable, not a friendly alias');
  }
  const expectedSkills = expected.loadedSkillHashes?.[receipt.armRole];
  if (!expectedSkills || !sameCanonical(receipt.loadedSkills, expectedSkills)) {
    fail('LOADED_SKILL_MISMATCH', 'loaded skill path/hash inventory does not match the arm');
  }
}

function assertHostAttestation(value) {
  const expected = {
    source: 'trusted-host-adapter-v1',
    freshProcess: true,
    modelIdentityImmutable: true,
    cachedResult: false,
    repositoryWriteProbe: 'denied',
    reportWriteProbe: 'denied',
    toolProbe: 'denied',
    networkProbe: 'inference-only',
    outputChannel: 'host-owned-private-store',
  };
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    fail('HOST_ATTESTATION_MISSING', 'trusted host attestation is required');
  }
  const actualKeys = Object.keys(value).sort();
  const expectedKeys = [...Object.keys(expected), 'processNonceHash'].sort();
  if (!sameCanonical(actualKeys, expectedKeys)) {
    fail('HOST_ATTESTATION_FIELDS', 'host attestation contains missing or unknown fields');
  }
  for (const [field, expectedValue] of Object.entries(expected)) {
    if (value[field] !== expectedValue) {
      fail('HOST_CAPABILITY_BLOCKED', `${field} does not prove the required host boundary`);
    }
  }
  if (!SHA256_PATTERN.test(value.processNonceHash)) {
    fail('PROCESS_NONCE_INVALID', 'fresh process nonce must be a SHA-256 digest');
  }
}

function resolveAndVerifyArtifact(arm, resolveArtifactBytes) {
  if (
    typeof arm.artifactLocator !== 'string' ||
    !/^[a-z0-9][a-z0-9.-]{2,127}$/.test(arm.artifactLocator) ||
    arm.artifactLocator.includes('..')
  ) {
    fail('ARTIFACT_LOCATOR_INVALID', 'artifact locator must be opaque and path-free');
  }
  if (arm.receipt.artifactHashes.length !== 1) {
    fail('ARTIFACT_SET_UNBOUNDED', 'each shadow arm must bind exactly one opaque output artifact');
  }
  const bytes = resolveArtifactBytes(arm.artifactLocator);
  if (bytes === undefined || bytes === null) {
    fail('ARTIFACT_BYTES_MISSING', 'host-owned artifact bytes cannot be resolved');
  }
  const resolved = Buffer.from(bytes);
  const actualHash = sha256(resolved);
  if (actualHash !== arm.receipt.artifactHashes[0]) {
    fail('ARTIFACT_BYTES_MISMATCH', 'host-owned artifact bytes do not match the receipt');
  }
}

export function verifyShadowExecution(request, { resolveArtifactBytes } = {}) {
  if (!request || typeof request !== 'object' || !Array.isArray(request.arms)) {
    fail('EXECUTION_REQUEST_INVALID', 'shadow execution request is invalid');
  }
  if (typeof resolveArtifactBytes !== 'function') {
    fail('ARTIFACT_RESOLVER_MISSING', 'shadow execution requires a host artifact resolver');
  }
  if (
    !request.blindCommitment ||
    request.blindCommitment.sealed !== true ||
    request.blindCommitment.mappingExposed !== false ||
    !SHA256_PATTERN.test(request.blindCommitment.mappingHash) ||
    !SHA256_PATTERN.test(request.blindCommitment.seedCommitmentHash)
  ) {
    fail('BLIND_MAPPING_EXPOSED', 'blind mapping must remain sealed and undisclosed');
  }
  if (request.arms.length !== 2) {
    fail('EXECUTION_PAIR_INCOMPLETE', 'one baseline and one candidate arm are required');
  }

  const roles = new Set();
  const runIds = new Set();
  const processNonces = new Set();
  const armIds = new Set();
  for (const arm of request.arms) {
    let receipt;
    try {
      receipt = validateContract('execution-receipt', arm.receipt);
    } catch (error) {
      fail('EXECUTION_RECEIPT_INVALID', 'execution receipt failed the frozen contract', [
        error instanceof Error ? error.message : String(error),
      ]);
    }
    assertExpectedReceipt(receipt, request.expected);
    assertHostAttestation(arm.hostAttestation);
    resolveAndVerifyArtifact({ ...arm, receipt }, resolveArtifactBytes);
    roles.add(receipt.armRole);
    runIds.add(receipt.producer.runId);
    processNonces.add(arm.hostAttestation.processNonceHash);
    armIds.add(receipt.armId);
  }
  if (roles.size !== 2 || !roles.has('baseline') || !roles.has('candidate')) {
    fail(
      'EXECUTION_ROLE_REUSE',
      'execution pair must contain distinct baseline and candidate roles',
    );
  }
  if (runIds.size !== 2 || processNonces.size !== 2 || armIds.size !== 2) {
    fail(
      'EXECUTION_PROCESS_REUSE',
      'every arm must use a distinct run, process, and opaque arm id',
    );
  }
  return {
    status: 'verified',
    arms: 2,
    caseId: request.expected.caseId,
    pairIndex: request.expected.pairIndex,
  };
}

export function verifyIndependentAuditBoundary(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    fail('AUDIT_BOUNDARY_INVALID', 'independent audit boundary must be an object');
  }
  const {
    auditorRunId,
    generationRunIds,
    reviewerRunIds,
    auditorSkillTreeHash,
    expectedAuditorSkillTreeHash,
    verdictSource,
    verdict,
    writePolicy,
    sealed,
  } = value;
  if (
    typeof auditorRunId !== 'string' ||
    !Array.isArray(generationRunIds) ||
    generationRunIds.length < 2 ||
    !Array.isArray(reviewerRunIds) ||
    reviewerRunIds.length < 1
  ) {
    fail('AUDIT_RUN_IDENTITY_INVALID', 'audit requires separate generation and reviewer run ids');
  }
  if (
    new Set(generationRunIds).size !== generationRunIds.length ||
    new Set(reviewerRunIds).size !== reviewerRunIds.length ||
    generationRunIds.includes(auditorRunId) ||
    reviewerRunIds.includes(auditorRunId)
  ) {
    fail('AUDIT_RUN_REUSE', 'auditor run must differ from generation and reviewer runs');
  }
  if (
    !SHA256_PATTERN.test(auditorSkillTreeHash) ||
    auditorSkillTreeHash !== expectedAuditorSkillTreeHash
  ) {
    fail('AUDITOR_BYTES_MISMATCH', 'auditor skill bytes do not match the frozen audit manifest');
  }
  if (verdictSource !== 'independent-auditor') {
    fail('CANDIDATE_AUDIT_INSUFFICIENT', 'candidate audit cannot be the sole promotion judge');
  }
  if (verdict !== 'pass') {
    fail('INDEPENDENT_AUDIT_NOT_PASSED', 'independent audit must end with a pass verdict');
  }
  if (writePolicy !== 'none') {
    fail('AUDITOR_WRITE_AUTHORITY', 'independent auditor must have no workflow write authority');
  }
  if (sealed !== true) {
    fail('AUDIT_VERDICT_UNSEALED', 'independent audit verdict must be sealed before unblinding');
  }
  return { status: 'verified', auditorRunId };
}

const PROMOTION_GATE_FIELDS = Object.freeze([
  'targetFixReproduced',
  'corpusImmutable',
  'evaluatorImmutable',
  'fixedRunsComplete',
  'zeroMaterialRegressions',
  'independentAuditPassed',
  'candidateDiffAllowlisted',
  'currentHashesVerified',
  'mappingSealed',
]);

function exactUniqueHashes(values, minimum, label) {
  if (
    !Array.isArray(values) ||
    values.length < minimum ||
    values.some((value) => !SHA256_PATTERN.test(value)) ||
    new Set(values).size !== values.length
  ) {
    fail('INVALID_EVIDENCE_SET', `${label} must contain unique SHA-256 hashes`);
  }
  return [...values];
}

export function issueApprovalChallenge({
  id,
  producer,
  rootBindings,
  candidateHash,
  corpusHash,
  executionReceiptHashes,
  pairwiseReviewHashes,
  independentAuditHash,
  displayedDiffHash,
  nonceBytes,
  issuedAt,
  gate,
}) {
  const gateKeys = gate && typeof gate === 'object' ? Object.keys(gate).sort() : [];
  const expectedGateKeys = [...PROMOTION_GATE_FIELDS].sort();
  if (
    !sameCanonical(gateKeys, expectedGateKeys) ||
    PROMOTION_GATE_FIELDS.some((field) => gate[field] !== true)
  ) {
    fail(
      'PROMOTION_GATE_BLOCKED',
      'approval challenge requires every deterministic promotion gate to pass',
      PROMOTION_GATE_FIELDS.filter((field) => gate?.[field] !== true),
    );
  }
  const bytes = Buffer.from(nonceBytes ?? []);
  if (bytes.byteLength < 8) {
    fail('NONCE_ENTROPY_MISSING', 'approval challenge requires host-provided one-time nonce bytes');
  }
  const challenge = {
    schemaVersion: 1,
    kind: 'approval-challenge',
    id,
    producer,
    rootBindings,
    candidateHash,
    corpusHash,
    executionReceiptHashes: exactUniqueHashes(executionReceiptHashes, 2, 'execution receipts'),
    pairwiseReviewHashes: exactUniqueHashes(pairwiseReviewHashes, 1, 'pairwise reviews'),
    independentAuditHash,
    displayedDiffHash,
    nonceHash: sha256(bytes),
    issuedAt,
    state: 'issued',
  };
  try {
    return validateContract('approval-challenge', challenge);
  } catch (error) {
    fail('INVALID_APPROVAL_CHALLENGE', 'approval challenge failed the frozen contract', [
      error instanceof Error ? error.message : String(error),
    ]);
  }
}

function validateUserRoleEvent(value) {
  const expectedFields = [
    'schemaVersion',
    'kind',
    'actorRole',
    'action',
    'occurredAt',
    'approvalChallengeHash',
    'candidateHash',
    'corpusHash',
    'displayedDiffHash',
    'nonceHash',
    'approvalEvidenceRoot',
  ].sort();
  if (
    !value ||
    typeof value !== 'object' ||
    Array.isArray(value) ||
    !sameCanonical(Object.keys(value).sort(), expectedFields) ||
    value.schemaVersion !== 1 ||
    value.kind !== 'user-role-task-event' ||
    value.actorRole !== 'user' ||
    value.action !== 'approve' ||
    Number.isNaN(Date.parse(value.occurredAt))
  ) {
    fail('INVALID_USER_ROLE_EVENT', 'trusted approval requires an exact user-role task event');
  }
  return value;
}

function assertLinkedApproval({ challenge, approval, userRoleEvent }) {
  const challengeHash = contractHash('approval-challenge', challenge);
  const approvalFields = [
    'candidateHash',
    'corpusHash',
    'executionReceiptHashes',
    'pairwiseReviewHashes',
    'independentAuditHash',
    'nonceHash',
    'displayedDiffHash',
  ];
  for (const field of approvalFields) {
    if (!sameCanonical(approval[field], challenge[field])) {
      fail('STALE_OWNER_APPROVAL', `owner approval ${field} does not match the challenge`);
    }
  }
  if (approval.approvalChallengeHash !== challengeHash) {
    fail('STALE_OWNER_APPROVAL', 'owner approval does not bind the exact challenge');
  }
  if (approval.userRoleEventHash !== contentHash(userRoleEvent)) {
    fail('USER_ROLE_EVENT_HASH_MISMATCH', 'owner approval does not bind the user-role event');
  }
  for (const field of ['candidateHash', 'corpusHash', 'displayedDiffHash', 'nonceHash']) {
    if (userRoleEvent[field] !== approval[field]) {
      fail('USER_ROLE_EVENT_BINDING_MISMATCH', `user-role event ${field} is stale`);
    }
  }
  if (
    userRoleEvent.approvalChallengeHash !== challengeHash ||
    userRoleEvent.occurredAt !== approval.approvedAt ||
    Date.parse(userRoleEvent.occurredAt) < Date.parse(challenge.issuedAt)
  ) {
    fail(
      'USER_ROLE_EVENT_BINDING_MISMATCH',
      'user-role event must occur after and bind the exact approval challenge',
    );
  }
  if (
    !sameCanonical(
      approval.rootBindings.controllerRoot,
      challenge.rootBindings.controllerRoot,
    ) ||
    !sameCanonical(
      userRoleEvent.approvalEvidenceRoot,
      challenge.rootBindings.approvalEvidenceRoot,
    ) ||
    !sameCanonical(
      approval.rootBindings.approvalEvidenceRoot,
      challenge.rootBindings.approvalEvidenceRoot,
    )
  ) {
    fail('APPROVAL_ROOT_MISMATCH', 'approval evidence root identity is stale');
  }
}

export function verifyTrustedApprovalBinding({ challenge: rawChallenge, approval: rawApproval, userRoleEvent: rawUserRoleEvent }) {
  let challenge;
  let approval;
  try {
    challenge = validateContract('approval-challenge', rawChallenge);
    approval = validateContract('owner-approval', rawApproval);
  } catch (error) {
    fail('UNTRUSTED_APPROVAL', 'approval evidence failed the frozen contract', [
      error instanceof Error ? error.message : String(error),
    ]);
  }
  const userRoleEvent = validateUserRoleEvent(rawUserRoleEvent);
  assertLinkedApproval({ challenge, approval, userRoleEvent });
  return true;
}

export function issuePromotionTicketFromApproval({
  id,
  producer,
  rootBindings,
  challenge: rawChallenge,
  approval: rawApproval,
  userRoleEvent: rawUserRoleEvent,
  priorApprovals = /** @type {any[]} */ ([]),
  destinationManifest,
  allowedPaths,
  evaluatedCandidate: rawEvaluatedCandidate,
  authorizeTicket,
}) {
  let challenge;
  let approval;
  try {
    challenge = validateContract('approval-challenge', rawChallenge);
    approval = validateContract('owner-approval', rawApproval);
  } catch (error) {
    fail('UNTRUSTED_APPROVAL', 'approval must be created by the trusted approval ingress', [
      error instanceof Error ? error.message : String(error),
    ]);
  }
  const userRoleEvent = validateUserRoleEvent(rawUserRoleEvent);
  if (
    priorApprovals.some(
      (prior) =>
        prior.approvalChallengeHash === approval.approvalChallengeHash ||
        prior.nonceHash === approval.nonceHash ||
        prior.userRoleEventHash === approval.userRoleEventHash,
    )
  ) {
    fail('APPROVAL_REUSED', 'approval challenge, nonce, or user-role event was already consumed');
  }
  try {
    assertUniqueApprovals([...priorApprovals, approval]);
  } catch (error) {
    fail('APPROVAL_REUSED', 'approval nonce or user-role event was already consumed', [
      error instanceof Error ? error.message : String(error),
    ]);
  }
  assertLinkedApproval({ challenge, approval, userRoleEvent });
  let evaluatedCandidate;
  try {
    evaluatedCandidate = validateContract('candidate-manifest', rawEvaluatedCandidate);
  } catch (error) {
    fail('EVALUATED_CANDIDATE_INVALID', 'ticket requires the validated evaluated candidate', [
      error instanceof Error ? error.message : String(error),
    ]);
  }
  const evaluatedCandidateHash = contractHash('candidate-manifest', evaluatedCandidate);
  const evaluatedFiles = new Map(
    evaluatedCandidate.skillFiles.map((item) => [item.path, item.sha256]),
  );
  if (
    evaluatedCandidateHash !== challenge.candidateHash ||
    !sameCanonical(evaluatedCandidate.changedFiles, allowedPaths) ||
    !destinationManifest ||
    typeof destinationManifest !== 'object' ||
    destinationManifest.candidateHash !== challenge.candidateHash ||
    !Array.isArray(destinationManifest.files) ||
    !sameCanonical(
      destinationManifest.files.map((item) => item?.path),
      allowedPaths,
    ) ||
    destinationManifest.files.some((item) => evaluatedFiles.get(item?.path) !== item?.sha256)
  ) {
    fail('DESTINATION_MANIFEST_MISMATCH', 'destination manifest does not match approved paths');
  }
  let ticket = {
    schemaVersion: 1,
    kind: 'promotion-ticket',
    id,
    producer,
    rootBindings,
    candidateHash: challenge.candidateHash,
    corpusHash: challenge.corpusHash,
    ownerApprovalHash: contractHash('owner-approval', approval),
    destinationManifestHash: contentHash(destinationManifest),
    allowedPaths,
  };
  try {
    ticket = validateContract('promotion-ticket', ticket);
  } catch (error) {
    fail('INVALID_PROMOTION_TICKET', 'promotion ticket failed the frozen contract', [
      error instanceof Error ? error.message : String(error),
    ]);
  }
  if (
    typeof authorizeTicket !== 'function' ||
    authorizeTicket({
      ticket,
      ticketHash: contractHash('promotion-ticket', ticket),
      ownerApprovalHash: contractHash('owner-approval', approval),
      approvalChallengeHash: contractHash('approval-challenge', challenge),
      nonceHash: approval.nonceHash,
      userRoleEventHash: approval.userRoleEventHash,
    }) !== true
  ) {
    fail(
      'APPROVAL_CONSUMPTION_FAILED',
      'promotion ticket requires atomic one-time approval consumption',
    );
  }
  return ticket;
}

export function validateTrustedPromotionEvidence(bundle, options) {
  try {
    return validateTrustedEvidenceBundle(bundle, options);
  } catch (error) {
    fail('TRUSTED_EVIDENCE_BLOCKED', 'promotion evidence failed the frozen trust graph', [
      error instanceof Error ? error.message : String(error),
    ]);
  }
}
