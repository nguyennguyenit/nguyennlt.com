import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import {
  contentHash,
  contractHash,
  corpusHash,
  evaluatorBundleHash,
  replayCorpus,
  validateCandidateEligibility,
  validateContract,
  validateTrustedEvidenceBundle,
  verifyCorpusIntegrity,
} from '../../scripts/lib/skill-learning-contract.mjs';
import { createSkillLearningEvaluators } from '../../scripts/lib/skill-learning-evaluators.mjs';

const FIXTURE_PATH = resolve('tests/fixtures/skill-learning/corpus-v1.json');
const SHA = 'a'.repeat(64);
const OTHER_SHA = 'b'.repeat(64);
const THIRD_SHA = 'c'.repeat(64);
const FOURTH_SHA = 'd'.repeat(64);
const FIFTH_SHA = 'e'.repeat(64);
const SIXTH_SHA = 'f'.repeat(64);
const COMMIT = '1'.repeat(40);
const TREE = '2'.repeat(40);

type RootBinding = {
  kind:
    | 'git-worktree'
    | 'repository-directory'
    | 'external-private-store'
    | 'external-approval-store';
  realpathHash: string;
  writableBy: 'none' | 'controller' | 'host-adapter' | 'approval-ingress' | 'promotion-tool';
  gitCommit?: string;
  gitTree?: string;
};

type TestRecord<Fields extends Record<string, unknown> = Record<string, unknown>> = {
  schemaVersion: number;
  kind: string;
  id: string;
  producer: { name: string; runId: string; role: string };
  rootBindings: Record<string, RootBinding>;
} & Fields;

type ExecutionReceiptTestRecord = TestRecord & {
  caseId: string;
  pairIndex: number;
  armRole: string;
  armId: string;
  evaluatorHash: string;
  artifactHashes: string[];
  loadedSkills: Array<{ path: string; sha256: string }>;
};

type ArtifactManifestTestRecord = TestRecord & {
  artifacts: Array<{
    id: string;
    opaqueLocatorHash: string;
    sha256: string;
    byteLength: number;
    retentionDeadline: string;
    deleted: boolean;
  }>;
};

function readCorpus() {
  return JSON.parse(readFileSync(FIXTURE_PATH, 'utf8'));
}

function producer(role: string) {
  return { name: `${role}-producer`, runId: `${role}-run-001`, role };
}

function rootBindings(...names: string[]): Record<string, RootBinding> {
  const roots: Record<string, RootBinding> = {};
  for (const name of names) {
    if (name === 'controllerRoot' || name === 'baselineRoot' || name === 'candidateRoot') {
      roots[name] = {
        kind: 'git-worktree',
        realpathHash:
          name === 'controllerRoot' ? SHA : name === 'baselineRoot' ? OTHER_SHA : THIRD_SHA,
        writableBy: name === 'controllerRoot' ? 'controller' : 'none',
        gitCommit: COMMIT,
        gitTree: TREE,
      };
    } else if (name === 'reportsRoot') {
      roots[name] = {
        kind: 'repository-directory',
        realpathHash: FOURTH_SHA,
        writableBy: 'controller',
      };
    } else if (name === 'privateStoreRoot') {
      roots[name] = {
        kind: 'external-private-store',
        realpathHash: FIFTH_SHA,
        writableBy: 'host-adapter',
      };
    } else if (name === 'approvalEvidenceRoot') {
      roots[name] = {
        kind: 'external-approval-store',
        realpathHash: SIXTH_SHA,
        writableBy: 'approval-ingress',
      };
    }
  }
  return roots;
}

function record<Fields extends Record<string, unknown>>(
  kind: string,
  role: string,
  roots: string[],
  fields: Fields = {} as Fields,
): TestRecord<Fields> {
  return {
    schemaVersion: 1,
    kind,
    id: `${kind}-001`,
    producer: producer(role),
    rootBindings: rootBindings(...roots),
    ...fields,
  };
}

function gitBlob(source: { revision: string; path: string }) {
  return execFileSync('git', ['show', `${source.revision}:${source.path}`], {
    stdio: ['ignore', 'pipe', 'ignore'],
  });
}

function evaluatorRegistry() {
  return createSkillLearningEvaluators({
    repositoryRoot: process.cwd(),
  });
}

function evidenceBundle() {
  const corpus = readCorpus();
  const corpusDigest = corpusHash(corpus);
  const evaluatorHash = evaluatorBundleHash(corpus);
  const event = record('learning-event', 'controller', ['controllerRoot'], {
    classification: 'skill-gap',
    fromState: 'triaged',
    toState: 'reproduced',
    evidenceHashes: [SHA],
  });
  const eventHash = contractHash('learning-event', event);
  const candidateSkillFiles = structuredClone(corpus.skillFiles);
  const changedSkill = candidateSkillFiles.find(
    (item: { path: string }) => item.path === '.agents/skills/blog-write/SKILL.md',
  );
  if (!changedSkill) throw new Error('expected blog-write skill in frozen inventory');
  changedSkill.sha256 = SHA;
  const candidate = record(
    'candidate-manifest',
    'controller',
    ['controllerRoot', 'baselineRoot', 'candidateRoot'],
    {
      classification: 'skill-gap',
      rootCause: 'The deterministic replay reproduces a skill-owned failure.',
      reproducedEventHash: eventHash,
      baseCommit: COMMIT,
      baseTree: TREE,
      corpusHash: corpusDigest,
      evaluatorHash,
      candidateTree: TREE,
      changedFiles: ['.agents/skills/blog-write/SKILL.md'],
      skillFiles: candidateSkillFiles,
    },
  );
  const candidateHash = contractHash('candidate-manifest', candidate);
  const artifactBytes = new Map<string, Buffer>();
  const artifactManifests: ArtifactManifestTestRecord[] = [];
  const executionReceipts: ExecutionReceiptTestRecord[] = [];
  const mappingPairs: Array<{
    caseId: string;
    pairIndex: number;
    opaqueArmIds: string[];
  }> = [];

  for (const evalCase of corpus.cases) {
    for (let pairIndex = 0; pairIndex < corpus.evaluationPolicy.pairsPerCase; pairIndex += 1) {
      const opaqueArmIds: string[] = [];
      for (const armRole of ['baseline', 'candidate']) {
        const suffix = `${evalCase.id}-${pairIndex}-${armRole}`;
        const bytes = Buffer.from(`artifact:${suffix}`, 'utf8');
        const artifactSha = createHash('sha256').update(bytes).digest('hex');
        const locatorHash = contentHash({ kind: 'opaque-locator-v1', suffix });
        artifactBytes.set(locatorHash, bytes);
        const artifact = record(
          'artifact-manifest',
          'host-adapter',
          ['controllerRoot', 'privateStoreRoot'],
          {
            id: `artifact-${suffix}`,
            candidateHash,
            corpusHash: corpusDigest,
            artifacts: [
              {
                id: `output-${suffix}`,
                opaqueLocatorHash: locatorHash,
                sha256: artifactSha,
                byteLength: bytes.byteLength,
                retentionDeadline: '2026-09-30T00:00:00Z',
                deleted: false,
              },
            ],
          },
        );
        artifactManifests.push(artifact);
        const armId = `arm-${suffix}`;
        opaqueArmIds.push(armId);
        const inventory = armRole === 'baseline' ? corpus.skillFiles : candidateSkillFiles;
        const requiredPaths = new Set(evalCase.requiredSkillPaths);
        const loadedSkills = inventory
          .filter((item: { path: string }) => requiredPaths.has(item.path))
          .map((item: { path: string; sha256: string }) => ({ ...item }));
        executionReceipts.push(
          record(
            'execution-receipt',
            'host-adapter',
            ['controllerRoot', 'baselineRoot', 'candidateRoot', 'privateStoreRoot'],
            {
              id: `receipt-${suffix}`,
              producer: { ...producer('host-adapter'), runId: `run-${suffix}` },
              candidateHash,
              corpusHash: corpusDigest,
              evaluatorHash,
              artifactManifestHash: contractHash('artifact-manifest', artifact),
              caseId: evalCase.id,
              pairIndex,
              armRole,
              armId,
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
              loadedSkills,
              artifactHashes: [artifactSha],
            },
          ),
        );
      }
      mappingPairs.push({ caseId: evalCase.id, pairIndex, opaqueArmIds });
    }
  }
  const executionReceiptHashes = executionReceipts.map((item) =>
    contractHash('execution-receipt', item),
  );
  const blindMapping = record(
    'blind-mapping-commitment',
    'host-adapter',
    ['controllerRoot', 'privateStoreRoot'],
    {
      candidateHash,
      corpusHash: corpusDigest,
      seedCommitmentHash: SHA,
      mappingHash: OTHER_SHA,
      pairs: mappingPairs,
    },
  );
  const blindMappingHash = contractHash('blind-mapping-commitment', blindMapping);
  const pairwiseReviews = mappingPairs.map((pair) => {
    const pairReceipts = executionReceipts.filter(
      (item) => item.caseId === pair.caseId && item.pairIndex === pair.pairIndex,
    );
    return record(
      'pairwise-review',
      'reviewer',
      ['controllerRoot', 'reportsRoot', 'privateStoreRoot'],
      {
        id: `review-${pair.caseId}-${pair.pairIndex}`,
        candidateHash,
        corpusHash: corpusDigest,
        caseId: pair.caseId,
        executionReceiptHashes: pairReceipts.map((item) => contractHash('execution-receipt', item)),
        blindMappingCommitmentHash: blindMappingHash,
        packetHash: contentHash({ kind: 'review-packet-v1', pair }),
        reviewerRunId: `reviewer-${pair.caseId}-${pair.pairIndex}`,
        pairIndex: pair.pairIndex,
        verdict: 'b',
        rationale: 'The sealed review records a verdict for the exact opaque pair.',
        sealedHash: contentHash({ kind: 'sealed-review-v1', pair }),
      },
    );
  });
  const pairwiseReviewHashes = pairwiseReviews.map((item) => contractHash('pairwise-review', item));
  const independentAudit = record(
    'independent-audit',
    'auditor',
    ['controllerRoot', 'reportsRoot', 'privateStoreRoot'],
    {
      candidateHash,
      corpusHash: corpusDigest,
      executionReceiptHashes,
      pairwiseReviewHashes,
      auditorSkillTreeHash: SHA,
      auditorRunId: 'auditor-run-001',
      generationRunIds: executionReceipts.map((item) => item.producer.runId),
      opaqueInputHash: OTHER_SHA,
      verdict: 'pass',
      writePolicy: 'none',
      sealedHash: SHA,
    },
  );
  const independentAuditHash = contractHash('independent-audit', independentAudit);
  const challenge = record(
    'approval-challenge',
    'controller',
    ['controllerRoot', 'approvalEvidenceRoot'],
    {
      candidateHash,
      corpusHash: corpusDigest,
      executionReceiptHashes,
      pairwiseReviewHashes,
      independentAuditHash,
      displayedDiffHash: SHA,
      nonceHash: OTHER_SHA,
      issuedAt: '2026-08-28T00:00:00Z',
      state: 'issued',
    },
  );
  const challengeHash = contractHash('approval-challenge', challenge);
  const userRoleEvent = {
    schemaVersion: 1,
    kind: 'user-role-task-event',
    actorRole: 'user',
    action: 'approve',
    occurredAt: '2026-08-28T00:01:00Z',
    approvalChallengeHash: challengeHash,
    candidateHash,
    corpusHash: corpusDigest,
    displayedDiffHash: SHA,
    nonceHash: OTHER_SHA,
    approvalEvidenceRoot: challenge.rootBindings.approvalEvidenceRoot,
  };
  const userRoleEventHash = contentHash(userRoleEvent);
  const approval = record(
    'owner-approval',
    'approval-ingress',
    ['controllerRoot', 'approvalEvidenceRoot'],
    {
      candidateHash,
      corpusHash: corpusDigest,
      executionReceiptHashes,
      pairwiseReviewHashes,
      independentAuditHash,
      approvalChallengeHash: challengeHash,
      nonceHash: OTHER_SHA,
      userRoleEventHash,
      displayedDiffHash: SHA,
      approvedAt: userRoleEvent.occurredAt,
      approved: true,
    },
  );
  const approvalHash = contractHash('owner-approval', approval);
  const ticket = record('promotion-ticket', 'controller', ['controllerRoot'], {
    candidateHash,
    corpusHash: corpusDigest,
    ownerApprovalHash: approvalHash,
    destinationManifestHash: SHA,
    allowedPaths: ['.agents/skills/blog-write/SKILL.md'],
  });
  const records = [
    event,
    candidate,
    ...artifactManifests,
    ...executionReceipts,
    blindMapping,
    ...pairwiseReviews,
    independentAudit,
    challenge,
    approval,
    ticket,
  ];
  const byHash = new Map<string, unknown>(
    records.map((item) => [contractHash(item.kind, item), item]),
  );
  byHash.set(userRoleEventHash, userRoleEvent);
  return {
    bundle: {
      corpus,
      reproducedEvent: event,
      candidate,
      artifactManifests,
      executionReceipts,
      blindMapping,
      pairwiseReviews,
      independentAudit,
      challenge,
      approval,
      ticket,
    },
    resolveEvidence: (hash: string) => byHash.get(hash),
    resolveArtifactBytes: ({ opaqueLocatorHash }: { opaqueLocatorHash: string }) =>
      artifactBytes.get(opaqueLocatorHash),
  };
}

describe('semantic evidence eligibility and authority', () => {
  it('hashes only valid contracts and enforces kind-owned producer/root policy', () => {
    const event = record('learning-event', 'controller', ['controllerRoot'], {
      classification: 'skill-gap',
      fromState: 'triaged',
      toState: 'reproduced',
      evidenceHashes: [SHA],
    });

    expect(contractHash('learning-event', event)).toMatch(/^[a-f0-9]{64}$/);
    event.producer.role = 'reviewer';
    expect(() => validateContract('learning-event', event)).toThrow(/producer role/i);
    event.producer.role = 'controller';
    event.rootBindings.controllerRoot.writableBy = 'host-adapter';
    expect(() => validateContract('learning-event', event)).toThrow(/controllerRoot/i);
  });

  it('requires a candidate to resolve an exact reproduced event and tested tool evidence', () => {
    const event = record('learning-event', 'controller', ['controllerRoot'], {
      classification: 'tool-bug',
      fromState: 'triaged',
      toState: 'reproduced',
      evidenceHashes: [SHA],
      toolBugTested: true,
    });
    const eventHash = contractHash('learning-event', event);
    const candidate = record(
      'candidate-manifest',
      'controller',
      ['controllerRoot', 'baselineRoot', 'candidateRoot'],
      {
        classification: 'tool-bug',
        rootCause: 'The validator reproduces a deterministic tool defect.',
        reproducedEventHash: eventHash,
        toolBugTestEvidenceHash: SHA,
        baseCommit: COMMIT,
        baseTree: TREE,
        corpusHash: SHA,
        evaluatorHash: OTHER_SHA,
        candidateTree: '3'.repeat(40),
        changedFiles: ['.agents/skills/blog-audit/scripts/analyze-article.mjs'],
        skillFiles: readCorpus().skillFiles,
      },
    );
    const toolEvidence = record(
      'artifact-manifest',
      'host-adapter',
      ['controllerRoot', 'privateStoreRoot'],
      {
        candidateHash: SHA,
        corpusHash: SHA,
        artifacts: [
          {
            id: 'tool-test-evidence',
            opaqueLocatorHash: SHA,
            sha256: OTHER_SHA,
            byteLength: 10,
            retentionDeadline: '2026-09-30T00:00:00Z',
            deleted: false,
          },
        ],
      },
    );
    const toolEvidenceHash = contractHash('artifact-manifest', toolEvidence);
    candidate.toolBugTestEvidenceHash = toolEvidenceHash;
    event.evidenceHashes = [toolEvidenceHash];
    candidate.reproducedEventHash = contractHash('learning-event', event);

    expect(
      validateCandidateEligibility({
        candidate,
        reproducedEvent: event,
        resolveEvidence: (hash: string) => (hash === toolEvidenceHash ? toolEvidence : undefined),
      }),
    ).toBe(true);

    const bypass = structuredClone(candidate);
    bypass.reproducedEventHash = OTHER_SHA;
    expect(() =>
      validateCandidateEligibility({
        candidate: bypass,
        reproducedEvent: event,
        resolveEvidence: () => toolEvidence,
      }),
    ).toThrow(/reproduced event/i);

    const missingToolEvidence = { ...candidate, toolBugTestEvidenceHash: undefined };
    expect(() =>
      validateCandidateEligibility({
        candidate: missingToolEvidence,
        reproducedEvent: event,
        resolveEvidence: () => undefined,
      }),
    ).toThrow(/tool.*evidence/i);
  });

  it('accepts one fully linked bundle and rejects duplicate, mismatched, unresolved, or reused evidence', () => {
    const { bundle, resolveEvidence, resolveArtifactBytes } = evidenceBundle();
    const validateBundle = (value: typeof bundle, overrides: Record<string, unknown> = {}) =>
      validateTrustedEvidenceBundle(value, {
        resolveEvidence,
        resolveArtifactBytes,
        priorApprovals: [],
        ...overrides,
      });
    expect(validateBundle(bundle)).toEqual(expect.objectContaining({ valid: true }));

    const duplicate = structuredClone(bundle);
    duplicate.challenge.executionReceiptHashes[1] = duplicate.challenge.executionReceiptHashes[0];
    expect(() => validateBundle(duplicate)).toThrow(/duplicate|unique/i);

    const reusedRun = structuredClone(bundle);
    reusedRun.executionReceipts[1].producer.runId = reusedRun.executionReceipts[0].producer.runId;
    expect(() => validateBundle(reusedRun)).toThrow(/execution receipt run|unique/i);

    const mismatched = structuredClone(bundle);
    mismatched.approval.candidateHash = OTHER_SHA;
    expect(() => validateBundle(mismatched)).toThrow(/candidate/i);

    const overlapping = structuredClone(bundle);
    overlapping.candidate.rootBindings.candidateRoot.realpathHash =
      overlapping.candidate.rootBindings.baselineRoot.realpathHash;
    expect(() => validateBundle(overlapping)).toThrow(/non-overlapping|overlap/i);

    const wrongLoadedSkill = structuredClone(bundle);
    wrongLoadedSkill.executionReceipts[0].loadedSkills[0].sha256 = OTHER_SHA;
    expect(() => validateBundle(wrongLoadedSkill)).toThrow(/loaded skill/i);

    const wrongEvaluator = structuredClone(bundle);
    wrongEvaluator.executionReceipts[0].evaluatorHash = OTHER_SHA;
    expect(() => validateBundle(wrongEvaluator)).toThrow(/evaluator/i);

    const wrongCandidateInventory = structuredClone(bundle);
    wrongCandidateInventory.candidate.skillFiles[0].sha256 = OTHER_SHA;
    expect(() => validateBundle(wrongCandidateInventory)).toThrow(/changedFiles|delta|inventory/i);

    const wrongBaseTree = structuredClone(bundle);
    wrongBaseTree.candidate.baseTree = '3'.repeat(40);
    expect(() => validateBundle(wrongBaseTree)).toThrow(/Git identity|baseline/i);

    const wrongArtifactBytes = structuredClone(bundle);
    wrongArtifactBytes.executionReceipts[0].artifactHashes[0] = OTHER_SHA;
    expect(() => validateBundle(wrongArtifactBytes)).toThrow(/artifact.*hash/i);

    const deletedArtifact = structuredClone(bundle);
    deletedArtifact.artifactManifests[0].artifacts[0].deleted = true;
    expect(() => validateBundle(deletedArtifact)).toThrow(/deleted/i);

    expect(() =>
      validateBundle(bundle, {
        resolveArtifactBytes: () => Buffer.from('wrong artifact bytes', 'utf8'),
      }),
    ).toThrow(/artifact bytes.*hash|artifact bytes.*length|bytes.*mismatch/i);

    const crossRecordRoot = structuredClone(bundle);
    crossRecordRoot.ticket.rootBindings.controllerRoot.realpathHash = '9'.repeat(64);
    expect(() => validateBundle(crossRecordRoot)).toThrow(/root.*mismatch|controllerRoot/i);

    const unknownCase = structuredClone(bundle);
    unknownCase.executionReceipts[0].caseId = 'unknown-case';
    expect(() => validateBundle(unknownCase)).toThrow(/case|coverage/i);

    const missingReceipt = structuredClone(bundle);
    missingReceipt.executionReceipts.pop();
    expect(() => validateBundle(missingReceipt)).toThrow(/coverage|artifact manifest/i);

    const missingMappingPair = structuredClone(bundle);
    missingMappingPair.blindMapping.pairs.pop();
    expect(() => validateBundle(missingMappingPair)).toThrow(/mapping.*coverage|pair coverage/i);

    const missingReview = structuredClone(bundle);
    missingReview.pairwiseReviews.pop();
    expect(() => validateBundle(missingReview)).toThrow(/review.*coverage|pairwise review/i);

    const missingApprovalTime = structuredClone(bundle.approval);
    delete (missingApprovalTime as Record<string, unknown>).approvedAt;
    expect(() => validateContract('owner-approval', missingApprovalTime)).toThrow(/approvedAt/);

    expect(() => validateBundle(bundle, { resolveEvidence: () => undefined })).toThrow(
      /resolve|missing/i,
    );

    expect(() =>
      validateBundle(bundle, {
        resolveEvidence: (hash: string) =>
          hash === bundle.approval.userRoleEventHash ? undefined : resolveEvidence(hash),
      }),
    ).toThrow(/user-role|user role|resolve/i);

    const priorApproval = structuredClone(bundle.approval);
    priorApproval.id = 'owner-approval-prior';
    expect(() => validateBundle(bundle, { priorApprovals: [priorApproval] })).toThrow(
      /challenge|nonce|user-role/i,
    );
  });
});

describe('corpus provenance, privacy, and deterministic replay', () => {
  it('binds evaluator identity to every frozen evaluator path/hash pair', () => {
    const corpus = readCorpus();
    const original = evaluatorBundleHash(corpus);
    corpus.evaluatorFiles[0].sha256 = OTHER_SHA;
    expect(evaluatorBundleHash(corpus)).not.toBe(original);
  });

  it('verifies exact tracked inventories and public Git derivation for every replay artifact', () => {
    const corpus = readCorpus();
    expect(
      verifyCorpusIntegrity(corpus, {
        repositoryRoot: process.cwd(),
        readGitBlob: gitBlob,
        evaluators: evaluatorRegistry(),
      }),
    ).toEqual({ verifiedSkills: 18, verifiedEvaluators: 8, verifiedReplayArtifacts: 12 });

    corpus.skillFiles.pop();
    expect(() =>
      verifyCorpusIntegrity(corpus, {
        repositoryRoot: process.cwd(),
        readGitBlob: gitBlob,
        evaluators: evaluatorRegistry(),
      }),
    ).toThrow(/skillFiles|skill inventory/i);
  });

  it('rejects whitespace normalization, source-skill mismatches, private-looking values, and bad provenance', () => {
    const corpus = readCorpus();
    const originalHash = corpusHash(corpus);
    corpus.cases[0].title = ` ${corpus.cases[0].title}`;
    expect(() => corpusHash(corpus)).toThrow(/whitespace/i);
    expect(createHash('sha256').update(JSON.stringify(corpus)).digest('hex')).not.toBe(
      originalHash,
    );

    const sourceMismatch = readCorpus();
    sourceMismatch.cases[0].provenance.sourceSkill.sha256 = OTHER_SHA;
    expect(() =>
      verifyCorpusIntegrity(sourceMismatch, {
        repositoryRoot: process.cwd(),
        readGitBlob: gitBlob,
        evaluators: evaluatorRegistry(),
      }),
    ).toThrow(/source skill/i);

    const privateValue = readCorpus();
    privateValue.cases[0].eli10Review.question = `system prompt: ${'x'.repeat(30)}`;
    expect(() =>
      verifyCorpusIntegrity(privateValue, {
        repositoryRoot: process.cwd(),
        readGitBlob: gitBlob,
        evaluators: evaluatorRegistry(),
      }),
    ).toThrow(/private|sensitive/i);

    const badSource = readCorpus();
    badSource.cases[0].replay.failure.source.repository = 'private.example/internal';
    expect(() =>
      verifyCorpusIntegrity(badSource, {
        repositoryRoot: process.cwd(),
        readGitBlob: gitBlob,
        evaluators: evaluatorRegistry(),
      }),
    ).toThrow(/public source|allowlist/i);
  });

  it('fails closed when a visual asset revision, hash, or byte length drifts', () => {
    for (const mutate of [
      (asset: { revision: string }) => {
        asset.revision = '9'.repeat(40);
      },
      (asset: { sha256: string }) => {
        asset.sha256 = OTHER_SHA;
      },
      (asset: { byteLength: number }) => {
        asset.byteLength += 1;
      },
    ]) {
      const corpus = readCorpus();
      const visual = corpus.cases.find(
        (item: { id: string }) => item.id === 'visual-manifest-fail-closed',
      );
      if (!visual) throw new Error('expected visual replay case');
      mutate(visual.replay.accepted.assets[0]);

      expect(() =>
        verifyCorpusIntegrity(corpus, {
          repositoryRoot: process.cwd(),
          readGitBlob: gitBlob,
          evaluators: evaluatorRegistry(),
        }),
      ).toThrow(/asset|Git source/i);
    }
  });

  it('replays every failure/accepted pair with exact evaluator result IDs', () => {
    const corpus = readCorpus();
    const result = replayCorpus(corpus, {
      repositoryRoot: process.cwd(),
      readGitBlob: gitBlob,
      evaluators: evaluatorRegistry(),
    });

    expect(result.cases).toHaveLength(6);
    expect(result.assertions).toBeGreaterThanOrEqual(10);
    expect(result.failedAssertions).toEqual([]);

    const evaluators = evaluatorRegistry();
    evaluators['article-opening-v1'] = () => [
      { id: 'quick-answer-first', value: false },
      { id: 'unexpected-result', value: true },
    ];
    expect(() =>
      replayCorpus(corpus, { repositoryRoot: process.cwd(), readGitBlob: gitBlob, evaluators }),
    ).toThrow(/unexpected|result ids/i);
  });
});
