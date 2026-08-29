import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import net from 'node:net';
import test from 'node:test';

import { startClaudeOfflineBroker } from './lib/skill-learning-claude-offline-broker.mjs';

const MODEL_ID = 'claude-sonnet-5';
const CREDENTIAL = 'qualification-fake-token';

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

async function startBroker(context) {
  const broker = await startClaudeOfflineBroker({
    host: '127.0.0.1',
    port: 0,
    expectedCredential: CREDENTIAL,
    expectedRequest: expectedRequest(),
    modelId: MODEL_ID,
    outputText: 'FAKE_BROKER_OK',
  });
  context.after(() => broker.close());
  return broker;
}

function endpoint(broker, path = '/v1/messages?beta=true') {
  return `http://127.0.0.1:${broker.port}${path}`;
}

function headers(overrides = {}) {
  return {
    'anthropic-version': '2023-06-01',
    'content-type': 'application/json',
    'x-api-key': CREDENTIAL,
    ...overrides,
  };
}

test('serves one strict fake inference exchange and returns sanitized receipts', async (context) => {
  const broker = await startBroker(context);

  const hello = await fetch(endpoint(broker, '/api/hello'), { method: 'HEAD' });
  assert.equal(hello.status, 404);

  const response = await fetch(endpoint(broker), {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify(requestFixture()),
  });
  const body = await response.text();
  const receipt = await broker.receipt;

  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /^text\/event-stream/);
  assert.match(body, /FAKE_BROKER_OK/);
  assert.equal(receipt.status, 'incomplete');
  assert.equal(receipt.request.modelId, MODEL_ID);
  assert.equal(receipt.route.credentialRetained, false);
  assert.deepEqual(receipt.authorityGranted, []);
  assert.doesNotMatch(JSON.stringify(receipt), /eval packet|qualification-session|fake-token/);

  const replay = await fetch(endpoint(broker), {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify(requestFixture()),
  });
  assert.equal(replay.status, 409);
});

test('observes one sanitized envelope for a separately launched strict replay', async (context) => {
  const broker = await startClaudeOfflineBroker({
    host: '127.0.0.1',
    port: 0,
    expectedCredential: CREDENTIAL,
    envelopePolicy: {
      modelId: MODEL_ID,
      maxTokens: 64_000,
      effort: 'low',
      thinkingType: 'adaptive',
    },
    modelId: MODEL_ID,
    outputText: 'FAKE_BROKER_OK',
  });
  context.after(() => broker.close());

  const response = await fetch(endpoint(broker), {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify(requestFixture()),
  });
  const receipt = await broker.receipt;

  assert.equal(response.status, 200);
  assert.deepEqual(receipt.observation.expected, expectedRequest());
  assert.equal(receipt.request, undefined);
  assert.deepEqual(receipt.authorityGranted, []);
  assert.doesNotMatch(JSON.stringify(receipt), /eval packet|qualification-session|fake-token/);
});

test('fails closed on invalid request bytes without echoing prompt or credential', async (context) => {
  const broker = await startBroker(context);
  const invalid = requestFixture({ tools: [{ name: 'Read' }] });

  const response = await fetch(endpoint(broker), {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify(invalid),
  });
  const body = await response.text();
  const receipt = await broker.receipt;

  assert.equal(response.status, 422);
  assert.equal(receipt.status, 'blocked');
  assert.equal(receipt.code, 'CLAUDE_TOOL_CATALOG_NONEMPTY');
  assert.deepEqual(receipt.authorityGranted, []);
  assert.doesNotMatch(body, /Read|eval packet|fake-token/);
  assert.doesNotMatch(JSON.stringify(receipt), /Read|eval packet|fake-token/);
});

test('fails closed on oversized body, wrong route, or wrong one-use credential', async (context) => {
  const broker = await startBroker(context);

  const wrongRoute = await fetch(endpoint(broker, '/v1/complete'), {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify(requestFixture()),
  });
  assert.equal(wrongRoute.status, 404);

  const wrongCredential = await fetch(endpoint(broker), {
    method: 'POST',
    headers: headers({ 'x-api-key': 'qualification-wrong-token' }),
    body: JSON.stringify(requestFixture()),
  });
  assert.equal(wrongCredential.status, 401);

  const oversized = await fetch(endpoint(broker), {
    method: 'POST',
    headers: headers(),
    body: Buffer.alloc(1_048_577, 97),
  });
  assert.equal(oversized.status, 413);
  const receipt = await broker.receipt;
  assert.equal(receipt.status, 'blocked');
  assert.equal(receipt.code, 'CLAUDE_BROKER_REQUEST_TOO_LARGE');
});

test('refuses non-loopback listener bindings before opening a socket', async () => {
  await assert.rejects(
    () =>
      startClaudeOfflineBroker({
        host: '0.0.0.0',
        port: 0,
        expectedCredential: CREDENTIAL,
        expectedRequest: expectedRequest(),
        modelId: MODEL_ID,
        outputText: 'FAKE_BROKER_OK',
      }),
    (error) => error?.code === 'CLAUDE_BROKER_OPTIONS_INVALID',
  );
});

test('closes boundedly when an authenticated request body stalls', async () => {
  const broker = await startClaudeOfflineBroker({
    host: '127.0.0.1',
    port: 0,
    expectedCredential: CREDENTIAL,
    expectedRequest: expectedRequest(),
    modelId: MODEL_ID,
    outputText: 'FAKE_BROKER_OK',
  });
  const socket = net.createConnection({ host: '127.0.0.1', port: broker.port });
  let closePromise;
  try {
    await new Promise((resolve, reject) => {
      socket.once('connect', resolve);
      socket.once('error', reject);
    });
    socket.write(
      [
        'POST /v1/messages?beta=true HTTP/1.1',
        'Host: 127.0.0.1',
        `X-Api-Key: ${CREDENTIAL}`,
        'Content-Type: application/json',
        'Content-Length: 1000',
        '',
        '{',
      ].join('\r\n'),
    );
    await new Promise((resolve) => setTimeout(resolve, 25));
    closePromise = broker.close();
    const closed = await Promise.race([
      closePromise.then(() => true),
      new Promise((resolve) => setTimeout(() => resolve(false), 250)),
    ]);
    assert.equal(closed, true);
  } finally {
    socket.destroy();
    await closePromise?.catch(() => {});
    await broker.close();
  }
});
