#!/usr/bin/env node
import { createHash, randomUUID } from 'node:crypto';
import {
  chmod,
  copyFile,
  lstat,
  mkdir,
  open,
  readFile,
  rename,
  rm,
  stat,
  writeFile,
} from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  canonicalJson,
  contentHash,
  contractHash,
  validateContract,
} from './lib/skill-learning-contract.mjs';
import { secureExternalRoot } from './lib/skill-learning-controller.mjs';
import {
  acquireSkillMutationLock,
  markSkillMutationLockStale,
  reconcileSkillMutationLock,
  releaseSkillMutationLock,
  resolveGitMutationLockPath,
} from './lib/skill-mutation-lock.mjs';

const CANDIDATE_PATHS = new Set([
  '.agents/skills/blog-write/SKILL.md',
  '.agents/skills/blog-write/references/editorial-method.md',
  '.agents/skills/blog-audit/SKILL.md',
  '.agents/skills/blog-audit/references/audit-method.md',
  '.agents/skills/blog-audit/scripts/analyze-article.mjs',
]);
const SHA256_PATTERN = /^[a-f0-9]{64}$/;
const PRIVATE_FILE_MODE = 0o600;

export class PromotionError extends Error {
  constructor(code, message, details = [], receipt) {
    super(message);
    this.name = 'PromotionError';
    this.code = code;
    this.details = details;
    this.receipt = receipt;
  }
}

function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

async function exists(value) {
  try {
    await lstat(value);
    return true;
  } catch (error) {
    if (error?.code === 'ENOENT') return false;
    throw error;
  }
}

async function assertRegularDirectory(value, label) {
  const status = await lstat(value);
  if (status.isSymbolicLink() || !status.isDirectory()) {
    throw new PromotionError('UNSAFE_ROOT', `${label} must be a regular directory`);
  }
}

async function assertNoSymlinkSegments(root, relativePath) {
  let current = path.resolve(root);
  for (const segment of relativePath.split('/')) {
    current = path.join(current, segment);
    const status = await lstat(current);
    if (status.isSymbolicLink()) {
      throw new PromotionError('PATH_SYMLINK', `promotion path contains symlink: ${relativePath}`);
    }
  }
}

async function hashFile(value) {
  const status = await lstat(value);
  if (status.isSymbolicLink() || !status.isFile()) {
    throw new PromotionError('UNSAFE_FILE', 'promotion paths must be regular files');
  }
  return sha256(await readFile(value));
}

export async function resolvePromotionTicketFile({
  ticketRoot,
  ticketLocator,
  ticketHash,
  forbiddenRoots = [],
}) {
  if (
    typeof ticketLocator !== 'string' ||
    ticketLocator.length === 0 ||
    path.isAbsolute(ticketLocator) ||
    ticketLocator.split(/[\\/]/).includes('..')
  ) {
    throw new PromotionError(
      'TICKET_LOCATOR_INVALID',
      'promotion ticket locator must be a safe relative path',
    );
  }
  if (!SHA256_PATTERN.test(ticketHash ?? '')) {
    throw new PromotionError('TICKET_HASH_INVALID', 'promotion ticket hash must be SHA-256');
  }
  const binding = secureExternalRoot(ticketRoot, { forbiddenRoots, provision: false });
  await assertNoSymlinkSegments(binding.path, ticketLocator);
  const ticketPath = path.resolve(binding.path, ticketLocator);
  if (!ticketPath.startsWith(`${binding.path}${path.sep}`)) {
    throw new PromotionError('TICKET_PATH_ESCAPE', 'promotion ticket escapes its owning root');
  }
  const status = await lstat(ticketPath);
  if (!status.isFile() || status.isSymbolicLink()) {
    throw new PromotionError('TICKET_FILE_UNSAFE', 'promotion ticket must be a regular file');
  }
  if ((status.mode & 0o777) !== PRIVATE_FILE_MODE) {
    throw new PromotionError('TICKET_PERMISSION_DRIFT', 'promotion ticket file must be 0600');
  }
  let ticket;
  try {
    const parsed = JSON.parse(await readFile(ticketPath, 'utf8'));
    ticket = validateContract('promotion-ticket', parsed?.content ?? parsed);
    if (parsed?.content && parsed.contentHash !== contentHash(ticket)) {
      throw new Error('content-addressed ticket envelope does not match its content');
    }
  } catch (error) {
    throw new PromotionError('TICKET_FILE_INVALID', 'promotion ticket file is invalid', [
      error instanceof Error ? error.message : String(error),
    ]);
  }
  if (contractHash('promotion-ticket', ticket) !== ticketHash) {
    throw new PromotionError('TICKET_HASH_MISMATCH', 'promotion ticket bytes do not match request');
  }
  return ticket;
}

async function resolveTrustedPromotionTicketForHost() {
  throw new PromotionError(
    'HOST_CAPABILITY_BLOCKED',
    'promotion CLI requires a trusted controller-ticket resolver unavailable on this host',
  );
}

function safeCandidatePath(value) {
  return (
    typeof value === 'string' &&
    CANDIDATE_PATHS.has(value) &&
    !path.posix.isAbsolute(value) &&
    !value.split('/').includes('..')
  );
}

function destinationsFor(candidatePath) {
  const suffix = candidatePath.slice('.agents/skills/'.length);
  return [candidatePath, `.claude/skills/${suffix}`, `.cursor/skills/${suffix}`];
}

function exactKeys(record, expected) {
  const actual = Object.keys(record).sort();
  const wanted = [...expected].sort();
  return actual.length === wanted.length && actual.every((item, index) => item === wanted[index]);
}

function validateManifest(manifest, ticket) {
  const expectedFields = [
    'schemaVersion',
    'kind',
    'candidateHash',
    'files',
    'preHashes',
    'postHashes',
  ];
  if (!manifest || typeof manifest !== 'object' || !exactKeys(manifest, expectedFields)) {
    throw new PromotionError(
      'INVALID_MANIFEST',
      'promotion manifest has missing or unknown fields',
    );
  }
  if (
    manifest.schemaVersion !== 1 ||
    manifest.kind !== 'skill-promotion-manifest' ||
    manifest.candidateHash !== ticket.candidateHash ||
    !Array.isArray(manifest.files)
  ) {
    throw new PromotionError('INVALID_MANIFEST', 'promotion manifest identity is invalid');
  }
  if (contentHash(manifest) !== ticket.destinationManifestHash) {
    throw new PromotionError(
      'MANIFEST_HASH_MISMATCH',
      'ticket does not bind this destination manifest',
    );
  }
  const filePaths = manifest.files.map((item) => item?.path);
  if (
    filePaths.length !== ticket.allowedPaths.length ||
    filePaths.some((item, index) => item !== ticket.allowedPaths[index]) ||
    filePaths.some((item) => !safeCandidatePath(item)) ||
    new Set(filePaths).size !== filePaths.length
  ) {
    throw new PromotionError('PROMOTION_PATH_MISMATCH', 'manifest files must equal ticket paths');
  }
  for (const item of manifest.files) {
    if (!item || !exactKeys(item, ['path', 'sha256']) || !SHA256_PATTERN.test(item.sha256)) {
      throw new PromotionError('INVALID_FILE_BINDING', 'candidate file binding is invalid');
    }
  }
  const destinationPaths = filePaths.flatMap(destinationsFor);
  if (
    !exactKeys(manifest.preHashes, destinationPaths) ||
    !exactKeys(manifest.postHashes, destinationPaths)
  ) {
    throw new PromotionError(
      'DESTINATION_SET_MISMATCH',
      'manifest must bind canonical, Claude, and Cursor repo paths exactly',
    );
  }
  if (
    Object.values(manifest.preHashes).some((value) => !SHA256_PATTERN.test(value)) ||
    Object.values(manifest.postHashes).some((value) => !SHA256_PATTERN.test(value))
  ) {
    throw new PromotionError('INVALID_DESTINATION_HASH', 'destination hashes must be SHA-256');
  }
  return { filePaths, destinationPaths };
}

async function validateCurrentState({
  root,
  candidateRoot,
  manifest,
  filePaths,
  destinationPaths,
}) {
  await assertRegularDirectory(root, 'repository root');
  await assertRegularDirectory(candidateRoot, 'candidate root');
  const candidateHashes = new Map();
  for (const item of manifest.files) {
    await assertNoSymlinkSegments(candidateRoot, item.path);
    const source = path.resolve(candidateRoot, item.path);
    if (!source.startsWith(`${path.resolve(candidateRoot)}${path.sep}`)) {
      throw new PromotionError('CANDIDATE_PATH_ESCAPE', 'candidate path escapes its root');
    }
    const actual = await hashFile(source);
    if (actual !== item.sha256) {
      throw new PromotionError('CANDIDATE_BYTES_MISMATCH', `candidate bytes changed: ${item.path}`);
    }
    candidateHashes.set(item.path, actual);
  }
  for (const destination of destinationPaths) {
    await assertNoSymlinkSegments(root, destination);
    const absolute = path.resolve(root, destination);
    if (!absolute.startsWith(`${path.resolve(root)}${path.sep}`)) {
      throw new PromotionError('DESTINATION_PATH_ESCAPE', 'destination escapes repository root');
    }
    const current = await hashFile(absolute);
    if (current !== manifest.preHashes[destination]) {
      throw new PromotionError(
        'STALE_DESTINATION',
        `destination changed since approval: ${destination}`,
      );
    }
    const canonicalPath = destination.replace(/^\.(?:claude|cursor)\/skills\//, '.agents/skills/');
    if (
      !filePaths.includes(canonicalPath) ||
      manifest.postHashes[destination] !== candidateHashes.get(canonicalPath)
    ) {
      throw new PromotionError(
        'POST_HASH_MISMATCH',
        `post hash is not the approved candidate: ${destination}`,
      );
    }
  }
}

async function atomicJson(file, value) {
  const temporary = `${file}.${randomUUID()}.tmp`;
  await writeFile(temporary, `${canonicalJson(value)}\n`, { mode: PRIVATE_FILE_MODE, flag: 'wx' });
  await chmod(temporary, PRIVATE_FILE_MODE);
  const handle = await open(temporary, 'r');
  await handle.sync();
  await handle.close();
  await rename(temporary, file);
  await fsyncDirectory(path.dirname(file));
}

async function fsyncDirectory(directory) {
  const handle = await open(directory, 'r');
  try {
    await handle.sync();
  } finally {
    await handle.close();
  }
}

function journalDigest(journal, status) {
  return contentHash({
    schemaVersion: 1,
    kind: 'skill-promotion-journal-summary',
    transactionId: journal.transactionId,
    promotionTicketHash: journal.promotionTicketHash,
    status,
    items: journal.items.map((item) => ({
      logical: item.logical,
      preHash: item.preHash,
      postHash: item.postHash,
      applied: item.applied,
    })),
  });
}

function buildReceipt(journal, status) {
  const postHashes =
    status === 'applied'
      ? journal.postHashes
      : Object.fromEntries(Object.entries(journal.preHashes));
  const receipt = {
    schemaVersion: 1,
    kind: 'promotion-receipt',
    id: `receipt-${journal.transactionId}`,
    ...journal.receiptContext,
    promotionTicketHash: journal.promotionTicketHash,
    transactionId: journal.transactionId,
    status,
    destinationPreHashes: journal.preHashes,
    destinationPostHashes: postHashes,
    journalHash: journalDigest(journal, status),
  };
  return validateContract('promotion-receipt', receipt);
}

function validateReceiptAgainstJournal(journal, rawReceipt) {
  const receipt = validateContract('promotion-receipt', rawReceipt);
  const expected = buildReceipt(journal, journal.status);
  if (canonicalJson(receipt) !== canonicalJson(expected)) {
    throw new PromotionError(
      'RECEIPT_JOURNAL_MISMATCH',
      'terminal promotion receipt does not match its journal',
    );
  }
  return receipt;
}

async function writeTerminalReceipt(transactionDirectory, journal, status) {
  const receipt = buildReceipt(journal, status);
  await atomicJson(path.join(transactionDirectory, 'receipt.json'), receipt);
  return receipt;
}

async function readPrivateJson(file) {
  const status = await stat(file);
  if ((status.mode & 0o777) !== PRIVATE_FILE_MODE) {
    throw new PromotionError('JOURNAL_PERMISSION_DRIFT', 'transaction files must be 0600');
  }
  return JSON.parse(await readFile(file, 'utf8'));
}

async function restoreJournal(journal) {
  const failures = [];
  for (const item of [...journal.items].reverse()) {
    try {
      const backupExists = await exists(item.backup);
      if (backupExists) {
        await rm(item.destination, { force: true });
        await rename(item.backup, item.destination);
        await fsyncDirectory(path.dirname(item.destination));
      } else if (item.applied) {
        await rm(item.destination, { force: true });
        await fsyncDirectory(path.dirname(item.destination));
      }
      await rm(item.stage, { force: true });
      if ((await hashFile(item.destination)) !== item.preHash) {
        throw new Error('restored hash does not match pre-state');
      }
    } catch (error) {
      failures.push(`${item.logical}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  if (failures.length > 0) {
    throw new PromotionError(
      'AMBIGUOUS_ROLLBACK',
      'rollback did not restore every destination',
      failures,
    );
  }
}

async function verifyTerminalDestinations(journal) {
  const expectedHashes = journal.status === 'applied' ? journal.postHashes : journal.preHashes;
  for (const item of journal.items) {
    try {
      if ((await hashFile(item.destination)) !== expectedHashes[item.logical]) {
        throw new Error('destination hash differs from terminal journal');
      }
    } catch (error) {
      throw new PromotionError(
        'TERMINAL_DESTINATION_DRIFT',
        `terminal promotion destination drifted: ${item.logical}`,
        [error instanceof Error ? error.message : String(error)],
      );
    }
  }
}

async function cleanupTerminalArtifacts(journal) {
  for (const item of journal.items) {
    await rm(item.stage, { force: true });
    await rm(item.backup, { force: true });
    await fsyncDirectory(path.dirname(item.destination));
  }
}

async function validateJournalIdentity({
  journal,
  ticket,
  root,
  candidateRoot,
  promotionTicketHash,
  transactionId,
}) {
  await assertRegularDirectory(root, 'repository root');
  await assertRegularDirectory(candidateRoot, 'candidate root');
  const expectedLogical = ticket.allowedPaths.flatMap(destinationsFor);
  if (
    journal?.kind !== 'skill-promotion-journal' ||
    journal.transactionId !== transactionId ||
    journal.promotionTicketHash !== promotionTicketHash ||
    canonicalJson(journal.receiptContext?.rootBindings?.controllerRoot) !==
      canonicalJson(ticket.rootBindings.controllerRoot) ||
    !Array.isArray(journal.items) ||
    journal.items.length !== expectedLogical.length ||
    !exactKeys(journal.preHashes ?? {}, expectedLogical) ||
    !exactKeys(journal.postHashes ?? {}, expectedLogical)
  ) {
    throw new PromotionError(
      'JOURNAL_IDENTITY_MISMATCH',
      'promotion journal does not match the exact ticket transaction',
    );
  }
  for (let index = 0; index < journal.items.length; index += 1) {
    const item = journal.items[index];
    const logical = expectedLogical[index];
    const candidatePath = logical.replace(/^\.(?:claude|cursor)\/skills\//, '.agents/skills/');
    const destination = path.resolve(root, logical);
    const source = path.resolve(candidateRoot, candidatePath);
    const destinationParent = path.dirname(destination);
    if (
      item.logical !== logical ||
      item.destination !== destination ||
      item.source !== source ||
      path.dirname(item.stage) !== destinationParent ||
      path.dirname(item.backup) !== destinationParent ||
      !path.basename(item.stage).startsWith(`${path.basename(destination)}.promotion-stage-`) ||
      !path.basename(item.backup).startsWith(`${path.basename(destination)}.promotion-backup-`) ||
      item.preHash !== journal.preHashes[logical] ||
      item.postHash !== journal.postHashes[logical] ||
      typeof item.applied !== 'boolean'
    ) {
      throw new PromotionError(
        'JOURNAL_PATH_MISMATCH',
        `promotion journal path binding is invalid: ${logical}`,
      );
    }
  }
}

async function releaseLock(lockPath) {
  await rm(lockPath, { force: true });
}

function transactionIdentity(ticket) {
  const promotionTicketHash = contractHash('promotion-ticket', ticket);
  const transactionId = `promotion-${promotionTicketHash.slice(0, 24)}`;
  return { promotionTicketHash, transactionId };
}

export async function promoteAgentSkills({
  root,
  candidateRoot,
  transactionRoot,
  ticket: rawTicket,
  manifest,
  receiptContext,
  failAfterDestination,
  failAfterBackupDestination,
  simulateCrashAfterDestination,
  simulateCrashAfterTerminalReceipt,
  beforeFirstMutation,
  mutationLockPath,
}) {
  let ticket;
  try {
    ticket = validateContract('promotion-ticket', rawTicket);
  } catch (error) {
    throw new PromotionError('INVALID_TICKET', 'promotion ticket failed the frozen contract', [
      error instanceof Error ? error.message : String(error),
    ]);
  }
  const { filePaths, destinationPaths } = validateManifest(manifest, ticket);
  if (
    JSON.stringify(receiptContext?.rootBindings?.controllerRoot) !==
    JSON.stringify(ticket.rootBindings.controllerRoot)
  ) {
    throw new PromotionError(
      'RECEIPT_ROOT_MISMATCH',
      'promotion receipt context must bind the ticket controller root',
    );
  }
  const binding = secureExternalRoot(transactionRoot, {
    forbiddenRoots: [root, candidateRoot],
    provision: false,
  });
  const { promotionTicketHash, transactionId } = transactionIdentity(ticket);
  const transactionDirectory = path.join(binding.path, transactionId);
  const journalPath = path.join(transactionDirectory, 'journal.json');
  const receiptPath = path.join(transactionDirectory, 'receipt.json');
  const lockPath = path.join(binding.path, '.promotion.lock');
  const sharedLockPath = mutationLockPath ?? path.join(binding.path, '.skill-mutation.lock');

  let mutationLock;
  try {
    mutationLock = await acquireSkillMutationLock({
      lockPath: sharedLockPath,
      operation: 'promotion',
      transactionId,
    });
  } catch (error) {
    throw new PromotionError(error?.code ?? 'MUTATION_LOCKED', 'another skill mutation is active', [
      error instanceof Error ? error.message : String(error),
    ]);
  }
  let lock;
  try {
    lock = await open(lockPath, 'wx', PRIVATE_FILE_MODE);
    await lock.writeFile(
      `${canonicalJson({ promotionTicketHash, transactionId, pid: process.pid, stale: false })}\n`,
    );
    await lock.sync();
  } catch (error) {
    await releaseSkillMutationLock(mutationLock);
    throw new PromotionError('PROMOTION_LOCKED', 'promotion requires explicit reconciliation', [
      error instanceof Error ? error.message : String(error),
    ]);
  }

  try {
    if (await exists(journalPath)) {
      const existing = await readPrivateJson(journalPath);
      if (existing.status === 'applied' && (await exists(receiptPath))) {
        const receipt = await readPrivateJson(receiptPath);
        await validateJournalIdentity({
          journal: existing,
          ticket,
          root,
          candidateRoot,
          promotionTicketHash,
          transactionId,
        });
        const validatedReceipt = validateReceiptAgainstJournal(existing, receipt);
        await verifyTerminalDestinations(existing);
        await cleanupTerminalArtifacts(existing);
        await releaseLock(lockPath);
        await lock.close();
        await releaseSkillMutationLock(mutationLock);
        return validatedReceipt;
      }
      throw new PromotionError(
        'AMBIGUOUS_PROMOTION_STATE',
        'existing transaction must be reconciled before promotion can continue',
      );
    }

    await validateCurrentState({ root, candidateRoot, manifest, filePaths, destinationPaths });

    await mkdir(transactionDirectory, { mode: 0o700 });
    await chmod(transactionDirectory, 0o700);
    const journal = {
      schemaVersion: 1,
      kind: 'skill-promotion-journal',
      transactionId,
      promotionTicketHash,
      status: 'applying',
      receiptContext,
      preHashes: manifest.preHashes,
      postHashes: manifest.postHashes,
      items: [],
    };
    for (const logical of destinationPaths) {
      const canonicalPath = logical.replace(/^\.(?:claude|cursor)\/skills\//, '.agents/skills/');
      const destination = path.resolve(root, logical);
      const source = path.resolve(candidateRoot, canonicalPath);
      const suffix = randomUUID();
      const stage = `${destination}.promotion-stage-${suffix}`;
      const backup = `${destination}.promotion-backup-${suffix}`;
      journal.items.push({
        logical,
        source,
        destination,
        stage,
        backup,
        mode: (await stat(source)).mode & 0o777,
        preHash: manifest.preHashes[logical],
        postHash: manifest.postHashes[logical],
        applied: false,
      });
    }
    await atomicJson(journalPath, journal);

    for (const item of journal.items) {
      await copyFile(item.source, item.stage);
      await chmod(item.stage, PRIVATE_FILE_MODE);
      if ((await hashFile(item.stage)) !== item.postHash) {
        throw new PromotionError(
          'STAGE_HASH_MISMATCH',
          `staged candidate differs: ${item.logical}`,
        );
      }
    }

    if (typeof beforeFirstMutation === 'function') await beforeFirstMutation();

    for (const item of journal.items) {
      if ((await hashFile(item.destination)) !== item.preHash) {
        throw new PromotionError(
          'STALE_DESTINATION',
          `destination changed while promotion lock was held: ${item.logical}`,
        );
      }
      await rename(item.destination, item.backup);
      if (item.logical === failAfterBackupDestination) {
        throw new PromotionError('FORCED_TRANSACTION_FAILURE', `forced failure: ${item.logical}`);
      }
      await rename(item.stage, item.destination);
      await chmod(item.destination, item.mode);
      await fsyncDirectory(path.dirname(item.destination));
      item.applied = true;
      await atomicJson(journalPath, journal);
      if ((await hashFile(item.destination)) !== item.postHash) {
        throw new PromotionError(
          'DESTINATION_VERIFY_FAILED',
          `destination hash differs: ${item.logical}`,
        );
      }
      if (item.logical === simulateCrashAfterDestination) {
        throw new PromotionError(
          'SIMULATED_CRASH',
          'promotion interrupted after destination apply',
        );
      }
      if (item.logical === failAfterDestination) {
        throw new PromotionError('FORCED_TRANSACTION_FAILURE', `forced failure: ${item.logical}`);
      }
    }

    journal.status = 'applied';
    await atomicJson(journalPath, journal);
    const receipt = await writeTerminalReceipt(transactionDirectory, journal, 'applied');
    if (simulateCrashAfterTerminalReceipt) {
      throw new PromotionError(
        'SIMULATED_TERMINAL_CRASH',
        'promotion interrupted after terminal receipt',
      );
    }
    for (const item of journal.items) {
      await rm(item.backup, { force: true });
      await fsyncDirectory(path.dirname(item.destination));
    }
    await releaseLock(lockPath);
    await lock.close();
    await releaseSkillMutationLock(mutationLock);
    return receipt;
  } catch (error) {
    if (
      error instanceof PromotionError &&
      ['SIMULATED_CRASH', 'SIMULATED_TERMINAL_CRASH'].includes(error.code)
    ) {
      await atomicJson(lockPath, {
        promotionTicketHash,
        transactionId,
        pid: process.pid,
        stale: true,
      });
      await lock.close();
      await markSkillMutationLockStale(mutationLock);
      throw error;
    }
    if (await exists(journalPath)) {
      const terminalJournal = await readPrivateJson(journalPath);
      if (['applied', 'rolled-back'].includes(terminalJournal.status)) {
        await atomicJson(lockPath, {
          promotionTicketHash,
          transactionId,
          pid: process.pid,
          stale: true,
        });
        await lock.close();
        await markSkillMutationLockStale(mutationLock);
        throw error;
      }
    }
    let receipt;
    try {
      if (await exists(journalPath)) {
        const journal = await readPrivateJson(journalPath);
        await restoreJournal(journal);
        journal.status = 'rolled-back';
        await atomicJson(journalPath, journal);
        receipt = await writeTerminalReceipt(transactionDirectory, journal, 'rolled-back');
      }
    } catch (rollbackError) {
      await atomicJson(lockPath, {
        promotionTicketHash,
        transactionId,
        pid: process.pid,
        stale: true,
      });
      await lock.close();
      await markSkillMutationLockStale(mutationLock);
      throw rollbackError;
    }
    await releaseLock(lockPath);
    await lock.close();
    await releaseSkillMutationLock(mutationLock);
    if (error instanceof PromotionError && error.code === 'AMBIGUOUS_ROLLBACK') throw error;
    throw new PromotionError(
      'TRANSACTION_ROLLED_BACK',
      'promotion failed and all destinations were restored',
      [error instanceof Error ? error.message : String(error)],
      receipt,
    );
  }
}

export async function reconcilePromotionTransaction({
  transactionRoot,
  ticket: rawTicket,
  root,
  candidateRoot,
  mutationLockPath,
}) {
  const ticket = validateContract('promotion-ticket', rawTicket);
  const binding = secureExternalRoot(transactionRoot, { provision: false });
  const { promotionTicketHash, transactionId } = transactionIdentity(ticket);
  const transactionDirectory = path.join(binding.path, transactionId);
  const journalPath = path.join(transactionDirectory, 'journal.json');
  const receiptPath = path.join(transactionDirectory, 'receipt.json');
  const lockPath = path.join(binding.path, '.promotion.lock');
  const sharedLockPath = mutationLockPath ?? path.join(binding.path, '.skill-mutation.lock');
  let mutationLock;
  try {
    mutationLock = await reconcileSkillMutationLock({
      lockPath: sharedLockPath,
      operation: 'promotion',
      transactionId,
    });
  } catch (error) {
    throw new PromotionError(
      error?.code ?? 'MUTATION_LOCKED',
      'shared skill mutation lock cannot be reconciled',
      [error instanceof Error ? error.message : String(error)],
    );
  }
  try {
    if (await exists(lockPath)) {
      const lockRecord = await readPrivateJson(lockPath);
      if (
        lockRecord.transactionId !== transactionId ||
        lockRecord.promotionTicketHash !== promotionTicketHash
      ) {
        throw new PromotionError(
          'LOCK_IDENTITY_MISMATCH',
          'promotion lock belongs to another ticket',
        );
      }
      if (lockRecord.stale !== true && Number.isInteger(lockRecord.pid)) {
        try {
          process.kill(lockRecord.pid, 0);
          throw new PromotionError('PROMOTION_STILL_ACTIVE', 'promotion process is still active');
        } catch (error) {
          if (error instanceof PromotionError) throw error;
          if (error?.code !== 'ESRCH') throw error;
        }
      }
      await rm(lockPath, { force: true });
    }
    const reconcileLock = await open(lockPath, 'wx', PRIVATE_FILE_MODE);
    let preserveLocks = false;
    await reconcileLock.writeFile(
      `${canonicalJson({ promotionTicketHash, transactionId, pid: process.pid, reconcile: true })}\n`,
    );
    await reconcileLock.sync();
    try {
      if (!(await exists(journalPath))) {
        throw new PromotionError('TRANSACTION_NOT_FOUND', 'promotion journal does not exist');
      }
      const journal = await readPrivateJson(journalPath);
      await validateJournalIdentity({
        journal,
        ticket,
        root,
        candidateRoot,
        promotionTicketHash,
        transactionId,
      });
      if (['applied', 'rolled-back'].includes(journal.status)) {
        if (await exists(receiptPath)) {
          const receipt = validateReceiptAgainstJournal(
            journal,
            await readPrivateJson(receiptPath),
          );
          await verifyTerminalDestinations(journal);
          await cleanupTerminalArtifacts(journal);
          return receipt;
        }
        throw new PromotionError('TERMINAL_RECEIPT_MISSING', 'terminal journal has no receipt');
      }
      if (journal.status !== 'applying') {
        throw new PromotionError(
          'UNKNOWN_JOURNAL_STATE',
          `unknown journal status: ${journal.status}`,
        );
      }
      await restoreJournal(journal);
      journal.status = 'rolled-back';
      await atomicJson(journalPath, journal);
      const receipt = await writeTerminalReceipt(transactionDirectory, journal, 'rolled-back');
      await verifyTerminalDestinations(journal);
      await cleanupTerminalArtifacts(journal);
      return receipt;
    } catch (error) {
      if (error instanceof PromotionError && error.code !== 'TRANSACTION_NOT_FOUND') {
        preserveLocks = true;
        await atomicJson(lockPath, {
          promotionTicketHash,
          transactionId,
          pid: process.pid,
          stale: true,
          reconcile: true,
        });
        await reconcileLock.close();
        await markSkillMutationLockStale(mutationLock);
      }
      throw error;
    } finally {
      if (!preserveLocks) {
        await reconcileLock.close();
        await releaseLock(lockPath);
      }
    }
  } finally {
    const sharedStillExists = await exists(sharedLockPath);
    if (sharedStillExists) {
      const record = await readPrivateJson(sharedLockPath);
      if (record.stale !== true) await releaseSkillMutationLock(mutationLock);
    }
  }
}

async function main() {
  const arguments_ = process.argv.slice(2);
  const reconcile = arguments_.includes('--reconcile');
  const requestFlag = arguments_.indexOf('--request');
  if (requestFlag < 0 || !arguments_[requestFlag + 1]) {
    throw new PromotionError(
      'REQUEST_REQUIRED',
      'usage: promote-agent-skills.mjs --request <json> [--reconcile]',
    );
  }
  const request = JSON.parse(await readFile(path.resolve(arguments_[requestFlag + 1]), 'utf8'));
  if (request.ticket) {
    throw new PromotionError(
      'DIRECT_TICKET_FORBIDDEN',
      'promotion CLI requires a private hash-bound ticket file, not an inline object',
    );
  }
  const ticket = await resolveTrustedPromotionTicketForHost(request);
  const mutationLockPath = resolveGitMutationLockPath(process.cwd());
  const result = reconcile
    ? await reconcilePromotionTransaction({
        transactionRoot: request.transactionRoot,
        ticket,
        root: process.cwd(),
        candidateRoot: request.candidateRoot,
        mutationLockPath,
      })
    : await promoteAgentSkills({
        ...request,
        ticket,
        root: process.cwd(),
        mutationLockPath,
      });
  process.stdout.write(`${JSON.stringify(result)}\n`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    const code = error instanceof PromotionError ? error.code : 'UNEXPECTED_ERROR';
    process.stderr.write(`${JSON.stringify({ error: code, message: error.message })}\n`);
    process.exitCode = 1;
  });
}
