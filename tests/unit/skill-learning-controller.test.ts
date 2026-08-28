import { createHash } from 'node:crypto';
import {
  mkdtempSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  statSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

import {
  FROZEN_SKILL_PATHS,
  contentHash as contractContentHash,
} from '../../scripts/lib/skill-learning-contract.mjs';

import {
  AppendOnlyEvidenceStore,
  SkillLearningControllerError,
  captureObservation,
  issueApprovalChallenge,
  issuePromotionTicketFromApproval,
  reconcileEvidenceStore,
  secureExternalRoot,
  verifyIndependentAuditBoundary,
  verifyShadowExecution,
} from '../../scripts/lib/skill-learning-controller.mjs';

const SHA = 'a'.repeat(64);
const OTHER_SHA = 'b'.repeat(64);
const THIRD_SHA = 'c'.repeat(64);
const COMMIT = '1'.repeat(40);
const TREE = '2'.repeat(40);
const createdRoots: string[] = [];

function tempRoot(label: string) {
  const root = mkdtempSync(path.join(tmpdir(), `skill-learning-${label}-`));
  createdRoots.push(root);
  return root;
}

function hashBytes(value: string) {
  return createHash('sha256').update(value).digest('hex');
}

function rootBindings() {
  return {
    controllerRoot: {
      kind: 'git-worktree',
      realpathHash: SHA,
      writableBy: 'controller',
      gitCommit: COMMIT,
      gitTree: TREE,
    },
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
  };
}

function approvalRoots() {
  return {
    controllerRoot: rootBindings().controllerRoot,
    approvalEvidenceRoot: {
      kind: 'external-approval-store',
      realpathHash: 'e'.repeat(64),
      writableBy: 'approval-ingress',
    },
  };
}

function evaluatedCandidate() {
  return {
    schemaVersion: 1,
    kind: 'candidate-manifest',
    id: 'candidate-manifest-001',
    producer: { name: 'shadow-controller', runId: 'candidate-run-001', role: 'controller' },
    rootBindings: {
      controllerRoot: rootBindings().controllerRoot,
      baselineRoot: rootBindings().baselineRoot,
      candidateRoot: rootBindings().candidateRoot,
    },
    classification: 'skill-gap',
    rootCause: 'The reproduced readability failure belongs to the skill instructions.',
    reproducedEventHash: SHA,
    baseCommit: COMMIT,
    baseTree: TREE,
    corpusHash: OTHER_SHA,
    evaluatorHash: THIRD_SHA,
    candidateTree: '3'.repeat(40),
    changedFiles: ['.agents/skills/blog-write/SKILL.md'],
    skillFiles: FROZEN_SKILL_PATHS.map((skillPath) => ({
      path: skillPath,
      sha256: skillPath === '.agents/skills/blog-write/SKILL.md' ? '6'.repeat(64) : '5'.repeat(64),
    })),
  };
}

function eligiblePromotionGate() {
  return {
    targetFixReproduced: true,
    corpusImmutable: true,
    evaluatorImmutable: true,
    fixedRunsComplete: true,
    zeroMaterialRegressions: true,
    independentAuditPassed: true,
    candidateDiffAllowlisted: true,
    currentHashesVerified: true,
    mappingSealed: true,
  };
}

function executionArm({
  role,
  armId,
  runId,
  artifactBytes,
  processNonceHash,
}: {
  role: 'baseline' | 'candidate';
  armId: string;
  runId: string;
  artifactBytes: string;
  processNonceHash: string;
}) {
  const artifactHash = hashBytes(artifactBytes);
  return {
    receipt: {
      schemaVersion: 1,
      kind: 'execution-receipt',
      id: `execution-${armId}`,
      producer: { name: 'trusted-host', runId, role: 'host-adapter' },
      rootBindings: rootBindings(),
      candidateHash: SHA,
      corpusHash: OTHER_SHA,
      evaluatorHash: THIRD_SHA,
      artifactManifestHash: 'e'.repeat(64),
      caseId: 'case-001',
      pairIndex: 0,
      armRole: role,
      armId,
      modelId: 'gpt-5.6-sol-2026-08-01',
      runtimeVersion: 'codex-runtime-1.0.0',
      argumentVectorHash: 'f'.repeat(64),
      systemPromptHash: '1'.repeat(64),
      developerPromptHash: '2'.repeat(64),
      toolCatalogHash: '3'.repeat(64),
      environmentHash: '4'.repeat(64),
      networkPolicy: 'inference-only',
      sandboxPolicy: 'read-only',
      isolatedProcess: true,
      loadedSkills: [
        {
          path: '.agents/skills/blog-write/SKILL.md',
          sha256: role === 'baseline' ? '5'.repeat(64) : '6'.repeat(64),
        },
      ],
      artifactHashes: [artifactHash],
    },
    hostAttestation: {
      source: 'trusted-host-adapter-v1',
      freshProcess: true,
      processNonceHash,
      modelIdentityImmutable: true,
      cachedResult: false,
      repositoryWriteProbe: 'denied',
      reportWriteProbe: 'denied',
      toolProbe: 'denied',
      networkProbe: 'inference-only',
      outputChannel: 'host-owned-private-store',
    },
    artifactLocator: `${armId}.bin`,
  };
}

function validShadowExecution() {
  const artifactBytes = new Map([
    ['opaque-arm-a.bin', Buffer.from('baseline output')],
    ['opaque-arm-b.bin', Buffer.from('candidate output')],
  ]);
  return {
    request: {
      expected: {
        candidateHash: SHA,
        corpusHash: OTHER_SHA,
        evaluatorHash: THIRD_SHA,
        caseId: 'case-001',
        pairIndex: 0,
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
      },
      arms: [
        executionArm({
          role: 'baseline',
          armId: 'opaque-arm-a',
          runId: 'generation-run-a',
          artifactBytes: 'baseline output',
          processNonceHash: '7'.repeat(64),
        }),
        executionArm({
          role: 'candidate',
          armId: 'opaque-arm-b',
          runId: 'generation-run-b',
          artifactBytes: 'candidate output',
          processNonceHash: '8'.repeat(64),
        }),
      ],
      blindCommitment: {
        sealed: true,
        mappingExposed: false,
        mappingHash: '9'.repeat(64),
        seedCommitmentHash: '0'.repeat(64),
      },
    },
    resolveArtifactBytes: (locator: string) => artifactBytes.get(locator),
  };
}

afterEach(async () => {
  const { rm } = await import('node:fs/promises');
  await Promise.all(
    createdRoots.splice(0).map((root) => rm(root, { recursive: true, force: true })),
  );
});

describe('external evidence roots', () => {
  it('provisions an external directory with private permissions and rejects worktree-local roots', () => {
    const parent = tempRoot('permissions');
    const externalRoot = path.join(parent, 'private-store');

    const binding = secureExternalRoot(externalRoot, {
      forbiddenRoots: [process.cwd()],
      provision: true,
    });

    expect(binding.path).toBe(realpathSync(externalRoot));
    expect(binding.mode).toBe(0o700);
    expect(binding.realpathHash).toMatch(/^[a-f0-9]{64}$/);
    expect(() =>
      secureExternalRoot(path.join(process.cwd(), '.skill-learning-private'), {
        forbiddenRoots: [process.cwd()],
        provision: true,
      }),
    ).toThrow(expect.objectContaining({ code: 'ROOT_INSIDE_FORBIDDEN_PATH' }));
  });

  it('rejects symlinked roots and permission drift instead of repairing them silently', () => {
    const parent = tempRoot('root-drift');
    const target = path.join(parent, 'target');
    const link = path.join(parent, 'link');
    mkdirSync(target, { mode: 0o700 });
    symlinkSync(target, link, 'dir');

    expect(() => secureExternalRoot(link, { forbiddenRoots: [], provision: false })).toThrow(
      expect.objectContaining({ code: 'ROOT_SYMLINK' }),
    );

    const permissive = path.join(parent, 'permissive');
    mkdirSync(permissive, { mode: 0o755 });
    expect(() => secureExternalRoot(permissive, { forbiddenRoots: [], provision: false })).toThrow(
      expect.objectContaining({ code: 'ROOT_PERMISSION_DRIFT' }),
    );
  });

  it('returns a canonical root path when an ancestor is symlinked', () => {
    const parent = tempRoot('ancestor-link');
    const target = path.join(parent, 'target');
    const link = path.join(parent, 'linked-parent');
    mkdirSync(target, { mode: 0o700 });
    symlinkSync(target, link, 'dir');
    const requested = path.join(link, 'evidence');

    const binding = secureExternalRoot(requested, { provision: true });

    expect(binding.path).toBe(path.join(realpathSync(target), 'evidence'));
    expect(binding.path.startsWith(link)).toBe(false);
  });
});

describe('append-only controller evidence', () => {
  it('writes canonical content atomically with 0600 permissions and replays identical idempotency keys', async () => {
    const root = path.join(tempRoot('store'), 'reports');
    secureExternalRoot(root, { forbiddenRoots: [process.cwd()], provision: true });
    const store = new AppendOnlyEvidenceStore({ root });
    const content = { kind: 'shadow-result', candidateHash: SHA, result: 'blocked' };

    const [first, replay] = await Promise.all([
      store.append({ idempotencyKey: 'capture-001', content }),
      store.append({ idempotencyKey: 'capture-001', content }),
    ]);

    expect(replay.contentHash).toBe(first.contentHash);
    expect([first.created, replay.created].sort()).toEqual([false, true]);
    const persisted = JSON.parse(readFileSync(first.path, 'utf8'));
    expect(persisted.content).toEqual(content);
    expect(persisted.observedAt).toBeUndefined();
    expect(first.mode).toBe(0o600);
  });

  it('fails closed on idempotency conflicts and partial transaction residue', async () => {
    const root = path.join(tempRoot('conflict'), 'reports');
    secureExternalRoot(root, { forbiddenRoots: [process.cwd()], provision: true });
    const store = new AppendOnlyEvidenceStore({ root });
    await store.append({
      idempotencyKey: 'evaluate-001',
      content: { kind: 'shadow-result', result: 'pass' },
    });

    await expect(
      store.append({
        idempotencyKey: 'evaluate-001',
        content: { kind: 'shadow-result', result: 'blocked' },
      }),
    ).rejects.toMatchObject({ code: 'IDEMPOTENCY_CONFLICT' });

    writeFileSync(path.join(root, '.partial-interrupted.tmp'), '{}', { mode: 0o600 });
    expect(() => reconcileEvidenceStore(root)).toThrow(
      expect.objectContaining({ code: 'AMBIGUOUS_PARTIAL_STATE' }),
    );
  });

  it('does not report clean while approval consumption authority is stranded', () => {
    const root = path.join(tempRoot('approval-lock'), 'reports');
    secureExternalRoot(root, { forbiddenRoots: [process.cwd()], provision: true });
    writeFileSync(
      path.join(root, '.approval-consumption.lock'),
      JSON.stringify({ pid: 999_999, operation: 'consume-approval', stale: true }),
      { mode: 0o600 },
    );

    expect(() => reconcileEvidenceStore(root)).toThrow(
      expect.objectContaining({ code: 'AMBIGUOUS_LOCK_STATE' }),
    );
  });

  it('atomically consumes approval authority once and resolves only intact evidence', async () => {
    const root = path.join(tempRoot('approval-consumption'), 'reports');
    secureExternalRoot(root, { forbiddenRoots: [process.cwd()], provision: true });
    const store = new AppendOnlyEvidenceStore({ root });
    const evidence = await store.append({
      idempotencyKey: 'approval-evidence-001',
      content: { kind: 'trusted-approval-evidence', candidateHash: SHA },
    });
    const consumption = {
      ticket: {
        schemaVersion: 1,
        kind: 'promotion-ticket',
        id: 'promotion-ticket-001',
        producer: { name: 'shadow-controller', runId: 'controller-run-001', role: 'controller' },
        rootBindings: { controllerRoot: approvalRoots().controllerRoot },
        candidateHash: SHA,
        corpusHash: OTHER_SHA,
        ownerApprovalHash: THIRD_SHA,
        destinationManifestHash: 'd'.repeat(64),
        allowedPaths: ['.agents/skills/blog-write/SKILL.md'],
      },
      ticketHash: 'e'.repeat(64),
      ownerApprovalHash: THIRD_SHA,
      approvalChallengeHash: 'f'.repeat(64),
      nonceHash: '1'.repeat(64),
      userRoleEventHash: '2'.repeat(64),
    };
    consumption.ticketHash = contractContentHash(consumption.ticket);

    expect(store.resolve(evidence.contentHash)).toEqual({
      kind: 'trusted-approval-evidence',
      candidateHash: SHA,
    });
    expect(store.consumeApproval(consumption)).toBe(true);
    expect(store.consumeApproval(consumption)).toBe(true);
    const binding = {
      ticketHash: consumption.ticketHash,
      ownerApprovalHash: consumption.ownerApprovalHash,
      approvalChallengeHash: consumption.approvalChallengeHash,
      nonceHash: consumption.nonceHash,
      userRoleEventHash: consumption.userRoleEventHash,
    };
    expect(store.verifyApprovalConsumption(binding)).toBe(true);
    expect(
      store.verifyApprovalConsumption({ ...binding, nonceHash: '3'.repeat(64) }),
    ).toBe(false);
    const conflictingTicket = { ...consumption.ticket, id: 'promotion-ticket-002' };
    expect(
      store.consumeApproval({
        ...consumption,
        ticket: conflictingTicket,
        ticketHash: contractContentHash(conflictingTicket),
      }),
    ).toBe(false);

    const consumptionPath = path.join(
      root,
      'approval-consumptions',
      `${consumption.ticketHash}.json`,
    );
    expect(statSync(consumptionPath).mode & 0o777).toBe(0o600);
    const persisted = JSON.parse(readFileSync(consumptionPath, 'utf8'));
    expect(persisted).not.toHaveProperty('ticket');
    expect(persisted.nonceHash).toBe(consumption.nonceHash);
  });
});

describe('capture boundary', () => {
  it('creates only a sanitized observation transition and never treats audit PASS as approval', () => {
    const event = captureObservation({
      id: 'learning-event-001',
      classification: 'skill-gap',
      evidenceHashes: [SHA],
      auditVerdict: 'PASS',
    });

    expect(event).toEqual(
      expect.objectContaining({
        kind: 'learning-event',
        fromState: 'observed',
        toState: 'triaged',
        classification: 'skill-gap',
      }),
    );
    expect(event).not.toHaveProperty('auditVerdict');
    expect(event).not.toHaveProperty('approved');
    expect(event).not.toHaveProperty('ownerApproval');
  });

  it('rejects raw/private fields, commands, approval payloads, and unsupported classifications', () => {
    for (const request of [
      { id: 'event-raw', classification: 'skill-gap', evidenceHashes: [SHA], rawSession: '{}' },
      {
        id: 'event-command',
        classification: 'skill-gap',
        evidenceHashes: [SHA],
        command: 'rm -rf',
      },
      { id: 'event-approval', classification: 'skill-gap', evidenceHashes: [SHA], approved: true },
      { id: 'event-unknown', classification: 'new-kind', evidenceHashes: [SHA] },
    ]) {
      expect(() => captureObservation(request as never)).toThrow(SkillLearningControllerError);
    }
  });
});

describe('fresh isolated execution boundary', () => {
  it('accepts one exact baseline and candidate arm with sealed mapping and surviving raw bytes', () => {
    const { request, resolveArtifactBytes } = validShadowExecution();
    expect(verifyShadowExecution(request, { resolveArtifactBytes })).toEqual({
      status: 'verified',
      arms: 2,
      caseId: 'case-001',
      pairIndex: 0,
    });
  });

  it('fails closed on aliases, cached runs, process reuse, wrong loaded bytes, or exposed mapping', () => {
    const mutations = [
      (request: any) => {
        request.arms[0].receipt.modelId = 'gpt-latest';
      },
      (request: any) => {
        request.arms[0].hostAttestation.cachedResult = true;
      },
      (request: any) => {
        request.arms[1].hostAttestation.processNonceHash =
          request.arms[0].hostAttestation.processNonceHash;
      },
      (request: any) => {
        request.arms[1].receipt.loadedSkills[0].sha256 = '5'.repeat(64);
      },
      (request: any) => {
        request.blindCommitment.mappingExposed = true;
      },
      (request: any) => {
        request.arms[0].receipt.sandboxPolicy = 'workspace-write';
      },
    ];

    for (const mutate of mutations) {
      const { request, resolveArtifactBytes } = validShadowExecution();
      mutate(request);
      expect(() => verifyShadowExecution(request, { resolveArtifactBytes })).toThrow(
        SkillLearningControllerError,
      );
    }
  });

  it('blocks when host-owned artifact bytes are missing or no longer match the receipt', () => {
    const { request } = validShadowExecution();
    expect(() => verifyShadowExecution(request, { resolveArtifactBytes: () => undefined })).toThrow(
      expect.objectContaining({ code: 'ARTIFACT_BYTES_MISSING' }),
    );
    expect(() =>
      verifyShadowExecution(request, { resolveArtifactBytes: () => Buffer.from('tampered') }),
    ).toThrow(expect.objectContaining({ code: 'ARTIFACT_BYTES_MISMATCH' }));
  });
});

describe('independent audit boundary', () => {
  it('requires a separate frozen auditor run with no write authority', () => {
    expect(
      verifyIndependentAuditBoundary({
        auditorRunId: 'audit-run-001',
        generationRunIds: ['generation-run-a', 'generation-run-b'],
        reviewerRunIds: ['review-run-a'],
        auditorSkillTreeHash: SHA,
        expectedAuditorSkillTreeHash: SHA,
        verdictSource: 'independent-auditor',
        verdict: 'pass',
        writePolicy: 'none',
        sealed: true,
      }),
    ).toEqual({ status: 'verified', auditorRunId: 'audit-run-001' });
  });

  it('rejects reused runs, candidate-only judgment, mutable auditor bytes, or write access', () => {
    const base = {
      auditorRunId: 'audit-run-001',
      generationRunIds: ['generation-run-a', 'generation-run-b'],
      reviewerRunIds: ['review-run-a'],
      auditorSkillTreeHash: SHA,
      expectedAuditorSkillTreeHash: SHA,
      verdictSource: 'independent-auditor',
      verdict: 'pass',
      writePolicy: 'none',
      sealed: true,
    };
    for (const mutation of [
      { auditorRunId: 'generation-run-a' },
      { auditorRunId: 'review-run-a' },
      { verdictSource: 'candidate-audit' },
      { verdict: 'revise' },
      { auditorSkillTreeHash: OTHER_SHA },
      { writePolicy: 'candidate-root' },
      { sealed: false },
    ]) {
      expect(() => verifyIndependentAuditBoundary({ ...base, ...mutation })).toThrow(
        SkillLearningControllerError,
      );
    }
  });
});

describe('approval and ticket authority boundary', () => {
  it('issues only a nonce hash after every deterministic promotion gate passes', () => {
    const challenge = issueApprovalChallenge({
      id: 'approval-challenge-001',
      producer: { name: 'shadow-controller', runId: 'controller-run-001', role: 'controller' },
      rootBindings: approvalRoots(),
      candidateHash: SHA,
      corpusHash: OTHER_SHA,
      executionReceiptHashes: ['1'.repeat(64), '2'.repeat(64)],
      pairwiseReviewHashes: ['3'.repeat(64)],
      independentAuditHash: '4'.repeat(64),
      displayedDiffHash: '5'.repeat(64),
      nonceBytes: Buffer.from('one-time nonce'),
      issuedAt: '2026-08-28T01:00:00Z',
      gate: eligiblePromotionGate(),
    });

    expect(challenge.kind).toBe('approval-challenge');
    expect(challenge.state).toBe('issued');
    expect(challenge.nonceHash).toBe(hashBytes('one-time nonce'));
    expect(challenge).not.toHaveProperty('nonce');
    expect(challenge).not.toHaveProperty('approved');
  });

  it('blocks challenge issuance when any deterministic gate is false', () => {
    for (const key of Object.keys(eligiblePromotionGate())) {
      expect(() =>
        issueApprovalChallenge({
          id: 'approval-challenge-001',
          producer: { name: 'shadow-controller', runId: 'controller-run-001', role: 'controller' },
          rootBindings: approvalRoots(),
          candidateHash: SHA,
          corpusHash: OTHER_SHA,
          executionReceiptHashes: ['1'.repeat(64), '2'.repeat(64)],
          pairwiseReviewHashes: ['3'.repeat(64)],
          independentAuditHash: '4'.repeat(64),
          displayedDiffHash: '5'.repeat(64),
          nonceBytes: Buffer.from('one-time nonce'),
          issuedAt: '2026-08-28T01:00:00Z',
          gate: { ...eligiblePromotionGate(), [key]: false },
        }),
      ).toThrow(expect.objectContaining({ code: 'PROMOTION_GATE_BLOCKED' }));
    }
  });

  it('issues a ticket only from a later exact user-role event and approval-ingress record', () => {
    const candidate = evaluatedCandidate();
    const candidateHash = contractContentHash(candidate);
    const challenge = issueApprovalChallenge({
      id: 'approval-challenge-001',
      producer: { name: 'shadow-controller', runId: 'controller-run-001', role: 'controller' },
      rootBindings: approvalRoots(),
      candidateHash,
      corpusHash: OTHER_SHA,
      executionReceiptHashes: ['1'.repeat(64), '2'.repeat(64)],
      pairwiseReviewHashes: ['3'.repeat(64)],
      independentAuditHash: '4'.repeat(64),
      displayedDiffHash: '5'.repeat(64),
      nonceBytes: Buffer.from('one-time nonce'),
      issuedAt: '2026-08-28T01:00:00Z',
      gate: eligiblePromotionGate(),
    });
    const exactChallengeHash = contractContentHash(challenge);
    const userRoleEvent = {
      schemaVersion: 1,
      kind: 'user-role-task-event',
      actorRole: 'user',
      action: 'approve',
      occurredAt: '2026-08-28T01:01:00Z',
      approvalChallengeHash: exactChallengeHash,
      candidateHash,
      corpusHash: OTHER_SHA,
      displayedDiffHash: '5'.repeat(64),
      nonceHash: challenge.nonceHash,
      approvalEvidenceRoot: approvalRoots().approvalEvidenceRoot,
    };
    const approval = {
      schemaVersion: 1,
      kind: 'owner-approval',
      id: 'owner-approval-001',
      producer: { name: 'trusted-host', runId: 'approval-run-001', role: 'approval-ingress' },
      rootBindings: approvalRoots(),
      candidateHash,
      corpusHash: OTHER_SHA,
      executionReceiptHashes: challenge.executionReceiptHashes,
      pairwiseReviewHashes: challenge.pairwiseReviewHashes,
      independentAuditHash: challenge.independentAuditHash,
      approvalChallengeHash: exactChallengeHash,
      nonceHash: challenge.nonceHash,
      userRoleEventHash: contractContentHash(userRoleEvent),
      displayedDiffHash: challenge.displayedDiffHash,
      approvedAt: userRoleEvent.occurredAt,
      approved: true,
    };
    const destinationManifest = {
      kind: 'skill-promotion-manifest',
      candidateHash,
      files: [{ path: '.agents/skills/blog-write/SKILL.md', sha256: '6'.repeat(64) }],
    };

    const consumed = new Set<string>();
    const authorizeTicket = ({ nonceHash }: { nonceHash: string }) => {
      if (consumed.has(nonceHash)) return false;
      consumed.add(nonceHash);
      return true;
    };
    const ticketRequest = {
      id: 'promotion-ticket-001',
      producer: { name: 'shadow-controller', runId: 'controller-run-002', role: 'controller' },
      rootBindings: { controllerRoot: approvalRoots().controllerRoot },
      challenge,
      approval,
      userRoleEvent,
      priorApprovals: [],
      destinationManifest,
      allowedPaths: ['.agents/skills/blog-write/SKILL.md'],
      evaluatedCandidate: candidate,
      authorizeTicket,
    };
    const ticket = issuePromotionTicketFromApproval(ticketRequest);

    expect(ticket.kind).toBe('promotion-ticket');
    expect(ticket.ownerApprovalHash).toBe(contractContentHash(approval));
    expect(ticket.destinationManifestHash).toBe(contractContentHash(destinationManifest));
    expect(() =>
      issuePromotionTicketFromApproval({ ...ticketRequest, id: 'promotion-ticket-002' }),
    ).toThrow(expect.objectContaining({ code: 'APPROVAL_CONSUMPTION_FAILED' }));
    expect(() =>
      issuePromotionTicketFromApproval({
        ...ticketRequest,
        id: 'promotion-ticket-003',
        authorizeTicket: () => true,
        destinationManifest: {
          ...destinationManifest,
          files: [{ path: '.agents/skills/blog-write/SKILL.md', sha256: '7'.repeat(64) }],
        },
      }),
    ).toThrow(expect.objectContaining({ code: 'DESTINATION_MANIFEST_MISMATCH' }));
  });

  it('rejects stale, early, reused, or controller-produced approval evidence', () => {
    const make = () => {
      const challenge = issueApprovalChallenge({
        id: 'approval-challenge-001',
        producer: { name: 'shadow-controller', runId: 'controller-run-001', role: 'controller' },
        rootBindings: approvalRoots(),
        candidateHash: SHA,
        corpusHash: OTHER_SHA,
        executionReceiptHashes: ['1'.repeat(64), '2'.repeat(64)],
        pairwiseReviewHashes: ['3'.repeat(64)],
        independentAuditHash: '4'.repeat(64),
        displayedDiffHash: '5'.repeat(64),
        nonceBytes: Buffer.from('one-time nonce'),
        issuedAt: '2026-08-28T01:00:00Z',
        gate: eligiblePromotionGate(),
      });
      const event = {
        schemaVersion: 1,
        kind: 'user-role-task-event',
        actorRole: 'user',
        action: 'approve',
        occurredAt: '2026-08-28T01:01:00Z',
        approvalChallengeHash: contractContentHash(challenge),
        candidateHash: SHA,
        corpusHash: OTHER_SHA,
        displayedDiffHash: challenge.displayedDiffHash,
        nonceHash: challenge.nonceHash,
        approvalEvidenceRoot: approvalRoots().approvalEvidenceRoot,
      };
      const approval = {
        schemaVersion: 1,
        kind: 'owner-approval',
        id: 'owner-approval-001',
        producer: { name: 'trusted-host', runId: 'approval-run-001', role: 'approval-ingress' },
        rootBindings: approvalRoots(),
        candidateHash: SHA,
        corpusHash: OTHER_SHA,
        executionReceiptHashes: challenge.executionReceiptHashes,
        pairwiseReviewHashes: challenge.pairwiseReviewHashes,
        independentAuditHash: challenge.independentAuditHash,
        approvalChallengeHash: contractContentHash(challenge),
        nonceHash: challenge.nonceHash,
        userRoleEventHash: contractContentHash(event),
        displayedDiffHash: challenge.displayedDiffHash,
        approvedAt: event.occurredAt,
        approved: true,
      };
      return { challenge, event, approval };
    };
    const mutations = [
      ({ approval }: any) => {
        approval.candidateHash = OTHER_SHA;
      },
      ({ event, approval }: any) => {
        event.occurredAt = '2026-08-28T00:59:00Z';
        approval.approvedAt = event.occurredAt;
        approval.userRoleEventHash = contractContentHash(event);
      },
      ({ approval }: any) => {
        approval.producer.role = 'controller';
      },
    ];
    for (const mutate of mutations) {
      const value = make();
      mutate(value);
      expect(() =>
        issuePromotionTicketFromApproval({
          id: 'promotion-ticket-001',
          producer: { name: 'shadow-controller', runId: 'controller-run-002', role: 'controller' },
          rootBindings: { controllerRoot: approvalRoots().controllerRoot },
          challenge: value.challenge,
          approval: value.approval,
          userRoleEvent: value.event,
          priorApprovals: [],
          destinationManifest: { kind: 'skill-promotion-manifest', candidateHash: SHA, files: [] },
          allowedPaths: ['.agents/skills/blog-write/SKILL.md'],
          evaluatedCandidate: evaluatedCandidate(),
          authorizeTicket: () => true,
        }),
      ).toThrow(SkillLearningControllerError);
    }

    const reused = make();
    expect(() =>
      issuePromotionTicketFromApproval({
        id: 'promotion-ticket-001',
        producer: { name: 'shadow-controller', runId: 'controller-run-002', role: 'controller' },
        rootBindings: { controllerRoot: approvalRoots().controllerRoot },
        challenge: reused.challenge,
        approval: reused.approval,
        userRoleEvent: reused.event,
        priorApprovals: [reused.approval],
        destinationManifest: { kind: 'skill-promotion-manifest', candidateHash: SHA, files: [] },
        allowedPaths: ['.agents/skills/blog-write/SKILL.md'],
        evaluatedCandidate: evaluatedCandidate(),
        authorizeTicket: () => true,
      }),
    ).toThrow(expect.objectContaining({ code: 'APPROVAL_REUSED' }));
  });
});
