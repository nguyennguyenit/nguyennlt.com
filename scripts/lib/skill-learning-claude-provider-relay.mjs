import { createHash } from 'node:crypto';
import http from 'node:http';
import https from 'node:https';

import {
  ClaudeRuntimeQualificationError,
  qualifyClaudeBrokerRequest,
  qualifyClaudeRequestEnvelope,
} from './skill-learning-claude-runtime.mjs';
import { inspectJsonDuplicateKeys } from '../skill-learning-runtime-qualification.mjs';

const MAX_REQUEST_BYTES = 1_048_576;
const MAX_RESPONSE_BYTES = 4_194_304;
const DEFAULT_TIMEOUT_MS = 120_000;
const DEFAULT_REQUEST_TIMEOUT_MS = 10_000;
const ANTHROPIC_VERSION = '2023-06-01';
const ANTHROPIC_BETA = 'context-management-2025-06-27';
const SHA256_PATTERN = /^[a-f0-9]{64}$/;
const MODEL_ID_PATTERN = /^claude-[a-z0-9-]{3,80}$/;

export class ClaudeProviderRelayError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'ClaudeProviderRelayError';
    this.code = code;
  }
}

function fail(code, message) {
  throw new ClaudeProviderRelayError(code, message);
}

function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

function isRecord(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function hasExactKeys(value, keys) {
  return isRecord(value) && Object.keys(value).sort().join('\0') === [...keys].sort().join('\0');
}

function assertSafeAbsolutePath(value, code) {
  if (typeof value !== 'string' || !value.startsWith('/') || value.includes('\0')) {
    fail(code, 'provider relay path policy is invalid');
  }
}

function assertLoopbackBaseUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    fail('CLAUDE_PROVIDER_BASE_URL_INVALID', 'provider relay base URL is invalid');
  }
  if (
    url.protocol !== 'http:' ||
    url.hostname !== '127.0.0.1' ||
    url.username !== '' ||
    url.password !== '' ||
    url.pathname !== '/' ||
    url.search !== '' ||
    url.hash !== '' ||
    !Number.isInteger(Number(url.port)) ||
    Number(url.port) < 1 ||
    Number(url.port) > 65_535
  ) {
    fail('CLAUDE_PROVIDER_BASE_URL_INVALID', 'provider relay base URL is not exact loopback');
  }
}

export function buildClaudeBareProviderEnvironment({ baseUrl, childCredential, workingDirectory }) {
  assertLoopbackBaseUrl(baseUrl);
  assertSafeAbsolutePath(workingDirectory, 'CLAUDE_PROVIDER_WORKING_DIRECTORY_INVALID');
  if (
    typeof childCredential !== 'string' ||
    childCredential.length < 24 ||
    childCredential.length > 256 ||
    /[\0\r\n]/.test(childCredential)
  ) {
    fail('CLAUDE_PROVIDER_CHILD_CREDENTIAL_INVALID', 'provider relay child credential is invalid');
  }
  return {
    ANTHROPIC_API_KEY: childCredential,
    ANTHROPIC_BASE_URL: baseUrl,
    CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: '1',
    DISABLE_AUTOUPDATER: '1',
    DISABLE_ERROR_REPORTING: '1',
    DISABLE_PROMPT_CACHING: '1',
    DISABLE_TELEMETRY: '1',
    HOME: workingDirectory,
    LANG: 'C.UTF-8',
    PATH: '/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin',
    TMPDIR: workingDirectory,
  };
}

function boundedResponse(response, maxBytes) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let byteLength = 0;
    let settled = false;
    const finish = (callback, value) => {
      if (settled) return;
      settled = true;
      callback(value);
    };
    response.on('data', (chunk) => {
      byteLength += chunk.byteLength;
      if (byteLength > maxBytes) {
        response.destroy();
        finish(
          reject,
          new ClaudeProviderRelayError(
            'CLAUDE_PROVIDER_RESPONSE_TOO_LARGE',
            'provider response exceeded the bounded policy',
          ),
        );
        return;
      }
      chunks.push(Buffer.from(chunk));
    });
    response.once('end', () => finish(resolve, Buffer.concat(chunks)));
    response.once('error', () =>
      finish(
        reject,
        new ClaudeProviderRelayError(
          'CLAUDE_PROVIDER_RESPONSE_READ_FAILED',
          'provider response could not be read',
        ),
      ),
    );
  });
}

function credentialBytes(value) {
  if (!(value instanceof Uint8Array)) {
    fail(
      'CLAUDE_PROVIDER_CREDENTIAL_INVALID',
      'provider credential resolver returned invalid bytes',
    );
  }
  const bytes = Buffer.isBuffer(value)
    ? value
    : Buffer.from(value.buffer, value.byteOffset, value.byteLength);
  if (bytes.byteLength < 20 || bytes.byteLength > 4_096) {
    bytes.fill(0);
    fail(
      'CLAUDE_PROVIDER_CREDENTIAL_INVALID',
      'provider credential resolver returned invalid bytes',
    );
  }
  const text = bytes.toString('utf8');
  if (Buffer.byteLength(text) !== bytes.byteLength || /[\0\r\n]/.test(text)) {
    bytes.fill(0);
    fail('CLAUDE_PROVIDER_CREDENTIAL_INVALID', 'provider credential bytes are invalid');
  }
  return { bytes, text };
}

function validateTransportExchangeInput(value) {
  if (
    !hasExactKeys(value, ['anthropicBeta', 'anthropicVersion', 'requestBytes']) ||
    !(value.requestBytes instanceof Uint8Array) ||
    value.requestBytes.byteLength === 0 ||
    value.requestBytes.byteLength > MAX_REQUEST_BYTES ||
    value.anthropicVersion !== ANTHROPIC_VERSION ||
    value.anthropicBeta !== ANTHROPIC_BETA
  ) {
    fail('CLAUDE_PROVIDER_PROTOCOL_INVALID', 'provider protocol is not the locked version');
  }
}

export function createAnthropicProviderTransport({
  requestImpl = https.request,
  resolveCredential,
  timeoutMs = DEFAULT_TIMEOUT_MS,
} = {}) {
  if (
    typeof requestImpl !== 'function' ||
    typeof resolveCredential !== 'function' ||
    !Number.isInteger(timeoutMs) ||
    timeoutMs < 1_000 ||
    timeoutMs > 300_000
  ) {
    fail('CLAUDE_PROVIDER_TRANSPORT_OPTIONS_INVALID', 'provider transport options are invalid');
  }
  let consumed = false;
  return Object.freeze({
    async exchange(exchange) {
      if (consumed) {
        fail('CLAUDE_PROVIDER_TRANSPORT_CONSUMED', 'provider transport is one-use');
      }
      consumed = true;
      validateTransportExchangeInput(exchange);
      const requestBytes = Buffer.from(exchange.requestBytes);
      let credential;
      try {
        credential = credentialBytes(await resolveCredential());
        const response = await new Promise((resolve, reject) => {
          let request;
          try {
            request = requestImpl(
              {
                hostname: 'api.anthropic.com',
                port: 443,
                method: 'POST',
                path: '/v1/messages?beta=true',
                rejectUnauthorized: true,
                servername: 'api.anthropic.com',
                headers: {
                  'anthropic-beta': exchange.anthropicBeta,
                  'anthropic-version': exchange.anthropicVersion,
                  'content-length': String(requestBytes.byteLength),
                  'content-type': 'application/json',
                  'x-api-key': credential.text,
                },
              },
              resolve,
            );
          } catch {
            reject(
              new ClaudeProviderRelayError(
                'CLAUDE_PROVIDER_REQUEST_START_FAILED',
                'provider request could not start',
              ),
            );
            return;
          }
          request.once('error', (error) =>
            reject(
              error instanceof ClaudeProviderRelayError
                ? error
                : new ClaudeProviderRelayError(
                    'CLAUDE_PROVIDER_REQUEST_FAILED',
                    'provider request failed',
                  ),
            ),
          );
          request.setTimeout(timeoutMs, () => {
            request.destroy(
              new ClaudeProviderRelayError(
                'CLAUDE_PROVIDER_REQUEST_TIMEOUT',
                'provider request timed out',
              ),
            );
          });
          request.write(requestBytes);
          request.end();
        });
        const certificate = response.socket?.getPeerCertificate?.();
        if (
          response.socket?.authorized !== true ||
          response.socket?.authorizationError != null ||
          !(certificate?.raw instanceof Uint8Array) ||
          certificate.raw.byteLength === 0
        ) {
          response.destroy();
          fail('CLAUDE_PROVIDER_TLS_UNVERIFIED', 'provider TLS identity is unverified');
        }
        if (
          !Number.isInteger(response.statusCode) ||
          response.statusCode < 200 ||
          response.statusCode > 299
        ) {
          response.destroy();
          fail('CLAUDE_PROVIDER_STATUS_REJECTED', 'provider returned a non-success status');
        }
        const contentType = response.headers?.['content-type'];
        if (typeof contentType !== 'string' || !/^text\/event-stream(?:;|$)/i.test(contentType)) {
          response.destroy();
          fail('CLAUDE_PROVIDER_CONTENT_TYPE_INVALID', 'provider response content type is invalid');
        }
        const responseBytes = await boundedResponse(response, MAX_RESPONSE_BYTES);
        if (responseBytes.byteLength === 0) {
          fail('CLAUDE_PROVIDER_RESPONSE_EMPTY', 'provider response is empty');
        }
        return {
          responseBytes,
          receipt: {
            schemaVersion: 1,
            kind: 'skill-learning-claude-provider-transport-receipt',
            status: 'incomplete',
            provider: {
              hostname: 'api.anthropic.com',
              port: 443,
              tlsAuthorized: true,
              certificateSha256: sha256(certificate.raw),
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
          },
        };
      } finally {
        credential?.bytes.fill(0);
      }
    },
  });
}

function parseSseFrames(responseBytes) {
  if (!(responseBytes instanceof Uint8Array) || responseBytes.byteLength === 0) {
    fail('CLAUDE_PROVIDER_RESPONSE_INVALID', 'provider response bytes are invalid');
  }
  if (responseBytes.byteLength > MAX_RESPONSE_BYTES) {
    fail('CLAUDE_PROVIDER_RESPONSE_TOO_LARGE', 'provider response exceeded the bounded policy');
  }
  let text;
  try {
    text = new TextDecoder('utf-8', { fatal: true }).decode(responseBytes);
  } catch {
    fail('CLAUDE_PROVIDER_RESPONSE_UTF8_INVALID', 'provider response is not valid UTF-8');
  }
  const normalized = text.replaceAll('\r\n', '\n');
  if (!normalized.endsWith('\n\n')) {
    fail('CLAUDE_PROVIDER_RESPONSE_TRUNCATED', 'provider response is truncated');
  }
  return normalized
    .split('\n\n')
    .filter(Boolean)
    .map((frame) => {
      let event;
      const data = [];
      for (const line of frame.split('\n')) {
        if (line.startsWith('event:')) {
          if (event !== undefined)
            fail('CLAUDE_PROVIDER_RESPONSE_AMBIGUOUS', 'provider event repeats');
          event = line.slice(6).trim();
        } else if (line.startsWith('data:')) {
          data.push(line.slice(5).trimStart());
        } else {
          fail('CLAUDE_PROVIDER_RESPONSE_FIELD_INVALID', 'provider event field is invalid');
        }
      }
      if (!event || data.length === 0) {
        fail('CLAUDE_PROVIDER_RESPONSE_FRAME_INVALID', 'provider event frame is invalid');
      }
      const jsonText = data.join('\n');
      if (inspectJsonDuplicateKeys(jsonText).duplicateKeyCount > 0) {
        fail('CLAUDE_PROVIDER_RESPONSE_AMBIGUOUS', 'provider response contains duplicate keys');
      }
      let value;
      try {
        value = JSON.parse(jsonText);
      } catch {
        fail('CLAUDE_PROVIDER_RESPONSE_JSON_INVALID', 'provider event data is invalid JSON');
      }
      if (!isRecord(value) || value.type !== event) {
        fail('CLAUDE_PROVIDER_RESPONSE_EVENT_MISMATCH', 'provider event type mismatched');
      }
      return { event, value };
    });
}

function assertNoCallable(value) {
  const pending = [value];
  while (pending.length > 0) {
    const current = pending.pop();
    if (Array.isArray(current)) {
      pending.push(...current);
      continue;
    }
    if (!isRecord(current)) continue;
    if (
      typeof current.type === 'string' &&
      /(?:tool|function|computer|mcp|web_search).*use|(?:tool|function)_call/i.test(current.type)
    ) {
      fail('CLAUDE_PROVIDER_RESPONSE_CALLABLE', 'provider response contains callable content');
    }
    pending.push(...Object.values(current));
  }
}

function assertResponseKeys(value, keys) {
  if (!hasExactKeys(value, keys)) {
    fail('CLAUDE_PROVIDER_RESPONSE_SCHEMA_INVALID', 'provider response schema is not closed');
  }
}

function validateResponseFrameSchema(event, value) {
  if (event === 'ping') {
    assertResponseKeys(value, ['type']);
    return;
  }
  if (event === 'message_start') {
    assertResponseKeys(value, ['message', 'type']);
    assertResponseKeys(value.message, [
      'content',
      'id',
      'model',
      'role',
      'stop_reason',
      'stop_sequence',
      'type',
      'usage',
    ]);
    assertResponseKeys(value.message.usage, ['input_tokens', 'output_tokens']);
    if (
      !Number.isSafeInteger(value.message.usage.input_tokens) ||
      value.message.usage.input_tokens < 0 ||
      !Number.isSafeInteger(value.message.usage.output_tokens) ||
      value.message.usage.output_tokens < 0 ||
      value.message.stop_reason !== null ||
      value.message.stop_sequence !== null
    ) {
      fail('CLAUDE_PROVIDER_RESPONSE_SCHEMA_INVALID', 'provider message metadata is invalid');
    }
    return;
  }
  if (event === 'content_block_start') {
    assertResponseKeys(value, ['content_block', 'index', 'type']);
    assertResponseKeys(value.content_block, ['text', 'type']);
    return;
  }
  if (event === 'content_block_delta') {
    assertResponseKeys(value, ['delta', 'index', 'type']);
    assertResponseKeys(value.delta, ['text', 'type']);
    return;
  }
  if (event === 'content_block_stop') {
    assertResponseKeys(value, ['index', 'type']);
    return;
  }
  if (event === 'message_delta') {
    assertResponseKeys(value, ['delta', 'type', 'usage']);
    assertResponseKeys(value.delta, ['stop_reason', 'stop_sequence']);
    assertResponseKeys(value.usage, ['output_tokens']);
    if (
      value.delta.stop_sequence !== null ||
      !Number.isSafeInteger(value.usage.output_tokens) ||
      value.usage.output_tokens < 0
    ) {
      fail('CLAUDE_PROVIDER_RESPONSE_SCHEMA_INVALID', 'provider terminal metadata is invalid');
    }
    return;
  }
  if (event === 'message_stop') {
    assertResponseKeys(value, ['type']);
    return;
  }
  fail('CLAUDE_PROVIDER_RESPONSE_SCHEMA_INVALID', 'provider response event is not allowlisted');
}

export function validateClaudeProviderSse(responseBytes, { expectedOutputSha256, modelId } = {}) {
  if (!MODEL_ID_PATTERN.test(modelId ?? '') || !SHA256_PATTERN.test(expectedOutputSha256 ?? '')) {
    fail('CLAUDE_PROVIDER_RESPONSE_POLICY_INVALID', 'provider response policy is invalid');
  }
  const frames = parseSseFrames(responseBytes);
  for (const frame of frames) {
    assertNoCallable(frame.value);
    validateResponseFrameSchema(frame.event, frame.value);
  }
  let state = 'message-start';
  const eventTypes = [];
  const output = [];
  let messageId;
  for (const { event, value } of frames) {
    eventTypes.push(event);
    if (event === 'ping') continue;
    if (state === 'message-start') {
      if (event !== 'message_start' || value.message?.model !== modelId) {
        fail('CLAUDE_PROVIDER_RESPONSE_MODEL_INVALID', 'provider response model is invalid');
      }
      if (
        value.message?.type !== 'message' ||
        value.message?.role !== 'assistant' ||
        !Array.isArray(value.message?.content) ||
        value.message.content.length !== 0 ||
        typeof value.message?.id !== 'string' ||
        value.message.id.length === 0
      ) {
        fail('CLAUDE_PROVIDER_RESPONSE_MESSAGE_INVALID', 'provider message start is invalid');
      }
      messageId = value.message.id;
      state = 'block-start';
      continue;
    }
    if (state === 'block-start') {
      if (
        event !== 'content_block_start' ||
        value.index !== 0 ||
        value.content_block?.type !== 'text' ||
        value.content_block?.text !== ''
      ) {
        fail('CLAUDE_PROVIDER_RESPONSE_CONTENT_INVALID', 'provider content block is invalid');
      }
      state = 'block-delta';
      continue;
    }
    if (state === 'block-delta' && event === 'content_block_delta') {
      if (
        value.index !== 0 ||
        value.delta?.type !== 'text_delta' ||
        typeof value.delta?.text !== 'string'
      ) {
        fail('CLAUDE_PROVIDER_RESPONSE_CONTENT_INVALID', 'provider content delta is invalid');
      }
      output.push(value.delta.text);
      continue;
    }
    if (state === 'block-delta' && event === 'content_block_stop' && value.index === 0) {
      state = 'message-delta';
      continue;
    }
    if (state === 'message-delta') {
      if (event !== 'message_delta' || value.delta?.stop_reason !== 'end_turn') {
        fail('CLAUDE_PROVIDER_RESPONSE_TERMINAL_INVALID', 'provider terminal delta is invalid');
      }
      state = 'message-stop';
      continue;
    }
    if (state === 'message-stop') {
      if (event !== 'message_stop') {
        fail('CLAUDE_PROVIDER_RESPONSE_TERMINAL_INVALID', 'provider message stop is invalid');
      }
      state = 'complete';
      continue;
    }
    fail(
      'CLAUDE_PROVIDER_RESPONSE_SEQUENCE_INVALID',
      'provider response event sequence is invalid',
    );
  }
  if (state !== 'complete' || output.length === 0) {
    fail('CLAUDE_PROVIDER_RESPONSE_TERMINAL_MISSING', 'provider response is incomplete');
  }
  const outputText = output.join('');
  if (sha256(outputText) !== expectedOutputSha256) {
    fail(
      'CLAUDE_PROVIDER_RESPONSE_OUTPUT_MISMATCH',
      'provider output did not match the locked marker',
    );
  }
  return {
    schemaVersion: 1,
    kind: 'skill-learning-claude-provider-response-receipt',
    status: 'incomplete',
    modelId,
    messageIdSha256: sha256(messageId),
    response: { sha256: sha256(responseBytes), byteLength: responseBytes.byteLength },
    output: { sha256: sha256(outputText), byteLength: Buffer.byteLength(outputText) },
    eventTypeDigest: sha256(JSON.stringify(eventTypes)),
    fullyBufferedBeforeDelivery: true,
    authorityGranted: [],
  };
}

function readBoundedRequest(request, timeoutMs) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let byteLength = 0;
    let settled = false;
    let timer;
    const cleanup = () => {
      clearTimeout(timer);
      request.off('data', onData);
      request.off('end', onEnd);
      request.off('error', onError);
      request.off('aborted', onAborted);
    };
    const finish = (callback, value) => {
      if (settled) return;
      settled = true;
      cleanup();
      callback(value);
    };
    const onData = (chunk) => {
      byteLength += chunk.byteLength;
      if (byteLength > MAX_REQUEST_BYTES) {
        request.pause();
        finish(
          reject,
          new ClaudeProviderRelayError(
            'CLAUDE_PROVIDER_REQUEST_TOO_LARGE',
            'provider request exceeded the bounded policy',
          ),
        );
        return;
      }
      chunks.push(Buffer.from(chunk));
    };
    const onEnd = () => finish(resolve, Buffer.concat(chunks));
    const onError = () =>
      finish(
        reject,
        new ClaudeProviderRelayError(
          'CLAUDE_PROVIDER_REQUEST_READ_FAILED',
          'provider request could not be read',
        ),
      );
    const onAborted = () =>
      finish(
        reject,
        new ClaudeProviderRelayError(
          'CLAUDE_PROVIDER_REQUEST_ABORTED',
          'provider request was aborted',
        ),
      );
    request.on('data', onData);
    request.once('end', onEnd);
    request.once('error', onError);
    request.once('aborted', onAborted);
    timer = setTimeout(() => {
      request.pause();
      finish(
        reject,
        new ClaudeProviderRelayError(
          'CLAUDE_PROVIDER_REQUEST_TIMEOUT',
          'provider request body timed out',
        ),
      );
    }, timeoutMs);
  });
}

function requestHeaders(request) {
  return Object.fromEntries(
    Object.entries(request.headers).flatMap(([key, value]) =>
      typeof value === 'string' ? [[key.toLowerCase(), value]] : [],
    ),
  );
}

function sendRejected(response, statusCode = 502) {
  const bytes = Buffer.from('{"type":"error","error":{"type":"relay_rejected"}}');
  response.writeHead(statusCode, {
    'cache-control': 'no-store',
    connection: 'close',
    'content-length': bytes.byteLength,
    'content-type': 'application/json',
  });
  response.end(bytes);
}

function blockedRelayReceipt(code) {
  return {
    schemaVersion: 1,
    kind: 'skill-learning-claude-provider-relay-receipt',
    status: 'blocked',
    code,
    eligibleForAgentRuntime: false,
    authorityGranted: [],
  };
}

function validateTransportReceipt(receipt, requestBytes, responseBytes) {
  if (
    !hasExactKeys(receipt, [
      'authorityGranted',
      'credential',
      'kind',
      'protocol',
      'provider',
      'request',
      'response',
      'schemaVersion',
      'status',
    ]) ||
    receipt.schemaVersion !== 1 ||
    receipt.kind !== 'skill-learning-claude-provider-transport-receipt' ||
    receipt.status !== 'incomplete' ||
    receipt.provider?.hostname !== 'api.anthropic.com' ||
    receipt.provider?.port !== 443 ||
    receipt.provider?.tlsAuthorized !== true ||
    !SHA256_PATTERN.test(receipt.provider?.certificateSha256 ?? '') ||
    !hasExactKeys(receipt.provider, ['certificateSha256', 'hostname', 'port', 'tlsAuthorized']) ||
    !hasExactKeys(receipt.protocol, ['beta', 'version']) ||
    receipt.protocol.version !== ANTHROPIC_VERSION ||
    receipt.protocol.beta !== ANTHROPIC_BETA ||
    !hasExactKeys(receipt.request, ['byteLength', 'sha256']) ||
    receipt.request?.sha256 !== sha256(requestBytes) ||
    receipt.request?.byteLength !== requestBytes.byteLength ||
    !hasExactKeys(receipt.response, ['byteLength', 'sha256']) ||
    receipt.response?.sha256 !== sha256(responseBytes) ||
    receipt.response?.byteLength !== responseBytes.byteLength ||
    !hasExactKeys(receipt.credential, [
      'presented',
      'receiptContainsCredential',
      'source',
      'sourceBytesZeroed',
    ]) ||
    receipt.credential?.source !== 'host-resolver' ||
    receipt.credential?.presented !== true ||
    receipt.credential?.sourceBytesZeroed !== true ||
    receipt.credential?.receiptContainsCredential !== false ||
    !Array.isArray(receipt.authorityGranted) ||
    receipt.authorityGranted.length !== 0
  ) {
    fail('CLAUDE_PROVIDER_TRANSPORT_RECEIPT_INVALID', 'provider transport receipt is invalid');
  }
  return {
    schemaVersion: 1,
    kind: 'skill-learning-claude-provider-transport-receipt',
    status: 'incomplete',
    provider: { ...receipt.provider },
    protocol: { ...receipt.protocol },
    request: { ...receipt.request },
    response: { ...receipt.response },
    credential: { ...receipt.credential },
    authorityGranted: [],
  };
}

export async function startClaudeProviderRelay({
  childCredential,
  exchangeUpstream,
  expectedOutputSha256,
  expectedRequest,
  host,
  modelId,
  port,
  requestTimeoutMs = DEFAULT_REQUEST_TIMEOUT_MS,
}) {
  if (
    host !== '127.0.0.1' ||
    !Number.isInteger(port) ||
    port < 0 ||
    port > 65_535 ||
    !Number.isInteger(requestTimeoutMs) ||
    requestTimeoutMs < 10 ||
    requestTimeoutMs > 120_000 ||
    typeof exchangeUpstream !== 'function' ||
    typeof childCredential !== 'string' ||
    childCredential.length < 24 ||
    !isRecord(expectedRequest) ||
    !MODEL_ID_PATTERN.test(modelId ?? '') ||
    !SHA256_PATTERN.test(expectedOutputSha256 ?? '')
  ) {
    fail('CLAUDE_PROVIDER_RELAY_OPTIONS_INVALID', 'provider relay options are invalid');
  }
  let consumed = false;
  let receiptSettled = false;
  let settleReceipt;
  let closePromise;
  const sockets = new Set();
  const receipt = new Promise((resolve) => {
    settleReceipt = resolve;
  });
  const settle = (value) => {
    if (receiptSettled) return;
    receiptSettled = true;
    settleReceipt(value);
  };
  const server = http.createServer(async (request, response) => {
    if (request.method === 'HEAD' && request.url === '/api/hello') {
      sendRejected(response, 404);
      return;
    }
    if (request.method !== 'POST' || request.url !== '/v1/messages?beta=true') {
      sendRejected(response, 404);
      return;
    }
    if (consumed) {
      sendRejected(response, 409);
      return;
    }
    const headers = requestHeaders(request);
    try {
      qualifyClaudeBrokerRequest({
        method: request.method,
        url: request.url,
        headers,
        expectedCredential: childCredential,
      });
    } catch {
      sendRejected(response, 401);
      return;
    }
    consumed = true;
    let requestBytes;
    try {
      requestBytes = await readBoundedRequest(request, requestTimeoutMs);
      const requestReceipt = qualifyClaudeRequestEnvelope(requestBytes, expectedRequest);
      const anthropicVersion = headers['anthropic-version'];
      const anthropicBeta = headers['anthropic-beta'];
      if (anthropicVersion !== ANTHROPIC_VERSION || anthropicBeta !== ANTHROPIC_BETA) {
        fail('CLAUDE_PROVIDER_PROTOCOL_INVALID', 'provider protocol is not the locked version');
      }
      const upstream = await exchangeUpstream({
        anthropicBeta,
        anthropicVersion,
        requestBytes: Buffer.from(requestBytes),
      });
      if (
        !hasExactKeys(upstream, ['receipt', 'responseBytes']) ||
        !(upstream.responseBytes instanceof Uint8Array)
      ) {
        fail('CLAUDE_PROVIDER_UPSTREAM_INVALID', 'provider upstream result is invalid');
      }
      const responseBytes = Buffer.from(upstream.responseBytes);
      const transportReceipt = validateTransportReceipt(
        upstream.receipt,
        requestBytes,
        responseBytes,
      );
      const responseReceipt = validateClaudeProviderSse(responseBytes, {
        expectedOutputSha256,
        modelId,
      });
      const finalReceipt = {
        schemaVersion: 1,
        kind: 'skill-learning-claude-provider-relay-receipt',
        status: 'incomplete',
        eligibleForAgentRuntime: false,
        request: requestReceipt,
        transport: transportReceipt,
        response: {
          sha256: responseReceipt.response.sha256,
          byteLength: responseReceipt.response.byteLength,
          outputSha256: responseReceipt.output.sha256,
          outputByteLength: responseReceipt.output.byteLength,
          modelId: responseReceipt.modelId,
          fullyBufferedBeforeDelivery: true,
        },
        blockingReasons: [
          'LIVE_RUNTIME_REPLAY_UNATTESTED',
          'HOST_CREDENTIAL_RESOLVER_PROVENANCE_UNATTESTED',
        ],
        authorityGranted: [],
      };
      response.writeHead(200, {
        'cache-control': 'no-store',
        'content-length': responseBytes.byteLength,
        'content-type': 'text/event-stream; charset=utf-8',
      });
      response.end(responseBytes, () => settle(finalReceipt));
    } catch (error) {
      settle(
        blockedRelayReceipt(
          error instanceof ClaudeProviderRelayError ||
            error instanceof ClaudeRuntimeQualificationError
            ? error.code
            : 'CLAUDE_PROVIDER_RELAY_FAILED',
        ),
      );
      sendRejected(response);
    }
  });
  server.on('connection', (socket) => {
    sockets.add(socket);
    socket.once('close', () => sockets.delete(socket));
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, host, resolve);
  });
  const address = server.address();
  if (!address || typeof address === 'string') {
    await new Promise((resolve) => server.close(resolve));
    fail('CLAUDE_PROVIDER_RELAY_LISTEN_FAILED', 'provider relay did not bind');
  }
  return {
    host,
    port: address.port,
    receipt,
    close: () => {
      if (closePromise) return closePromise;
      settle(blockedRelayReceipt('CLAUDE_PROVIDER_RELAY_CLOSED_BEFORE_RECEIPT'));
      closePromise = new Promise((resolve, reject) => {
        for (const socket of sockets) socket.destroy();
        if (!server.listening) {
          resolve();
          return;
        }
        server.close((error) => (error ? reject(error) : resolve()));
      });
      return closePromise;
    },
  };
}
