import { createHash } from 'node:crypto';

import { canonicalJson } from './lib/skill-learning-contract.mjs';
import {
  AGENT_RUNTIME_TOOL_CATALOG_KEYS,
  RuntimeQualificationError,
  inspectJsonDuplicateKeys,
  qualifyAgentRuntimeRequest,
} from './skill-learning-runtime-qualification.mjs';

const MAX_RESPONSE_BYTES = 4_194_304;
const MAX_RESPONSE_DEPTH = 128;
const MAX_RESPONSE_NODES = 100_000;
const UTF8_DECODER = new TextDecoder('utf-8', { fatal: true });
const CATALOG_KEYS = new Set(AGENT_RUNTIME_TOOL_CATALOG_KEYS);
const REMOVED_REQUEST_KEYS = Object.freeze(['parallel_tool_calls', 'tool_choice', 'tools']);
const REQUEST_KEY_NAMES = Object.freeze([
  'client_metadata',
  'include',
  'input',
  'instructions',
  'model',
  'parallel_tool_calls',
  'prompt_cache_key',
  'reasoning',
  'store',
  'stream',
  'tool_choice',
  'tools',
]);
const REQUEST_KEYS = new Set(REQUEST_KEY_NAMES);
const CLIENT_METADATA_KEY_NAMES = Object.freeze([
  'root_turn_id',
  'session_id',
  'thread_id',
  'turn_id',
  'x-codex-installation-id',
  'x-codex-turn-metadata',
  'x-codex-window-id',
]);
const CLIENT_METADATA_KEYS = new Set(CLIENT_METADATA_KEY_NAMES);
const EXPECTED_INPUT_ROLES = Object.freeze(['developer', 'user', 'user']);
const EXPECTED_INPUT_CONTENT_COUNTS = Object.freeze([2, 2, 1]);
const EXPECTED_SSE_SEQUENCE = Object.freeze([
  'response.created',
  'response.output_item.done',
  'response.completed',
]);
const SAFE_SSE_EVENT_TYPES = new Set([...EXPECTED_SSE_SEQUENCE]);
const CALLABLE_TYPES = new Set([
  'function_call',
  'function_call_output',
  'custom_tool_call',
  'custom_tool_call_output',
  'computer_call',
  'computer_call_output',
  'mcp_call',
  'mcp_call_output',
  'mcp_approval_request',
  'mcp_list_tools',
  'web_search_call',
  'tool_call',
  'tool_call_output',
]);
const RESPONSE_SCHEMA_SIGNAL_PATTERN =
  /(?:tool|function|callable|capabilit|catalog|mcp|computer|web_search)/i;
const BROKER_POLICY = Object.freeze({
  schemaVersion: 2,
  requestProfile: 'codex-cli-0.149.0-fresh-streaming-request',
  requestTopLevelKeys: REQUEST_KEY_NAMES,
  clientMetadataKeys: CLIENT_METADATA_KEY_NAMES,
  inputRoles: EXPECTED_INPUT_ROLES,
  inputContentCounts: EXPECTED_INPUT_CONTENT_COUNTS,
  include: ['reasoning.encrypted_content'],
  reasoningSummary: 'auto',
  removablePaths: ['/parallel_tool_calls', '/tool_choice', '/tools'],
  toolChoice: 'auto',
  parallelToolCalls: true,
  responseMode: 'full-buffer-before-delivery',
  sseSequence: EXPECTED_SSE_SEQUENCE,
  safeSseEventTypes: [...SAFE_SSE_EVENT_TYPES],
});

export class InferenceBrokerError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'InferenceBrokerError';
    this.code = code;
  }
}

function sha256(bytes) {
  return createHash('sha256').update(bytes).digest('hex');
}

function fail(code, message) {
  throw new InferenceBrokerError(code, message);
}

function decodeUtf8(bytes, prefix, maxBytes) {
  if (!(bytes instanceof Uint8Array) || bytes.byteLength === 0) {
    fail(`${prefix}_BYTES_INVALID`, 'broker bytes must be a non-empty byte array');
  }
  if (bytes.byteLength > maxBytes) {
    fail(`${prefix}_BYTES_TOO_LARGE`, 'broker bytes exceed the bounded policy');
  }
  try {
    return UTF8_DECODER.decode(bytes);
  } catch {
    fail(`${prefix}_UTF8_INVALID`, 'broker bytes must use valid UTF-8');
  }
}

function parseJson(text, prefix) {
  let value;
  try {
    value = JSON.parse(text);
  } catch {
    fail(`${prefix}_JSON_INVALID`, 'broker JSON payload is invalid');
  }
  if (inspectJsonDuplicateKeys(text).duplicateKeyCount > 0) {
    fail(`${prefix}_JSON_AMBIGUOUS`, 'broker JSON payload contains duplicate keys');
  }
  return value;
}

function assertBoundedStructure(value, prefix) {
  const pending = [{ value, depth: 0 }];
  let visited = 0;
  while (pending.length > 0) {
    const current = pending.pop();
    visited += 1;
    if (visited > MAX_RESPONSE_NODES) {
      fail(`${prefix}_STRUCTURE_TOO_LARGE`, 'broker payload contains too many values');
    }
    if (current.depth > MAX_RESPONSE_DEPTH) {
      fail(`${prefix}_NESTING_TOO_DEEP`, 'broker payload nesting exceeds the policy');
    }
    if (Array.isArray(current.value)) {
      for (const child of current.value) {
        pending.push({ value: child, depth: current.depth + 1 });
      }
    } else if (current.value && typeof current.value === 'object') {
      for (const child of Object.values(current.value)) {
        pending.push({ value: child, depth: current.depth + 1 });
      }
    }
  }
}

function isRecord(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function hasExactKeys(value, allowedKeys, requiredKeys = allowedKeys) {
  if (!isRecord(value)) return false;
  const keys = Object.keys(value);
  return (
    keys.every((key) => allowedKeys.has(key)) &&
    [...requiredKeys].every((key) => Object.hasOwn(value, key))
  );
}

function assertExactResponseKeys(value, allowedKeys, requiredKeys = allowedKeys) {
  if (!hasExactKeys(value, allowedKeys, requiredKeys)) {
    fail(
      'BROKER_RESPONSE_SCHEMA_UNRECOGNIZED',
      'broker response contains fields outside the locked schema',
    );
  }
}

function assertFreshRequestProfile(request, identity) {
  if (
    !hasExactKeys(request, REQUEST_KEYS) ||
    request.model !== identity.modelId ||
    typeof request.instructions !== 'string' ||
    request.instructions.length === 0 ||
    request.store !== false ||
    request.stream !== true ||
    !Array.isArray(request.include) ||
    request.include.length !== 1 ||
    request.include[0] !== 'reasoning.encrypted_content' ||
    typeof request.prompt_cache_key !== 'string' ||
    request.prompt_cache_key.length === 0 ||
    !hasExactKeys(request.reasoning, new Set(['summary'])) ||
    request.reasoning.summary !== 'auto' ||
    !hasExactKeys(request.client_metadata, CLIENT_METADATA_KEYS) ||
    Object.values(request.client_metadata).some(
      (value) => typeof value !== 'string' || value.length === 0,
    )
  ) {
    fail('BROKER_REQUEST_PROFILE_UNSUPPORTED', 'broker request is outside the locked profile');
  }
  if (!Array.isArray(request.input) || request.input.length !== EXPECTED_INPUT_ROLES.length) {
    fail('BROKER_INPUT_PROFILE_UNSUPPORTED', 'broker request requires fresh message input');
  }
  for (const [index, item] of request.input.entries()) {
    if (
      !hasExactKeys(item, new Set(['content', 'id', 'role', 'type'])) ||
      item.type !== 'message' ||
      item.role !== EXPECTED_INPUT_ROLES[index] ||
      !Array.isArray(item.content) ||
      item.content.length !== EXPECTED_INPUT_CONTENT_COUNTS[index] ||
      typeof item.id !== 'string' ||
      item.id.length === 0
    ) {
      fail('BROKER_INPUT_PROFILE_UNSUPPORTED', 'broker request input is outside the fresh profile');
    }
    for (const content of item.content) {
      if (
        !content ||
        typeof content !== 'object' ||
        Array.isArray(content) ||
        content.type !== 'input_text' ||
        typeof content.text !== 'string' ||
        content.text.length === 0 ||
        Object.keys(content).some((key) => !['text', 'type'].includes(key))
      ) {
        fail('BROKER_INPUT_PROFILE_UNSUPPORTED', 'broker message content is unsupported');
      }
    }
  }
}

function countCatalogLocations(value) {
  let count = 0;
  const pending = [{ value, topLevel: true }];
  while (pending.length > 0) {
    const current = pending.pop();
    if (Array.isArray(current.value)) {
      for (const child of current.value) pending.push({ value: child, topLevel: false });
      continue;
    }
    if (!current.value || typeof current.value !== 'object') continue;
    for (const [key, child] of Object.entries(current.value)) {
      if (CATALOG_KEYS.has(key)) {
        count += 1;
        if (!current.topLevel || key !== 'tools') {
          fail('BROKER_CATALOG_PATH_UNSUPPORTED', 'broker request catalog path is unsupported');
        }
      }
      pending.push({ value: child, topLevel: false });
    }
  }
  return count;
}

function retainedTree(request) {
  return Object.fromEntries(
    Object.entries(request).filter(([key]) => !REMOVED_REQUEST_KEYS.includes(key)),
  );
}

export function transformBrokerRequest(requestBytes, identity) {
  let preQualification;
  try {
    preQualification = qualifyAgentRuntimeRequest(requestBytes, identity);
  } catch (error) {
    if (error instanceof RuntimeQualificationError) {
      fail(
        'BROKER_REQUEST_PREQUALIFICATION_FAILED',
        'broker request failed the runtime pre-qualification policy',
      );
    }
    throw error;
  }
  if (preQualification.code === 'EMPTY_TOOL_CATALOG_REQUIRES_ADDITIONAL_ATTESTATION') {
    fail('BROKER_REQUEST_NOT_TRANSFORMABLE', 'broker request contains no catalog to remove');
  }
  if (preQualification.code !== 'BLOCKED_NONEMPTY_TOOL_CATALOG') {
    fail(
      'BROKER_REQUEST_PREQUALIFICATION_FAILED',
      'broker request failed the runtime pre-qualification policy',
    );
  }

  const requestText = decodeUtf8(requestBytes, 'BROKER_REQUEST', 1_048_576);
  const request = parseJson(requestText, 'BROKER_REQUEST');
  if (!request || typeof request !== 'object' || Array.isArray(request)) {
    fail('BROKER_REQUEST_SHAPE_INVALID', 'broker request must be an object');
  }
  if (Object.hasOwn(request, 'previous_response_id') || Object.hasOwn(request, 'conversation')) {
    fail('BROKER_CONTINUATION_FORBIDDEN', 'broker request must be a fresh generation');
  }
  const catalogLocationCount = countCatalogLocations(request);
  if (
    catalogLocationCount !== 1 ||
    !Array.isArray(request.tools) ||
    request.tools.length === 0 ||
    preQualification.toolCatalog.catalogArrayCount !== 1 ||
    preQualification.toolCatalog.catalogEntryCount !== request.tools.length
  ) {
    fail('BROKER_CATALOG_PATH_UNSUPPORTED', 'broker request has an unsupported catalog shape');
  }
  assertFreshRequestProfile(request, identity);
  if (request.tool_choice !== 'auto' || request.parallel_tool_calls !== true) {
    fail('BROKER_TOOL_CONTROL_UNSUPPORTED', 'broker request tool controls do not match policy');
  }
  if (request.stream !== true) {
    fail('BROKER_REQUEST_PROFILE_UNSUPPORTED', 'broker request must use the locked stream profile');
  }

  const retained = retainedTree(request);
  const postBytes = Buffer.from(canonicalJson(retained));
  const postQualification = qualifyAgentRuntimeRequest(postBytes, identity);
  if (
    postQualification.code !== 'EMPTY_TOOL_CATALOG_REQUIRES_ADDITIONAL_ATTESTATION' ||
    postQualification.toolCatalog.empty !== true
  ) {
    fail('BROKER_POST_QUALIFICATION_FAILED', 'broker post-request did not prove an empty catalog');
  }
  const postValue = JSON.parse(postBytes.toString('utf8'));
  const retainedTreeEqual = canonicalJson(retained) === canonicalJson(postValue);
  if (!retainedTreeEqual) {
    fail('BROKER_RETAINED_TREE_MISMATCH', 'broker changed retained request values');
  }

  const removedValues = [request.parallel_tool_calls, request.tool_choice, request.tools];
  return {
    bytes: postBytes,
    receipt: {
      schemaVersion: 1,
      kind: 'skill-learning-broker-request-transformation-receipt',
      status: 'incomplete',
      code: 'BROKER_REQUEST_TRANSFORMED_REQUIRES_RESPONSE_ATTESTATION',
      policySha256: sha256(canonicalJson(BROKER_POLICY)),
      runtimeIdentity: { ...identity },
      preRequest: {
        sha256: sha256(requestBytes),
        byteLength: requestBytes.byteLength,
      },
      postRequest: {
        sha256: sha256(postBytes),
        byteLength: postBytes.byteLength,
      },
      removed: {
        catalogArrayCount: 1,
        catalogEntryCount: request.tools.length,
        controlFieldCount: 2,
        pathDigest: sha256(canonicalJson(BROKER_POLICY.removablePaths)),
        valueDigest: sha256(canonicalJson(removedValues)),
      },
      retainedTreeEqual,
      postQualificationCode: postQualification.code,
      eligibleForAgentRuntime: false,
      authorityGranted: [],
    },
  };
}

function failUnsupportedResponseType(type) {
  if (
    typeof type === 'string' &&
    (CALLABLE_TYPES.has(type) || RESPONSE_SCHEMA_SIGNAL_PATTERN.test(type))
  ) {
    fail('BROKER_RESPONSE_CALLABLE_OUTPUT', 'broker response contains callable output');
  }
  fail('BROKER_RESPONSE_ITEM_UNSUPPORTED', 'broker response item is outside the text profile');
}

function assertMessageItem(item) {
  if (!isRecord(item) || item.type !== 'message') {
    failUnsupportedResponseType(item?.type);
  }
  assertExactResponseKeys(
    item,
    new Set(['content', 'id', 'role', 'status', 'type']),
    new Set(['content', 'role', 'type']),
  );
  if (
    item.role !== 'assistant' ||
    (item.id !== undefined && (typeof item.id !== 'string' || item.id.length === 0)) ||
    (item.status !== undefined && item.status !== 'completed') ||
    !Array.isArray(item.content) ||
    item.content.length === 0
  ) {
    fail('BROKER_RESPONSE_ITEM_UNSUPPORTED', 'broker response item is outside the text profile');
  }
  for (const content of item.content) {
    assertExactResponseKeys(content, new Set(['text', 'type']));
    if (content.type !== 'output_text' || typeof content.text !== 'string') {
      failUnsupportedResponseType(content.type);
    }
  }
}

function validateCompletedJsonResponse(value) {
  assertExactResponseKeys(value, new Set(['id', 'output', 'status']));
  if (
    typeof value.id !== 'string' ||
    value.id.length === 0 ||
    value.status !== 'completed' ||
    !Array.isArray(value.output) ||
    value.output.length === 0
  ) {
    fail('BROKER_RESPONSE_TERMINAL_MISSING', 'broker JSON response lacks terminal completion');
  }
  for (const item of value.output) assertMessageItem(item);
}

function validateSseEvent(eventType, payload) {
  if (!SAFE_SSE_EVENT_TYPES.has(eventType)) {
    if (eventType.includes('call') || eventType.includes('tool')) {
      fail('BROKER_RESPONSE_CALLABLE_OUTPUT', 'broker response contains a callable event');
    }
    fail('BROKER_RESPONSE_EVENT_UNSUPPORTED', 'broker response event is not allowlisted');
  }
  if (
    !payload ||
    typeof payload !== 'object' ||
    Array.isArray(payload) ||
    payload.type !== eventType
  ) {
    fail('BROKER_RESPONSE_EVENT_MISMATCH', 'broker response event and payload type differ');
  }
  if (eventType === 'response.created') {
    assertExactResponseKeys(payload, new Set(['response', 'type']));
    assertExactResponseKeys(payload.response, new Set(['id']), new Set());
    if (typeof payload.response.id !== 'string' || payload.response.id.length === 0) {
      fail('BROKER_RESPONSE_TERMINAL_MISSING', 'broker response creation payload is incomplete');
    }
  }
  if (eventType === 'response.output_item.done') {
    assertExactResponseKeys(payload, new Set(['item', 'type']));
    assertMessageItem(payload.item);
  }
  if (eventType === 'response.completed') {
    assertExactResponseKeys(payload, new Set(['response', 'type']));
    assertExactResponseKeys(payload.response, new Set(['id', 'status']), new Set());
    if (
      typeof payload.response.id !== 'string' ||
      payload.response.id.length === 0 ||
      payload.response.status !== 'completed'
    ) {
      fail('BROKER_RESPONSE_TERMINAL_MISSING', 'broker response completion payload is missing');
    }
  }
}

function parseSse(text) {
  const normalized = text.replaceAll('\r\n', '\n');
  if (!normalized.endsWith('\n\n')) {
    fail('BROKER_RESPONSE_SSE_INVALID', 'broker SSE response is truncated');
  }
  const frames = normalized.split('\n\n').filter((frame) => frame.length > 0);
  if (frames.length === 0) {
    fail('BROKER_RESPONSE_SSE_INVALID', 'broker SSE response contains no events');
  }
  const eventTypes = [];
  let createdResponseId;
  let completedResponseId;
  for (const frame of frames) {
    let eventType;
    const dataLines = [];
    for (const line of frame.split('\n')) {
      if (line.startsWith('event:')) {
        if (eventType !== undefined) {
          fail('BROKER_RESPONSE_SSE_INVALID', 'broker SSE frame repeats the event field');
        }
        eventType = line.slice('event:'.length).trim();
      } else if (line.startsWith('data:')) {
        dataLines.push(line.slice('data:'.length).trimStart());
      } else {
        fail('BROKER_RESPONSE_SSE_INVALID', 'broker SSE frame contains an unsupported field');
      }
    }
    if (!eventType || dataLines.length === 0) {
      fail('BROKER_RESPONSE_SSE_INVALID', 'broker SSE frame is incomplete');
    }
    const payloadText = dataLines.join('\n');
    if (payloadText === '[DONE]') {
      fail('BROKER_RESPONSE_EVENT_UNSUPPORTED', 'broker SSE done sentinel is outside the profile');
    }
    const payload = parseJson(payloadText, 'BROKER_RESPONSE');
    assertBoundedStructure(payload, 'BROKER_RESPONSE');
    validateSseEvent(eventType, payload);
    if (eventType === 'response.created') createdResponseId = payload.response.id;
    if (eventType === 'response.completed') completedResponseId = payload.response.id;
    eventTypes.push(eventType);
  }
  if (
    eventTypes.length !== EXPECTED_SSE_SEQUENCE.length ||
    eventTypes.some((eventType, index) => eventType !== EXPECTED_SSE_SEQUENCE[index])
  ) {
    fail('BROKER_RESPONSE_SEQUENCE_INVALID', 'broker SSE response sequence is outside the profile');
  }
  if (createdResponseId !== completedResponseId) {
    fail('BROKER_RESPONSE_ID_MISMATCH', 'broker SSE response identity changed during the stream');
  }
  return eventTypes;
}

export function validateBrokerResponse(responseBytes, options) {
  let responseOptionsValid = false;
  let contentType;
  try {
    responseOptionsValid = hasExactKeys(options, new Set(['contentType']));
    contentType = options?.contentType;
  } catch {
    fail('BROKER_RESPONSE_OPTIONS_INVALID', 'broker response options are invalid');
  }
  if (!responseOptionsValid) {
    fail('BROKER_RESPONSE_OPTIONS_INVALID', 'broker response options are invalid');
  }
  if (!(responseBytes instanceof Uint8Array) || responseBytes.byteLength === 0) {
    fail('BROKER_RESPONSE_BYTES_INVALID', 'broker bytes must be a non-empty byte array');
  }
  if (responseBytes.byteLength > MAX_RESPONSE_BYTES) {
    fail('BROKER_RESPONSE_BYTES_TOO_LARGE', 'broker bytes exceed the bounded policy');
  }
  const bytes = Buffer.from(responseBytes);
  const text = decodeUtf8(bytes, 'BROKER_RESPONSE', MAX_RESPONSE_BYTES);
  let allowedEventTypes;
  if (contentType === 'application/json') {
    const value = parseJson(text, 'BROKER_RESPONSE');
    assertBoundedStructure(value, 'BROKER_RESPONSE');
    validateCompletedJsonResponse(value);
    allowedEventTypes = ['application/json:completed'];
  } else if (contentType === 'text/event-stream') {
    allowedEventTypes = parseSse(text);
  } else {
    fail(
      'BROKER_RESPONSE_CONTENT_TYPE_UNSUPPORTED',
      'broker response content type is not allowlisted',
    );
  }

  return {
    bytes,
    receipt: {
      schemaVersion: 1,
      kind: 'skill-learning-broker-response-firewall-receipt',
      status: 'incomplete',
      code: 'BROKER_RESPONSE_SAFE_REQUIRES_TRANSPORT_ATTESTATION',
      policySha256: sha256(canonicalJson(BROKER_POLICY)),
      response: { sha256: sha256(bytes), byteLength: bytes.byteLength },
      allowedEventCount: allowedEventTypes.length,
      allowedEventTypeDigest: sha256(canonicalJson(allowedEventTypes)),
      responseFirewallVerdict: 'pass',
      eligibleForAgentRuntime: false,
      authorityGranted: [],
    },
  };
}

export async function runOfflineBrokerExchange(options) {
  let exchangeOptionsValid = false;
  let requestBytes;
  let identity;
  let sendUpstream;
  let deliverToAgent;
  try {
    exchangeOptionsValid = hasExactKeys(
      options,
      new Set(['deliverToAgent', 'identity', 'requestBytes', 'sendUpstream']),
    );
    requestBytes = options?.requestBytes;
    identity = options?.identity;
    sendUpstream = options?.sendUpstream;
    deliverToAgent = options?.deliverToAgent;
  } catch {
    fail('BROKER_EXCHANGE_OPTIONS_INVALID', 'offline broker exchange options are invalid');
  }
  if (!exchangeOptionsValid) {
    fail('BROKER_EXCHANGE_OPTIONS_INVALID', 'offline broker exchange options are invalid');
  }
  if (typeof sendUpstream !== 'function' || typeof deliverToAgent !== 'function') {
    fail('BROKER_EXCHANGE_CALLBACK_INVALID', 'offline broker exchange callbacks are required');
  }
  const request = transformBrokerRequest(requestBytes, identity);
  const sentBytes = Buffer.from(request.bytes);
  const sentSha256 = sha256(sentBytes);
  let upstream;
  try {
    upstream = await sendUpstream(sentBytes);
  } catch {
    fail('BROKER_UPSTREAM_FAILED', 'offline broker upstream failed');
  }
  if (sha256(sentBytes) !== sentSha256) {
    fail('BROKER_REQUEST_BYTES_MUTATED', 'offline broker request bytes changed during send');
  }
  let upstreamSnapshot;
  try {
    upstreamSnapshot = {
      observedRequestSha256: upstream?.observedRequestSha256,
      statusCode: upstream?.statusCode,
      contentType: upstream?.contentType,
      responseBytes: upstream?.responseBytes,
    };
  } catch {
    fail('BROKER_UPSTREAM_RESPONSE_INVALID', 'offline broker upstream response is invalid');
  }
  if (
    !upstream ||
    typeof upstream !== 'object' ||
    !Number.isInteger(upstreamSnapshot.statusCode) ||
    upstreamSnapshot.statusCode < 200 ||
    upstreamSnapshot.statusCode > 299
  ) {
    fail('BROKER_UPSTREAM_STATUS_REJECTED', 'offline broker upstream status was rejected');
  }
  if (upstreamSnapshot.observedRequestSha256 !== sentSha256) {
    fail(
      'BROKER_UPSTREAM_REQUEST_HASH_MISMATCH',
      'offline broker upstream consumed different request bytes',
    );
  }
  const response = validateBrokerResponse(upstreamSnapshot.responseBytes, {
    contentType: upstreamSnapshot.contentType,
  });
  let delivery;
  try {
    delivery = await deliverToAgent(Buffer.from(response.bytes));
  } catch {
    fail('BROKER_AGENT_DELIVERY_FAILED', 'offline broker Agent delivery failed');
  }
  let observedResponseSha256;
  try {
    observedResponseSha256 = delivery?.observedResponseSha256;
  } catch {
    fail('BROKER_AGENT_DELIVERY_INVALID', 'offline broker Agent delivery receipt is invalid');
  }
  if (observedResponseSha256 !== response.receipt.response.sha256) {
    fail(
      'BROKER_AGENT_RESPONSE_HASH_MISMATCH',
      'offline broker Agent consumed different response bytes',
    );
  }

  return {
    request,
    response,
    receipt: {
      schemaVersion: 1,
      kind: 'skill-learning-offline-broker-exchange-receipt',
      status: 'incomplete',
      code: 'OFFLINE_BROKER_EXCHANGE_REQUIRES_PRODUCTION_ATTESTATION',
      policySha256: sha256(canonicalJson(BROKER_POLICY)),
      requestSha256: request.receipt.postRequest.sha256,
      responseSha256: response.receipt.response.sha256,
      upstreamObservedRequestSha256: upstreamSnapshot.observedRequestSha256,
      agentObservedResponseSha256: observedResponseSha256,
      requestBytesHashAttested: true,
      responseBytesHashAttested: true,
      responseDeliveredAfterValidation: true,
      eligibleForAgentRuntime: false,
      authorityGranted: [],
    },
  };
}
