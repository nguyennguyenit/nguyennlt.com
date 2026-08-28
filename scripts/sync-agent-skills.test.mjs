import assert from 'node:assert/strict';
import { access, mkdtemp, mkdir, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { contentHash, contractHash } from './lib/skill-learning-contract.mjs';
import { acquireSkillMutationLock, releaseSkillMutationLock } from './lib/skill-mutation-lock.mjs';
import {
  SkillSyncError,
  checkAgentSkills,
  getAgentSkillSourceHashes,
  reconcileAgentSkillSync,
  resolveHomeInstallAuthorizationFile,
  syncAgentSkills,
} from './sync-agent-skills.mjs';

const SKILLS = ['blog-write', 'blog-audit', 'blog-visuals'];

async function createFixture() {
  const parent = await mkdtemp(path.join(tmpdir(), 'agent-skill-sync-'));
  const root = path.join(parent, 'repo');
  const homeRoot = path.join(parent, 'home');
  const transactionRoot = path.join(parent, 'transactions');
  for (const skill of SKILLS) {
    await mkdir(path.join(root, '.agents', 'skills', skill, 'references'), { recursive: true });
    await writeFile(
      path.join(root, '.agents', 'skills', skill, 'SKILL.md'),
      `canonical ${skill}\n`,
    );
    await writeFile(
      path.join(root, '.agents', 'skills', skill, 'references', 'method.md'),
      `method ${skill}\n`,
    );
    for (const mirror of ['.claude', '.cursor']) {
      await mkdir(path.join(root, mirror, 'skills', skill), { recursive: true });
      await writeFile(path.join(root, mirror, 'skills', skill, 'SKILL.md'), `old ${skill}\n`);
    }
  }
  await mkdir(path.join(root, '.claude', 'skills', 'unrelated-skill'), { recursive: true });
  await writeFile(
    path.join(root, '.claude', 'skills', 'unrelated-skill', 'SKILL.md'),
    'preserve me\n',
  );
  await mkdir(path.join(homeRoot, '.codex', 'skills', 'blog-write'), { recursive: true });
  await writeFile(
    path.join(homeRoot, '.codex', 'skills', 'blog-write', 'SKILL.md'),
    'home unchanged\n',
  );
  await mkdir(transactionRoot, { mode: 0o700 });
  return { parent, root, homeRoot, transactionRoot };
}

async function homeAuthorization(root) {
  const controllerRoot = {
    kind: 'git-worktree',
    realpathHash: '1'.repeat(64),
    writableBy: 'controller',
    gitCommit: '2'.repeat(40),
    gitTree: '3'.repeat(40),
  };
  const approvalEvidenceRoot = {
    kind: 'external-approval-store',
    realpathHash: '4'.repeat(64),
    writableBy: 'approval-ingress',
  };
  const userRoleEvent = {
    schemaVersion: 1,
    kind: 'user-role-task-event',
    actorRole: 'user',
    action: 'approve',
    occurredAt: '2026-08-28T01:01:00Z',
    approvalChallengeHash: '5'.repeat(64),
    candidateHash: '6'.repeat(64),
    corpusHash: '7'.repeat(64),
    displayedDiffHash: '8'.repeat(64),
    nonceHash: '9'.repeat(64),
    approvalEvidenceRoot,
  };
  const approval = {
    schemaVersion: 1,
    kind: 'owner-approval',
    id: 'owner-approval-001',
    producer: { name: 'trusted-host', runId: 'approval-run-001', role: 'approval-ingress' },
    rootBindings: { controllerRoot, approvalEvidenceRoot },
    candidateHash: userRoleEvent.candidateHash,
    corpusHash: userRoleEvent.corpusHash,
    executionReceiptHashes: ['a'.repeat(64), 'b'.repeat(64)],
    pairwiseReviewHashes: ['c'.repeat(64)],
    independentAuditHash: 'd'.repeat(64),
    approvalChallengeHash: userRoleEvent.approvalChallengeHash,
    nonceHash: userRoleEvent.nonceHash,
    userRoleEventHash: contentHash(userRoleEvent),
    displayedDiffHash: userRoleEvent.displayedDiffHash,
    approvedAt: userRoleEvent.occurredAt,
    approved: true,
  };
  const ticket = {
    schemaVersion: 1,
    kind: 'promotion-ticket',
    id: 'promotion-ticket-001',
    producer: { name: 'shadow-controller', runId: 'controller-run-001', role: 'controller' },
    rootBindings: { controllerRoot },
    candidateHash: approval.candidateHash,
    corpusHash: approval.corpusHash,
    ownerApprovalHash: contractHash('owner-approval', approval),
    destinationManifestHash: 'e'.repeat(64),
    allowedPaths: ['.agents/skills/blog-write/SKILL.md'],
  };
  const receipt = {
    schemaVersion: 1,
    kind: 'promotion-receipt',
    id: 'promotion-receipt-applied',
    producer: { name: 'promotion-tool', runId: 'promotion-run-001', role: 'promotion-tool' },
    rootBindings: {
      controllerRoot,
      reportsRoot: {
        kind: 'repository-directory',
        realpathHash: 'f'.repeat(64),
        writableBy: 'controller',
      },
    },
    promotionTicketHash: contractHash('promotion-ticket', ticket),
    transactionId: 'promotion-transaction-001',
    status: 'applied',
    destinationPreHashes: { '.agents/skills/blog-write/SKILL.md': '1'.repeat(64) },
    destinationPostHashes: { '.agents/skills/blog-write/SKILL.md': '2'.repeat(64) },
    journalHash: '3'.repeat(64),
  };
  const authorization = {
    schemaVersion: 1,
    kind: 'skill-home-install-authorization',
    promotionTicketHash: contractHash('promotion-ticket', ticket),
    promotionReceiptHash: contractHash('promotion-receipt', receipt),
    ownerApprovalHash: contractHash('owner-approval', approval),
    userRoleEventHash: contentHash(userRoleEvent),
    sourceHashes: await getAgentSkillSourceHashes(root),
  };
  return {
    authorization,
    resolveHomeAuthorizationEvidence: () => ({
      ticket,
      receipt,
      approval,
      userRoleEvent,
      attestation: {
        source: 'trusted-home-install-resolver-v1',
        authorizationHash: contentHash(authorization),
        regularFiles: true,
        symlinkFree: true,
        fileMode: 0o600,
        userRoleProvenance: 'host-task-event',
      },
    }),
  };
}

test('repo transaction syncs only allowlisted skills and preserves unrelated siblings', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));

  const receipt = await syncAgentSkills({
    root: fixture.root,
    mode: 'repo',
    transactionRoot: fixture.transactionRoot,
  });

  assert.equal(receipt.status, 'applied');
  assert.deepEqual(receipt.skills, SKILLS);
  assert.equal(
    await readFile(path.join(fixture.root, '.claude', 'skills', 'blog-write', 'SKILL.md'), 'utf8'),
    'canonical blog-write\n',
  );
  assert.equal(
    await readFile(
      path.join(fixture.root, '.claude', 'skills', 'unrelated-skill', 'SKILL.md'),
      'utf8',
    ),
    'preserve me\n',
  );
  assert.equal(
    await readFile(
      path.join(fixture.homeRoot, '.codex', 'skills', 'blog-write', 'SKILL.md'),
      'utf8',
    ),
    'home unchanged\n',
  );
  assert.equal((await checkAgentSkills({ root: fixture.root, mode: 'repo' })).status, 'verified');
});

test('shared mutation lock blocks sync while a promotion mutation is active', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));
  const mutationLockPath = path.join(fixture.parent, '.shared-skill-mutation.lock');
  const promotionLock = await acquireSkillMutationLock({
    lockPath: mutationLockPath,
    operation: 'promotion',
    transactionId: 'promotion-transaction-001',
  });

  try {
    await assert.rejects(
      syncAgentSkills({
        root: fixture.root,
        mode: 'repo',
        transactionRoot: fixture.transactionRoot,
        mutationLockPath,
      }),
      (error) => error instanceof SkillSyncError && error.code === 'MUTATION_LOCKED',
    );
  } finally {
    await releaseSkillMutationLock(promotionLock);
  }
});

test('dry-run reports exact destination changes without mutating bytes', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));
  const before = await readFile(
    path.join(fixture.root, '.cursor', 'skills', 'blog-audit', 'SKILL.md'),
    'utf8',
  );

  const receipt = await syncAgentSkills({ root: fixture.root, mode: 'repo', dryRun: true });

  assert.equal(receipt.status, 'dry-run');
  assert.ok(receipt.changes.includes('.cursor/skills/blog-audit'));
  assert.equal(
    await readFile(path.join(fixture.root, '.cursor', 'skills', 'blog-audit', 'SKILL.md'), 'utf8'),
    before,
  );
});

test('dry-run does not create missing destination roots or transaction state', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));
  await rm(path.join(fixture.root, '.cursor'), { recursive: true, force: true });
  const absentTransactionRoot = path.join(fixture.parent, 'not-created');

  const receipt = await syncAgentSkills({
    root: fixture.root,
    mode: 'repo',
    dryRun: true,
    transactionRoot: absentTransactionRoot,
  });

  assert.ok(receipt.changes.includes('.cursor/skills/blog-write'));
  await assert.rejects(access(path.join(fixture.root, '.cursor')));
  await assert.rejects(access(absentTransactionRoot));
});

test('non-dry-run refuses to create unjournaled destination roots before locking', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));
  const missingRoot = path.join(fixture.root, '.cursor', 'skills');
  await rm(missingRoot, { recursive: true, force: true });

  await assert.rejects(
    syncAgentSkills({
      root: fixture.root,
      mode: 'repo',
      transactionRoot: fixture.transactionRoot,
    }),
    (error) => error instanceof SkillSyncError && error.code === 'DESTINATION_ROOT_MISSING',
  );
  await assert.rejects(access(missingRoot));
});

test('source inventory rejects unexpected entries and symlinks', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));
  await mkdir(path.join(fixture.root, '.agents', 'skills', 'surprise-skill'));

  await assert.rejects(
    syncAgentSkills({ root: fixture.root, mode: 'repo' }),
    (error) => error instanceof SkillSyncError && error.code === 'UNEXPECTED_SOURCE_ENTRY',
  );

  await rm(path.join(fixture.root, '.agents', 'skills', 'surprise-skill'), { recursive: true });
  await symlink(
    path.join(fixture.root, '.agents', 'skills', 'blog-write', 'SKILL.md'),
    path.join(fixture.root, '.agents', 'skills', 'blog-audit', 'unsafe-link.md'),
  );
  await assert.rejects(
    syncAgentSkills({ root: fixture.root, mode: 'repo' }),
    (error) => error instanceof SkillSyncError && error.code === 'SOURCE_SYMLINK',
  );
});

test('forced mid-transaction failure restores every touched repo destination', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));

  await assert.rejects(
    syncAgentSkills({
      root: fixture.root,
      mode: 'repo',
      transactionRoot: fixture.transactionRoot,
      failAfterDestination: '.claude/skills/blog-audit',
    }),
    (error) => error instanceof SkillSyncError && error.code === 'TRANSACTION_ROLLED_BACK',
  );

  for (const mirror of ['.claude', '.cursor']) {
    for (const skill of SKILLS) {
      assert.equal(
        await readFile(path.join(fixture.root, mirror, 'skills', skill, 'SKILL.md'), 'utf8'),
        `old ${skill}\n`,
      );
    }
  }
});

test('failure between backup and stage rename restores the destination byte-for-byte', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));

  await assert.rejects(
    syncAgentSkills({
      root: fixture.root,
      mode: 'repo',
      transactionRoot: fixture.transactionRoot,
      failAfterBackupDestination: '.claude/skills/blog-write',
    }),
    (error) => error instanceof SkillSyncError && error.code === 'TRANSACTION_ROLLED_BACK',
  );

  assert.equal(
    await readFile(path.join(fixture.root, '.claude', 'skills', 'blog-write', 'SKILL.md'), 'utf8'),
    'old blog-write\n',
  );
});

test('home installation is a separate explicit transaction and separately checkable', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));
  for (const agent of ['.claude', '.codex', '.cursor']) {
    await mkdir(path.join(fixture.homeRoot, agent, 'skills'), { recursive: true });
  }
  const authorized = await homeAuthorization(fixture.root);

  const receipt = await syncAgentSkills({
    root: fixture.root,
    homeRoot: fixture.homeRoot,
    mode: 'home',
    transactionRoot: fixture.transactionRoot,
    homeAuthorization: authorized.authorization,
    resolveHomeAuthorizationEvidence: authorized.resolveHomeAuthorizationEvidence,
  });

  assert.equal(receipt.status, 'applied');
  assert.equal(receipt.mode, 'home');
  assert.equal(receipt.homeAuthorizationHash, contentHash(authorized.authorization));
  assert.equal(
    await readFile(
      path.join(fixture.homeRoot, '.codex', 'skills', 'blog-visuals', 'SKILL.md'),
      'utf8',
    ),
    'canonical blog-visuals\n',
  );
  assert.equal(
    (
      await checkAgentSkills({
        root: fixture.root,
        homeRoot: fixture.homeRoot,
        mode: 'home',
        homeAuthorization: authorized.authorization,
        resolveHomeAuthorizationEvidence: authorized.resolveHomeAuthorizationEvidence,
      })
    ).status,
    'verified',
  );
});

test('home install and verification reject missing or stale authorization', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));
  for (const agent of ['.claude', '.codex', '.cursor']) {
    await mkdir(path.join(fixture.homeRoot, agent, 'skills'), { recursive: true });
  }

  await assert.rejects(
    syncAgentSkills({
      root: fixture.root,
      homeRoot: fixture.homeRoot,
      mode: 'home',
      transactionRoot: fixture.transactionRoot,
    }),
    (error) => error instanceof SkillSyncError && error.code === 'HOME_AUTHORIZATION_REQUIRED',
  );

  const unresolved = await homeAuthorization(fixture.root);
  await assert.rejects(
    syncAgentSkills({
      root: fixture.root,
      homeRoot: fixture.homeRoot,
      mode: 'home',
      transactionRoot: fixture.transactionRoot,
      homeAuthorization: unresolved.authorization,
    }),
    (error) => error instanceof SkillSyncError && error.code === 'HOME_CAPABILITY_BLOCKED',
  );

  const stale = await homeAuthorization(fixture.root);
  stale.authorization.sourceHashes['blog-write'] = 'd'.repeat(64);
  await assert.rejects(
    checkAgentSkills({
      root: fixture.root,
      homeRoot: fixture.homeRoot,
      mode: 'home',
      homeAuthorization: stale.authorization,
      resolveHomeAuthorizationEvidence: stale.resolveHomeAuthorizationEvidence,
    }),
    (error) => error instanceof SkillSyncError && error.code === 'HOME_AUTHORIZATION_STALE',
  );
});

test('home authorization resolver accepts only hash-bound private external files', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));
  const authorizationRoot = path.join(fixture.parent, 'home-approvals');
  const authorizationPath = path.join(authorizationRoot, 'approved.json');
  const { authorization } = await homeAuthorization(fixture.root);
  await mkdir(authorizationRoot, { mode: 0o700 });
  await writeFile(authorizationPath, `${JSON.stringify(authorization)}\n`, { mode: 0o600 });

  assert.deepEqual(
    await resolveHomeInstallAuthorizationFile({
      authorizationPath,
      authorizationHash: contentHash(authorization),
      forbiddenRoots: [fixture.root, fixture.homeRoot],
    }),
    authorization,
  );
  await assert.rejects(
    resolveHomeInstallAuthorizationFile({
      authorizationPath,
      authorizationHash: 'f'.repeat(64),
      forbiddenRoots: [fixture.root, fixture.homeRoot],
    }),
    (error) => error instanceof SkillSyncError && error.code === 'HOME_AUTHORIZATION_HASH_MISMATCH',
  );
});

test('durable journal reconciles a simulated crash and replay is idempotent', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));
  let transactionId;

  await assert.rejects(
    syncAgentSkills({
      root: fixture.root,
      mode: 'repo',
      transactionRoot: fixture.transactionRoot,
      simulateCrashAfterDestination: '.claude/skills/blog-write',
    }),
    (error) => {
      transactionId = error.transactionId;
      return error instanceof SkillSyncError && error.code === 'SIMULATED_SYNC_CRASH';
    },
  );

  const first = await reconcileAgentSkillSync({
    transactionRoot: fixture.transactionRoot,
    transactionId,
    root: fixture.root,
    homeRoot: fixture.homeRoot,
  });
  const replay = await reconcileAgentSkillSync({
    transactionRoot: fixture.transactionRoot,
    transactionId,
    root: fixture.root,
    homeRoot: fixture.homeRoot,
  });
  assert.equal(first.status, 'rolled-back');
  assert.equal(replay.status, 'rolled-back');
  for (const mirror of ['.claude', '.cursor']) {
    for (const skill of SKILLS) {
      assert.equal(
        await readFile(path.join(fixture.root, mirror, 'skills', skill, 'SKILL.md'), 'utf8'),
        `old ${skill}\n`,
      );
    }
  }
});

test('failed sync reconciliation keeps the shared mutation boundary locked', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));
  let transactionId;
  await assert.rejects(
    syncAgentSkills({
      root: fixture.root,
      mode: 'repo',
      transactionRoot: fixture.transactionRoot,
      simulateCrashAfterDestination: '.claude/skills/blog-write',
    }),
    (error) => {
      transactionId = error.transactionId;
      return error instanceof SkillSyncError && error.code === 'SIMULATED_SYNC_CRASH';
    },
  );
  const journalPath = path.join(fixture.transactionRoot, transactionId, 'journal.json');
  const journal = JSON.parse(await readFile(journalPath, 'utf8'));
  const applied = journal.items.find((item) => item.applied);
  await rm(applied.backup, { recursive: true, force: true });

  await assert.rejects(
    reconcileAgentSkillSync({
      transactionRoot: fixture.transactionRoot,
      transactionId,
      root: fixture.root,
      homeRoot: fixture.homeRoot,
    }),
    (error) => error instanceof SkillSyncError && error.code === 'AMBIGUOUS_ROLLBACK',
  );
  await assert.rejects(
    syncAgentSkills({
      root: fixture.root,
      mode: 'repo',
      transactionRoot: fixture.transactionRoot,
    }),
    (error) => error instanceof SkillSyncError && error.code === 'MUTATION_LOCKED',
  );
});

test('revalidates destination under lock and preserves concurrent WIP', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));
  const target = path.join(fixture.root, '.claude', 'skills', 'blog-write', 'SKILL.md');

  await assert.rejects(
    syncAgentSkills({
      root: fixture.root,
      mode: 'repo',
      transactionRoot: fixture.transactionRoot,
      beforeFirstMutation: async () => writeFile(target, 'concurrent WIP\n'),
    }),
    (error) => error instanceof SkillSyncError && error.code === 'AMBIGUOUS_ROLLBACK',
  );
  assert.equal(await readFile(target, 'utf8'), 'concurrent WIP\n');
  await assert.rejects(
    syncAgentSkills({
      root: fixture.root,
      mode: 'repo',
      transactionRoot: fixture.transactionRoot,
    }),
    (error) => error instanceof SkillSyncError && error.code === 'MUTATION_LOCKED',
  );
});

test('terminal sync receipt is durable before backup cleanup', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));
  let transactionId;
  await assert.rejects(
    syncAgentSkills({
      root: fixture.root,
      mode: 'repo',
      transactionRoot: fixture.transactionRoot,
      simulateCrashAfterTerminalReceipt: true,
    }),
    (error) => {
      transactionId = error.transactionId;
      return error instanceof SkillSyncError && error.code === 'SIMULATED_SYNC_TERMINAL_CRASH';
    },
  );
  const journal = JSON.parse(
    await readFile(path.join(fixture.transactionRoot, transactionId, 'journal.json'), 'utf8'),
  );
  const receipt = await reconcileAgentSkillSync({
    transactionRoot: fixture.transactionRoot,
    transactionId,
    root: fixture.root,
    homeRoot: fixture.homeRoot,
  });
  assert.equal(receipt.status, 'applied');
  assert.equal(
    await readFile(
      path.join(fixture.root, '.cursor', 'skills', 'blog-visuals', 'SKILL.md'),
      'utf8',
    ),
    'canonical blog-visuals\n',
  );
  for (const item of journal.items) {
    await assert.rejects(access(item.backup), (error) => error?.code === 'ENOENT');
    await assert.rejects(access(item.stage), (error) => error?.code === 'ENOENT');
  }
});

test('terminal cleanup failure preserves the applied transaction for reconciliation', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));
  let transactionId;
  await assert.rejects(
    syncAgentSkills({
      root: fixture.root,
      mode: 'repo',
      transactionRoot: fixture.transactionRoot,
      failDuringTerminalCleanupAfterDestination: '.claude/skills/blog-write',
    }),
    (error) => {
      transactionId = error.transactionId;
      return (
        error instanceof SkillSyncError && error.code === 'FORCED_TERMINAL_CLEANUP_FAILURE'
      );
    },
  );
  for (const mirror of ['.claude', '.cursor']) {
    for (const skill of SKILLS) {
      assert.equal(
        await readFile(path.join(fixture.root, mirror, 'skills', skill, 'SKILL.md'), 'utf8'),
        `canonical ${skill}\n`,
      );
    }
  }
  const receipt = await reconcileAgentSkillSync({
    transactionRoot: fixture.transactionRoot,
    transactionId,
    root: fixture.root,
    homeRoot: fixture.homeRoot,
  });
  assert.equal(receipt.status, 'applied');
});

test('terminal sync reconciliation blocks when an applied destination drifted', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));
  const unchangedDestination = path.join(
    fixture.root,
    '.cursor',
    'skills',
    'blog-visuals',
    'SKILL.md',
  );
  await writeFile(unchangedDestination, 'canonical blog-visuals\n');
  let transactionId;
  await assert.rejects(
    syncAgentSkills({
      root: fixture.root,
      mode: 'repo',
      transactionRoot: fixture.transactionRoot,
      simulateCrashAfterTerminalReceipt: true,
    }),
    (error) => {
      transactionId = error.transactionId;
      return error instanceof SkillSyncError && error.code === 'SIMULATED_SYNC_TERMINAL_CRASH';
    },
  );
  await writeFile(
    unchangedDestination,
    'drifted bytes\n',
  );
  await assert.rejects(
    reconcileAgentSkillSync({
      transactionRoot: fixture.transactionRoot,
      transactionId,
      root: fixture.root,
      homeRoot: fixture.homeRoot,
    }),
    (error) => error instanceof SkillSyncError && error.code === 'TERMINAL_DESTINATION_DRIFT',
  );
});

test('sync reconciliation rejects a terminal receipt that does not match its journal', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));
  let transactionId;
  await assert.rejects(
    syncAgentSkills({
      root: fixture.root,
      mode: 'repo',
      transactionRoot: fixture.transactionRoot,
      simulateCrashAfterTerminalReceipt: true,
    }),
    (error) => {
      transactionId = error.transactionId;
      return error instanceof SkillSyncError && error.code === 'SIMULATED_SYNC_TERMINAL_CRASH';
    },
  );
  const receiptPath = path.join(fixture.transactionRoot, transactionId, 'receipt.json');
  const receipt = JSON.parse(await readFile(receiptPath, 'utf8'));
  receipt.journalHash = 'f'.repeat(64);
  await writeFile(receiptPath, `${JSON.stringify(receipt)}\n`, { mode: 0o600 });

  await assert.rejects(
    reconcileAgentSkillSync({
      transactionRoot: fixture.transactionRoot,
      transactionId,
      root: fixture.root,
      homeRoot: fixture.homeRoot,
    }),
    (error) => error instanceof SkillSyncError && error.code === 'RECEIPT_JOURNAL_MISMATCH',
  );
});

test('sync reconciliation rejects journal paths outside its exact destination set', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));
  let transactionId;
  await assert.rejects(
    syncAgentSkills({
      root: fixture.root,
      mode: 'repo',
      transactionRoot: fixture.transactionRoot,
      simulateCrashAfterDestination: '.claude/skills/blog-write',
    }),
    (error) => {
      transactionId = error.transactionId;
      return error instanceof SkillSyncError && error.code === 'SIMULATED_SYNC_CRASH';
    },
  );
  const journalPath = path.join(fixture.transactionRoot, transactionId, 'journal.json');
  const journal = JSON.parse(await readFile(journalPath, 'utf8'));
  const victim = path.join(fixture.parent, 'victim');
  await mkdir(victim);
  await writeFile(path.join(victim, 'keep.txt'), 'keep me\n');
  journal.items[0].destination = victim;
  await writeFile(journalPath, `${JSON.stringify(journal)}\n`, { mode: 0o600 });

  await assert.rejects(
    reconcileAgentSkillSync({
      transactionRoot: fixture.transactionRoot,
      transactionId,
      root: fixture.root,
      homeRoot: fixture.homeRoot,
    }),
    (error) => error instanceof SkillSyncError && error.code === 'JOURNAL_PATH_MISMATCH',
  );
  assert.equal(await readFile(path.join(victim, 'keep.txt'), 'utf8'), 'keep me\n');
});
