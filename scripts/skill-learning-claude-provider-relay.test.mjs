import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { EventEmitter } from 'node:events';
import http from 'node:http';
import { Readable } from 'node:stream';
import test from 'node:test';

import {
  buildClaudeBareProviderEnvironment,
  createAnthropicProviderTransport,
  startClaudeProviderRelay,
  validateClaudeProviderSse,
} from './lib/skill-learning-claude-provider-relay.mjs';
import { buildFakeClaudeSse } from './lib/skill-learning-claude-runtime.mjs';

const MODEL_ID = 'claude-sonnet-5';
const CHILD_CREDENTIAL = 'synthetic-child-credential-qualification';
const PROVIDER_SECRET_TEXT = 'sk-ant-provider-credential-never-retained';
const OUTPUT_TEXT = 'CLAUDE_PROVIDER_RELAY_OK';
const ANTHROPIC_VERSION = '2023-06-01';
const ANTHROPIC_BETA = 'context-management-2025-06-27';

function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

function block(text) {
  return { type: 'text', text };
}

function requestFixture(overrides = {}) {
  return {
    context_management: { edits: [{ type: 'clear_thinking_20251015', keep: 'all' }] },
    max_tokens: 64_000,
    messages: [{ role: 'user', content: [block('runtime preamble'), block('eval packet')] }],
    metadata: { user_id: 'qualification-session' },
    model: MODEL_ID,
    output_config: { effort: 'low' },
    stream: true,
    system: [block('system one'), block('system two'), block('locked system')],
    thinking: { type: 'adaptive' },
    tools: [],
    ...overrides,
  };
}

function expectedRequest(request = requestFixture()) {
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

function providerTransportReceipt(requestBytes, responseBytes) {
  return {
    schemaVersion: 1,
    kind: 'skill-learning-claude-provider-transport-receipt',
    status: 'incomplete',
    provider: {
      hostname: 'api.anthropic.com',
      port: 443,
      tlsAuthorized: true,
      certificateSha256: 'a'.repeat(64),
    },
    protocol: { version: ANTHROPIC_VERSION, beta: ANTHROPIC_BETA },
    request: { sha256: sha256(requestBytes), byteLength: requestBytes.byteLength },
    response: { sha256: sha256(responseBytes), byteLength: responseBytes.byteLength },
    credential: {
      source: 'host-resolver',
      presented: true,
      sourceBytesZeroed: true,
      receiptContainsCredential: false,
    },
    authorityGranted: [],
  };
}

function fakeHttpsRequest({
  authorized = true,
  authorizationError = null,
  contentType = 'text/event-stream; charset=utf-8',
  responseBytes,
  statusCode = 200,
  observe = () => {},
}) {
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
      response.statusCode = statusCode;
      response.headers = { 'content-type': contentType };
      response.socket = {
        authorized,
        authorizationError,
        getPeerCertificate: () => ({ raw: Buffer.from('synthetic-anthropic-certificate') }),
      };
      queueMicrotask(() => callback(response));
    };
    return request;
  };
}

test('builds a bare child environment with only a synthetic broker credential', () => {
  const environment = buildClaudeBareProviderEnvironment({
    baseUrl: 'http://127.0.0.1:43123',
    childCredential: CHILD_CREDENTIAL,
    workingDirectory: '/private/qualification/scratch',
  });

  assert.deepEqual(Object.keys(environment).sort(), [
    'ANTHROPIC_API_KEY',
    'ANTHROPIC_BASE_URL',
    'CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC',
    'DISABLE_AUTOUPDATER',
    'DISABLE_ERROR_REPORTING',
    'DISABLE_PROMPT_CACHING',
    'DISABLE_TELEMETRY',
    'HOME',
    'LANG',
    'PATH',
    'TMPDIR',
  ]);
  assert.equal(environment.ANTHROPIC_API_KEY, CHILD_CREDENTIAL);
  assert.equal(environment.ANTHROPIC_BASE_URL, 'http://127.0.0.1:43123');
  assert.equal(environment.HOME, '/private/qualification/scratch');
  assert.equal(environment.TMPDIR, '/private/qualification/scratch');
  assert.equal(Object.hasOwn(environment, 'CLAUDE_CODE_OAUTH_TOKEN'), false);
  assert.equal(Object.hasOwn(environment, 'apiKeyHelper'), false);
});

test('zeroes host credential source bytes and omits them from the receipt', async () => {
  const responseBytes = buildFakeClaudeSse({ modelId: MODEL_ID, outputText: OUTPUT_TEXT });
  const providerCredential = Buffer.from(PROVIDER_SECRET_TEXT);
  let resolved = 0;
  let observed;
  const transport = createAnthropicProviderTransport({
    resolveCredential: async () => {
      resolved += 1;
      return providerCredential;
    },
    requestImpl: fakeHttpsRequest({
      responseBytes,
      observe: (options, body) => {
        observed = { options, body };
      },
    }),
  });

  const requestBytes = Buffer.from(JSON.stringify(requestFixture()));
  const result = await transport.exchange({
    anthropicBeta: 'context-management-2025-06-27',
    anthropicVersion: '2023-06-01',
    requestBytes,
  });

  assert.equal(resolved, 1);
  assert.equal(observed.options.hostname, 'api.anthropic.com');
  assert.equal(observed.options.port, 443);
  assert.equal(observed.options.method, 'POST');
  assert.equal(observed.options.path, '/v1/messages?beta=true');
  assert.equal(observed.options.rejectUnauthorized, true);
  assert.equal(observed.options.headers['x-api-key'], PROVIDER_SECRET_TEXT);
  assert.deepEqual(observed.body, requestBytes);
  assert.ok(providerCredential.every((byte) => byte === 0));
  assert.deepEqual(result.responseBytes, responseBytes);
  assert.equal(result.receipt.credential.sourceBytesZeroed, true);
  assert.equal(result.receipt.credential.receiptContainsCredential, false);
  assert.deepEqual(result.receipt.authorityGranted, []);
  assert.doesNotMatch(JSON.stringify(result.receipt), /sk-ant|provider-credential/);
  await assert.rejects(
    transport.exchange({
      anthropicBeta: 'context-management-2025-06-27',
      anthropicVersion: '2023-06-01',
      requestBytes,
    }),
    (error) => error?.code === 'CLAUDE_PROVIDER_TRANSPORT_CONSUMED',
  );
});

test('relays one strict request only after a fully validated text response', async (context) => {
  const responseBytes = buildFakeClaudeSse({ modelId: MODEL_ID, outputText: OUTPUT_TEXT });
  let upstreamCalls = 0;
  const relay = await startClaudeProviderRelay({
    childCredential: CHILD_CREDENTIAL,
    expectedOutputSha256: sha256(OUTPUT_TEXT),
    expectedRequest: expectedRequest(),
    exchangeUpstream: async ({ anthropicBeta, anthropicVersion, requestBytes }) => {
      upstreamCalls += 1;
      assert.equal(anthropicVersion, '2023-06-01');
      assert.match(anthropicBeta, /context-management/);
      return {
        responseBytes,
        receipt: providerTransportReceipt(requestBytes, responseBytes),
      };
    },
    host: '127.0.0.1',
    modelId: MODEL_ID,
    port: 0,
  });
  context.after(() => relay.close());

  const endpoint = `http://127.0.0.1:${relay.port}/v1/messages?beta=true`;
  const requestBytes = Buffer.from(JSON.stringify(requestFixture()));
  const response = await fetch(endpoint, {
    body: requestBytes,
    headers: {
      'anthropic-beta': 'context-management-2025-06-27',
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
      'x-api-key': CHILD_CREDENTIAL,
    },
    method: 'POST',
  });
  const delivered = Buffer.from(await response.arrayBuffer());
  const receipt = await relay.receipt;

  assert.equal(response.status, 200);
  assert.deepEqual(delivered, responseBytes);
  assert.equal(upstreamCalls, 1);
  assert.equal(receipt.response.outputSha256, sha256(OUTPUT_TEXT));
  assert.equal(receipt.response.fullyBufferedBeforeDelivery, true);
  assert.equal(receipt.transport.credential.sourceBytesZeroed, true);
  assert.equal(receipt.transport.credential.receiptContainsCredential, false);
  assert.deepEqual(receipt.authorityGranted, []);
  assert.doesNotMatch(
    JSON.stringify(receipt),
    /synthetic-child|provider-credential|eval packet|qualification-session/,
  );

  const replay = await fetch(endpoint, {
    body: requestBytes,
    headers: {
      'anthropic-beta': 'context-management-2025-06-27',
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
      'x-api-key': CHILD_CREDENTIAL,
    },
    method: 'POST',
  });
  assert.equal(replay.status, 409);
  assert.equal(upstreamCalls, 1);
});

test('rejects extra models and callable response content before delivery', () => {
  const wrongModel = buildFakeClaudeSse({
    modelId: 'claude-haiku-4-5-20251001',
    outputText: OUTPUT_TEXT,
  });
  assert.throws(
    () =>
      validateClaudeProviderSse(wrongModel, {
        expectedOutputSha256: sha256(OUTPUT_TEXT),
        modelId: MODEL_ID,
      }),
    (error) => error?.code === 'CLAUDE_PROVIDER_RESPONSE_MODEL_INVALID',
  );

  const callable = Buffer.from(
    'event: content_block_start\ndata: {"type":"content_block_start","index":0,"content_block":{"type":"tool_use","id":"tool_1","name":"Read","input":{}}}\n\n',
  );
  assert.throws(
    () =>
      validateClaudeProviderSse(callable, {
        expectedOutputSha256: sha256(OUTPUT_TEXT),
        modelId: MODEL_ID,
      }),
    (error) => error?.code === 'CLAUDE_PROVIDER_RESPONSE_CALLABLE',
  );
});

test('rejects invalid host credential material before opening provider transport', async () => {
  let requestStarted = false;
  const transport = createAnthropicProviderTransport({
    resolveCredential: async () => PROVIDER_SECRET_TEXT,
    requestImpl: () => {
      requestStarted = true;
      throw new Error('must not start');
    },
  });
  const requestBytes = Buffer.from(JSON.stringify(requestFixture()));

  await assert.rejects(
    transport.exchange({
      anthropicBeta: 'context-management-2025-06-27',
      anthropicVersion: '2023-06-01',
      requestBytes,
    }),
    (error) => {
      assert.equal(error?.code, 'CLAUDE_PROVIDER_CREDENTIAL_INVALID');
      assert.doesNotMatch(String(error), /sk-ant|provider-credential/);
      return true;
    },
  );
  assert.equal(requestStarted, false);
});

test('zeroes invalid byte credential material before rejecting it', async () => {
  const invalidCredential = Buffer.from('short-secret-bytes');
  const transport = createAnthropicProviderTransport({
    resolveCredential: async () => invalidCredential,
    requestImpl: () => {
      throw new Error('must not start');
    },
  });

  await assert.rejects(
    transport.exchange({
      anthropicBeta: ANTHROPIC_BETA,
      anthropicVersion: ANTHROPIC_VERSION,
      requestBytes: Buffer.from(JSON.stringify(requestFixture())),
    }),
    (error) => error?.code === 'CLAUDE_PROVIDER_CREDENTIAL_INVALID',
  );
  assert.ok(invalidCredential.every((byte) => byte === 0));
});

test('rejects an unauthorized provider TLS peer and zeroes the host credential', async () => {
  const providerCredential = Buffer.from(PROVIDER_SECRET_TEXT);
  const transport = createAnthropicProviderTransport({
    resolveCredential: async () => providerCredential,
    requestImpl: fakeHttpsRequest({
      authorized: false,
      authorizationError: 'SELF_SIGNED_CERT_IN_CHAIN',
      responseBytes: buildFakeClaudeSse({ modelId: MODEL_ID, outputText: OUTPUT_TEXT }),
    }),
  });

  await assert.rejects(
    transport.exchange({
      anthropicBeta: 'context-management-2025-06-27',
      anthropicVersion: '2023-06-01',
      requestBytes: Buffer.from(JSON.stringify(requestFixture())),
    }),
    (error) => error?.code === 'CLAUDE_PROVIDER_TLS_UNVERIFIED',
  );
  assert.ok(providerCredential.every((byte) => byte === 0));
});

test('preserves the specific provider timeout code and zeroes credential bytes', async () => {
  const providerCredential = Buffer.from(PROVIDER_SECRET_TEXT);
  const requestImpl = () => {
    const request = new EventEmitter();
    request.setTimeout = (_timeoutMs, callback) => {
      queueMicrotask(callback);
      return request;
    };
    request.write = () => true;
    request.end = () => {};
    request.destroy = (error) => queueMicrotask(() => request.emit('error', error));
    return request;
  };
  const transport = createAnthropicProviderTransport({
    resolveCredential: async () => providerCredential,
    requestImpl,
  });

  await assert.rejects(
    transport.exchange({
      anthropicBeta: ANTHROPIC_BETA,
      anthropicVersion: ANTHROPIC_VERSION,
      requestBytes: Buffer.from(JSON.stringify(requestFixture())),
    }),
    (error) => error?.code === 'CLAUDE_PROVIDER_REQUEST_TIMEOUT',
  );
  assert.ok(providerCredential.every((byte) => byte === 0));
});

test('does not consume the relay for a wrong child credential', async (context) => {
  const responseBytes = buildFakeClaudeSse({ modelId: MODEL_ID, outputText: OUTPUT_TEXT });
  let upstreamCalls = 0;
  const relay = await startClaudeProviderRelay({
    childCredential: CHILD_CREDENTIAL,
    expectedOutputSha256: sha256(OUTPUT_TEXT),
    expectedRequest: expectedRequest(),
    exchangeUpstream: async ({ requestBytes }) => {
      upstreamCalls += 1;
      return { responseBytes, receipt: providerTransportReceipt(requestBytes, responseBytes) };
    },
    host: '127.0.0.1',
    modelId: MODEL_ID,
    port: 0,
  });
  context.after(() => relay.close());
  const endpoint = `http://127.0.0.1:${relay.port}/v1/messages?beta=true`;
  const requestBytes = Buffer.from(JSON.stringify(requestFixture()));
  const headers = {
    'anthropic-beta': 'context-management-2025-06-27',
    'anthropic-version': '2023-06-01',
    'content-type': 'application/json',
  };

  const rejected = await fetch(endpoint, {
    body: requestBytes,
    headers: { ...headers, 'x-api-key': 'wrong-child-credential-value' },
    method: 'POST',
  });
  assert.equal(rejected.status, 401);
  assert.equal(upstreamCalls, 0);

  const accepted = await fetch(endpoint, {
    body: requestBytes,
    headers: { ...headers, 'x-api-key': CHILD_CREDENTIAL },
    method: 'POST',
  });
  assert.equal(accepted.status, 200);
  assert.equal(upstreamCalls, 1);
});

test('sanitizes upstream failures and rejects receipt drift before response delivery', async (context) => {
  const responseBytes = buildFakeClaudeSse({ modelId: MODEL_ID, outputText: OUTPUT_TEXT });
  const requestBytes = Buffer.from(JSON.stringify(requestFixture()));
  const relay = await startClaudeProviderRelay({
    childCredential: CHILD_CREDENTIAL,
    expectedOutputSha256: sha256(OUTPUT_TEXT),
    expectedRequest: expectedRequest(),
    exchangeUpstream: async () => ({
      responseBytes,
      receipt: {
        ...providerTransportReceipt(requestBytes, responseBytes),
        credential: {
          ...providerTransportReceipt(requestBytes, responseBytes).credential,
          leaked: PROVIDER_SECRET_TEXT,
        },
      },
    }),
    host: '127.0.0.1',
    modelId: MODEL_ID,
    port: 0,
  });
  context.after(() => relay.close());

  const response = await fetch(`http://127.0.0.1:${relay.port}/v1/messages?beta=true`, {
    body: requestBytes,
    headers: {
      'anthropic-beta': 'context-management-2025-06-27',
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
      'x-api-key': CHILD_CREDENTIAL,
    },
    method: 'POST',
  });
  const body = await response.text();
  const receipt = await relay.receipt;

  assert.equal(response.status, 502);
  assert.equal(receipt.code, 'CLAUDE_PROVIDER_TRANSPORT_RECEIPT_INVALID');
  assert.doesNotMatch(body, /sk-ant|provider-credential/);
  assert.doesNotMatch(JSON.stringify(receipt), /sk-ant|provider-credential|leaked/);
});

test('rejects truncated and non-end-turn provider streams', () => {
  const complete = buildFakeClaudeSse({ modelId: MODEL_ID, outputText: OUTPUT_TEXT });
  assert.throws(
    () =>
      validateClaudeProviderSse(complete.subarray(0, complete.byteLength - 1), {
        expectedOutputSha256: sha256(OUTPUT_TEXT),
        modelId: MODEL_ID,
      }),
    (error) => error?.code === 'CLAUDE_PROVIDER_RESPONSE_TRUNCATED',
  );

  const toolStop = Buffer.from(
    complete.toString('utf8').replace('"stop_reason":"end_turn"', '"stop_reason":"tool_use"'),
  );
  assert.throws(
    () =>
      validateClaudeProviderSse(toolStop, {
        expectedOutputSha256: sha256(OUTPUT_TEXT),
        modelId: MODEL_ID,
      }),
    (error) => error?.code === 'CLAUDE_PROVIDER_RESPONSE_TERMINAL_INVALID',
  );

  const unknownField = Buffer.from(
    complete
      .toString('utf8')
      .replace(
        'data: {"type":"message_stop"}',
        'data: {"type":"message_stop","unvalidated_extra":"must-reject"}',
      ),
  );
  assert.throws(
    () =>
      validateClaudeProviderSse(unknownField, {
        expectedOutputSha256: sha256(OUTPUT_TEXT),
        modelId: MODEL_ID,
      }),
    (error) => error?.code === 'CLAUDE_PROVIDER_RESPONSE_SCHEMA_INVALID',
  );
});

test('locks the exact Anthropic protocol headers before upstream exchange', async (context) => {
  let upstreamCalls = 0;
  const relay = await startClaudeProviderRelay({
    childCredential: CHILD_CREDENTIAL,
    expectedOutputSha256: sha256(OUTPUT_TEXT),
    expectedRequest: expectedRequest(),
    exchangeUpstream: async () => {
      upstreamCalls += 1;
      throw new Error('must not run');
    },
    host: '127.0.0.1',
    modelId: MODEL_ID,
    port: 0,
  });
  context.after(() => relay.close());

  const response = await fetch(`http://127.0.0.1:${relay.port}/v1/messages?beta=true`, {
    body: Buffer.from(JSON.stringify(requestFixture())),
    headers: {
      'anthropic-beta': 'unlocked-beta',
      'anthropic-version': 'unlocked-version',
      'content-type': 'application/json',
      'x-api-key': CHILD_CREDENTIAL,
    },
    method: 'POST',
  });
  const receipt = await relay.receipt;

  assert.equal(response.status, 502);
  assert.equal(upstreamCalls, 0);
  assert.equal(receipt.code, 'CLAUDE_PROVIDER_PROTOCOL_INVALID');
});

test('settles a sanitized blocked receipt when closed before an accepted request', async () => {
  const relay = await startClaudeProviderRelay({
    childCredential: CHILD_CREDENTIAL,
    expectedOutputSha256: sha256(OUTPUT_TEXT),
    expectedRequest: expectedRequest(),
    exchangeUpstream: async () => {
      throw new Error('must not run');
    },
    host: '127.0.0.1',
    modelId: MODEL_ID,
    port: 0,
  });

  await relay.close();
  const receipt = await Promise.race([
    relay.receipt,
    new Promise((resolve) => setTimeout(() => resolve('timed-out'), 50)),
  ]);

  assert.notEqual(receipt, 'timed-out');
  assert.equal(receipt.status, 'blocked');
  assert.equal(receipt.code, 'CLAUDE_PROVIDER_RELAY_CLOSED_BEFORE_RECEIPT');
  assert.equal(receipt.eligibleForAgentRuntime, false);
  assert.deepEqual(receipt.authorityGranted, []);
});

test('times out a stalled authenticated request body without calling upstream', async (context) => {
  let upstreamCalls = 0;
  const relay = await startClaudeProviderRelay({
    childCredential: CHILD_CREDENTIAL,
    expectedOutputSha256: sha256(OUTPUT_TEXT),
    expectedRequest: expectedRequest(),
    exchangeUpstream: async () => {
      upstreamCalls += 1;
      throw new Error('must not run');
    },
    host: '127.0.0.1',
    modelId: MODEL_ID,
    port: 0,
    requestTimeoutMs: 25,
  });
  context.after(() => relay.close());

  const request = http.request({
    host: '127.0.0.1',
    port: relay.port,
    path: '/v1/messages?beta=true',
    method: 'POST',
    headers: {
      'anthropic-beta': ANTHROPIC_BETA,
      'anthropic-version': ANTHROPIC_VERSION,
      'content-type': 'application/json',
      'x-api-key': CHILD_CREDENTIAL,
    },
  });
  request.on('error', () => {});
  request.write('{"model":');

  const receipt = await Promise.race([
    relay.receipt,
    new Promise((resolve) => setTimeout(() => resolve('timed-out'), 150)),
  ]);
  request.destroy();

  assert.notEqual(receipt, 'timed-out');
  assert.equal(receipt.status, 'blocked');
  assert.equal(receipt.code, 'CLAUDE_PROVIDER_REQUEST_TIMEOUT');
  assert.equal(upstreamCalls, 0);
});

test('rejects an oversized authenticated request immediately without calling upstream', async (context) => {
  let upstreamCalls = 0;
  const relay = await startClaudeProviderRelay({
    childCredential: CHILD_CREDENTIAL,
    expectedOutputSha256: sha256(OUTPUT_TEXT),
    expectedRequest: expectedRequest(),
    exchangeUpstream: async () => {
      upstreamCalls += 1;
      throw new Error('must not run');
    },
    host: '127.0.0.1',
    modelId: MODEL_ID,
    port: 0,
  });
  context.after(() => relay.close());

  await fetch(`http://127.0.0.1:${relay.port}/v1/messages?beta=true`, {
    body: Buffer.alloc(1_048_577, 97),
    headers: {
      'anthropic-beta': ANTHROPIC_BETA,
      'anthropic-version': ANTHROPIC_VERSION,
      'content-type': 'application/json',
      'x-api-key': CHILD_CREDENTIAL,
    },
    method: 'POST',
  }).catch(() => undefined);
  const receipt = await relay.receipt;

  assert.equal(receipt.status, 'blocked');
  assert.equal(receipt.code, 'CLAUDE_PROVIDER_REQUEST_TOO_LARGE');
  assert.equal(upstreamCalls, 0);
});
