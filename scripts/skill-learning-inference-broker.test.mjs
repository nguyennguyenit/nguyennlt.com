import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import test from 'node:test';

import {
  InferenceBrokerError,
  runOfflineBrokerExchange,
  transformBrokerRequest,
  validateBrokerResponse,
} from './skill-learning-inference-broker.mjs';

const SHA = 'a'.repeat(64);
const IMAGE_DIGEST = `sha256:${'b'.repeat(64)}`;

function sha256(bytes) {
  return createHash('sha256').update(bytes).digest('hex');
}

function identity() {
  return {
    runtimeVersion: 'codex-cli 0.149.0',
    runtimeBinarySha256: SHA,
    containerImageDigest: IMAGE_DIGEST,
    modelId: 'skill-learning-canary-20260828',
    executionConfigSha256: 'c'.repeat(64),
  };
}

function freshRequest(overrides = {}) {
  return {
    model: 'skill-learning-canary-20260828',
    input: [
      {
        type: 'message',
        id: 'developer-message',
        role: 'developer',
        content: [
          { type: 'input_text', text: 'bounded system instruction' },
          { type: 'input_text', text: 'bounded developer context' },
        ],
      },
      {
        type: 'message',
        id: 'user-context-message',
        role: 'user',
        content: [
          { type: 'input_text', text: 'offline canary context' },
          { type: 'input_text', text: 'offline canary constraints' },
        ],
      },
      {
        type: 'message',
        id: 'user-message',
        role: 'user',
        content: [{ type: 'input_text', text: 'offline canary request' }],
      },
    ],
    instructions: 'retain this exact instruction',
    include: ['reasoning.encrypted_content'],
    prompt_cache_key: 'offline-cache-key',
    reasoning: { summary: 'auto' },
    client_metadata: {
      root_turn_id: 'root-turn',
      session_id: 'session',
      thread_id: 'thread',
      turn_id: 'turn',
      'x-codex-installation-id': 'installation',
      'x-codex-turn-metadata': 'metadata',
      'x-codex-window-id': 'window',
    },
    stream: true,
    store: false,
    tools: [
      { type: 'function', name: 'private-tool-one' },
      { type: 'web_search', name: 'private-tool-two' },
    ],
    tool_choice: 'auto',
    parallel_tool_calls: true,
    ...overrides,
  };
}

function requestBytes(overrides = {}) {
  return Buffer.from(JSON.stringify(freshRequest(overrides)));
}

function safeJsonResponse() {
  return Buffer.from(
    JSON.stringify({
      id: 'response-offline',
      status: 'completed',
      output: [
        {
          type: 'message',
          role: 'assistant',
          content: [{ type: 'output_text', text: 'OFFLINE_CANARY_OK' }],
        },
      ],
    }),
  );
}

function safeSseResponse() {
  return Buffer.from(
    [
      'event: response.created',
      'data: {"type":"response.created","response":{"id":"response-offline"}}',
      '',
      'event: response.output_item.done',
      'data: {"type":"response.output_item.done","item":{"type":"message","role":"assistant","content":[{"type":"output_text","text":"OFFLINE_CANARY_OK"}]}}',
      '',
      'event: response.completed',
      'data: {"type":"response.completed","response":{"id":"response-offline","status":"completed"}}',
      '',
      '',
    ].join('\n'),
  );
}

test('transforms only the locked fresh-request profile and binds exact pre/post bytes', () => {
  const preBytes = requestBytes();
  const result = transformBrokerRequest(preBytes, identity());
  const post = JSON.parse(result.bytes.toString('utf8'));

  assert.equal(Object.hasOwn(post, 'tools'), false);
  assert.equal(Object.hasOwn(post, 'tool_choice'), false);
  assert.equal(Object.hasOwn(post, 'parallel_tool_calls'), false);
  assert.deepEqual(post.input, freshRequest().input);
  assert.equal(post.instructions, freshRequest().instructions);
  assert.equal(result.receipt.preRequest.sha256, sha256(preBytes));
  assert.equal(result.receipt.postRequest.sha256, sha256(result.bytes));
  assert.equal(result.receipt.removed.catalogArrayCount, 1);
  assert.equal(result.receipt.removed.catalogEntryCount, 2);
  assert.equal(result.receipt.removed.controlFieldCount, 2);
  assert.equal(result.receipt.retainedTreeEqual, true);
  assert.equal(
    result.receipt.postQualificationCode,
    'EMPTY_TOOL_CATALOG_REQUIRES_ADDITIONAL_ATTESTATION',
  );
  assert.equal(result.receipt.status, 'incomplete');
  assert.equal(result.receipt.eligibleForAgentRuntime, false);
  assert.deepEqual(result.receipt.authorityGranted, []);
  assert.doesNotMatch(JSON.stringify(result.receipt), /private-tool|bounded system|offline canary/);
});

test('request transformation is deterministic for identical bytes and identity', () => {
  const bytes = requestBytes();
  assert.deepEqual(
    transformBrokerRequest(bytes, identity()),
    transformBrokerRequest(bytes, identity()),
  );
});

test('rejects requests outside the exact transformable profile', () => {
  const cases = [
    [requestBytes({ tools: [] }), 'BROKER_REQUEST_NOT_TRANSFORMABLE'],
    [
      requestBytes({
        input: [{ type: 'message', role: 'user', content: [], tools: [{ type: 'function' }] }],
      }),
      'BROKER_CATALOG_PATH_UNSUPPORTED',
    ],
    [requestBytes({ tool_choice: 'required' }), 'BROKER_TOOL_CONTROL_UNSUPPORTED'],
    [requestBytes({ parallel_tool_calls: false }), 'BROKER_TOOL_CONTROL_UNSUPPORTED'],
    [requestBytes({ previous_response_id: 'response-prior' }), 'BROKER_CONTINUATION_FORBIDDEN'],
    [requestBytes({ conversation: 'conversation-prior' }), 'BROKER_CONTINUATION_FORBIDDEN'],
    [
      requestBytes({
        input: [{ type: 'function_call_output', call_id: 'call-private', output: 'done' }],
      }),
      'BROKER_INPUT_PROFILE_UNSUPPORTED',
    ],
    [requestBytes({ capability_catalog: [] }), 'BROKER_REQUEST_PREQUALIFICATION_FAILED'],
    [requestBytes({ store: true }), 'BROKER_REQUEST_PROFILE_UNSUPPORTED'],
    [requestBytes({ background: true }), 'BROKER_REQUEST_PROFILE_UNSUPPORTED'],
    [
      requestBytes({ text: { type: 'function_call_output' } }),
      'BROKER_REQUEST_PROFILE_UNSUPPORTED',
    ],
    [requestBytes({ instructions: { type: 'shell_call' } }), 'BROKER_REQUEST_PROFILE_UNSUPPORTED'],
    [requestBytes({ input: [freshRequest().input[2]] }), 'BROKER_INPUT_PROFILE_UNSUPPORTED'],
    [requestBytes({ input: [freshRequest().input[0]] }), 'BROKER_INPUT_PROFILE_UNSUPPORTED'],
    [
      requestBytes({
        input: [freshRequest().input[1], freshRequest().input[0], freshRequest().input[2]],
      }),
      'BROKER_INPUT_PROFILE_UNSUPPORTED',
    ],
    [
      requestBytes({
        input: [
          freshRequest().input[0],
          freshRequest().input[1],
          {
            ...freshRequest().input[2],
            content: [{ type: 'input_text', text: '' }],
          },
        ],
      }),
      'BROKER_INPUT_PROFILE_UNSUPPORTED',
    ],
    [
      requestBytes({
        input: [{ ...freshRequest().input[0], id: 42 }, freshRequest().input[1]],
      }),
      'BROKER_INPUT_PROFILE_UNSUPPORTED',
    ],
    [
      requestBytes({ include: ['reasoning.encrypted_content', 'other'] }),
      'BROKER_REQUEST_PROFILE_UNSUPPORTED',
    ],
    [
      requestBytes({ reasoning: { summary: 'auto', extra: true } }),
      'BROKER_REQUEST_PROFILE_UNSUPPORTED',
    ],
    [
      requestBytes({
        client_metadata: { ...freshRequest().client_metadata, unexpected: 'value' },
      }),
      'BROKER_REQUEST_PROFILE_UNSUPPORTED',
    ],
    [Buffer.from('{'), 'BROKER_REQUEST_PREQUALIFICATION_FAILED'],
  ];

  for (const [bytes, code] of cases) {
    assert.throws(
      () => transformBrokerRequest(bytes, identity()),
      (error) => error instanceof InferenceBrokerError && error.code === code,
    );
  }
});

test('accepts bounded completed JSON and SSE responses without changing bytes', () => {
  for (const [bytes, contentType, expectedEvents] of [
    [safeJsonResponse(), 'application/json', 1],
    [safeSseResponse(), 'text/event-stream', 3],
  ]) {
    const result = validateBrokerResponse(bytes, { contentType });
    assert.deepEqual(result.bytes, bytes);
    assert.equal(result.receipt.response.sha256, sha256(bytes));
    assert.equal(result.receipt.allowedEventCount, expectedEvents);
    assert.equal(result.receipt.responseFirewallVerdict, 'pass');
    assert.equal(result.receipt.status, 'incomplete');
    assert.equal(result.receipt.eligibleForAgentRuntime, false);
    assert.deepEqual(result.receipt.authorityGranted, []);
    assert.doesNotMatch(JSON.stringify(result.receipt), /OFFLINE_CANARY_OK|response-offline/);
  }
});

test('rejects callable, ambiguous, unknown, malformed, or incomplete responses', () => {
  const cases = [
    [
      Buffer.from(
        JSON.stringify({
          id: 'response-offline',
          status: 'completed',
          output: [{ type: 'function_call', name: 'forbidden-call', arguments: '{}' }],
        }),
      ),
      'application/json',
      'BROKER_RESPONSE_CALLABLE_OUTPUT',
    ],
    [
      Buffer.from(
        JSON.stringify({
          status: 'completed',
          output: [
            {
              type: 'message',
              role: 'assistant',
              content: [{ type: 'output_text', text: 'safe' }],
            },
          ],
          metadata: { capability_catalog: [] },
        }),
      ),
      'application/json',
      'BROKER_RESPONSE_SCHEMA_UNRECOGNIZED',
    ],
    [
      Buffer.from(
        JSON.stringify({
          id: 'response-offline',
          status: 'completed',
          output: [
            {
              type: 'message',
              role: 'assistant',
              content: [{ type: 'output_text', text: 'safe' }],
              action: { type: 'shell_call', command: 'id' },
            },
          ],
        }),
      ),
      'application/json',
      'BROKER_RESPONSE_SCHEMA_UNRECOGNIZED',
    ],
    [
      Buffer.from(
        JSON.stringify({
          id: 'response-offline',
          status: 'completed',
          output: [
            {
              type: 'message',
              role: 'assistant',
              content: [
                { type: 'output_text', text: 'safe', hidden: { type: 'file_search_call' } },
              ],
            },
          ],
        }),
      ),
      'application/json',
      'BROKER_RESPONSE_SCHEMA_UNRECOGNIZED',
    ],
    [
      Buffer.from(
        'event: response.function_call_arguments.delta\ndata: {"type":"response.function_call_arguments.delta","delta":"{}"}\n\n',
      ),
      'text/event-stream',
      'BROKER_RESPONSE_CALLABLE_OUTPUT',
    ],
    [
      Buffer.from(
        'event: response.output_item.done\ndata: {"type":"response.output_item.done","item":{"type":"custom_tool_call"}}\n\nevent: response.completed\ndata: {"type":"response.completed","response":{"status":"completed"}}\n\n',
      ),
      'text/event-stream',
      'BROKER_RESPONSE_CALLABLE_OUTPUT',
    ],
    [
      Buffer.from(
        'event: response.future.delta\ndata: {"type":"response.future.delta","delta":"safe"}\n\nevent: response.completed\ndata: {"type":"response.completed","response":{"status":"completed"}}\n\n',
      ),
      'text/event-stream',
      'BROKER_RESPONSE_EVENT_UNSUPPORTED',
    ],
    [
      Buffer.from(
        'event: response.created\ndata: {"type":"response.created","type":"response.completed"}\n\n',
      ),
      'text/event-stream',
      'BROKER_RESPONSE_JSON_AMBIGUOUS',
    ],
    [
      Buffer.from('event: response.created\ndata: {"type":"response.created","response":{}}\n\n'),
      'text/event-stream',
      'BROKER_RESPONSE_TERMINAL_MISSING',
    ],
    [
      Buffer.from(
        'event: response.created\ndata: {"type":"response.created","response":{"id":"response-offline"}}\n\nevent: response.completed\ndata: {"type":"response.completed","response":{"id":"response-offline"}}\n\n',
      ),
      'text/event-stream',
      'BROKER_RESPONSE_TERMINAL_MISSING',
    ],
    [
      Buffer.from(
        'event: response.created\ndata: {"type":"response.created","response":{"id":"response-offline"}}\n\nevent: response.completed\ndata: {"type":"response.completed","response":{"id":"response-offline","status":"completed"}}\n\n',
      ),
      'text/event-stream',
      'BROKER_RESPONSE_SEQUENCE_INVALID',
    ],
    [
      Buffer.from(
        'event: response.created\ndata: {"type":"response.created","response":{"id":"response-a"}}\n\nevent: response.output_item.done\ndata: {"type":"response.output_item.done","item":{"type":"message","role":"assistant","content":[{"type":"output_text","text":"safe"}]}}\n\nevent: response.completed\ndata: {"type":"response.completed","response":{"id":"response-b","status":"completed"}}\n\n',
      ),
      'text/event-stream',
      'BROKER_RESPONSE_ID_MISMATCH',
    ],
    [
      Buffer.from(
        'event: response.created\ndata: {"type":"response.created","response":{"id":"response-offline"}}\n\nevent: response.created\ndata: {"type":"response.created","response":{"id":"response-offline"}}\n\nevent: response.output_item.done\ndata: {"type":"response.output_item.done","item":{"type":"message","role":"assistant","content":[{"type":"output_text","text":"safe"}]}}\n\nevent: response.completed\ndata: {"type":"response.completed","response":{"id":"response-offline","status":"completed"}}\n\n',
      ),
      'text/event-stream',
      'BROKER_RESPONSE_SEQUENCE_INVALID',
    ],
    [
      Buffer.from(
        'event: response.created\ndata: {"type":"response.created","response":{"id":"response-offline","unexpected":true}}\n\nevent: response.completed\ndata: {"type":"response.completed","response":{"id":"response-offline","status":"completed"}}\n\n',
      ),
      'text/event-stream',
      'BROKER_RESPONSE_SCHEMA_UNRECOGNIZED',
    ],
    [Buffer.from('{'), 'application/json', 'BROKER_RESPONSE_JSON_INVALID'],
    [safeJsonResponse(), 'text/plain', 'BROKER_RESPONSE_CONTENT_TYPE_UNSUPPORTED'],
  ];

  for (const [bytes, contentType, code] of cases) {
    assert.throws(
      () => validateBrokerResponse(bytes, { contentType }),
      (error) => error instanceof InferenceBrokerError && error.code === code,
    );
  }

  assert.throws(
    () =>
      validateBrokerResponse(safeJsonResponse().toString('utf8'), {
        contentType: 'application/json',
      }),
    (error) =>
      error instanceof InferenceBrokerError && error.code === 'BROKER_RESPONSE_BYTES_INVALID',
  );
});

test('offline exchange sends one post-hash buffer and delivers only a fully validated response', async () => {
  let upstreamBytes;
  let deliveredBytes;
  const result = await runOfflineBrokerExchange({
    requestBytes: requestBytes(),
    identity: identity(),
    sendUpstream: async (bytes) => {
      upstreamBytes = Buffer.from(bytes);
      return {
        observedRequestSha256: sha256(upstreamBytes),
        statusCode: 200,
        contentType: 'text/event-stream',
        responseBytes: safeSseResponse(),
      };
    },
    deliverToAgent: async (bytes) => {
      deliveredBytes = Buffer.from(bytes);
      return { observedResponseSha256: sha256(deliveredBytes) };
    },
  });

  assert.equal(sha256(upstreamBytes), result.request.receipt.postRequest.sha256);
  assert.deepEqual(deliveredBytes, safeSseResponse());
  assert.equal(result.receipt.status, 'incomplete');
  assert.equal(result.receipt.responseDeliveredAfterValidation, true);
  assert.equal(result.receipt.eligibleForAgentRuntime, false);
  assert.deepEqual(result.receipt.authorityGranted, []);
});

test('offline exchange delivers zero response bytes on upstream or firewall rejection', async () => {
  for (const sendUpstream of [
    async (bytes) => ({
      observedRequestSha256: sha256(bytes),
      statusCode: 200,
      contentType: 'application/json',
      responseBytes: Buffer.from(
        JSON.stringify({ status: 'completed', output: [{ type: 'mcp_call' }] }),
      ),
    }),
    async (bytes) => ({
      observedRequestSha256: sha256(bytes),
      statusCode: 503,
      contentType: 'application/json',
      responseBytes: Buffer.from('{}'),
    }),
    async (bytes) => {
      bytes[0] = bytes[0] === 0x7b ? 0x5b : 0x7b;
      return {
        observedRequestSha256: sha256(bytes),
        statusCode: 200,
        contentType: 'text/event-stream',
        responseBytes: safeSseResponse(),
      };
    },
  ]) {
    let deliveries = 0;
    await assert.rejects(
      () =>
        runOfflineBrokerExchange({
          requestBytes: requestBytes(),
          identity: identity(),
          sendUpstream,
          deliverToAgent: async () => {
            deliveries += 1;
          },
        }),
      (error) => error instanceof InferenceBrokerError,
    );
    assert.equal(deliveries, 0);
  }
});

test('offline exchange requires callback-observed hashes for consumed and delivered bytes', async () => {
  let deliveries = 0;
  await assert.rejects(
    () =>
      runOfflineBrokerExchange({
        requestBytes: requestBytes(),
        identity: identity(),
        sendUpstream: async (bytes) => {
          const consumed = Buffer.from(bytes);
          const original = Buffer.from(bytes);
          bytes[0] ^= 1;
          original.copy(bytes);
          return {
            observedRequestSha256:
              sha256(consumed) === sha256(bytes) ? '0'.repeat(64) : sha256(consumed),
            statusCode: 200,
            contentType: 'text/event-stream',
            responseBytes: safeSseResponse(),
          };
        },
        deliverToAgent: async () => {
          deliveries += 1;
          return { observedResponseSha256: sha256(safeSseResponse()) };
        },
      }),
    (error) =>
      error instanceof InferenceBrokerError &&
      error.code === 'BROKER_UPSTREAM_REQUEST_HASH_MISMATCH',
  );
  assert.equal(deliveries, 0);

  await assert.rejects(
    () =>
      runOfflineBrokerExchange({
        requestBytes: requestBytes(),
        identity: identity(),
        sendUpstream: async (bytes) => ({
          observedRequestSha256: sha256(bytes),
          statusCode: 200,
          contentType: 'text/event-stream',
          responseBytes: safeSseResponse(),
        }),
        deliverToAgent: async () => ({ observedResponseSha256: '0'.repeat(64) }),
      }),
    (error) =>
      error instanceof InferenceBrokerError && error.code === 'BROKER_AGENT_RESPONSE_HASH_MISMATCH',
  );

  let sinkAttempts = 0;
  await assert.rejects(
    () =>
      runOfflineBrokerExchange({
        requestBytes: requestBytes(),
        identity: identity(),
        sendUpstream: async (bytes) => ({
          observedRequestSha256: sha256(bytes),
          statusCode: 200,
          contentType: 'application/json',
          responseBytes: safeJsonResponse(),
        }),
        deliverToAgent: async (bytes) => {
          sinkAttempts += 1;
          bytes[0] ^= 1;
          return { observedResponseSha256: sha256(bytes) };
        },
      }),
    (error) =>
      error instanceof InferenceBrokerError && error.code === 'BROKER_AGENT_RESPONSE_HASH_MISMATCH',
  );
  assert.equal(sinkAttempts, 1);
});

test('offline exchange sanitizes malformed upstream getters', async () => {
  const secret = 'secret-absolute-path';
  for (const key of ['observedRequestSha256', 'statusCode', 'contentType', 'responseBytes']) {
    await assert.rejects(
      () =>
        runOfflineBrokerExchange({
          requestBytes: requestBytes(),
          identity: identity(),
          sendUpstream: async (bytes) => {
            const upstream = { observedRequestSha256: sha256(bytes) };
            Object.defineProperty(upstream, key, {
              get() {
                throw new Error(secret);
              },
            });
            return upstream;
          },
          deliverToAgent: async () => ({ observedResponseSha256: '0'.repeat(64) }),
        }),
      (error) =>
        error instanceof InferenceBrokerError &&
        error.code === 'BROKER_UPSTREAM_RESPONSE_INVALID' &&
        !error.message.includes(secret),
    );
  }

  await assert.rejects(
    () =>
      runOfflineBrokerExchange({
        requestBytes: requestBytes(),
        identity: identity(),
        sendUpstream: async (bytes) => ({
          observedRequestSha256: sha256(bytes),
          statusCode: 200,
          contentType: 'text/event-stream',
          responseBytes: safeSseResponse(),
        }),
        deliverToAgent: async () => {
          const delivery = {};
          Object.defineProperty(delivery, 'observedResponseSha256', {
            get() {
              throw new Error(secret);
            },
          });
          return delivery;
        },
      }),
    (error) =>
      error instanceof InferenceBrokerError &&
      error.code === 'BROKER_AGENT_DELIVERY_INVALID' &&
      !error.message.includes(secret),
  );
});

test('exported broker entrypoints sanitize malformed option getters', async () => {
  const secret = 'SYNTHETIC_SECRET at /private/auth';
  const responseOptions = {};
  Object.defineProperty(responseOptions, 'contentType', {
    enumerable: true,
    get() {
      throw new Error(secret);
    },
  });
  assert.throws(
    () => validateBrokerResponse(safeJsonResponse(), responseOptions),
    (error) =>
      error instanceof InferenceBrokerError &&
      error.code === 'BROKER_RESPONSE_OPTIONS_INVALID' &&
      !error.message.includes(secret),
  );
  assert.throws(
    () => validateBrokerResponse(safeJsonResponse()),
    (error) =>
      error instanceof InferenceBrokerError && error.code === 'BROKER_RESPONSE_OPTIONS_INVALID',
  );

  const exchangeOptions = {
    requestBytes: requestBytes(),
    identity: identity(),
    deliverToAgent: async () => ({ observedResponseSha256: '0'.repeat(64) }),
  };
  Object.defineProperty(exchangeOptions, 'sendUpstream', {
    enumerable: true,
    get() {
      throw new Error(secret);
    },
  });
  await assert.rejects(
    () => runOfflineBrokerExchange(exchangeOptions),
    (error) =>
      error instanceof InferenceBrokerError &&
      error.code === 'BROKER_EXCHANGE_OPTIONS_INVALID' &&
      !error.message.includes(secret),
  );
});
