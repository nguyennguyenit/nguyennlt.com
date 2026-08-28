import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import {
  CONTRACT_KINDS,
  SkillLearningContractError,
  assertLearningTransition,
  assertUniqueApprovals,
  canonicalJson,
  contentHash,
  corpusHash,
  validateContract,
  validateCorpus,
  verifyFrozenFiles,
} from '../../scripts/lib/skill-learning-contract.mjs';

const FIXTURE_PATH = resolve('tests/fixtures/skill-learning/corpus-v1.json');
const SHA = 'a'.repeat(64);
const OTHER_SHA = 'b'.repeat(64);
const COMMIT = '1'.repeat(40);
const TREE = '2'.repeat(40);
const ROOT_HASHES = {
  controllerRoot: 'a'.repeat(64),
  baselineRoot: 'b'.repeat(64),
  candidateRoot: 'c'.repeat(64),
  reportsRoot: 'd'.repeat(64),
  privateStoreRoot: 'e'.repeat(64),
  approvalEvidenceRoot: 'f'.repeat(64),
};

function readCorpus() {
  return JSON.parse(readFileSync(FIXTURE_PATH, 'utf8'));
}

function allRootBindings() {
  return {
    controllerRoot: {
      kind: 'git-worktree',
      realpathHash: ROOT_HASHES.controllerRoot,
      writableBy: 'controller',
      gitCommit: COMMIT,
      gitTree: TREE,
    },
    baselineRoot: {
      kind: 'git-worktree',
      realpathHash: ROOT_HASHES.baselineRoot,
      writableBy: 'none',
      gitCommit: COMMIT,
      gitTree: TREE,
    },
    reportsRoot: {
      kind: 'repository-directory',
      realpathHash: ROOT_HASHES.reportsRoot,
      writableBy: 'controller',
    },
    candidateRoot: {
      kind: 'git-worktree',
      realpathHash: ROOT_HASHES.candidateRoot,
      writableBy: 'none',
      gitCommit: COMMIT,
      gitTree: TREE,
    },
    privateStoreRoot: {
      kind: 'external-private-store',
      realpathHash: ROOT_HASHES.privateStoreRoot,
      writableBy: 'host-adapter',
    },
    approvalEvidenceRoot: {
      kind: 'external-approval-store',
      realpathHash: ROOT_HASHES.approvalEvidenceRoot,
      writableBy: 'approval-ingress',
    },
  };
}

function baseRecord(kind: string, id = `${kind}-001`) {
  const policies: Record<string, { role: string; roots: string[] }> = {
    'learning-event': { role: 'controller', roots: ['controllerRoot'] },
    'candidate-manifest': {
      role: 'controller',
      roots: ['controllerRoot', 'baselineRoot', 'candidateRoot'],
    },
    'execution-receipt': {
      role: 'host-adapter',
      roots: ['controllerRoot', 'baselineRoot', 'candidateRoot', 'privateStoreRoot'],
    },
    'owner-approval': {
      role: 'approval-ingress',
      roots: ['controllerRoot', 'approvalEvidenceRoot'],
    },
    'promotion-ticket': { role: 'controller', roots: ['controllerRoot'] },
  };
  const policy = policies[kind] ?? { role: 'controller', roots: ['controllerRoot'] };
  const available = allRootBindings();
  return {
    schemaVersion: 1,
    kind,
    id,
    producer: { name: 'phase-1-test', runId: 'run-phase-1-test', role: policy.role },
    rootBindings: Object.fromEntries(
      policy.roots.map((name) => [name, available[name as keyof typeof available]]),
    ),
  };
}

function validOwnerApproval(overrides: Record<string, unknown> = {}) {
  return {
    ...baseRecord('owner-approval'),
    candidateHash: SHA,
    corpusHash: SHA,
    executionReceiptHashes: [SHA, OTHER_SHA],
    pairwiseReviewHashes: [SHA],
    independentAuditHash: SHA,
    approvalChallengeHash: SHA,
    nonceHash: SHA,
    userRoleEventHash: SHA,
    displayedDiffHash: SHA,
    approvedAt: '2026-08-28T00:01:00Z',
    approved: true,
    ...overrides,
  };
}

describe('canonical skill-learning contracts', () => {
  it('declares every persisted record required by the accepted plan', () => {
    expect(CONTRACT_KINDS).toEqual([
      'eval-case',
      'corpus-manifest',
      'learning-event',
      'candidate-manifest',
      'execution-receipt',
      'artifact-manifest',
      'blind-mapping-commitment',
      'pairwise-review',
      'independent-audit',
      'approval-challenge',
      'owner-approval',
      'promotion-ticket',
      'promotion-receipt',
      'monitoring-event',
    ]);
  });

  it('canonicalizes nested keys and produces stable SHA-256 content hashes', () => {
    const left = { z: 1, nested: { y: 2, x: [3, { b: 4, a: 5 }] } };
    const right = { nested: { x: [3, { a: 5, b: 4 }], y: 2 }, z: 1 };

    expect(canonicalJson(left)).toBe(canonicalJson(right));
    expect(contentHash(left)).toBe(contentHash(right));
    expect(contentHash(left)).toMatch(/^[a-f0-9]{64}$/);
  });

  it('rejects undefined, non-finite numbers, and unsupported values before hashing', () => {
    expect(() => canonicalJson({ missing: undefined })).toThrow(SkillLearningContractError);
    expect(() => canonicalJson({ invalid: Number.NaN })).toThrow(/finite/);
    expect(() => canonicalJson({ invalid: new Date() })).toThrow(/plain JSON/);
  });

  it('rejects unknown fields and stale schema versions', () => {
    const event = {
      ...baseRecord('learning-event'),
      classification: 'skill-gap',
      fromState: 'observed',
      toState: 'triaged',
      evidenceHashes: [SHA],
      unexpected: true,
    };

    expect(() => validateContract('learning-event', event)).toThrow(/unknown/i);
    delete (event as Record<string, unknown>).unexpected;
    event.schemaVersion = 0;
    expect(() => validateContract('learning-event', event)).toThrow(/schemaVersion/);
  });

  it('allows candidate routing only for reproduced skill gaps and tested tool bugs', () => {
    for (const classification of ['skill-gap', 'tool-bug']) {
      expect(() =>
        assertLearningTransition({
          classification,
          fromState: 'reproduced',
          toState: 'candidate',
          toolBugTested: classification === 'tool-bug',
        }),
      ).not.toThrow();
    }

    for (const classification of [
      'input-gap',
      'execution-miss',
      'model-variance',
      'human-preference',
      'external-failure',
    ]) {
      expect(() =>
        assertLearningTransition({
          classification,
          fromState: 'reproduced',
          toState: 'candidate',
          toolBugTested: false,
        }),
      ).toThrow(/cannot enter candidate/);
    }
  });

  it('rejects lifecycle skips and untested tool bugs', () => {
    expect(() =>
      assertLearningTransition({
        classification: 'skill-gap',
        fromState: 'observed',
        toState: 'candidate',
        toolBugTested: false,
      }),
    ).toThrow(/transition/);
    expect(() =>
      assertLearningTransition({
        classification: 'tool-bug',
        fromState: 'reproduced',
        toState: 'candidate',
        toolBugTested: false,
      }),
    ).toThrow(/tested/);
  });
});

describe('frozen corpus v1', () => {
  it('binds the approved authoring base without claiming its containing freeze commit', () => {
    const corpus = validateCorpus(readCorpus());

    expect(corpus.authoringBaseCommit).toBe('7e2317869a8cff0b63ad8564c43f710e24f72c20');
    expect(corpus.authoringBaseTree).toBe('8235c200ac7d5997a16a46ad480bf60f60c09483');
    expect(corpus).not.toHaveProperty('controllerCommit');
    expect(corpus).not.toHaveProperty('controllerTree');
  });

  it('contains five prose cases and one visual case with review provenance', () => {
    const corpus = validateCorpus(readCorpus());
    const prose = corpus.cases.filter((item: { domain: string }) => item.domain === 'prose');
    const visual = corpus.cases.filter((item: { domain: string }) => item.domain === 'visual');

    expect(prose).toHaveLength(5);
    expect(visual).toHaveLength(1);
    for (const item of corpus.cases) {
      expect(item.hardAssertions.length).toBeGreaterThan(0);
      expect(item.eli10Review.question).toBeTruthy();
      expect(item.provenance.interpretationApprovedBy).toBe('owner');
      expect(item.privacy).toEqual(
        expect.objectContaining({
          sanitized: true,
          containsRawSession: false,
          containsPrivatePrompt: false,
        }),
      );
    }
  });

  it('covers the exact historical and visual failure families from Phase 1', () => {
    const corpus = validateCorpus(readCorpus());
    expect(corpus.cases.map((item: { id: string }) => item.id)).toEqual(
      expect.arrayContaining([
        'incomplete-ai-agent-opening',
        'live-vs-pr-beginner-readability',
        'security-article-reaudit',
        'refund-example-continuity',
        'trust-no-first-hand',
        'visual-manifest-fail-closed',
      ]),
    );
    const visual = corpus.cases.find(
      (item: { id: string }) => item.id === 'visual-manifest-fail-closed',
    );
    expect(visual.hardAssertions.map((item: { id: string }) => item.id)).toEqual(
      expect.arrayContaining([
        'valid-manifest-passes',
        'asset-hashes-bound',
        'private-prompt-excluded',
        'inspection-provenance-complete',
        'blocked-remains-failed',
      ]),
    );
  });

  it('changes the corpus hash when any expected outcome changes', () => {
    const corpus = readCorpus();
    const original = corpusHash(corpus);
    corpus.cases[0].hardAssertions[0].expected.accepted = false;
    expect(corpusHash(corpus)).not.toBe(original);
  });

  it('freezes canonical skill and evaluator bytes by repository-relative SHA-256', () => {
    const corpus = validateCorpus(readCorpus());

    expect(verifyFrozenFiles(corpus, process.cwd())).toEqual({
      verifiedSkills: 18,
      verifiedEvaluators: 8,
    });

    corpus.evaluatorFiles[0].sha256 = OTHER_SHA;
    expect(() => verifyFrozenFiles(corpus, process.cwd())).toThrow(/hash mismatch/);
  });

  it('fails closed for raw or private payload fields, absolute paths, and traversal', () => {
    for (const mutation of [
      (corpus: any) => {
        corpus.cases[0].rawSession = 'full JSONL';
      },
      (corpus: any) => {
        corpus.cases[0].privatePrompt = 'system prompt';
      },
      (corpus: any) => {
        corpus.cases[0].replay.failure.source.path = '/Users/example/private.md';
      },
      (corpus: any) => {
        corpus.cases[0].replay.failure.source.path = '../private.md';
      },
    ]) {
      const corpus = readCorpus();
      mutation(corpus);
      expect(() => validateCorpus(corpus)).toThrow();
    }
  });
});

describe('approval and evidence binding', () => {
  it('rejects owner approval missing any required evidence hash', () => {
    const approval = {
      ...validOwnerApproval(),
      signerClaim: 'local-user',
    };

    expect(() => validateContract('owner-approval', approval)).toThrow(/signerClaim/);
    delete (approval as Record<string, unknown>).signerClaim;
    expect(() => validateContract('owner-approval', approval)).not.toThrow();
    delete (approval as Record<string, unknown>).independentAuditHash;
    expect(() => validateContract('owner-approval', approval)).toThrow(/independentAuditHash/);
  });

  it('requires promotion tickets to bind the accepted owner approval hash', () => {
    const ticket = {
      ...baseRecord('promotion-ticket'),
      candidateHash: SHA,
      corpusHash: SHA,
      ownerApprovalHash: SHA,
      destinationManifestHash: OTHER_SHA,
      allowedPaths: ['.agents/skills/blog-write/SKILL.md', '.agents/skills/blog-audit/SKILL.md'],
    };

    expect(() => validateContract('promotion-ticket', ticket)).not.toThrow();
    delete (ticket as Record<string, unknown>).ownerApprovalHash;
    expect(() => validateContract('promotion-ticket', ticket)).toThrow(/ownerApprovalHash/);
  });

  it('rejects reused nonce and user-role event evidence across approvals', () => {
    const approval = validOwnerApproval({ userRoleEventHash: OTHER_SHA });
    const second = {
      ...approval,
      id: 'owner-approval-002',
      candidateHash: OTHER_SHA,
    };

    expect(() => assertUniqueApprovals([approval, second])).toThrow(/nonceHash/);
    second.nonceHash = OTHER_SHA;
    expect(() => assertUniqueApprovals([approval, second])).toThrow(/userRoleEventHash/);
  });

  it('rejects candidate manifests that try to control corpus or evaluator files', () => {
    const manifest = {
      ...baseRecord('candidate-manifest'),
      classification: 'skill-gap',
      rootCause: 'Accumulated incident-shaped prose rules create rigidity.',
      reproducedEventHash: SHA,
      baseCommit: COMMIT,
      baseTree: TREE,
      corpusHash: SHA,
      evaluatorHash: OTHER_SHA,
      candidateTree: '3'.repeat(40),
      skillFiles: readCorpus().skillFiles,
      changedFiles: [
        '.agents/skills/blog-write/SKILL.md',
        'tests/fixtures/skill-learning/corpus-v1.json',
      ],
    };

    expect(() => validateContract('candidate-manifest', manifest)).toThrow(/changedFiles/);
  });

  it('rejects execution receipts without artifact bytes, isolation, or exact skill identity', () => {
    const receipt = {
      ...baseRecord('execution-receipt'),
      candidateHash: SHA,
      corpusHash: SHA,
      evaluatorHash: SHA,
      artifactManifestHash: SHA,
      caseId: 'case-001',
      pairIndex: 0,
      armRole: 'baseline',
      armId: 'opaque-arm-001',
      modelId: 'immutable-model-id',
      runtimeVersion: 'runtime-1',
      argumentVectorHash: SHA,
      systemPromptHash: SHA,
      developerPromptHash: SHA,
      toolCatalogHash: SHA,
      environmentHash: SHA,
      networkPolicy: 'inference-only',
      sandboxPolicy: 'read-only',
      isolatedProcess: true,
      loadedSkills: [
        {
          path: '.agents/skills/blog-write/SKILL.md',
          sha256: SHA,
        },
      ],
      artifactHashes: [OTHER_SHA],
    };

    expect(() => validateContract('execution-receipt', receipt)).not.toThrow();
    receipt.artifactHashes = [];
    expect(() => validateContract('execution-receipt', receipt)).toThrow(/artifactHashes/);
    receipt.artifactHashes = [OTHER_SHA];
    receipt.isolatedProcess = false;
    expect(() => validateContract('execution-receipt', receipt)).toThrow(/isolatedProcess/);
  });
});
