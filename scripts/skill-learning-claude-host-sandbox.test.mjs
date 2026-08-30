import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test, { after, before } from 'node:test';
import { fileURLToPath } from 'node:url';

import {
  ClaudeHostSandboxError,
  buildClaudeCliArguments,
  buildClaudeSandboxProfile,
  collectBoundedProcess,
  combineClaudeHostSandboxReceipts,
  qualifyClaudeHostSandbox,
  readRuntimeSha256,
  waitForBrokerReceipt,
} from './lib/skill-learning-claude-host-sandbox.mjs';
import { canonicalJson } from './lib/skill-learning-contract.mjs';
import { buildSkillQualificationPacket } from './lib/skill-learning-skill-packet.mjs';
import { attestControllerSource } from './lib/skill-learning-source-attestation.mjs';

const MODEL_ID = 'claude-sonnet-5';
const DIGEST = 'a'.repeat(64);
let observedSourceAttestation;
let sourceFixtureRoot;

function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

function expectedEnvelope(overrides = {}) {
  return {
    modelId: MODEL_ID,
    maxTokens: 64_000,
    effort: 'low',
    thinkingType: 'adaptive',
    contextManagementSha256: DIGEST,
    systemBlocks: [{ byteLength: 10, sha256: DIGEST }],
    userBlocks: [{ byteLength: 11, sha256: DIGEST }],
    ...overrides,
  };
}

function runReceipt(processIdentitySha256, expected = expectedEnvelope()) {
  return {
    processIdentitySha256,
    runtimeSha256: 'b'.repeat(64),
    sandboxProfileSha256: 'c'.repeat(64),
    broker: { status: 'incomplete' },
    output: { status: 'incomplete' },
    expected,
  };
}

function boundaryReceipt(overrides = {}) {
  return {
    profileSha256: 'c'.repeat(64),
    fileWriteDenied: true,
    forbiddenArtifactAbsent: true,
    externalNetworkControlReachable: true,
    externalNetworkDenied: true,
    localhostBrokerObserved: true,
    ...overrides,
  };
}

function lockedSkillPacket() {
  const entries = [
    {
      path: '.agents/skills/blog-audit/SKILL.md',
      content: 'audit contract\n',
    },
    {
      path: '.agents/skills/blog-write/SKILL.md',
      content: 'writer contract\n',
    },
  ].map((entry) => ({
    ...entry,
    byteLength: Buffer.byteLength(entry.content),
    sha256: sha256(entry.content),
  }));
  const packetBytes = Buffer.from(
    canonicalJson({
      schemaVersion: 1,
      kind: 'skill-learning-locked-skill-packet',
      skills: ['blog-audit', 'blog-write'],
      entries,
    }),
  );
  const receiptEntries = entries.map(({ path: filePath, byteLength, sha256: digest }) => ({
    path: filePath,
    byteLength,
    sha256: digest,
  }));
  return {
    packetBytes,
    receipt: {
      schemaVersion: 1,
      kind: 'skill-learning-locked-skill-packet-receipt',
      skillNames: ['blog-audit', 'blog-write'],
      skillCount: 2,
      fileCount: 2,
      byteLength: packetBytes.byteLength,
      sha256: sha256(packetBytes),
      treeSha256: sha256(canonicalJson(receiptEntries)),
      entries: receiptEntries,
      rawBytesRetained: false,
      authorityGranted: [],
    },
  };
}

function git(repositoryRoot, arguments_) {
  const result = spawnSync('git', ['-C', repositoryRoot, ...arguments_], {
    encoding: 'utf8',
    env: { LANG: 'C.UTF-8', PATH: '/usr/bin:/bin' },
  });
  assert.equal(result.status, 0, result.stderr);
}

before(async () => {
  if (process.platform !== 'darwin') return;
  sourceFixtureRoot = await mkdtemp(path.join(tmpdir(), 'host-source-attestation-fixture-'));
  const sourceRoot = path.dirname(fileURLToPath(import.meta.url));
  await mkdir(path.join(sourceFixtureRoot, 'scripts/lib'), { recursive: true });
  for (const relativePath of [
    'scripts/lib/skill-learning-source-attestation.mjs',
    'scripts/lib/skill-learning-source-trace-child.mjs',
  ]) {
    await writeFile(
      path.join(sourceFixtureRoot, relativePath),
      await readFile(path.join(sourceRoot, relativePath.replace('scripts/', ''))),
    );
  }
  await writeFile(
    path.join(sourceFixtureRoot, 'scripts/skill-learning-claude-host-qualification.mjs'),
    "import path from 'node:path';\nvoid path;\n",
  );
  await writeFile(
    path.join(sourceFixtureRoot, 'package.json'),
    '{"name":"fixture","type":"module"}\n',
  );
  await writeFile(path.join(sourceFixtureRoot, 'pnpm-lock.yaml'), 'lockfileVersion: 9.0\n');
  git(sourceFixtureRoot, ['init', '-q']);
  git(sourceFixtureRoot, ['add', '.']);
  git(sourceFixtureRoot, [
    '-c',
    'user.name=Fixture',
    '-c',
    'user.email=fixture@example.invalid',
    'commit',
    '-qm',
    'fixture',
  ]);
  observedSourceAttestation = await attestControllerSource({
    repositoryRoot: sourceFixtureRoot,
    timeoutMs: 5_000,
  });
});

after(async () => {
  if (sourceFixtureRoot) await rm(sourceFixtureRoot, { recursive: true, force: true });
});

function sourceAttestation() {
  assert.ok(observedSourceAttestation);
  return observedSourceAttestation;
}

test('builds the exact read-only localhost-only sandbox and tool-free Claude CLI', () => {
  const profile = buildClaudeSandboxProfile();
  assert.match(profile, /\(deny file-write\*\)/);
  assert.match(profile, /\(deny network\*\)/);
  assert.match(profile, /\(allow network-outbound \(remote ip "localhost:\*"\)\)/);

  const arguments_ = buildClaudeCliArguments({ modelId: MODEL_ID });
  assert.deepEqual(arguments_.slice(0, 2), ['-p', '--bare']);
  assert.deepEqual(
    arguments_.slice(arguments_.indexOf('--tools'), arguments_.indexOf('--tools') + 2),
    ['--tools', ''],
  );
  assert.deepEqual(
    arguments_.slice(arguments_.indexOf('--mcp-config'), arguments_.indexOf('--mcp-config') + 2),
    ['--mcp-config', '{"mcpServers":{}}'],
  );
  assert.ok(arguments_.includes('--no-session-persistence'));
  assert.ok(arguments_.includes('--strict-mcp-config'));
  assert.ok(arguments_.includes('stream-json'));
  assert.equal(
    arguments_.some((value) => /packet|skill|return only/i.test(value)),
    false,
  );
});

test(
  'combines two distinct fresh-process receipts only when observed bytes replay exactly',
  { skip: process.platform !== 'darwin' },
  () => {
    const skillPacket = lockedSkillPacket();
    const receipt = combineClaudeHostSandboxReceipts({
      observation: runReceipt('d'.repeat(64)),
      replay: runReceipt('e'.repeat(64)),
      boundary: boundaryReceipt(),
      skillPacket,
      sourceAttestation: sourceAttestation(),
    });

    assert.equal(receipt.schemaVersion, 3);
    assert.equal(receipt.status, 'incomplete');
    assert.equal(receipt.eligibleForAgentRuntime, false);
    assert.equal(receipt.freshProcesses.count, 2);
    assert.equal(receipt.freshProcesses.distinct, true);
    assert.equal(receipt.executionEnvelope.exactReplay, true);
    assert.equal(receipt.loadedSkillPacket.treeSha256, skillPacket.receipt.treeSha256);
    assert.equal(receipt.controllerSource.traceMode, 'import-only');
    assert.equal(receipt.controllerSource.executionBound, false);
    assert.equal(receipt.controllerSource.dependencyInstallIntegrityVerified, false);
    assert.deepEqual(receipt.authentication, {
      mode: 'bare',
      acceptedAnthropicCredentialSources: ['ANTHROPIC_API_KEY', 'apiKeyHelper'],
      thirdPartyProviderCredentials: ['Bedrock', 'Vertex', 'Foundry'],
      oauthAndKeychainRead: false,
      productionCredentialPresented: false,
    });
    assert.deepEqual(receipt.authorityGranted, []);
    assert.deepEqual(receipt.blockingReasons, [
      'SOURCE_ATTESTATION_NOT_BOUND_TO_MODEL_EXECUTION',
      'SOURCE_DEPENDENCY_INSTALL_INTEGRITY_UNVERIFIED',
      'PRODUCTION_TRANSPORT_UNQUALIFIED',
      'QUALIFIED_BARE_PROVIDER_AUTH_UNAVAILABLE',
      'AUTHENTICATED_MODEL_IDENTITY_UNATTESTED',
      'TRUSTED_USER_ROLE_APPROVAL_INGRESS_UNAVAILABLE',
    ]);
    assert.doesNotMatch(JSON.stringify(receipt), /private eval packet|fake-token|writer contract/);
  },
);

test('rejects unattested source before resolving or launching a runtime', async () => {
  await assert.rejects(
    () =>
      qualifyClaudeHostSandbox({
        claudePath: '/must-not-be-resolved',
        lockedSkillPacket: lockedSkillPacket(),
        sourceAttestation: {},
      }),
    (error) =>
      error instanceof ClaudeHostSandboxError && error.code === 'CLAUDE_SOURCE_ATTESTATION_INVALID',
  );
});

test(
  'fails closed on reused process identity or request-envelope drift',
  { skip: process.platform !== 'darwin' },
  () => {
    assert.throws(
      () =>
        combineClaudeHostSandboxReceipts({
          observation: runReceipt('d'.repeat(64)),
          replay: runReceipt('d'.repeat(64)),
          boundary: boundaryReceipt(),
          skillPacket: lockedSkillPacket(),
          sourceAttestation: sourceAttestation(),
        }),
      (error) => error instanceof ClaudeHostSandboxError && error.code === 'CLAUDE_PROCESS_REUSED',
    );
    assert.throws(
      () =>
        combineClaudeHostSandboxReceipts({
          observation: runReceipt('d'.repeat(64)),
          replay: runReceipt('e'.repeat(64), expectedEnvelope({ maxTokens: 1 })),
          boundary: boundaryReceipt(),
          skillPacket: lockedSkillPacket(),
          sourceAttestation: sourceAttestation(),
        }),
      (error) =>
        error instanceof ClaudeHostSandboxError && error.code === 'CLAUDE_ENVELOPE_REPLAY_DRIFT',
    );
    assert.throws(
      () =>
        combineClaudeHostSandboxReceipts({
          observation: runReceipt('d'.repeat(64)),
          replay: runReceipt('e'.repeat(64)),
          skillPacket: lockedSkillPacket(),
          sourceAttestation: sourceAttestation(),
        }),
      (error) =>
        error instanceof ClaudeHostSandboxError && error.code === 'CLAUDE_BOUNDARY_PROBE_INVALID',
    );
    assert.throws(
      () =>
        combineClaudeHostSandboxReceipts({
          observation: runReceipt('d'.repeat(64)),
          replay: runReceipt('e'.repeat(64)),
          boundary: boundaryReceipt(),
          sourceAttestation: sourceAttestation(),
        }),
      (error) =>
        error instanceof ClaudeHostSandboxError && error.code === 'CLAUDE_SKILL_PACKET_INVALID',
    );
  },
);

test('keeps the tracked live report hash-only, authority-empty, and bound to the sandbox profile', async () => {
  const reportUrl = new URL(
    '../plans/260827-1837-skill-learning-loop/reports/claude-host-offline-qualification.json',
    import.meta.url,
  );
  const text = await readFile(reportUrl, 'utf8');
  const report = JSON.parse(text);

  assert.equal(report.status, 'incomplete');
  assert.equal(report.eligibleForAgentRuntime, false);
  assert.deepEqual(report.authorityGranted, []);
  assert.equal(report.sandbox.profileSha256, sha256(buildClaudeSandboxProfile()));
  assert.equal(report.sandbox.externalNetworkDenied, true);
  assert.equal(report.sandbox.fileWritesDenied, true);
  assert.equal(report.executionEnvelope.promptBodiesRetained, false);
  assert.equal(report.output.rawStreamRetained, false);
  assert.equal(report.authentication, undefined);
  assert.ok(report.blockingReasons.includes('PROVIDER_CREDENTIAL_UNAVAILABLE'));
  assert.ok(!report.blockingReasons.includes('QUALIFIED_BARE_PROVIDER_AUTH_UNAVAILABLE'));
  const currentPacket = await buildSkillQualificationPacket({
    repositoryRoot: fileURLToPath(new URL('../', import.meta.url)),
    skillNames: ['blog-write', 'blog-audit', 'blog-visuals'],
  });
  assert.equal(report.loadedSkillPacket.sha256, currentPacket.receipt.sha256);
  assert.equal(report.loadedSkillPacket.treeSha256, currentPacket.receipt.treeSha256);
  assert.deepEqual(report.loadedSkillPacket.entries, currentPacket.receipt.entries);
  assert.doesNotMatch(text, /CLAUDE_OFFLINE_QUALIFICATION_OK|fake-token|\/Users\//);
});

test('binds the later bare-auth readiness receipt to immutable offline evidence', async () => {
  const reportUrl = new URL(
    '../plans/260827-1837-skill-learning-loop/reports/claude-host-offline-qualification.json',
    import.meta.url,
  );
  const readinessUrl = new URL(
    '../plans/260827-1837-skill-learning-loop/reports/claude-bare-auth-readiness.json',
    import.meta.url,
  );
  const offlineBytes = await readFile(reportUrl);
  const readinessText = await readFile(readinessUrl, 'utf8');
  const readiness = JSON.parse(readinessText);

  assert.equal(
    sha256(offlineBytes),
    'd1e739a5538a0784ebdca29e1879b94fbc2c1d24489d7a947ef9d8b792274d5e',
  );
  assert.equal(readiness.status, 'blocked');
  assert.equal(readiness.eligibleForAgentRuntime, false);
  assert.equal(readiness.decision.phase3Go, false);
  assert.equal(readiness.previousOfflineQualification.recordedAt, '2026-08-29T03:07:07Z');
  assert.equal(readiness.previousOfflineQualification.sha256, sha256(offlineBytes));
  assert.deepEqual(readiness.qualifiedBoundary.acceptedAnthropicCredentialSources, [
    'ANTHROPIC_API_KEY',
    'apiKeyHelper',
  ]);
  assert.deepEqual(readiness.qualifiedBoundary.thirdPartyProviderCredentials, [
    'Bedrock',
    'Vertex',
    'Foundry',
  ]);
  assert.equal(readiness.hostObservation.authStatusObserved, true);
  assert.equal(readiness.hostObservation.trackedAuthMetadataOnly, true);
  assert.equal(readiness.hostObservation.rawAccountIdentifiersObservedEarlier, true);
  assert.equal(readiness.hostObservation.rawAccountIdentifiersRetainedInTrackedArtifacts, false);
  assert.equal(readiness.hostObservation.credentialValuesExposedToControllerOrRetained, false);
  assert.deepEqual(readiness.authorityGranted, []);
  assert.deepEqual(readiness.blockingReasons, [
    'PRODUCTION_TRANSPORT_UNQUALIFIED',
    'QUALIFIED_BARE_PROVIDER_AUTH_UNAVAILABLE',
    'AUTHENTICATED_MODEL_IDENTITY_UNATTESTED',
    'TRUSTED_USER_ROLE_APPROVAL_INGRESS_UNAVAILABLE',
  ]);
  assert.doesNotMatch(readinessText, /\/Users\/|[\w.+-]+@[\w.-]+|sk-ant-|org_[a-z0-9]/i);
});

test('waits for a timed-out child to exit and escalates when SIGTERM is ignored', async () => {
  const child = spawn(
    process.execPath,
    ['-e', "process.on('SIGTERM', () => {}); setInterval(() => {}, 1000);"],
    { stdio: ['pipe', 'pipe', 'pipe'] },
  );
  await assert.rejects(
    () =>
      collectBoundedProcess(child, {
        maxStdoutBytes: 1024,
        maxStderrBytes: 1024,
        timeoutMs: 50,
        killGraceMs: 50,
        input: Buffer.alloc(0),
      }),
    (error) => error instanceof ClaudeHostSandboxError && error.code === 'CLAUDE_PROCESS_TIMEOUT',
  );
  assert.notEqual(child.exitCode ?? child.signalCode, null);
});

test('retains only bounded hashes and exit metadata when a child fails', async () => {
  const stdout = 'sensitive-output-canary';
  const stderr = 'sensitive-error-canary';
  const child = spawn(
    process.execPath,
    [
      '-e',
      `process.stdout.write(${JSON.stringify(stdout)}); process.stderr.write(${JSON.stringify(stderr)}); process.exit(7);`,
    ],
    { stdio: ['pipe', 'pipe', 'pipe'] },
  );
  await assert.rejects(
    () =>
      collectBoundedProcess(child, {
        maxStdoutBytes: 1024,
        maxStderrBytes: 1024,
        timeoutMs: 1_000,
        input: Buffer.alloc(0),
      }),
    (error) => {
      assert.ok(error instanceof ClaudeHostSandboxError);
      assert.equal(error.code, 'CLAUDE_PROCESS_FAILED');
      assert.deepEqual(error.diagnostics, {
        exitStatus: 7,
        signalCategory: null,
        stdoutByteLength: Buffer.byteLength(stdout),
        stdoutSha256: sha256(stdout),
        stderrByteLength: Buffer.byteLength(stderr),
        stderrSha256: sha256(stderr),
      });
      assert.doesNotMatch(JSON.stringify(error.diagnostics), /sensitive-/);
      return true;
    },
  );
});

test('bounds the broker receipt wait after a successful child exit', async () => {
  const startedAt = Date.now();
  await assert.rejects(
    () => waitForBrokerReceipt(new Promise(() => {}), 25),
    (error) =>
      error instanceof ClaudeHostSandboxError && error.code === 'CLAUDE_BROKER_RECEIPT_TIMEOUT',
  );
  assert.ok(Date.now() - startedAt < 1_000);
});

test('observes runtime bytes independently for each launch', async () => {
  const directory = await mkdtemp(path.join(tmpdir(), 'claude-runtime-hash-'));
  const runtimePath = path.join(directory, 'claude');
  try {
    await writeFile(runtimePath, 'runtime-one');
    const first = await readRuntimeSha256(runtimePath);
    await writeFile(runtimePath, 'runtime-two');
    const second = await readRuntimeSha256(runtimePath);
    assert.notEqual(first, second);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test(
  'fails closed when independently observed runtime bytes drift between launches',
  { skip: process.platform !== 'darwin' },
  () => {
    const observation = runReceipt('d'.repeat(64));
    const replay = { ...runReceipt('e'.repeat(64)), runtimeSha256: 'f'.repeat(64) };
    assert.throws(
      () =>
        combineClaudeHostSandboxReceipts({
          observation,
          replay,
          boundary: boundaryReceipt(),
          skillPacket: lockedSkillPacket(),
          sourceAttestation: sourceAttestation(),
        }),
      (error) => error instanceof ClaudeHostSandboxError && error.code === 'CLAUDE_RUNTIME_DRIFT',
    );
  },
);

test(
  'requires a valid full source attestation before emitting schema v3',
  { skip: process.platform !== 'darwin' },
  () => {
    const base = {
      observation: runReceipt('d'.repeat(64)),
      replay: runReceipt('e'.repeat(64)),
      boundary: boundaryReceipt(),
      skillPacket: lockedSkillPacket(),
    };
    assert.throws(
      () => combineClaudeHostSandboxReceipts(base),
      (error) =>
        error instanceof ClaudeHostSandboxError &&
        error.code === 'CLAUDE_SOURCE_ATTESTATION_INVALID',
    );
    const tampered = { ...sourceAttestation(), digestSha256: 'f'.repeat(64) };
    assert.throws(
      () => combineClaudeHostSandboxReceipts({ ...base, sourceAttestation: tampered }),
      (error) =>
        error instanceof ClaudeHostSandboxError &&
        error.code === 'CLAUDE_SOURCE_ATTESTATION_INVALID',
    );
    const structurallyValidClone = JSON.parse(JSON.stringify(sourceAttestation()));
    assert.throws(
      () =>
        combineClaudeHostSandboxReceipts({
          ...base,
          sourceAttestation: structurallyValidClone,
        }),
      (error) =>
        error instanceof ClaudeHostSandboxError &&
        error.code === 'CLAUDE_SOURCE_ATTESTATION_INVALID',
    );
  },
);
