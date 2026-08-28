import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import {
  chmod,
  lstat,
  mkdtemp,
  mkdir,
  readFile,
  readdir,
  rm,
  symlink,
  writeFile,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { canonicalJson } from './lib/skill-learning-contract.mjs';
import {
  PrivateArtifactStore,
  PrivateArtifactStoreError,
  createPrivateArtifactResolver,
} from './lib/skill-learning-private-store.mjs';

const SHA = 'a'.repeat(64);
const OTHER_SHA = 'b'.repeat(64);
const THIRD_SHA = 'c'.repeat(64);
const FOURTH_SHA = 'd'.repeat(64);

function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

function contentHash(value) {
  return sha256(canonicalJson(value));
}

async function fixture(context, options = {}) {
  const parent = await mkdtemp(path.join(tmpdir(), 'skill-learning-private-store-'));
  context.after(() => rm(parent, { recursive: true, force: true }));
  let currentTime = new Date('2026-08-28T16:00:00.000Z');
  const root = path.join(parent, 'private-store');
  const store = new PrivateArtifactStore({
    root,
    forbiddenRoots: [process.cwd()],
    provision: true,
    clock: () => new Date(currentTime),
    verifyRetentionEligibility: options.verifyRetentionEligibility,
    verifyDestructionAuthorization: options.verifyDestructionAuthorization,
    faultInjector: options.faultInjector,
  });
  return {
    parent,
    root,
    store,
    setTime(value) {
      currentTime = new Date(value);
    },
  };
}

function writeRequest(overrides = {}) {
  return {
    idempotencyKey: 'artifact-write-001',
    artifactId: 'artifact-001',
    bytes: Buffer.from('private opaque artifact bytes', 'utf8'),
    retentionDeadline: '2026-09-10T00:00:00.000Z',
    ...overrides,
  };
}

function deletionRecords(writeResult, overrides = {}) {
  const artifact = writeResult.artifact;
  const eligibility = {
    schemaVersion: 1,
    kind: 'retention-eligibility-receipt',
    artifactManifestHash: SHA,
    artifact,
    appliedPromotionReceiptHash: OTHER_SHA,
    monitoringEventHashes: [SHA, OTHER_SHA, THIRD_SHA],
    monitoringRunIdentityHashes: [OTHER_SHA, THIRD_SHA, FOURTH_SHA],
    consecutivenessVerifierHash: THIRD_SHA,
    rollbackWindowClosesAt: '2026-09-12T00:00:00.000Z',
    rollbackWindowClosureEvidenceHash: FOURTH_SHA,
    notBefore: '2026-09-12T00:00:00.000Z',
    privateStoreRootHash: writeResult.receipt.privateStoreRootHash,
    ...overrides.eligibility,
  };
  const authorization = {
    schemaVersion: 1,
    kind: 'destruction-authorization',
    eligibilityReceiptHash: contentHash(eligibility),
    artifactLocatorHashes: [artifact.opaqueLocatorHash],
    cleanupChallengeHash: SHA,
    nonceHash: OTHER_SHA,
    userRoleEventHash: THIRD_SHA,
    authorizationId: 'destruction-authorization-001',
    authorizedAt: '2026-09-12T01:00:00.000Z',
    expiresAt: '2026-09-13T00:00:00.000Z',
    disposition: 'destroy',
    ...overrides.authorization,
  };
  return { eligibility, authorization };
}

test('writes immutable opaque artifacts with private modes and idempotent sanitized receipts', async (context) => {
  const { root, store } = await fixture(context);
  const first = await store.write(writeRequest());
  const replay = await store.write(writeRequest());

  assert.deepEqual(replay.artifact, first.artifact);
  assert.equal(first.receipt.created, true);
  assert.equal(replay.receipt.created, false);
  assert.equal(first.artifact.sha256, sha256(writeRequest().bytes));
  assert.equal(first.artifact.byteLength, writeRequest().bytes.byteLength);
  assert.equal(first.artifact.deleted, false);
  assert.match(first.artifact.opaqueLocatorHash, /^[a-f0-9]{64}$/);
  assert.notEqual(first.artifact.opaqueLocatorHash, first.artifact.sha256);
  assert.deepEqual(
    store.resolve({
      opaqueLocatorHash: first.artifact.opaqueLocatorHash,
      expectedSha256: first.artifact.sha256,
      expectedByteLength: first.artifact.byteLength,
    }),
    writeRequest().bytes,
  );

  const objectRoot = path.join(root, 'objects', first.artifact.opaqueLocatorHash);
  assert.equal((await lstat(root)).mode & 0o777, 0o700);
  assert.equal((await lstat(objectRoot)).mode & 0o777, 0o700);
  assert.equal((await lstat(path.join(objectRoot, 'payload'))).mode & 0o777, 0o600);
  assert.equal((await lstat(path.join(objectRoot, 'metadata.json'))).mode & 0o777, 0o600);
  const publicResult = JSON.stringify(first);
  assert.doesNotMatch(publicResult, new RegExp(root.replaceAll('/', '\\/')));
  assert.doesNotMatch(publicResult, /private opaque artifact bytes|artifact-write-001/);
  assert.deepEqual(first.receipt.authorityGranted, []);
});

test('rejects idempotency conflicts, unsafe input, forbidden roots, and oversized artifacts', async (context) => {
  const { parent, store } = await fixture(context);
  await store.write(writeRequest());

  await assert.rejects(
    () => store.write(writeRequest({ bytes: Buffer.from('different') })),
    (error) => error instanceof PrivateArtifactStoreError && error.code === 'IDEMPOTENCY_CONFLICT',
  );
  for (const request of [
    writeRequest({ artifactId: '../artifact' }),
    writeRequest({ idempotencyKey: '../write' }),
    writeRequest({ bytes: Buffer.alloc(0) }),
    writeRequest({ bytes: 'not-bytes' }),
    writeRequest({ retentionDeadline: 'not-a-date' }),
  ]) {
    await assert.rejects(
      () => store.write(request),
      (error) => error instanceof PrivateArtifactStoreError,
    );
  }

  const limited = new PrivateArtifactStore({
    root: path.join(parent, 'limited'),
    forbiddenRoots: [process.cwd()],
    provision: true,
    maxArtifactBytes: 4,
  });
  await assert.rejects(
    () => limited.write(writeRequest({ bytes: Buffer.alloc(5) })),
    (error) => error instanceof PrivateArtifactStoreError && error.code === 'ARTIFACT_TOO_LARGE',
  );
  assert.throws(
    () =>
      new PrivateArtifactStore({
        root: path.join(process.cwd(), '.private-artifacts'),
        forbiddenRoots: [process.cwd()],
        provision: true,
      }),
    (error) => error.code === 'ROOT_INSIDE_FORBIDDEN_PATH',
  );
});

test('retention is a deletion floor and never automatic deletion authority', async (context) => {
  const { store, setTime } = await fixture(context);
  const written = await store.write(writeRequest());
  setTime('2026-10-01T00:00:00.000Z');

  assert.deepEqual(
    store.resolve({
      opaqueLocatorHash: written.artifact.opaqueLocatorHash,
      expectedSha256: written.artifact.sha256,
      expectedByteLength: written.artifact.byteLength,
    }),
    writeRequest().bytes,
  );
  await assert.rejects(
    () => store.destroy({ opaqueLocatorHash: written.artifact.opaqueLocatorHash }),
    (error) =>
      error instanceof PrivateArtifactStoreError && error.code === 'DELETION_AUTHORITY_UNAVAILABLE',
  );
});

test('destroys only after exact independent eligibility and authorization then preserves a tombstone', async (context) => {
  const { root, store, setTime } = await fixture(context, {
    verifyRetentionEligibility: () => true,
    verifyDestructionAuthorization: () => true,
  });
  const written = await store.write(writeRequest());
  const records = deletionRecords(written);

  await assert.rejects(
    () => store.destroy({ opaqueLocatorHash: written.artifact.opaqueLocatorHash, ...records }),
    (error) =>
      error instanceof PrivateArtifactStoreError && error.code === 'DELETION_NOT_YET_ALLOWED',
  );
  setTime('2026-09-12T02:00:00.000Z');
  const destroyed = await store.destroy({
    opaqueLocatorHash: written.artifact.opaqueLocatorHash,
    ...records,
  });

  assert.equal(destroyed.status, 'destroyed');
  assert.equal(destroyed.artifact.deleted, true);
  assert.equal(destroyed.artifact.opaqueLocatorHash, written.artifact.opaqueLocatorHash);
  assert.equal(destroyed.eligibilityReceiptHash, contentHash(records.eligibility));
  assert.equal(destroyed.destructionAuthorizationHash, contentHash(records.authorization));
  assert.deepEqual(destroyed.authorityGranted, []);
  assert.doesNotMatch(JSON.stringify(destroyed), new RegExp(root.replaceAll('/', '\\/')));
  assert.doesNotMatch(JSON.stringify(destroyed), /private opaque artifact bytes/);
  assert.equal(
    (await lstat(path.join(root, 'tombstones', `${written.artifact.opaqueLocatorHash}.json`)))
      .mode & 0o777,
    0o600,
  );
  assert.throws(
    () =>
      store.resolve({
        opaqueLocatorHash: written.artifact.opaqueLocatorHash,
        expectedSha256: written.artifact.sha256,
        expectedByteLength: written.artifact.byteLength,
      }),
    (error) => error instanceof PrivateArtifactStoreError && error.code === 'ARTIFACT_DESTROYED',
  );
  await assert.rejects(
    () => store.write(writeRequest()),
    (error) => error instanceof PrivateArtifactStoreError && error.code === 'ARTIFACT_DESTROYED',
  );
});

test('rejects stale, mismatched, or untrusted deletion evidence', async (context) => {
  const { store, setTime } = await fixture(context, {
    verifyRetentionEligibility: (value) => value.trusted !== false,
    verifyDestructionAuthorization: (value) => value.trusted !== false,
  });
  const written = await store.write(writeRequest());
  setTime('2026-09-12T02:00:00.000Z');

  for (const records of [
    deletionRecords(written, { eligibility: { monitoringEventHashes: [SHA, SHA, THIRD_SHA] } }),
    deletionRecords(written, { eligibility: { privateStoreRootHash: FOURTH_SHA } }),
    deletionRecords(written, { authorization: { expiresAt: '2026-09-12T01:30:00.000Z' } }),
    deletionRecords(written, { authorization: { artifactLocatorHashes: [FOURTH_SHA] } }),
    deletionRecords(written, { eligibility: { trusted: false } }),
    deletionRecords(written, { authorization: { trusted: false } }),
  ]) {
    await assert.rejects(
      () => store.destroy({ opaqueLocatorHash: written.artifact.opaqueLocatorHash, ...records }),
      (error) => error instanceof PrivateArtifactStoreError,
    );
  }
});

test('reconciles interrupted writes from durable journals without guessing', async (context) => {
  let fault = 'write:after-stage';
  const { store } = await fixture(context, {
    faultInjector(point) {
      if (point === fault) throw new Error('synthetic interruption');
    },
  });

  await assert.rejects(() => store.write(writeRequest()), /private artifact write interrupted/);
  const rolledBack = await store.reconcile();
  assert.equal(rolledBack.status, 'clean');
  assert.equal(rolledBack.recovered[0].action, 'rolled-back-staged-write');

  fault = 'write:after-live';
  await assert.rejects(() => store.write(writeRequest()), /private artifact write interrupted/);
  fault = undefined;
  const completed = await store.reconcile();
  assert.equal(completed.recovered[0].action, 'completed-live-write');
  const replay = await store.write(writeRequest());
  assert.equal(replay.receipt.created, false);
});

test('reconciles only already-authorized interrupted destruction', async (context) => {
  let fault = 'destroy:after-quarantine';
  const { store, setTime } = await fixture(context, {
    verifyRetentionEligibility: () => true,
    verifyDestructionAuthorization: () => true,
    faultInjector(point) {
      if (point === fault) throw new Error('synthetic interruption');
    },
  });
  const written = await store.write(writeRequest());
  const records = deletionRecords(written);
  setTime('2026-09-12T02:00:00.000Z');

  await assert.rejects(
    () => store.destroy({ opaqueLocatorHash: written.artifact.opaqueLocatorHash, ...records }),
    /private artifact destruction interrupted/,
  );
  fault = undefined;
  const reconciliation = await store.reconcile();
  assert.equal(reconciliation.recovered[0].action, 'completed-authorized-destruction');
  assert.throws(
    () =>
      store.resolve({
        opaqueLocatorHash: written.artifact.opaqueLocatorHash,
        expectedSha256: written.artifact.sha256,
        expectedByteLength: written.artifact.byteLength,
      }),
    (error) => error instanceof PrivateArtifactStoreError && error.code === 'ARTIFACT_DESTROYED',
  );
});

test('read-only resolver rejects symlinks, permission drift, unexplained loss, and unknown inventory', async (context) => {
  const { parent, root, store } = await fixture(context);
  const written = await store.write(writeRequest());
  const query = {
    opaqueLocatorHash: written.artifact.opaqueLocatorHash,
    expectedSha256: written.artifact.sha256,
    expectedByteLength: written.artifact.byteLength,
  };
  const resolver = createPrivateArtifactResolver({ root, forbiddenRoots: [process.cwd()] });
  assert.deepEqual(resolver(query), writeRequest().bytes);
  assert.equal(typeof resolver.write, 'undefined');

  const unexpectedObjectEntry = path.join(
    root,
    'objects',
    written.artifact.opaqueLocatorHash,
    'unexpected',
  );
  await writeFile(unexpectedObjectEntry, 'unexpected', { mode: 0o600 });
  assert.throws(
    () => resolver(query),
    (error) =>
      error instanceof PrivateArtifactStoreError && error.code === 'STORE_ENTRY_UNEXPECTED',
  );
  await rm(unexpectedObjectEntry);

  const payload = path.join(root, 'objects', written.artifact.opaqueLocatorHash, 'payload');
  await chmod(payload, 0o644);
  assert.throws(
    () => resolver(query),
    (error) => error instanceof PrivateArtifactStoreError && error.code === 'FILE_PERMISSION_DRIFT',
  );
  await chmod(payload, 0o600);
  const replacement = path.join(parent, 'replacement');
  await writeFile(replacement, writeRequest().bytes, { mode: 0o600 });
  await rm(payload);
  await symlink(replacement, payload);
  assert.throws(
    () => resolver(query),
    (error) => error instanceof PrivateArtifactStoreError && error.code === 'UNSAFE_ARTIFACT_FILE',
  );
  await rm(payload);
  assert.throws(
    () => resolver(query),
    (error) =>
      error instanceof PrivateArtifactStoreError && error.code === 'ARTIFACT_BYTES_MISSING',
  );

  await mkdir(path.join(root, 'unexpected'), { mode: 0o700 });
  assert.throws(
    () => resolver(query),
    (error) =>
      error instanceof PrivateArtifactStoreError && error.code === 'STORE_ENTRY_UNEXPECTED',
  );
  await assert.rejects(
    () => store.reconcile(),
    (error) =>
      error instanceof PrivateArtifactStoreError && error.code === 'STORE_ENTRY_UNEXPECTED',
  );
});

test('sanitizes verifier and callback failures without leaking private values', async (context) => {
  const privateMessage = 'SYNTHETIC_SECRET at /private/store';
  const { root, store, setTime } = await fixture(context, {
    verifyRetentionEligibility() {
      throw new Error(privateMessage);
    },
    verifyDestructionAuthorization: () => true,
  });
  const written = await store.write(writeRequest());
  setTime('2026-09-12T02:00:00.000Z');
  const records = deletionRecords(written);

  await assert.rejects(
    () => store.destroy({ opaqueLocatorHash: written.artifact.opaqueLocatorHash, ...records }),
    (error) =>
      error instanceof PrivateArtifactStoreError &&
      error.code === 'RETENTION_ELIGIBILITY_UNTRUSTED' &&
      !error.message.includes(privateMessage),
  );
  const persistedMetadata = JSON.parse(
    await readFile(
      path.join(root, 'objects', written.artifact.opaqueLocatorHash, 'metadata.json'),
      'utf8',
    ),
  );
  assert.equal(persistedMetadata.artifact.sha256, written.artifact.sha256);
});

test('rejects traversal or schema drift in durable operation journals', async (context) => {
  const { parent, root, store } = await fixture(context, {
    faultInjector(point) {
      if (point === 'write:after-stage') throw new Error('synthetic interruption');
    },
  });
  await assert.rejects(() => store.write(writeRequest()), /private artifact write interrupted/);

  const operationNames = await readdir(path.join(root, 'operations'));
  assert.equal(operationNames.length, 1);
  const operationPath = path.join(root, 'operations', operationNames[0]);
  const operation = JSON.parse(await readFile(operationPath, 'utf8'));
  operation.stageName = '../../sentinel';
  await writeFile(operationPath, `${canonicalJson(operation)}\n`, { mode: 0o600 });
  const sentinel = path.join(parent, 'sentinel');
  await mkdir(sentinel, { mode: 0o700 });
  await writeFile(path.join(sentinel, 'keep'), 'unchanged', { mode: 0o600 });

  await assert.rejects(
    () => store.reconcile(),
    (error) =>
      error instanceof PrivateArtifactStoreError && error.code === 'OPERATION_JOURNAL_INVALID',
  );
  assert.equal(await readFile(path.join(sentinel, 'keep'), 'utf8'), 'unchanged');
});

test('detects an exact stranded lock but blocks replacement without an atomic serializer', async (context) => {
  const { root, store } = await fixture(context);
  const strandedLock = {
    schemaVersion: 1,
    operation: 'write',
    pid: 999_999,
    token: SHA,
  };
  const strandedLockBytes = Buffer.from(`${canonicalJson(strandedLock)}\n`, 'utf8');
  const strandedLockHash = sha256(strandedLockBytes);
  await writeFile(path.join(root, '.mutation-lock'), strandedLockBytes, {
    mode: 0o600,
  });

  await assert.rejects(
    () => store.reconcile(),
    (error) =>
      error instanceof PrivateArtifactStoreError &&
      error.code === 'STORE_LOCK_RECOVERY_REQUIRED' &&
      error.details[0] === strandedLockHash,
  );
  await assert.rejects(
    () => store.reconcile({ expectedStrandedLockHash: OTHER_SHA }),
    (error) =>
      error instanceof PrivateArtifactStoreError && error.code === 'STORE_LOCK_FENCE_MISMATCH',
  );

  await assert.rejects(
    () => store.reconcile({ expectedStrandedLockHash: strandedLockHash }),
    (error) =>
      error instanceof PrivateArtifactStoreError &&
      error.code === 'STORE_LOCK_RECOVERY_SERIALIZER_UNAVAILABLE',
  );
  assert.deepEqual(await readFile(path.join(root, '.mutation-lock')), strandedLockBytes);
});

test('never steals a live lock or mutates malformed crash residue', async (context) => {
  const active = await fixture(context);
  const token = await active.store.acquireLock('write');
  try {
    await assert.rejects(
      () => active.store.reconcile(),
      (error) => error instanceof PrivateArtifactStoreError && error.code === 'STORE_LOCK_ACTIVE',
    );
  } finally {
    active.store.releaseLock(token);
  }

  const malformed = Buffer.from('{', 'utf8');
  const malformedHash = sha256(malformed);
  const crashed = await fixture(context);
  await writeFile(path.join(crashed.root, '.mutation-lock'), malformed, { mode: 0o600 });
  await assert.rejects(
    () => crashed.store.reconcile(),
    (error) =>
      error instanceof PrivateArtifactStoreError &&
      error.code === 'STORE_LOCK_RECOVERY_REQUIRED' &&
      error.details[0] === malformedHash,
  );
  await assert.rejects(
    () => crashed.store.reconcile({ expectedStrandedLockHash: malformedHash }),
    (error) =>
      error instanceof PrivateArtifactStoreError &&
      error.code === 'STORE_LOCK_RECOVERY_SERIALIZER_UNAVAILABLE',
  );
  assert.deepEqual(await readFile(path.join(crashed.root, '.mutation-lock')), malformed);
});

test('serializes concurrent writes and destruction under the mutation lock', async (context) => {
  const { store, setTime } = await fixture(context, {
    verifyRetentionEligibility: () => true,
    verifyDestructionAuthorization: () => true,
  });
  const writes = await Promise.all([store.write(writeRequest()), store.write(writeRequest())]);
  assert.deepEqual(writes.map((result) => result.receipt.created).sort(), [false, true]);

  setTime('2026-09-12T02:00:00.000Z');
  const records = deletionRecords(writes[0]);
  const request = { opaqueLocatorHash: writes[0].artifact.opaqueLocatorHash, ...records };
  const destructions = await Promise.all([store.destroy(request), store.destroy(request)]);
  assert.deepEqual(destructions[1], destructions[0]);
  assert.equal(destructions[0].status, 'destroyed');
});

test('reconcile rejects corrupted idempotency and tombstone inventories', async (context) => {
  const idempotencyFixture = await fixture(context);
  await idempotencyFixture.store.write(writeRequest());
  const indexNames = await readdir(path.join(idempotencyFixture.root, 'idempotency'));
  assert.equal(indexNames.length, 1);
  const indexPath = path.join(idempotencyFixture.root, 'idempotency', indexNames[0]);
  const index = JSON.parse(await readFile(indexPath, 'utf8'));
  await writeFile(indexPath, `${canonicalJson({ ...index, unexpected: true })}\n`, { mode: 0o600 });
  await assert.rejects(
    () => idempotencyFixture.store.reconcile(),
    (error) =>
      error instanceof PrivateArtifactStoreError && error.code === 'IDEMPOTENCY_RECORD_INVALID',
  );

  const tombstoneFixture = await fixture(context, {
    verifyRetentionEligibility: () => true,
    verifyDestructionAuthorization: () => true,
  });
  const written = await tombstoneFixture.store.write(writeRequest());
  tombstoneFixture.setTime('2026-09-12T02:00:00.000Z');
  await tombstoneFixture.store.destroy({
    opaqueLocatorHash: written.artifact.opaqueLocatorHash,
    ...deletionRecords(written),
  });
  const tombstonePath = path.join(
    tombstoneFixture.root,
    'tombstones',
    `${written.artifact.opaqueLocatorHash}.json`,
  );
  const tombstone = JSON.parse(await readFile(tombstonePath, 'utf8'));
  await writeFile(
    tombstonePath,
    `${canonicalJson({ ...tombstone, receiptSha256: '0'.repeat(64) })}\n`,
    { mode: 0o600 },
  );
  await assert.rejects(
    () => tombstoneFixture.store.reconcile(),
    (error) => error instanceof PrivateArtifactStoreError && error.code === 'TOMBSTONE_INVALID',
  );
});

test('reconciles crash windows between filesystem mutation and journal transitions', async (context) => {
  let writeFault = 'write:after-stage-directory';
  const writeFixture = await fixture(context, {
    faultInjector(point) {
      if (point === writeFault) throw new Error('synthetic interruption');
    },
  });
  await assert.rejects(() => writeFixture.store.write(writeRequest()), /write interrupted/);
  writeFault = undefined;
  const partialStage = await writeFixture.store.reconcile();
  assert.equal(partialStage.recovered[0].action, 'rolled-back-staged-write');

  writeFault = 'write:after-object-rename';
  await assert.rejects(() => writeFixture.store.write(writeRequest()), /write interrupted/);
  writeFault = undefined;
  const renamedObject = await writeFixture.store.reconcile();
  assert.equal(renamedObject.recovered[0].action, 'completed-live-write');

  let destroyFault = 'destroy:after-quarantine-rename';
  const renameFixture = await fixture(context, {
    verifyRetentionEligibility: () => true,
    verifyDestructionAuthorization: () => true,
    faultInjector(point) {
      if (point === destroyFault) throw new Error('synthetic interruption');
    },
  });
  const renamed = await renameFixture.store.write(writeRequest());
  renameFixture.setTime('2026-09-12T02:00:00.000Z');
  await assert.rejects(
    () =>
      renameFixture.store.destroy({
        opaqueLocatorHash: renamed.artifact.opaqueLocatorHash,
        ...deletionRecords(renamed),
      }),
    /destruction interrupted/,
  );
  destroyFault = undefined;
  const quarantined = await renameFixture.store.reconcile();
  assert.equal(quarantined.recovered[0].action, 'completed-authorized-destruction');

  let removalFault = 'destroy:after-remove-metadata.json';
  const removalFixture = await fixture(context, {
    verifyRetentionEligibility: () => true,
    verifyDestructionAuthorization: () => true,
    faultInjector(point) {
      if (point === removalFault) throw new Error('synthetic interruption');
    },
  });
  const partiallyRemoved = await removalFixture.store.write(writeRequest());
  removalFixture.setTime('2026-09-12T02:00:00.000Z');
  await assert.rejects(
    () =>
      removalFixture.store.destroy({
        opaqueLocatorHash: partiallyRemoved.artifact.opaqueLocatorHash,
        ...deletionRecords(partiallyRemoved),
      }),
    /destruction interrupted/,
  );
  removalFault = undefined;
  const removed = await removalFixture.store.reconcile();
  assert.equal(removed.recovered[0].action, 'completed-authorized-destruction');
});

test('reconcile binds metadata and tombstones to their committed operations', async (context) => {
  const metadataFixture = await fixture(context);
  const written = await metadataFixture.store.write(writeRequest());
  const metadataPath = path.join(
    metadataFixture.root,
    'objects',
    written.artifact.opaqueLocatorHash,
    'metadata.json',
  );
  const metadata = JSON.parse(await readFile(metadataPath, 'utf8'));
  await writeFile(
    metadataPath,
    `${canonicalJson({ ...metadata, idempotencyKeyHash: THIRD_SHA, requestHash: FOURTH_SHA })}\n`,
    { mode: 0o600 },
  );
  await assert.rejects(
    () => metadataFixture.store.reconcile(),
    (error) =>
      error instanceof PrivateArtifactStoreError && error.code === 'ARTIFACT_RELATION_INVALID',
  );

  const tombstoneFixture = await fixture(context, {
    verifyRetentionEligibility: () => true,
    verifyDestructionAuthorization: () => true,
  });
  const destroyedWrite = await tombstoneFixture.store.write(writeRequest());
  tombstoneFixture.setTime('2026-09-12T02:00:00.000Z');
  await tombstoneFixture.store.destroy({
    opaqueLocatorHash: destroyedWrite.artifact.opaqueLocatorHash,
    ...deletionRecords(destroyedWrite),
  });
  const tombstonePath = path.join(
    tombstoneFixture.root,
    'tombstones',
    `${destroyedWrite.artifact.opaqueLocatorHash}.json`,
  );
  const tombstone = JSON.parse(await readFile(tombstonePath, 'utf8'));
  const tamperedBody = { ...tombstone, artifactManifestHash: FOURTH_SHA };
  delete tamperedBody.receiptSha256;
  await writeFile(
    tombstonePath,
    `${canonicalJson({ ...tamperedBody, receiptSha256: contentHash(tamperedBody) })}\n`,
    { mode: 0o600 },
  );
  await assert.rejects(
    () => tombstoneFixture.store.reconcile(),
    (error) =>
      error instanceof PrivateArtifactStoreError && error.code === 'TOMBSTONE_RELATION_INVALID',
  );
});
