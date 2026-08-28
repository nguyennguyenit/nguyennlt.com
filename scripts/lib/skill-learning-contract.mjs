import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { z } from 'zod';

export const SCHEMA_VERSION = 1;

export const CONTRACT_KINDS = Object.freeze([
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

export const LEARNING_CLASSIFICATIONS = Object.freeze([
  'skill-gap',
  'tool-bug',
  'input-gap',
  'execution-miss',
  'model-variance',
  'human-preference',
  'external-failure',
]);

export const LEARNING_STATES = Object.freeze([
  'observed',
  'triaged',
  'reproduced',
  'candidate',
  'evaluated',
  'proposed',
  'approved',
  'promoted',
  'monitored',
]);

const CANDIDATE_PATHS = new Set([
  '.agents/skills/blog-write/SKILL.md',
  '.agents/skills/blog-write/references/editorial-method.md',
  '.agents/skills/blog-audit/SKILL.md',
  '.agents/skills/blog-audit/references/audit-method.md',
  '.agents/skills/blog-audit/scripts/analyze-article.mjs',
]);

export const FROZEN_SKILL_PATHS = Object.freeze([
  '.agents/skills/blog-audit/SKILL.md',
  '.agents/skills/blog-audit/agents/openai.yaml',
  '.agents/skills/blog-audit/references/audit-method.md',
  '.agents/skills/blog-audit/scripts/analyze-article.mjs',
  '.agents/skills/blog-visuals/SKILL.md',
  '.agents/skills/blog-visuals/agents/openai.yaml',
  '.agents/skills/blog-visuals/references/editorial-visual-system.md',
  '.agents/skills/blog-visuals/references/explainer-sketchnote.md',
  '.agents/skills/blog-visuals/references/layout-catalog.md',
  '.agents/skills/blog-visuals/scripts/validate-visual-manifest.mjs',
  '.agents/skills/blog-visuals/scripts/validate-visual-manifest.test.mjs',
  '.agents/skills/blog-write/SKILL.md',
  '.agents/skills/blog-write/agents/openai.yaml',
  '.agents/skills/blog-write/references/answer-generative-discovery.md',
  '.agents/skills/blog-write/references/editorial-method.md',
  '.agents/skills/blog-write/references/project-contract.md',
  '.agents/skills/blog-write/references/vietnamese-punctuation.md',
  '.agents/skills/blog-write/references/vietnamese-terminology.md',
]);

export const FROZEN_EVALUATOR_PATHS = Object.freeze([
  '.agents/skills/blog-audit/scripts/analyze-article.mjs',
  '.agents/skills/blog-visuals/scripts/validate-visual-manifest.mjs',
  '.agents/skills/blog-visuals/scripts/validate-visual-manifest.test.mjs',
  'scripts/lib/skill-learning-contract.mjs',
  'scripts/lib/skill-learning-evaluators.mjs',
  'tests/unit/blog-audit-analyzer.test.ts',
  'tests/unit/skill-learning-evidence.test.ts',
  'tests/unit/skill-learning-loop.test.ts',
]);

const APPROVED_PUBLIC_REPOSITORIES = new Set(['github.com/nguyennguyenit/nguyennlt.com']);

const SHA256_PATTERN = /^[a-f0-9]{64}$/;
const GIT_OBJECT_PATTERN = /^[a-f0-9]{40}$/;
const ID_PATTERN = /^[a-z][a-z0-9-]{2,127}$/;
const FORBIDDEN_PRIVATE_KEYS = new Set([
  'rawsession',
  'rawsessionjsonl',
  'privateprompt',
  'systemprompt',
  'secret',
  'credential',
  'token',
]);
const PRIVATE_VALUE_PATTERNS = [
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/i,
  /\b(?:sk|ghp|github_pat)_[A-Za-z0-9_-]{16,}\b/,
  /\b(?:system|developer|private) prompt\s*:/i,
  /(?:^|\s)\/Users\/[^\s]+/,
];

export class SkillLearningContractError extends Error {
  constructor(code, message, details = []) {
    super(message);
    this.name = 'SkillLearningContractError';
    this.code = code;
    this.details = details;
  }
}

function canonicalize(value, seen, location) {
  if (value === null || typeof value === 'string' || typeof value === 'boolean') {
    return value;
  }
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) {
      throw new SkillLearningContractError(
        'NON_CANONICAL_NUMBER',
        `${location} must contain only finite numbers`,
      );
    }
    return Object.is(value, -0) ? 0 : value;
  }
  if (Array.isArray(value)) {
    if (seen.has(value)) {
      throw new SkillLearningContractError('CYCLIC_VALUE', `${location} is cyclic`);
    }
    seen.add(value);
    const result = value.map((item, index) => canonicalize(item, seen, `${location}[${index}]`));
    seen.delete(value);
    return result;
  }
  if (typeof value === 'object' && value !== null) {
    const prototype = Object.getPrototypeOf(value);
    if (prototype !== Object.prototype && prototype !== null) {
      throw new SkillLearningContractError(
        'NON_JSON_VALUE',
        `${location} must contain plain JSON objects`,
      );
    }
    if (seen.has(value)) {
      throw new SkillLearningContractError('CYCLIC_VALUE', `${location} is cyclic`);
    }
    seen.add(value);
    const result = {};
    for (const key of Object.keys(value).sort()) {
      if (value[key] === undefined) {
        throw new SkillLearningContractError(
          'UNDEFINED_VALUE',
          `${location}.${key} must not be undefined`,
        );
      }
      result[key] = canonicalize(value[key], seen, `${location}.${key}`);
    }
    seen.delete(value);
    return result;
  }
  throw new SkillLearningContractError(
    'NON_JSON_VALUE',
    `${location} must contain only plain JSON values`,
  );
}

export function canonicalJson(value) {
  return JSON.stringify(canonicalize(value, new WeakSet(), '$'));
}

export function contentHash(value) {
  return createHash('sha256').update(canonicalJson(value), 'utf8').digest('hex');
}

const sha256 = z.string().regex(SHA256_PATTERN, 'must be a lowercase SHA-256 digest');
const gitObject = z.string().regex(GIT_OBJECT_PATTERN, 'must be a full Git object id');
const identifier = z.string().regex(ID_PATTERN, 'must be a stable kebab-case identifier');
const nonEmpty = z
  .string()
  .min(1)
  .refine((value) => value === value.trim(), 'must not contain surrounding whitespace');
const isoTimestamp = z.iso.datetime({ offset: true });

function safeRelativePath(value) {
  if (typeof value !== 'string' || value.trim() === '') return false;
  let decoded;
  try {
    decoded = decodeURIComponent(value).replaceAll('\\', '/');
  } catch {
    return false;
  }
  return (
    !path.posix.isAbsolute(decoded) &&
    !/^[A-Za-z]:\//.test(decoded) &&
    !decoded.split('/').includes('..')
  );
}

const repositoryPath = z
  .string()
  .refine(safeRelativePath, 'must be a repository-relative path without traversal');

function candidatePathList(fieldName) {
  return z
    .array(repositoryPath)
    .min(1)
    .refine(
      (files) => files.every((file) => CANDIDATE_PATHS.has(file)),
      `${fieldName} contains a path outside the candidate allowlist`,
    );
}

const producer = z
  .object({
    name: identifier,
    runId: identifier,
    role: z.enum([
      'controller',
      'host-adapter',
      'reviewer',
      'auditor',
      'approval-ingress',
      'promotion-tool',
    ]),
  })
  .strict();

const rootBinding = z
  .object({
    kind: z.enum([
      'git-worktree',
      'repository-directory',
      'external-private-store',
      'external-approval-store',
    ]),
    realpathHash: sha256,
    writableBy: z.enum([
      'none',
      'controller',
      'host-adapter',
      'approval-ingress',
      'promotion-tool',
    ]),
    gitCommit: gitObject.optional(),
    gitTree: gitObject.optional(),
  })
  .strict()
  .superRefine((value, context) => {
    const hasGitIdentity = value.gitCommit !== undefined || value.gitTree !== undefined;
    if (value.kind === 'git-worktree' && (!value.gitCommit || !value.gitTree)) {
      context.addIssue({
        code: 'custom',
        message: 'git-worktree requires gitCommit and gitTree',
      });
    }
    if (value.kind !== 'git-worktree' && hasGitIdentity) {
      context.addIssue({
        code: 'custom',
        message: 'only git-worktree may carry Git identity',
      });
    }
  });

const rootBindings = z
  .object({
    controllerRoot: rootBinding,
    baselineRoot: rootBinding.optional(),
    candidateRoot: rootBinding.optional(),
    reportsRoot: rootBinding.optional(),
    privateStoreRoot: rootBinding.optional(),
    approvalEvidenceRoot: rootBinding.optional(),
  })
  .strict();

const ROOT_SPECS = Object.freeze({
  controllerRoot: { kind: 'git-worktree', writableBy: 'controller' },
  baselineRoot: { kind: 'git-worktree', writableBy: 'none' },
  candidateRoot: { kind: 'git-worktree', writableBy: 'none' },
  reportsRoot: { kind: 'repository-directory', writableBy: 'controller' },
  privateStoreRoot: { kind: 'external-private-store', writableBy: 'host-adapter' },
  approvalEvidenceRoot: {
    kind: 'external-approval-store',
    writableBy: 'approval-ingress',
  },
});

const RECORD_POLICY = Object.freeze({
  'eval-case': { role: 'controller', roots: ['controllerRoot'] },
  'corpus-manifest': { role: 'controller', roots: ['controllerRoot'] },
  'learning-event': { role: 'controller', roots: ['controllerRoot'] },
  'candidate-manifest': {
    role: 'controller',
    roots: ['controllerRoot', 'baselineRoot', 'candidateRoot'],
  },
  'execution-receipt': {
    role: 'host-adapter',
    roots: ['controllerRoot', 'baselineRoot', 'candidateRoot', 'privateStoreRoot'],
  },
  'artifact-manifest': {
    role: 'host-adapter',
    roots: ['controllerRoot', 'privateStoreRoot'],
  },
  'blind-mapping-commitment': {
    role: 'host-adapter',
    roots: ['controllerRoot', 'privateStoreRoot'],
  },
  'pairwise-review': {
    role: 'reviewer',
    roots: ['controllerRoot', 'reportsRoot', 'privateStoreRoot'],
  },
  'independent-audit': {
    role: 'auditor',
    roots: ['controllerRoot', 'reportsRoot', 'privateStoreRoot'],
  },
  'approval-challenge': {
    role: 'controller',
    roots: ['controllerRoot', 'approvalEvidenceRoot'],
  },
  'owner-approval': {
    role: 'approval-ingress',
    roots: ['controllerRoot', 'approvalEvidenceRoot'],
  },
  'promotion-ticket': { role: 'controller', roots: ['controllerRoot'] },
  'promotion-receipt': {
    role: 'promotion-tool',
    roots: ['controllerRoot', 'reportsRoot'],
  },
  'monitoring-event': { role: 'controller', roots: ['controllerRoot', 'reportsRoot'] },
});

function assertRecordPolicy(kind, value) {
  const policy = RECORD_POLICY[kind];
  if (value.producer.role !== policy.role) {
    throw new SkillLearningContractError(
      'INVALID_PRODUCER_ROLE',
      `${kind} producer role must be ${policy.role}`,
    );
  }
  const actualNames = Object.keys(value.rootBindings).sort();
  const expectedNames = [...policy.roots].sort();
  if (
    actualNames.length !== expectedNames.length ||
    actualNames.some((name, index) => name !== expectedNames[index])
  ) {
    throw new SkillLearningContractError(
      'INVALID_ROOT_POLICY',
      `${kind} root bindings must be exactly: ${expectedNames.join(', ')}`,
    );
  }
  for (const name of expectedNames) {
    const expected = ROOT_SPECS[name];
    const actual = value.rootBindings[name];
    if (actual.kind !== expected.kind || actual.writableBy !== expected.writableBy) {
      throw new SkillLearningContractError(
        'INVALID_ROOT_AUTHORITY',
        `${kind} ${name} must be ${expected.kind}/${expected.writableBy}`,
      );
    }
  }
  const rootHashes = expectedNames.map((name) => value.rootBindings[name].realpathHash);
  if (new Set(rootHashes).size !== rootHashes.length) {
    throw new SkillLearningContractError(
      'OVERLAPPING_ROOT_BINDINGS',
      `${kind} root bindings must identify non-overlapping realpaths`,
    );
  }
}

function commonFields(kind) {
  return {
    schemaVersion: z.literal(SCHEMA_VERSION),
    kind: z.literal(kind),
    id: identifier,
    producer,
    rootBindings,
  };
}

const lineRange = z
  .object({
    start: z.number().int().positive(),
    end: z.number().int().positive(),
  })
  .strict()
  .refine((value) => value.end >= value.start, 'line range end must be at least start');

const replaySource = z
  .object({
    repository: nonEmpty,
    revision: gitObject,
    path: repositoryPath,
    sourceBlobSha256: sha256,
    extractorId: z.literal('line-range-v1'),
    lineRanges: z.array(lineRange).min(1),
  })
  .strict();

const replayArtifact = z
  .object({
    fixturePath: repositoryPath,
    sha256,
    source: replaySource,
    assets: z.array(
      z
        .object({
          path: repositoryPath,
          revision: gitObject,
          sha256,
          byteLength: z.number().int().positive(),
        })
        .strict(),
    ),
  })
  .strict();

const expectedValue = z.union([z.string(), z.number(), z.boolean()]);

const hardAssertion = z
  .object({
    id: identifier,
    type: z.enum(['content-contract', 'mechanical-check', 'visual-validator', 'provenance']),
    evaluatorId: identifier,
    expected: z
      .object({
        failure: expectedValue,
        accepted: expectedValue,
      })
      .strict(),
  })
  .strict();

const eli10Review = z
  .object({
    question: nonEmpty.max(600),
    acceptance: nonEmpty.max(600),
    rejection: z.array(nonEmpty.max(240)).min(1),
  })
  .strict();

const interpretationProvenance = z
  .object({
    sourceSkill: z
      .object({
        path: repositoryPath,
        sha256,
      })
      .strict(),
    interpretationApprovedBy: z.literal('owner'),
    decisionRef: nonEmpty.max(240),
  })
  .strict();

const privacy = z
  .object({
    sanitized: z.literal(true),
    containsRawSession: z.literal(false),
    containsPrivatePrompt: z.literal(false),
    allowedFields: z.array(identifier).min(1),
  })
  .strict();

const evalCaseSchema = z
  .object({
    ...commonFields('eval-case'),
    domain: z.enum(['prose', 'visual']),
    title: nonEmpty.max(160),
    expectedClassification: z.enum(LEARNING_CLASSIFICATIONS),
    requiredSkillPaths: z.array(repositoryPath).min(1),
    replay: z
      .object({
        failure: replayArtifact,
        accepted: replayArtifact,
      })
      .strict(),
    hardAssertions: z.array(hardAssertion).min(1),
    eli10Review,
    provenance: interpretationProvenance,
    privacy,
  })
  .strict();

const frozenFileSchema = z
  .object({
    path: repositoryPath,
    sha256,
  })
  .strict();

function sortedUniqueFiles(files, context) {
  const paths = files.map((file) => file.path);
  if (new Set(paths).size !== paths.length) {
    context.addIssue({
      code: 'custom',
      message: 'file paths must be unique',
    });
  }
  const sorted = [...paths].sort();
  if (paths.some((item, index) => item !== sorted[index])) {
    context.addIssue({
      code: 'custom',
      message: 'file paths must be sorted',
    });
  }
}

const corpusManifestSchema = z
  .object({
    ...commonFields('corpus-manifest'),
    corpusVersion: z.number().int().positive(),
    authoringBaseCommit: gitObject,
    authoringBaseTree: gitObject,
    skillFiles: z
      .array(frozenFileSchema)
      .length(FROZEN_SKILL_PATHS.length)
      .superRefine(sortedUniqueFiles),
    evaluatorFiles: z
      .array(frozenFileSchema)
      .length(FROZEN_EVALUATOR_PATHS.length)
      .superRefine(sortedUniqueFiles),
    evaluationPolicy: z
      .object({
        pairsPerCase: z.literal(2),
      })
      .strict(),
    cases: z.array(evalCaseSchema).min(1),
  })
  .strict();

const classification = z.enum(LEARNING_CLASSIFICATIONS);
const learningState = z.enum(LEARNING_STATES);

const learningEventSchema = z
  .object({
    ...commonFields('learning-event'),
    classification,
    fromState: learningState,
    toState: learningState,
    evidenceHashes: z.array(sha256).min(1),
    toolBugTested: z.boolean().optional(),
  })
  .strict();

const candidateManifestSchema = z
  .object({
    ...commonFields('candidate-manifest'),
    classification: z.enum(['skill-gap', 'tool-bug']),
    rootCause: nonEmpty.max(1000),
    reproducedEventHash: sha256,
    toolBugTestEvidenceHash: sha256.optional(),
    baseCommit: gitObject,
    baseTree: gitObject,
    corpusHash: sha256,
    evaluatorHash: sha256,
    candidateTree: gitObject,
    changedFiles: candidatePathList('changedFiles'),
    skillFiles: z
      .array(frozenFileSchema)
      .length(FROZEN_SKILL_PATHS.length)
      .superRefine(sortedUniqueFiles),
  })
  .strict();

const loadedSkill = z
  .object({
    path: repositoryPath,
    sha256,
  })
  .strict();

const executionReceiptSchema = z
  .object({
    ...commonFields('execution-receipt'),
    candidateHash: sha256,
    corpusHash: sha256,
    evaluatorHash: sha256,
    artifactManifestHash: sha256,
    caseId: identifier,
    pairIndex: z.number().int().nonnegative(),
    armRole: z.enum(['baseline', 'candidate']),
    armId: identifier,
    modelId: nonEmpty,
    runtimeVersion: nonEmpty,
    argumentVectorHash: sha256,
    systemPromptHash: sha256,
    developerPromptHash: sha256,
    toolCatalogHash: sha256,
    environmentHash: sha256,
    networkPolicy: z.literal('inference-only'),
    sandboxPolicy: z.literal('read-only'),
    isolatedProcess: z.literal(true),
    loadedSkills: z.array(loadedSkill).min(1),
    artifactHashes: z.array(sha256).min(1),
  })
  .strict();

const artifactManifestSchema = z
  .object({
    ...commonFields('artifact-manifest'),
    candidateHash: sha256,
    corpusHash: sha256,
    artifacts: z
      .array(
        z
          .object({
            id: identifier,
            opaqueLocatorHash: sha256,
            sha256,
            byteLength: z.number().int().positive(),
            retentionDeadline: isoTimestamp,
            deleted: z.boolean(),
          })
          .strict(),
      )
      .min(1),
  })
  .strict();

const blindMappingCommitmentSchema = z
  .object({
    ...commonFields('blind-mapping-commitment'),
    candidateHash: sha256,
    corpusHash: sha256,
    seedCommitmentHash: sha256,
    mappingHash: sha256,
    pairs: z
      .array(
        z
          .object({
            caseId: identifier,
            pairIndex: z.number().int().nonnegative(),
            opaqueArmIds: z.array(identifier).length(2),
          })
          .strict(),
      )
      .min(1),
  })
  .strict();

const pairwiseReviewSchema = z
  .object({
    ...commonFields('pairwise-review'),
    candidateHash: sha256,
    corpusHash: sha256,
    caseId: identifier,
    executionReceiptHashes: z.array(sha256).length(2),
    blindMappingCommitmentHash: sha256,
    packetHash: sha256,
    reviewerRunId: identifier,
    pairIndex: z.number().int().nonnegative(),
    verdict: z.enum(['a', 'b', 'tie', 'blocked']),
    rationale: nonEmpty.max(1000),
    sealedHash: sha256,
  })
  .strict();

const independentAuditSchema = z
  .object({
    ...commonFields('independent-audit'),
    candidateHash: sha256,
    corpusHash: sha256,
    executionReceiptHashes: z.array(sha256).min(2),
    pairwiseReviewHashes: z.array(sha256).min(1),
    auditorSkillTreeHash: sha256,
    auditorRunId: identifier,
    generationRunIds: z.array(identifier).min(2),
    opaqueInputHash: sha256,
    verdict: z.enum(['pass', 'revise', 'blocked']),
    writePolicy: z.literal('none'),
    sealedHash: sha256,
  })
  .strict()
  .superRefine((value, context) => {
    if (value.generationRunIds.includes(value.auditorRunId)) {
      context.addIssue({
        code: 'custom',
        path: ['auditorRunId'],
        message: 'auditorRunId must differ from generation run IDs',
      });
    }
  });

const approvalChallengeSchema = z
  .object({
    ...commonFields('approval-challenge'),
    candidateHash: sha256,
    corpusHash: sha256,
    executionReceiptHashes: z.array(sha256).min(2),
    pairwiseReviewHashes: z.array(sha256).min(1),
    independentAuditHash: sha256,
    displayedDiffHash: sha256,
    nonceHash: sha256,
    issuedAt: isoTimestamp,
    state: z.literal('issued'),
  })
  .strict();

const ownerApprovalSchema = z
  .object({
    ...commonFields('owner-approval'),
    candidateHash: sha256,
    corpusHash: sha256,
    executionReceiptHashes: z.array(sha256).min(2),
    pairwiseReviewHashes: z.array(sha256).min(1),
    independentAuditHash: sha256,
    approvalChallengeHash: sha256,
    nonceHash: sha256,
    userRoleEventHash: sha256,
    displayedDiffHash: sha256,
    approvedAt: isoTimestamp,
    approved: z.literal(true),
  })
  .strict();

const userRoleTaskEventSchema = z
  .object({
    schemaVersion: z.literal(SCHEMA_VERSION),
    kind: z.literal('user-role-task-event'),
    actorRole: z.literal('user'),
    action: z.literal('approve'),
    occurredAt: isoTimestamp,
    approvalChallengeHash: sha256,
    candidateHash: sha256,
    corpusHash: sha256,
    displayedDiffHash: sha256,
    nonceHash: sha256,
    approvalEvidenceRoot: rootBinding,
  })
  .strict();

const promotionTicketSchema = z
  .object({
    ...commonFields('promotion-ticket'),
    candidateHash: sha256,
    corpusHash: sha256,
    ownerApprovalHash: sha256,
    destinationManifestHash: sha256,
    allowedPaths: candidatePathList('allowedPaths'),
  })
  .strict();

const promotionReceiptSchema = z
  .object({
    ...commonFields('promotion-receipt'),
    promotionTicketHash: sha256,
    transactionId: identifier,
    status: z.enum(['applied', 'rolled-back', 'blocked']),
    destinationPreHashes: z.record(repositoryPath, sha256),
    destinationPostHashes: z.record(repositoryPath, sha256),
    journalHash: sha256,
  })
  .strict();

const monitoringEventSchema = z
  .object({
    ...commonFields('monitoring-event'),
    promotionReceiptHash: sha256,
    eligibleRunHash: sha256,
    promotedTreeHash: gitObject,
    runNumber: z.number().int().min(1).max(3),
    outcome: z.enum(['pass', 'regression', 'blocked']),
    evidenceHashes: z.array(sha256).min(1),
  })
  .strict();

const CONTRACT_SCHEMAS = new Map([
  ['eval-case', evalCaseSchema],
  ['corpus-manifest', corpusManifestSchema],
  ['learning-event', learningEventSchema],
  ['candidate-manifest', candidateManifestSchema],
  ['execution-receipt', executionReceiptSchema],
  ['artifact-manifest', artifactManifestSchema],
  ['blind-mapping-commitment', blindMappingCommitmentSchema],
  ['pairwise-review', pairwiseReviewSchema],
  ['independent-audit', independentAuditSchema],
  ['approval-challenge', approvalChallengeSchema],
  ['owner-approval', ownerApprovalSchema],
  ['promotion-ticket', promotionTicketSchema],
  ['promotion-receipt', promotionReceiptSchema],
  ['monitoring-event', monitoringEventSchema],
]);

function findForbiddenPrivateKey(value, location = '$') {
  if (Array.isArray(value)) {
    for (const [index, item] of value.entries()) {
      const found = findForbiddenPrivateKey(item, `${location}[${index}]`);
      if (found) return found;
    }
    return null;
  }
  if (!value || typeof value !== 'object') return null;
  for (const [key, item] of Object.entries(value)) {
    const normalized = key.replace(/[^a-z0-9]/gi, '').toLowerCase();
    if (FORBIDDEN_PRIVATE_KEYS.has(normalized)) return `${location}.${key}`;
    const found = findForbiddenPrivateKey(item, `${location}.${key}`);
    if (found) return found;
  }
  return null;
}

function findForbiddenPrivateValue(value, location = '$') {
  if (typeof value === 'string') {
    return PRIVATE_VALUE_PATTERNS.some((pattern) => pattern.test(value)) ? location : null;
  }
  if (Array.isArray(value)) {
    for (const [index, item] of value.entries()) {
      const found = findForbiddenPrivateValue(item, `${location}[${index}]`);
      if (found) return found;
    }
    return null;
  }
  if (!value || typeof value !== 'object') return null;
  for (const [key, item] of Object.entries(value)) {
    const found = findForbiddenPrivateValue(item, `${location}.${key}`);
    if (found) return found;
  }
  return null;
}

function formatIssues(error) {
  return error.issues.map((issue) => {
    const location = issue.path.length ? issue.path.join('.') : '$';
    if (issue.code === 'unrecognized_keys') {
      return `${location}: unknown field(s): ${issue.keys.join(', ')}`;
    }
    return `${location}: ${issue.message}`;
  });
}

export function assertLearningTransition({
  classification: finding,
  fromState,
  toState,
  toolBugTested = false,
}) {
  if (!LEARNING_CLASSIFICATIONS.includes(finding)) {
    throw new SkillLearningContractError(
      'INVALID_CLASSIFICATION',
      `unknown classification: ${finding}`,
    );
  }
  const fromIndex = LEARNING_STATES.indexOf(fromState);
  const toIndex = LEARNING_STATES.indexOf(toState);
  if (fromIndex < 0 || toIndex !== fromIndex + 1) {
    throw new SkillLearningContractError(
      'INVALID_TRANSITION',
      `invalid learning transition: ${fromState} -> ${toState}`,
    );
  }
  if (toState === 'candidate') {
    if (!['skill-gap', 'tool-bug'].includes(finding)) {
      throw new SkillLearningContractError(
        'INELIGIBLE_CANDIDATE',
        `${finding} cannot enter candidate state`,
      );
    }
    if (finding === 'tool-bug' && !toolBugTested) {
      throw new SkillLearningContractError(
        'UNTESTED_TOOL_BUG',
        'tool-bug must be tested before entering candidate state',
      );
    }
  }
  return true;
}

/**
 * Validate one persisted contract by its explicit kind.
 *
 * @param {string} kind
 * @param {unknown} value
 * @returns {any}
 */
export function validateContract(kind, value) {
  const schema = CONTRACT_SCHEMAS.get(kind);
  if (!schema) {
    throw new SkillLearningContractError('UNKNOWN_KIND', `unknown contract kind: ${kind}`);
  }
  const privateKey = findForbiddenPrivateKey(value);
  if (privateKey) {
    throw new SkillLearningContractError(
      'PRIVATE_PAYLOAD_FIELD',
      `forbidden raw/private payload field: ${privateKey}`,
    );
  }
  const privateValue = findForbiddenPrivateValue(value);
  if (privateValue) {
    throw new SkillLearningContractError(
      'PRIVATE_PAYLOAD_VALUE',
      `private or sensitive-looking value is forbidden at ${privateValue}`,
    );
  }
  const result = schema.safeParse(value);
  if (!result.success) {
    const details = formatIssues(result.error);
    throw new SkillLearningContractError(
      'INVALID_CONTRACT',
      `${kind} contract invalid: ${details.join('; ')}`,
      details,
    );
  }
  if (kind === 'learning-event') {
    assertLearningTransition({
      classification: result.data.classification,
      fromState: result.data.fromState,
      toState: result.data.toState,
      toolBugTested: result.data.toolBugTested,
    });
  }
  assertRecordPolicy(kind, result.data);
  return result.data;
}

/**
 * Validate a corpus manifest and its embedded eval cases.
 *
 * @param {unknown} value
 * @returns {any}
 */
export function validateCorpus(value) {
  const corpus = validateContract('corpus-manifest', value);
  const ids = new Set();
  const frozenSkillPaths = new Set(corpus.skillFiles.map((item) => item.path));
  for (const item of corpus.cases) {
    if (ids.has(item.id)) {
      throw new SkillLearningContractError(
        'DUPLICATE_CASE_ID',
        `duplicate eval case id: ${item.id}`,
      );
    }
    ids.add(item.id);
    if (
      new Set(item.requiredSkillPaths).size !== item.requiredSkillPaths.length ||
      item.requiredSkillPaths.some((skillPath) => !frozenSkillPaths.has(skillPath))
    ) {
      throw new SkillLearningContractError(
        'INVALID_REQUIRED_SKILL_PATHS',
        `eval case ${item.id} requiredSkillPaths must be unique frozen skill paths`,
      );
    }
    for (const arm of ['failure', 'accepted']) {
      const assetPaths = item.replay[arm].assets.map((asset) => asset.path);
      if (new Set(assetPaths).size !== assetPaths.length) {
        throw new SkillLearningContractError(
          'DUPLICATE_REPLAY_ASSET',
          `eval case ${item.id}/${arm} replay assets must be unique`,
        );
      }
    }
  }
  return corpus;
}

export function corpusHash(value) {
  validateCorpus(value);
  return contentHash(value);
}

export function evaluatorBundleHash(value) {
  const corpus = validateCorpus(value);
  return contentHash({
    kind: 'evaluator-bundle-v1',
    schemaVersion: SCHEMA_VERSION,
    files: corpus.evaluatorFiles,
  });
}

export function contractHash(kind, value) {
  validateContract(kind, value);
  return contentHash(value);
}

function sha256File(filePath) {
  return createHash('sha256').update(readFileSync(filePath)).digest('hex');
}

export function verifyFrozenFiles(value, repositoryRoot) {
  const corpus = validateCorpus(value);
  const root = path.resolve(repositoryRoot);

  for (const item of [...corpus.skillFiles, ...corpus.evaluatorFiles]) {
    const file = path.resolve(root, item.path);
    const relative = path.relative(root, file);
    if (relative.startsWith('..') || path.isAbsolute(relative)) {
      throw new SkillLearningContractError(
        'FROZEN_FILE_ESCAPE',
        `frozen file escapes repository root: ${item.path}`,
      );
    }

    let actual;
    try {
      actual = sha256File(file);
    } catch (error) {
      throw new SkillLearningContractError(
        'FROZEN_FILE_MISSING',
        `frozen file cannot be read: ${item.path}`,
        [error instanceof Error ? error.message : String(error)],
      );
    }
    if (actual !== item.sha256) {
      throw new SkillLearningContractError(
        'FROZEN_FILE_HASH_MISMATCH',
        `frozen file hash mismatch: ${item.path}`,
        [`expected ${item.sha256}`, `actual ${actual}`],
      );
    }
  }

  return {
    verifiedSkills: corpus.skillFiles.length,
    verifiedEvaluators: corpus.evaluatorFiles.length,
  };
}

function sha256Bytes(value) {
  return createHash('sha256').update(value).digest('hex');
}

function exactPathInventory(files, expectedPaths, label) {
  const actual = files.map((item) => item.path);
  if (
    actual.length !== expectedPaths.length ||
    actual.some((item, index) => item !== expectedPaths[index])
  ) {
    throw new SkillLearningContractError(
      'FROZEN_INVENTORY_MISMATCH',
      `${label} inventory must match the declared exact path set`,
    );
  }
}

function repositoryFile(repositoryRoot, relativePath) {
  const root = path.resolve(repositoryRoot);
  const file = path.resolve(root, relativePath);
  const relative = path.relative(root, file);
  if (relative.startsWith('..') || path.isAbsolute(relative)) {
    throw new SkillLearningContractError(
      'REPOSITORY_PATH_ESCAPE',
      `path escapes repository root: ${relativePath}`,
    );
  }
  return file;
}

function extractLineRanges(blob, ranges) {
  const lines = blob.toString('utf8').split('\n');
  const parts = [];
  for (const range of ranges) {
    if (range.end > lines.length) {
      throw new SkillLearningContractError(
        'SOURCE_RANGE_INVALID',
        `source line range ${range.start}-${range.end} exceeds blob length`,
      );
    }
    parts.push(`${lines.slice(range.start - 1, range.end).join('\n')}\n`);
  }
  return Buffer.from(parts.join(''), 'utf8');
}

function verifyReplayArtifact(artifact, repositoryRoot, readGitBlob) {
  if (!APPROVED_PUBLIC_REPOSITORIES.has(artifact.source.repository)) {
    throw new SkillLearningContractError(
      'UNAPPROVED_PUBLIC_SOURCE',
      `replay source repository is not in the public source allowlist: ${artifact.source.repository}`,
    );
  }
  const fixturePath = repositoryFile(repositoryRoot, artifact.fixturePath);
  let fixture;
  try {
    fixture = readFileSync(fixturePath);
  } catch (error) {
    throw new SkillLearningContractError(
      'REPLAY_FIXTURE_MISSING',
      `replay fixture cannot be read: ${artifact.fixturePath}`,
      [error instanceof Error ? error.message : String(error)],
    );
  }
  const fixtureHash = sha256Bytes(fixture);
  if (fixtureHash !== artifact.sha256) {
    throw new SkillLearningContractError(
      'REPLAY_FIXTURE_HASH_MISMATCH',
      `replay fixture hash mismatch: ${artifact.fixturePath}`,
    );
  }
  let sourceBlob;
  try {
    sourceBlob = Buffer.from(readGitBlob(artifact.source));
  } catch (error) {
    throw new SkillLearningContractError(
      'PUBLIC_SOURCE_UNRESOLVED',
      `cannot resolve public Git source ${artifact.source.revision}:${artifact.source.path}`,
      [error instanceof Error ? error.message : String(error)],
    );
  }
  if (sha256Bytes(sourceBlob) !== artifact.source.sourceBlobSha256) {
    throw new SkillLearningContractError(
      'SOURCE_BLOB_HASH_MISMATCH',
      `public Git source blob hash mismatch: ${artifact.source.path}`,
    );
  }
  const extracted = extractLineRanges(sourceBlob, artifact.source.lineRanges);
  if (!fixture.equals(extracted)) {
    throw new SkillLearningContractError(
      'SOURCE_EXTRACTION_MISMATCH',
      `replay fixture is not the declared deterministic source extraction: ${artifact.fixturePath}`,
    );
  }
  const verifiedAssets = [];
  for (const asset of artifact.assets) {
    let bytes;
    try {
      bytes = Buffer.from(readGitBlob(asset));
    } catch (error) {
      throw new SkillLearningContractError(
        'REPLAY_ASSET_UNRESOLVED',
        `cannot resolve replay asset ${asset.revision}:${asset.path}`,
        [error instanceof Error ? error.message : String(error)],
      );
    }
    if (bytes.byteLength !== asset.byteLength || sha256Bytes(bytes) !== asset.sha256) {
      throw new SkillLearningContractError(
        'REPLAY_ASSET_IDENTITY_MISMATCH',
        `replay asset bytes do not match declared hash/length: ${asset.path}`,
      );
    }
    verifiedAssets.push(asset);
  }
  return { fixture, verifiedAssets };
}

export function verifyCorpusIntegrity(value, { repositoryRoot, readGitBlob, evaluators }) {
  if (typeof readGitBlob !== 'function') {
    throw new SkillLearningContractError(
      'MISSING_GIT_READER',
      'verifyCorpusIntegrity requires a non-shell Git blob reader',
    );
  }
  const corpus = validateCorpus(value);
  exactPathInventory(corpus.skillFiles, FROZEN_SKILL_PATHS, 'skill');
  exactPathInventory(corpus.evaluatorFiles, FROZEN_EVALUATOR_PATHS, 'evaluator');
  verifyFrozenFiles(corpus, repositoryRoot);
  const skillByPath = new Map(corpus.skillFiles.map((item) => [item.path, item.sha256]));
  let verifiedReplayArtifacts = 0;
  for (const evalCase of corpus.cases) {
    const sourceSkill = evalCase.provenance.sourceSkill;
    if (skillByPath.get(sourceSkill.path) !== sourceSkill.sha256) {
      throw new SkillLearningContractError(
        'SOURCE_SKILL_MISMATCH',
        `eval case ${evalCase.id} source skill is not frozen by exact path/hash`,
      );
    }
    for (const assertion of evalCase.hardAssertions) {
      if (typeof evaluators?.[assertion.evaluatorId] !== 'function') {
        throw new SkillLearningContractError(
          'EVALUATOR_MISSING',
          `eval case ${evalCase.id} references missing evaluator ${assertion.evaluatorId}`,
        );
      }
    }
    for (const arm of ['failure', 'accepted']) {
      verifyReplayArtifact(evalCase.replay[arm], repositoryRoot, readGitBlob);
      verifiedReplayArtifacts += 1;
    }
  }
  return {
    verifiedSkills: corpus.skillFiles.length,
    verifiedEvaluators: corpus.evaluatorFiles.length,
    verifiedReplayArtifacts,
  };
}

function assertExactResultIds(results, assertions, caseId, evaluatorId) {
  if (!Array.isArray(results)) {
    throw new SkillLearningContractError(
      'INVALID_EVALUATOR_RESULT',
      `${caseId}/${evaluatorId} must return an array of assertion results`,
    );
  }
  const actualIds = results.map((item) => item?.id);
  const expectedIds = assertions.map((item) => item.id);
  if (new Set(actualIds).size !== actualIds.length) {
    throw new SkillLearningContractError(
      'DUPLICATE_EVALUATOR_RESULT',
      `${caseId}/${evaluatorId} returned duplicate result ids`,
    );
  }
  const actualSorted = [...actualIds].sort();
  const expectedSorted = [...expectedIds].sort();
  if (
    actualSorted.length !== expectedSorted.length ||
    actualSorted.some((item, index) => item !== expectedSorted[index])
  ) {
    throw new SkillLearningContractError(
      'EVALUATOR_RESULT_ID_MISMATCH',
      `${caseId}/${evaluatorId} returned missing or unexpected result ids`,
    );
  }
}

function sameJsonValue(left, right) {
  return canonicalJson(left) === canonicalJson(right);
}

export function replayCorpus(value, { repositoryRoot, readGitBlob, evaluators }) {
  const corpus = validateCorpus(value);
  verifyCorpusIntegrity(corpus, { repositoryRoot, readGitBlob, evaluators });
  const failedAssertions = [];
  let assertionCount = 0;
  for (const evalCase of corpus.cases) {
    const byEvaluator = new Map();
    for (const assertion of evalCase.hardAssertions) {
      const items = byEvaluator.get(assertion.evaluatorId) ?? [];
      items.push(assertion);
      byEvaluator.set(assertion.evaluatorId, items);
    }
    for (const arm of ['failure', 'accepted']) {
      const replay = evalCase.replay[arm];
      const bytes = readFileSync(repositoryFile(repositoryRoot, replay.fixturePath));
      const actualHash = sha256Bytes(bytes);
      if (actualHash !== replay.sha256) {
        throw new SkillLearningContractError(
          'REPLAY_FIXTURE_HASH_MISMATCH',
          `replay fixture hash mismatch: ${replay.fixturePath}`,
        );
      }
      const verifiedAssets = replay.assets.map((asset) => {
        if (typeof readGitBlob !== 'function') {
          throw new SkillLearningContractError(
            'MISSING_GIT_READER',
            'replayCorpus requires readGitBlob for replay asset verification',
          );
        }
        const assetBytes = Buffer.from(readGitBlob(asset));
        if (
          assetBytes.byteLength !== asset.byteLength ||
          sha256Bytes(assetBytes) !== asset.sha256
        ) {
          throw new SkillLearningContractError(
            'REPLAY_ASSET_IDENTITY_MISMATCH',
            `replay asset bytes do not match declared hash/length: ${asset.path}`,
          );
        }
        return asset;
      });
      for (const [evaluatorId, assertions] of byEvaluator) {
        const evaluator = evaluators?.[evaluatorId];
        if (typeof evaluator !== 'function') {
          throw new SkillLearningContractError(
            'EVALUATOR_MISSING',
            `missing evaluator ${evaluatorId}`,
          );
        }
        const results = evaluator({
          arm,
          bytes,
          caseId: evalCase.id,
          fixturePath: replay.fixturePath,
          verifiedAssets,
          sha256Matches: actualHash === replay.sha256,
        });
        assertExactResultIds(results, assertions, evalCase.id, evaluatorId);
        const resultById = new Map(results.map((item) => [item.id, item.value]));
        for (const assertion of assertions) {
          assertionCount += 1;
          const expected = assertion.expected[arm];
          const actual = resultById.get(assertion.id);
          if (!sameJsonValue(actual, expected)) {
            failedAssertions.push({
              caseId: evalCase.id,
              arm,
              assertionId: assertion.id,
              expected,
              actual,
            });
          }
        }
      }
    }
  }
  return { cases: corpus.cases, assertions: assertionCount, failedAssertions };
}

function resolveExactEvidence(resolveEvidence, hash, expectedKind) {
  const value = resolveEvidence(hash, expectedKind);
  if (!value) {
    throw new SkillLearningContractError(
      'EVIDENCE_UNRESOLVED',
      `cannot resolve ${expectedKind} evidence ${hash}`,
    );
  }
  if (contractHash(expectedKind, value) !== hash) {
    throw new SkillLearningContractError(
      'EVIDENCE_HASH_MISMATCH',
      `resolved ${expectedKind} evidence does not match ${hash}`,
    );
  }
  return value;
}

export function validateCandidateEligibility({ candidate, reproducedEvent, resolveEvidence }) {
  const validatedCandidate = validateContract('candidate-manifest', candidate);
  const validatedEvent = validateContract('learning-event', reproducedEvent);
  if (contractHash('learning-event', validatedEvent) !== validatedCandidate.reproducedEventHash) {
    throw new SkillLearningContractError(
      'REPRODUCED_EVENT_MISMATCH',
      'candidate does not bind the exact reproduced event',
    );
  }
  if (
    validatedEvent.toState !== 'reproduced' ||
    validatedEvent.classification !== validatedCandidate.classification
  ) {
    throw new SkillLearningContractError(
      'INELIGIBLE_REPRODUCTION',
      'candidate classification must match an event that reached reproduced state',
    );
  }
  if (validatedCandidate.classification === 'tool-bug') {
    const evidenceHash = validatedCandidate.toolBugTestEvidenceHash;
    if (!evidenceHash || !validatedEvent.evidenceHashes.includes(evidenceHash)) {
      throw new SkillLearningContractError(
        'TOOL_TEST_EVIDENCE_MISSING',
        'tool-bug candidate must bind exact tool test evidence from the reproduced event',
      );
    }
    resolveExactEvidence(resolveEvidence, evidenceHash, 'artifact-manifest');
  } else if (validatedCandidate.toolBugTestEvidenceHash) {
    throw new SkillLearningContractError(
      'UNEXPECTED_TOOL_TEST_EVIDENCE',
      'skill-gap candidate must not carry tool bug test evidence',
    );
  }
  return true;
}

function assertUniqueHashes(values, label) {
  if (new Set(values).size !== values.length) {
    throw new SkillLearningContractError('DUPLICATE_EVIDENCE', `${label} hashes must be unique`);
  }
}

function assertExactHashSet(actual, expected, label) {
  assertUniqueHashes(actual, label);
  assertUniqueHashes(expected, `expected ${label}`);
  const actualSorted = [...actual].sort();
  const expectedSorted = [...expected].sort();
  if (
    actualSorted.length !== expectedSorted.length ||
    actualSorted.some((item, index) => item !== expectedSorted[index])
  ) {
    throw new SkillLearningContractError(
      'EVIDENCE_SET_MISMATCH',
      `${label} hashes do not match the exact trusted evidence set`,
    );
  }
}

function assertFieldEqual(left, right, field, label) {
  if (!sameJsonValue(left[field], right[field])) {
    throw new SkillLearningContractError(
      'EVIDENCE_LINK_MISMATCH',
      `${label} ${field} does not match linked evidence`,
    );
  }
}

function assertRootIdentity(actual, expected, name, label) {
  if (!actual || !expected || !sameJsonValue(actual, expected)) {
    throw new SkillLearningContractError(
      'ROOT_IDENTITY_MISMATCH',
      `${label} ${name} root identity does not match the canonical binding`,
    );
  }
}

function assertRecordRootSet(records, expected, names, label) {
  for (const record of records) {
    for (const name of names) {
      assertRootIdentity(record.rootBindings[name], expected[name], name, label);
    }
  }
}

function assertExactFrozenFiles(actual, expected, label) {
  const actualPaths = actual.map((item) => item.path);
  const expectedPaths = expected.map((item) => item.path);
  if (new Set(actualPaths).size !== actualPaths.length) {
    throw new SkillLearningContractError(
      'DUPLICATE_FILE_BINDING',
      `${label} contains duplicate file paths`,
    );
  }
  if (
    actualPaths.length !== expectedPaths.length ||
    actualPaths.some((item, index) => item !== expectedPaths[index]) ||
    actual.some((item, index) => item.sha256 !== expected[index].sha256)
  ) {
    throw new SkillLearningContractError(
      'FILE_BINDING_MISMATCH',
      `${label} does not match the exact required path/hash inventory`,
    );
  }
}

function pairKey(caseId, pairIndex) {
  return `${caseId}:${pairIndex}`;
}

export function validateTrustedEvidenceBundle(bundle, options) {
  const { resolveEvidence, resolveArtifactBytes } = options;
  const priorApprovals = options.priorApprovals ?? [];
  if (typeof resolveEvidence !== 'function') {
    throw new SkillLearningContractError(
      'MISSING_RESOLVER',
      'trusted evidence requires a resolver',
    );
  }
  if (typeof resolveArtifactBytes !== 'function') {
    throw new SkillLearningContractError(
      'MISSING_ARTIFACT_RESOLVER',
      'trusted evidence requires an artifact byte resolver',
    );
  }
  const corpus = validateCorpus(bundle.corpus);
  const candidate = validateContract('candidate-manifest', bundle.candidate);
  validateCandidateEligibility({
    candidate,
    reproducedEvent: bundle.reproducedEvent,
    resolveEvidence,
  });
  const candidateHash = contractHash('candidate-manifest', candidate);
  const expectedCorpusHash = corpusHash(corpus);
  if (candidate.corpusHash !== expectedCorpusHash) {
    throw new SkillLearningContractError(
      'CORPUS_LINK_MISMATCH',
      'candidate corpus hash does not match the supplied corpus',
    );
  }
  const expectedEvaluatorHash = evaluatorBundleHash(corpus);
  if (candidate.evaluatorHash !== expectedEvaluatorHash) {
    throw new SkillLearningContractError(
      'EVALUATOR_BUNDLE_MISMATCH',
      'candidate evaluator hash does not match the frozen evaluator bundle',
    );
  }
  exactPathInventory(candidate.skillFiles, FROZEN_SKILL_PATHS, 'candidate skill');
  const baselineByPath = new Map(corpus.skillFiles.map((item) => [item.path, item.sha256]));
  const changedSkillPaths = candidate.skillFiles
    .filter((item) => baselineByPath.get(item.path) !== item.sha256)
    .map((item) => item.path);
  if (!sameJsonValue([...changedSkillPaths].sort(), [...candidate.changedFiles].sort())) {
    throw new SkillLearningContractError(
      'CANDIDATE_DELTA_MISMATCH',
      'candidate changedFiles must equal the exact skill byte delta',
    );
  }
  const baselineRoot = candidate.rootBindings.baselineRoot;
  const candidateRoot = candidate.rootBindings.candidateRoot;
  if (
    candidate.baseCommit !== baselineRoot.gitCommit ||
    candidate.baseTree !== baselineRoot.gitTree ||
    candidate.candidateTree !== candidateRoot.gitTree
  ) {
    throw new SkillLearningContractError(
      'CANDIDATE_GIT_IDENTITY_MISMATCH',
      'candidate Git identity must match the baseline and candidate root bindings',
    );
  }

  const artifacts = bundle.artifactManifests.map((item) =>
    validateContract('artifact-manifest', item),
  );
  const artifactHashes = artifacts.map((item) => contractHash('artifact-manifest', item));
  assertUniqueHashes(artifactHashes, 'artifact manifest');
  const artifactByHash = new Map(artifacts.map((item, index) => [artifactHashes[index], item]));
  for (const artifact of artifacts) {
    if (artifact.candidateHash !== candidateHash || artifact.corpusHash !== expectedCorpusHash) {
      throw new SkillLearningContractError(
        'ARTIFACT_LINK_MISMATCH',
        'artifact manifest candidate/corpus binding is stale',
      );
    }
    const artifactIds = artifact.artifacts.map((item) => item.id);
    const locators = artifact.artifacts.map((item) => item.opaqueLocatorHash);
    const byteHashes = artifact.artifacts.map((item) => item.sha256);
    assertUniqueHashes(artifactIds, 'artifact id');
    assertUniqueHashes(locators, 'artifact locator');
    assertUniqueHashes(byteHashes, 'artifact byte');
    for (const entry of artifact.artifacts) {
      if (entry.deleted) {
        throw new SkillLearningContractError(
          'ARTIFACT_DELETED',
          `artifact ${entry.id} was deleted before evidence validation`,
        );
      }
      const bytes = resolveArtifactBytes({
        opaqueLocatorHash: entry.opaqueLocatorHash,
        expectedSha256: entry.sha256,
        expectedByteLength: entry.byteLength,
      });
      if (!bytes) {
        throw new SkillLearningContractError(
          'ARTIFACT_BYTES_UNRESOLVED',
          `artifact bytes cannot be resolved for ${entry.id}`,
        );
      }
      const resolved = Buffer.from(bytes);
      if (resolved.byteLength !== entry.byteLength || sha256Bytes(resolved) !== entry.sha256) {
        throw new SkillLearningContractError(
          'ARTIFACT_BYTES_MISMATCH',
          `artifact bytes do not match declared hash/length for ${entry.id}`,
        );
      }
    }
  }

  const receipts = bundle.executionReceipts.map((item) =>
    validateContract('execution-receipt', item),
  );
  const receiptHashes = receipts.map((item) => contractHash('execution-receipt', item));
  assertUniqueHashes(receiptHashes, 'execution receipt');
  assertUniqueHashes(
    receipts.map((item) => item.producer.runId),
    'execution receipt run',
  );
  assertUniqueHashes(
    receipts.map((item) => item.armId),
    'execution receipt arm',
  );
  assertExactHashSet(
    receipts.map((item) => item.artifactManifestHash),
    artifactHashes,
    'artifact manifest',
  );
  const casesById = new Map(corpus.cases.map((item) => [item.id, item]));
  for (const receipt of receipts) {
    if (receipt.candidateHash !== candidateHash || receipt.corpusHash !== expectedCorpusHash) {
      throw new SkillLearningContractError(
        'RECEIPT_LINK_MISMATCH',
        'execution receipt candidate/corpus binding is stale',
      );
    }
    if (receipt.evaluatorHash !== expectedEvaluatorHash) {
      throw new SkillLearningContractError(
        'RECEIPT_EVALUATOR_MISMATCH',
        'execution receipt evaluator hash does not match the frozen evaluator bundle',
      );
    }
    const evalCase = casesById.get(receipt.caseId);
    if (!evalCase || receipt.pairIndex >= corpus.evaluationPolicy.pairsPerCase) {
      throw new SkillLearningContractError(
        'EXECUTION_COVERAGE_MISMATCH',
        `execution receipt references unknown case/pair ${receipt.caseId}/${receipt.pairIndex}`,
      );
    }
    const inventory = receipt.armRole === 'baseline' ? corpus.skillFiles : candidate.skillFiles;
    const inventoryByPath = new Map(inventory.map((item) => [item.path, item]));
    const expectedLoadedSkills = evalCase.requiredSkillPaths
      .map((skillPath) => inventoryByPath.get(skillPath))
      .sort((left, right) => left.path.localeCompare(right.path));
    const actualLoadedSkills = [...receipt.loadedSkills].sort((left, right) =>
      left.path.localeCompare(right.path),
    );
    assertExactFrozenFiles(actualLoadedSkills, expectedLoadedSkills, 'loaded skill');
    const manifest = artifactByHash.get(receipt.artifactManifestHash);
    if (!manifest) {
      throw new SkillLearningContractError(
        'ARTIFACT_MANIFEST_MISSING',
        'execution receipt does not bind a supplied artifact manifest',
      );
    }
    assertExactHashSet(
      receipt.artifactHashes,
      manifest.artifacts.map((item) => item.sha256),
      'receipt artifact',
    );
    resolveExactEvidence(resolveEvidence, receipt.artifactManifestHash, 'artifact-manifest');
  }

  const expectedPairKeys = [];
  for (const evalCase of corpus.cases) {
    for (let pairIndex = 0; pairIndex < corpus.evaluationPolicy.pairsPerCase; pairIndex += 1) {
      expectedPairKeys.push(pairKey(evalCase.id, pairIndex));
      const pairReceipts = receipts.filter(
        (item) => item.caseId === evalCase.id && item.pairIndex === pairIndex,
      );
      if (
        pairReceipts.length !== 2 ||
        new Set(pairReceipts.map((item) => item.armRole)).size !== 2
      ) {
        throw new SkillLearningContractError(
          'EXECUTION_PAIR_COVERAGE_MISMATCH',
          `case ${evalCase.id} pair ${pairIndex} requires one baseline and one candidate receipt`,
        );
      }
    }
  }

  const mapping = validateContract('blind-mapping-commitment', bundle.blindMapping);
  const mappingHash = contractHash('blind-mapping-commitment', mapping);
  if (mapping.candidateHash !== candidateHash || mapping.corpusHash !== expectedCorpusHash) {
    throw new SkillLearningContractError(
      'BLIND_MAPPING_LINK_MISMATCH',
      'blind mapping candidate/corpus binding is stale',
    );
  }
  const mappingKeys = mapping.pairs.map((item) => pairKey(item.caseId, item.pairIndex));
  assertExactHashSet(mappingKeys, expectedPairKeys, 'blind mapping pair coverage');
  for (const pair of mapping.pairs) {
    const pairReceipts = receipts.filter(
      (item) => item.caseId === pair.caseId && item.pairIndex === pair.pairIndex,
    );
    assertExactHashSet(
      pair.opaqueArmIds,
      pairReceipts.map((item) => item.armId),
      'blind mapping arm',
    );
  }

  const reviews = bundle.pairwiseReviews.map((item) => validateContract('pairwise-review', item));
  const reviewHashes = reviews.map((item) => contractHash('pairwise-review', item));
  assertUniqueHashes(reviewHashes, 'pairwise review');
  assertUniqueHashes(
    reviews.map((item) => item.reviewerRunId),
    'pairwise reviewer run',
  );
  assertExactHashSet(
    reviews.map((item) => pairKey(item.caseId, item.pairIndex)),
    expectedPairKeys,
    'pairwise review coverage',
  );
  for (const review of reviews) {
    if (
      review.candidateHash !== candidateHash ||
      review.corpusHash !== expectedCorpusHash ||
      review.blindMappingCommitmentHash !== mappingHash
    ) {
      throw new SkillLearningContractError(
        'PAIRWISE_REVIEW_LINK_MISMATCH',
        'pairwise review candidate/corpus/mapping binding is stale',
      );
    }
    assertUniqueHashes(review.executionReceiptHashes, 'pairwise review execution receipt');
    const pairReceipts = receipts.filter(
      (item) => item.caseId === review.caseId && item.pairIndex === review.pairIndex,
    );
    assertExactHashSet(
      review.executionReceiptHashes,
      pairReceipts.map((item) => contractHash('execution-receipt', item)),
      'pairwise review execution receipt',
    );
    for (const hash of review.executionReceiptHashes) {
      resolveExactEvidence(resolveEvidence, hash, 'execution-receipt');
    }
    resolveExactEvidence(
      resolveEvidence,
      review.blindMappingCommitmentHash,
      'blind-mapping-commitment',
    );
  }

  const audit = validateContract('independent-audit', bundle.independentAudit);
  const auditHash = contractHash('independent-audit', audit);
  if (audit.candidateHash !== candidateHash || audit.corpusHash !== expectedCorpusHash) {
    throw new SkillLearningContractError(
      'AUDIT_LINK_MISMATCH',
      'independent audit candidate/corpus binding is stale',
    );
  }
  assertExactHashSet(audit.executionReceiptHashes, receiptHashes, 'audit execution receipt');
  assertExactHashSet(audit.pairwiseReviewHashes, reviewHashes, 'audit pairwise review');
  assertExactHashSet(
    audit.generationRunIds,
    receipts.map((item) => item.producer.runId),
    'audit generation run',
  );
  if (reviews.some((review) => audit.generationRunIds.includes(review.reviewerRunId))) {
    throw new SkillLearningContractError(
      'REVIEWER_RUN_REUSE',
      'pairwise reviewer run must differ from generation runs',
    );
  }
  for (const hash of audit.executionReceiptHashes) {
    resolveExactEvidence(resolveEvidence, hash, 'execution-receipt');
  }
  for (const hash of audit.pairwiseReviewHashes) {
    resolveExactEvidence(resolveEvidence, hash, 'pairwise-review');
  }

  const challenge = validateContract('approval-challenge', bundle.challenge);
  const challengeHash = contractHash('approval-challenge', challenge);
  for (const field of ['candidateHash', 'corpusHash']) {
    assertFieldEqual(
      challenge,
      { candidateHash, corpusHash: expectedCorpusHash },
      field,
      'challenge',
    );
  }
  assertExactHashSet(
    challenge.executionReceiptHashes,
    receiptHashes,
    'challenge execution receipt',
  );
  assertExactHashSet(challenge.pairwiseReviewHashes, reviewHashes, 'challenge pairwise review');
  if (challenge.independentAuditHash !== auditHash) {
    throw new SkillLearningContractError(
      'CHALLENGE_AUDIT_MISMATCH',
      'challenge independent audit hash is stale',
    );
  }
  resolveExactEvidence(resolveEvidence, challenge.independentAuditHash, 'independent-audit');

  const approval = validateContract('owner-approval', bundle.approval);
  const approvalHash = contractHash('owner-approval', approval);
  for (const field of [
    'candidateHash',
    'corpusHash',
    'independentAuditHash',
    'nonceHash',
    'displayedDiffHash',
  ]) {
    assertFieldEqual(approval, challenge, field, 'owner approval');
  }
  assertExactHashSet(approval.executionReceiptHashes, receiptHashes, 'approval execution receipt');
  assertExactHashSet(approval.pairwiseReviewHashes, reviewHashes, 'approval pairwise review');
  if (approval.approvalChallengeHash !== challengeHash) {
    throw new SkillLearningContractError(
      'APPROVAL_CHALLENGE_MISMATCH',
      'owner approval does not bind the exact issued challenge',
    );
  }
  resolveExactEvidence(resolveEvidence, approval.approvalChallengeHash, 'approval-challenge');
  const userRoleEvent = resolveEvidence(approval.userRoleEventHash, 'user-role-task-event');
  if (!userRoleEvent || contentHash(userRoleEvent) !== approval.userRoleEventHash) {
    throw new SkillLearningContractError(
      'USER_ROLE_EVENT_UNRESOLVED',
      'owner approval user-role task event cannot be resolved by exact hash',
    );
  }
  const parsedUserEvent = userRoleTaskEventSchema.safeParse(userRoleEvent);
  if (!parsedUserEvent.success) {
    throw new SkillLearningContractError(
      'INVALID_USER_ROLE_EVENT',
      `owner approval user-role task event is invalid: ${formatIssues(parsedUserEvent.error).join('; ')}`,
    );
  }
  const trustedUserEvent = parsedUserEvent.data;
  for (const field of ['candidateHash', 'corpusHash', 'displayedDiffHash', 'nonceHash']) {
    assertFieldEqual(trustedUserEvent, approval, field, 'user-role task event');
  }
  if (
    trustedUserEvent.approvalChallengeHash !== challengeHash ||
    trustedUserEvent.occurredAt !== approval.approvedAt ||
    Date.parse(approval.approvedAt) < Date.parse(challenge.issuedAt)
  ) {
    throw new SkillLearningContractError(
      'USER_ROLE_EVENT_BINDING_MISMATCH',
      'user-role task event must bind the challenge and approval time after issuance',
    );
  }
  assertRootIdentity(
    trustedUserEvent.approvalEvidenceRoot,
    challenge.rootBindings.approvalEvidenceRoot,
    'approvalEvidenceRoot',
    'user-role task event',
  );
  assertUniqueApprovals([...priorApprovals, approval]);
  for (const prior of priorApprovals) {
    if (prior.approvalChallengeHash === approval.approvalChallengeHash) {
      throw new SkillLearningContractError(
        'REUSED_APPROVAL_CHALLENGE',
        'approval challenge was already consumed by a prior owner approval',
      );
    }
  }

  const ticket = validateContract('promotion-ticket', bundle.ticket);
  if (
    ticket.candidateHash !== candidateHash ||
    ticket.corpusHash !== expectedCorpusHash ||
    ticket.ownerApprovalHash !== approvalHash
  ) {
    throw new SkillLearningContractError(
      'PROMOTION_TICKET_LINK_MISMATCH',
      'promotion ticket does not bind the current candidate/corpus/approval',
    );
  }
  resolveExactEvidence(resolveEvidence, ticket.ownerApprovalHash, 'owner-approval');
  if (!sameJsonValue([...ticket.allowedPaths].sort(), [...candidate.changedFiles].sort())) {
    throw new SkillLearningContractError(
      'PROMOTION_PATH_MISMATCH',
      'promotion ticket allowedPaths must equal the exact candidate change set',
    );
  }

  const controllerRoot = candidate.rootBindings.controllerRoot;
  assertRecordRootSet(
    [
      bundle.reproducedEvent,
      ...artifacts,
      ...receipts,
      mapping,
      ...reviews,
      audit,
      challenge,
      approval,
      ticket,
    ],
    { controllerRoot },
    ['controllerRoot'],
    'trusted evidence',
  );
  assertRecordRootSet(
    receipts,
    { baselineRoot, candidateRoot },
    ['baselineRoot', 'candidateRoot'],
    'execution receipt',
  );
  const privateStoreRoot = artifacts[0]?.rootBindings.privateStoreRoot;
  if (!privateStoreRoot) {
    throw new SkillLearningContractError(
      'PRIVATE_STORE_ROOT_MISSING',
      'trusted evidence requires a canonical private store root',
    );
  }
  assertRecordRootSet(
    [...artifacts, ...receipts, mapping, ...reviews, audit],
    { privateStoreRoot },
    ['privateStoreRoot'],
    'private evidence',
  );
  const reportsRoot = reviews[0]?.rootBindings.reportsRoot;
  if (!reportsRoot) {
    throw new SkillLearningContractError(
      'REPORTS_ROOT_MISSING',
      'trusted evidence requires a canonical reports root',
    );
  }
  assertRecordRootSet([...reviews, audit], { reportsRoot }, ['reportsRoot'], 'review evidence');
  const approvalEvidenceRoot = challenge.rootBindings.approvalEvidenceRoot;
  assertRecordRootSet(
    [challenge, approval],
    { approvalEvidenceRoot },
    ['approvalEvidenceRoot'],
    'approval evidence',
  );

  return {
    valid: true,
    artifactManifests: artifacts.length,
    executionReceipts: receipts.length,
    pairwiseReviews: reviews.length,
  };
}

export function assertUniqueApprovals(values) {
  const nonces = new Set();
  const userEvents = new Set();
  for (const value of values) {
    const approval = validateContract('owner-approval', value);
    if (nonces.has(approval.nonceHash)) {
      throw new SkillLearningContractError(
        'REUSED_NONCE',
        `nonceHash was reused: ${approval.nonceHash}`,
      );
    }
    if (userEvents.has(approval.userRoleEventHash)) {
      throw new SkillLearningContractError(
        'REUSED_USER_EVENT',
        `userRoleEventHash was reused: ${approval.userRoleEventHash}`,
      );
    }
    nonces.add(approval.nonceHash);
    userEvents.add(approval.userRoleEventHash);
  }
  return true;
}
