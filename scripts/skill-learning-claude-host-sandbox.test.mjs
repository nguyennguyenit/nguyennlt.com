import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { EventEmitter } from 'node:events';
import { chmod, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import net from 'node:net';
import path from 'node:path';
import { Readable } from 'node:stream';
import test, { after, before } from 'node:test';
import { fileURLToPath } from 'node:url';

import {
  ClaudeHostSandboxError,
  buildClaudeCliArguments,
  buildClaudeProviderSandboxProfile,
  buildClaudeSandboxProfile,
  collectBoundedProcess,
  combineClaudeHostSandboxReceipts,
  qualifyClaudeBareProviderRun,
  qualifyClaudeHostSandbox,
  readRuntimeSha256,
  waitForBrokerReceipt,
} from './lib/skill-learning-claude-host-sandbox.mjs';
import { buildFakeClaudeSse } from './lib/skill-learning-claude-runtime.mjs';
import { canonicalJson } from './lib/skill-learning-contract.mjs';
import { buildSkillQualificationPacket } from './lib/skill-learning-skill-packet.mjs';
import { attestControllerSource } from './lib/skill-learning-source-attestation.mjs';

const MODEL_ID = 'claude-sonnet-5';
const PROVIDER_OUTPUT = 'CLAUDE_BARE_PROVIDER_QUALIFICATION_OK';
const DIGEST = 'a'.repeat(64);
let observedSourceAttestation;
let sourceFixtureRoot;
let fakeClaudePath;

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

function providerRequestFixture() {
  return {
    context_management: { edits: [{ type: 'clear_thinking_20251015', keep: 'all' }] },
    max_tokens: 64_000,
    messages: [
      {
        role: 'user',
        content: [
          { type: 'text', text: 'provider runtime preamble' },
          { type: 'text', text: 'locked provider packet' },
        ],
      },
    ],
    metadata: { user_id: 'sensitive-user-id-canary' },
    model: MODEL_ID,
    output_config: { effort: 'low' },
    stream: true,
    system: [
      { type: 'text', text: 'provider system one' },
      { type: 'text', text: 'provider system two' },
      { type: 'text', text: 'provider locked system' },
    ],
    thinking: { type: 'adaptive' },
    tools: [],
  };
}

function expectedProviderRequest(request = providerRequestFixture()) {
  const digest = ({ text }) => ({ byteLength: Buffer.byteLength(text), sha256: sha256(text) });
  return {
    modelId: MODEL_ID,
    maxTokens: 64_000,
    effort: 'low',
    thinkingType: 'adaptive',
    contextManagementSha256: sha256(JSON.stringify(request.context_management)),
    systemBlocks: request.system.map(digest),
    userBlocks: request.messages[0].content.map(digest),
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
  fakeClaudePath = path.join(sourceFixtureRoot, 'fake-claude-provider.mjs');
  const fakeRequest = JSON.stringify(providerRequestFixture());
  const fakeEvents = [
    {
      type: 'system',
      subtype: 'init',
      apiKeySource: 'ANTHROPIC_API_KEY',
      cwd: '/workspace',
      session_id: '11111111-2222-4333-8444-555555555555',
      tools: [],
      mcp_servers: [],
      model: MODEL_ID,
      permissionMode: 'default',
    },
    {
      type: 'assistant',
      session_id: '11111111-2222-4333-8444-555555555555',
      message: {
        id: 'msg_provider_qualification',
        type: 'message',
        role: 'assistant',
        model: MODEL_ID,
        content: [{ type: 'text', text: PROVIDER_OUTPUT }],
        stop_reason: 'end_turn',
      },
    },
    {
      type: 'result',
      subtype: 'success',
      is_error: false,
      num_turns: 1,
      result: PROVIDER_OUTPUT,
      session_id: '11111111-2222-4333-8444-555555555555',
      modelUsage: { [MODEL_ID]: { inputTokens: 1, outputTokens: 10 } },
    },
  ];
  await writeFile(
    fakeClaudePath,
    [
      '#!/usr/bin/env node',
      "import http from 'node:http';",
      `const body = Buffer.from(${JSON.stringify(fakeRequest)});`,
      `const output = ${JSON.stringify(`${fakeEvents.map(JSON.stringify).join('\n')}\n`)};`,
      'process.stdin.resume();',
      "process.stdin.once('end', () => {",
      "  const environment = process['env'];",
      "  const target = new URL('/v1/messages?beta=true', environment['ANTHROPIC_BASE_URL']);",
      "  const request = http.request(target, { method: 'POST', headers: {",
      "    'anthropic-beta': 'context-management-2025-06-27',",
      "    'anthropic-version': '2023-06-01',",
      "    'content-length': String(body.byteLength),",
      "    'content-type': 'application/json',",
      "    'x-api-key': environment['ANTHROPIC_API_KEY'],",
      '  } }, (response) => {',
      '    response.resume();',
      "    response.once('end', () => process.stdout.write(output));",
      '  });',
      "  request.once('error', () => process.exit(2));",
      '  request.end(body);',
      '});',
      '',
    ].join('\n'),
  );
  await chmod(fakeClaudePath, 0o755);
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

function fakeProviderHttpsRequest(responseBytes, observe) {
  return (options, callback) => {
    const request = new EventEmitter();
    const chunks = [];
    request.setTimeout = () => request;
    request.write = (chunk) => {
      chunks.push(Buffer.from(chunk));
      return true;
    };
    request.destroy = (error) => {
      if (error) queueMicrotask(() => request.emit('error', error));
    };
    request.end = () => {
      observe(options, Buffer.concat(chunks));
      const response = Readable.from([responseBytes]);
      response.statusCode = 200;
      response.headers = { 'content-type': 'text/event-stream; charset=utf-8' };
      response.socket = {
        authorized: true,
        authorizationError: null,
        getPeerCertificate: () => ({ raw: Buffer.from('offline-provider-certificate') }),
      };
      queueMicrotask(() => callback(response));
    };
    return request;
  };
}

async function listenLoopback(server) {
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  return server.address().port;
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

  const providerProfile = buildClaudeProviderSandboxProfile({ relayPort: 43_123 });
  assert.match(providerProfile, /localhost:43123/);
  assert.doesNotMatch(providerProfile, /localhost:\*/);
});

test(
  'assembles the bare Claude child, strict relay, and host transport without live network',
  { skip: process.platform !== 'darwin' },
  async () => {
    const providerCredential = Buffer.from('sk-ant-offline-provider-credential');
    const providerResponse = buildFakeClaudeSse({
      modelId: MODEL_ID,
      outputText: PROVIDER_OUTPUT,
    });
    let observed;
    const receipt = await qualifyClaudeBareProviderRun({
      boundaryProbe: async (profile) => ({
        profileSha256: sha256(profile),
        fileWriteDenied: true,
        forbiddenArtifactAbsent: true,
        externalNetworkControlReachable: true,
        externalNetworkDenied: true,
        localhostBrokerObserved: true,
      }),
      claudePath: fakeClaudePath,
      expectedRequest: expectedProviderRequest(),
      lockedSkillPacket: lockedSkillPacket(),
      requestImpl: fakeProviderHttpsRequest(providerResponse, (options, body) => {
        observed = { options, body };
      }),
      resolveCredential: async () => providerCredential,
      sourceAttestation: sourceAttestation(),
      timeoutMs: 5_000,
    });

    assert.equal(observed.options.hostname, 'api.anthropic.com');
    assert.equal(observed.options.path, '/v1/messages?beta=true');
    assert.deepEqual(observed.body, Buffer.from(JSON.stringify(providerRequestFixture())));
    assert.ok(providerCredential.every((byte) => byte === 0));
    assert.equal(receipt.status, 'incomplete');
    assert.equal(receipt.eligibleForAgentRuntime, false);
    assert.equal(receipt.transportImplementation, 'injected-unattested');
    assert.equal(receipt.boundaryImplementation, 'injected-unattested');
    assert.equal(receipt.authentication.childCredentialSynthetic, true);
    assert.equal(receipt.relay.response.modelId, MODEL_ID);
    assert.equal(receipt.relay.transport.credential.sourceBytesZeroed, true);
    assert.ok(receipt.blockingReasons.includes('HOST_TRANSPORT_IMPLEMENTATION_INJECTED'));
    assert.ok(receipt.blockingReasons.includes('HOST_BOUNDARY_PROBE_INJECTED'));
    assert.deepEqual(receipt.authorityGranted, []);
    assert.doesNotMatch(
      JSON.stringify(receipt),
      /sk-ant-offline|locked provider packet|sensitive-user-id-canary/,
    );
  },
);

test(
  'allows only the exact provider relay port and denies another loopback port',
  { skip: process.platform !== 'darwin' },
  async () => {
    const allowedServer = net.createServer((socket) => socket.end());
    const deniedServer = net.createServer((socket) => socket.end());
    const allowedPort = await listenLoopback(allowedServer);
    const deniedPort = await listenLoopback(deniedServer);
    try {
      const script = [
        "const net = require('node:net');",
        'const attempt = (port) => new Promise((resolve) => {',
        "  const socket = net.createConnection({ host: '127.0.0.1', port });",
        "  socket.once('connect', () => { socket.destroy(); resolve(true); });",
        "  socket.once('error', () => resolve(false));",
        '  socket.setTimeout(500, () => { socket.destroy(); resolve(false); });',
        '});',
        '(async () => {',
        '  const allowed = await attempt(Number(process.argv[1]));',
        '  const denied = await attempt(Number(process.argv[2]));',
        '  process.stdout.write(JSON.stringify({ allowed, denied }));',
        '})();',
      ].join('\n');
      const child = spawn(
        '/usr/bin/sandbox-exec',
        [
          '-p',
          buildClaudeProviderSandboxProfile({ relayPort: allowedPort }),
          process.execPath,
          '-e',
          script,
          String(allowedPort),
          String(deniedPort),
        ],
        { stdio: ['pipe', 'pipe', 'pipe'] },
      );
      const result = await collectBoundedProcess(child, {
        maxStdoutBytes: 1_024,
        maxStderrBytes: 1_024,
        timeoutMs: 2_000,
        input: Buffer.alloc(0),
      });
      assert.deepEqual(JSON.parse(result.stdout.toString('utf8')), {
        allowed: true,
        denied: false,
      });
    } finally {
      await Promise.all(
        [allowedServer, deniedServer].map(
          (server) => new Promise((resolve) => server.close(resolve)),
        ),
      );
    }
  },
);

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

test('opt-in failed-process diagnostics expose fixed envelope labels only', async () => {
  const stdout = JSON.stringify({
    type: 'result',
    subtype: 'error_during_execution',
    api_error_status: 401,
    errors: ['private-token-canary'],
  });
  const child = spawn(
    process.execPath,
    ['-e', `process.stdout.write(${JSON.stringify(stdout)}); process.exit(1);`],
    { stdio: ['pipe', 'pipe', 'pipe'] },
  );
  await assert.rejects(
    () =>
      collectBoundedProcess(child, {
        maxStdoutBytes: 1024,
        maxStderrBytes: 1024,
        timeoutMs: 1000,
        input: Buffer.alloc(0),
        captureFailureSummary: true,
      }),
    (error) => {
      assert.equal(error.code, 'CLAUDE_PROCESS_FAILED');
      assert.deepEqual(error.diagnostics.failureSummary, {
        format: 'jsonl-result',
        resultSubtype: 'error_during_execution',
        apiStatusCategory: 'authentication',
      });
      assert.equal(Object.isFrozen(error.diagnostics.failureSummary), true);
      assert.doesNotMatch(JSON.stringify(error), /private-token-canary/);
      return true;
    },
  );
});
