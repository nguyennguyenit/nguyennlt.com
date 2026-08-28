import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import test from 'node:test';

import {
  FROZEN_SKILL_PATHS,
  contentHash,
  contractHash,
} from './lib/skill-learning-contract.mjs';

import {
  CONTROLLER_COMMANDS,
  SkillLearningControllerError,
  reconcileLifecycleRecords,
  runControllerCommand,
} from './skill-learning-loop.mjs';

const SHA = 'a'.repeat(64);
const OTHER_SHA = 'b'.repeat(64);
const THIRD_SHA = 'c'.repeat(64);
const COMMIT = '1'.repeat(40);
const TREE = '2'.repeat(40);

function controllerRoot() {
  return {
    kind: 'git-worktree',
    realpathHash: SHA,
    writableBy: 'controller',
    gitCommit: COMMIT,
    gitTree: TREE,
  };
}

function eventContext() {
  return {
    producer: { name: 'shadow-controller', runId: 'controller-run-001', role: 'controller' },
    rootBindings: { controllerRoot: controllerRoot() },
  };
}

function reportsRoot() {
  return {
    kind: 'repository-directory',
    realpathHash: OTHER_SHA,
    writableBy: 'controller',
  };
}

function privateStoreRoot() {
  return {
    kind: 'external-private-store',
    realpathHash: 'd'.repeat(64),
    writableBy: 'host-adapter',
  };
}

function artifactManifest(id) {
  return {
    schemaVersion: 1,
    kind: 'artifact-manifest',
    id: `artifact-manifest-${id}`,
    producer: { name: 'trusted-host', runId: `host-${id}`, role: 'host-adapter' },
    rootBindings: {
      controllerRoot: controllerRoot(),
      privateStoreRoot: privateStoreRoot(),
    },
    candidateHash: SHA,
    corpusHash: OTHER_SHA,
    artifacts: [
      {
        id: `artifact-${id}`,
        opaqueLocatorHash: 'e'.repeat(64),
        sha256: 'f'.repeat(64),
        byteLength: 10,
        retentionDeadline: '2026-09-28T01:00:00Z',
        deleted: false,
      },
    ],
  };
}

function promotionReceipt(status = 'applied', promotionTicketHash = SHA) {
  return {
    schemaVersion: 1,
    kind: 'promotion-receipt',
    id: `promotion-receipt-${status}`,
    producer: { name: 'promotion-tool', runId: 'promotion-run-001', role: 'promotion-tool' },
    rootBindings: {
      controllerRoot: controllerRoot(),
      reportsRoot: {
        kind: 'repository-directory',
        realpathHash: OTHER_SHA,
        writableBy: 'controller',
      },
    },
    promotionTicketHash,
    transactionId: 'promotion-transaction-001',
    status,
    destinationPreHashes: { '.agents/skills/blog-write/SKILL.md': SHA },
    destinationPostHashes: { '.agents/skills/blog-write/SKILL.md': OTHER_SHA },
    journalHash: SHA,
  };
}

function monitoringTicket() {
  return {
    schemaVersion: 1,
    kind: 'promotion-ticket',
    id: 'promotion-ticket-monitoring',
    producer: { name: 'shadow-controller', runId: 'controller-run-001', role: 'controller' },
    rootBindings: { controllerRoot: controllerRoot() },
    candidateHash: SHA,
    corpusHash: OTHER_SHA,
    ownerApprovalHash: THIRD_SHA,
    destinationManifestHash: 'f'.repeat(64),
    allowedPaths: ['.agents/skills/blog-write/SKILL.md'],
  };
}

function eligibleMonitoringRun(
  runNumber,
  promotionReceiptHash,
  articleRunHash,
  executionReceiptHash,
  artifactManifestHash,
  outcome = 'pass',
) {
  return {
    schemaVersion: 1,
    kind: 'eligible-monitoring-run',
    id: `eligible-monitoring-run-${runNumber}`,
    producer: {
      name: 'trusted-host',
      runId: `monitor-host-run-${runNumber}`,
      role: 'host-adapter',
    },
    rootBindings: {
      controllerRoot: controllerRoot(),
      reportsRoot: reportsRoot(),
      privateStoreRoot: privateStoreRoot(),
    },
    promotionReceiptHash,
    promotedTreeHash: TREE,
    runNumber,
    outcome,
    articleRunHash,
    executionReceiptHash,
    artifactManifestHash,
    completedAt: `2026-08-2${runNumber}T01:00:00Z`,
  };
}

function articleProductionRun(
  runNumber,
  promotionReceiptHash,
  executionReceiptHash,
  artifactManifestHash,
  outcome = 'pass',
) {
  return {
    schemaVersion: 1,
    kind: 'article-production-run',
    id: `article-production-run-${runNumber}`,
    producer: {
      name: 'trusted-host',
      runId: `article-host-run-${runNumber}`,
      role: 'host-adapter',
    },
    rootBindings: {
      controllerRoot: controllerRoot(),
      privateStoreRoot: privateStoreRoot(),
    },
    promotionReceiptHash,
    promotedTreeHash: TREE,
    executionReceiptHash,
    artifactManifestHash,
    startedAt: `2026-08-2${runNumber}T00:59:00Z`,
    completedAt: `2026-08-2${runNumber}T01:00:00Z`,
    outcome,
  };
}

function monitoringEvent(
  runNumber,
  outcome = 'pass',
  promotionReceiptHash = SHA,
  eligibleRunHash = `${runNumber}`.repeat(64),
  backingHashes = [],
) {
  return {
    schemaVersion: 1,
    kind: 'monitoring-event',
    id: `monitoring-event-${runNumber}`,
    producer: { name: 'shadow-controller', runId: `monitor-run-${runNumber}`, role: 'controller' },
    rootBindings: {
      controllerRoot: controllerRoot(),
      reportsRoot: {
        kind: 'repository-directory',
        realpathHash: OTHER_SHA,
        writableBy: 'controller',
      },
    },
    promotionReceiptHash,
    eligibleRunHash,
    promotedTreeHash: TREE,
    runNumber,
    outcome,
    evidenceHashes: [eligibleRunHash, ...backingHashes],
  };
}

function reproductionProof(previousHash) {
  const artifacts = artifactManifest('reproduction');
  const artifactManifestHash = contractHash('artifact-manifest', artifacts);
  const evaluatorEvidence = {
    schemaVersion: 1,
    kind: 'frozen-evaluator-evidence',
    id: 'frozen-evaluator-evidence-001',
    evaluatorHash: THIRD_SHA,
    gitCommit: COMMIT,
    gitTree: TREE,
  };
  const evaluatorEvidenceHash = contentHash(evaluatorEvidence);
  const testCommandEvidence = {
    schemaVersion: 1,
    kind: 'reproduction-test-command',
    id: 'reproduction-test-command-001',
    commandHash: '4'.repeat(64),
    evaluatorHash: THIRD_SHA,
    artifactManifestHash,
    sourceEventHash: previousHash,
  };
  const testCommandEvidenceHash = contentHash(testCommandEvidence);
  const replay = {
    schemaVersion: 1,
    kind: 'reproduction-replay',
    id: 'reproduction-replay-001',
    producer: { name: 'trusted-host', runId: 'reproduction-run-001', role: 'host-adapter' },
    rootBindings: {
      controllerRoot: controllerRoot(),
      privateStoreRoot: privateStoreRoot(),
    },
    classification: 'skill-gap',
    candidateHash: SHA,
    corpusHash: OTHER_SHA,
    status: 'pass',
    assertionCount: 1,
    sourceEventHash: previousHash,
    evaluatorHash: THIRD_SHA,
    evaluatorEvidenceHash,
    testCommandHash: '4'.repeat(64),
    testCommandEvidenceHash,
    artifactManifestHash,
    completedAt: '2026-08-28T00:59:00Z',
  };
  const replayHash = contentHash(replay);
  return [
    {
      schemaVersion: 1,
      kind: 'reproduction-evidence',
      id: 'reproduction-evidence-001',
      producer: { name: 'shadow-controller', runId: 'controller-run-001', role: 'controller' },
      rootBindings: { controllerRoot: controllerRoot() },
      classification: 'skill-gap',
      triagedEventHash: previousHash,
      replayEvidenceHash: replayHash,
      status: 'reproduced',
    },
    replay,
    artifacts,
    evaluatorEvidence,
    testCommandEvidence,
  ];
}

function lifecycleEvent(id, fromState, toState, evidenceHashes = [SHA]) {
  return {
    schemaVersion: 1,
    kind: 'learning-event',
    id,
    ...eventContext(),
    classification: 'skill-gap',
    fromState,
    toState,
    evidenceHashes,
  };
}

function candidateManifest(reproducedEventHash) {
  return {
    schemaVersion: 1,
    kind: 'candidate-manifest',
    id: 'candidate-manifest-001',
    producer: { name: 'shadow-controller', runId: 'controller-run-001', role: 'controller' },
    rootBindings: {
      controllerRoot: controllerRoot(),
      baselineRoot: {
        kind: 'git-worktree',
        realpathHash: OTHER_SHA,
        writableBy: 'none',
        gitCommit: COMMIT,
        gitTree: TREE,
      },
      candidateRoot: {
        kind: 'git-worktree',
        realpathHash: THIRD_SHA,
        writableBy: 'none',
        gitCommit: COMMIT,
        gitTree: '3'.repeat(40),
      },
    },
    classification: 'skill-gap',
    rootCause: 'The reproduced case demonstrates a skill guidance gap.',
    reproducedEventHash,
    baseCommit: COMMIT,
    baseTree: TREE,
    corpusHash: OTHER_SHA,
    evaluatorHash: THIRD_SHA,
    candidateTree: '3'.repeat(40),
    changedFiles: ['.agents/skills/blog-write/SKILL.md'],
    skillFiles: FROZEN_SKILL_PATHS.map((filePath, index) => ({
      path: filePath,
      sha256: `${((index % 9) + 1)}`.repeat(64),
    })),
  };
}

function evaluationSummary(candidateHash) {
  return {
    schemaVersion: 1,
    kind: 'shadow-evaluation-summary',
    status: 'verified',
    pairs: 2,
    arms: 4,
    auditorRunId: 'audit-run-001',
    candidateHash,
    corpusHash: OTHER_SHA,
    evaluatorHash: THIRD_SHA,
    fixedRunsComplete: true,
    failedHardAssertions: 0,
    materialRegressions: 0,
    currentHashesVerified: true,
    mappingSealed: true,
    independentAuditPassed: true,
    executionReceiptHashes: [
      '4'.repeat(64),
      '5'.repeat(64),
      'b'.repeat(64),
      'c'.repeat(64),
    ],
    pairwiseReviewHashes: ['6'.repeat(64), 'a'.repeat(64)],
    independentAuditHash: '7'.repeat(64),
    displayedDiffHash: '8'.repeat(64),
  };
}

function approvalChallenge(summary) {
  return {
    schemaVersion: 1,
    kind: 'approval-challenge',
    id: 'approval-challenge-001',
    producer: { name: 'shadow-controller', runId: 'controller-run-001', role: 'controller' },
    rootBindings: {
      controllerRoot: controllerRoot(),
      approvalEvidenceRoot: {
        kind: 'external-approval-store',
        realpathHash: 'd'.repeat(64),
        writableBy: 'approval-ingress',
      },
    },
    candidateHash: summary.candidateHash,
    corpusHash: summary.corpusHash,
    executionReceiptHashes: summary.executionReceiptHashes,
    pairwiseReviewHashes: summary.pairwiseReviewHashes,
    independentAuditHash: summary.independentAuditHash,
    displayedDiffHash: summary.displayedDiffHash,
    nonceHash: '9'.repeat(64),
    issuedAt: '2026-08-28T01:00:00Z',
    state: 'issued',
  };
}

function approvalAndTicket(challenge) {
  const challengeHash = contractHash('approval-challenge', challenge);
  const userRoleEvent = {
    schemaVersion: 1,
    kind: 'user-role-task-event',
    actorRole: 'user',
    action: 'approve',
    occurredAt: '2026-08-28T01:01:00Z',
    approvalChallengeHash: challengeHash,
    candidateHash: challenge.candidateHash,
    corpusHash: challenge.corpusHash,
    displayedDiffHash: challenge.displayedDiffHash,
    nonceHash: challenge.nonceHash,
    approvalEvidenceRoot: challenge.rootBindings.approvalEvidenceRoot,
  };
  const approval = {
    schemaVersion: 1,
    kind: 'owner-approval',
    id: 'owner-approval-001',
    producer: { name: 'trusted-host', runId: 'approval-run-001', role: 'approval-ingress' },
    rootBindings: challenge.rootBindings,
    candidateHash: challenge.candidateHash,
    corpusHash: challenge.corpusHash,
    executionReceiptHashes: challenge.executionReceiptHashes,
    pairwiseReviewHashes: challenge.pairwiseReviewHashes,
    independentAuditHash: challenge.independentAuditHash,
    approvalChallengeHash: challengeHash,
    nonceHash: challenge.nonceHash,
    userRoleEventHash: contentHash(userRoleEvent),
    displayedDiffHash: challenge.displayedDiffHash,
    approvedAt: '2026-08-28T01:01:00Z',
    approved: true,
  };
  const ticket = {
    schemaVersion: 1,
    kind: 'promotion-ticket',
    id: 'promotion-ticket-001',
    producer: { name: 'shadow-controller', runId: 'controller-run-001', role: 'controller' },
    rootBindings: { controllerRoot: controllerRoot() },
    candidateHash: challenge.candidateHash,
    corpusHash: challenge.corpusHash,
    ownerApprovalHash: contractHash('owner-approval', approval),
    destinationManifestHash: 'f'.repeat(64),
    allowedPaths: ['.agents/skills/blog-write/SKILL.md'],
  };
  return [approval, userRoleEvent, ticket];
}

function shadowPair(caseId, pairIndex, suffix, artifacts) {
  const expected = {
    candidateHash: SHA,
    corpusHash: OTHER_SHA,
    evaluatorHash: THIRD_SHA,
    caseId,
    pairIndex,
    modelId: 'gpt-5.6-sol-2026-08-01',
    runtimeVersion: 'codex-runtime-1.0.0',
    argumentVectorHash: 'f'.repeat(64),
    systemPromptHash: '1'.repeat(64),
    developerPromptHash: '2'.repeat(64),
    toolCatalogHash: '3'.repeat(64),
    environmentHash: '4'.repeat(64),
    loadedSkillHashes: {
      baseline: [{ path: '.agents/skills/blog-write/SKILL.md', sha256: '5'.repeat(64) }],
      candidate: [{ path: '.agents/skills/blog-write/SKILL.md', sha256: '6'.repeat(64) }],
    },
  };
  const arms = ['baseline', 'candidate'].map((role, index) => {
    const armId = `opaque-${suffix}-${role}`;
    const artifactLocator = `${armId}.bin`;
    const bytes = Buffer.from(`${suffix}-${role}-output`);
    artifacts.set(artifactLocator, bytes);
    return {
      receipt: {
        schemaVersion: 1,
        kind: 'execution-receipt',
        id: `execution-${suffix}-${role}`,
        producer: {
          name: 'trusted-host',
          runId: `generation-${suffix}-${role}`,
          role: 'host-adapter',
        },
        rootBindings: {
          controllerRoot: controllerRoot(),
          baselineRoot: {
            kind: 'git-worktree',
            realpathHash: OTHER_SHA,
            writableBy: 'none',
            gitCommit: COMMIT,
            gitTree: TREE,
          },
          candidateRoot: {
            kind: 'git-worktree',
            realpathHash: THIRD_SHA,
            writableBy: 'none',
            gitCommit: COMMIT,
            gitTree: '3'.repeat(40),
          },
          privateStoreRoot: {
            kind: 'external-private-store',
            realpathHash: 'd'.repeat(64),
            writableBy: 'host-adapter',
          },
        },
        candidateHash: SHA,
        corpusHash: OTHER_SHA,
        evaluatorHash: THIRD_SHA,
        artifactManifestHash: 'e'.repeat(64),
        caseId,
        pairIndex,
        armRole: role,
        armId,
        modelId: expected.modelId,
        runtimeVersion: expected.runtimeVersion,
        argumentVectorHash: expected.argumentVectorHash,
        systemPromptHash: expected.systemPromptHash,
        developerPromptHash: expected.developerPromptHash,
        toolCatalogHash: expected.toolCatalogHash,
        environmentHash: expected.environmentHash,
        networkPolicy: 'inference-only',
        sandboxPolicy: 'read-only',
        isolatedProcess: true,
        loadedSkills: expected.loadedSkillHashes[role],
        artifactHashes: [createHash('sha256').update(bytes).digest('hex')],
      },
      hostAttestation: {
        source: 'trusted-host-adapter-v1',
        freshProcess: true,
        processNonceHash: `${index + 7}${suffix.length}`.repeat(32).slice(0, 64),
        modelIdentityImmutable: true,
        cachedResult: false,
        repositoryWriteProbe: 'denied',
        reportWriteProbe: 'denied',
        toolProbe: 'denied',
        networkProbe: 'inference-only',
        outputChannel: 'host-owned-private-store',
      },
      artifactLocator,
    };
  });
  return {
    expected,
    arms,
    blindCommitment: {
      sealed: true,
      mappingExposed: false,
      mappingHash: '9'.repeat(64),
      seedCommitmentHash: '0'.repeat(64),
    },
  };
}

function evaluationRequest(pairs) {
  return {
    deterministicResult: {
      status: 'pass',
      failedAssertions: 0,
      cases: 1,
      corpusHash: OTHER_SHA,
      evaluatorHash: THIRD_SHA,
    },
    shadowExecutions: pairs,
    auditBoundary: {
      auditorRunId: 'audit-run-001',
      generationRunIds: pairs.flatMap((pair) => pair.arms.map((arm) => arm.receipt.producer.runId)),
      reviewerRunIds: ['review-run-001'],
      auditorSkillTreeHash: SHA,
      expectedAuditorSkillTreeHash: SHA,
      verdictSource: 'independent-auditor',
      verdict: 'pass',
      writePolicy: 'none',
      sealed: true,
    },
  };
}

test('exposes only the seven bounded controller commands', () => {
  assert.deepEqual(CONTROLLER_COMMANDS, [
    'capture',
    'evaluate',
    'promotion-check',
    'record-promotion',
    'record-monitor',
    'record-rollback',
    'reconcile',
  ]);
  assert.throws(
    () => runControllerCommand('sync', {}),
    (error) => error instanceof SkillLearningControllerError && error.code === 'UNKNOWN_COMMAND',
  );
});

test('capture emits a validated triage event and cannot import approval fields', () => {
  const event = runControllerCommand('capture', {
    id: 'learning-event-001',
    classification: 'skill-gap',
    evidenceHashes: [SHA],
    auditVerdict: 'PASS',
    ...eventContext(),
  });
  assert.equal(event.kind, 'learning-event');
  assert.equal(event.toState, 'triaged');
  assert.equal(event.approved, undefined);

  assert.throws(
    () =>
      runControllerCommand('capture', {
        id: 'learning-event-002',
        classification: 'skill-gap',
        evidenceHashes: [SHA],
        approved: true,
        ...eventContext(),
      }),
    SkillLearningControllerError,
  );
});

test('promotion-check refuses caller booleans and direct approval objects', () => {
  assert.throws(
    () =>
      runControllerCommand('promotion-check', {
        action: 'challenge',
        challenge: { gate: { targetFixReproduced: true } },
      }),
    (error) =>
      error instanceof SkillLearningControllerError &&
      error.code === 'TRUSTED_PROMOTION_EVIDENCE_MISSING',
  );

  assert.throws(
    () =>
      runControllerCommand(
        'promotion-check',
        {
          action: 'ticket',
          bundle: {},
          ticket: { approval: {}, userRoleEvent: {} },
        },
        {
          resolveEvidence: () => undefined,
          resolveArtifactBytes: () => undefined,
          resolveTrustedApproval: () => undefined,
        },
      ),
    (error) =>
      error instanceof SkillLearningControllerError &&
      error.code === 'DIRECT_APPROVAL_OBJECT_FORBIDDEN',
  );
});

test('evaluate requires exactly two unique fixed pairs per case with one immutable evidence identity', () => {
  const artifacts = new Map();
  const pairZero = shadowPair('case-001', 0, 'pair-zero', artifacts);
  const pairOne = shadowPair('case-001', 1, 'pair-one', artifacts);
  const options = {
    resolveArtifactBytes: (locator) => artifacts.get(locator),
    evaluateArtifacts: (request) => {
      const executionReceiptHashes = request.shadowExecutions.flatMap((pair) =>
        pair.arms.map((arm) => contractHash('execution-receipt', arm.receipt)),
      );
      const pairwiseReviewHashes = ['7'.repeat(64), '8'.repeat(64)];
      const independentAudit = {
        schemaVersion: 1,
        kind: 'independent-audit',
        id: 'independent-audit-001',
        producer: { name: 'frozen-auditor', runId: 'audit-run-001', role: 'auditor' },
        rootBindings: {
          controllerRoot: controllerRoot(),
          privateStoreRoot: {
            kind: 'external-private-store',
            realpathHash: 'd'.repeat(64),
            writableBy: 'host-adapter',
          },
          reportsRoot: {
            kind: 'repository-directory',
            realpathHash: 'e'.repeat(64),
            writableBy: 'controller',
          },
        },
        candidateHash: SHA,
        corpusHash: OTHER_SHA,
        executionReceiptHashes,
        pairwiseReviewHashes,
        auditorSkillTreeHash: SHA,
        auditorRunId: 'audit-run-001',
        generationRunIds: request.auditBoundary.generationRunIds,
        opaqueInputHash: 'a'.repeat(64),
        verdict: 'pass',
        writePolicy: 'none',
        sealedHash: 'f'.repeat(64),
      };
      return {
        failedHardAssertions: 0,
        materialRegressions: 0,
        executionReceiptHashes,
        pairwiseReviewHashes,
        independentAudit,
        independentAuditHash: contractHash('independent-audit', independentAudit),
        displayedDiffHash: '0'.repeat(64),
      };
    },
    verifyCurrentHashes: () => true,
  };

  const result = runControllerCommand('evaluate', evaluationRequest([pairZero, pairOne]), options);
  assert.equal(result.fixedRunsComplete, true);
  assert.equal(result.pairs, 2);

  const challengeRequest = {
    action: 'challenge',
    evaluationSummaryHash: contentHash(result),
    challenge: {
      id: 'approval-challenge-001',
      producer: { name: 'shadow-controller', runId: 'controller-run-001', role: 'controller' },
      rootBindings: {
        controllerRoot: controllerRoot(),
        approvalEvidenceRoot: {
          kind: 'external-approval-store',
          realpathHash: 'd'.repeat(64),
          writableBy: 'approval-ingress',
        },
      },
      candidateHash: result.candidateHash,
      corpusHash: result.corpusHash,
      executionReceiptHashes: result.executionReceiptHashes,
      pairwiseReviewHashes: result.pairwiseReviewHashes,
      independentAuditHash: result.independentAuditHash,
      displayedDiffHash: result.displayedDiffHash,
      nonceBytes: Buffer.from('trusted one-time nonce'),
      issuedAt: '2026-08-28T01:00:00Z',
    },
  };
  assert.equal(
    runControllerCommand('promotion-check', challengeRequest, {
      resolveEvaluationSummary: () => result,
    }).state,
    'issued',
  );
  assert.throws(
    () =>
      runControllerCommand(
        'promotion-check',
        {
          ...challengeRequest,
          challenge: { ...challengeRequest.challenge, displayedDiffHash: 'f'.repeat(64) },
        },
        { resolveEvaluationSummary: () => result },
      ),
    (error) =>
      error instanceof SkillLearningControllerError && error.code === 'EVALUATION_SUMMARY_BLOCKED',
  );

  const duplicate = shadowPair('case-001', 0, 'pair-duplicate', artifacts);
  assert.throws(
    () => runControllerCommand('evaluate', evaluationRequest([pairZero, duplicate]), options),
    (error) =>
      error instanceof SkillLearningControllerError && error.code === 'FIXED_RUN_SET_INVALID',
  );

  const drifted = structuredClone(pairOne);
  drifted.expected.candidateHash = OTHER_SHA;
  for (const arm of drifted.arms) arm.receipt.candidateHash = OTHER_SHA;
  assert.throws(
    () => runControllerCommand('evaluate', evaluationRequest([pairZero, drifted]), options),
    (error) =>
      error instanceof SkillLearningControllerError && error.code === 'EVALUATION_IDENTITY_DRIFT',
  );
});

test('record-promotion accepts only an applied receipt and advances exactly one state', () => {
  const previous = lifecycleEvent('event-approved', 'proposed', 'approved');
  const appliedReceipt = promotionReceipt('applied');
  const evidence = new Map([
    [contractHash('learning-event', previous), previous],
    [contractHash('promotion-receipt', appliedReceipt), appliedReceipt],
  ]);
  const event = runControllerCommand(
    'record-promotion',
    {
      id: 'learning-event-promoted',
      classification: 'skill-gap',
      promotionReceiptHash: contractHash('promotion-receipt', appliedReceipt),
      previousEventHash: contractHash('learning-event', previous),
      ...eventContext(),
    },
    {
      resolveEvidence: (hash) => evidence.get(hash),
    },
  );
  assert.equal(event.fromState, 'approved');
  assert.equal(event.toState, 'promoted');

  assert.throws(
    () =>
      runControllerCommand('record-promotion', {
        id: 'learning-event-direct-receipt',
        classification: 'skill-gap',
        receipt: appliedReceipt,
        previousEventHash: contractHash('learning-event', previous),
        ...eventContext(),
      }),
    (error) =>
      error instanceof SkillLearningControllerError && error.code === 'DIRECT_RECEIPT_FORBIDDEN',
  );

  for (const status of ['blocked', 'rolled-back']) {
    const receipt = promotionReceipt(status);
    evidence.set(contractHash('promotion-receipt', receipt), receipt);
    assert.throws(
      () =>
        runControllerCommand(
          'record-promotion',
          {
            id: `learning-event-${status}`,
            classification: 'skill-gap',
            promotionReceiptHash: contractHash('promotion-receipt', receipt),
            previousEventHash: contractHash('learning-event', previous),
            ...eventContext(),
          },
          { resolveEvidence: (hash) => evidence.get(hash) },
        ),
      SkillLearningControllerError,
    );
  }

  const unlinkedPrevious = lifecycleEvent('event-approved-unlinked', 'proposed', 'approved', [
    OTHER_SHA,
  ]);
  evidence.set(contractHash('learning-event', unlinkedPrevious), unlinkedPrevious);
  assert.throws(
    () =>
      runControllerCommand(
        'record-promotion',
        {
          id: 'learning-event-unlinked-ticket',
          classification: 'skill-gap',
          promotionReceiptHash: contractHash('promotion-receipt', appliedReceipt),
          previousEventHash: contractHash('learning-event', unlinkedPrevious),
          ...eventContext(),
        },
        { resolveEvidence: (hash) => evidence.get(hash) },
      ),
    (error) =>
      error instanceof SkillLearningControllerError &&
      error.code === 'PROMOTION_TICKET_LINK_MISSING',
  );

  const crossRootReceipt = structuredClone(appliedReceipt);
  crossRootReceipt.id = 'promotion-receipt-cross-root';
  crossRootReceipt.rootBindings.controllerRoot.realpathHash = 'f'.repeat(64);
  const crossRootHash = contractHash('promotion-receipt', crossRootReceipt);
  evidence.set(crossRootHash, crossRootReceipt);
  assert.throws(
    () =>
      runControllerCommand(
        'record-promotion',
        {
          id: 'learning-event-cross-root-promotion',
          classification: 'skill-gap',
          promotionReceiptHash: crossRootHash,
          previousEventHash: contractHash('learning-event', previous),
          ...eventContext(),
        },
        { resolveEvidence: (hash) => evidence.get(hash) },
      ),
    (error) =>
      error instanceof SkillLearningControllerError && error.code === 'PROMOTION_ROOT_MISMATCH',
  );
});

test('record-monitor closes the lifecycle only after three unique passing eligible runs', () => {
  const ticket = monitoringTicket();
  const ticketHash = contractHash('promotion-ticket', ticket);
  const receipt = promotionReceipt('applied', ticketHash);
  const receiptHash = contractHash('promotion-receipt', receipt);
  const approved = lifecycleEvent('event-approved-monitoring', 'proposed', 'approved', [
    SHA,
    ticketHash,
  ]);
  const approvedHash = contractHash('learning-event', approved);
  const previous = lifecycleEvent('event-promoted', 'approved', 'promoted', [
    approvedHash,
    receiptHash,
  ]);
  const evidence = new Map([
    [ticketHash, ticket],
    [approvedHash, approved],
    [contractHash('learning-event', previous), previous],
    [receiptHash, receipt],
  ]);
  const hashesFor = (events) =>
    events.map((item) => {
      const hash = contractHash('monitoring-event', item);
      evidence.set(hash, item);
      return hash;
    });
  const monitoringFor = (runNumber, outcome = 'pass') => {
    const artifact = artifactManifest(`monitoring-${runNumber}`);
    const artifactHash = contractHash('artifact-manifest', artifact);
    const executionArtifacts = new Map();
    const execution = shadowPair(
      `monitoring-case-${runNumber}`,
      runNumber,
      `monitoring-${runNumber}`,
      executionArtifacts,
    ).arms[1].receipt;
    execution.artifactManifestHash = artifactHash;
    const executionHash = contractHash('execution-receipt', execution);
    const articleRun = articleProductionRun(
      runNumber,
      receiptHash,
      executionHash,
      artifactHash,
      outcome,
    );
    const articleRunHash = contentHash(articleRun);
    const eligible = eligibleMonitoringRun(
      runNumber,
      receiptHash,
      articleRunHash,
      executionHash,
      artifactHash,
      outcome,
    );
    const eligibleHash = contentHash(eligible);
    evidence.set(artifactHash, artifact);
    evidence.set(executionHash, execution);
    evidence.set(articleRunHash, articleRun);
    evidence.set(eligibleHash, eligible);
    return monitoringEvent(runNumber, outcome, receiptHash, eligibleHash, [
      articleRunHash,
      executionHash,
      artifactHash,
    ]);
  };
  const event = runControllerCommand(
    'record-monitor',
    {
      id: 'learning-event-monitored',
      classification: 'skill-gap',
      monitoringEventHashes: hashesFor([
        monitoringFor(1),
        monitoringFor(2),
        monitoringFor(3),
      ]),
      previousEventHash: contractHash('learning-event', previous),
      ...eventContext(),
    },
    {
      resolveEvidence: (hash) => evidence.get(hash),
      verifyCurrentPromotedTree: (resolvedReceipt, promotedTree) =>
        contractHash('promotion-receipt', resolvedReceipt) === receiptHash && promotedTree === TREE,
      verifyConsecutiveArticleRuns: ({ articleRuns }) => articleRuns.length === 3,
    },
  );
  assert.equal(event.fromState, 'promoted');
  assert.equal(event.toState, 'monitored');

  for (const events of [
    [monitoringFor(1), monitoringFor(2)],
    [
      monitoringFor(1),
      monitoringFor(1),
      monitoringFor(3),
    ],
    [
      monitoringFor(1),
      monitoringFor(2, 'regression'),
      monitoringFor(3),
    ],
  ]) {
    assert.throws(
      () =>
        runControllerCommand(
          'record-monitor',
          {
            id: 'learning-event-incomplete-monitoring',
            classification: 'skill-gap',
            monitoringEventHashes: hashesFor(events),
            previousEventHash: contractHash('learning-event', previous),
            ...eventContext(),
          },
          {
            resolveEvidence: (hash) => evidence.get(hash),
            verifyCurrentPromotedTree: () => true,
            verifyConsecutiveArticleRuns: () => true,
          },
        ),
      SkillLearningControllerError,
    );
  }

  const unlinkedPrevious = lifecycleEvent('event-promoted-unlinked', 'approved', 'promoted');
  evidence.set(contractHash('learning-event', unlinkedPrevious), unlinkedPrevious);
  const validMonitoringHashes = hashesFor([
    monitoringFor(1),
    monitoringFor(2),
    monitoringFor(3),
  ]);
  assert.throws(
    () =>
      runControllerCommand(
        'record-monitor',
        {
          id: 'learning-event-unlinked-monitoring',
          classification: 'skill-gap',
          monitoringEventHashes: validMonitoringHashes,
          previousEventHash: contractHash('learning-event', unlinkedPrevious),
          ...eventContext(),
        },
        {
          resolveEvidence: (hash) => evidence.get(hash),
          verifyCurrentPromotedTree: () => true,
          verifyConsecutiveArticleRuns: () => true,
        },
      ),
    (error) =>
      error instanceof SkillLearningControllerError &&
      error.code === 'MONITORING_PROMOTION_LINK_MISSING',
  );

  assert.throws(
    () =>
      runControllerCommand(
        'record-monitor',
        {
          id: 'learning-event-stale-promoted-tree',
          classification: 'skill-gap',
          monitoringEventHashes: validMonitoringHashes,
          previousEventHash: contractHash('learning-event', previous),
          ...eventContext(),
        },
        {
          resolveEvidence: (hash) => evidence.get(hash),
          verifyCurrentPromotedTree: () => false,
          verifyConsecutiveArticleRuns: () => true,
        },
      ),
    (error) =>
      error instanceof SkillLearningControllerError &&
      error.code === 'MONITORING_PROMOTED_TREE_MISMATCH',
  );

  const crossRoot = monitoringFor(1);
  crossRoot.rootBindings.controllerRoot = {
    ...crossRoot.rootBindings.controllerRoot,
    realpathHash: 'f'.repeat(64),
  };
  assert.throws(
    () =>
      runControllerCommand(
        'record-monitor',
        {
          id: 'learning-event-cross-root-monitoring',
          classification: 'skill-gap',
          monitoringEventHashes: hashesFor([crossRoot, monitoringFor(2), monitoringFor(3)]),
          previousEventHash: contractHash('learning-event', previous),
          ...eventContext(),
        },
        {
          resolveEvidence: (hash) => evidence.get(hash),
          verifyCurrentPromotedTree: () => true,
          verifyConsecutiveArticleRuns: () => true,
        },
      ),
    (error) =>
      error instanceof SkillLearningControllerError && error.code === 'MONITORING_ROOT_MISMATCH',
  );

  const unresolvedRun = monitoringEvent(1, 'pass', receiptHash, 'e'.repeat(64));
  assert.throws(
    () =>
      runControllerCommand(
        'record-monitor',
        {
          id: 'learning-event-unresolved-run',
          classification: 'skill-gap',
          monitoringEventHashes: hashesFor([unresolvedRun, monitoringFor(2), monitoringFor(3)]),
          previousEventHash: contractHash('learning-event', previous),
          ...eventContext(),
        },
        {
          resolveEvidence: (hash) => evidence.get(hash),
          verifyCurrentPromotedTree: () => true,
          verifyConsecutiveArticleRuns: () => true,
        },
      ),
    (error) =>
      error instanceof SkillLearningControllerError &&
      error.code === 'MONITORING_ELIGIBLE_RUN_INVALID',
  );

  const repeatedExecution = [monitoringFor(1), monitoringFor(2), monitoringFor(3)];
  const firstEligible = evidence.get(repeatedExecution[0].eligibleRunHash);
  const secondEligible = structuredClone(evidence.get(repeatedExecution[1].eligibleRunHash));
  secondEligible.executionReceiptHash = firstEligible.executionReceiptHash;
  secondEligible.artifactManifestHash = firstEligible.artifactManifestHash;
  const repeatedEligibleHash = contentHash(secondEligible);
  evidence.set(repeatedEligibleHash, secondEligible);
  repeatedExecution[1].eligibleRunHash = repeatedEligibleHash;
  repeatedExecution[1].evidenceHashes = [
    repeatedEligibleHash,
    firstEligible.executionReceiptHash,
    firstEligible.artifactManifestHash,
  ];
  assert.throws(
    () =>
      runControllerCommand(
        'record-monitor',
        {
          id: 'learning-event-repeated-execution',
          classification: 'skill-gap',
          monitoringEventHashes: hashesFor(repeatedExecution),
          previousEventHash: contractHash('learning-event', previous),
          ...eventContext(),
        },
        {
          resolveEvidence: (hash) => evidence.get(hash),
          verifyCurrentPromotedTree: () => true,
          verifyConsecutiveArticleRuns: () => true,
        },
      ),
    (error) =>
      error instanceof SkillLearningControllerError &&
      error.code === 'MONITORING_ELIGIBLE_RUN_INVALID',
  );

  assert.throws(
    () =>
      runControllerCommand(
        'record-monitor',
        {
          id: 'learning-event-unverified-consecutiveness',
          classification: 'skill-gap',
          monitoringEventHashes: validMonitoringHashes,
          previousEventHash: contractHash('learning-event', previous),
          ...eventContext(),
        },
        {
          resolveEvidence: (hash) => evidence.get(hash),
          verifyCurrentPromotedTree: () => true,
        },
      ),
    (error) =>
      error instanceof SkillLearningControllerError &&
      error.code === 'MONITORING_CONSECUTIVENESS_UNVERIFIED',
  );
});

test('record-rollback records terminal evidence without pretending promotion succeeded', () => {
  const receipt = promotionReceipt('rolled-back');
  const receiptHash = contractHash('promotion-receipt', receipt);
  const result = runControllerCommand(
    'record-rollback',
    { promotionReceiptHash: receiptHash },
    { resolveEvidence: (hash) => (hash === receiptHash ? receipt : undefined) },
  );
  assert.deepEqual(result, {
    kind: 'rollback-record',
    status: 'rolled-back',
    promotionReceiptHash: result.promotionReceiptHash,
  });
  assert.match(result.promotionReceiptHash, /^[a-f0-9]{64}$/);
});

test('reconcile validates the exact lifecycle chain and blocks skips or duplicate transitions', () => {
  const events = [lifecycleEvent('event-triaged', 'observed', 'triaged')];
  for (const [id, fromState, toState] of [
    ['event-reproduced', 'triaged', 'reproduced'],
    ['event-candidate', 'reproduced', 'candidate'],
    ['event-evaluated', 'candidate', 'evaluated'],
  ]) {
    events.push(
      lifecycleEvent(id, fromState, toState, [
        contractHash('learning-event', events[events.length - 1]),
      ]),
    );
  }
  assert.deepEqual(reconcileLifecycleRecords(events), {
    status: 'consistent',
    currentState: 'evaluated',
    transitions: 4,
  });
  assert.throws(
    () => reconcileLifecycleRecords([events[0], events[2]]),
    (error) => error instanceof SkillLearningControllerError && error.code === 'LIFECYCLE_GAP',
  );
  assert.throws(
    () => reconcileLifecycleRecords([...events, events[3]]),
    SkillLearningControllerError,
  );
});

test('reconcile advance rejects kind-only evidence that does not satisfy frozen contracts', () => {
  const previous = lifecycleEvent('event-reproduced', 'triaged', 'reproduced');
  const previousHash = contractHash('learning-event', previous);
  const forged = { kind: 'candidate-manifest', status: 'validated' };
  const forgedHash = contentHash(forged);
  assert.throws(
    () =>
      runControllerCommand(
        'reconcile',
        {
          action: 'advance',
          id: 'event-candidate',
          classification: 'skill-gap',
          previousEventHash: previousHash,
          toState: 'candidate',
          evidenceHashes: [previousHash, forgedHash],
          ...eventContext(),
        },
        { resolveEvidence: (hash) => (hash === previousHash ? previous : forged) },
      ),
    (error) =>
      error instanceof SkillLearningControllerError &&
      error.code === 'ADVANCE_EVIDENCE_INVALID',
  );
});

test('reconcile advance rejects reproduction evidence reused across triaged events', () => {
  const previous = lifecycleEvent('event-triaged-new', 'observed', 'triaged');
  const previousHash = contractHash('learning-event', previous);
  const [proof, replay, artifact] = reproductionProof('f'.repeat(64));
  const proofHash = contentHash(proof);
  const replayHash = contentHash(replay);
  const artifactHash = contractHash('artifact-manifest', artifact);
  const evidence = new Map([
    [previousHash, previous],
    [proofHash, proof],
    [replayHash, replay],
    [artifactHash, artifact],
  ]);
  assert.throws(
    () =>
      runControllerCommand(
        'reconcile',
        {
          action: 'advance',
          id: 'event-reproduced-reused-proof',
          classification: 'skill-gap',
          previousEventHash: previousHash,
          toState: 'reproduced',
          evidenceHashes: [previousHash, proofHash, replayHash, artifactHash],
          ...eventContext(),
        },
        { resolveEvidence: (hash) => evidence.get(hash) },
      ),
    (error) =>
      error instanceof SkillLearningControllerError &&
      error.code === 'ADVANCE_EVIDENCE_INVALID',
  );
});

test('reconcile advance requires resolved evaluator and test-command evidence', () => {
  const previous = lifecycleEvent('event-triaged-evaluator', 'observed', 'triaged');
  const previousHash = contractHash('learning-event', previous);
  const proofs = reproductionProof(previousHash);
  const evidence = new Map([[previousHash, previous]]);
  for (const proof of proofs.slice(0, 3)) evidence.set(contentHash(proof), proof);
  assert.throws(
    () =>
      runControllerCommand(
        'reconcile',
        {
          action: 'advance',
          id: 'event-reproduced-missing-evaluator',
          classification: 'skill-gap',
          previousEventHash: previousHash,
          toState: 'reproduced',
          evidenceHashes: [previousHash, ...proofs.map((proof) => contentHash(proof))],
          ...eventContext(),
        },
        { resolveEvidence: (hash) => evidence.get(hash) },
      ),
    (error) =>
      error instanceof SkillLearningControllerError &&
      error.code === 'ADVANCE_EVIDENCE_UNRESOLVED',
  );
});

test('reconcile advance applies frozen tool-bug candidate eligibility', () => {
  const previous = {
    ...lifecycleEvent('event-tool-bug-reproduced', 'triaged', 'reproduced'),
    classification: 'tool-bug',
  };
  const previousHash = contractHash('learning-event', previous);
  const candidate = {
    ...candidateManifest(previousHash),
    id: 'candidate-manifest-tool-bug',
    classification: 'tool-bug',
  };
  const candidateHash = contractHash('candidate-manifest', candidate);
  const evidence = new Map([
    [previousHash, previous],
    [candidateHash, candidate],
  ]);
  assert.throws(
    () =>
      runControllerCommand(
        'reconcile',
        {
          action: 'advance',
          id: 'event-tool-bug-candidate',
          classification: 'tool-bug',
          previousEventHash: previousHash,
          toState: 'candidate',
          evidenceHashes: [previousHash, candidateHash],
          toolBugTested: true,
          ...eventContext(),
        },
        { resolveEvidence: (hash) => evidence.get(hash) },
      ),
    (error) =>
      error instanceof SkillLearningControllerError && error.code === 'ADVANCE_EVIDENCE_INVALID',
  );
});

test('reconcile advance validates and cross-links every gated lifecycle step through approved', () => {
  let previous = lifecycleEvent('event-triaged', 'observed', 'triaged');
  const evidence = new Map([[contractHash('learning-event', previous), previous]]);
  const steps = [];

  const triagedHash = contractHash('learning-event', previous);
  steps.push(['reproduced', reproductionProof(triagedHash)]);
  const reproducedHash = contractHash('learning-event', lifecycleEvent(
    'event-reproduced',
    'triaged',
    'reproduced',
    [contractHash('learning-event', previous), ...steps[0][1].map((item) => contentHash(item))],
  ));
  const candidate = candidateManifest(reproducedHash);
  steps.push(['candidate', [candidate]]);
  const candidateHash = contractHash('candidate-manifest', candidate);
  const summary = evaluationSummary(candidateHash);
  steps.push(['evaluated', [summary]]);
  const challenge = approvalChallenge(summary);
  steps.push(['proposed', [challenge]]);
  steps.push(['approved', approvalAndTicket(challenge)]);

  for (const [toState, proofs] of steps) {
    const previousHash = contractHash('learning-event', previous);
    const proofHashes = proofs.map((proof) => {
      const hash = contentHash(proof);
      evidence.set(hash, proof);
      return hash;
    });
    const advanceRequest = {
      action: 'advance',
      id: `event-${toState}`,
      classification: 'skill-gap',
      previousEventHash: previousHash,
      toState,
      evidenceHashes: [previousHash, ...proofHashes],
      ...eventContext(),
    };
    if (toState === 'approved') {
      assert.throws(
        () =>
          runControllerCommand('reconcile', advanceRequest, {
            resolveEvidence: (hash) => evidence.get(hash),
          }),
        (error) =>
          error instanceof SkillLearningControllerError &&
          error.code === 'ADVANCE_EVIDENCE_INVALID',
      );
    }
    const next = runControllerCommand(
      'reconcile',
      advanceRequest,
      {
        resolveEvidence: (hash) => evidence.get(hash),
        verifyApprovalConsumption: (binding) => {
          const ticket = evidence.get(binding.ticketHash);
          return (
            ticket?.kind === 'promotion-ticket' &&
            ticket.ownerApprovalHash === binding.ownerApprovalHash
          );
        },
      },
    );
    assert.equal(next.fromState, previous.toState);
    assert.equal(next.toState, toState);
    evidence.set(contractHash('learning-event', next), next);
    previous = next;
  }
});
