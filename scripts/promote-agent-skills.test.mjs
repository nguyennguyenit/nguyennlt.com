import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { access, chmod, mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { contentHash } from './lib/skill-learning-contract.mjs';
import {
  acquireSkillMutationLock,
  releaseSkillMutationLock,
  resolveGitMutationLockPath,
} from './lib/skill-mutation-lock.mjs';
import {
  PromotionError,
  promoteAgentSkills,
  reconcilePromotionTransaction,
  resolvePromotionTicketFile,
} from './promote-agent-skills.mjs';

const SHA = 'a'.repeat(64);
const OTHER_SHA = 'b'.repeat(64);
const COMMIT = '1'.repeat(40);
const TREE = '2'.repeat(40);
const CANDIDATE_PATH = '.agents/skills/blog-write/SKILL.md';

function hash(value) {
  return createHash('sha256').update(value).digest('hex');
}

function mirrorPaths(candidatePath) {
  const suffix = candidatePath.slice('.agents/skills/'.length);
  return [candidatePath, `.claude/skills/${suffix}`, `.cursor/skills/${suffix}`];
}

async function createFixture() {
  const parent = await mkdtemp(path.join(tmpdir(), 'agent-skill-promotion-'));
  const root = path.join(parent, 'repo');
  const candidateRoot = path.join(parent, 'candidate');
  const transactionRoot = path.join(parent, 'transactions');
  for (const base of [root, candidateRoot]) {
    await mkdir(path.join(base, '.agents', 'skills', 'blog-write'), { recursive: true });
  }
  for (const destination of mirrorPaths(CANDIDATE_PATH)) {
    await mkdir(path.dirname(path.join(root, destination)), { recursive: true });
    await writeFile(path.join(root, destination), 'old bytes\n');
  }
  await writeFile(path.join(candidateRoot, CANDIDATE_PATH), 'approved bytes\n');
  await mkdir(transactionRoot, { recursive: true, mode: 0o700 });
  await chmod(transactionRoot, 0o700);

  const preHashes = Object.fromEntries(
    mirrorPaths(CANDIDATE_PATH).map((item) => [item, hash('old bytes\n')]),
  );
  const postHashes = Object.fromEntries(
    mirrorPaths(CANDIDATE_PATH).map((item) => [item, hash('approved bytes\n')]),
  );
  const manifest = {
    schemaVersion: 1,
    kind: 'skill-promotion-manifest',
    candidateHash: SHA,
    files: [{ path: CANDIDATE_PATH, sha256: hash('approved bytes\n') }],
    preHashes,
    postHashes,
  };
  const ticket = {
    schemaVersion: 1,
    kind: 'promotion-ticket',
    id: 'promotion-ticket-001',
    producer: { name: 'shadow-controller', runId: 'controller-run-001', role: 'controller' },
    rootBindings: {
      controllerRoot: {
        kind: 'git-worktree',
        realpathHash: SHA,
        writableBy: 'controller',
        gitCommit: COMMIT,
        gitTree: TREE,
      },
    },
    candidateHash: SHA,
    corpusHash: OTHER_SHA,
    ownerApprovalHash: 'c'.repeat(64),
    destinationManifestHash: contentHash(manifest),
    allowedPaths: [CANDIDATE_PATH],
  };
  const receiptContext = {
    producer: { name: 'promotion-tool', runId: 'promotion-run-001', role: 'promotion-tool' },
    rootBindings: {
      controllerRoot: ticket.rootBindings.controllerRoot,
      reportsRoot: {
        kind: 'repository-directory',
        realpathHash: 'd'.repeat(64),
        writableBy: 'controller',
      },
    },
  };
  return { parent, root, candidateRoot, transactionRoot, manifest, ticket, receiptContext };
}

test('applies exact ticketed candidate bytes to canonical and repo mirrors', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));

  const receipt = await promoteAgentSkills(fixture);

  assert.equal(receipt.status, 'applied');
  assert.equal(receipt.promotionTicketHash, contentHash(fixture.ticket));
  for (const destination of mirrorPaths(CANDIDATE_PATH)) {
    assert.equal(await readFile(path.join(fixture.root, destination), 'utf8'), 'approved bytes\n');
    assert.equal(receipt.destinationPostHashes[destination], hash('approved bytes\n'));
  }
});

test('rejects receipt context from a different controller root before mutation', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));
  fixture.receiptContext.rootBindings.controllerRoot = {
    ...fixture.receiptContext.rootBindings.controllerRoot,
    realpathHash: 'f'.repeat(64),
  };
  await assert.rejects(
    promoteAgentSkills(fixture),
    (error) => error instanceof PromotionError && error.code === 'RECEIPT_ROOT_MISMATCH',
  );
  assert.equal(
    await readFile(path.join(fixture.root, CANDIDATE_PATH), 'utf8'),
    'old bytes\n',
  );
});

test('shared mutation lock blocks promotion while a sync mutation is active', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));
  const mutationLockPath = path.join(fixture.parent, '.shared-skill-mutation.lock');
  const syncLock = await acquireSkillMutationLock({
    lockPath: mutationLockPath,
    operation: 'sync',
    transactionId: 'sync-transaction-001',
  });

  try {
    await assert.rejects(
      promoteAgentSkills({ ...fixture, mutationLockPath }),
      (error) => error instanceof PromotionError && error.code === 'MUTATION_LOCKED',
    );
  } finally {
    await releaseSkillMutationLock(syncLock);
  }
});

test('repository mutation lock resolves in the Git common directory across worktrees', () => {
  const repositoryRoot = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
  const commonDirectory = execFileSync(
    'git',
    ['rev-parse', '--path-format=absolute', '--git-common-dir'],
    { cwd: repositoryRoot, encoding: 'utf8' },
  ).trim();

  assert.equal(
    resolveGitMutationLockPath(repositoryRoot),
    path.join(commonDirectory, 'skill-learning-mutation.lock'),
  );
});

test('rejects stale destinations, tampered manifests, and home or forbidden paths', async (context) => {
  const mutations = [
    async (fixture) => {
      await writeFile(path.join(fixture.root, CANDIDATE_PATH), 'stale bytes\n');
    },
    async (fixture) => {
      fixture.manifest.files[0].sha256 = hash('tampered');
    },
    async (fixture) => {
      fixture.manifest.preHashes['.codex/skills/blog-write/SKILL.md'] = hash('old bytes\n');
      fixture.manifest.postHashes['.codex/skills/blog-write/SKILL.md'] = hash('approved bytes\n');
      fixture.ticket.destinationManifestHash = contentHash(fixture.manifest);
    },
    async (fixture) => {
      fixture.ticket.allowedPaths = ['scripts/skill-learning-loop.mjs'];
    },
  ];

  for (const mutate of mutations) {
    const fixture = await createFixture();
    context.after(() => rm(fixture.parent, { recursive: true, force: true }));
    await mutate(fixture);
    await assert.rejects(promoteAgentSkills(fixture), (error) => error instanceof PromotionError);
  }
});

test('forced mid-transaction failure restores all canonical and mirror bytes', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));

  await assert.rejects(
    promoteAgentSkills({ ...fixture, failAfterDestination: '.claude/skills/blog-write/SKILL.md' }),
    (error) =>
      error instanceof PromotionError &&
      error.code === 'TRANSACTION_ROLLED_BACK' &&
      error.receipt?.status === 'rolled-back',
  );
  for (const destination of mirrorPaths(CANDIDATE_PATH)) {
    assert.equal(await readFile(path.join(fixture.root, destination), 'utf8'), 'old bytes\n');
  }
});

test('failure after backup but before replacement restores the exact destination file', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));

  await assert.rejects(
    promoteAgentSkills({ ...fixture, failAfterBackupDestination: CANDIDATE_PATH }),
    (error) => error instanceof PromotionError && error.code === 'TRANSACTION_ROLLED_BACK',
  );
  for (const destination of mirrorPaths(CANDIDATE_PATH)) {
    assert.equal(await readFile(path.join(fixture.root, destination), 'utf8'), 'old bytes\n');
  }
});

test('revalidates destination bytes under lock immediately before mutation', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));

  await assert.rejects(
    promoteAgentSkills({
      ...fixture,
      beforeFirstMutation: async () => {
        await writeFile(path.join(fixture.root, CANDIDATE_PATH), 'concurrent bytes\n');
      },
    }),
    (error) => error instanceof PromotionError && error.code === 'AMBIGUOUS_ROLLBACK',
  );
  assert.equal(
    await readFile(path.join(fixture.root, CANDIDATE_PATH), 'utf8'),
    'concurrent bytes\n',
  );
  await assert.rejects(
    promoteAgentSkills(fixture),
    (error) => error instanceof PromotionError && error.code === 'MUTATION_LOCKED',
  );
});

test('explicit reconciliation rolls back an interrupted journal and is idempotent', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));

  await assert.rejects(
    promoteAgentSkills({ ...fixture, simulateCrashAfterDestination: CANDIDATE_PATH }),
    (error) => error instanceof PromotionError && error.code === 'SIMULATED_CRASH',
  );
  assert.equal(await readFile(path.join(fixture.root, CANDIDATE_PATH), 'utf8'), 'approved bytes\n');

  const first = await reconcilePromotionTransaction({
    transactionRoot: fixture.transactionRoot,
    ticket: fixture.ticket,
    root: fixture.root,
    candidateRoot: fixture.candidateRoot,
  });
  const replay = await reconcilePromotionTransaction({
    transactionRoot: fixture.transactionRoot,
    ticket: fixture.ticket,
    root: fixture.root,
    candidateRoot: fixture.candidateRoot,
  });

  assert.equal(first.status, 'rolled-back');
  assert.equal(replay.status, 'rolled-back');
  for (const destination of mirrorPaths(CANDIDATE_PATH)) {
    assert.equal(await readFile(path.join(fixture.root, destination), 'utf8'), 'old bytes\n');
  }
});

test('failed reconciliation keeps the shared mutation boundary locked', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));
  await assert.rejects(
    promoteAgentSkills({ ...fixture, simulateCrashAfterDestination: CANDIDATE_PATH }),
    (error) => error instanceof PromotionError && error.code === 'SIMULATED_CRASH',
  );
  const transactionId = `promotion-${contentHash(fixture.ticket).slice(0, 24)}`;
  const journalPath = path.join(fixture.transactionRoot, transactionId, 'journal.json');
  const journal = JSON.parse(await readFile(journalPath, 'utf8'));
  const applied = journal.items.find((item) => item.applied);
  await rm(applied.backup, { force: true });

  await assert.rejects(
    reconcilePromotionTransaction({
      transactionRoot: fixture.transactionRoot,
      ticket: fixture.ticket,
      root: fixture.root,
      candidateRoot: fixture.candidateRoot,
    }),
    (error) => error instanceof PromotionError && error.code === 'AMBIGUOUS_ROLLBACK',
  );
  await assert.rejects(
    promoteAgentSkills(fixture),
    (error) => error instanceof PromotionError && error.code === 'MUTATION_LOCKED',
  );
});

test('reconciliation rejects journal paths outside the exact repository transaction', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));
  await assert.rejects(
    promoteAgentSkills({ ...fixture, simulateCrashAfterDestination: CANDIDATE_PATH }),
    (error) => error instanceof PromotionError && error.code === 'SIMULATED_CRASH',
  );
  const transactionId = `promotion-${contentHash(fixture.ticket).slice(0, 24)}`;
  const journalPath = path.join(fixture.transactionRoot, transactionId, 'journal.json');
  const journal = JSON.parse(await readFile(journalPath, 'utf8'));
  const victim = path.join(fixture.parent, 'victim.txt');
  const victimBackup = path.join(fixture.parent, 'victim-backup.txt');
  await writeFile(victim, 'victim original\n');
  await writeFile(victimBackup, 'attacker replacement\n');
  journal.items[0].destination = victim;
  journal.items[0].backup = victimBackup;
  journal.items[0].stage = path.join(fixture.parent, 'victim-stage.txt');
  await writeFile(journalPath, `${JSON.stringify(journal)}\n`, { mode: 0o600 });

  await assert.rejects(
    reconcilePromotionTransaction({
      transactionRoot: fixture.transactionRoot,
      ticket: fixture.ticket,
      root: fixture.root,
      candidateRoot: fixture.candidateRoot,
    }),
    (error) => error instanceof PromotionError && error.code === 'JOURNAL_PATH_MISMATCH',
  );
  assert.equal(await readFile(victim, 'utf8'), 'victim original\n');
});

test('terminal receipt is durable before backup cleanup and reconciles as applied', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));
  await assert.rejects(
    promoteAgentSkills({ ...fixture, simulateCrashAfterTerminalReceipt: true }),
    (error) => error instanceof PromotionError && error.code === 'SIMULATED_TERMINAL_CRASH',
  );

  const transactionId = `promotion-${contentHash(fixture.ticket).slice(0, 24)}`;
  const journal = JSON.parse(
    await readFile(path.join(fixture.transactionRoot, transactionId, 'journal.json'), 'utf8'),
  );

  const receipt = await reconcilePromotionTransaction({
    transactionRoot: fixture.transactionRoot,
    ticket: fixture.ticket,
    root: fixture.root,
    candidateRoot: fixture.candidateRoot,
  });
  assert.equal(receipt.status, 'applied');
  for (const destination of mirrorPaths(CANDIDATE_PATH)) {
    assert.equal(await readFile(path.join(fixture.root, destination), 'utf8'), 'approved bytes\n');
  }
  for (const item of journal.items) {
    await assert.rejects(access(item.backup), (error) => error?.code === 'ENOENT');
    await assert.rejects(access(item.stage), (error) => error?.code === 'ENOENT');
  }
});

test('terminal reconciliation blocks when an applied destination drifted', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));
  await assert.rejects(
    promoteAgentSkills({ ...fixture, simulateCrashAfterTerminalReceipt: true }),
    (error) => error instanceof PromotionError && error.code === 'SIMULATED_TERMINAL_CRASH',
  );
  await writeFile(path.join(fixture.root, CANDIDATE_PATH), 'drifted bytes\n');
  await assert.rejects(
    reconcilePromotionTransaction({
      transactionRoot: fixture.transactionRoot,
      ticket: fixture.ticket,
      root: fixture.root,
      candidateRoot: fixture.candidateRoot,
    }),
    (error) => error instanceof PromotionError && error.code === 'TERMINAL_DESTINATION_DRIFT',
  );
});

test('reconciliation rejects a terminal receipt that does not match its journal', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));
  await assert.rejects(
    promoteAgentSkills({ ...fixture, simulateCrashAfterTerminalReceipt: true }),
    (error) => error instanceof PromotionError && error.code === 'SIMULATED_TERMINAL_CRASH',
  );
  const transactionId = `promotion-${contentHash(fixture.ticket).slice(0, 24)}`;
  const receiptPath = path.join(fixture.transactionRoot, transactionId, 'receipt.json');
  const receipt = JSON.parse(await readFile(receiptPath, 'utf8'));
  receipt.journalHash = OTHER_SHA;
  await writeFile(receiptPath, `${JSON.stringify(receipt)}\n`, { mode: 0o600 });

  await assert.rejects(
    reconcilePromotionTransaction({
      transactionRoot: fixture.transactionRoot,
      ticket: fixture.ticket,
      root: fixture.root,
      candidateRoot: fixture.candidateRoot,
    }),
    (error) => error instanceof PromotionError && error.code === 'RECEIPT_JOURNAL_MISMATCH',
  );
});

test('CLI ticket resolver accepts only hash-bound private files outside worktrees', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));
  const ticketRoot = path.join(fixture.parent, 'tickets');
  const ticketLocator = 'promotion-ticket.json';
  await mkdir(ticketRoot, { mode: 0o700 });
  await writeFile(path.join(ticketRoot, ticketLocator), `${JSON.stringify(fixture.ticket)}\n`, {
    mode: 0o600,
  });

  const resolved = await resolvePromotionTicketFile({
    ticketRoot,
    ticketLocator,
    ticketHash: contentHash(fixture.ticket),
    forbiddenRoots: [fixture.root, fixture.candidateRoot],
  });
  assert.deepEqual(resolved, fixture.ticket);

  await assert.rejects(
    resolvePromotionTicketFile({
      ticketRoot,
      ticketLocator: '../promotion-ticket.json',
      ticketHash: contentHash(fixture.ticket),
      forbiddenRoots: [fixture.root],
    }),
    (error) => error instanceof PromotionError && error.code === 'TICKET_LOCATOR_INVALID',
  );
  await chmod(path.join(ticketRoot, ticketLocator), 0o644);
  await assert.rejects(
    resolvePromotionTicketFile({
      ticketRoot,
      ticketLocator,
      ticketHash: contentHash(fixture.ticket),
      forbiddenRoots: [fixture.root],
    }),
    (error) => error instanceof PromotionError && error.code === 'TICKET_PERMISSION_DRIFT',
  );
});

test('promotion CLI blocks when the host cannot attest a controller-issued ticket', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));
  const requestPath = path.join(fixture.parent, 'promotion-request.json');
  await writeFile(
    requestPath,
    `${JSON.stringify({
      ticketRoot: fixture.transactionRoot,
      ticketLocator: 'ticket.json',
      ticketHash: contentHash(fixture.ticket),
      candidateRoot: fixture.candidateRoot,
      transactionRoot: fixture.transactionRoot,
    })}\n`,
  );

  const result = spawnSync(
    process.execPath,
    [path.resolve('scripts/promote-agent-skills.mjs'), '--request', requestPath],
    { cwd: path.resolve('.'), encoding: 'utf8' },
  );
  assert.equal(result.status, 1);
  assert.match(result.stderr, /HOST_CAPABILITY_BLOCKED/);
});
