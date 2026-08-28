#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  AppendOnlyEvidenceStore,
  SkillLearningControllerError,
  captureObservation,
  issueApprovalChallenge,
  issuePromotionTicketFromApproval,
  reconcileEvidenceStore,
  verifyIndependentAuditBoundary,
  verifyShadowExecution,
  verifyTrustedApprovalBinding,
  validateTrustedPromotionEvidence,
} from './lib/skill-learning-controller.mjs';
export { SkillLearningControllerError } from './lib/skill-learning-controller.mjs';
import {
  assertLearningTransition,
  contentHash,
  contractHash,
  validateCandidateEligibility,
  validateContract,
} from './lib/skill-learning-contract.mjs';

export const CONTROLLER_COMMANDS = Object.freeze([
  'capture',
  'evaluate',
  'promotion-check',
  'record-promotion',
  'record-monitor',
  'record-rollback',
  'reconcile',
]);

function controllerError(code, message, details = []) {
  throw new SkillLearningControllerError(code, message, details);
}

function exactHashSet(values, expectedLength) {
  return (
    Array.isArray(values) &&
    values.length === expectedLength &&
    values.every((value) => /^[a-f0-9]{64}$/.test(value)) &&
    new Set(values).size === values.length
  );
}

function lifecycleEvent({
  id,
  producer,
  rootBindings,
  classification,
  fromState,
  toState,
  evidenceHashes,
  toolBugTested,
}) {
  try {
    assertLearningTransition({ classification, fromState, toState, toolBugTested });
    return validateContract('learning-event', {
      schemaVersion: 1,
      kind: 'learning-event',
      id,
      producer,
      rootBindings,
      classification,
      fromState,
      toState,
      evidenceHashes,
      ...(toolBugTested === undefined ? {} : { toolBugTested }),
    });
  } catch (error) {
    controllerError('INVALID_LIFECYCLE_EVENT', 'lifecycle event failed the frozen contract', [
      error instanceof Error ? error.message : String(error),
    ]);
  }
}

function captureCommand(request) {
  const { producer, rootBindings, ...captureRequest } = request;
  const core = captureObservation(captureRequest);
  return lifecycleEvent({ ...core, producer, rootBindings });
}

function evaluateCommand(request, options) {
  if (
    !request.deterministicResult ||
    request.deterministicResult.status !== 'pass' ||
    request.deterministicResult.failedAssertions !== 0 ||
    !Array.isArray(request.shadowExecutions) ||
    request.shadowExecutions.length === 0
  ) {
    controllerError(
      'DETERMINISTIC_EVALUATION_BLOCKED',
      'evaluation requires a passing frozen deterministic replay and fixed shadow pairs',
    );
  }
  if (
    typeof options.evaluateArtifacts !== 'function' ||
    typeof options.verifyCurrentHashes !== 'function'
  ) {
    controllerError(
      'TRUSTED_EVALUATION_ADAPTER_MISSING',
      'evaluation requires controller-owned artifact evaluation and current-hash verification',
    );
  }
  const results = request.shadowExecutions.map((item) =>
    verifyShadowExecution(item, { resolveArtifactBytes: options.resolveArtifactBytes }),
  );
  const expectedPairs = request.deterministicResult.cases * 2;
  const identity = request.shadowExecutions[0]?.expected;
  const pairKeys = results.map((item) => `${item.caseId}:${item.pairIndex}`);
  const caseIds = new Set(results.map((item) => item.caseId));
  const comparableFields = [
    'candidateHash',
    'corpusHash',
    'evaluatorHash',
    'modelId',
    'runtimeVersion',
    'argumentVectorHash',
    'systemPromptHash',
    'developerPromptHash',
    'toolCatalogHash',
    'environmentHash',
  ];
  if (
    !Number.isInteger(request.deterministicResult.cases) ||
    request.deterministicResult.cases < 1 ||
    results.length !== expectedPairs ||
    caseIds.size !== request.deterministicResult.cases ||
    new Set(pairKeys).size !== pairKeys.length ||
    results.some((item) => ![0, 1].includes(item.pairIndex)) ||
    [...caseIds].some(
      (caseId) => !pairKeys.includes(`${caseId}:0`) || !pairKeys.includes(`${caseId}:1`),
    )
  ) {
    controllerError(
      'FIXED_RUN_SET_INVALID',
      'evaluation requires exactly two predeclared unique pairs for every deterministic case',
    );
  }
  if (
    identity.corpusHash !== request.deterministicResult.corpusHash ||
    identity.evaluatorHash !== request.deterministicResult.evaluatorHash ||
    request.shadowExecutions.some(
      (item) =>
        comparableFields.some((field) => item.expected[field] !== identity[field]) ||
        JSON.stringify(item.expected.loadedSkillHashes) !==
          JSON.stringify(identity.loadedSkillHashes),
    )
  ) {
    controllerError(
      'EVALUATION_IDENTITY_DRIFT',
      'every fixed run must share the frozen candidate, corpus, evaluator, and execution identity',
    );
  }
  const generationRunIds = request.shadowExecutions.flatMap((item) =>
    item.arms.map((arm) => arm.receipt.producer.runId),
  );
  if (
    new Set(generationRunIds).size !== generationRunIds.length ||
    JSON.stringify([...generationRunIds].sort()) !==
      JSON.stringify([...(request.auditBoundary?.generationRunIds ?? [])].sort())
  ) {
    controllerError(
      'AUDIT_GENERATION_SET_MISMATCH',
      'independent audit must bind every exact generation run and no others',
    );
  }
  const audit = verifyIndependentAuditBoundary(request.auditBoundary);
  const artifactEvaluation = options.evaluateArtifacts(request);
  const currentHashesVerified = options.verifyCurrentHashes(request);
  const executionReceiptHashes = request.shadowExecutions.flatMap((item) =>
    item.arms.map((arm) => contractHash('execution-receipt', arm.receipt)),
  );
  let independentAudit;
  try {
    independentAudit = validateContract('independent-audit', artifactEvaluation?.independentAudit);
  } catch (error) {
    controllerError('INDEPENDENT_AUDIT_EVIDENCE_INVALID', 'independent audit evidence is invalid', [
      error instanceof Error ? error.message : String(error),
    ]);
  }
  const independentAuditHash = contractHash('independent-audit', independentAudit);
  if (
    !artifactEvaluation ||
    artifactEvaluation.failedHardAssertions !== 0 ||
    artifactEvaluation.materialRegressions !== 0 ||
    independentAudit.verdict !== 'pass' ||
    independentAuditHash !== artifactEvaluation.independentAuditHash ||
    independentAudit.auditorRunId !== audit.auditorRunId ||
    independentAudit.auditorSkillTreeHash !== request.auditBoundary.expectedAuditorSkillTreeHash ||
    independentAudit.writePolicy !== 'none' ||
    !exactHashSet(artifactEvaluation.executionReceiptHashes, executionReceiptHashes.length) ||
    JSON.stringify([...artifactEvaluation.executionReceiptHashes].sort()) !==
      JSON.stringify([...executionReceiptHashes].sort()) ||
    !exactHashSet(artifactEvaluation.pairwiseReviewHashes, results.length) ||
    JSON.stringify([...independentAudit.executionReceiptHashes].sort()) !==
      JSON.stringify([...executionReceiptHashes].sort()) ||
    JSON.stringify([...independentAudit.pairwiseReviewHashes].sort()) !==
      JSON.stringify([...artifactEvaluation.pairwiseReviewHashes].sort()) ||
    JSON.stringify([...independentAudit.generationRunIds].sort()) !==
      JSON.stringify([...generationRunIds].sort()) ||
    !/^[a-f0-9]{64}$/.test(artifactEvaluation.displayedDiffHash ?? '') ||
    currentHashesVerified !== true
  ) {
    controllerError(
      'SHADOW_EVALUATION_BLOCKED',
      'hard assertions, material regression checks, or current hashes did not pass',
    );
  }
  return {
    schemaVersion: 1,
    kind: 'shadow-evaluation-summary',
    status: 'verified',
    pairs: results.length,
    arms: results.reduce((total, item) => total + item.arms, 0),
    auditorRunId: audit.auditorRunId,
    candidateHash: identity.candidateHash,
    corpusHash: request.deterministicResult.corpusHash,
    evaluatorHash: request.deterministicResult.evaluatorHash,
    fixedRunsComplete: true,
    failedHardAssertions: artifactEvaluation.failedHardAssertions,
    materialRegressions: artifactEvaluation.materialRegressions,
    currentHashesVerified: true,
    mappingSealed: true,
    independentAuditPassed: true,
    executionReceiptHashes,
    pairwiseReviewHashes: artifactEvaluation.pairwiseReviewHashes,
    independentAuditHash,
    displayedDiffHash: artifactEvaluation.displayedDiffHash,
  };
}

function promotionCheckCommand(request, options) {
  if (request.action === 'challenge') {
    if (typeof options.resolveEvaluationSummary !== 'function') {
      controllerError(
        'TRUSTED_PROMOTION_EVIDENCE_MISSING',
        'promotion challenge requires a controller-owned evaluation resolver',
      );
    }
    const summary = options.resolveEvaluationSummary(request.evaluationSummaryHash);
    if (
      !summary ||
      contentHash(summary) !== request.evaluationSummaryHash ||
      summary.kind !== 'shadow-evaluation-summary' ||
      summary.status !== 'verified' ||
      summary.candidateHash !== request.challenge.candidateHash ||
      summary.corpusHash !== request.challenge.corpusHash ||
      summary.fixedRunsComplete !== true ||
      summary.failedHardAssertions !== 0 ||
      summary.materialRegressions !== 0 ||
      summary.currentHashesVerified !== true ||
      summary.mappingSealed !== true ||
      summary.independentAuditPassed !== true ||
      JSON.stringify(summary.executionReceiptHashes) !==
        JSON.stringify(request.challenge.executionReceiptHashes) ||
      JSON.stringify(summary.pairwiseReviewHashes) !==
        JSON.stringify(request.challenge.pairwiseReviewHashes) ||
      summary.independentAuditHash !== request.challenge.independentAuditHash ||
      summary.displayedDiffHash !== request.challenge.displayedDiffHash
    ) {
      controllerError(
        'EVALUATION_SUMMARY_BLOCKED',
        'promotion challenge requires verified fixed runs with zero hard failures or regressions',
      );
    }
    return issueApprovalChallenge({
      ...request.challenge,
      gate: {
        targetFixReproduced: true,
        corpusImmutable: true,
        evaluatorImmutable: true,
        fixedRunsComplete: true,
        zeroMaterialRegressions: true,
        independentAuditPassed: true,
        candidateDiffAllowlisted: true,
        currentHashesVerified: true,
        mappingSealed: true,
      },
    });
  }
  if (request.action === 'ticket') {
    if (request.ticket?.approval || request.ticket?.userRoleEvent) {
      controllerError(
        'DIRECT_APPROVAL_OBJECT_FORBIDDEN',
        'promotion ticket must resolve approval evidence through the trusted host boundary',
      );
    }
    if (
      !request.bundle ||
      typeof options.resolveEvidence !== 'function' ||
      typeof options.resolveArtifactBytes !== 'function' ||
      typeof options.resolveTrustedApproval !== 'function' ||
      typeof options.consumeApproval !== 'function'
    ) {
      controllerError(
        'TRUSTED_PROMOTION_EVIDENCE_MISSING',
        'promotion ticket requires the complete frozen evidence graph and byte resolvers',
      );
    }
    const resolved = options.resolveTrustedApproval({
      approvalLocator: request.ticket.approvalLocator,
      approvalHash: request.ticket.approvalHash,
      userRoleEventHash: request.ticket.userRoleEventHash,
      approvalEvidenceRoot: request.ticket.challenge?.rootBindings?.approvalEvidenceRoot,
    });
    if (
      !resolved ||
      resolved.attestation?.source !== 'trusted-host-approval-resolver-v1' ||
      resolved.attestation?.regularFile !== true ||
      resolved.attestation?.symlinkFree !== true ||
      resolved.attestation?.fileMode !== 0o600 ||
      resolved.attestation?.userRoleProvenance !== 'host-task-event' ||
      resolved.attestation?.originRootHash !==
        request.ticket.challenge?.rootBindings?.approvalEvidenceRoot?.realpathHash ||
      contractHash('owner-approval', resolved.approval) !== request.ticket.approvalHash ||
      resolved.approval.userRoleEventHash !== request.ticket.userRoleEventHash
    ) {
      controllerError(
        'TRUSTED_APPROVAL_RESOLUTION_FAILED',
        'approval evidence origin or user-role provenance could not be attested',
      );
    }
    const ticket = issuePromotionTicketFromApproval({
      ...request.ticket,
      approval: resolved.approval,
      userRoleEvent: resolved.userRoleEvent,
      priorApprovals: [],
      evaluatedCandidate: request.bundle.candidate,
      authorizeTicket: ({ ticket, ...consumption }) => {
        validateTrustedPromotionEvidence(
          { ...request.bundle, ticket },
          {
            resolveEvidence: options.resolveEvidence,
            resolveArtifactBytes: options.resolveArtifactBytes,
            priorApprovals: [],
          },
        );
        return options.consumeApproval(consumption);
      },
    });
    return ticket;
  }
  controllerError('INVALID_PROMOTION_CHECK', 'promotion-check action must be challenge or ticket');
}

function resolveContractEvidence(options, hash, kind) {
  if (typeof options.resolveEvidence !== 'function' || !/^[a-f0-9]{64}$/.test(hash ?? '')) {
    controllerError(
      'TRUSTED_RECORD_EVIDENCE_MISSING',
      `recording ${kind} requires an exact controller-owned evidence resolver`,
    );
  }
  const resolved = options.resolveEvidence(hash, kind);
  let evidence;
  try {
    evidence = validateContract(kind, resolved);
  } catch (error) {
    controllerError('TRUSTED_RECORD_EVIDENCE_INVALID', `${kind} evidence failed validation`, [
      error instanceof Error ? error.message : String(error),
    ]);
  }
  if (contractHash(kind, evidence) !== hash) {
    controllerError(
      'TRUSTED_RECORD_EVIDENCE_HASH_MISMATCH',
      `${kind} evidence does not match its requested hash`,
    );
  }
  return evidence;
}

function assertPreviousLifecycleEvent(previous, request, expectedState) {
  if (
    previous.toState !== expectedState ||
    previous.classification !== request.classification ||
    JSON.stringify(previous.rootBindings.controllerRoot) !==
      JSON.stringify(request.rootBindings.controllerRoot)
  ) {
    controllerError(
      'PREVIOUS_EVENT_MISMATCH',
      `recording requires the exact prior ${expectedState} lifecycle event`,
    );
  }
}

function recordPromotionCommand(request, options) {
  if (request.receipt) {
    controllerError(
      'DIRECT_RECEIPT_FORBIDDEN',
      'record-promotion must resolve a receipt by exact hash',
    );
  }
  const receipt = resolveContractEvidence(
    options,
    request.promotionReceiptHash,
    'promotion-receipt',
  );
  if (receipt.status !== 'applied') {
    controllerError(
      'PROMOTION_NOT_APPLIED',
      `record-promotion requires applied receipt, found ${receipt.status}`,
    );
  }
  const previous = resolveContractEvidence(options, request.previousEventHash, 'learning-event');
  assertPreviousLifecycleEvent(previous, request, 'approved');
  if (
    JSON.stringify(receipt.rootBindings.controllerRoot) !==
    JSON.stringify(previous.rootBindings.controllerRoot)
  ) {
    controllerError(
      'PROMOTION_ROOT_MISMATCH',
      'promotion receipt controller root must match the approved lifecycle',
    );
  }
  if (!previous.evidenceHashes.includes(receipt.promotionTicketHash)) {
    controllerError(
      'PROMOTION_TICKET_LINK_MISSING',
      'approved lifecycle evidence does not bind the applied promotion ticket',
    );
  }
  return lifecycleEvent({
    id: request.id,
    producer: request.producer,
    rootBindings: request.rootBindings,
    classification: request.classification,
    fromState: 'approved',
    toState: 'promoted',
    evidenceHashes: [request.previousEventHash, contractHash('promotion-receipt', receipt)],
  });
}

function recordMonitorCommand(request, options) {
  if (request.monitoringEvents) {
    controllerError(
      'DIRECT_MONITORING_OBJECT_FORBIDDEN',
      'record-monitor must resolve monitoring evidence by exact hash',
    );
  }
  if (!Array.isArray(request.monitoringEventHashes) || request.monitoringEventHashes.length !== 3) {
    controllerError('MONITORING_INCOMPLETE', 'exactly three eligible monitoring runs are required');
  }
  const events = request.monitoringEventHashes.map((hash) =>
    resolveContractEvidence(options, hash, 'monitoring-event'),
  );
  const runNumbers = events.map((item) => item.runNumber).sort((left, right) => left - right);
  const receiptHashes = new Set(events.map((item) => item.promotionReceiptHash));
  const promotedTrees = new Set(events.map((item) => item.promotedTreeHash));
  const eligibleRunHashes = new Set(events.map((item) => item.eligibleRunHash));
  if (
    runNumbers.join(',') !== '1,2,3' ||
    events.some((item) => item.outcome !== 'pass') ||
    receiptHashes.size !== 1 ||
    promotedTrees.size !== 1 ||
    eligibleRunHashes.size !== 3
  ) {
    controllerError(
      'MONITORING_NOT_ELIGIBLE',
      'monitoring requires unique runs 1-3, one promoted tree/receipt, and no regression',
    );
  }
  const previous = resolveContractEvidence(options, request.previousEventHash, 'learning-event');
  assertPreviousLifecycleEvent(previous, request, 'promoted');
  const [promotionReceiptHash] = receiptHashes;
  if (!previous.evidenceHashes.includes(promotionReceiptHash)) {
    controllerError(
      'MONITORING_PROMOTION_LINK_MISSING',
      'monitoring evidence must bind the promotion receipt recorded by the prior event',
    );
  }
  const receipt = resolveContractEvidence(options, promotionReceiptHash, 'promotion-receipt');
  if (receipt.status !== 'applied') {
    controllerError(
      'MONITORING_PROMOTION_NOT_APPLIED',
      'monitoring requires the exact applied promotion receipt',
    );
  }
  if (
    JSON.stringify(receipt.rootBindings.controllerRoot) !==
      JSON.stringify(previous.rootBindings.controllerRoot) ||
    events.some(
      (event) =>
        JSON.stringify(event.rootBindings.controllerRoot) !==
          JSON.stringify(previous.rootBindings.controllerRoot) ||
        JSON.stringify(event.rootBindings.reportsRoot) !==
          JSON.stringify(receipt.rootBindings.reportsRoot),
    )
  ) {
    controllerError(
      'MONITORING_ROOT_MISMATCH',
      'monitoring event and receipt roots must match the promoted lifecycle',
    );
  }
  const approvedEvent = resolvePriorLifecycleEvent(previous, options);
  if (approvedEvent.toState !== 'approved') {
    controllerError(
      'MONITORING_PROMOTION_LINK_MISSING',
      'promoted lifecycle must bind the exact approved event',
    );
  }
  const promotionTicket = resolveEventEvidenceByKind(
    approvedEvent,
    options,
    'promotion-ticket',
  );
  if (
    contractHash('promotion-ticket', promotionTicket) !== receipt.promotionTicketHash ||
    JSON.stringify(promotionTicket.rootBindings.controllerRoot) !==
      JSON.stringify(previous.rootBindings.controllerRoot)
  ) {
    controllerError(
      'MONITORING_PROMOTION_LINK_MISSING',
      'monitoring receipt must bind the exact approved promotion ticket',
    );
  }
  const eligibleRuns = [];
  const articleRuns = [];
  for (const event of events) {
    const eligible = options.resolveEvidence?.(event.eligibleRunHash, 'eligible-monitoring-run');
    const expectedKeys = [
      'articleRunHash',
      'artifactManifestHash',
      'completedAt',
      'executionReceiptHash',
      'id',
      'kind',
      'outcome',
      'producer',
      'promotedTreeHash',
      'promotionReceiptHash',
      'rootBindings',
      'runNumber',
      'schemaVersion',
    ].sort();
    let execution;
    let artifact;
    let articleRun;
    try {
      execution = validateContract(
        'execution-receipt',
        options.resolveEvidence?.(eligible?.executionReceiptHash, 'execution-receipt'),
      );
      artifact = validateContract(
        'artifact-manifest',
        options.resolveEvidence?.(eligible?.artifactManifestHash, 'artifact-manifest'),
      );
      articleRun = options.resolveEvidence?.(eligible?.articleRunHash, 'article-production-run');
    } catch {
      controllerError(
        'MONITORING_ELIGIBLE_RUN_INVALID',
        'eligible monitoring run requires exact article, execution, and artifact contracts',
      );
    }
    const expectedArticleKeys = [
      'artifactManifestHash',
      'completedAt',
      'executionReceiptHash',
      'id',
      'kind',
      'outcome',
      'producer',
      'promotedTreeHash',
      'promotionReceiptHash',
      'rootBindings',
      'schemaVersion',
      'startedAt',
    ].sort();
    if (
      !event.evidenceHashes.includes(event.eligibleRunHash) ||
      !eligible ||
      contentHash(eligible) !== event.eligibleRunHash ||
      JSON.stringify(Object.keys(eligible).sort()) !== JSON.stringify(expectedKeys) ||
      eligible.schemaVersion !== 1 ||
      eligible.kind !== 'eligible-monitoring-run' ||
      typeof eligible.id !== 'string' ||
      eligible.producer?.role !== 'host-adapter' ||
      typeof eligible.producer?.runId !== 'string' ||
      Number.isNaN(Date.parse(eligible.completedAt)) ||
      eligible.outcome !== event.outcome ||
      eligible.runNumber !== event.runNumber ||
      eligible.promotedTreeHash !== event.promotedTreeHash ||
      eligible.promotionReceiptHash !== event.promotionReceiptHash ||
      !/^[a-f0-9]{64}$/.test(eligible.articleRunHash ?? '') ||
      !event.evidenceHashes.includes(eligible.articleRunHash) ||
      !event.evidenceHashes.includes(eligible.executionReceiptHash) ||
      !event.evidenceHashes.includes(eligible.artifactManifestHash) ||
      !articleRun ||
      contentHash(articleRun) !== eligible.articleRunHash ||
      JSON.stringify(Object.keys(articleRun).sort()) !== JSON.stringify(expectedArticleKeys) ||
      articleRun.schemaVersion !== 1 ||
      articleRun.kind !== 'article-production-run' ||
      typeof articleRun.id !== 'string' ||
      articleRun.producer?.role !== 'host-adapter' ||
      typeof articleRun.producer?.runId !== 'string' ||
      Number.isNaN(Date.parse(articleRun.startedAt)) ||
      Number.isNaN(Date.parse(articleRun.completedAt)) ||
      Date.parse(articleRun.startedAt) >= Date.parse(articleRun.completedAt) ||
      articleRun.completedAt !== eligible.completedAt ||
      articleRun.outcome !== eligible.outcome ||
      articleRun.promotionReceiptHash !== eligible.promotionReceiptHash ||
      articleRun.promotedTreeHash !== eligible.promotedTreeHash ||
      articleRun.executionReceiptHash !== eligible.executionReceiptHash ||
      articleRun.artifactManifestHash !== eligible.artifactManifestHash ||
      contractHash('execution-receipt', execution) !== eligible.executionReceiptHash ||
      contractHash('artifact-manifest', artifact) !== eligible.artifactManifestHash ||
      execution.artifactManifestHash !== eligible.artifactManifestHash ||
      execution.candidateHash !== artifact.candidateHash ||
      execution.corpusHash !== artifact.corpusHash ||
      execution.candidateHash !== promotionTicket.candidateHash ||
      execution.corpusHash !== promotionTicket.corpusHash ||
      JSON.stringify(eligible.rootBindings?.controllerRoot) !==
        JSON.stringify(previous.rootBindings.controllerRoot) ||
      JSON.stringify(eligible.rootBindings?.reportsRoot) !==
        JSON.stringify(receipt.rootBindings.reportsRoot) ||
      JSON.stringify(eligible.rootBindings?.privateStoreRoot) !==
        JSON.stringify(execution.rootBindings.privateStoreRoot) ||
      JSON.stringify(artifact.rootBindings.controllerRoot) !==
        JSON.stringify(previous.rootBindings.controllerRoot) ||
      JSON.stringify(artifact.rootBindings.privateStoreRoot) !==
        JSON.stringify(eligible.rootBindings.privateStoreRoot) ||
      JSON.stringify(execution.rootBindings.controllerRoot) !==
        JSON.stringify(previous.rootBindings.controllerRoot) ||
      JSON.stringify(articleRun.rootBindings?.controllerRoot) !==
        JSON.stringify(previous.rootBindings.controllerRoot) ||
      JSON.stringify(articleRun.rootBindings?.privateStoreRoot) !==
        JSON.stringify(eligible.rootBindings.privateStoreRoot)
    ) {
      controllerError(
        'MONITORING_ELIGIBLE_RUN_INVALID',
        'monitoring requires the exact resolved eligible-run evidence record',
      );
    }
    eligibleRuns.push(eligible);
    articleRuns.push(articleRun);
  }
  const orderedRuns = [...eligibleRuns].sort((left, right) => left.runNumber - right.runNumber);
  const articleRunsByHash = new Map(
    articleRuns.map((articleRun) => [contentHash(articleRun), articleRun]),
  );
  const orderedArticleRuns = orderedRuns.map((eligible) =>
    articleRunsByHash.get(eligible.articleRunHash),
  );
  if (
    new Set(eligibleRuns.map((item) => item.producer.runId)).size !== events.length ||
    new Set(articleRuns.map((item) => item.producer.runId)).size !== events.length ||
    new Set(eligibleRuns.map((item) => item.articleRunHash)).size !== events.length ||
    new Set(eligibleRuns.map((item) => item.executionReceiptHash)).size !== events.length ||
    new Set(eligibleRuns.map((item) => item.artifactManifestHash)).size !== events.length ||
    orderedRuns.some(
      (item, index) =>
        index > 0 && Date.parse(item.completedAt) <= Date.parse(orderedRuns[index - 1].completedAt),
    )
  ) {
    controllerError(
      'MONITORING_ELIGIBLE_RUN_INVALID',
      'monitoring requires three distinct consecutive trusted article executions',
    );
  }
  const [promotedTree] = promotedTrees;
  if (
    typeof options.verifyConsecutiveArticleRuns !== 'function' ||
    options.verifyConsecutiveArticleRuns({
      promotionReceiptHash,
      promotedTreeHash: promotedTree,
      eligibleRuns: orderedRuns,
      articleRuns: orderedArticleRuns,
    }) !== true
  ) {
    controllerError(
      'MONITORING_CONSECUTIVENESS_UNVERIFIED',
      'monitoring requires trusted verification that these are consecutive article runs',
    );
  }
  if (
    typeof options.verifyCurrentPromotedTree !== 'function' ||
    options.verifyCurrentPromotedTree(receipt, promotedTree) !== true
  ) {
    controllerError(
      'MONITORING_PROMOTED_TREE_MISMATCH',
      'monitoring requires trusted verification of the currently promoted tree',
    );
  }
  return lifecycleEvent({
    id: request.id,
    producer: request.producer,
    rootBindings: request.rootBindings,
    classification: request.classification,
    fromState: 'promoted',
    toState: 'monitored',
    evidenceHashes: [
      request.previousEventHash,
      ...events.map((item) => contractHash('monitoring-event', item)),
    ],
  });
}

function recordRollbackCommand(request, options) {
  if (request.receipt) {
    controllerError(
      'DIRECT_RECEIPT_FORBIDDEN',
      'record-rollback must resolve a receipt by exact hash',
    );
  }
  const receipt = resolveContractEvidence(
    options,
    request.promotionReceiptHash,
    'promotion-receipt',
  );
  if (receipt.status !== 'rolled-back') {
    controllerError(
      'ROLLBACK_NOT_PROVEN',
      'record-rollback requires a rolled-back transaction receipt',
    );
  }
  return {
    kind: 'rollback-record',
    status: 'rolled-back',
    promotionReceiptHash: contractHash('promotion-receipt', receipt),
  };
}

export function reconcileLifecycleRecords(values) {
  if (!Array.isArray(values) || values.length === 0) {
    controllerError('LIFECYCLE_EMPTY', 'reconcile requires at least one lifecycle event');
  }
  const seen = new Set();
  let previous;
  for (const value of values) {
    let event;
    try {
      event = validateContract('learning-event', value);
    } catch (error) {
      controllerError('LIFECYCLE_EVENT_INVALID', 'reconcile found an invalid lifecycle event', [
        error instanceof Error ? error.message : String(error),
      ]);
    }
    const hash = contractHash('learning-event', event);
    if (seen.has(hash)) controllerError('LIFECYCLE_DUPLICATE', 'duplicate lifecycle event found');
    seen.add(hash);
    if (previous && previous.toState !== event.fromState) {
      controllerError(
        'LIFECYCLE_GAP',
        `lifecycle gap: ${previous.toState} does not lead to ${event.fromState}`,
      );
    }
    if (previous && !event.evidenceHashes.includes(contractHash('learning-event', previous))) {
      controllerError(
        'LIFECYCLE_LINK_MISSING',
        'each lifecycle transition must bind the exact previous event hash',
      );
    }
    if (previous && previous.classification !== event.classification) {
      controllerError(
        'LIFECYCLE_CLASSIFICATION_DRIFT',
        'classification changed within one lifecycle',
      );
    }
    if (
      previous &&
      JSON.stringify(previous.rootBindings.controllerRoot) !==
        JSON.stringify(event.rootBindings.controllerRoot)
    ) {
      controllerError('LIFECYCLE_ROOT_DRIFT', 'controller root identity changed within lifecycle');
    }
    previous = event;
  }
  return { status: 'consistent', currentState: previous.toState, transitions: values.length };
}

const ADVANCE_EVIDENCE_KINDS = Object.freeze({
  reproduced: [],
  candidate: ['candidate-manifest'],
  evaluated: ['shadow-evaluation-summary'],
  proposed: ['approval-challenge'],
  approved: ['owner-approval', 'user-role-task-event', 'promotion-ticket'],
});

const SUMMARY_KEYS = Object.freeze(
  [
    'arms',
    'auditorRunId',
    'candidateHash',
    'corpusHash',
    'currentHashesVerified',
    'displayedDiffHash',
    'evaluatorHash',
    'executionReceiptHashes',
    'failedHardAssertions',
    'fixedRunsComplete',
    'independentAuditHash',
    'independentAuditPassed',
    'kind',
    'mappingSealed',
    'materialRegressions',
    'pairs',
    'pairwiseReviewHashes',
    'schemaVersion',
    'status',
  ].sort(),
);

function validateEvaluationSummary(value) {
  const keys = Object.keys(value ?? {}).sort();
  if (
    JSON.stringify(keys) !== JSON.stringify(SUMMARY_KEYS) ||
    value.schemaVersion !== 1 ||
    value.kind !== 'shadow-evaluation-summary' ||
    value.status !== 'verified' ||
    !Number.isInteger(value.pairs) ||
    value.pairs < 1 ||
    !Number.isInteger(value.arms) ||
    value.arms !== value.pairs * 2 ||
    typeof value.auditorRunId !== 'string' ||
    !/^[a-f0-9]{64}$/.test(value.candidateHash ?? '') ||
    !/^[a-f0-9]{64}$/.test(value.corpusHash ?? '') ||
    !/^[a-f0-9]{64}$/.test(value.evaluatorHash ?? '') ||
    value.fixedRunsComplete !== true ||
    value.failedHardAssertions !== 0 ||
    value.materialRegressions !== 0 ||
    value.currentHashesVerified !== true ||
    value.mappingSealed !== true ||
    value.independentAuditPassed !== true ||
    !exactHashSet(value.executionReceiptHashes, value.arms) ||
    !exactHashSet(value.pairwiseReviewHashes, value.pairs) ||
    !/^[a-f0-9]{64}$/.test(value.independentAuditHash ?? '') ||
    !/^[a-f0-9]{64}$/.test(value.displayedDiffHash ?? '')
  ) {
    controllerError(
      'ADVANCE_EVIDENCE_INVALID',
      'shadow evaluation summary failed its exact controller output contract',
    );
  }
  return value;
}

function resolveAdvanceEvidence(options, hash, kind) {
  let value;
  try {
    value = options.resolveEvidence?.(hash, kind);
    if (!value || contentHash(value) !== hash) throw new Error('content hash mismatch');
    return kind === 'shadow-evaluation-summary'
      ? validateEvaluationSummary(value)
      : validateContract(kind, value);
  } catch (error) {
    controllerError('ADVANCE_EVIDENCE_INVALID', `${kind} evidence failed validation`, [
      error instanceof Error ? error.message : String(error),
    ]);
  }
}

function resolveEventEvidenceByKind(event, options, kind) {
  for (const hash of event.evidenceHashes) {
    const value = options.resolveEvidence?.(hash, kind);
    if (value?.kind === kind && contentHash(value) === hash) {
      return resolveAdvanceEvidence(options, hash, kind);
    }
  }
  controllerError(
    'ADVANCE_EVIDENCE_INVALID',
    `prior ${event.toState} event does not bind exact ${kind} evidence`,
  );
}

function resolvePriorLifecycleEvent(event, options) {
  return resolveEventEvidenceByKind(event, options, 'learning-event');
}

function assertSameValue(left, right, field, label) {
  if (JSON.stringify(left[field]) !== JSON.stringify(right[field])) {
    controllerError(
      'ADVANCE_EVIDENCE_INVALID',
      `${label} does not bind the prior ${field}`,
    );
  }
}

function validateAdvanceEvidence(previous, request, resolved, options) {
  if (request.toState === 'reproduced') {
    const proof = resolved.find((item) => item.kind === 'reproduction-evidence');
    const expectedKeys = [
      'classification',
      'id',
      'kind',
      'producer',
      'replayEvidenceHash',
      'rootBindings',
      'schemaVersion',
      'status',
      'triagedEventHash',
    ].sort();
    const replay = options.resolveEvidence?.(proof?.replayEvidenceHash, 'reproduction-replay');
    const replayExpectedKeys = [
      'assertionCount',
      'artifactManifestHash',
      'candidateHash',
      'classification',
      'completedAt',
      'corpusHash',
      'evaluatorHash',
      'evaluatorEvidenceHash',
      'id',
      'kind',
      'producer',
      'rootBindings',
      'schemaVersion',
      'sourceEventHash',
      'status',
      'testCommandHash',
      'testCommandEvidenceHash',
    ].sort();
    let replayArtifact;
    let evaluatorEvidence;
    let testCommandEvidence;
    try {
      replayArtifact = validateContract(
        'artifact-manifest',
        options.resolveEvidence?.(replay?.artifactManifestHash, 'artifact-manifest'),
      );
      evaluatorEvidence = options.resolveEvidence?.(
        replay?.evaluatorEvidenceHash,
        'frozen-evaluator-evidence',
      );
      testCommandEvidence = options.resolveEvidence?.(
        replay?.testCommandEvidenceHash,
        'reproduction-test-command',
      );
    } catch {
      controllerError(
        'ADVANCE_EVIDENCE_INVALID',
        'reproduction replay requires an exact artifact manifest',
      );
    }
    if (
      !proof ||
      JSON.stringify(Object.keys(proof).sort()) !== JSON.stringify(expectedKeys) ||
      proof.schemaVersion !== 1 ||
      typeof proof.id !== 'string' ||
      proof.producer?.role !== 'controller' ||
      JSON.stringify(Object.keys(proof.rootBindings ?? {})) !==
        JSON.stringify(['controllerRoot']) ||
      JSON.stringify(proof.rootBindings.controllerRoot) !==
        JSON.stringify(previous.rootBindings.controllerRoot) ||
      proof.classification !== request.classification ||
      proof.triagedEventHash !== request.previousEventHash ||
      proof.status !== 'reproduced' ||
      !request.evidenceHashes.includes(proof.replayEvidenceHash) ||
      !replay ||
      contentHash(replay) !== proof.replayEvidenceHash ||
      JSON.stringify(Object.keys(replay).sort()) !==
        JSON.stringify(replayExpectedKeys) ||
      replay.schemaVersion !== 1 ||
      replay.kind !== 'reproduction-replay' ||
      replay.producer?.role !== 'host-adapter' ||
      typeof replay.producer?.runId !== 'string' ||
      JSON.stringify(Object.keys(replay.rootBindings ?? {}).sort()) !==
        JSON.stringify(['controllerRoot', 'privateStoreRoot']) ||
      JSON.stringify(replay.rootBindings.controllerRoot) !==
        JSON.stringify(previous.rootBindings.controllerRoot) ||
      JSON.stringify(replayArtifact.rootBindings.controllerRoot) !==
        JSON.stringify(previous.rootBindings.controllerRoot) ||
      JSON.stringify(replayArtifact.rootBindings.privateStoreRoot) !==
        JSON.stringify(replay.rootBindings.privateStoreRoot) ||
      contractHash('artifact-manifest', replayArtifact) !== replay.artifactManifestHash ||
      !request.evidenceHashes.includes(replay.artifactManifestHash) ||
      !request.evidenceHashes.includes(replay.evaluatorEvidenceHash) ||
      !request.evidenceHashes.includes(replay.testCommandEvidenceHash) ||
      !evaluatorEvidence ||
      contentHash(evaluatorEvidence) !== replay.evaluatorEvidenceHash ||
      JSON.stringify(Object.keys(evaluatorEvidence).sort()) !==
        JSON.stringify([
          'evaluatorHash',
          'gitCommit',
          'gitTree',
          'id',
          'kind',
          'schemaVersion',
        ]) ||
      evaluatorEvidence.schemaVersion !== 1 ||
      evaluatorEvidence.kind !== 'frozen-evaluator-evidence' ||
      evaluatorEvidence.evaluatorHash !== replay.evaluatorHash ||
      !/^[a-f0-9]{40,64}$/.test(evaluatorEvidence.gitCommit ?? '') ||
      !/^[a-f0-9]{40,64}$/.test(evaluatorEvidence.gitTree ?? '') ||
      !testCommandEvidence ||
      contentHash(testCommandEvidence) !== replay.testCommandEvidenceHash ||
      JSON.stringify(Object.keys(testCommandEvidence).sort()) !==
        JSON.stringify([
          'artifactManifestHash',
          'commandHash',
          'evaluatorHash',
          'id',
          'kind',
          'schemaVersion',
          'sourceEventHash',
        ]) ||
      testCommandEvidence.schemaVersion !== 1 ||
      testCommandEvidence.kind !== 'reproduction-test-command' ||
      testCommandEvidence.commandHash !== replay.testCommandHash ||
      testCommandEvidence.evaluatorHash !== replay.evaluatorHash ||
      testCommandEvidence.artifactManifestHash !== replay.artifactManifestHash ||
      testCommandEvidence.sourceEventHash !== request.previousEventHash ||
      replayArtifact.candidateHash !== replay.candidateHash ||
      replayArtifact.corpusHash !== replay.corpusHash ||
      replay.classification !== request.classification ||
      replay.status !== 'pass' ||
      !Number.isInteger(replay.assertionCount) ||
      replay.assertionCount < 1 ||
      replay.sourceEventHash !== request.previousEventHash ||
      !/^[a-f0-9]{64}$/.test(replay.evaluatorHash ?? '') ||
      !/^[a-f0-9]{64}$/.test(replay.testCommandHash ?? '') ||
      Number.isNaN(Date.parse(replay.completedAt))
    ) {
      controllerError(
        'ADVANCE_EVIDENCE_INVALID',
        'reproduction evidence must bind the exact triaged event, root, and replay record',
        [
          `proof-keys=${JSON.stringify(Object.keys(proof ?? {}).sort()) === JSON.stringify(expectedKeys)}`,
          `proof-prior=${proof?.triagedEventHash === request.previousEventHash}`,
          `replay-hash=${Boolean(replay) && contentHash(replay) === proof?.replayEvidenceHash}`,
          `replay-keys=${Boolean(replay) && JSON.stringify(Object.keys(replay).sort()) === JSON.stringify(replayExpectedKeys)}`,
          `artifact-hash=${Boolean(replayArtifact) && contractHash('artifact-manifest', replayArtifact) === replay?.artifactManifestHash}`,
          `artifact-bound=${request.evidenceHashes.includes(replay?.artifactManifestHash)}`,
        ],
      );
    }
    return;
  }

  if (request.toState === 'candidate') {
    const candidate = resolved.find((item) => item.kind === 'candidate-manifest');
    const validated = resolveAdvanceEvidence(
      options,
      request.evidenceHashes.find((hash) => options.resolveEvidence?.(hash)?.kind === candidate?.kind),
      'candidate-manifest',
    );
    if (
      validated.reproducedEventHash !== request.previousEventHash ||
      validated.classification !== request.classification ||
      JSON.stringify(validated.rootBindings.controllerRoot) !==
        JSON.stringify(previous.rootBindings.controllerRoot)
    ) {
      controllerError(
        'ADVANCE_EVIDENCE_INVALID',
        'candidate manifest must bind the exact reproduced event, classification, and root',
      );
    }
    try {
      validateCandidateEligibility({
        candidate: validated,
        reproducedEvent: previous,
        resolveEvidence: options.resolveEvidence,
      });
    } catch (error) {
      controllerError(
        'ADVANCE_EVIDENCE_INVALID',
        'candidate manifest failed the frozen eligibility contract',
        [error instanceof Error ? error.message : String(error)],
      );
    }
    return;
  }

  if (request.toState === 'evaluated') {
    const summaryHash = request.evidenceHashes.find(
      (hash) => options.resolveEvidence?.(hash)?.kind === 'shadow-evaluation-summary',
    );
    const summary = resolveAdvanceEvidence(options, summaryHash, 'shadow-evaluation-summary');
    const candidate = resolveEventEvidenceByKind(previous, options, 'candidate-manifest');
    if (
      summary.candidateHash !== contractHash('candidate-manifest', candidate) ||
      summary.corpusHash !== candidate.corpusHash ||
      summary.evaluatorHash !== candidate.evaluatorHash
    ) {
      controllerError(
        'ADVANCE_EVIDENCE_INVALID',
        'evaluation summary must bind the exact candidate, corpus, and evaluator',
      );
    }
    return;
  }

  if (request.toState === 'proposed') {
    const challengeHash = request.evidenceHashes.find(
      (hash) => options.resolveEvidence?.(hash)?.kind === 'approval-challenge',
    );
    const challenge = resolveAdvanceEvidence(options, challengeHash, 'approval-challenge');
    const summary = resolveEventEvidenceByKind(previous, options, 'shadow-evaluation-summary');
    for (const field of [
      'candidateHash',
      'corpusHash',
      'executionReceiptHashes',
      'pairwiseReviewHashes',
      'independentAuditHash',
      'displayedDiffHash',
    ]) {
      assertSameValue(challenge, summary, field, 'approval challenge');
    }
    return;
  }

  const approvalHash = request.evidenceHashes.find(
    (hash) => options.resolveEvidence?.(hash)?.kind === 'owner-approval',
  );
  const ticketHash = request.evidenceHashes.find(
    (hash) => options.resolveEvidence?.(hash)?.kind === 'promotion-ticket',
  );
  const userRoleEventHash = request.evidenceHashes.find(
    (hash) => options.resolveEvidence?.(hash)?.kind === 'user-role-task-event',
  );
  const approval = resolveAdvanceEvidence(options, approvalHash, 'owner-approval');
  const ticket = resolveAdvanceEvidence(options, ticketHash, 'promotion-ticket');
  const challenge = resolveEventEvidenceByKind(previous, options, 'approval-challenge');
  const userRoleEvent = options.resolveEvidence?.(userRoleEventHash, 'user-role-task-event');
  if (!userRoleEvent || contentHash(userRoleEvent) !== userRoleEventHash) {
    controllerError(
      'ADVANCE_EVIDENCE_INVALID',
      'approved lifecycle requires the exact user-role task event',
    );
  }
  try {
    verifyTrustedApprovalBinding({ challenge, approval, userRoleEvent });
  } catch (error) {
    controllerError(
      'ADVANCE_EVIDENCE_INVALID',
      'approved lifecycle evidence failed trusted user-role binding',
      [error instanceof Error ? error.message : String(error)],
    );
  }
  for (const field of [
    'candidateHash',
    'corpusHash',
    'executionReceiptHashes',
    'pairwiseReviewHashes',
    'independentAuditHash',
    'nonceHash',
    'displayedDiffHash',
  ]) {
    assertSameValue(approval, challenge, field, 'owner approval');
  }
  if (
    approval.approvalChallengeHash !== contractHash('approval-challenge', challenge) ||
    ticket.ownerApprovalHash !== contractHash('owner-approval', approval) ||
    ticket.candidateHash !== approval.candidateHash ||
    ticket.corpusHash !== approval.corpusHash ||
    JSON.stringify(ticket.rootBindings.controllerRoot) !==
      JSON.stringify(challenge.rootBindings.controllerRoot)
  ) {
    controllerError(
      'ADVANCE_EVIDENCE_INVALID',
      'approval and ticket must bind the exact challenge, candidate, corpus, and approval',
    );
  }

  const evaluatedEvent = resolvePriorLifecycleEvent(previous, options);
  const candidateEvent = resolvePriorLifecycleEvent(evaluatedEvent, options);
  const candidate = resolveEventEvidenceByKind(candidateEvent, options, 'candidate-manifest');
  if (JSON.stringify([...ticket.allowedPaths].sort()) !== JSON.stringify(candidate.changedFiles)) {
    controllerError(
      'ADVANCE_EVIDENCE_INVALID',
      'promotion ticket paths must equal the exact candidate change set',
    );
  }
  const consumption = {
    ticketHash: contractHash('promotion-ticket', ticket),
    ownerApprovalHash: contractHash('owner-approval', approval),
    approvalChallengeHash: contractHash('approval-challenge', challenge),
    nonceHash: approval.nonceHash,
    userRoleEventHash: approval.userRoleEventHash,
  };
  if (
    typeof options.verifyApprovalConsumption !== 'function' ||
    options.verifyApprovalConsumption(consumption) !== true
  ) {
    controllerError(
      'ADVANCE_EVIDENCE_INVALID',
      'approved lifecycle requires the exact controller-owned approval consumption record',
    );
  }
}

function advanceLifecycleCommand(request, options) {
  if (!Object.hasOwn(ADVANCE_EVIDENCE_KINDS, request.toState)) {
    controllerError(
      'ADVANCE_TARGET_INVALID',
      'reconcile advance supports reproduced through approved only',
    );
  }
  const previous = resolveContractEvidence(options, request.previousEventHash, 'learning-event');
  if (
    previous.classification !== request.classification ||
    JSON.stringify(previous.rootBindings.controllerRoot) !==
      JSON.stringify(request.rootBindings?.controllerRoot) ||
    !Array.isArray(request.evidenceHashes) ||
    !request.evidenceHashes.includes(request.previousEventHash) ||
    request.evidenceHashes.length < 2
  ) {
    controllerError(
      'ADVANCE_EVIDENCE_INVALID',
      'lifecycle advance must bind the exact prior event, root, and new evidence',
    );
  }
  const resolved = request.evidenceHashes
    .filter((hash) => hash !== request.previousEventHash)
    .map((hash) => {
      const evidence = options.resolveEvidence?.(hash);
      if (!evidence || contentHash(evidence) !== hash) {
        controllerError(
          'ADVANCE_EVIDENCE_UNRESOLVED',
          'lifecycle advance evidence must resolve from controller-owned storage',
        );
      }
      return evidence;
    });
  const kinds = new Set(resolved.map((item) => item.kind));
  if (ADVANCE_EVIDENCE_KINDS[request.toState].some((kind) => !kinds.has(kind))) {
    controllerError(
      'ADVANCE_EVIDENCE_KIND_MISSING',
      `lifecycle ${request.toState} evidence is incomplete`,
    );
  }
  validateAdvanceEvidence(previous, request, resolved, options);
  return lifecycleEvent({
    id: request.id,
    producer: request.producer,
    rootBindings: request.rootBindings,
    classification: request.classification,
    fromState: previous.toState,
    toState: request.toState,
    evidenceHashes: request.evidenceHashes,
    toolBugTested: request.toolBugTested,
  });
}

function reconcileCommand(request, options) {
  if (request.action === 'advance') return advanceLifecycleCommand(request, options);
  const lifecycle = request.events ? reconcileLifecycleRecords(request.events) : undefined;
  const store = request.evidenceRoot ? reconcileEvidenceStore(request.evidenceRoot) : undefined;
  if (!lifecycle && !store) {
    controllerError('RECONCILE_TARGET_MISSING', 'reconcile requires events or an evidence root');
  }
  return { kind: 'reconciliation-result', ...(lifecycle ?? {}), ...(store ? { store } : {}) };
}

export function runControllerCommand(command, request, options = {}) {
  if (!CONTROLLER_COMMANDS.includes(command)) {
    controllerError('UNKNOWN_COMMAND', `unsupported controller command: ${command}`);
  }
  if (!request || typeof request !== 'object' || Array.isArray(request)) {
    controllerError('INVALID_REQUEST', 'controller request must be an object');
  }
  if (command === 'capture') return captureCommand(request);
  if (command === 'evaluate') return evaluateCommand(request, options);
  if (command === 'promotion-check') return promotionCheckCommand(request, options);
  if (command === 'record-promotion') return recordPromotionCommand(request, options);
  if (command === 'record-monitor') return recordMonitorCommand(request, options);
  if (command === 'record-rollback') return recordRollbackCommand(request, options);
  return reconcileCommand(request, options);
}

function parseArguments(arguments_) {
  const command = arguments_[0];
  const requestIndex = arguments_.indexOf('--request');
  const storeIndex = arguments_.indexOf('--store');
  const keyIndex = arguments_.indexOf('--idempotency-key');
  if (!CONTROLLER_COMMANDS.includes(command) || requestIndex < 0 || !arguments_[requestIndex + 1]) {
    controllerError(
      'CLI_USAGE',
      `usage: skill-learning-loop.mjs <${CONTROLLER_COMMANDS.join('|')}> --request <json>`,
    );
  }
  return {
    command,
    requestPath: path.resolve(arguments_[requestIndex + 1]),
    storeRoot: storeIndex >= 0 ? path.resolve(arguments_[storeIndex + 1]) : undefined,
    idempotencyKey: keyIndex >= 0 ? arguments_[keyIndex + 1] : undefined,
  };
}

async function main() {
  const options = parseArguments(process.argv.slice(2));
  const request = JSON.parse(readFileSync(options.requestPath, 'utf8'));
  if (options.storeRoot || options.idempotencyKey) {
    if (!options.storeRoot || !options.idempotencyKey) {
      controllerError('STORE_ARGUMENTS_INCOMPLETE', '--store and --idempotency-key must be paired');
    }
  }
  const store = options.storeRoot
    ? new AppendOnlyEvidenceStore({ root: options.storeRoot })
    : undefined;
  const result = runControllerCommand(
    options.command,
    request,
    store
      ? {
          resolveEvidence: (hash) => store.resolve(hash),
          consumeApproval: (consumption) => store.consumeApproval(consumption),
          verifyApprovalConsumption: (binding) => store.verifyApprovalConsumption(binding),
        }
      : {},
  );
  if (store) {
    const persisted = await store.append({
      idempotencyKey: options.idempotencyKey,
      content: result,
    });
    process.stdout.write(
      `${JSON.stringify({ status: 'persisted', contentHash: persisted.contentHash, created: persisted.created })}\n`,
    );
    return;
  }
  process.stdout.write(`${JSON.stringify(result)}\n`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    const code = error instanceof SkillLearningControllerError ? error.code : 'UNEXPECTED_ERROR';
    process.stderr.write(`${JSON.stringify({ error: code, message: error.message })}\n`);
    process.exitCode = 1;
  });
}
