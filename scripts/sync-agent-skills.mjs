#!/usr/bin/env node
import { createHash, randomUUID } from 'node:crypto';
import {
  chmod,
  cp,
  lstat,
  mkdir,
  open,
  readFile,
  readdir,
  rename,
  rm,
  stat,
  writeFile,
} from 'node:fs/promises';
import { homedir } from 'node:os';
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

export const REQUIRED_SKILLS = Object.freeze(['blog-write', 'blog-audit', 'blog-visuals']);
const REPO_AGENTS = Object.freeze(['.claude', '.cursor']);
const HOME_AGENTS = Object.freeze(['.claude', '.codex', '.cursor']);
const SHA256_PATTERN = /^[a-f0-9]{64}$/;

export class SkillSyncError extends Error {
  constructor(code, message, details = [], transactionId) {
    super(message);
    this.name = 'SkillSyncError';
    this.code = code;
    this.details = details;
    this.transactionId = transactionId;
  }
}

const PRIVATE_FILE_MODE = 0o600;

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

async function readPrivateJson(file) {
  const status = await stat(file);
  if ((status.mode & 0o777) !== PRIVATE_FILE_MODE) {
    throw new SkillSyncError('SYNC_JOURNAL_PERMISSION_DRIFT', 'sync journal files must be 0600');
  }
  return JSON.parse(await readFile(file, 'utf8'));
}

export async function resolveHomeInstallAuthorizationFile({
  authorizationPath,
  authorizationHash,
  forbiddenRoots = [],
}) {
  if (typeof authorizationPath !== 'string' || !path.isAbsolute(authorizationPath)) {
    throw new SkillSyncError(
      'HOME_AUTHORIZATION_PATH_INVALID',
      'home authorization path must be absolute',
    );
  }
  if (!SHA256_PATTERN.test(authorizationHash ?? '')) {
    throw new SkillSyncError(
      'HOME_AUTHORIZATION_HASH_INVALID',
      'home authorization hash must be SHA-256',
    );
  }
  secureExternalRoot(path.dirname(authorizationPath), { forbiddenRoots, provision: false });
  const status = await lstat(authorizationPath);
  if (status.isSymbolicLink() || !status.isFile()) {
    throw new SkillSyncError(
      'HOME_AUTHORIZATION_FILE_UNSAFE',
      'home authorization must be a regular file',
    );
  }
  if ((status.mode & 0o777) !== PRIVATE_FILE_MODE) {
    throw new SkillSyncError(
      'HOME_AUTHORIZATION_PERMISSION_DRIFT',
      'home authorization file must be 0600',
    );
  }
  let authorization;
  try {
    authorization = JSON.parse(await readFile(authorizationPath, 'utf8'));
  } catch (error) {
    throw new SkillSyncError(
      'HOME_AUTHORIZATION_FILE_INVALID',
      'home authorization is not valid JSON',
      [error instanceof Error ? error.message : String(error)],
    );
  }
  if (contentHash(authorization) !== authorizationHash) {
    throw new SkillSyncError(
      'HOME_AUTHORIZATION_HASH_MISMATCH',
      'home authorization bytes do not match the requested hash',
    );
  }
  return authorization;
}

function syncReceipt(journal, status) {
  return {
    schemaVersion: 1,
    kind: 'skill-sync-receipt',
    transactionId: journal.transactionId,
    status,
    mode: journal.mode,
    skills: [...REQUIRED_SKILLS],
    changes: journal.items.map((item) => item.logical),
    preHashes: journal.preHashes,
    postHashes: status === 'applied' ? journal.postHashes : journal.preHashes,
    journalHash: contentHash({
      transactionId: journal.transactionId,
      status,
      items: journal.items.map((item) => ({
        logical: item.logical,
        preHash: item.destinationHash,
        postHash: item.sourceHash,
        applied: item.applied,
      })),
    }),
    ...(journal.homeAuthorizationHash
      ? { homeAuthorizationHash: journal.homeAuthorizationHash }
      : {}),
  };
}

function validateSyncReceiptAgainstJournal(journal, receipt) {
  const expected = syncReceipt(journal, journal.status);
  if (canonicalJson(receipt) !== canonicalJson(expected)) {
    throw new SkillSyncError(
      'RECEIPT_JOURNAL_MISMATCH',
      'terminal sync receipt does not match its journal',
    );
  }
  return receipt;
}

function canonicalPath(value) {
  return value.split(path.sep).join('/');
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

async function assertRegularDirectory(directory, code = 'UNSAFE_DESTINATION') {
  const status = await lstat(directory);
  if (status.isSymbolicLink() || !status.isDirectory()) {
    throw new SkillSyncError(code, `${canonicalPath(directory)} must be a regular directory`);
  }
}

async function walkRegularTree(root, current = root, entries = []) {
  const children = await readdir(current, { withFileTypes: true });
  children.sort((left, right) => left.name.localeCompare(right.name));
  for (const child of children) {
    const absolute = path.join(current, child.name);
    const relative = canonicalPath(path.relative(root, absolute));
    if (child.isSymbolicLink()) {
      throw new SkillSyncError('SOURCE_SYMLINK', `source contains symlink: ${relative}`);
    }
    if (child.isDirectory()) {
      entries.push({ type: 'directory', path: relative });
      await walkRegularTree(root, absolute, entries);
    } else if (child.isFile()) {
      const bytes = await readFile(absolute);
      entries.push({ type: 'file', path: relative, bytes });
    } else {
      throw new SkillSyncError('SOURCE_SPECIAL_FILE', `source contains special file: ${relative}`);
    }
  }
  return entries;
}

async function treeHash(root, { source = false } = {}) {
  if (!(await exists(root))) return null;
  const status = await lstat(root);
  if (status.isSymbolicLink()) {
    throw new SkillSyncError(
      source ? 'SOURCE_SYMLINK' : 'DESTINATION_SYMLINK',
      'tree is symlinked',
    );
  }
  if (!status.isDirectory()) {
    throw new SkillSyncError(
      source ? 'SOURCE_NOT_DIRECTORY' : 'DESTINATION_NOT_DIRECTORY',
      'tree must be a directory',
    );
  }
  const hash = createHash('sha256');
  for (const entry of await walkRegularTree(root)) {
    hash.update(entry.type);
    hash.update('\0');
    hash.update(entry.path);
    hash.update('\0');
    if (entry.type === 'file') hash.update(entry.bytes);
    hash.update('\0');
  }
  return hash.digest('hex');
}

async function validateSource(root) {
  const canonicalRoot = path.join(root, '.agents', 'skills');
  await assertRegularDirectory(canonicalRoot, 'SOURCE_ROOT_INVALID');
  const entries = await readdir(canonicalRoot, { withFileTypes: true });
  const names = entries.map((entry) => entry.name).sort();
  const expected = [...REQUIRED_SKILLS].sort();
  if (names.length !== expected.length || names.some((name, index) => name !== expected[index])) {
    throw new SkillSyncError(
      'UNEXPECTED_SOURCE_ENTRY',
      `canonical source must contain exactly: ${REQUIRED_SKILLS.join(', ')}`,
      names,
    );
  }
  const hashes = new Map();
  for (const skill of REQUIRED_SKILLS) {
    const skillRoot = path.join(canonicalRoot, skill);
    await assertRegularDirectory(skillRoot, 'SOURCE_SKILL_INVALID');
    if (!(await exists(path.join(skillRoot, 'SKILL.md')))) {
      throw new SkillSyncError('SOURCE_SKILL_MISSING', `${skill}/SKILL.md is missing`);
    }
    hashes.set(skill, await treeHash(skillRoot, { source: true }));
  }
  return { hashes };
}

export async function getAgentSkillSourceHashes(root) {
  const source = await validateSource(path.resolve(root));
  return Object.fromEntries(REQUIRED_SKILLS.map((skill) => [skill, source.hashes.get(skill)]));
}

function validateHomeAuthorization(authorization, sourceHashes) {
  const expectedKeys = [
    'schemaVersion',
    'kind',
    'promotionTicketHash',
    'promotionReceiptHash',
    'ownerApprovalHash',
    'userRoleEventHash',
    'sourceHashes',
  ];
  const actualKeys =
    authorization && typeof authorization === 'object' ? Object.keys(authorization).sort() : [];
  if (
    actualKeys.length !== expectedKeys.length ||
    actualKeys.some((key, index) => key !== [...expectedKeys].sort()[index]) ||
    authorization.schemaVersion !== 1 ||
    authorization.kind !== 'skill-home-install-authorization' ||
    !SHA256_PATTERN.test(authorization.promotionTicketHash ?? '') ||
    !SHA256_PATTERN.test(authorization.promotionReceiptHash ?? '') ||
    !SHA256_PATTERN.test(authorization.ownerApprovalHash ?? '') ||
    !SHA256_PATTERN.test(authorization.userRoleEventHash ?? '')
  ) {
    throw new SkillSyncError(
      'HOME_AUTHORIZATION_INVALID',
      'home mode requires an exact hash-bound install authorization',
    );
  }
  const authorizedSkills = Object.keys(authorization.sourceHashes ?? {}).sort();
  const expectedSkills = [...REQUIRED_SKILLS].sort();
  if (
    authorizedSkills.length !== expectedSkills.length ||
    authorizedSkills.some((skill, index) => skill !== expectedSkills[index]) ||
    REQUIRED_SKILLS.some(
      (skill) =>
        !SHA256_PATTERN.test(authorization.sourceHashes[skill] ?? '') ||
        authorization.sourceHashes[skill] !== sourceHashes.get(skill),
    )
  ) {
    throw new SkillSyncError(
      'HOME_AUTHORIZATION_STALE',
      'home authorization does not match the current canonical skill trees',
    );
  }
  return contentHash(authorization);
}

function validateUserRoleTaskEvent(value) {
  const expectedKeys = [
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
  const rootKeys = Object.keys(value?.approvalEvidenceRoot ?? {}).sort();
  if (
    !value ||
    typeof value !== 'object' ||
    Array.isArray(value) ||
    Object.keys(value)
      .sort()
      .some((key, index) => key !== expectedKeys[index]) ||
    Object.keys(value).length !== expectedKeys.length ||
    value.schemaVersion !== 1 ||
    value.kind !== 'user-role-task-event' ||
    value.actorRole !== 'user' ||
    value.action !== 'approve' ||
    Number.isNaN(Date.parse(value.occurredAt)) ||
    ['approvalChallengeHash', 'candidateHash', 'corpusHash', 'displayedDiffHash', 'nonceHash'].some(
      (key) => !SHA256_PATTERN.test(value[key] ?? ''),
    ) ||
    rootKeys.length !== 3 ||
    rootKeys.join(',') !== 'kind,realpathHash,writableBy' ||
    value.approvalEvidenceRoot.kind !== 'external-approval-store' ||
    !SHA256_PATTERN.test(value.approvalEvidenceRoot.realpathHash ?? '') ||
    value.approvalEvidenceRoot.writableBy !== 'approval-ingress'
  ) {
    throw new SkillSyncError(
      'HOME_AUTHORIZATION_EVIDENCE_INVALID',
      'home authorization requires an exact trusted user-role event',
    );
  }
  return value;
}

async function verifyHomeAuthorizationEvidence({
  authorization,
  authorizationHash,
  resolveHomeAuthorizationEvidence,
}) {
  if (typeof resolveHomeAuthorizationEvidence !== 'function') {
    throw new SkillSyncError(
      'HOME_CAPABILITY_BLOCKED',
      'home install requires a trusted host evidence resolver',
    );
  }
  const resolved = await resolveHomeAuthorizationEvidence({
    authorizationHash,
    promotionTicketHash: authorization.promotionTicketHash,
    promotionReceiptHash: authorization.promotionReceiptHash,
    ownerApprovalHash: authorization.ownerApprovalHash,
    userRoleEventHash: authorization.userRoleEventHash,
  });
  let ticket;
  let receipt;
  let approval;
  let userRoleEvent;
  try {
    ticket = validateContract('promotion-ticket', resolved?.ticket);
    receipt = validateContract('promotion-receipt', resolved?.receipt);
    approval = validateContract('owner-approval', resolved?.approval);
    userRoleEvent = validateUserRoleTaskEvent(resolved?.userRoleEvent);
  } catch (error) {
    throw new SkillSyncError(
      'HOME_AUTHORIZATION_EVIDENCE_INVALID',
      'home authorization evidence failed its frozen contract',
      [error instanceof Error ? error.message : String(error)],
    );
  }
  const attestation = resolved?.attestation;
  if (
    attestation?.source !== 'trusted-home-install-resolver-v1' ||
    attestation.authorizationHash !== authorizationHash ||
    attestation.regularFiles !== true ||
    attestation.symlinkFree !== true ||
    attestation.fileMode !== PRIVATE_FILE_MODE ||
    attestation.userRoleProvenance !== 'host-task-event' ||
    contractHash('promotion-ticket', ticket) !== authorization.promotionTicketHash ||
    contractHash('promotion-receipt', receipt) !== authorization.promotionReceiptHash ||
    contractHash('owner-approval', approval) !== authorization.ownerApprovalHash ||
    contentHash(userRoleEvent) !== authorization.userRoleEventHash ||
    receipt.status !== 'applied' ||
    receipt.promotionTicketHash !== authorization.promotionTicketHash ||
    ticket.ownerApprovalHash !== authorization.ownerApprovalHash ||
    approval.userRoleEventHash !== authorization.userRoleEventHash ||
    approval.candidateHash !== ticket.candidateHash ||
    approval.corpusHash !== ticket.corpusHash ||
    userRoleEvent.candidateHash !== ticket.candidateHash ||
    userRoleEvent.corpusHash !== ticket.corpusHash
  ) {
    throw new SkillSyncError(
      'HOME_AUTHORIZATION_EVIDENCE_MISMATCH',
      'home authorization evidence is stale, untrusted, or not cross-linked',
    );
  }
}

async function destinationSpecs({ root, homeRoot, mode, allowMissingDestinationRoots }) {
  const specs = [];
  const agents = mode === 'repo' ? REPO_AGENTS : HOME_AGENTS;
  const base = mode === 'repo' ? root : homeRoot;
  if (mode === 'home' && (!base || !path.isAbsolute(base))) {
    throw new SkillSyncError('HOME_ROOT_REQUIRED', 'home mode requires an absolute home root');
  }
  for (const agent of agents) {
    const agentRoot = path.join(base, agent);
    if (mode === 'home' && !(await exists(agentRoot))) continue;
    if (await exists(agentRoot)) await assertRegularDirectory(agentRoot);
    const skillsRoot = path.join(agentRoot, 'skills');
    if (await exists(skillsRoot)) await assertRegularDirectory(skillsRoot);
    else if (!allowMissingDestinationRoots) {
      throw new SkillSyncError(
        'DESTINATION_ROOT_MISSING',
        `destination root must be provisioned before sync: ${canonicalPath(skillsRoot)}`,
      );
    }
    for (const skill of REQUIRED_SKILLS) {
      specs.push({
        skill,
        source: path.join(root, '.agents', 'skills', skill),
        destination: path.join(skillsRoot, skill),
        logical: `${agent}/skills/${skill}`,
      });
    }
  }
  if (specs.length === 0) {
    throw new SkillSyncError('NO_DESTINATIONS', `no ${mode} skill destinations are available`);
  }
  return specs;
}

async function inventory({
  root,
  homeRoot,
  mode,
  allowMissingDestinationRoots = false,
  homeAuthorization,
  resolveHomeAuthorizationEvidence,
}) {
  if (!['repo', 'home'].includes(mode)) {
    throw new SkillSyncError('INVALID_MODE', 'sync mode must be repo or home');
  }
  const source = await validateSource(root);
  let homeAuthorizationHash;
  if (mode === 'home') {
    if (!homeAuthorization) {
      throw new SkillSyncError(
        'HOME_AUTHORIZATION_REQUIRED',
        'home mode requires a separately approved source manifest',
      );
    }
    homeAuthorizationHash = validateHomeAuthorization(homeAuthorization, source.hashes);
    await verifyHomeAuthorizationEvidence({
      authorization: homeAuthorization,
      authorizationHash: homeAuthorizationHash,
      resolveHomeAuthorizationEvidence,
    });
  }
  const destinations = await destinationSpecs({
    root,
    homeRoot,
    mode,
    allowMissingDestinationRoots,
  });
  const rows = [];
  for (const item of destinations) {
    const destinationHash = await treeHash(item.destination);
    rows.push({
      ...item,
      sourceHash: source.hashes.get(item.skill),
      destinationHash,
      changed: destinationHash !== source.hashes.get(item.skill),
    });
  }
  return { rows, homeAuthorizationHash };
}

export async function checkAgentSkills({
  root,
  homeRoot,
  mode = 'repo',
  homeAuthorization,
  resolveHomeAuthorizationEvidence,
}) {
  const { rows, homeAuthorizationHash } = await inventory({
    root: path.resolve(root),
    homeRoot,
    mode,
    allowMissingDestinationRoots: true,
    homeAuthorization,
    resolveHomeAuthorizationEvidence,
  });
  const drift = rows.filter((item) => item.changed).map((item) => item.logical);
  if (drift.length > 0) {
    throw new SkillSyncError('MIRROR_DRIFT', `skill mirrors differ: ${drift.join(', ')}`, drift);
  }
  return {
    status: 'verified',
    mode,
    skills: [...REQUIRED_SKILLS],
    destinations: rows.map((item) => item.logical),
    ...(homeAuthorizationHash ? { homeAuthorizationHash } : {}),
  };
}

async function stageDestination(item, transactionId) {
  const parent = path.dirname(item.destination);
  const stage = path.join(parent, `.${item.skill}.sync-stage-${transactionId}`);
  const backup = path.join(parent, `.${item.skill}.sync-backup-${transactionId}`);
  await rm(stage, { recursive: true, force: true });
  await rm(backup, { recursive: true, force: true });
  try {
    await cp(item.source, stage, { recursive: true, errorOnExist: true, force: false });
    const stagedHash = await treeHash(stage, { source: true });
    if (stagedHash !== item.sourceHash) {
      throw new SkillSyncError('STAGE_VERIFICATION_FAILED', `staged bytes differ: ${item.logical}`);
    }
    return { ...item, stage, backup, existed: await exists(item.destination), applied: false };
  } catch (error) {
    await rm(stage, { recursive: true, force: true });
    await rm(backup, { recursive: true, force: true });
    throw error;
  }
}

async function rollback(staged) {
  const failures = [];
  for (const item of [...staged].reverse()) {
    try {
      if (await exists(item.backup)) {
        await rm(item.destination, { recursive: true, force: true });
        await rename(item.backup, item.destination);
        await fsyncDirectory(path.dirname(item.destination));
      } else if (item.applied && !item.existed) {
        await rm(item.destination, { recursive: true, force: true });
        await fsyncDirectory(path.dirname(item.destination));
      }
      await rm(item.stage, { recursive: true, force: true });
      const restoredHash = await treeHash(item.destination);
      if (restoredHash !== item.destinationHash) {
        throw new Error('restored hash does not match the recorded pre-state');
      }
    } catch (error) {
      failures.push(`${item.logical}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  return failures;
}

async function verifyTerminalSyncDestinations(journal) {
  const expectedHashes = journal.status === 'applied' ? journal.postHashes : journal.preHashes;
  const base = journal.mode === 'repo' ? journal.resolvedRoot : journal.resolvedHomeRoot;
  for (const logical of Object.keys(expectedHashes)) {
    const destination = path.join(base, logical);
    try {
      if ((await treeHash(destination)) !== expectedHashes[logical]) {
        throw new Error('destination hash differs from terminal journal');
      }
    } catch (error) {
      throw new SkillSyncError(
        'TERMINAL_DESTINATION_DRIFT',
        `terminal sync destination drifted: ${logical}`,
        [error instanceof Error ? error.message : String(error)],
        journal.transactionId,
      );
    }
  }
}

async function cleanupTerminalSyncArtifacts(journal) {
  for (const item of journal.items) {
    await rm(item.stage, { recursive: true, force: true });
    await rm(item.backup, { recursive: true, force: true });
    await fsyncDirectory(path.dirname(item.destination));
  }
}

async function releaseTransactionLock(lockPath, lock) {
  await lock.close();
  await rm(lockPath, { force: true });
}

async function writeSyncReceipt(transactionDirectory, journal, status) {
  const receipt = syncReceipt(journal, status);
  await atomicJson(path.join(transactionDirectory, 'receipt.json'), receipt);
  return receipt;
}

function validateSyncJournalIdentity({ journal, transactionId, root, homeRoot }) {
  if (
    journal?.kind !== 'skill-sync-journal' ||
    journal.transactionId !== transactionId ||
    !['repo', 'home'].includes(journal.mode) ||
    (journal.mode === 'home' && !SHA256_PATTERN.test(journal.homeAuthorizationHash ?? '')) ||
    (journal.mode === 'repo' && journal.homeAuthorizationHash !== undefined) ||
    !Array.isArray(journal.items) ||
    new Set(journal.items.map((item) => item.logical)).size !== journal.items.length
  ) {
    throw new SkillSyncError('JOURNAL_IDENTITY_MISMATCH', 'skill sync journal identity is invalid');
  }
  const resolvedRoot = path.resolve(root);
  const base = journal.mode === 'repo' ? resolvedRoot : path.resolve(homeRoot);
  const allowedAgents = journal.mode === 'repo' ? REPO_AGENTS : HOME_AGENTS;
  const expectedLogicals = allowedAgents
    .flatMap((agent) => REQUIRED_SKILLS.map((skill) => `${agent}/skills/${skill}`))
    .sort();
  const preHashKeys = Object.keys(journal.preHashes ?? {}).sort();
  const postHashKeys = Object.keys(journal.postHashes ?? {}).sort();
  const expectedChanges = expectedLogicals.filter(
    (logical) => journal.preHashes?.[logical] !== journal.postHashes?.[logical],
  );
  if (
    JSON.stringify(preHashKeys) !== JSON.stringify(expectedLogicals) ||
    JSON.stringify(postHashKeys) !== JSON.stringify(expectedLogicals) ||
    Object.values(journal.preHashes).some((hash) => !SHA256_PATTERN.test(hash)) ||
    Object.values(journal.postHashes).some((hash) => !SHA256_PATTERN.test(hash)) ||
    JSON.stringify(journal.items.map((item) => item.logical).sort()) !==
      JSON.stringify(expectedChanges.sort()) ||
    journal.resolvedRoot !== resolvedRoot ||
    journal.resolvedHomeRoot !==
      (journal.mode === 'home' ? path.resolve(homeRoot) : null)
  ) {
    throw new SkillSyncError(
      'JOURNAL_IDENTITY_MISMATCH',
      'skill sync journal must bind the exact complete destination inventory',
      [
        `pre-inventory=${JSON.stringify(preHashKeys) === JSON.stringify(expectedLogicals)}`,
        `post-inventory=${JSON.stringify(postHashKeys) === JSON.stringify(expectedLogicals)}`,
        `change-inventory=${JSON.stringify(journal.items.map((item) => item.logical).sort()) === JSON.stringify(expectedChanges.sort())}`,
        `root-binding=${journal.resolvedRoot === resolvedRoot}`,
        `home-binding=${journal.resolvedHomeRoot === (journal.mode === 'home' ? path.resolve(homeRoot) : null)}`,
      ],
    );
  }
  for (const item of journal.items) {
    const matchedAgent = allowedAgents.find((agent) => item.logical.startsWith(`${agent}/skills/`));
    const skill = item.logical.split('/').at(-1);
    const expectedDestination = matchedAgent
      ? path.join(base, matchedAgent, 'skills', skill)
      : undefined;
    const expectedSource = path.join(resolvedRoot, '.agents', 'skills', skill ?? '');
    const expectedStage = expectedDestination
      ? path.join(path.dirname(expectedDestination), `.${skill}.sync-stage-${transactionId}`)
      : undefined;
    const expectedBackup = expectedDestination
      ? path.join(path.dirname(expectedDestination), `.${skill}.sync-backup-${transactionId}`)
      : undefined;
    if (
      !matchedAgent ||
      !REQUIRED_SKILLS.includes(skill) ||
      item.destination !== expectedDestination ||
      item.source !== expectedSource ||
      item.stage !== expectedStage ||
      item.backup !== expectedBackup ||
      item.destinationHash !== journal.preHashes?.[item.logical] ||
      item.sourceHash !== journal.postHashes?.[item.logical] ||
      typeof item.existed !== 'boolean' ||
      typeof item.applied !== 'boolean'
    ) {
      throw new SkillSyncError(
        'JOURNAL_PATH_MISMATCH',
        `skill sync journal path binding is invalid: ${item.logical}`,
      );
    }
  }
}

export async function syncAgentSkills({
  root,
  homeRoot,
  mode = 'repo',
  dryRun = false,
  transactionRoot,
  failAfterDestination,
  failAfterBackupDestination,
  simulateCrashAfterDestination,
  simulateCrashAfterTerminalReceipt,
  failDuringTerminalCleanupAfterDestination,
  beforeFirstMutation,
  mutationLockPath,
  homeAuthorization,
  resolveHomeAuthorizationEvidence,
}) {
  const resolvedRoot = path.resolve(root);
  const resolvedHomeRoot = mode === 'home' ? path.resolve(homeRoot ?? homedir()) : null;
  const { rows, homeAuthorizationHash } = await inventory({
    root: resolvedRoot,
    homeRoot: resolvedHomeRoot ?? path.resolve(homeRoot ?? homedir()),
    mode,
    allowMissingDestinationRoots: dryRun,
    homeAuthorization,
    resolveHomeAuthorizationEvidence,
  });
  const changes = rows.filter((item) => item.changed);
  if (dryRun) {
    return {
      status: 'dry-run',
      mode,
      skills: [...REQUIRED_SKILLS],
      changes: changes.map((item) => item.logical),
      ...(homeAuthorizationHash ? { homeAuthorizationHash } : {}),
    };
  }
  if (changes.length === 0) {
    return {
      status: 'unchanged',
      mode,
      skills: [...REQUIRED_SKILLS],
      changes: [],
      ...(homeAuthorizationHash ? { homeAuthorizationHash } : {}),
    };
  }

  const binding = secureExternalRoot(transactionRoot, {
    forbiddenRoots: [resolvedRoot],
    provision: false,
  });
  const transactionId = randomUUID();
  const transactionDirectory = path.join(binding.path, transactionId);
  const journalPath = path.join(transactionDirectory, 'journal.json');
  const lockPath = path.join(binding.path, '.skill-sync.lock');
  const sharedLockPath = mutationLockPath ?? path.join(binding.path, '.skill-mutation.lock');
  let mutationLock;
  try {
    mutationLock = await acquireSkillMutationLock({
      lockPath: sharedLockPath,
      operation: 'sync',
      transactionId,
    });
  } catch (error) {
    throw new SkillSyncError(
      error?.code ?? 'MUTATION_LOCKED',
      'another skill mutation is active',
      [error instanceof Error ? error.message : String(error)],
      transactionId,
    );
  }
  let lock;
  try {
    lock = await open(lockPath, 'wx', PRIVATE_FILE_MODE);
    await lock.writeFile(
      `${canonicalJson({ transactionId, mode, pid: process.pid, stale: false })}\n`,
    );
    await lock.sync();
  } catch (error) {
    await releaseSkillMutationLock(mutationLock);
    throw new SkillSyncError('SYNC_LOCKED', 'skill sync requires explicit reconciliation', [
      error instanceof Error ? error.message : String(error),
    ]);
  }

  const staged = [];
  try {
    for (const item of changes) staged.push(await stageDestination(item, transactionId));
    await mkdir(transactionDirectory, { mode: 0o700 });
    await chmod(transactionDirectory, 0o700);
    const journal = {
      schemaVersion: 1,
      kind: 'skill-sync-journal',
      transactionId,
      mode,
      status: 'applying',
      resolvedRoot,
      resolvedHomeRoot,
      ...(homeAuthorizationHash ? { homeAuthorizationHash } : {}),
      preHashes: Object.fromEntries(rows.map((item) => [item.logical, item.destinationHash])),
      postHashes: Object.fromEntries(rows.map((item) => [item.logical, item.sourceHash])),
      items: staged,
    };
    await atomicJson(journalPath, journal);
    if (typeof beforeFirstMutation === 'function') await beforeFirstMutation();
    for (const item of staged) {
      if ((await treeHash(item.destination)) !== item.destinationHash) {
        throw new SkillSyncError(
          'STALE_DESTINATION',
          `destination changed while sync lock was held: ${item.logical}`,
        );
      }
      if (item.existed) await rename(item.destination, item.backup);
      if (item.logical === failAfterBackupDestination) {
        throw new SkillSyncError('FORCED_TRANSACTION_FAILURE', `forced failure: ${item.logical}`);
      }
      await rename(item.stage, item.destination);
      item.applied = true;
      await fsyncDirectory(path.dirname(item.destination));
      await atomicJson(journalPath, journal);
      if ((await treeHash(item.destination)) !== item.sourceHash) {
        throw new SkillSyncError(
          'POST_APPLY_HASH_MISMATCH',
          `applied bytes differ: ${item.logical}`,
        );
      }
      if (item.logical === simulateCrashAfterDestination) {
        await atomicJson(lockPath, { transactionId, mode, pid: process.pid, stale: true });
        await lock.close();
        await markSkillMutationLockStale(mutationLock);
        throw new SkillSyncError(
          'SIMULATED_SYNC_CRASH',
          'skill sync interrupted after destination apply',
          [],
          transactionId,
        );
      }
      if (item.logical === failAfterDestination) {
        throw new SkillSyncError('FORCED_TRANSACTION_FAILURE', `forced failure: ${item.logical}`);
      }
    }
    journal.status = 'applied';
    await atomicJson(journalPath, journal);
    const receipt = await writeSyncReceipt(transactionDirectory, journal, 'applied');
    if (simulateCrashAfterTerminalReceipt) {
      await atomicJson(lockPath, { transactionId, mode, pid: process.pid, stale: true });
      await lock.close();
      await markSkillMutationLockStale(mutationLock);
      throw new SkillSyncError(
        'SIMULATED_SYNC_TERMINAL_CRASH',
        'skill sync interrupted after terminal receipt',
        [],
        transactionId,
      );
    }
    for (const item of staged) {
      await rm(item.backup, { recursive: true, force: true });
      if (item.logical === failDuringTerminalCleanupAfterDestination) {
        throw new SkillSyncError(
          'FORCED_TERMINAL_CLEANUP_FAILURE',
          `forced terminal cleanup failure: ${item.logical}`,
          [],
          transactionId,
        );
      }
      await fsyncDirectory(path.dirname(item.destination));
    }
    await releaseTransactionLock(lockPath, lock);
    await releaseSkillMutationLock(mutationLock);
    return receipt;
  } catch (error) {
    if (
      error instanceof SkillSyncError &&
      ['SIMULATED_SYNC_CRASH', 'SIMULATED_SYNC_TERMINAL_CRASH'].includes(error.code)
    ) {
      throw error;
    }
    if (await exists(journalPath)) {
      const terminalJournal = await readPrivateJson(journalPath);
      if (['applied', 'rolled-back'].includes(terminalJournal.status)) {
        await atomicJson(lockPath, {
          transactionId,
          mode,
          pid: process.pid,
          stale: true,
        });
        await lock.close();
        await markSkillMutationLockStale(mutationLock);
        throw error;
      }
    }
    const rollbackFailures = await rollback(staged);
    if (rollbackFailures.length > 0) {
      await atomicJson(lockPath, { transactionId, mode, pid: process.pid, stale: true });
      await lock.close();
      await markSkillMutationLockStale(mutationLock);
      throw new SkillSyncError(
        'AMBIGUOUS_ROLLBACK',
        'sync failed and rollback could not restore every destination',
        rollbackFailures,
        transactionId,
      );
    }
    if (await exists(journalPath)) {
      const journal = await readPrivateJson(journalPath);
      journal.status = 'rolled-back';
      journal.items = staged;
      await atomicJson(journalPath, journal);
      await writeSyncReceipt(transactionDirectory, journal, 'rolled-back');
    }
    await releaseTransactionLock(lockPath, lock);
    await releaseSkillMutationLock(mutationLock);
    throw new SkillSyncError(
      'TRANSACTION_ROLLED_BACK',
      'sync failed; every touched destination was restored',
      [error instanceof Error ? error.message : String(error)],
      transactionId,
    );
  }
}

export async function reconcileAgentSkillSync({
  transactionRoot,
  transactionId,
  root,
  homeRoot,
  mutationLockPath,
}) {
  const resolvedHomeRoot = path.resolve(homeRoot ?? homedir());
  const binding = secureExternalRoot(transactionRoot, {
    forbiddenRoots: [root],
    provision: false,
  });
  if (typeof transactionId !== 'string' || !/^[a-f0-9-]{36}$/.test(transactionId)) {
    throw new SkillSyncError('INVALID_TRANSACTION_ID', 'sync transaction id is invalid');
  }
  const transactionDirectory = path.join(binding.path, transactionId);
  const journalPath = path.join(transactionDirectory, 'journal.json');
  const receiptPath = path.join(transactionDirectory, 'receipt.json');
  const lockPath = path.join(binding.path, '.skill-sync.lock');
  const sharedLockPath = mutationLockPath ?? path.join(binding.path, '.skill-mutation.lock');
  let mutationLock;
  try {
    mutationLock = await reconcileSkillMutationLock({
      lockPath: sharedLockPath,
      operation: 'sync',
      transactionId,
    });
  } catch (error) {
    throw new SkillSyncError(
      error?.code ?? 'MUTATION_LOCKED',
      'shared skill mutation lock cannot be reconciled',
      [error instanceof Error ? error.message : String(error)],
      transactionId,
    );
  }

  try {
    if (await exists(lockPath)) {
      const lockRecord = await readPrivateJson(lockPath);
      if (lockRecord.transactionId !== transactionId) {
        throw new SkillSyncError(
          'LOCK_IDENTITY_MISMATCH',
          'sync lock belongs to another transaction',
        );
      }
      if (lockRecord.stale !== true && Number.isInteger(lockRecord.pid)) {
        try {
          process.kill(lockRecord.pid, 0);
          throw new SkillSyncError('SYNC_STILL_ACTIVE', 'skill sync process is still active');
        } catch (error) {
          if (error instanceof SkillSyncError) throw error;
          if (error?.code !== 'ESRCH') throw error;
        }
      }
      await rm(lockPath, { force: true });
    }

    const lock = await open(lockPath, 'wx', PRIVATE_FILE_MODE);
    let preserveLocks = false;
    await lock.writeFile(
      `${canonicalJson({ transactionId, pid: process.pid, reconcile: true })}\n`,
    );
    await lock.sync();
    try {
      if (!(await exists(journalPath))) {
        throw new SkillSyncError('TRANSACTION_NOT_FOUND', 'skill sync journal does not exist');
      }
      const journal = await readPrivateJson(journalPath);
      validateSyncJournalIdentity({
        journal,
        transactionId,
        root,
        homeRoot: resolvedHomeRoot,
      });
      if (['applied', 'rolled-back'].includes(journal.status)) {
        if (!(await exists(receiptPath))) {
          throw new SkillSyncError(
            'TERMINAL_RECEIPT_MISSING',
            'terminal sync journal has no receipt',
          );
        }
        const receipt = validateSyncReceiptAgainstJournal(
          journal,
          await readPrivateJson(receiptPath),
        );
        await verifyTerminalSyncDestinations(journal);
        await cleanupTerminalSyncArtifacts(journal);
        return receipt;
      }
      if (journal.status !== 'applying') {
        throw new SkillSyncError(
          'UNKNOWN_JOURNAL_STATE',
          `unknown journal status: ${journal.status}`,
        );
      }
      const failures = await rollback(journal.items);
      if (failures.length > 0) {
        throw new SkillSyncError(
          'AMBIGUOUS_ROLLBACK',
          'sync reconciliation could not restore every destination',
          failures,
          transactionId,
        );
      }
      journal.status = 'rolled-back';
      await atomicJson(journalPath, journal);
      const receipt = await writeSyncReceipt(transactionDirectory, journal, 'rolled-back');
      await verifyTerminalSyncDestinations(journal);
      await cleanupTerminalSyncArtifacts(journal);
      return receipt;
    } catch (error) {
      if (error instanceof SkillSyncError && error.code !== 'TRANSACTION_NOT_FOUND') {
        preserveLocks = true;
        await atomicJson(lockPath, {
          transactionId,
          pid: process.pid,
          stale: true,
          reconcile: true,
        });
        await lock.close();
        await markSkillMutationLockStale(mutationLock);
      }
      throw error;
    } finally {
      if (!preserveLocks) await releaseTransactionLock(lockPath, lock);
    }
  } finally {
    const sharedStillExists = await exists(sharedLockPath);
    if (sharedStillExists) {
      const record = await readPrivateJson(sharedLockPath);
      if (record.stale !== true) await releaseSkillMutationLock(mutationLock);
    }
  }
}

function usage() {
  return (
    'Usage: scripts/sync-agent-skills.sh [--repo|--home] [--check|--check-home] [--dry-run] [--reconcile <transaction-id>] [--home-authorization <absolute-json> --home-authorization-hash <sha256>]\n\n' +
    'Default mode updates only repository mirrors. User-level installation requires --home plus a separately approved source manifest.\n'
  );
}

function parseArguments(arguments_) {
  let mode = 'repo';
  let check = false;
  let dryRun = false;
  let reconcileTransactionId;
  let homeAuthorizationPath;
  let homeAuthorizationHash;
  for (let index = 0; index < arguments_.length; index += 1) {
    const argument = arguments_[index];
    if (argument === '--repo') mode = 'repo';
    else if (argument === '--home') mode = 'home';
    else if (argument === '--check') {
      mode = 'repo';
      check = true;
    } else if (argument === '--check-home') {
      mode = 'home';
      check = true;
    } else if (argument === '--dry-run') dryRun = true;
    else if (argument === '--home-authorization') {
      homeAuthorizationPath = arguments_[index + 1];
      index += 1;
      if (!homeAuthorizationPath) {
        throw new SkillSyncError(
          'INVALID_ARGUMENT',
          '--home-authorization requires an absolute JSON path',
        );
      }
    } else if (argument === '--home-authorization-hash') {
      homeAuthorizationHash = arguments_[index + 1];
      index += 1;
      if (!homeAuthorizationHash) {
        throw new SkillSyncError(
          'INVALID_ARGUMENT',
          '--home-authorization-hash requires a SHA-256 value',
        );
      }
    } else if (argument === '--reconcile') {
      reconcileTransactionId = arguments_[index + 1];
      index += 1;
      if (!reconcileTransactionId) {
        throw new SkillSyncError('INVALID_ARGUMENT', '--reconcile requires a transaction id');
      }
    } else if (argument === '--help' || argument === '-h') return { help: true };
    else throw new SkillSyncError('INVALID_ARGUMENT', `unknown argument: ${argument}`);
  }
  if (check && dryRun) {
    throw new SkillSyncError('INVALID_ARGUMENTS', '--check and --dry-run cannot be combined');
  }
  if (reconcileTransactionId && (check || dryRun)) {
    throw new SkillSyncError(
      'INVALID_ARGUMENTS',
      '--reconcile cannot be combined with sync/check mode flags',
    );
  }
  if (Boolean(homeAuthorizationPath) !== Boolean(homeAuthorizationHash)) {
    throw new SkillSyncError(
      'INVALID_ARGUMENTS',
      '--home-authorization and --home-authorization-hash must be paired',
    );
  }
  if ((mode !== 'home' || reconcileTransactionId) && homeAuthorizationPath) {
    throw new SkillSyncError(
      'INVALID_ARGUMENTS',
      'home authorization is accepted only for home install or home verification',
    );
  }
  return {
    mode,
    check,
    dryRun,
    reconcileTransactionId,
    homeAuthorizationPath,
    homeAuthorizationHash,
    help: false,
  };
}

async function main() {
  const options = parseArguments(process.argv.slice(2));
  if (options.help) {
    process.stdout.write(usage());
    return;
  }
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const transactionRoot = path.join(
    homedir(),
    'Library',
    'Application Support',
    'nguyennlt.com',
    'skill-sync-transactions',
  );
  let result;
  const mutationLockPath = resolveGitMutationLockPath(root);
  const homeAuthorization = options.homeAuthorizationPath
    ? await resolveHomeInstallAuthorizationFile({
        authorizationPath: path.resolve(options.homeAuthorizationPath),
        authorizationHash: options.homeAuthorizationHash,
        forbiddenRoots: [
          root,
          path.join(homedir(), '.claude'),
          path.join(homedir(), '.codex'),
          path.join(homedir(), '.cursor'),
        ],
      })
    : undefined;
  if (options.reconcileTransactionId) {
    result = await reconcileAgentSkillSync({
      transactionRoot,
      transactionId: options.reconcileTransactionId,
      root,
      homeRoot: homedir(),
      mutationLockPath,
    });
  } else if (options.check) {
    result = await checkAgentSkills({
      root,
      homeRoot: homedir(),
      mode: options.mode,
      homeAuthorization,
    });
  } else {
    if (!options.dryRun) {
      secureExternalRoot(transactionRoot, { forbiddenRoots: [root], provision: true });
    }
    result = await syncAgentSkills({
      root,
      homeRoot: homedir(),
      mode: options.mode,
      dryRun: options.dryRun,
      transactionRoot,
      mutationLockPath,
      homeAuthorization,
    });
  }
  process.stdout.write(`${JSON.stringify(result)}\n`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    const code = error instanceof SkillSyncError ? error.code : 'UNEXPECTED_ERROR';
    process.stderr.write(`${JSON.stringify({ error: code, message: error.message })}\n`);
    process.exitCode = 1;
  });
}
