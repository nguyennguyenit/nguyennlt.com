import { mkdtemp, rm, writeFile, chmod, readdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { PrivateArtifactStore } from './lib/skill-learning-private-store.mjs';
import { persistClaudeSdkArtifact } from './lib/skill-learning-claude-artifact-delivery.mjs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import test from 'node:test';

import {
  ClaudeRuntimeQualificationError,
  buildFakeClaudeSse,
  observeClaudeRequestEnvelope,
  qualifyClaudeBrokerRequest,
  qualifyClaudeRequestEnvelope,
  qualifyClaudeSdkStream,
  deliverClaudeSdkOutput,
  qualificationReceipt,
  summarizeClaudeFailureStream,
} from './lib/skill-learning-claude-runtime.mjs';

const MODEL_ID = 'claude-sonnet-5';

function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

function textBlock(text) {
  return { type: 'text', text };
}

function requestFixture(overrides = {}) {
  return {
    context_management: { edits: [{ type: 'clear_thinking_20251015', keep: 'all' }] },
    max_tokens: 64_000,
    messages: [
      {
        role: 'user',
        content: [textBlock('fixed claude runtime preamble'), textBlock('private eval packet')],
      },
    ],
    metadata: { user_id: 'qualification-session' },
    model: MODEL_ID,
    output_config: { effort: 'low' },
    stream: true,
    system: [
      textBlock('fixed system preamble one'),
      textBlock('fixed system preamble two'),
      textBlock('locked evaluator system prompt'),
    ],
    thinking: { type: 'adaptive' },
    tools: [],
    ...overrides,
  };
}

function expectedRequest(request = requestFixture()) {
  return {
    modelId: MODEL_ID,
    maxTokens: 64_000,
    effort: 'low',
    thinkingType: 'adaptive',
    contextManagementSha256: sha256(JSON.stringify(request.context_management)),
    systemBlocks: request.system.map(({ text }) => ({
      byteLength: Buffer.byteLength(text),
      sha256: sha256(text),
    })),
    userBlocks: request.messages[0].content.map(({ text }) => ({
      byteLength: Buffer.byteLength(text),
      sha256: sha256(text),
    })),
  };
}

function line(value) {
  return JSON.stringify(value);
}

function sdkStreamFixture(overrides = {}) {
  const sessionId = '11111111-2222-4333-8444-555555555555';
  const output = 'FAKE_BROKER_OK';
  const events = [
    {
      type: 'system',
      subtype: 'init',
      apiKeySource: 'ANTHROPIC_API_KEY',
      cwd: '/workspace',
      session_id: sessionId,
      tools: [],
      mcp_servers: [],
      model: MODEL_ID,
      permissionMode: 'default',
    },
    {
      type: 'assistant',
      session_id: sessionId,
      message: {
        id: 'msg_qualification',
        type: 'message',
        role: 'assistant',
        model: MODEL_ID,
        content: [textBlock(output)],
        stop_reason: null,
      },
    },
    {
      type: 'result',
      subtype: 'success',
      is_error: false,
      num_turns: 1,
      result: output,
      session_id: sessionId,
      modelUsage: { [MODEL_ID]: { inputTokens: 1, outputTokens: 4 } },
    },
  ];
  for (const [index, value] of Object.entries(overrides)) events[Number(index)] = value;
  return Buffer.from(`${events.map(line).join('\n')}\n`);
}

test('qualifies exact tool-free Claude request bytes without retaining prompt bodies', () => {
  const request = requestFixture();
  const bytes = Buffer.from(JSON.stringify(request));

  const receipt = qualifyClaudeRequestEnvelope(bytes, expectedRequest(request));

  assert.equal(receipt.status, 'incomplete');
  assert.equal(receipt.modelId, MODEL_ID);
  assert.equal(receipt.toolCatalog.entryCount, 0);
  assert.equal(receipt.request.sha256, sha256(bytes));
  assert.deepEqual(receipt.systemBlocks, expectedRequest(request).systemBlocks);
  assert.deepEqual(receipt.userBlocks, expectedRequest(request).userBlocks);
  assert.doesNotMatch(JSON.stringify(receipt), /private eval packet|qualification-session/);
  assert.deepEqual(receipt.authorityGranted, []);
});

test('accepts an explicit empty isolated-runtime user id but rejects missing identity types', () => {
  const isolated = requestFixture({ metadata: { user_id: '' } });
  const receipt = qualifyClaudeRequestEnvelope(
    Buffer.from(JSON.stringify(isolated)),
    expectedRequest(isolated),
  );
  assert.equal(receipt.metadata.retained, false);
  assert.throws(
    () =>
      qualifyClaudeRequestEnvelope(
        Buffer.from(JSON.stringify(requestFixture({ metadata: { user_id: null } }))),
        expectedRequest(),
      ),
    (error) =>
      error instanceof ClaudeRuntimeQualificationError &&
      error.code === 'CLAUDE_REQUEST_USER_ID_TYPE_INVALID',
  );
  assert.throws(
    () =>
      qualifyClaudeRequestEnvelope(
        Buffer.from(JSON.stringify(requestFixture({ metadata: { user_id: 'opaque\ncontrol' } }))),
        expectedRequest(),
      ),
    (error) =>
      error instanceof ClaudeRuntimeQualificationError &&
      error.code === 'CLAUDE_REQUEST_USER_ID_VALUE_INVALID',
  );
});

test('observes a sanitized prompt inventory for a later fresh-process strict replay', () => {
  const request = requestFixture();
  const bytes = Buffer.from(JSON.stringify(request));
  const observation = observeClaudeRequestEnvelope(bytes, {
    modelId: MODEL_ID,
    maxTokens: 64_000,
    effort: 'low',
    thinkingType: 'adaptive',
  });

  assert.deepEqual(observation.expected, expectedRequest(request));
  assert.equal(observation.receipt.status, 'incomplete');
  assert.equal(observation.receipt.request.sha256, sha256(bytes));
  assert.deepEqual(observation.receipt.authorityGranted, []);
  assert.doesNotMatch(JSON.stringify(observation), /private eval packet|qualification-session/);
});

test('rejects non-empty, missing, malformed, nested, or ambiguous tool catalogs', () => {
  const cases = [
    requestFixture({ tools: [{ name: 'Read' }] }),
    (() => {
      const value = requestFixture();
      delete value.tools;
      return value;
    })(),
    requestFixture({ tools: {} }),
    requestFixture({ metadata: { user_id: 'qualification-session', tool_catalog: [] } }),
  ];

  for (const request of cases) {
    assert.throws(
      () => qualifyClaudeRequestEnvelope(Buffer.from(JSON.stringify(request)), expectedRequest()),
      (error) =>
        error instanceof ClaudeRuntimeQualificationError &&
        error.code.startsWith('CLAUDE_TOOL_CATALOG_'),
    );
  }

  const ambiguous = Buffer.from(
    JSON.stringify(requestFixture()).replace('"tools":[]', '"tools":[],"tools":[]'),
  );
  assert.throws(
    () => qualifyClaudeRequestEnvelope(ambiguous, expectedRequest()),
    (error) =>
      error instanceof ClaudeRuntimeQualificationError &&
      error.code === 'CLAUDE_REQUEST_JSON_AMBIGUOUS',
  );
});

test('rejects request drift, unknown fields, wrong content shape, and oversized bytes', () => {
  const driftCases = [
    requestFixture({ model: 'sonnet' }),
    requestFixture({ max_tokens: 63_999 }),
    requestFixture({ stream: false }),
    requestFixture({ unexpected: true }),
    requestFixture({ messages: [{ role: 'assistant', content: [] }] }),
    requestFixture({ output_config: { effort: 'high' } }),
  ];
  for (const request of driftCases) {
    assert.throws(
      () => qualifyClaudeRequestEnvelope(Buffer.from(JSON.stringify(request)), expectedRequest()),
      (error) => error instanceof ClaudeRuntimeQualificationError,
    );
  }

  assert.throws(
    () => qualifyClaudeRequestEnvelope(Buffer.alloc(1_048_577, 97), expectedRequest()),
    (error) =>
      error instanceof ClaudeRuntimeQualificationError && error.code === 'CLAUDE_REQUEST_TOO_LARGE',
  );
});

test('qualifies the sole bounded Claude SDK output stream', () => {
  const bytes = sdkStreamFixture();
  const receipt = qualifyClaudeSdkStream(bytes, { modelId: MODEL_ID, maxOutputBytes: 4096 });

  assert.equal(receipt.status, 'incomplete');
  assert.equal(receipt.output.byteLength, 14);
  assert.equal(receipt.output.sha256, sha256('FAKE_BROKER_OK'));
  assert.equal(receipt.stream.sha256, sha256(bytes));
  assert.deepEqual(receipt.eventTypes, ['system:init', 'assistant', 'result:success']);
  assert.equal(receipt.freshSession, true);
  assert.deepEqual(receipt.authorityGranted, []);
  assert.doesNotMatch(JSON.stringify(receipt), /FAKE_BROKER_OK|11111111/);
});

test('binds the declared permission mode instead of accepting output drift', () => {
  const events = sdkStreamFixture().toString('utf8').trim().split('\n').map(JSON.parse);
  events[0].permissionMode = 'bypassPermissions';
  const bytes = Buffer.from(`${events.map(line).join('\n')}\n`);

  const receipt = qualifyClaudeSdkStream(bytes, {
    modelId: MODEL_ID,
    permissionMode: 'bypassPermissions',
  });
  assert.equal(receipt.status, 'incomplete');
  assert.throws(
    () => qualifyClaudeSdkStream(bytes, { modelId: MODEL_ID }),
    (error) =>
      error instanceof ClaudeRuntimeQualificationError &&
      error.code === 'CLAUDE_OUTPUT_INIT_PERMISSION_INVALID',
  );
});

test('accepts the non-interactive dontAsk permission mode only when explicitly declared', () => {
  const events = sdkStreamFixture().toString('utf8').trim().split('\n').map(JSON.parse);
  events[0].permissionMode = 'dontAsk';
  const bytes = Buffer.from(`${events.map(line).join('\n')}\n`);

  const receipt = qualifyClaudeSdkStream(bytes, {
    modelId: MODEL_ID,
    permissionMode: 'dontAsk',
  });
  assert.equal(receipt.status, 'incomplete');
  assert.throws(() => qualifyClaudeSdkStream(bytes, { modelId: MODEL_ID }));
});

test('rejects output tools, MCP servers, callable content, extra models, and extra events', () => {
  const base = sdkStreamFixture().toString('utf8').trim().split('\n').map(JSON.parse);
  const cases = [
    { 0: { ...base[0], tools: ['Read'] } },
    { 0: { ...base[0], mcp_servers: [{ name: 'x', status: 'connected' }] } },
    { 0: { ...base[0], agents: ['writer'] } },
    { 0: { ...base[0], capabilities: ['delegation'] } },
    {
      1: {
        ...base[1],
        message: { ...base[1].message, content: [{ type: 'tool_use', name: 'Read', input: {} }] },
      },
    },
    {
      2: {
        ...base[2],
        modelUsage: { ...base[2].modelUsage, 'claude-haiku-4-5-20251001': {} },
      },
    },
  ];
  for (const overrides of cases) {
    assert.throws(
      () => qualifyClaudeSdkStream(sdkStreamFixture(overrides), { modelId: MODEL_ID }),
      (error) => error instanceof ClaudeRuntimeQualificationError,
    );
  }
  const extra = Buffer.concat([sdkStreamFixture(), Buffer.from(`${line({ type: 'extra' })}\n`)]);
  assert.throws(
    () => qualifyClaudeSdkStream(extra, { modelId: MODEL_ID }),
    (error) => error instanceof ClaudeRuntimeQualificationError,
  );
  const ambiguous = Buffer.from(
    sdkStreamFixture().toString('utf8').replace('"tools":[]', '"tools":["Read"],"tools":[]'),
  );
  assert.throws(
    () => qualifyClaudeSdkStream(ambiguous, { modelId: MODEL_ID }),
    (error) =>
      error instanceof ClaudeRuntimeQualificationError &&
      error.code === 'CLAUDE_OUTPUT_STREAM_AMBIGUOUS',
  );
});

test('rejects unknown or nested callable SDK output schema signals', () => {
  const base = sdkStreamFixture().toString('utf8').trim().split('\n').map(JSON.parse);
  const cases = [
    { 0: { ...base[0], hidden_tool_catalog: [] } },
    {
      1: {
        ...base[1],
        message: { ...base[1].message, metadata: { nested: { hidden_tool_use: true } } },
      },
    },
    { 2: { ...base[2], callable_result: { type: 'function_call_output' } } },
  ];
  for (const overrides of cases) {
    assert.throws(
      () => qualifyClaudeSdkStream(sdkStreamFixture(overrides), { modelId: MODEL_ID }),
      (error) =>
        error instanceof ClaudeRuntimeQualificationError &&
        ['CLAUDE_OUTPUT_CALLABLE_SIGNAL', 'CLAUDE_OUTPUT_SCHEMA_UNRECOGNIZED'].includes(error.code),
    );
  }
});

test('rejects unrecognized raw prompt, output, or host-path fields', () => {
  const base = sdkStreamFixture().toString('utf8').trim().split('\n').map(JSON.parse);
  const cases = [
    { 0: { ...base[0], raw_prompt: 'private prompt' } },
    { 1: { ...base[1], raw_output: 'private output' } },
    { 2: { ...base[2], host_path: '/Users/private/worktree' } },
  ];
  for (const overrides of cases) {
    assert.throws(
      () => qualifyClaudeSdkStream(sdkStreamFixture(overrides), { modelId: MODEL_ID }),
      (error) =>
        error instanceof ClaudeRuntimeQualificationError &&
        error.code === 'CLAUDE_OUTPUT_SCHEMA_UNRECOGNIZED',
    );
  }
});

test('rejects callable stop reasons and overloaded allowlisted output fields', () => {
  const base = sdkStreamFixture().toString('utf8').trim().split('\n').map(JSON.parse);
  const cases = [
    {
      1: {
        ...base[1],
        message: { ...base[1].message, stop_reason: 'tool_use' },
      },
    },
    {
      1: {
        ...base[1],
        message: { ...base[1].message, stop_reason: 'ｔｏｏｌ_use' },
      },
    },
    { 2: { ...base[2], stop_reason: 'tool_use' } },
    { 2: { ...base[2], stop_reason: 'bogus' } },
    { 2: { ...base[2], terminal_reason: 'action' } },
    { 0: { ...base[0], output_style: { commands: [{ name: 'Read' }] } } },
    {
      2: {
        ...base[2],
        usage: { input_tokens: { payload: 'private prompt' }, output_tokens: 4 },
      },
    },
    {
      2: {
        ...base[2],
        modelUsage: {
          [MODEL_ID]: {
            inputTokens: 1,
            outputTokens: 4,
            costUSD: {
              raw_prompt: 'private prompt',
              raw_output: 'private output',
              host_path: '/Users/private',
            },
          },
        },
      },
    },
  ];
  for (const overrides of cases) {
    assert.throws(
      () => qualifyClaudeSdkStream(sdkStreamFixture(overrides), { modelId: MODEL_ID }),
      (error) =>
        error instanceof ClaudeRuntimeQualificationError &&
        ['CLAUDE_OUTPUT_CALLABLE_SIGNAL', 'CLAUDE_OUTPUT_SCHEMA_UNRECOGNIZED'].includes(error.code),
    );
  }
});

test('rejects structured zero values in server-tool and subagent metric leaves', () => {
  const base = sdkStreamFixture().toString('utf8').trim().split('\n').map(JSON.parse);
  const zeroSubagentStats = {
    by_type: {},
    completed: 0,
    failed: 0,
    killed: { parent: 0, system: 0, user: 0 },
    max_depth: 0,
    refused: { budget: 0, concurrency_limit: 0, depth_limit: 0 },
    requested: { background: 0, foreground: 0, unset: 0 },
    spawned: 0,
    spawned_by_subagents: 0,
    started_in_background: 0,
  };
  const cases = [
    {
      2: {
        ...base[2],
        usage: {
          input_tokens: 1,
          output_tokens: 4,
          server_tool_use: { web_fetch_requests: { unknown: 0 }, web_search_requests: 0 },
        },
      },
    },
    {
      2: {
        ...base[2],
        subagent_stats: { ...zeroSubagentStats, completed: { unknown: 0 } },
      },
    },
  ];
  for (const overrides of cases) {
    assert.throws(
      () => qualifyClaudeSdkStream(sdkStreamFixture(overrides), { modelId: MODEL_ID }),
      (error) =>
        error instanceof ClaudeRuntimeQualificationError &&
        ['CLAUDE_OUTPUT_CALLABLE_SIGNAL', 'CLAUDE_OUTPUT_SCHEMA_UNRECOGNIZED'].includes(error.code),
    );
  }
});

test('qualifies only the one-use fake broker route without retaining credential bytes', () => {
  const token = 'qualification-fake-token';
  const receipt = qualifyClaudeBrokerRequest({
    method: 'POST',
    url: '/v1/messages?beta=true',
    headers: {
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
      'x-api-key': token,
    },
    expectedCredential: token,
  });

  assert.equal(receipt.route, '/v1/messages?beta=true');
  assert.equal(receipt.credentialPresented, true);
  assert.equal(receipt.credentialRetained, false);
  assert.doesNotMatch(JSON.stringify(receipt), new RegExp(token));
  assert.deepEqual(receipt.authorityGranted, []);
});

test('rejects broker route, transport, credential, and authorization-header drift', () => {
  const base = {
    method: 'POST',
    url: '/v1/messages?beta=true',
    headers: {
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
      'x-api-key': 'qualification-fake-token',
    },
    expectedCredential: 'qualification-fake-token',
  };
  for (const request of [
    { ...base, method: 'GET' },
    { ...base, url: '/v1/complete' },
    { ...base, headers: { ...base.headers, 'x-api-key': 'wrong' } },
    { ...base, headers: { ...base.headers, authorization: 'Bearer unexpected' } },
  ]) {
    assert.throws(
      () => qualifyClaudeBrokerRequest(request),
      (error) => error instanceof ClaudeRuntimeQualificationError,
    );
  }
});

test('builds a deterministic text-only fake SSE response and an authority-empty receipt', () => {
  const response = buildFakeClaudeSse({ modelId: MODEL_ID, outputText: 'FAKE_BROKER_OK' });
  const text = response.toString('utf8');

  assert.match(text, /event: message_start/);
  assert.match(text, /event: content_block_delta/);
  assert.match(text, /event: message_stop/);
  assert.doesNotMatch(text, /tool_use|server_tool_use/);
  assert.deepEqual(
    qualificationReceipt({
      runtime: { sha256: 'a'.repeat(64) },
      request: { sha256: 'b'.repeat(64) },
      output: { sha256: 'c'.repeat(64) },
    }),
    {
      schemaVersion: 1,
      kind: 'skill-learning-claude-offline-qualification-receipt',
      status: 'incomplete',
      eligibleForAgentRuntime: false,
      runtime: { sha256: 'a'.repeat(64) },
      request: { sha256: 'b'.repeat(64) },
      output: { sha256: 'c'.repeat(64) },
      blockingReasons: [
        'PRODUCTION_TRANSPORT_UNQUALIFIED',
        'PROVIDER_CREDENTIAL_UNAVAILABLE',
        'AUTHENTICATED_MODEL_IDENTITY_UNATTESTED',
      ],
      authorityGranted: [],
    },
  );
});

test('delivers only validated final SDK text and preserves hash-only qualification', async () => {
  const stream = sdkStreamFixture();
  let delivered;
  let finished = false;
  const receipt = await deliverClaudeSdkOutput(stream, { modelId: MODEL_ID }, async (bytes) => {
    delivered = bytes;
    assert.equal(bytes.toString('utf8'), 'FAKE_BROKER_OK');
    await Promise.resolve();
    finished = true;
    return { privateSinkResponse: 'never-export' };
  });
  assert.equal(finished, true);
  assert.deepEqual(receipt, qualifyClaudeSdkStream(stream, { modelId: MODEL_ID }));
  assert.equal(
    delivered.every((byte) => byte === 0),
    true,
  );
  assert.doesNotMatch(JSON.stringify(receipt), /FAKE_BROKER_OK|never-export|workspace/);
});

test('rejects late SDK result errors before any sink call', async () => {
  let calls = 0;
  const events = sdkStreamFixture().toString().trim().split('\n').map(JSON.parse);
  for (const result of [
    { ...events[2], result: 'mismatch' },
    { ...events[2], unknown: 'private-secret' },
  ]) {
    await assert.rejects(() =>
      deliverClaudeSdkOutput(sdkStreamFixture({ 2: result }), { modelId: MODEL_ID }, () => {
        calls += 1;
      }),
    );
  }
  assert.equal(calls, 0);
});

test('sanitizes sink failure and clears the transient delivery buffer', async () => {
  let delivered;
  await assert.rejects(
    () =>
      deliverClaudeSdkOutput(sdkStreamFixture(), { modelId: MODEL_ID }, (bytes) => {
        delivered = bytes;
        throw new Error('private-path-and-secret');
      }),
    (error) =>
      error.code === 'CLAUDE_OUTPUT_SINK_FAILED' && !JSON.stringify(error).includes('private-path'),
  );
  assert.equal(
    delivered.every((byte) => byte === 0),
    true,
  );
});

async function deliveryStore(context) {
  const parent = await mkdtemp(path.join(tmpdir(), 'validated-sdk-artifact-'));
  context.after(() => rm(parent, { recursive: true, force: true }));
  const root = path.join(parent, 'store');
  const options = { root, forbiddenRoots: [process.cwd()] };
  const store = new PrivateArtifactStore({ ...options, provision: true });
  return {
    store,
    options,
    request: {
      artifactId: 'opaque-artifact-001',
      idempotencyKey: 'opaque-write-001',
      retentionDeadline: '2027-01-01T00:00:00.000Z',
    },
  };
}

test('persists validated SDK bytes and replays through the real private store without authority', async (context) => {
  const { store, options, request } = await deliveryStore(context);
  const receipt = await persistClaudeSdkArtifact(
    sdkStreamFixture(),
    { modelId: MODEL_ID },
    options,
    request,
  );
  const { artifact } = receipt.storage;
  assert.equal(
    store
      .resolve({
        opaqueLocatorHash: artifact.opaqueLocatorHash,
        expectedSha256: artifact.sha256,
        expectedByteLength: artifact.byteLength,
      })
      .toString(),
    'FAKE_BROKER_OK',
  );
  assert.equal(receipt.readBackVerified, true);
  assert.equal(receipt.eligibleForAgentRuntime, false);
  assert.deepEqual(receipt.authorityGranted, []);
  assert.equal(receipt.output.output.sha256, artifact.sha256);
  assert.doesNotMatch(JSON.stringify(receipt), /FAKE_BROKER_OK|workspace/);
  const replay = await persistClaudeSdkArtifact(
    sdkStreamFixture(),
    { modelId: MODEL_ID },
    options,
    request,
  );
  assert.equal(replay.storage.created, false);
  assert.deepEqual(replay.storage.artifact, artifact);
  await assert.rejects(() =>
    persistClaudeSdkArtifact(sdkStreamFixture(), { modelId: MODEL_ID }, options, {
      ...request,
      retentionDeadline: '2027-02-01T00:00:00.000Z',
    }),
  );
});

test('blocks corrupted stored bytes and unsafe store permissions instead of returning delivery success', async (context) => {
  const { options, request } = await deliveryStore(context);
  const receipt = await persistClaudeSdkArtifact(
    sdkStreamFixture(),
    { modelId: MODEL_ID },
    options,
    request,
  );
  await writeFile(
    path.join(options.root, 'objects', receipt.storage.artifact.opaqueLocatorHash, 'payload'),
    'corrupted',
  );
  await assert.rejects(() =>
    persistClaudeSdkArtifact(sdkStreamFixture(), { modelId: MODEL_ID }, options, request),
  );
  await chmod(options.root, 0o777);
  await assert.rejects(() =>
    persistClaudeSdkArtifact(sdkStreamFixture(), { modelId: MODEL_ID }, options, request),
  );
  await chmod(options.root, 0o700);
});

test('late parser failure leaves a provisioned store empty', async (context) => {
  const { options, request } = await deliveryStore(context);
  const events = sdkStreamFixture().toString().trim().split('\n').map(JSON.parse);
  const bad = sdkStreamFixture({ 2: { ...events[2], result: 'late-mismatch' } });
  await assert.rejects(() =>
    persistClaudeSdkArtifact(bad, { modelId: MODEL_ID }, options, request),
  );
  assert.deepEqual(await readdir(path.join(options.root, 'objects')), []);
  assert.deepEqual(await readdir(path.join(options.root, 'operations')), []);
});

test('requires fresh read-back after a successful store write', async (context) => {
  const { options, request } = await deliveryStore(context);
  const originalWrite = PrivateArtifactStore.prototype.write;
  PrivateArtifactStore.prototype.write = async function (value) {
    const result = await originalWrite.call(this, value);
    await writeFile(
      path.join(options.root, 'objects', result.artifact.opaqueLocatorHash, 'payload'),
      'corruption-after-write',
    );
    return result;
  };
  try {
    await assert.rejects(
      () => persistClaudeSdkArtifact(sdkStreamFixture(), { modelId: MODEL_ID }, options, request),
      (error) => error.code === 'CLAUDE_OUTPUT_SINK_FAILED',
    );
  } finally {
    PrivateArtifactStore.prototype.write = originalWrite;
  }
});

test('summarizes failed SDK envelopes without retaining error messages or unknown values', () => {
  const stream = Buffer.from(
    JSON.stringify({
      type: 'result',
      subtype: 'error_during_execution',
      api_error_status: 429,
      errors: ['private-token'],
      result: 'private-output',
    }),
  );
  assert.deepEqual(summarizeClaudeFailureStream(stream), {
    format: 'jsonl-result',
    resultSubtype: 'error_during_execution',
    apiStatusCategory: 'rate-limit',
  });
  const cases = [
    Buffer.from('private-error'),
    Buffer.from('{}\n{'),
    Buffer.from(stream.toString() + '\n' + stream.toString()),
    Buffer.alloc(16 * 1024 * 1024 + 1),
    Buffer.from(Array(258).fill('{}').join('\n')),
  ];
  for (const input of cases)
    assert.deepEqual(summarizeClaudeFailureStream(input), {
      format: 'unrecognized',
      resultSubtype: 'unrecognized',
      apiStatusCategory: 'not-reported',
    });
  const unknown = summarizeClaudeFailureStream(
    Buffer.from(
      JSON.stringify({
        type: 'result',
        subtype: 'private-token',
        api_error_status: 'private-status',
      }),
    ),
  );
  assert.deepEqual(unknown, {
    format: 'jsonl-result',
    resultSubtype: 'unrecognized',
    apiStatusCategory: 'not-reported',
  });
  assert.doesNotMatch(JSON.stringify(unknown), /private/);
});
