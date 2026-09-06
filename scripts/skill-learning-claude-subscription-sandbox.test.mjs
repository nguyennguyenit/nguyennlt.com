import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  chmod,
  lstat,
  mkdtemp,
  readFile,
  readdir,
  realpath,
  rename,
  rm,
  writeFile,
} from 'node:fs/promises';
import net from 'node:net';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { canonicalJson } from './lib/skill-learning-contract.mjs';
import {
  CLAUDE_SUBSCRIPTION_PROBE_TEXT,
  consumeClaudeSubscriptionNetworkBudgetTerminally,
  qualifyClaudeSubscriptionNetworkHost,
  applyClaudeSubscriptionCleanupResult,
  buildClaudeSubscriptionBlockedReceipt,
  buildClaudeSubscriptionCliArguments,
  buildClaudeSubscriptionEnvironment,
  buildClaudeSubscriptionTrustedHostBoundaryV2,
  classifyClaudeManagedPolicy,
  combineClaudeSubscriptionQualification,
  combineClaudeSubscriptionTrustedAdapterQualification,
  combineClaudeSubscriptionTrustedHostAdapterV2Qualification,
  consumeClaudeSubscriptionAttemptBudget,
  consumeClaudeSubscriptionDiagnosticBudgetTerminally,
  restrictClaudeSubscriptionDiagnosticReceipt,
  diagnoseClaudeSubscriptionTrustedHost,
  consumeClaudeSubscriptionTrustedAdapterAttemptBudget,
  consumeClaudeSubscriptionTrustedHostAdapterV2AttemptBudget,
  consumeClaudeSubscriptionTrustedHostAdapterV2AttemptBudgetTerminally,
  createClaudeSubscriptionRuntimeSnapshot,
  createClaudeSubscriptionProcessIdentitySha256,
  probeClaudeSubscriptionSandboxBoundary,
  provisionClaudeSubscriptionScratchRoot,
  qualifyClaudeSubscriptionTrustedAdapterObservation,
  removeClaudeSubscriptionRuntimeSnapshot,
  revalidateClaudeSubscriptionRuntimeSnapshot,
  revalidateAndBindClaudeSubscriptionAttemptBudget,
  revalidateAndBindClaudeSubscriptionTrustedAdapterAttemptBudget,
  revalidateAndBindClaudeSubscriptionTrustedHostAdapterV2AttemptBudget,
  revalidateClaudeSubscriptionAttemptBudget,
  resolveClaudePath,
  sanitizeClaudeSubscriptionError,
  selectClaudeSubscriptionFailureCode,
} from './lib/skill-learning-claude-subscription-sandbox.mjs';
import { parseClaudeSubscriptionQualificationArguments } from './skill-learning-claude-subscription-qualification.mjs';

const MODEL_ID = 'claude-sonnet-5';
const DIGEST = 'a'.repeat(64);
const NONCE = 'subscription-probe-nonce-123456789';
const ATTEMPT_ID = '27a8a96f-09df-4ea7-86e9-4048f3f96917';
const CODE_SIGNATURE_TEXT = `Executable=/Applications/Claude Code
Identifier=com.anthropic.claude-code
Format=Mach-O thin (arm64)
CandidateCDHash sha256=0fadbfdbde2ec86d378e99689630f8f9aa53d56f
Authority=Developer ID Application: Anthropic PBC (Q6L2SF6YDW)
Authority=Developer ID Certification Authority
Authority=Apple Root CA
TeamIdentifier=Q6L2SF6YDW
CDHash=0fadbfdbde2ec86d378e99689630f8f9aa53d56f
`;
const SCRATCH_BOUNDARY = {
  scratchRootIdentitySha256: 'e'.repeat(64),
  outsideScratchControlWritable: true,
  scratchRootFresh: true,
  scratchRootExternal: true,
  scratchRootMode0700: true,
  scratchWriteAllowed: true,
  outsideScratchWriteDenied: true,
  traversalWriteDenied: true,
  symlinkEscapeDenied: true,
  hardLinkEscapeDenied: true,
  crossRootRenameDenied: true,
  scratchRootStructuralMutationDenied: true,
  subprocessCreationControlAllowed: true,
  subprocessCreationDenied: true,
  outsideScratchArtifactAbsent: true,
  scratchRootIdentityPreserved: true,
  scratchProbeArtifactsRemoved: true,
};

function suppliedTrustedAdapterObservation() {
  return qualifyClaudeSubscriptionTrustedAdapterObservation({
    runtimeSha256: 'b'.repeat(64),
    versionBytes: Buffer.from('2.1.251 (Claude Code)\n'),
    authStatusBytes: Buffer.from(
      JSON.stringify({
        loggedIn: true,
        authMethod: 'claude.ai',
        apiProvider: 'firstParty',
        analyticsDisabled: false,
        projectsDirectory: '/Users/example/.claude/projects',
        email: 'private@example.com',
        orgId: 'private-org-id',
        orgName: 'Private Organization',
        subscriptionType: 'pro',
      }),
    ),
    codeSignatureBytes: Buffer.from(CODE_SIGNATURE_TEXT),
    codeSignatureVerified: true,
  });
}

function trustedAdapterQualificationInput(adapterAttestation) {
  return {
    runtimeSha256: adapterAttestation.runtime.sha256,
    processIdentitySha256: 'c'.repeat(64),
    sandboxProfileSha256: 'd'.repeat(64),
    boundary: {
      profileSha256: 'd'.repeat(64),
      exactProxyPortReachable: true,
      otherLoopbackControlReachable: true,
      otherLoopbackPortDenied: true,
      externalNetworkDenied: true,
      externalNetworkDeniedByPolicy: true,
      ...SCRATCH_BOUNDARY,
    },
    proxy: {
      schemaVersion: 1,
      kind: 'skill-learning-claude-connect-proxy-receipt',
      status: 'incomplete',
      eligibleForAgentRuntime: false,
      target: { authority: 'api.anthropic.com:443', exactAllowlist: true },
      tunnels: { attempted: 1, accepted: 1, oneUseNonce: true },
      bytes: { clientToUpstream: 1, upstreamToClient: 1 },
      tls: { intercepted: false, contentsObservable: false },
      retention: { headers: false, payload: false, credential: false },
      blockingReasons: [
        'OPAQUE_TLS_REQUEST_ENVELOPE_UNATTESTED',
        'SUBSCRIPTION_AUTH_REFRESH_BOUNDARY_UNQUALIFIED',
        'KEYCHAIN_SIDE_EFFECTS_UNATTESTED',
        'MANAGED_POLICY_BOUNDARY_UNATTESTED',
        'BROAD_HOST_READ_SURFACE_UNATTESTED',
      ],
      authorityGranted: [],
    },
    output: {
      schemaVersion: 1,
      kind: 'skill-learning-claude-output-qualification',
      status: 'incomplete',
      modelId: MODEL_ID,
      freshSession: true,
      sessionIdSha256: '1'.repeat(64),
      eventTypes: ['system:init', 'assistant', 'result:success'],
      stream: { sha256: '2'.repeat(64), byteLength: 1 },
      output: {
        sha256: createHash('sha256').update(CLAUDE_SUBSCRIPTION_PROBE_TEXT).digest('hex'),
        byteLength: Buffer.byteLength(CLAUDE_SUBSCRIPTION_PROBE_TEXT),
      },
      stderrSha256: '3'.repeat(64),
      authorityGranted: [],
    },
    managedPolicy: {
      localFilePolicyAbsent: true,
      localManagedMemoryAbsent: true,
      macosManagedPreferenceAbsent: true,
      serverManagedPolicyUnattested: true,
    },
    adapterAttestation,
  };
}

function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

function listen(server) {
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      server.off('error', reject);
      resolve(server.address().port);
    });
  });
}

function closeServer(server) {
  return new Promise((resolve, reject) =>
    server.close((error) => (error ? reject(error) : resolve())),
  );
}

test('requires one explicit attempt id and atomically exhausts the controller budget', async () => {
  assert.deepEqual(parseClaudeSubscriptionQualificationArguments(['--attempt-id', ATTEMPT_ID]), {
    attemptId: ATTEMPT_ID,
  });
  for (const arguments_ of [[], ['--attempt-id', 'not-a-uuid'], ['--unknown', ATTEMPT_ID]]) {
    assert.throws(() => parseClaudeSubscriptionQualificationArguments(arguments_));
  }

  const stateRoot = await mkdtemp(
    path.join(await realpath(tmpdir()), 'claude-subscription-attempt-test-'),
  );
  try {
    await chmod(stateRoot, 0o700);
    const receipt = await consumeClaudeSubscriptionAttemptBudget({
      attemptId: ATTEMPT_ID,
      stateRoot,
    });
    assert.deepEqual(receipt, {
      schemaVersion: 1,
      kind: 'skill-learning-claude-subscription-attempt-budget',
      consumed: true,
      oneShot: true,
      attemptIdSha256: sha256(ATTEMPT_ID),
      trustedOwnerApprovalAttested: false,
      authorityGranted: [],
    });
    assert.doesNotMatch(JSON.stringify(receipt), new RegExp(stateRoot));
    assert.doesNotMatch(JSON.stringify(receipt), new RegExp(ATTEMPT_ID));
    const entries = await readdir(stateRoot);
    assert.equal(entries.length, 1);
    const marker = await lstat(path.join(stateRoot, entries[0]));
    assert.equal(marker.isFile(), true);
    assert.equal(marker.mode & 0o777, 0o600);
    assert.deepEqual(await revalidateClaudeSubscriptionAttemptBudget(receipt), {
      presentAtRevalidation: true,
      markerIdentityPreserved: true,
      markerBytesSha256: sha256(`${canonicalJson(receipt)}\n`),
      stateRootIdentityPreserved: true,
    });
    await assert.rejects(
      consumeClaudeSubscriptionAttemptBudget({
        attemptId: '5c16e0fa-2cff-45bc-bf37-663bdd6f26f0',
        stateRoot,
      }),
      (error) => error.code === 'CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_EXHAUSTED',
    );
  } finally {
    await rm(stateRoot, { recursive: true, force: true });
  }
});

test('routes trusted adapter qualification through an explicit CLI mode', () => {
  assert.deepEqual(
    parseClaudeSubscriptionQualificationArguments([
      '--trusted-adapter',
      '--attempt-id',
      ATTEMPT_ID,
    ]),
    { attemptId: ATTEMPT_ID, trustedAdapter: true },
  );
  for (const arguments_ of [
    ['--trusted-adapter', ATTEMPT_ID],
    ['--trusted-adapter', '--attempt-id', 'not-a-uuid'],
    ['--trusted-adapter', '--attempt-id', ATTEMPT_ID, '--extra'],
  ]) {
    assert.throws(() => parseClaudeSubscriptionQualificationArguments(arguments_));
  }
});

test('routes the trusted host adapter v2 through a distinct CLI mode', () => {
  assert.deepEqual(
    parseClaudeSubscriptionQualificationArguments([
      '--trusted-host-adapter-v2',
      '--attempt-id',
      ATTEMPT_ID,
    ]),
    { attemptId: ATTEMPT_ID, trustedHostAdapterV2: true },
  );
  for (const arguments_ of [
    ['--trusted-host-adapter-v2', ATTEMPT_ID],
    ['--trusted-host-adapter-v2', '--attempt-id', 'not-a-uuid'],
    ['--trusted-host-adapter-v2', '--attempt-id', ATTEMPT_ID, '--extra'],
  ]) {
    assert.throws(() => parseClaudeSubscriptionQualificationArguments(arguments_));
  }
});

test('uses a distinct one-shot budget for the trusted adapter without retrying scratch history', async () => {
  const stateRoot = await mkdtemp(
    path.join(await realpath(tmpdir()), 'claude-trusted-adapter-attempt-test-'),
  );
  try {
    await chmod(stateRoot, 0o700);
    const historical = await consumeClaudeSubscriptionAttemptBudget({
      attemptId: ATTEMPT_ID,
      stateRoot,
    });
    const trusted = await consumeClaudeSubscriptionTrustedAdapterAttemptBudget({
      attemptId: '5c16e0fa-2cff-45bc-bf37-663bdd6f26f0',
      stateRoot,
    });
    assert.equal(historical.kind, 'skill-learning-claude-subscription-attempt-budget');
    assert.equal(trusted.kind, 'skill-learning-claude-subscription-trusted-adapter-attempt-budget');
    assert.equal((await readdir(stateRoot)).length, 2);
    await assert.rejects(
      consumeClaudeSubscriptionTrustedAdapterAttemptBudget({
        attemptId: 'a69aa839-8562-47a3-a562-a4e6f5d321fb',
        stateRoot,
      }),
      (error) => error.code === 'CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_EXHAUSTED',
    );
    const terminalReceipt = {
      status: 'qualified',
      eligibleForAgentRuntime: false,
      authorityGranted: [],
    };
    await revalidateAndBindClaudeSubscriptionTrustedAdapterAttemptBudget(terminalReceipt, trusted);
    assert.equal(terminalReceipt.attemptBudget.kind, trusted.kind);
    await assert.rejects(
      revalidateAndBindClaudeSubscriptionAttemptBudget(
        {
          status: 'qualified',
          eligibleForAgentRuntime: false,
          authorityGranted: [],
        },
        historical,
      ),
      (error) => error.code === 'CLAUDE_SUBSCRIPTION_ATTEMPT_RECEIPT_INVALID',
    );
    await assert.rejects(
      revalidateAndBindClaudeSubscriptionAttemptBudget(
        {
          status: 'qualified',
          eligibleForAgentRuntime: false,
          authorityGranted: [],
        },
        trusted,
      ),
      (error) => error.code === 'CLAUDE_SUBSCRIPTION_ATTEMPT_RECEIPT_INVALID',
    );
  } finally {
    await rm(stateRoot, { recursive: true, force: true });
  }
});

test('uses a distinct v2 one-shot budget without touching either v1 marker', async () => {
  const stateRoot = await mkdtemp(
    path.join(await realpath(tmpdir()), 'claude-trusted-host-adapter-v2-attempt-test-'),
  );
  try {
    await chmod(stateRoot, 0o700);
    const v1 = await consumeClaudeSubscriptionTrustedAdapterAttemptBudget({
      attemptId: ATTEMPT_ID,
      stateRoot,
    });
    const v2 = await consumeClaudeSubscriptionTrustedHostAdapterV2AttemptBudget({
      attemptId: '5c16e0fa-2cff-45bc-bf37-663bdd6f26f0',
      stateRoot,
    });
    assert.equal(v1.kind, 'skill-learning-claude-subscription-trusted-adapter-attempt-budget');
    assert.equal(
      v2.kind,
      'skill-learning-claude-subscription-trusted-host-adapter-v2-attempt-budget',
    );
    assert.deepEqual((await readdir(stateRoot)).sort(), [
      'claude-subscription-trusted-adapter-attempt-v1.consumed.json',
      'claude-subscription-trusted-host-adapter-attempt-v2.consumed.json',
    ]);
    await assert.rejects(
      consumeClaudeSubscriptionTrustedHostAdapterV2AttemptBudget({
        attemptId: 'a69aa839-8562-47a3-a562-a4e6f5d321fb',
        stateRoot,
      }),
      (error) => error.code === 'CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_EXHAUSTED',
    );
    const terminalReceipt = {
      status: 'qualified',
      eligibleForAgentRuntime: false,
      authorityGranted: [],
    };
    await revalidateAndBindClaudeSubscriptionTrustedHostAdapterV2AttemptBudget(terminalReceipt, v2);
    assert.equal(terminalReceipt.attemptBudget.kind, v2.kind);
  } finally {
    await rm(stateRoot, { recursive: true, force: true });
  }
});

test('keeps partial v2 marker consumption exhausted and recoverable', async () => {
  for (const faultStage of ['marker-write', 'marker-fsync', 'state-root-fsync', 'marker-lstat']) {
    const stateRoot = await mkdtemp(
      path.join(await realpath(tmpdir()), `claude-v2-budget-${faultStage}-`),
    );
    try {
      await chmod(stateRoot, 0o700);
      let failure;
      await assert.rejects(
        consumeClaudeSubscriptionTrustedHostAdapterV2AttemptBudget({
          attemptId: ATTEMPT_ID,
          stateRoot,
          faultInjection: async (stage) => {
            if (stage === faultStage) throw new Error('injected attempt-budget fault');
          },
        }),
        (error) => {
          failure = error;
          return error.code === 'CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_FAILED';
        },
      );
      assert.deepEqual(failure.attemptBudget, {
        schemaVersion: 1,
        kind: 'skill-learning-claude-subscription-trusted-host-adapter-v2-attempt-budget',
        consumed: true,
        oneShot: true,
        attemptIdSha256: sha256(ATTEMPT_ID),
        trustedOwnerApprovalAttested: false,
        authorityGranted: [],
      });
      const entries = await readdir(stateRoot);
      assert.deepEqual(entries, [
        'claude-subscription-trusted-host-adapter-attempt-v2.consumed.json',
      ]);
      const marker = await lstat(path.join(stateRoot, entries[0]));
      assert.equal(marker.isFile(), true);
      assert.equal(marker.mode & 0o777, 0o600);
      await assert.rejects(
        revalidateClaudeSubscriptionAttemptBudget(failure.attemptBudget),
        (error) => error.code === 'CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_INCOMPLETE',
      );
      await assert.rejects(
        consumeClaudeSubscriptionTrustedHostAdapterV2AttemptBudget({
          attemptId: '5c16e0fa-2cff-45bc-bf37-663bdd6f26f0',
          stateRoot,
        }),
        (error) => error.code === 'CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_EXHAUSTED',
      );
    } finally {
      await rm(stateRoot, { recursive: true, force: true });
    }
  }
});

test('terminalizes every partial v2 marker failure without runtime authority', async () => {
  for (const faultStage of ['marker-write', 'marker-fsync', 'state-root-fsync', 'marker-lstat']) {
    const stateRoot = await mkdtemp(
      path.join(await realpath(tmpdir()), `claude-v2-terminal-${faultStage}-`),
    );
    try {
      await chmod(stateRoot, 0o700);
      const result = await consumeClaudeSubscriptionTrustedHostAdapterV2AttemptBudgetTerminally({
        attemptId: ATTEMPT_ID,
        stateRoot,
        faultInjection: async (stage) => {
          if (stage === faultStage) throw new Error('injected attempt-budget fault');
        },
      });
      assert.equal(Object.hasOwn(result, 'attemptBudget'), false);
      assert.equal(result.terminalReceipt.status, 'blocked');
      assert.equal(result.terminalReceipt.adapterEligible, false);
      assert.equal(result.terminalReceipt.eligibleForAgentRuntime, false);
      assert.deepEqual(result.terminalReceipt.authorityGranted, []);
      assert.deepEqual(result.terminalReceipt.failure, {
        code: 'CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_INCOMPLETE',
        prior: {
          code: 'CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_FAILED',
          stage: 'attempt-budget-consumption',
        },
      });
      assert.deepEqual(result.terminalReceipt.cleanup, {
        attempted: true,
        attemptBudgetRevalidatedDuringBinding: false,
        attemptBudgetFailureCode: 'CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_INCOMPLETE',
        scratchProvisioned: false,
        scratchIdentityPreserved: false,
        scratchRemoved: false,
        secureErasureClaimed: false,
        succeeded: false,
      });
      assert.deepEqual(result.terminalReceipt.blockingReasons.slice(0, 2), [
        'CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_INCOMPLETE',
        'CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_FAILED',
      ]);
      assert.deepEqual(await readdir(stateRoot), [
        'claude-subscription-trusted-host-adapter-attempt-v2.consumed.json',
      ]);
    } finally {
      await rm(stateRoot, { recursive: true, force: true });
    }
  }
});

test('sanitizes invalid preflight evidence instead of laundering it or losing terminal receipt', async () => {
  const stateRoot = await mkdtemp(
    path.join(await realpath(tmpdir()), 'claude-v2-terminal-invalid-preflight-'),
  );
  try {
    await chmod(stateRoot, 0o700);
    const result = await consumeClaudeSubscriptionTrustedHostAdapterV2AttemptBudgetTerminally({
      attemptId: ATTEMPT_ID,
      stateRoot,
      faultInjection: async (stage) => {
        if (stage === 'marker-write') throw new Error('injected attempt-budget fault');
      },
      sourceBefore: {
        attemptBudget: { forged: true },
        nested: { authorityGranted: ['promotion'] },
      },
      skillBefore: { secret: 'must-not-survive' },
      invocation: { authorityGranted: ['FORGED_RUNTIME_AUTHORITY'] },
    });
    assert.equal(result.terminalReceipt.status, 'blocked');
    assert.equal(result.terminalReceipt.eligibleForAgentRuntime, false);
    assert.deepEqual(result.terminalReceipt.authorityGranted, []);
    assert.equal(Object.hasOwn(result.terminalReceipt, 'attemptBudget'), false);
    assert.doesNotMatch(
      JSON.stringify(result.terminalReceipt),
      /forged|promotion|must-not-survive|FORGED_RUNTIME_AUTHORITY/,
    );
    assert.equal(
      result.terminalReceipt.cleanup.attemptBudgetFailureCode,
      'CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_INCOMPLETE',
    );
    assert.deepEqual(await readdir(stateRoot), [
      'claude-subscription-trusted-host-adapter-attempt-v2.consumed.json',
    ]);
  } finally {
    await rm(stateRoot, { recursive: true, force: true });
  }
});

test('rejects fault injection against the default live attempt state before invoking it', async () => {
  let injectionCalled = false;
  await assert.rejects(
    consumeClaudeSubscriptionTrustedHostAdapterV2AttemptBudgetTerminally({
      attemptId: ATTEMPT_ID,
      faultInjection: async () => {
        injectionCalled = true;
      },
    }),
    (error) => error.code === 'CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_INVALID',
  );
  assert.equal(injectionCalled, false);
});

test('describes the signed-host v2 boundary without Seatbelt enforcement claims', () => {
  const boundary = buildClaudeSubscriptionTrustedHostBoundaryV2({
    scratchRootIdentitySha256: 'e'.repeat(64),
  });
  assert.deepEqual(boundary, {
    schemaVersion: 1,
    kind: 'skill-learning-claude-trusted-host-boundary',
    networkBoundary: 'trusted-signed-adapter',
    proxyNonBypassTrusted: true,
    directNetworkDenied: false,
    hostFilesystemIsolation: false,
    writesOutsideScratchDenied: false,
    scratch: {
      identitySha256: 'e'.repeat(64),
      fresh: true,
      external: true,
      mode: '0700',
    },
    authorityGranted: [],
  });
  assert.equal(Object.hasOwn(boundary, 'exactNetwork'), false);
  assert.equal(Object.hasOwn(boundary, 'sandboxProfileSha256'), false);
});

test('keeps v2 qualification host-only and orders source/skill binding around direct execution', async () => {
  assert.throws(
    () => combineClaudeSubscriptionTrustedHostAdapterV2Qualification({}),
    (error) => error.code === 'CLAUDE_SUBSCRIPTION_TRUSTED_ADAPTER_EXECUTION_UNATTESTED',
  );

  const source = await readFile(
    new URL('./lib/skill-learning-claude-subscription-sandbox.mjs', import.meta.url),
    'utf8',
  );
  const functionStart = source.indexOf('async function runClaudeSubscriptionTrustedHost');
  const functionSource = source.slice(functionStart);
  const consumeIndex = functionSource.indexOf('consumeTrustedHostBudgetTerminally');
  const modelLockIndex = functionSource.indexOf("modelId !== 'claude-sonnet-5'");
  const sourceBeforeIndex = functionSource.indexOf(
    'const sourceBefore = await attestControllerSource',
  );
  const skillBeforeIndex = functionSource.indexOf(
    'const skillBefore = await buildSkillQualificationPacket',
  );
  const invocationIndex = functionSource.indexOf(
    'const invocation = buildClaudeSubscriptionTrustedHostInvocationV2',
  );
  const runtimeObservationIndex = functionSource.indexOf(
    'await openClaudeSubscriptionTrustedAdapterRuntimeLease',
  );
  const terminalConsumeIndex = functionSource.indexOf('consumeTrustedHostBudgetTerminally');
  const resourceTryIndex = functionSource.indexOf('try {', terminalConsumeIndex);
  const spawnIndex = functionSource.indexOf('const child = spawn(');
  const sandboxExecIndex = functionSource.indexOf("'/usr/bin/sandbox-exec'");
  const sourceAfterIndex = functionSource.indexOf(
    'const sourceAfter = await attestControllerSource',
  );
  const skillAfterIndex = functionSource.indexOf(
    'const skillAfter = await buildSkillQualificationPacket',
  );

  assert.ok(functionStart >= 0);
  assert.ok(modelLockIndex >= 0);
  assert.ok(modelLockIndex < sourceBeforeIndex);
  assert.ok(consumeIndex >= 0);
  assert.ok(sourceBeforeIndex >= 0);
  assert.ok(skillBeforeIndex > sourceBeforeIndex);
  assert.ok(invocationIndex > skillBeforeIndex);
  assert.ok(consumeIndex > invocationIndex);
  assert.ok(terminalConsumeIndex === consumeIndex);
  assert.ok(resourceTryIndex > consumeIndex);
  assert.ok(runtimeObservationIndex > consumeIndex);
  assert.ok(runtimeObservationIndex > resourceTryIndex);
  assert.ok(spawnIndex > skillBeforeIndex);
  assert.match(
    functionSource,
    /const child = spawn\(\s*runtimeLease\.executablePath,\s*invocation\.arguments_/,
  );
  assert.equal(sandboxExecIndex, -1);
  assert.ok(sourceAfterIndex > spawnIndex);
  assert.ok(skillAfterIndex > sourceAfterIndex);
  assert.match(functionSource, /directNetworkDenied !== false/);
  assert.match(functionSource, /hostFilesystemIsolation !== false/);
  assert.doesNotMatch(functionSource, /exactNetwork: true/);
  assert.match(
    functionSource,
    /terminalReceipt = buildClaudeSubscriptionTrustedHostAdapterV2PreterminalReceipt/,
  );
  assert.match(functionSource, /revalidateAndBindClaudeSubscriptionAttemptBudgetWithKind/);
  assert.match(functionSource, /if \(attemptBudgetResult\.terminalReceipt\) return/);
  assert.doesNotMatch(functionSource, /buildFailureReceipt:/);

  const blockedBuilderStart = source.indexOf(
    'function buildClaudeSubscriptionTrustedHostAdapterV2BlockedReceipt',
  );
  const blockedBuilderSource = source.slice(blockedBuilderStart, functionStart);
  assert.ok(blockedBuilderStart >= 0);
  assert.match(blockedBuilderSource, /modelExecutionObserved: false/);
  assert.doesNotMatch(blockedBuilderSource, /modelExecutionObserved: processStarted/);
  assert.match(blockedBuilderSource, /proxy\.status === 'incomplete'/);
  assert.match(blockedBuilderSource, /proxy\.tunnels\.attempted === 1/);
  assert.match(blockedBuilderSource, /proxy\.tunnels\.accepted === 1/);
  assert.match(blockedBuilderSource, /proxyReceiptPresent: proxyComponentValid/);

  const terminalHelperStart = source.indexOf(
    'export async function consumeClaudeSubscriptionTrustedHostAdapterV2AttemptBudgetTerminally',
  );
  const terminalHelperEnd = source.indexOf(
    'async function withRevalidatedClaudeSubscriptionAttemptBudget',
    terminalHelperStart,
  );
  const terminalHelperSource = source.slice(terminalHelperStart, terminalHelperEnd);
  assert.ok(terminalHelperStart >= 0);
  assert.ok(terminalHelperEnd > terminalHelperStart);
  assert.doesNotMatch(terminalHelperSource, /sourceBefore|skillBefore|invocation/);
});

test('executes and codesigns one stable runtime snapshot then rejects path replacement', async (t) => {
  if (process.platform !== 'darwin') return t.skip('macOS runtime snapshot contract');
  const stateRoot = await mkdtemp(
    path.join(await realpath(tmpdir()), 'claude-runtime-snapshot-test-'),
  );
  let snapshot;
  try {
    await chmod(stateRoot, 0o700);
    snapshot = await createClaudeSubscriptionRuntimeSnapshot({
      runtimePath: process.execPath,
      stateRoot,
    });
    const before = await revalidateClaudeSubscriptionRuntimeSnapshot(snapshot);
    assert.deepEqual(before, snapshot.observation);

    const execution = spawnSync(snapshot.executablePath, ['--version'], { encoding: 'utf8' });
    assert.equal(execution.status, 0);
    assert.equal(execution.stdout, `${process.version}\n`);
    assert.equal(execution.stderr, '');
    const display = spawnSync('/usr/bin/codesign', ['-dv', '--verbose=4', snapshot.executablePath]);
    const verification = spawnSync('/usr/bin/codesign', [
      '--verify',
      '--deep',
      '--strict',
      snapshot.executablePath,
    ]);
    assert.equal(display.status, 0);
    assert.equal(verification.status, 0);

    const replacementPath = path.join(snapshot.snapshotRoot, 'replacement');
    await writeFile(replacementPath, await readFile('/bin/cat'), { mode: 0o500 });
    await rename(replacementPath, snapshot.executablePath);
    await assert.rejects(
      revalidateClaudeSubscriptionRuntimeSnapshot(snapshot),
      (error) => error.code === 'CLAUDE_SUBSCRIPTION_RUNTIME_SNAPSHOT_DRIFTED',
    );
  } finally {
    if (snapshot) await removeClaudeSubscriptionRuntimeSnapshot(snapshot);
    await rm(stateRoot, { recursive: true, force: true });
  }
});

test('consumes the trusted budget before host observation and forbids a second home context', async () => {
  const source = await readFile(
    new URL('./lib/skill-learning-claude-subscription-sandbox.mjs', import.meta.url),
    'utf8',
  );
  const functionStart = source.indexOf(
    'export async function qualifyClaudeSubscriptionTrustedAdapterSandbox',
  );
  const functionSource = source.slice(functionStart);
  const consumeIndex = functionSource.indexOf(
    'consumeClaudeSubscriptionTrustedAdapterAttemptBudget',
  );
  const atomicityGuardIndex = functionSource.indexOf(
    'CLAUDE_SUBSCRIPTION_EXECUTION_PATH_ATOMICITY_UNRESOLVED',
  );
  const observeIndex = functionSource.indexOf('openClaudeSubscriptionTrustedAdapterRuntimeLease');

  assert.ok(functionStart >= 0);
  assert.match(source, /const TRUSTED_ADAPTER_SAME_UID_PATH_SWAP_ACCEPTED = true;/);
  assert.ok(atomicityGuardIndex >= 0);
  assert.ok(consumeIndex > atomicityGuardIndex);
  assert.ok(consumeIndex >= 0);
  assert.ok(observeIndex > consumeIndex);
  assert.match(functionSource, /const hostHome = homedir\(\)/);
  assert.match(functionSource, /home !== hostHome/);
  assert.match(functionSource, /home: hostHome/);

  const observationStart = source.indexOf(
    'async function openClaudeSubscriptionTrustedAdapterRuntimeLease',
  );
  const observationEnd = source.indexOf(
    'function verifyClaudeSubscriptionTrustedAdapterAttestation',
    observationStart,
  );
  const observationSource = source.slice(observationStart, observationEnd);
  const signatureIndex = observationSource.indexOf("'/usr/bin/codesign'");
  const signatureValidationIndex = observationSource.indexOf(
    'validateClaudeSubscriptionCodeSignature',
  );
  const versionIndex = observationSource.indexOf("['--version']");

  assert.ok(observationStart >= 0);
  assert.ok(signatureIndex >= 0);
  assert.ok(signatureValidationIndex > signatureIndex);
  assert.ok(versionIndex > signatureValidationIndex);
  assert.doesNotMatch(
    observationSource,
    /removeClaudeSubscriptionRuntimeSnapshot\(runtimeLease\)\.catch/,
  );
});

test('rejects a replaced one-shot marker before terminal receipt binding', async () => {
  const stateRoot = await mkdtemp(
    path.join(await realpath(tmpdir()), 'claude-subscription-attempt-drift-test-'),
  );
  const markerPath = path.join(stateRoot, 'claude-subscription-scratch-attempt-v1.consumed.json');
  try {
    await chmod(stateRoot, 0o700);
    const receipt = await consumeClaudeSubscriptionAttemptBudget({
      attemptId: ATTEMPT_ID,
      stateRoot,
    });
    await rm(markerPath);
    await writeFile(markerPath, `${JSON.stringify(receipt)}\n`, { mode: 0o600 });
    await assert.rejects(
      revalidateClaudeSubscriptionAttemptBudget(receipt),
      (error) => error.code === 'CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_DRIFTED',
    );
  } finally {
    await rm(stateRoot, { recursive: true, force: true });
  }
});

test('uses a high-entropy non-repeatable process pseudonym instead of a pid digest', () => {
  const first = createClaudeSubscriptionProcessIdentitySha256(1234);
  const second = createClaudeSubscriptionProcessIdentitySha256(1234);
  assert.match(first, /^[a-f0-9]{64}$/);
  assert.match(second, /^[a-f0-9]{64}$/);
  assert.notEqual(first, second);
  assert.notEqual(first, sha256('1234'));
});

test('revalidates during binding and rejects fabricated or authority-bearing evidence', async () => {
  const stateRoot = await mkdtemp(
    path.join(await realpath(tmpdir()), 'claude-subscription-attempt-bind-test-'),
  );
  try {
    await chmod(stateRoot, 0o700);
    const attemptBudget = await consumeClaudeSubscriptionAttemptBudget({
      attemptId: ATTEMPT_ID,
      stateRoot,
    });
    const terminalReceipt = {
      status: 'blocked',
      eligibleForAgentRuntime: false,
      authorityGranted: [],
    };
    const result = await revalidateAndBindClaudeSubscriptionAttemptBudget(
      terminalReceipt,
      attemptBudget,
    );
    assert.equal(result, terminalReceipt);
    assert.equal(result.attemptBudget.attemptIdSha256, sha256(ATTEMPT_ID));
    assert.equal(result.attemptBudget.revalidatedDuringBinding, true);
    assert.equal(result.attemptBudget.trustedOwnerApprovalAttested, false);
    assert.deepEqual(result.attemptBudget.authorityGranted, []);
    await assert.rejects(
      revalidateAndBindClaudeSubscriptionAttemptBudget(
        { ...terminalReceipt, attemptBudget: undefined },
        { ...attemptBudget },
      ),
    );
    await assert.rejects(
      revalidateAndBindClaudeSubscriptionAttemptBudget(
        {
          status: 'blocked',
          eligibleForAgentRuntime: false,
          authorityGranted: ['unexpected'],
        },
        attemptBudget,
      ),
    );
  } finally {
    await rm(stateRoot, { recursive: true, force: true });
  }
});

test('cannot bind after a marker drifts following an earlier point-in-time validation', async () => {
  const stateRoot = await mkdtemp(
    path.join(await realpath(tmpdir()), 'claude-subscription-attempt-bind-drift-test-'),
  );
  const markerPath = path.join(stateRoot, 'claude-subscription-scratch-attempt-v1.consumed.json');
  try {
    await chmod(stateRoot, 0o700);
    const attemptBudget = await consumeClaudeSubscriptionAttemptBudget({
      attemptId: ATTEMPT_ID,
      stateRoot,
    });
    await revalidateClaudeSubscriptionAttemptBudget(attemptBudget);
    await rm(markerPath);
    const terminalReceipt = {
      status: 'blocked',
      eligibleForAgentRuntime: false,
      authorityGranted: [],
    };
    await assert.rejects(
      revalidateAndBindClaudeSubscriptionAttemptBudget(terminalReceipt, attemptBudget),
      (error) => error.code === 'CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_DRIFTED',
    );
    assert.equal(Object.hasOwn(terminalReceipt, 'attemptBudget'), false);
  } finally {
    await rm(stateRoot, { recursive: true, force: true });
  }
});

test('builds a customization-disabled tool-free subscription CLI contract', () => {
  const arguments_ = buildClaudeSubscriptionCliArguments({ modelId: MODEL_ID });
  assert.deepEqual(arguments_.slice(0, 2), ['-p', '--safe-mode']);
  assert.ok(arguments_.includes('--restricted'));
  assert.deepEqual(
    arguments_.slice(arguments_.indexOf('--tools'), arguments_.indexOf('--tools') + 2),
    ['--tools', ''],
  );
  assert.deepEqual(
    arguments_.slice(arguments_.indexOf('--mcp-config'), arguments_.indexOf('--mcp-config') + 2),
    ['--mcp-config', '{"mcpServers":{}}'],
  );
  assert.deepEqual(
    arguments_.slice(arguments_.indexOf('--agents'), arguments_.indexOf('--agents') + 2),
    ['--agents', '{}'],
  );
  assert.ok(arguments_.includes('--strict-mcp-config'));
  assert.ok(arguments_.includes('--no-session-persistence'));
  assert.ok(arguments_.includes('--disable-slash-commands'));
  assert.ok(arguments_.includes('--system-prompt'));
  assert.ok(arguments_.includes('--prompt-suggestions'));
  assert.ok(arguments_.includes('false'));
  assert.deepEqual(
    arguments_.slice(
      arguments_.indexOf('--permission-mode'),
      arguments_.indexOf('--permission-mode') + 2,
    ),
    ['--permission-mode', 'dontAsk'],
  );
  assert.equal(arguments_.at(-1), '--verbose');
  assert.equal(
    arguments_.some((value) => value === '--bare'),
    false,
  );
});

test('sanitizes a locally observed first-party subscription adapter attestation', () => {
  const attestation = qualifyClaudeSubscriptionTrustedAdapterObservation({
    runtimeSha256: 'b'.repeat(64),
    versionBytes: Buffer.from('2.1.251 (Claude Code)\n'),
    authStatusBytes: Buffer.from(
      JSON.stringify({
        loggedIn: true,
        authMethod: 'claude.ai',
        apiProvider: 'firstParty',
        analyticsDisabled: false,
        projectsDirectory: '/Users/example/.claude/projects',
        email: 'private@example.com',
        orgId: 'private-org-id',
        orgName: 'Private Organization',
        subscriptionType: 'pro',
      }),
    ),
    codeSignatureBytes: Buffer.from(CODE_SIGNATURE_TEXT),
    codeSignatureVerified: true,
  });

  assert.equal(attestation.status, 'incomplete');
  assert.equal(attestation.evidenceSource, 'supplied-unattested');
  assert.equal(attestation.adapterEligible, false);
  assert.equal(attestation.runtime.sha256, 'b'.repeat(64));
  assert.equal(attestation.runtime.binaryHashBound, true);
  assert.equal(attestation.authentication.mode, 'subscription-oauth');
  assert.equal(attestation.authentication.apiProvider, 'firstParty');
  assert.equal(attestation.authentication.subscriptionType, 'pro');
  assert.equal(attestation.authentication.credentialObservedByController, false);
  assert.equal(attestation.authentication.personalFieldsRetained, false);
  assert.equal(attestation.trust.tlsRequestOpaqueAccepted, true);
  assert.equal(attestation.trust.sameUidPathMutationExcluded, true);
  assert.equal(attestation.codeSignature.verified, true);
  assert.equal(attestation.codeSignature.teamIdentifier, 'Q6L2SF6YDW');
  assert.deepEqual(attestation.blockingReasons, ['HOST_OBSERVATION_UNATTESTED']);
  assert.deepEqual(attestation.authorityGranted, []);
  assert.doesNotMatch(JSON.stringify(attestation), /private@example|private-org|\/Users\/example/);
});

test('rejects drifted, ambiguous, non-subscription, or secret-bearing adapter status', () => {
  const base = {
    loggedIn: true,
    authMethod: 'claude.ai',
    apiProvider: 'firstParty',
    analyticsDisabled: false,
    projectsDirectory: '/Users/example/.claude/projects',
    email: 'private@example.com',
    orgId: 'private-org-id',
    orgName: 'Private Organization',
    subscriptionType: 'pro',
  };
  const options = (authStatusBytes) => ({
    runtimeSha256: 'b'.repeat(64),
    versionBytes: Buffer.from('2.1.251 (Claude Code)\n'),
    authStatusBytes,
    codeSignatureBytes: Buffer.from(CODE_SIGNATURE_TEXT),
    codeSignatureVerified: true,
  });
  for (const status of [
    { ...base, loggedIn: false },
    { ...base, authMethod: 'console' },
    { ...base, apiProvider: 'thirdParty' },
    { ...base, subscriptionType: 'api' },
    { ...base, apiKey: 'forbidden-secret' },
  ]) {
    assert.throws(() =>
      qualifyClaudeSubscriptionTrustedAdapterObservation(
        options(Buffer.from(JSON.stringify(status))),
      ),
    );
  }
  assert.throws(() =>
    qualifyClaudeSubscriptionTrustedAdapterObservation(
      options(
        Buffer.from(
          JSON.stringify(base).replace('"loggedIn":true', '"loggedIn":false,"loggedIn":true'),
        ),
      ),
    ),
  );
  for (const evidence of [
    { ...options(Buffer.from(JSON.stringify(base))), codeSignatureVerified: false },
    {
      ...options(Buffer.from(JSON.stringify(base))),
      codeSignatureBytes: Buffer.from(
        CODE_SIGNATURE_TEXT.replace('TeamIdentifier=Q6L2SF6YDW', 'TeamIdentifier=FORGEDTEAM'),
      ),
    },
    {
      ...options(Buffer.from(JSON.stringify(base))),
      codeSignatureBytes: Buffer.from(
        CODE_SIGNATURE_TEXT.replace('Anthropic PBC', 'Untrusted Publisher'),
      ),
    },
    {
      ...options(Buffer.from(JSON.stringify(base))),
      versionBytes: Buffer.from('Claude Code unknown\n'),
    },
  ]) {
    assert.throws(() => qualifyClaudeSubscriptionTrustedAdapterObservation(evidence));
  }
});

test('builds an allowlisted environment without injected provider credentials', () => {
  const environment = buildClaudeSubscriptionEnvironment({
    home: '/private/qualification-home',
    workingDirectory: '/private/qualification-work',
    proxyPort: 43_219,
    nonce: NONCE,
  });
  assert.deepEqual(Object.keys(environment).sort(), [
    'CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC',
    'CLAUDE_CODE_PROXY_RESOLVES_HOSTS',
    'CLAUDE_CODE_SKIP_PROMPT_HISTORY',
    'CLAUDE_CODE_TMPDIR',
    'DISABLE_AUTOUPDATER',
    'DISABLE_ERROR_REPORTING',
    'DISABLE_PROMPT_CACHING',
    'DISABLE_TELEMETRY',
    'ENABLE_CLAUDEAI_MCP_SERVERS',
    'HOME',
    'HTTPS_PROXY',
    'HTTP_PROXY',
    'LANG',
    'NO_PROXY',
    'PATH',
    'TMPDIR',
  ]);
  assert.match(environment.HTTPS_PROXY, /^http:\/\/qualification:[^@]+@127\.0\.0\.1:43219$/);
  assert.equal(environment.HTTP_PROXY, environment.HTTPS_PROXY);
  assert.equal(environment.NO_PROXY, '');
  assert.equal(environment.ENABLE_CLAUDEAI_MCP_SERVERS, 'false');
  assert.equal(environment.CLAUDE_CODE_TMPDIR, '/private/qualification-work');
  assert.equal(environment.TMPDIR, '/private/qualification-work');
  assert.equal(
    Object.keys(environment).some((key) => /^ANTHROPIC_/.test(key)),
    false,
  );
  assert.equal(Object.hasOwn(environment, 'CLAUDE_CODE_OAUTH_TOKEN'), false);
});

test('resolves Claude from explicit host search paths without widening the sandbox child PATH', async () => {
  const directory = await mkdtemp(path.join(tmpdir(), 'claude-host-path-'));
  const executable = path.join(directory, 'claude');
  try {
    await writeFile(executable, '#!/bin/sh\nexit 0\n', { mode: 0o700 });
    await chmod(executable, 0o700);
    assert.equal(resolveClaudePath(undefined, { searchPaths: [executable] }), executable);

    const environment = buildClaudeSubscriptionEnvironment({
      home: '/private/qualification-home',
      workingDirectory: '/private/qualification-work',
      proxyPort: 43_219,
      nonce: NONCE,
    });
    assert.equal(environment.PATH, '/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin');
    assert.doesNotMatch(environment.PATH, new RegExp(directory));
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test('combines only an opaque authority-empty subscription connectivity receipt', () => {
  const receipt = combineClaudeSubscriptionQualification({
    runtimeSha256: 'b'.repeat(64),
    processIdentitySha256: 'c'.repeat(64),
    sandboxProfileSha256: 'd'.repeat(64),
    boundary: {
      profileSha256: 'd'.repeat(64),
      exactProxyPortReachable: true,
      otherLoopbackControlReachable: true,
      otherLoopbackPortDenied: true,
      externalNetworkDenied: true,
      externalNetworkDeniedByPolicy: true,
      ...SCRATCH_BOUNDARY,
    },
    proxy: {
      schemaVersion: 1,
      kind: 'skill-learning-claude-connect-proxy-receipt',
      status: 'incomplete',
      eligibleForAgentRuntime: false,
      target: { authority: 'api.anthropic.com:443', exactAllowlist: true },
      tunnels: { attempted: 1, accepted: 1, oneUseNonce: true },
      bytes: { clientToUpstream: 1, upstreamToClient: 1 },
      tls: { intercepted: false, contentsObservable: false },
      retention: { headers: false, payload: false, credential: false },
      blockingReasons: [
        'OPAQUE_TLS_REQUEST_ENVELOPE_UNATTESTED',
        'SUBSCRIPTION_AUTH_REFRESH_BOUNDARY_UNQUALIFIED',
        'KEYCHAIN_SIDE_EFFECTS_UNATTESTED',
        'MANAGED_POLICY_BOUNDARY_UNATTESTED',
        'BROAD_HOST_READ_SURFACE_UNATTESTED',
      ],
      authorityGranted: [],
    },
    output: {
      schemaVersion: 1,
      kind: 'skill-learning-claude-output-qualification',
      status: 'incomplete',
      modelId: MODEL_ID,
      freshSession: true,
      sessionIdSha256: '1'.repeat(64),
      eventTypes: ['system:init', 'assistant', 'result:success'],
      stream: { sha256: '2'.repeat(64), byteLength: 1 },
      output: {
        sha256: sha256(CLAUDE_SUBSCRIPTION_PROBE_TEXT),
        byteLength: Buffer.byteLength(CLAUDE_SUBSCRIPTION_PROBE_TEXT),
      },
      stderrSha256: '3'.repeat(64),
      authorityGranted: [],
    },
    managedPolicy: {
      localFilePolicyAbsent: true,
      localManagedMemoryAbsent: true,
      macosManagedPreferenceAbsent: true,
      serverManagedPolicyUnattested: true,
    },
  });
  assert.equal(receipt.status, 'incomplete');
  assert.equal(receipt.eligibleForAgentRuntime, false);
  assert.equal(receipt.authentication.mode, 'subscription-oauth');
  assert.equal(receipt.transport.tlsIntercepted, false);
  assert.equal(receipt.transport.requestEnvelopeAttested, false);
  assert.equal(receipt.sandbox.writesOutsideScratchDenied, true);
  assert.equal(receipt.sandbox.scratch.fresh, true);
  assert.equal(receipt.sandbox.scratch.external, true);
  assert.equal(receipt.sandbox.scratch.mode, '0700');
  assert.equal(receipt.sandbox.scratch.writeAllowed, true);
  assert.equal(receipt.sandbox.scratch.rootStructuralMutationDenied, true);
  assert.equal(receipt.sandbox.scratch.identityPreservedBeforeCleanup, true);
  assert.equal(receipt.sandbox.subprocessCreationDenied, true);
  assert.equal(Object.hasOwn(receipt.sandbox, 'fileWritesDenied'), false);
  assert.equal(receipt.output.modelId, MODEL_ID);
  assert.deepEqual(receipt.authorityGranted, []);
  assert.deepEqual(receipt.blockingReasons, [
    'OPAQUE_TLS_REQUEST_ENVELOPE_UNATTESTED',
    'SUBSCRIPTION_AUTH_REFRESH_BOUNDARY_UNQUALIFIED',
    'KEYCHAIN_SIDE_EFFECTS_UNATTESTED',
    'MANAGED_POLICY_BOUNDARY_UNATTESTED',
    'BROAD_HOST_READ_SURFACE_UNATTESTED',
    'CONTROLLER_SOURCE_IDENTITY_UNATTESTED',
    'TRUSTED_USER_ROLE_APPROVAL_INGRESS_UNAVAILABLE',
  ]);
  assert.doesNotMatch(JSON.stringify(receipt), /subscription-probe-nonce|\/private\//);
});

test('rejects component-only trusted-adapter laundering outside the host runner', () => {
  const supplied = suppliedTrustedAdapterObservation();
  const cloned = JSON.parse(JSON.stringify(supplied));
  for (const input of [
    trustedAdapterQualificationInput(supplied),
    trustedAdapterQualificationInput(cloned),
    { ...trustedAdapterQualificationInput(supplied), runtimeSha256: 'f'.repeat(64) },
    {
      ...trustedAdapterQualificationInput(supplied),
      adapterAttestation: {
        ...supplied,
        trust: { ...supplied.trust, tlsRequestOpaqueAccepted: false },
      },
    },
  ]) {
    assert.throws(
      () => combineClaudeSubscriptionTrustedAdapterQualification(input),
      (error) => error.code === 'CLAUDE_SUBSCRIPTION_TRUSTED_ADAPTER_EXECUTION_UNATTESTED',
    );
  }
});

test('rejects drifted success proxy cardinality, nonce, authority, and output fields', () => {
  const boundary = {
    profileSha256: 'd'.repeat(64),
    exactProxyPortReachable: true,
    otherLoopbackControlReachable: true,
    otherLoopbackPortDenied: true,
    externalNetworkDenied: true,
    externalNetworkDeniedByPolicy: true,
    ...SCRATCH_BOUNDARY,
  };
  const proxy = {
    schemaVersion: 1,
    kind: 'skill-learning-claude-connect-proxy-receipt',
    status: 'incomplete',
    eligibleForAgentRuntime: false,
    target: { authority: 'api.anthropic.com:443', exactAllowlist: true },
    tunnels: { attempted: 1, accepted: 1, oneUseNonce: true },
    bytes: { clientToUpstream: 1, upstreamToClient: 1 },
    tls: { intercepted: false, contentsObservable: false },
    retention: { headers: false, payload: false, credential: false },
    blockingReasons: [
      'OPAQUE_TLS_REQUEST_ENVELOPE_UNATTESTED',
      'SUBSCRIPTION_AUTH_REFRESH_BOUNDARY_UNQUALIFIED',
      'KEYCHAIN_SIDE_EFFECTS_UNATTESTED',
      'MANAGED_POLICY_BOUNDARY_UNATTESTED',
      'BROAD_HOST_READ_SURFACE_UNATTESTED',
    ],
    authorityGranted: [],
  };
  const output = {
    schemaVersion: 1,
    kind: 'skill-learning-claude-output-qualification',
    status: 'incomplete',
    modelId: MODEL_ID,
    freshSession: true,
    sessionIdSha256: '1'.repeat(64),
    eventTypes: ['system:init', 'assistant', 'result:success'],
    stream: { sha256: '2'.repeat(64), byteLength: 1 },
    output: {
      sha256: sha256(CLAUDE_SUBSCRIPTION_PROBE_TEXT),
      byteLength: Buffer.byteLength(CLAUDE_SUBSCRIPTION_PROBE_TEXT),
    },
    stderrSha256: '3'.repeat(64),
    authorityGranted: [],
  };
  const base = {
    runtimeSha256: 'b'.repeat(64),
    processIdentitySha256: 'c'.repeat(64),
    sandboxProfileSha256: 'd'.repeat(64),
    boundary,
    proxy,
    output,
    managedPolicy: {
      localFilePolicyAbsent: true,
      localManagedMemoryAbsent: true,
      macosManagedPreferenceAbsent: true,
      serverManagedPolicyUnattested: true,
    },
  };
  for (const mutation of [
    { proxy: { ...proxy, tunnels: { attempted: 99, accepted: 1, oneUseNonce: true } } },
    { proxy: { ...proxy, tunnels: { attempted: 1, accepted: 1, oneUseNonce: false } } },
    { proxy: { ...proxy, authorityGranted: ['unexpected'] } },
    { output: { ...output, authorityGranted: ['unexpected'] } },
    { output: { ...output, rawPayload: 'sensitive-canary' } },
    { managedPolicy: { ...base.managedPolicy, rawPolicyPath: '/private/sensitive' } },
  ]) {
    assert.throws(() => combineClaudeSubscriptionQualification({ ...base, ...mutation }));
  }
});

test('classifies local managed policy without retaining paths or policy bytes', () => {
  assert.deepEqual(
    classifyClaudeManagedPolicy({
      managedSettingsPresent: false,
      managedSettingsDropInsPresent: false,
      managedMcpPresent: false,
      managedMemoryPresent: false,
      macosManagedPreferencePresent: false,
    }),
    {
      localFilePolicyAbsent: true,
      localManagedMemoryAbsent: true,
      macosManagedPreferenceAbsent: true,
      serverManagedPolicyUnattested: true,
    },
  );
  assert.deepEqual(
    classifyClaudeManagedPolicy({
      managedSettingsPresent: true,
      managedSettingsDropInsPresent: false,
      managedMcpPresent: false,
      managedMemoryPresent: false,
      macosManagedPreferencePresent: false,
    }),
    {
      localFilePolicyAbsent: false,
      localManagedMemoryAbsent: true,
      macosManagedPreferenceAbsent: true,
      serverManagedPolicyUnattested: true,
    },
  );
});

test('proves one writable scratch root while denying sibling and symlink-escape writes', async () => {
  if (process.platform !== 'darwin') return;
  const sockets = new Set();
  const proxyListener = net.createServer((socket) => {
    sockets.add(socket);
    socket.once('close', () => sockets.delete(socket));
    socket.end();
  });
  const proxyPort = await listen(proxyListener);
  const scratch = await provisionClaudeSubscriptionScratchRoot();
  try {
    const receipt = await probeClaudeSubscriptionSandboxBoundary({ proxyPort, scratch });
    assert.equal(receipt.exactProxyPortReachable, true);
    assert.equal(receipt.otherLoopbackControlReachable, true);
    assert.equal(receipt.otherLoopbackPortDenied, true);
    assert.equal(receipt.externalNetworkDenied, true);
    assert.equal(receipt.externalNetworkDeniedByPolicy, true);
    assert.equal(receipt.scratchRootFresh, true);
    assert.equal(receipt.scratchRootExternal, true);
    assert.equal(receipt.scratchRootMode0700, true);
    assert.equal(receipt.scratchWriteAllowed, true);
    assert.equal(receipt.outsideScratchWriteDenied, true);
    assert.equal(receipt.symlinkEscapeDenied, true);
    assert.equal(receipt.traversalWriteDenied, true);
    assert.equal(receipt.hardLinkEscapeDenied, true);
    assert.equal(receipt.crossRootRenameDenied, true);
    assert.equal(receipt.scratchRootStructuralMutationDenied, true);
    assert.equal(receipt.subprocessCreationControlAllowed, true);
    assert.equal(receipt.subprocessCreationDenied, true);
    assert.equal(receipt.outsideScratchArtifactAbsent, true);
    assert.equal(receipt.scratchProbeArtifactsRemoved, true);
    assert.deepEqual(await readdir(scratch.path), []);
    assert.doesNotMatch(JSON.stringify(receipt), new RegExp(scratch.path));
  } finally {
    for (const socket of sockets) socket.destroy();
    await closeServer(proxyListener);
    await rm(scratch.path, { recursive: true, force: true });
  }
});

test('rejects drifted model and incomplete boundary receipts', () => {
  assert.throws(() => buildClaudeSubscriptionCliArguments({ modelId: 'sonnet' }));
  assert.throws(() =>
    combineClaudeSubscriptionQualification({
      runtimeSha256: DIGEST,
      processIdentitySha256: DIGEST,
      sandboxProfileSha256: DIGEST,
      boundary: { exactProxyPortReachable: true },
      proxy: { status: 'incomplete' },
      output: { status: 'incomplete', modelId: MODEL_ID },
      managedPolicy: {},
    }),
  );
});

test('reports a blocking proxy boundary before a generic child-process failure', () => {
  assert.equal(
    selectClaudeSubscriptionFailureCode({
      processCode: 'CLAUDE_PROCESS_FAILED',
      proxyReceipt: { status: 'blocked', code: 'CLAUDE_PROXY_NONCE_REUSED' },
    }),
    'CLAUDE_PROXY_NONCE_REUSED',
  );
  assert.equal(
    selectClaudeSubscriptionFailureCode({
      processCode: 'CLAUDE_PROCESS_FAILED',
      proxyReceipt: { status: 'incomplete' },
    }),
    'CLAUDE_PROCESS_FAILED',
  );
});

test('builds a sanitized authority-empty receipt for terminal process failures', () => {
  const receipt = buildClaudeSubscriptionBlockedReceipt({
    runtimeSha256: 'b'.repeat(64),
    processIdentitySha256: 'c'.repeat(64),
    sandboxProfileSha256: 'd'.repeat(64),
    boundary: {
      profileSha256: 'd'.repeat(64),
      exactProxyPortReachable: true,
      otherLoopbackControlReachable: true,
      otherLoopbackPortDenied: true,
      externalNetworkDenied: true,
      externalNetworkDeniedByPolicy: true,
      ...SCRATCH_BOUNDARY,
    },
    proxyReceipt: {
      status: 'blocked',
      code: 'CLAUDE_PROXY_NO_TUNNEL',
      target: { authority: 'api.anthropic.com:443', exactAllowlist: true },
      tunnels: { attempted: 0, accepted: 0, oneUseNonce: true },
      bytes: { clientToUpstream: 0, upstreamToClient: 0 },
      tls: { intercepted: false, contentsObservable: false },
      retention: { headers: false, payload: false, credential: false },
      authorityGranted: [],
    },
    processFailure: {
      code: 'CLAUDE_PROCESS_FAILED',
      diagnostics: {
        exitStatus: 1,
        signalCategory: null,
        stdoutByteLength: 0,
        stdoutSha256: sha256(''),
        stderrByteLength: 83,
        stderrSha256: 'e'.repeat(64),
      },
    },
    processStarted: true,
    managedPolicy: {
      localFilePolicyAbsent: true,
      localManagedMemoryAbsent: true,
      macosManagedPreferenceAbsent: true,
      serverManagedPolicyUnattested: true,
    },
  });
  assert.equal(receipt.status, 'blocked');
  assert.equal(receipt.eligibleForAgentRuntime, false);
  assert.equal(receipt.failure.code, 'CLAUDE_PROCESS_FAILED');
  assert.equal(receipt.failure.processCode, 'CLAUDE_PROCESS_FAILED');
  assert.equal(receipt.failure.proxyCode, 'CLAUDE_PROXY_NO_TUNNEL');
  assert.equal(receipt.process.started, true);
  assert.equal(receipt.process.exitStatus, 1);
  assert.equal(receipt.transport.proxy.tunnels.accepted, 0);
  assert.ok(receipt.blockingReasons.includes('CONTROLLER_SOURCE_IDENTITY_UNATTESTED'));
  assert.deepEqual(receipt.authorityGranted, []);
  assert.doesNotMatch(JSON.stringify(receipt), /subscription-probe-nonce|sensitive|\/private\//);
});

test('rejects unsafe proxy claims and mismatched sandbox profiles in blocked receipts', () => {
  const base = {
    runtimeSha256: 'b'.repeat(64),
    processIdentitySha256: 'c'.repeat(64),
    sandboxProfileSha256: 'd'.repeat(64),
    boundary: {
      profileSha256: 'd'.repeat(64),
      exactProxyPortReachable: true,
      otherLoopbackControlReachable: true,
      otherLoopbackPortDenied: true,
      externalNetworkDenied: true,
      externalNetworkDeniedByPolicy: true,
      ...SCRATCH_BOUNDARY,
    },
    proxyReceipt: {
      status: 'blocked',
      code: 'CLAUDE_PROXY_NO_TUNNEL',
      target: { authority: 'api.anthropic.com:443', exactAllowlist: true },
      tunnels: { attempted: 0, accepted: 0, oneUseNonce: true },
      bytes: { clientToUpstream: 0, upstreamToClient: 0 },
      tls: { intercepted: false, contentsObservable: false },
      retention: { headers: false, payload: false, credential: false },
      authorityGranted: [],
    },
    processFailure: {
      code: 'CLAUDE_PROCESS_FAILED',
      diagnostics: {
        exitStatus: 1,
        signalCategory: null,
        stdoutByteLength: 0,
        stdoutSha256: sha256(''),
        stderrByteLength: 1,
        stderrSha256: 'e'.repeat(64),
      },
    },
    processStarted: true,
    managedPolicy: {
      localFilePolicyAbsent: true,
      localManagedMemoryAbsent: true,
      macosManagedPreferenceAbsent: true,
      serverManagedPolicyUnattested: true,
    },
  };
  for (const mutation of [
    {
      proxyReceipt: {
        ...base.proxyReceipt,
        tunnels: { attempted: 0, accepted: 0, oneUseNonce: false },
      },
    },
    {
      proxyReceipt: { ...base.proxyReceipt, tls: { intercepted: true, contentsObservable: true } },
    },
    {
      proxyReceipt: {
        ...base.proxyReceipt,
        retention: { headers: true, payload: true, credential: true },
      },
    },
    {
      proxyReceipt: {
        ...base.proxyReceipt,
        tunnels: { attempted: 1, accepted: 1, oneUseNonce: true },
      },
    },
    { boundary: { ...base.boundary, profileSha256: 'f'.repeat(64) } },
    { boundary: { ...base.boundary, otherLoopbackControlReachable: false } },
    { boundary: { ...base.boundary, externalNetworkDeniedByPolicy: false } },
    { managedPolicy: { ...base.managedPolicy, rawPolicyPath: '/private/sensitive' } },
  ]) {
    assert.throws(() => buildClaudeSubscriptionBlockedReceipt({ ...base, ...mutation }));
  }
  const pendingUpstream = buildClaudeSubscriptionBlockedReceipt({
    ...base,
    proxyReceipt: {
      ...base.proxyReceipt,
      tunnels: { attempted: 1, accepted: 0, oneUseNonce: true },
    },
  });
  assert.equal(pendingUpstream.transport.proxy.tunnels.attempted, 1);
  assert.equal(pendingUpstream.transport.proxy.tunnels.accepted, 0);
});

test('does not claim a fresh process identity when spawn never produced a pid', () => {
  const receipt = buildClaudeSubscriptionBlockedReceipt({
    runtimeSha256: 'b'.repeat(64),
    processIdentitySha256: null,
    sandboxProfileSha256: 'd'.repeat(64),
    boundary: {
      profileSha256: 'd'.repeat(64),
      exactProxyPortReachable: true,
      otherLoopbackControlReachable: true,
      otherLoopbackPortDenied: true,
      externalNetworkDenied: true,
      externalNetworkDeniedByPolicy: true,
      ...SCRATCH_BOUNDARY,
    },
    proxyReceipt: undefined,
    processFailure: {
      code: 'CLAUDE_PROCESS_START_FAILED',
      diagnostics: {
        exitStatus: null,
        signalCategory: null,
        stdoutByteLength: 0,
        stdoutSha256: sha256(''),
        stderrByteLength: 0,
        stderrSha256: sha256(''),
      },
    },
    processStarted: false,
    managedPolicy: {
      localFilePolicyAbsent: true,
      localManagedMemoryAbsent: true,
      macosManagedPreferenceAbsent: true,
      serverManagedPolicyUnattested: true,
    },
  });
  assert.equal(receipt.process.started, false);
  assert.equal(receipt.process.fresh, false);
  assert.equal(Object.hasOwn(receipt.process, 'identitySha256'), false);
});

test('rejects inconsistent process-start and exit diagnostics', () => {
  const boundary = {
    profileSha256: 'd'.repeat(64),
    exactProxyPortReachable: true,
    otherLoopbackControlReachable: true,
    otherLoopbackPortDenied: true,
    externalNetworkDenied: true,
    externalNetworkDeniedByPolicy: true,
    ...SCRATCH_BOUNDARY,
  };
  const managedPolicy = {
    localFilePolicyAbsent: true,
    localManagedMemoryAbsent: true,
    macosManagedPreferenceAbsent: true,
    serverManagedPolicyUnattested: true,
  };
  const emptyDiagnostics = {
    exitStatus: null,
    signalCategory: null,
    stdoutByteLength: 0,
    stdoutSha256: sha256(''),
    stderrByteLength: 0,
    stderrSha256: sha256(''),
  };
  const base = {
    runtimeSha256: 'b'.repeat(64),
    processIdentitySha256: null,
    sandboxProfileSha256: 'd'.repeat(64),
    boundary,
    proxyReceipt: undefined,
    processFailure: { code: 'CLAUDE_PROCESS_START_FAILED', diagnostics: emptyDiagnostics },
    processStarted: false,
    managedPolicy,
  };
  assert.throws(() =>
    buildClaudeSubscriptionBlockedReceipt({
      ...base,
      processFailure: {
        ...base.processFailure,
        diagnostics: { ...emptyDiagnostics, exitStatus: 1 },
      },
    }),
  );
  assert.throws(() =>
    buildClaudeSubscriptionBlockedReceipt({
      ...base,
      processStarted: true,
      processIdentitySha256: 'c'.repeat(64),
    }),
  );
  assert.throws(() =>
    buildClaudeSubscriptionBlockedReceipt({
      ...base,
      processStarted: true,
      processIdentitySha256: 'c'.repeat(64),
      processFailure: {
        code: 'CLAUDE_PROCESS_FAILED',
        diagnostics: { ...emptyDiagnostics, exitStatus: 0 },
      },
    }),
  );
  const outputReceipt = buildClaudeSubscriptionBlockedReceipt({
    ...base,
    processStarted: true,
    processIdentitySha256: 'c'.repeat(64),
    proxyReceipt: {
      status: 'incomplete',
      target: { authority: 'api.anthropic.com:443', exactAllowlist: true },
      tunnels: { attempted: 1, accepted: 1, oneUseNonce: true },
      bytes: { clientToUpstream: 1, upstreamToClient: 1 },
      tls: { intercepted: false, contentsObservable: false },
      retention: { headers: false, payload: false, credential: false },
      authorityGranted: [],
    },
    processFailure: {
      code: 'CLAUDE_SUBSCRIPTION_OUTPUT_FIREWALL_BLOCKED',
      diagnostics: { ...emptyDiagnostics, exitStatus: 0 },
    },
  });
  assert.equal(outputReceipt.failure.source, 'output');
  assert.equal(outputReceipt.failure.evidenceCode, 'CLAUDE_SUBSCRIPTION_OUTPUT_FIREWALL_BLOCKED');
  assert.equal(Object.hasOwn(outputReceipt.failure, 'processCode'), false);
});

test('preserves terminal evidence when cleanup later fails', () => {
  const beforeScratch = applyClaudeSubscriptionCleanupResult(
    {
      status: 'blocked',
      eligibleForAgentRuntime: false,
      failure: { code: 'CLAUDE_SUBSCRIPTION_MANAGED_POLICY_PRESENT' },
      blockingReasons: ['CLAUDE_SUBSCRIPTION_MANAGED_POLICY_PRESENT'],
      authorityGranted: [],
    },
    {
      succeeded: true,
      attemptBudgetRevalidatedDuringBinding: true,
      scratchProvisioned: false,
      scratchIdentityPreserved: false,
      scratchRemoved: false,
    },
  );
  assert.equal(beforeScratch.cleanup.succeeded, true);
  assert.equal(beforeScratch.cleanup.scratchProvisioned, false);
  assert.equal(beforeScratch.cleanup.scratchIdentityPreserved, false);
  assert.equal(beforeScratch.cleanup.scratchRemoved, false);

  const receipt = {
    status: 'blocked',
    adapterEligible: true,
    eligibleForAgentRuntime: false,
    failure: { code: 'CLAUDE_PROCESS_FAILED' },
    blockingReasons: ['CLAUDE_PROCESS_FAILED'],
    authorityGranted: [],
  };
  const result = applyClaudeSubscriptionCleanupResult(receipt, {
    succeeded: false,
    attemptBudgetRevalidatedDuringBinding: true,
    scratchIdentityPreserved: true,
    scratchRemoved: false,
  });
  assert.equal(result, receipt);
  assert.equal(result.status, 'blocked');
  assert.equal(result.adapterEligible, false);
  assert.equal(result.cleanup.succeeded, false);
  assert.equal(result.cleanup.attemptBudgetRevalidatedDuringBinding, true);
  assert.equal(result.cleanup.scratchIdentityPreserved, true);
  assert.equal(result.cleanup.scratchRemoved, false);
  assert.equal(result.cleanup.secureErasureClaimed, false);
  assert.equal(result.failure.code, 'CLAUDE_SUBSCRIPTION_CLEANUP_FAILED');
  assert.equal(result.failure.prior.code, 'CLAUDE_PROCESS_FAILED');
  assert.deepEqual(result.authorityGranted, []);
  assert.equal(result.blockingReasons[0], 'CLAUDE_SUBSCRIPTION_CLEANUP_FAILED');
  assert.throws(() =>
    applyClaudeSubscriptionCleanupResult(receipt, {
      succeeded: true,
      attemptBudgetRevalidatedDuringBinding: true,
      scratchIdentityPreserved: true,
      scratchRemoved: false,
    }),
  );
  const drifted = applyClaudeSubscriptionCleanupResult(
    {
      status: 'blocked',
      eligibleForAgentRuntime: false,
      failure: { code: 'CLAUDE_PROCESS_FAILED' },
      blockingReasons: ['CLAUDE_PROCESS_FAILED'],
      authorityGranted: [],
    },
    {
      succeeded: false,
      attemptBudgetRevalidatedDuringBinding: false,
      attemptBudgetFailureCode: 'CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_DRIFTED',
      scratchIdentityPreserved: true,
      scratchRemoved: true,
    },
  );
  assert.equal(drifted.failure.code, 'CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_DRIFTED');
  assert.equal(
    drifted.cleanup.attemptBudgetFailureCode,
    'CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_DRIFTED',
  );
});

test('serializes primary and cleanup failure codes without leaking other error fields', () => {
  const error = Object.assign(new Error('sensitive message'), {
    code: 'CLAUDE_SUBSCRIPTION_CLEANUP_FAILED',
    primaryCode: 'CLAUDE_PROCESS_FAILED',
    cleanupCode: 'CLAUDE_SUBSCRIPTION_CLEANUP_FAILED',
    path: '/private/sensitive-path',
  });
  assert.deepEqual(sanitizeClaudeSubscriptionError(error), {
    code: 'CLAUDE_SUBSCRIPTION_CLEANUP_FAILED',
    primaryCode: 'CLAUDE_PROCESS_FAILED',
    cleanupCode: 'CLAUDE_SUBSCRIPTION_CLEANUP_FAILED',
  });
});

test('parses a diagnostic invocation without exposing budget or runtime overrides', () => {
  assert.deepEqual(
    parseClaudeSubscriptionQualificationArguments([
      '--diagnose-trusted-host',
      '--attempt-id',
      ATTEMPT_ID,
    ]),
    { attemptId: ATTEMPT_ID, diagnostic: true },
  );
  for (const extra of ['--state-root', '--timeout-ms', '--trusted-host-adapter-v2']) {
    assert.throws(() =>
      parseClaudeSubscriptionQualificationArguments([
        '--diagnose-trusted-host',
        '--attempt-id',
        ATTEMPT_ID,
        extra,
      ]),
    );
  }
});

test('consumes a separate diagnostic budget without touching qualification markers', async () => {
  const stateRoot = await mkdtemp(path.join(await realpath(tmpdir()), 'claude-diagnostic-budget-'));
  try {
    const result = await consumeClaudeSubscriptionDiagnosticBudgetTerminally({
      attemptId: ATTEMPT_ID,
      stateRoot,
    });
    assert.equal(
      result.attemptBudget.kind,
      'skill-learning-claude-subscription-diagnostic-attempt-budget',
    );
    assert.deepEqual(await readdir(stateRoot), [
      'claude-subscription-diagnostic-attempt-v1.consumed.json',
    ]);
    await assert.rejects(() =>
      consumeClaudeSubscriptionDiagnosticBudgetTerminally({ attemptId: ATTEMPT_ID, stateRoot }),
    );
  } finally {
    await rm(stateRoot, { recursive: true, force: true });
  }
});

test('preserves terminal diagnostic evidence for every partial budget failure', async () => {
  for (const point of ['marker-write', 'marker-fsync', 'state-root-fsync', 'marker-lstat']) {
    const stateRoot = await mkdtemp(
      path.join(await realpath(tmpdir()), 'claude-diagnostic-fault-'),
    );
    try {
      const { terminalReceipt } = await consumeClaudeSubscriptionDiagnosticBudgetTerminally({
        attemptId: ATTEMPT_ID,
        stateRoot,
        faultInjection: (stage) => {
          if (stage === point) throw new Error('private-fault');
        },
      });
      assert.equal(terminalReceipt.kind, 'skill-learning-claude-subscription-diagnostic');
      assert.equal(terminalReceipt.status, 'blocked');
      assert.equal(terminalReceipt.adapterEligible, false);
      assert.equal(terminalReceipt.eligibleForAgentRuntime, false);
      assert.deepEqual(terminalReceipt.authorityGranted, []);
      assert.doesNotMatch(JSON.stringify(terminalReceipt), /private-fault/);
      await assert.rejects(() =>
        consumeClaudeSubscriptionDiagnosticBudgetTerminally({ attemptId: ATTEMPT_ID, stateRoot }),
      );
    } finally {
      await rm(stateRoot, { recursive: true, force: true });
    }
  }
});

test('diagnostic classification strips eligibility even from a qualified result', () => {
  const receipt = restrictClaudeSubscriptionDiagnosticReceipt({
    status: 'qualified',
    adapterEligible: true,
    eligibleForAgentRuntime: true,
    authorityGranted: ['promotion'],
    blockingReasons: [],
  });
  assert.equal(receipt.status, 'incomplete');
  assert.equal(receipt.kind, 'skill-learning-claude-subscription-diagnostic');
  assert.equal(receipt.adapterEligible, false);
  assert.equal(receipt.eligibleForAgentRuntime, false);
  assert.deepEqual(receipt.authorityGranted, []);
  assert.deepEqual(receipt.blockingReasons, ['DIAGNOSTIC_ONLY']);
});

test('diagnostic rejects runtime overrides and live-root fault injection before observation', async () => {
  for (const extra of [
    { timeoutMs: 300000 },
    { stateRoot: '/tmp/elsewhere' },
    { claudePath: '/bin/true' },
  ]) {
    await assert.rejects(
      () => diagnoseClaudeSubscriptionTrustedHost({ attemptId: ATTEMPT_ID, ...extra }),
      (error) => error.code === 'CLAUDE_SUBSCRIPTION_OPTIONS_INVALID',
    );
  }
  let called = false;
  await assert.rejects(
    () =>
      consumeClaudeSubscriptionDiagnosticBudgetTerminally({
        attemptId: ATTEMPT_ID,
        faultInjection: () => {
          called = true;
        },
      }),
    (error) => error.code === 'CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_INVALID',
  );
  assert.equal(called, false);
});

test('routes subscription network mode and rejects runtime overrides before observation', async () => {
  assert.deepEqual(
    parseClaudeSubscriptionQualificationArguments([
      '--subscription-network-host',
      '--attempt-id',
      ATTEMPT_ID,
    ]),
    { attemptId: ATTEMPT_ID, subscriptionNetwork: true },
  );
  for (const extra of [
    { timeoutMs: 300000 },
    { stateRoot: '/tmp/elsewhere' },
    { claudePath: '/bin/true' },
    { diagnostic: true },
  ]) {
    await assert.rejects(
      () => qualifyClaudeSubscriptionNetworkHost({ attemptId: ATTEMPT_ID, ...extra }),
      { code: 'CLAUDE_SUBSCRIPTION_OPTIONS_INVALID' },
    );
  }
});

test('subscription network attempt has a separate nonrenewable budget and terminal fault evidence', async () => {
  for (const point of [null, 'marker-write', 'marker-fsync', 'state-root-fsync', 'marker-lstat']) {
    const stateRoot = await mkdtemp(path.join(await realpath(tmpdir()), 'claude-network-budget-'));
    try {
      const result = await consumeClaudeSubscriptionNetworkBudgetTerminally({
        attemptId: ATTEMPT_ID,
        stateRoot,
        ...(point
          ? {
              faultInjection: (stage) => {
                if (stage === point) throw new Error('private-fault');
              },
            }
          : {}),
      });
      assert.deepEqual(await readdir(stateRoot), [
        'claude-subscription-network-host-attempt-v1.consumed.json',
      ]);
      if (point) {
        assert.equal(result.terminalReceipt.status, 'blocked');
        assert.equal(
          result.terminalReceipt.kind,
          'skill-learning-claude-subscription-network-host-attempt',
        );
        assert.equal(result.terminalReceipt.transport.networkPolicy.maxAccepted, 3);
        assert.equal(Object.hasOwn(result.terminalReceipt.transport, 'authority'), false);
        assert.equal(result.terminalReceipt.adapterEligible, false);
        assert.doesNotMatch(JSON.stringify(result.terminalReceipt), /private-fault/);
      } else
        assert.equal(
          result.attemptBudget.kind,
          'skill-learning-claude-subscription-network-host-attempt-budget',
        );
      await assert.rejects(() =>
        consumeClaudeSubscriptionNetworkBudgetTerminally({ attemptId: ATTEMPT_ID, stateRoot }),
      );
    } finally {
      await rm(stateRoot, { recursive: true, force: true });
    }
  }
});

test('subscription network budget rejects live-root fault hooks before invocation', async () => {
  let invoked = false;
  await assert.rejects(
    () =>
      consumeClaudeSubscriptionNetworkBudgetTerminally({
        attemptId: ATTEMPT_ID,
        faultInjection: () => {
          invoked = true;
        },
      }),
    { code: 'CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_INVALID' },
  );
  assert.equal(invoked, false);
  for (const extra of ['--state-root', '--timeout-ms', '--trusted-host-adapter-v2']) {
    assert.throws(() =>
      parseClaudeSubscriptionQualificationArguments([
        '--subscription-network-host',
        '--attempt-id',
        ATTEMPT_ID,
        extra,
      ]),
    );
  }
});
