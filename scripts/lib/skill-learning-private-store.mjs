import { createHash, randomUUID } from 'node:crypto';
import {
  chmodSync,
  closeSync,
  constants,
  existsSync,
  fsyncSync,
  mkdirSync,
  openSync,
  readdirSync,
  renameSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs';
import path from 'node:path';

import { canonicalJson } from './skill-learning-contract.mjs';
import { secureExternalRoot } from './skill-learning-controller.mjs';
import {
  DIRECTORY_MODE,
  FILE_MODE,
  PrivateArtifactStoreError,
  assertDirectory,
  assertPrivateFile,
  atomicWriteJson,
  ensureDirectory,
  fail,
  fsyncDirectory,
  readJson,
  readPrivateBytes,
  readPrivateFileBytes,
  removeAuthorizedObjectDirectory,
  removeKnownObjectDirectory,
  removeKnownPartialObjectDirectory,
  verifyAuthorizedObjectDirectory,
  writePrivateBytes,
} from './skill-learning-private-store-storage.mjs';

const DEFAULT_MAX_ARTIFACT_BYTES = 16 * 1024 * 1024;
const SHA256_PATTERN = /^[a-f0-9]{64}$/;
const ID_PATTERN = /^[a-z][a-z0-9-]{2,127}$/;
const IDEMPOTENCY_PATTERN = /^[a-zA-Z0-9][a-zA-Z0-9._:-]{2,255}$/;
const ISO_TIMESTAMP_PATTERN = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;
const LAYOUT_DIRECTORIES = Object.freeze([
  'idempotency',
  'objects',
  'operations',
  'quarantine',
  'tombstones',
]);
const ROOT_ENTRIES = new Set([...LAYOUT_DIRECTORIES, 'format.json', '.mutation-lock']);
const FORMAT = Object.freeze({
  schemaVersion: 1,
  kind: 'skill-learning-private-artifact-store-format',
  publicStates: ['absent', 'live', 'destroyed'],
});
const ACTIVE_LOCK_TOKENS = new Set();

export { PrivateArtifactStoreError } from './skill-learning-private-store-storage.mjs';

function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

function contentHash(value) {
  return sha256(canonicalJson(value));
}

function isRecord(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function hasExactKeys(value, allowedKeys, requiredKeys = allowedKeys) {
  if (!isRecord(value)) return false;
  const keys = Object.keys(value);
  return (
    keys.every((key) => allowedKeys.has(key)) &&
    [...requiredKeys].every((key) => Object.hasOwn(value, key))
  );
}

function assertSha256(value, code, message) {
  if (!SHA256_PATTERN.test(value ?? '')) fail(code, message);
}

function parseTimestamp(value, code, message) {
  if (!ISO_TIMESTAMP_PATTERN.test(value ?? '')) fail(code, message);
  const milliseconds = Date.parse(value);
  if (!Number.isFinite(milliseconds) || new Date(milliseconds).toISOString() !== value) {
    fail(code, message);
  }
  return milliseconds;
}

function exactArtifact(
  value,
  {
    deleted = false,
    code = 'ARTIFACT_METADATA_INVALID',
    message = 'private artifact metadata is invalid',
  } = {},
) {
  if (
    !hasExactKeys(
      value,
      new Set(['byteLength', 'deleted', 'id', 'opaqueLocatorHash', 'retentionDeadline', 'sha256']),
    ) ||
    !ID_PATTERN.test(value.id ?? '') ||
    !SHA256_PATTERN.test(value.opaqueLocatorHash ?? '') ||
    !SHA256_PATTERN.test(value.sha256 ?? '') ||
    !Number.isInteger(value.byteLength) ||
    value.byteLength <= 0 ||
    value.deleted !== deleted
  ) {
    fail(code, message);
  }
  parseTimestamp(value.retentionDeadline, code, message);
  return value;
}

function exactLock(value) {
  const keys = new Set(['operation', 'pid', 'schemaVersion', 'token']);
  if (
    !hasExactKeys(value, keys) ||
    value.schemaVersion !== 1 ||
    !['destroy', 'reconcile', 'write'].includes(value.operation) ||
    !Number.isInteger(value.pid) ||
    value.pid <= 0 ||
    !SHA256_PATTERN.test(value.token ?? '')
  ) {
    fail('STORE_LOCK_INVALID', 'private artifact mutation lock is invalid');
  }
  return value;
}

function assertUniqueHashes(values, expectedLength, code, message) {
  if (
    !Array.isArray(values) ||
    values.length !== expectedLength ||
    values.some((value) => !SHA256_PATTERN.test(value)) ||
    new Set(values).size !== values.length
  ) {
    fail(code, message);
  }
}

class PrivateArtifactReader {
  constructor({ root, forbiddenRoots = [], maxArtifactBytes = DEFAULT_MAX_ARTIFACT_BYTES }) {
    this.root = secureExternalRoot(root, { forbiddenRoots, provision: false }).path;
    this.rootBindingHash = sha256(this.root);
    this.maxArtifactBytes = maxArtifactBytes;
    this.idempotencyRoot = path.join(this.root, 'idempotency');
    this.objectsRoot = path.join(this.root, 'objects');
    this.operationsRoot = path.join(this.root, 'operations');
    this.quarantineRoot = path.join(this.root, 'quarantine');
    this.tombstonesRoot = path.join(this.root, 'tombstones');
    for (const directory of LAYOUT_DIRECTORIES) assertDirectory(path.join(this.root, directory));
    this.assertFormat();
  }

  assertFormat() {
    const format = readJson(path.join(this.root, 'format.json'), 'private store format');
    if (canonicalJson(format) !== canonicalJson(FORMAT)) {
      fail('STORE_FORMAT_MISMATCH', 'private artifact store format is unsupported');
    }
  }

  tombstonePath(locator) {
    return path.join(this.tombstonesRoot, `${locator}.json`);
  }

  objectRoot(locator) {
    return path.join(this.objectsRoot, locator);
  }

  metadataPath(locator) {
    return path.join(this.objectRoot(locator), 'metadata.json');
  }

  assertRootInventory() {
    assertDirectory(this.root);
    for (const entry of readdirSync(this.root, { withFileTypes: true })) {
      if (entry.isSymbolicLink() || !ROOT_ENTRIES.has(entry.name)) {
        fail('STORE_ENTRY_UNEXPECTED', 'private artifact store contains an unexpected entry');
      }
      if (LAYOUT_DIRECTORIES.includes(entry.name)) {
        assertDirectory(path.join(this.root, entry.name));
      }
      if (entry.name === 'format.json' || entry.name === '.mutation-lock') {
        assertPrivateFile(path.join(this.root, entry.name));
      }
    }
  }

  assertObjectInventory(locator) {
    const objectRoot = this.objectRoot(locator);
    assertDirectory(objectRoot);
    const entries = readdirSync(objectRoot, { withFileTypes: true }).sort((left, right) =>
      left.name.localeCompare(right.name),
    );
    if (entries.some((entry) => !['metadata.json', 'payload'].includes(entry.name))) {
      fail('STORE_ENTRY_UNEXPECTED', 'private artifact object contains unexpected entries');
    }
    for (const name of ['metadata.json', 'payload']) {
      assertPrivateFile(path.join(objectRoot, name));
    }
  }

  readTombstone(locator) {
    const tombstone = readJson(this.tombstonePath(locator), 'artifact tombstone');
    const keys = new Set([
      'artifact',
      'artifactManifestHash',
      'authorityGranted',
      'destroyedAt',
      'destructionAuthorizationHash',
      'eligibilityReceiptHash',
      'kind',
      'privateStoreRootHash',
      'receiptSha256',
      'schemaVersion',
      'status',
    ]);
    if (
      !hasExactKeys(tombstone, keys) ||
      tombstone.schemaVersion !== 1 ||
      tombstone.kind !== 'private-artifact-destruction-receipt' ||
      tombstone.status !== 'destroyed' ||
      tombstone.privateStoreRootHash !== this.rootBindingHash ||
      canonicalJson(tombstone.authorityGranted) !== canonicalJson([])
    ) {
      fail('TOMBSTONE_INVALID', 'private artifact tombstone is invalid');
    }
    exactArtifact(tombstone.artifact, {
      deleted: true,
      code: 'TOMBSTONE_INVALID',
      message: 'private artifact tombstone is invalid',
    });
    if (tombstone.artifact.opaqueLocatorHash !== locator) {
      fail('TOMBSTONE_INVALID', 'private artifact tombstone locator is invalid');
    }
    for (const field of [
      'artifactManifestHash',
      'destructionAuthorizationHash',
      'eligibilityReceiptHash',
      'receiptSha256',
    ]) {
      assertSha256(tombstone[field], 'TOMBSTONE_INVALID', 'private artifact tombstone is invalid');
    }
    parseTimestamp(
      tombstone.destroyedAt,
      'TOMBSTONE_INVALID',
      'private artifact tombstone instant is invalid',
    );
    const { receiptSha256, ...body } = tombstone;
    if (receiptSha256 !== contentHash(body)) {
      fail('TOMBSTONE_INVALID', 'private artifact tombstone receipt hash is invalid');
    }
    return tombstone;
  }

  validateOperation(operation, operationId) {
    const commonValid =
      isRecord(operation) &&
      operation.schemaVersion === 1 &&
      operation.kind === 'private-artifact-operation' &&
      operation.operationId === operationId &&
      operation.privateStoreRootHash === this.rootBindingHash &&
      ['write', 'destroy'].includes(operation.operation) &&
      SHA256_PATTERN.test(operationId) &&
      SHA256_PATTERN.test(operation.opaqueLocatorHash ?? '');
    if (!commonValid) {
      fail('OPERATION_JOURNAL_INVALID', 'private artifact operation journal is invalid');
    }

    if (operation.operation === 'write') {
      const keys = new Set([
        'artifact',
        'idempotencyKeyHash',
        'kind',
        'opaqueLocatorHash',
        'operation',
        'operationId',
        'privateStoreRootHash',
        'requestHash',
        'schemaVersion',
        'stageName',
        'state',
      ]);
      if (
        !hasExactKeys(operation, keys) ||
        !['COMMITTED', 'LIVE', 'ROLLED_BACK', 'STAGED'].includes(operation.state) ||
        operation.stageName !== `.${operation.opaqueLocatorHash}.${operation.operationId}.stage` ||
        !SHA256_PATTERN.test(operation.idempotencyKeyHash ?? '') ||
        !SHA256_PATTERN.test(operation.requestHash ?? '')
      ) {
        fail('OPERATION_JOURNAL_INVALID', 'private artifact write journal is invalid');
      }
    } else {
      const keys = new Set([
        'artifact',
        'artifactManifestHash',
        'destroyedAt',
        'destructionAuthorizationHash',
        'eligibilityReceiptHash',
        'kind',
        'opaqueLocatorHash',
        'operation',
        'operationId',
        'privateStoreRootHash',
        'quarantineName',
        'schemaVersion',
        'state',
      ]);
      if (
        !hasExactKeys(operation, keys) ||
        !['AUTHORIZED', 'DESTROYED', 'PAYLOAD_REMOVED', 'QUARANTINED'].includes(operation.state) ||
        operation.quarantineName !== `${operation.opaqueLocatorHash}-${operation.operationId}`
      ) {
        fail('OPERATION_JOURNAL_INVALID', 'private artifact destruction journal is invalid');
      }
      for (const field of [
        'artifactManifestHash',
        'destructionAuthorizationHash',
        'eligibilityReceiptHash',
      ]) {
        assertSha256(
          operation[field],
          'OPERATION_JOURNAL_INVALID',
          'private artifact destruction journal is invalid',
        );
      }
      parseTimestamp(
        operation.destroyedAt,
        'OPERATION_JOURNAL_INVALID',
        'private artifact destruction journal is invalid',
      );
    }
    exactArtifact(operation.artifact, {
      code: 'OPERATION_JOURNAL_INVALID',
      message: 'private artifact operation journal is invalid',
    });
    if (operation.artifact.opaqueLocatorHash !== operation.opaqueLocatorHash) {
      fail('OPERATION_JOURNAL_INVALID', 'private artifact journal locator is invalid');
    }
    return operation;
  }

  readOperationInventory() {
    return readdirSync(this.operationsRoot, { withFileTypes: true })
      .sort((left, right) => left.name.localeCompare(right.name))
      .map((entry) => {
        if (entry.isSymbolicLink() || !entry.isFile() || !/^[a-f0-9]{64}\.json$/.test(entry.name)) {
          fail('STORE_ENTRY_UNEXPECTED', 'private artifact operation inventory is unsafe');
        }
        const operationId = entry.name.slice(0, -5);
        const operationPath = path.join(this.operationsRoot, entry.name);
        return {
          operationId,
          operationPath,
          operation: this.validateOperation(
            readJson(operationPath, 'operation journal'),
            operationId,
          ),
        };
      });
  }

  findIncompleteOperation(locator) {
    for (const { operation } of this.readOperationInventory()) {
      if (
        operation.opaqueLocatorHash === locator &&
        !['COMMITTED', 'ROLLED_BACK', 'DESTROYED'].includes(operation.state)
      ) {
        return true;
      }
    }
    return false;
  }

  readMetadata(locator) {
    assertSha256(locator, 'ARTIFACT_LOCATOR_INVALID', 'artifact locator must be a SHA-256 hash');
    if (existsSync(this.tombstonePath(locator))) {
      this.readTombstone(locator);
      fail('ARTIFACT_DESTROYED', 'private artifact was terminally destroyed');
    }
    const objectRoot = this.objectRoot(locator);
    if (!existsSync(objectRoot)) {
      if (this.findIncompleteOperation(locator)) {
        fail('ARTIFACT_RECOVERY_REQUIRED', 'private artifact operation requires reconciliation');
      }
      fail('ARTIFACT_BYTES_MISSING', 'private artifact bytes are missing');
    }
    this.assertObjectInventory(locator);
    const metadata = readJson(this.metadataPath(locator), 'artifact metadata');
    if (
      !hasExactKeys(
        metadata,
        new Set([
          'artifact',
          'idempotencyKeyHash',
          'kind',
          'privateStoreRootHash',
          'requestHash',
          'schemaVersion',
          'state',
        ]),
      ) ||
      metadata.schemaVersion !== 1 ||
      metadata.kind !== 'private-artifact-metadata' ||
      metadata.state !== 'live' ||
      metadata.privateStoreRootHash !== this.rootBindingHash ||
      !SHA256_PATTERN.test(metadata.idempotencyKeyHash ?? '') ||
      !SHA256_PATTERN.test(metadata.requestHash ?? '')
    ) {
      fail('ARTIFACT_METADATA_INVALID', 'private artifact metadata is invalid');
    }
    exactArtifact(metadata.artifact);
    if (metadata.artifact.opaqueLocatorHash !== locator) {
      fail('ARTIFACT_METADATA_INVALID', 'private artifact locator does not match metadata');
    }
    return metadata;
  }

  resolve(query) {
    if (
      !hasExactKeys(
        query,
        new Set(['expectedByteLength', 'expectedSha256', 'opaqueLocatorHash']),
      ) ||
      !SHA256_PATTERN.test(query.opaqueLocatorHash ?? '') ||
      !SHA256_PATTERN.test(query.expectedSha256 ?? '') ||
      !Number.isInteger(query.expectedByteLength) ||
      query.expectedByteLength <= 0 ||
      query.expectedByteLength > this.maxArtifactBytes
    ) {
      fail('ARTIFACT_RESOLUTION_INVALID', 'private artifact resolution request is invalid');
    }
    this.assertRootInventory();
    const metadata = this.readMetadata(query.opaqueLocatorHash);
    if (
      metadata.artifact.sha256 !== query.expectedSha256 ||
      metadata.artifact.byteLength !== query.expectedByteLength
    ) {
      fail('ARTIFACT_EXPECTATION_MISMATCH', 'private artifact expectation does not match metadata');
    }
    const bytes = readPrivateBytes(
      path.join(this.objectRoot(query.opaqueLocatorHash), 'payload'),
      this.maxArtifactBytes,
      query.expectedByteLength,
    );
    if (sha256(bytes) !== query.expectedSha256) {
      fail('ARTIFACT_BYTES_MISMATCH', 'private artifact bytes do not match their SHA-256');
    }
    return bytes;
  }
}

export function createPrivateArtifactResolver(options) {
  const reader = new PrivateArtifactReader(options);
  return (query) => reader.resolve(query);
}

export class PrivateArtifactStore extends PrivateArtifactReader {
  constructor({
    root,
    forbiddenRoots = [],
    provision = false,
    maxArtifactBytes = DEFAULT_MAX_ARTIFACT_BYTES,
    clock = () => new Date(),
    verifyRetentionEligibility,
    verifyDestructionAuthorization,
    faultInjector,
  }) {
    if (!Number.isInteger(maxArtifactBytes) || maxArtifactBytes <= 0) {
      fail('STORE_LIMIT_INVALID', 'private artifact size limit is invalid');
    }
    const binding = secureExternalRoot(root, { forbiddenRoots, provision });
    for (const directory of LAYOUT_DIRECTORIES) {
      ensureDirectory(path.join(binding.path, directory), provision);
    }
    const formatPath = path.join(binding.path, 'format.json');
    if (!existsSync(formatPath)) {
      if (!provision) fail('STORE_FORMAT_MISSING', 'private artifact store format is missing');
      atomicWriteJson(formatPath, FORMAT);
    }
    super({ root: binding.path, forbiddenRoots, maxArtifactBytes });
    this.clock = clock;
    this.verifyRetentionEligibility = verifyRetentionEligibility;
    this.verifyDestructionAuthorization = verifyDestructionAuthorization;
    this.faultInjector = faultInjector;
    this.idempotencyRoot = path.join(this.root, 'idempotency');
    this.lockPath = path.join(this.root, '.mutation-lock');
  }

  now() {
    let value;
    try {
      value = this.clock();
    } catch {
      fail('CLOCK_UNAVAILABLE', 'private artifact clock is unavailable');
    }
    if (!(value instanceof Date) || !Number.isFinite(value.getTime())) {
      fail('CLOCK_INVALID', 'private artifact clock returned an invalid instant');
    }
    return value;
  }

  operationPath(operationId) {
    return path.join(this.operationsRoot, `${operationId}.json`);
  }

  idempotencyPath(idempotencyKeyHash) {
    return path.join(this.idempotencyRoot, `${idempotencyKeyHash}.json`);
  }

  validateIdempotencyRecord(record, idempotencyKeyHash) {
    const keys = new Set([
      'idempotencyKeyHash',
      'kind',
      'opaqueLocatorHash',
      'requestHash',
      'schemaVersion',
    ]);
    if (
      !hasExactKeys(record, keys) ||
      record.schemaVersion !== 1 ||
      record.kind !== 'private-artifact-idempotency' ||
      record.idempotencyKeyHash !== idempotencyKeyHash ||
      !SHA256_PATTERN.test(record.idempotencyKeyHash ?? '') ||
      !SHA256_PATTERN.test(record.requestHash ?? '') ||
      !SHA256_PATTERN.test(record.opaqueLocatorHash ?? '')
    ) {
      fail('IDEMPOTENCY_RECORD_INVALID', 'private artifact idempotency record is invalid');
    }
    return record;
  }

  readIdempotencyInventory() {
    return readdirSync(this.idempotencyRoot, { withFileTypes: true })
      .sort((left, right) => left.name.localeCompare(right.name))
      .map((entry) => {
        if (entry.isSymbolicLink() || !entry.isFile() || !/^[a-f0-9]{64}\.json$/.test(entry.name)) {
          fail('STORE_ENTRY_UNEXPECTED', 'private artifact idempotency inventory is unsafe');
        }
        const idempotencyKeyHash = entry.name.slice(0, -5);
        return this.validateIdempotencyRecord(
          readJson(path.join(this.idempotencyRoot, entry.name), 'idempotency record'),
          idempotencyKeyHash,
        );
      });
  }

  async acquireLock(operation, timeoutMs = 5_000) {
    const startedAt = Date.now();
    while (true) {
      const token = sha256(randomUUID());
      try {
        const descriptor = openSync(
          this.lockPath,
          constants.O_WRONLY | constants.O_CREAT | constants.O_EXCL | constants.O_NOFOLLOW,
          FILE_MODE,
        );
        try {
          writeFileSync(
            descriptor,
            `${canonicalJson({ schemaVersion: 1, operation, pid: process.pid, token })}\n`,
          );
          fsyncSync(descriptor);
        } finally {
          closeSync(descriptor);
        }
        fsyncDirectory(this.root);
        ACTIVE_LOCK_TOKENS.add(token);
        return token;
      } catch (error) {
        if (error?.code !== 'EEXIST') fail('STORE_LOCK_FAILED', 'private artifact lock failed');
        if (Date.now() - startedAt >= timeoutMs) {
          fail('STORE_LOCK_TIMEOUT', 'private artifact mutation lock timed out');
        }
        await new Promise((resolve) => setTimeout(resolve, 10));
      }
    }
  }

  assertLock(token) {
    const lock = exactLock(readJson(this.lockPath, 'mutation lock'));
    if (lock.token !== token) {
      fail('STORE_LOCK_FENCED', 'private artifact mutation lock fencing token changed');
    }
  }

  async acquireReconcileLock(options) {
    const allowed = new Set(['expectedStrandedLockHash']);
    if (!hasExactKeys(options, allowed, new Set())) {
      fail('STORE_LOCK_RECOVERY_INVALID', 'private artifact lock recovery request is invalid');
    }
    const expected = options.expectedStrandedLockHash;
    if (expected !== undefined && !SHA256_PATTERN.test(expected)) {
      fail('STORE_LOCK_RECOVERY_INVALID', 'private artifact lock recovery hash is invalid');
    }
    if (!existsSync(this.lockPath)) {
      if (expected !== undefined) {
        fail('STORE_LOCK_FENCE_MISMATCH', 'private artifact stranded lock no longer matches');
      }
      return { token: await this.acquireLock('reconcile') };
    }

    const strandedBytes = readPrivateFileBytes(this.lockPath, 1_048_576, 'mutation lock');
    const strandedLockHash = sha256(strandedBytes);
    let stranded;
    try {
      stranded = exactLock(JSON.parse(strandedBytes.toString('utf8')));
    } catch (error) {
      if (!(error instanceof SyntaxError) && error?.code !== 'STORE_LOCK_INVALID') throw error;
    }
    if (stranded && ACTIVE_LOCK_TOKENS.has(stranded.token)) {
      fail('STORE_LOCK_ACTIVE', 'private artifact mutation lock is still active');
    }
    if (expected === undefined) {
      fail(
        'STORE_LOCK_RECOVERY_REQUIRED',
        'private artifact stranded lock requires exact fenced recovery',
        [strandedLockHash],
      );
    }
    if (expected !== strandedLockHash) {
      fail('STORE_LOCK_FENCE_MISMATCH', 'private artifact stranded lock hash does not match');
    }
    fail(
      'STORE_LOCK_RECOVERY_SERIALIZER_UNAVAILABLE',
      'atomic stranded-lock recovery serializer is unavailable',
      [strandedLockHash],
    );
  }

  releaseLock(token) {
    this.assertLock(token);
    unlinkSync(this.lockPath);
    fsyncDirectory(this.root);
    ACTIVE_LOCK_TOKENS.delete(token);
  }

  inject(point) {
    if (typeof this.faultInjector === 'function') this.faultInjector(point);
  }

  validateWrite(request) {
    if (
      !hasExactKeys(
        request,
        new Set(['artifactId', 'bytes', 'idempotencyKey', 'retentionDeadline']),
      ) ||
      !ID_PATTERN.test(request.artifactId ?? '') ||
      !IDEMPOTENCY_PATTERN.test(request.idempotencyKey ?? '') ||
      request.idempotencyKey.includes('..')
    ) {
      fail('ARTIFACT_WRITE_INVALID', 'private artifact write request is invalid');
    }
    if (!(request.bytes instanceof Uint8Array) || request.bytes.byteLength === 0) {
      fail('ARTIFACT_BYTES_INVALID', 'private artifact bytes must be a non-empty byte array');
    }
    if (request.bytes.byteLength > this.maxArtifactBytes) {
      fail('ARTIFACT_TOO_LARGE', 'private artifact exceeds the bounded size policy');
    }
    parseTimestamp(
      request.retentionDeadline,
      'RETENTION_DEADLINE_INVALID',
      'private artifact retention deadline is invalid',
    );
    const bytes = Buffer.from(request.bytes);
    const byteHash = sha256(bytes);
    const idempotencyKeyHash = sha256(request.idempotencyKey);
    const requestHash = contentHash({
      schemaVersion: 1,
      artifactId: request.artifactId,
      byteLength: bytes.byteLength,
      sha256: byteHash,
      retentionDeadline: request.retentionDeadline,
    });
    const opaqueLocatorHash = contentHash({
      domain: 'skill-learning-private-artifact-v1',
      idempotencyKeyHash,
      requestHash,
    });
    return {
      bytes,
      idempotencyKeyHash,
      requestHash,
      artifact: {
        id: request.artifactId,
        opaqueLocatorHash,
        sha256: byteHash,
        byteLength: bytes.byteLength,
        retentionDeadline: request.retentionDeadline,
        deleted: false,
      },
    };
  }

  writeReceipt(artifact, created) {
    return {
      schemaVersion: 1,
      kind: 'private-artifact-write-receipt',
      status: 'live',
      code: created ? 'PRIVATE_ARTIFACT_STORED' : 'PRIVATE_ARTIFACT_REPLAYED',
      artifact,
      privateStoreRootHash: this.rootBindingHash,
      created,
      authorityGranted: [],
    };
  }

  async write(request) {
    const input = this.validateWrite(request);
    const token = await this.acquireLock('write');
    try {
      const indexPath = this.idempotencyPath(input.idempotencyKeyHash);
      if (existsSync(indexPath)) {
        const index = this.validateIdempotencyRecord(
          readJson(indexPath, 'idempotency record'),
          input.idempotencyKeyHash,
        );
        if (index.requestHash !== input.requestHash) {
          fail('IDEMPOTENCY_CONFLICT', 'private artifact idempotency key conflicts');
        }
        if (existsSync(this.tombstonePath(index.opaqueLocatorHash))) {
          this.readTombstone(index.opaqueLocatorHash);
          fail('ARTIFACT_DESTROYED', 'private artifact tombstone prevents recreation');
        }
        const stored = this.readMetadata(index.opaqueLocatorHash);
        if (canonicalJson(stored.artifact) !== canonicalJson(input.artifact)) {
          fail('IDEMPOTENCY_CONFLICT', 'private artifact replay does not match stored metadata');
        }
        this.resolve({
          opaqueLocatorHash: input.artifact.opaqueLocatorHash,
          expectedSha256: input.artifact.sha256,
          expectedByteLength: input.artifact.byteLength,
        });
        return { artifact: input.artifact, receipt: this.writeReceipt(input.artifact, false) };
      }
      if (existsSync(this.tombstonePath(input.artifact.opaqueLocatorHash))) {
        this.readTombstone(input.artifact.opaqueLocatorHash);
        fail('ARTIFACT_DESTROYED', 'private artifact tombstone prevents recreation');
      }
      if (existsSync(this.objectRoot(input.artifact.opaqueLocatorHash))) {
        fail('ARTIFACT_RECOVERY_REQUIRED', 'private artifact write requires reconciliation');
      }
      if (Date.parse(input.artifact.retentionDeadline) <= this.now().getTime()) {
        fail('RETENTION_DEADLINE_INVALID', 'private artifact retention deadline must be future');
      }

      const operationId = sha256(randomUUID());
      const stageName = `.${input.artifact.opaqueLocatorHash}.${operationId}.stage`;
      const stageRoot = path.join(this.objectsRoot, stageName);
      const operationPath = this.operationPath(operationId);
      const metadata = {
        schemaVersion: 1,
        kind: 'private-artifact-metadata',
        state: 'live',
        artifact: input.artifact,
        idempotencyKeyHash: input.idempotencyKeyHash,
        requestHash: input.requestHash,
        privateStoreRootHash: this.rootBindingHash,
      };
      let operation = {
        schemaVersion: 1,
        kind: 'private-artifact-operation',
        operation: 'write',
        operationId,
        state: 'STAGED',
        opaqueLocatorHash: input.artifact.opaqueLocatorHash,
        stageName,
        idempotencyKeyHash: input.idempotencyKeyHash,
        requestHash: input.requestHash,
        artifact: input.artifact,
        privateStoreRootHash: this.rootBindingHash,
      };
      this.assertLock(token);
      atomicWriteJson(operationPath, operation);
      mkdirSync(stageRoot, { mode: DIRECTORY_MODE });
      chmodSync(stageRoot, DIRECTORY_MODE);
      this.inject('write:after-stage-directory');
      writePrivateBytes(path.join(stageRoot, 'payload'), input.bytes);
      atomicWriteJson(path.join(stageRoot, 'metadata.json'), metadata);
      fsyncDirectory(stageRoot);
      this.inject('write:after-stage');

      this.assertLock(token);
      renameSync(stageRoot, this.objectRoot(input.artifact.opaqueLocatorHash));
      fsyncDirectory(this.objectsRoot);
      this.inject('write:after-object-rename');
      operation = { ...operation, state: 'LIVE' };
      atomicWriteJson(operationPath, operation);
      this.inject('write:after-live');

      this.assertLock(token);
      atomicWriteJson(indexPath, {
        schemaVersion: 1,
        kind: 'private-artifact-idempotency',
        idempotencyKeyHash: input.idempotencyKeyHash,
        requestHash: input.requestHash,
        opaqueLocatorHash: input.artifact.opaqueLocatorHash,
      });
      operation = { ...operation, state: 'COMMITTED' };
      atomicWriteJson(operationPath, operation);
      return { artifact: input.artifact, receipt: this.writeReceipt(input.artifact, true) };
    } catch (error) {
      if (error instanceof PrivateArtifactStoreError) throw error;
      fail('WRITE_INTERRUPTED', 'private artifact write interrupted');
    } finally {
      this.releaseLock(token);
    }
  }

  validateEligibility(value, artifact) {
    const keys = new Set([
      'appliedPromotionReceiptHash',
      'artifact',
      'artifactManifestHash',
      'consecutivenessVerifierHash',
      'kind',
      'monitoringEventHashes',
      'monitoringRunIdentityHashes',
      'notBefore',
      'privateStoreRootHash',
      'rollbackWindowClosesAt',
      'rollbackWindowClosureEvidenceHash',
      'schemaVersion',
    ]);
    if (
      !hasExactKeys(value, keys) ||
      value.schemaVersion !== 1 ||
      value.kind !== 'retention-eligibility-receipt' ||
      canonicalJson(value.artifact) !== canonicalJson(artifact) ||
      value.privateStoreRootHash !== this.rootBindingHash
    ) {
      fail('RETENTION_ELIGIBILITY_INVALID', 'retention eligibility receipt is invalid');
    }
    for (const field of [
      'artifactManifestHash',
      'appliedPromotionReceiptHash',
      'consecutivenessVerifierHash',
      'rollbackWindowClosureEvidenceHash',
    ]) {
      assertSha256(
        value[field],
        'RETENTION_ELIGIBILITY_INVALID',
        'retention eligibility receipt is invalid',
      );
    }
    assertUniqueHashes(
      value.monitoringEventHashes,
      3,
      'RETENTION_ELIGIBILITY_INVALID',
      'retention eligibility requires three unique monitoring events',
    );
    assertUniqueHashes(
      value.monitoringRunIdentityHashes,
      3,
      'RETENTION_ELIGIBILITY_INVALID',
      'retention eligibility requires three unique run identities',
    );
    const retention = parseTimestamp(
      artifact.retentionDeadline,
      'RETENTION_ELIGIBILITY_INVALID',
      'retention eligibility receipt is invalid',
    );
    const rollback = parseTimestamp(
      value.rollbackWindowClosesAt,
      'RETENTION_ELIGIBILITY_INVALID',
      'retention eligibility receipt is invalid',
    );
    const notBefore = parseTimestamp(
      value.notBefore,
      'RETENTION_ELIGIBILITY_INVALID',
      'retention eligibility receipt is invalid',
    );
    if (notBefore !== Math.max(retention, rollback)) {
      fail('RETENTION_ELIGIBILITY_INVALID', 'retention eligibility notBefore binding is invalid');
    }
    return value;
  }

  validateAuthorization(value, eligibilityHash, locator) {
    const keys = new Set([
      'artifactLocatorHashes',
      'authorizationId',
      'authorizedAt',
      'cleanupChallengeHash',
      'disposition',
      'eligibilityReceiptHash',
      'expiresAt',
      'kind',
      'nonceHash',
      'schemaVersion',
      'userRoleEventHash',
    ]);
    if (
      !hasExactKeys(value, keys) ||
      value.schemaVersion !== 1 ||
      value.kind !== 'destruction-authorization' ||
      value.disposition !== 'destroy' ||
      value.eligibilityReceiptHash !== eligibilityHash ||
      !ID_PATTERN.test(value.authorizationId ?? '') ||
      canonicalJson(value.artifactLocatorHashes) !== canonicalJson([locator])
    ) {
      fail('DESTRUCTION_AUTHORIZATION_INVALID', 'destruction authorization is invalid');
    }
    for (const field of [
      'eligibilityReceiptHash',
      'cleanupChallengeHash',
      'nonceHash',
      'userRoleEventHash',
    ]) {
      assertSha256(
        value[field],
        'DESTRUCTION_AUTHORIZATION_INVALID',
        'destruction authorization is invalid',
      );
    }
    const authorizedAt = parseTimestamp(
      value.authorizedAt,
      'DESTRUCTION_AUTHORIZATION_INVALID',
      'destruction authorization instant is invalid',
    );
    const expiresAt = parseTimestamp(
      value.expiresAt,
      'DESTRUCTION_AUTHORIZATION_INVALID',
      'destruction authorization expiry is invalid',
    );
    if (authorizedAt >= expiresAt) {
      fail('DESTRUCTION_AUTHORIZATION_INVALID', 'destruction authorization expiry is invalid');
    }
    return { value, authorizedAt, expiresAt };
  }

  async verifyDeletionEvidence(eligibility, authorization) {
    if (
      typeof this.verifyRetentionEligibility !== 'function' ||
      typeof this.verifyDestructionAuthorization !== 'function'
    ) {
      fail('DELETION_AUTHORITY_UNAVAILABLE', 'trusted deletion authority is unavailable');
    }
    let eligibilityTrusted;
    try {
      eligibilityTrusted = await this.verifyRetentionEligibility(eligibility);
    } catch {
      fail('RETENTION_ELIGIBILITY_UNTRUSTED', 'retention eligibility could not be trusted');
    }
    if (eligibilityTrusted !== true) {
      fail('RETENTION_ELIGIBILITY_UNTRUSTED', 'retention eligibility could not be trusted');
    }
    let authorizationTrusted;
    try {
      authorizationTrusted = await this.verifyDestructionAuthorization(authorization);
    } catch {
      fail('DESTRUCTION_AUTHORIZATION_UNTRUSTED', 'destruction authorization is untrusted');
    }
    if (authorizationTrusted !== true) {
      fail('DESTRUCTION_AUTHORIZATION_UNTRUSTED', 'destruction authorization is untrusted');
    }
  }

  destructionReceipt(operation, destroyedAt) {
    const body = {
      schemaVersion: 1,
      kind: 'private-artifact-destruction-receipt',
      status: 'destroyed',
      artifact: { ...operation.artifact, deleted: true },
      artifactManifestHash: operation.artifactManifestHash,
      eligibilityReceiptHash: operation.eligibilityReceiptHash,
      destructionAuthorizationHash: operation.destructionAuthorizationHash,
      destroyedAt,
      privateStoreRootHash: this.rootBindingHash,
      authorityGranted: [],
    };
    return { ...body, receiptSha256: contentHash(body) };
  }

  async destroy(request) {
    if (
      !hasExactKeys(request, new Set(['authorization', 'eligibility', 'opaqueLocatorHash'])) ||
      !SHA256_PATTERN.test(request.opaqueLocatorHash ?? '')
    ) {
      if (
        typeof this.verifyRetentionEligibility !== 'function' ||
        typeof this.verifyDestructionAuthorization !== 'function'
      ) {
        fail('DELETION_AUTHORITY_UNAVAILABLE', 'trusted deletion authority is unavailable');
      }
      fail('DELETION_REQUEST_INVALID', 'private artifact deletion request is invalid');
    }
    if (
      typeof this.verifyRetentionEligibility !== 'function' ||
      typeof this.verifyDestructionAuthorization !== 'function'
    ) {
      fail('DELETION_AUTHORITY_UNAVAILABLE', 'trusted deletion authority is unavailable');
    }
    const token = await this.acquireLock('destroy');
    try {
      if (existsSync(this.tombstonePath(request.opaqueLocatorHash))) {
        return this.readTombstone(request.opaqueLocatorHash);
      }
      const metadata = this.readMetadata(request.opaqueLocatorHash);
      const eligibility = this.validateEligibility(request.eligibility, metadata.artifact);
      const eligibilityReceiptHash = contentHash(eligibility);
      const authorizationResult = this.validateAuthorization(
        request.authorization,
        eligibilityReceiptHash,
        request.opaqueLocatorHash,
      );
      const now = this.now().getTime();
      const notBefore = Date.parse(eligibility.notBefore);
      if (now < notBefore || now < authorizationResult.authorizedAt) {
        fail('DELETION_NOT_YET_ALLOWED', 'private artifact deletion is not yet allowed');
      }
      if (now >= authorizationResult.expiresAt) {
        fail('DESTRUCTION_AUTHORIZATION_EXPIRED', 'destruction authorization expired');
      }
      await this.verifyDeletionEvidence(eligibility, request.authorization);

      const operationId = sha256(randomUUID());
      const quarantineName = `${request.opaqueLocatorHash}-${operationId}`;
      const operationPath = this.operationPath(operationId);
      let operation = {
        schemaVersion: 1,
        kind: 'private-artifact-operation',
        operation: 'destroy',
        operationId,
        state: 'AUTHORIZED',
        opaqueLocatorHash: request.opaqueLocatorHash,
        quarantineName,
        artifact: metadata.artifact,
        artifactManifestHash: eligibility.artifactManifestHash,
        eligibilityReceiptHash,
        destructionAuthorizationHash: contentHash(request.authorization),
        destroyedAt: this.now().toISOString(),
        privateStoreRootHash: this.rootBindingHash,
      };
      this.assertLock(token);
      atomicWriteJson(operationPath, operation);
      this.inject('destroy:after-authorized');
      operation = this.quarantineAuthorizedOperation(operation, operationPath, token);
      this.inject('destroy:after-quarantine');
      operation = this.removeQuarantinedPayload(operation, operationPath, token);
      this.inject('destroy:after-payload-removed');
      return this.commitDestruction(operation, operationPath, token);
    } catch (error) {
      if (error instanceof PrivateArtifactStoreError) throw error;
      fail('DESTRUCTION_INTERRUPTED', 'private artifact destruction interrupted');
    } finally {
      this.releaseLock(token);
    }
  }

  quarantineAuthorizedOperation(operation, operationPath, token) {
    this.assertLock(token);
    const source = this.objectRoot(operation.opaqueLocatorHash);
    const destination = path.join(this.quarantineRoot, operation.quarantineName);
    const sourceExists = existsSync(source);
    const destinationExists = existsSync(destination);
    if (sourceExists === destinationExists) {
      fail('DESTRUCTION_STATE_AMBIGUOUS', 'authorized destruction state is ambiguous');
    }
    if (sourceExists) {
      renameSync(source, destination);
      fsyncDirectory(this.objectsRoot);
      fsyncDirectory(this.quarantineRoot);
      this.inject('destroy:after-quarantine-rename');
    } else {
      verifyAuthorizedObjectDirectory(destination, operation.artifact);
    }
    const updated = { ...operation, state: 'QUARANTINED' };
    atomicWriteJson(operationPath, updated);
    return updated;
  }

  removeQuarantinedPayload(operation, operationPath, token) {
    this.assertLock(token);
    const quarantine = path.join(this.quarantineRoot, operation.quarantineName);
    if (existsSync(quarantine)) {
      removeAuthorizedObjectDirectory(quarantine, operation.artifact, {
        beforeMutation: () => this.assertLock(token),
        afterEntryRemoved: (name) => this.inject(`destroy:after-remove-${name}`),
      });
    }
    const updated = { ...operation, state: 'PAYLOAD_REMOVED' };
    atomicWriteJson(operationPath, updated);
    return updated;
  }

  commitDestruction(operation, operationPath, token) {
    this.assertLock(token);
    if (
      existsSync(this.objectRoot(operation.opaqueLocatorHash)) ||
      existsSync(path.join(this.quarantineRoot, operation.quarantineName))
    ) {
      fail('DESTRUCTION_STATE_AMBIGUOUS', 'artifact payload still exists before tombstone');
    }
    const receipt = this.destructionReceipt(operation, operation.destroyedAt);
    atomicWriteJson(this.tombstonePath(operation.opaqueLocatorHash), receipt);
    atomicWriteJson(operationPath, { ...operation, state: 'DESTROYED' });
    return receipt;
  }

  hasDestroyOperation(locator) {
    return this.readOperationInventory().some(
      ({ operation }) =>
        operation.operation === 'destroy' && operation.opaqueLocatorHash === locator,
    );
  }

  recoverWrite(operation, operationPath, token) {
    const stage = path.join(this.objectsRoot, operation.stageName);
    const object = this.objectRoot(operation.opaqueLocatorHash);
    const index = this.idempotencyPath(operation.idempotencyKeyHash);
    if (operation.state === 'STAGED') {
      const stageExists = existsSync(stage);
      const objectExists = existsSync(object);
      if (existsSync(index) || (stageExists && objectExists)) {
        fail('RECOVERY_STATE_AMBIGUOUS', 'staged write has unexpected committed state');
      }
      if (objectExists) {
        const metadata = this.readMetadata(operation.opaqueLocatorHash);
        if (
          canonicalJson(metadata.artifact) !== canonicalJson(operation.artifact) ||
          metadata.requestHash !== operation.requestHash ||
          metadata.idempotencyKeyHash !== operation.idempotencyKeyHash
        ) {
          fail('RECOVERY_STATE_AMBIGUOUS', 'renamed write does not match its journal');
        }
        this.resolve({
          opaqueLocatorHash: operation.opaqueLocatorHash,
          expectedSha256: operation.artifact.sha256,
          expectedByteLength: operation.artifact.byteLength,
        });
        this.assertLock(token);
        const live = { ...operation, state: 'LIVE' };
        atomicWriteJson(operationPath, live);
        return this.recoverWrite(live, operationPath, token);
      }
      if (stageExists) removeKnownPartialObjectDirectory(stage, () => this.assertLock(token));
      this.assertLock(token);
      atomicWriteJson(operationPath, { ...operation, state: 'ROLLED_BACK' });
      return 'rolled-back-staged-write';
    }
    if (operation.state === 'LIVE') {
      if (!existsSync(object) || existsSync(this.tombstonePath(operation.opaqueLocatorHash))) {
        fail('RECOVERY_STATE_AMBIGUOUS', 'live write payload is unavailable');
      }
      const metadata = this.readMetadata(operation.opaqueLocatorHash);
      if (
        canonicalJson(metadata.artifact) !== canonicalJson(operation.artifact) ||
        metadata.requestHash !== operation.requestHash ||
        metadata.idempotencyKeyHash !== operation.idempotencyKeyHash
      ) {
        fail('RECOVERY_STATE_AMBIGUOUS', 'live write metadata does not match its journal');
      }
      this.resolve({
        opaqueLocatorHash: operation.opaqueLocatorHash,
        expectedSha256: operation.artifact.sha256,
        expectedByteLength: operation.artifact.byteLength,
      });
      this.assertLock(token);
      if (!existsSync(index)) {
        atomicWriteJson(index, {
          schemaVersion: 1,
          kind: 'private-artifact-idempotency',
          idempotencyKeyHash: operation.idempotencyKeyHash,
          requestHash: operation.requestHash,
          opaqueLocatorHash: operation.opaqueLocatorHash,
        });
      }
      atomicWriteJson(operationPath, { ...operation, state: 'COMMITTED' });
      return 'completed-live-write';
    }
    if (operation.state === 'COMMITTED') {
      if (!existsSync(index)) {
        fail('RECOVERY_STATE_AMBIGUOUS', 'committed write is incomplete');
      }
      if (!existsSync(object) && this.hasDestroyOperation(operation.opaqueLocatorHash)) {
        return undefined;
      }
      if (!existsSync(object)) {
        fail('RECOVERY_STATE_AMBIGUOUS', 'committed write payload is missing');
      }
      this.resolve({
        opaqueLocatorHash: operation.opaqueLocatorHash,
        expectedSha256: operation.artifact.sha256,
        expectedByteLength: operation.artifact.byteLength,
      });
      return undefined;
    }
    if (operation.state === 'ROLLED_BACK') {
      if (existsSync(stage)) {
        fail('RECOVERY_STATE_AMBIGUOUS', 'rolled-back write retained unexpected state');
      }
      return undefined;
    }
    fail('OPERATION_STATE_INVALID', 'private artifact write operation state is invalid');
  }

  recoverDestroy(operation, operationPath, token) {
    let current = operation;
    if (current.state === 'AUTHORIZED') {
      current = this.quarantineAuthorizedOperation(current, operationPath, token);
    }
    if (current.state === 'QUARANTINED') {
      current = this.removeQuarantinedPayload(current, operationPath, token);
    }
    if (current.state === 'PAYLOAD_REMOVED') {
      this.commitDestruction(current, operationPath, token);
      return 'completed-authorized-destruction';
    }
    if (current.state === 'DESTROYED') {
      if (
        !existsSync(this.tombstonePath(current.opaqueLocatorHash)) ||
        existsSync(this.objectRoot(current.opaqueLocatorHash)) ||
        existsSync(path.join(this.quarantineRoot, current.quarantineName))
      ) {
        fail('RECOVERY_STATE_AMBIGUOUS', 'destroyed artifact state is inconsistent');
      }
      this.readTombstone(current.opaqueLocatorHash);
      return undefined;
    }
    fail('OPERATION_STATE_INVALID', 'private artifact destruction state is invalid');
  }

  async reconcile(options = {}) {
    const { token } = await this.acquireReconcileLock(options);
    try {
      this.assertRootInventory();
      const recovered = [];
      const operations = this.readOperationInventory();
      for (const { operationId, operationPath, operation } of operations) {
        const action =
          operation.operation === 'write'
            ? this.recoverWrite(operation, operationPath, token)
            : this.recoverDestroy(operation, operationPath, token);
        if (action) recovered.push({ operationId, action });
      }
      const finalOperations = this.readOperationInventory();
      this.assertNoOrphans(finalOperations);
      return {
        status: 'clean',
        recovered,
        privateStoreRootHash: this.rootBindingHash,
      };
    } finally {
      this.releaseLock(token);
    }
  }

  assertNoOrphans(operationEntries) {
    const operations = operationEntries.map(({ operation }) => operation);
    const writeLocators = new Set(
      operations
        .filter((operation) => operation.operation === 'write' && operation.state === 'COMMITTED')
        .map((operation) => operation.opaqueLocatorHash),
    );
    const destroyLocators = new Set(
      operations
        .filter((operation) => operation.operation === 'destroy' && operation.state === 'DESTROYED')
        .map((operation) => operation.opaqueLocatorHash),
    );
    const committedWrites = operations.filter(
      (operation) => operation.operation === 'write' && operation.state === 'COMMITTED',
    );
    const idempotencyRecords = this.readIdempotencyInventory();
    for (const record of idempotencyRecords) {
      const explained = committedWrites.some(
        (operation) =>
          operation.idempotencyKeyHash === record.idempotencyKeyHash &&
          operation.requestHash === record.requestHash &&
          operation.opaqueLocatorHash === record.opaqueLocatorHash,
      );
      if (!explained) {
        fail('STORE_ENTRY_UNEXPECTED', 'private artifact idempotency record is unexplained');
      }
    }
    for (const operation of committedWrites) {
      const indexed = idempotencyRecords.some(
        (record) =>
          record.idempotencyKeyHash === operation.idempotencyKeyHash &&
          record.requestHash === operation.requestHash &&
          record.opaqueLocatorHash === operation.opaqueLocatorHash,
      );
      if (!indexed) {
        fail('RECOVERY_STATE_AMBIGUOUS', 'committed write lacks its idempotency record');
      }
    }
    const committedDestructions = operations.filter(
      (operation) => operation.operation === 'destroy' && operation.state === 'DESTROYED',
    );
    for (const destruction of committedDestructions) {
      const sourceWrite = committedWrites.find(
        (operation) => operation.opaqueLocatorHash === destruction.opaqueLocatorHash,
      );
      if (
        !sourceWrite ||
        canonicalJson(sourceWrite.artifact) !== canonicalJson(destruction.artifact)
      ) {
        fail('DESTRUCTION_RELATION_INVALID', 'destruction journal lacks its committed write');
      }
    }
    for (const entry of readdirSync(this.objectsRoot, { withFileTypes: true })) {
      if (
        entry.isSymbolicLink() ||
        !entry.isDirectory() ||
        !SHA256_PATTERN.test(entry.name) ||
        !writeLocators.has(entry.name) ||
        destroyLocators.has(entry.name)
      ) {
        fail('STORE_ENTRY_UNEXPECTED', 'private artifact object inventory is unexplained');
      }
      const metadata = this.readMetadata(entry.name);
      const committedWrite = committedWrites.find(
        (operation) => operation.opaqueLocatorHash === entry.name,
      );
      if (
        !committedWrite ||
        canonicalJson(metadata.artifact) !== canonicalJson(committedWrite.artifact) ||
        metadata.idempotencyKeyHash !== committedWrite.idempotencyKeyHash ||
        metadata.requestHash !== committedWrite.requestHash
      ) {
        fail('ARTIFACT_RELATION_INVALID', 'artifact metadata is not bound to its write journal');
      }
      this.resolve({
        opaqueLocatorHash: entry.name,
        expectedSha256: metadata.artifact.sha256,
        expectedByteLength: metadata.artifact.byteLength,
      });
    }
    for (const entry of readdirSync(this.quarantineRoot, { withFileTypes: true })) {
      if (entry.isSymbolicLink() || entry.isDirectory() || entry.isFile()) {
        fail('RECOVERY_STATE_AMBIGUOUS', 'private artifact quarantine is not empty');
      }
    }
    for (const entry of readdirSync(this.tombstonesRoot, { withFileTypes: true })) {
      if (entry.isSymbolicLink() || !entry.isFile() || !/^[a-f0-9]{64}\.json$/.test(entry.name)) {
        fail('STORE_ENTRY_UNEXPECTED', 'private artifact tombstone inventory is unsafe');
      }
      const locator = entry.name.slice(0, -5);
      if (!destroyLocators.has(locator) || existsSync(this.objectRoot(locator))) {
        fail('RECOVERY_STATE_AMBIGUOUS', 'private artifact tombstone state is unexplained');
      }
      const tombstone = this.readTombstone(locator);
      const destruction = committedDestructions.find(
        (operation) => operation.opaqueLocatorHash === locator,
      );
      if (
        !destruction ||
        canonicalJson(tombstone) !==
          canonicalJson(this.destructionReceipt(destruction, destruction.destroyedAt))
      ) {
        fail('TOMBSTONE_RELATION_INVALID', 'tombstone is not bound to its destruction journal');
      }
    }
  }
}
