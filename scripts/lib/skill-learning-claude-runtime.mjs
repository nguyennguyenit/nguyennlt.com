import { createHash, timingSafeEqual } from 'node:crypto';

import { canonicalJson } from './skill-learning-contract.mjs';
import { inspectJsonDuplicateKeys } from '../skill-learning-runtime-qualification.mjs';

const MAX_REQUEST_BYTES = 1_048_576;
const DEFAULT_MAX_OUTPUT_BYTES = 16 * 1024 * 1024;
const SHA256_PATTERN = /^[a-f0-9]{64}$/;
const MODEL_ID_PATTERN = /^claude-[a-z0-9-]{3,80}$/;
const USER_ID_PATTERN = /^[\x20-\x7E]{0,512}$/;
const TOOL_SIGNAL_PATTERN = /(?:tool|function|callable|capabilit|catalog)/i;
const REQUEST_KEYS = new Set([
  'context_management',
  'max_tokens',
  'messages',
  'metadata',
  'model',
  'output_config',
  'stream',
  'system',
  'thinking',
  'tools',
]);
const SDK_INIT_KEYS = new Set([
  'agents',
  'analytics_disabled',
  'apiKeySource',
  'capabilities',
  'claude_code_version',
  'cwd',
  'fast_mode_disabled_reason',
  'fast_mode_state',
  'mcp_servers',
  'model',
  'output_style',
  'permissionMode',
  'plugins',
  'product_feedback_disabled',
  'session_id',
  'skills',
  'slash_commands',
  'subtype',
  'tools',
  'type',
  'uuid',
]);
const SDK_INIT_REQUIRED_KEYS = new Set([
  'mcp_servers',
  'model',
  'permissionMode',
  'session_id',
  'subtype',
  'tools',
  'type',
]);
const SDK_ASSISTANT_KEYS = new Set([
  'message',
  'parent_tool_use_id',
  'session_id',
  'timestamp',
  'type',
  'uuid',
]);
const SDK_ASSISTANT_MESSAGE_KEYS = new Set([
  'content',
  'context_management',
  'id',
  'model',
  'role',
  'stop_reason',
  'stop_sequence',
  'type',
  'usage',
]);
const SDK_RESULT_KEYS = new Set([
  'api_error_status',
  'duration_api_ms',
  'duration_ms',
  'fast_mode_disabled_reason',
  'fast_mode_state',
  'is_error',
  'modelUsage',
  'num_turns',
  'permission_denials',
  'result',
  'session_id',
  'stop_reason',
  'subagent_stats',
  'subtype',
  'terminal_reason',
  'time_to_request_ms',
  'total_cost_usd',
  'ttft_ms',
  'ttft_stream_ms',
  'type',
  'usage',
  'uuid',
]);
const SDK_RESULT_REQUIRED_KEYS = new Set([
  'is_error',
  'modelUsage',
  'num_turns',
  'result',
  'session_id',
  'subtype',
  'type',
]);
const SDK_MODEL_USAGE_KEYS = new Set([
  'cacheCreationInputTokens',
  'cacheReadInputTokens',
  'canonicalModel',
  'contextWindow',
  'costUSD',
  'inputTokens',
  'maxOutputTokens',
  'outputTokens',
  'provider',
  'webSearchRequests',
]);
const SDK_RESULT_USAGE_KEYS = new Set([
  'cache_creation',
  'cache_creation_input_tokens',
  'cache_read_input_tokens',
  'inference_geo',
  'input_tokens',
  'iterations',
  'output_tokens',
  'output_tokens_details',
  'server_tool_use',
  'service_tier',
  'speed',
]);
const SDK_SUBAGENT_STATS_KEYS = new Set([
  'by_type',
  'completed',
  'failed',
  'killed',
  'max_depth',
  'refused',
  'requested',
  'spawned',
  'spawned_by_subagents',
  'started_in_background',
]);
const SDK_CALLABLE_SIGNAL_PATTERN =
  /(?:tool|function|callable|catalog|mcp|conversation|history|previous_response)/i;
const UTF8_DECODER = new TextDecoder('utf-8', { fatal: true });

export class ClaudeRuntimeQualificationError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'ClaudeRuntimeQualificationError';
    this.code = code;
  }
}

function fail(code, message) {
  throw new ClaudeRuntimeQualificationError(code, message);
}

function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

function isRecord(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function hasExactKeys(value, keys) {
  if (!isRecord(value)) return false;
  const actual = Object.keys(value).sort();
  const expected = [...keys].sort();
  return canonicalJson(actual) === canonicalJson(expected);
}

function hasAllowedKeys(value, allowedKeys, requiredKeys = allowedKeys) {
  if (!isRecord(value)) return false;
  const actual = Object.keys(value);
  return (
    actual.every((key) => allowedKeys.has(key)) &&
    [...requiredKeys].every((key) => Object.hasOwn(value, key))
  );
}

function assertSdkKeys(value, allowedKeys, requiredKeys = allowedKeys) {
  if (!hasAllowedKeys(value, allowedKeys, requiredKeys)) {
    fail(
      'CLAUDE_OUTPUT_SCHEMA_UNRECOGNIZED',
      'Claude SDK output contains fields outside the locked schema',
    );
  }
}

function assertBoundedStringArray(value, { empty = false } = {}) {
  return (
    Array.isArray(value) &&
    (!empty || value.length === 0) &&
    value.length <= 32 &&
    value.every(
      (entry) =>
        typeof entry === 'string' &&
        entry.length > 0 &&
        entry.length <= 256 &&
        !SDK_CALLABLE_SIGNAL_PATTERN.test(entry),
    )
  );
}

function isSafeSdkString(value, maxLength = 1024) {
  return (
    typeof value === 'string' && value.length <= maxLength && !/[\u0000-\u001F\u007F]/.test(value)
  );
}

function isNonnegativeInteger(value) {
  return Number.isInteger(value) && value >= 0;
}

function isNonnegativeNumber(value) {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

function hasOnlyZeroIntegers(value) {
  return isRecord(value) && Object.values(value).every((entry) => entry === 0);
}

function assertZeroNumericTree(value) {
  const pending = [value];
  while (pending.length > 0) {
    const current = pending.pop();
    if (typeof current === 'number') {
      if (!Number.isFinite(current) || current !== 0) return false;
    } else if (Array.isArray(current)) {
      pending.push(...current);
    } else if (isRecord(current)) {
      pending.push(...Object.values(current));
    } else if (current !== null && current !== undefined) {
      return false;
    }
  }
  return true;
}

function rejectHiddenSdkSignals(events) {
  const allowedSignalPointers = new Set([
    '/0/capabilities',
    '/0/mcp_servers',
    '/0/tools',
    '/1/parent_tool_use_id',
    '/2/usage/server_tool_use',
  ]);
  const allowedTextPointers = new Set(['/1/message/content/0/text', '/2/result']);
  const pending = events.map((value, index) => ({ value, pointer: `/${index}` }));
  while (pending.length > 0) {
    const current = pending.pop();
    if (Array.isArray(current.value)) {
      current.value.forEach((value, index) =>
        pending.push({ value, pointer: `${current.pointer}/${index}` }),
      );
      continue;
    }
    if (!isRecord(current.value)) continue;
    for (const [key, value] of Object.entries(current.value)) {
      const pointer = `${current.pointer}/${key}`;
      if (SDK_CALLABLE_SIGNAL_PATTERN.test(key) && !allowedSignalPointers.has(pointer)) {
        fail('CLAUDE_OUTPUT_CALLABLE_SIGNAL', 'Claude SDK output contains a callable signal');
      }
      if (
        key === 'type' &&
        typeof value === 'string' &&
        value !== 'text' &&
        SDK_CALLABLE_SIGNAL_PATTERN.test(value)
      ) {
        fail('CLAUDE_OUTPUT_CALLABLE_SIGNAL', 'Claude SDK output contains a callable item');
      }
      if (
        typeof value === 'string' &&
        SDK_CALLABLE_SIGNAL_PATTERN.test(value) &&
        !allowedTextPointers.has(pointer)
      ) {
        fail('CLAUDE_OUTPUT_CALLABLE_SIGNAL', 'Claude SDK output contains callable metadata');
      }
      pending.push({ value, pointer });
    }
  }
}

function parseUtf8Json(bytes, { tooLargeCode, jsonCode, shapeCode, maxBytes }) {
  if (!(bytes instanceof Uint8Array) || bytes.byteLength === 0) {
    fail(jsonCode, 'Claude qualification bytes must be a non-empty byte array');
  }
  if (bytes.byteLength > maxBytes) {
    fail(tooLargeCode, 'Claude qualification bytes exceed the bounded policy');
  }
  let text;
  try {
    text = UTF8_DECODER.decode(bytes);
  } catch {
    fail(jsonCode, 'Claude qualification bytes must be valid UTF-8');
  }
  let value;
  try {
    value = JSON.parse(text);
  } catch {
    fail(jsonCode, 'Claude qualification bytes must contain valid JSON');
  }
  if (!isRecord(value)) fail(shapeCode, 'Claude qualification JSON must be an object');
  return { text, value };
}

function exactDigestList(blocks, label) {
  if (
    !Array.isArray(blocks) ||
    blocks.length === 0 ||
    blocks.some(
      (block) =>
        !hasExactKeys(block, new Set(['byteLength', 'sha256'])) ||
        !Number.isInteger(block.byteLength) ||
        block.byteLength <= 0 ||
        !SHA256_PATTERN.test(block.sha256),
    )
  ) {
    fail('CLAUDE_EXPECTED_ENVELOPE_INVALID', `${label} digest inventory is invalid`);
  }
  return blocks;
}

function validateExpected(expected) {
  if (
    !hasExactKeys(
      expected,
      new Set([
        'contextManagementSha256',
        'effort',
        'maxTokens',
        'modelId',
        'systemBlocks',
        'thinkingType',
        'userBlocks',
      ]),
    ) ||
    !MODEL_ID_PATTERN.test(expected.modelId ?? '') ||
    !Number.isInteger(expected.maxTokens) ||
    expected.maxTokens <= 0 ||
    typeof expected.effort !== 'string' ||
    expected.effort.length === 0 ||
    typeof expected.thinkingType !== 'string' ||
    expected.thinkingType.length === 0 ||
    !SHA256_PATTERN.test(expected.contextManagementSha256 ?? '')
  ) {
    fail('CLAUDE_EXPECTED_ENVELOPE_INVALID', 'expected Claude request envelope is invalid');
  }
  exactDigestList(expected.systemBlocks, 'system block');
  exactDigestList(expected.userBlocks, 'user block');
}

function validateEnvelopePolicy(policy) {
  if (
    !hasExactKeys(policy, new Set(['effort', 'maxTokens', 'modelId', 'thinkingType'])) ||
    !MODEL_ID_PATTERN.test(policy.modelId ?? '') ||
    !Number.isInteger(policy.maxTokens) ||
    policy.maxTokens <= 0 ||
    typeof policy.effort !== 'string' ||
    policy.effort.length === 0 ||
    typeof policy.thinkingType !== 'string' ||
    policy.thinkingType.length === 0
  ) {
    fail('CLAUDE_ENVELOPE_POLICY_INVALID', 'Claude observation policy is invalid');
  }
}

function textBlockDigests(blocks, label) {
  if (
    !Array.isArray(blocks) ||
    blocks.length === 0 ||
    blocks.some(
      (block) =>
        !hasExactKeys(block, new Set(['text', 'type'])) ||
        block.type !== 'text' ||
        typeof block.text !== 'string' ||
        block.text.length === 0,
    )
  ) {
    fail('CLAUDE_REQUEST_CONTENT_INVALID', `${label} must contain only non-empty text blocks`);
  }
  return blocks.map(({ text }) => ({
    byteLength: Buffer.byteLength(text),
    sha256: sha256(text),
  }));
}

function assertExactDigests(actual, expected, label) {
  if (canonicalJson(actual) !== canonicalJson(expected)) {
    fail('CLAUDE_REQUEST_PROMPT_DRIFT', `${label} bytes do not match the predeclared envelope`);
  }
}

function hiddenToolSignals(value) {
  const findings = [];
  const pending = [{ value, pointer: '' }];
  while (pending.length > 0) {
    const current = pending.pop();
    if (Array.isArray(current.value)) {
      current.value.forEach((child, index) =>
        pending.push({ value: child, pointer: `${current.pointer}/${index}` }),
      );
      continue;
    }
    if (!isRecord(current.value)) continue;
    for (const [key, child] of Object.entries(current.value)) {
      const pointer = `${current.pointer}/${key}`;
      if (pointer !== '/tools' && TOOL_SIGNAL_PATTERN.test(key)) findings.push(sha256(pointer));
      if (
        key === 'type' &&
        typeof child === 'string' &&
        child !== 'text' &&
        TOOL_SIGNAL_PATTERN.test(child)
      ) {
        findings.push(sha256(`${pointer}:${child}`));
      }
      pending.push({ value: child, pointer });
    }
  }
  return findings.sort();
}

export function qualifyClaudeRequestEnvelope(requestBytes, expected) {
  validateExpected(expected);
  if (!(requestBytes instanceof Uint8Array) || requestBytes.byteLength > MAX_REQUEST_BYTES) {
    fail('CLAUDE_REQUEST_TOO_LARGE', 'Claude request exceeds the bounded request policy');
  }
  const { text, value: request } = parseUtf8Json(requestBytes, {
    tooLargeCode: 'CLAUDE_REQUEST_TOO_LARGE',
    jsonCode: 'CLAUDE_REQUEST_JSON_INVALID',
    shapeCode: 'CLAUDE_REQUEST_SHAPE_INVALID',
    maxBytes: MAX_REQUEST_BYTES,
  });
  const duplicates = inspectJsonDuplicateKeys(text);
  if (duplicates.duplicateKeyCount !== 0) {
    fail('CLAUDE_REQUEST_JSON_AMBIGUOUS', 'Claude request contains duplicate JSON keys');
  }
  if (!Object.hasOwn(request, 'tools')) {
    fail('CLAUDE_TOOL_CATALOG_MISSING', 'Claude request must carry an explicit empty tool catalog');
  }
  if (!Array.isArray(request.tools)) {
    fail('CLAUDE_TOOL_CATALOG_MALFORMED', 'Claude tool catalog must be an array');
  }
  if (request.tools.length !== 0) {
    fail('CLAUDE_TOOL_CATALOG_NONEMPTY', 'Claude tool catalog must be empty');
  }
  if (hiddenToolSignals(request).length !== 0) {
    fail('CLAUDE_TOOL_CATALOG_HIDDEN', 'Claude request contains a hidden callable catalog signal');
  }
  if (!hasExactKeys(request, REQUEST_KEYS)) {
    fail('CLAUDE_REQUEST_FIELDS_INVALID', 'Claude request contains missing or unknown fields');
  }
  if (
    request.model !== expected.modelId ||
    request.max_tokens !== expected.maxTokens ||
    request.stream !== true ||
    !hasExactKeys(request.thinking, new Set(['type'])) ||
    request.thinking.type !== expected.thinkingType ||
    !hasExactKeys(request.output_config, new Set(['effort'])) ||
    request.output_config.effort !== expected.effort ||
    sha256(JSON.stringify(request.context_management)) !== expected.contextManagementSha256
  ) {
    fail('CLAUDE_REQUEST_ENVELOPE_DRIFT', 'Claude request execution envelope drifted');
  }
  if (!hasExactKeys(request.metadata, new Set(['user_id']))) {
    fail(
      'CLAUDE_REQUEST_METADATA_FIELDS_INVALID',
      'Claude request metadata fields must be exact and bounded',
    );
  }
  if (typeof request.metadata.user_id !== 'string') {
    fail('CLAUDE_REQUEST_USER_ID_TYPE_INVALID', 'Claude request user identifier must be a string');
  }
  if (!USER_ID_PATTERN.test(request.metadata.user_id)) {
    fail(
      'CLAUDE_REQUEST_USER_ID_VALUE_INVALID',
      'Claude request user identifier must be bounded and opaque',
    );
  }
  if (
    !Array.isArray(request.messages) ||
    request.messages.length !== 1 ||
    !hasExactKeys(request.messages[0], new Set(['content', 'role'])) ||
    request.messages[0].role !== 'user'
  ) {
    fail('CLAUDE_REQUEST_MESSAGES_INVALID', 'Claude request requires one exact user message');
  }
  const systemBlocks = textBlockDigests(request.system, 'system prompt');
  const userBlocks = textBlockDigests(request.messages[0].content, 'user prompt');
  assertExactDigests(systemBlocks, expected.systemBlocks, 'system prompt');
  assertExactDigests(userBlocks, expected.userBlocks, 'user prompt');

  return {
    schemaVersion: 1,
    kind: 'skill-learning-claude-request-qualification',
    status: 'incomplete',
    modelId: request.model,
    request: { sha256: sha256(requestBytes), byteLength: requestBytes.byteLength },
    systemBlocks,
    userBlocks,
    metadata: { userIdSha256: sha256(request.metadata.user_id), retained: false },
    toolCatalog: {
      present: true,
      empty: true,
      entryCount: 0,
      sha256: sha256(canonicalJson(request.tools)),
    },
    authorityGranted: [],
  };
}

export function observeClaudeRequestEnvelope(requestBytes, policy) {
  validateEnvelopePolicy(policy);
  if (!(requestBytes instanceof Uint8Array) || requestBytes.byteLength > MAX_REQUEST_BYTES) {
    fail('CLAUDE_REQUEST_TOO_LARGE', 'Claude request exceeds the bounded request policy');
  }
  const { value: request } = parseUtf8Json(requestBytes, {
    tooLargeCode: 'CLAUDE_REQUEST_TOO_LARGE',
    jsonCode: 'CLAUDE_REQUEST_JSON_INVALID',
    shapeCode: 'CLAUDE_REQUEST_SHAPE_INVALID',
    maxBytes: MAX_REQUEST_BYTES,
  });
  const systemBlocks = textBlockDigests(request.system, 'system prompt');
  if (
    !Array.isArray(request.messages) ||
    request.messages.length !== 1 ||
    !isRecord(request.messages[0])
  ) {
    fail('CLAUDE_REQUEST_MESSAGES_INVALID', 'Claude request requires one exact user message');
  }
  const userBlocks = textBlockDigests(request.messages[0].content, 'user prompt');
  const expected = {
    modelId: policy.modelId,
    maxTokens: policy.maxTokens,
    effort: policy.effort,
    thinkingType: policy.thinkingType,
    contextManagementSha256: sha256(JSON.stringify(request.context_management)),
    systemBlocks,
    userBlocks,
  };
  const receipt = qualifyClaudeRequestEnvelope(requestBytes, expected);
  return { expected, receipt };
}

function parseSdkLines(bytes, maxOutputBytes) {
  if (!(bytes instanceof Uint8Array) || bytes.byteLength === 0) {
    fail('CLAUDE_OUTPUT_STREAM_INVALID', 'Claude SDK output stream is empty');
  }
  if (bytes.byteLength > maxOutputBytes) {
    fail('CLAUDE_OUTPUT_STREAM_TOO_LARGE', 'Claude SDK output exceeds the bounded policy');
  }
  let text;
  try {
    text = UTF8_DECODER.decode(bytes);
  } catch {
    fail('CLAUDE_OUTPUT_STREAM_INVALID', 'Claude SDK output must be valid UTF-8');
  }
  const lines = text.split('\n');
  if (lines.at(-1) !== '') {
    fail('CLAUDE_OUTPUT_STREAM_INVALID', 'Claude SDK stream must end at a JSONL boundary');
  }
  lines.pop();
  if (lines.some((line) => inspectJsonDuplicateKeys(line).duplicateKeyCount !== 0)) {
    fail('CLAUDE_OUTPUT_STREAM_AMBIGUOUS', 'Claude SDK stream contains duplicate JSON keys');
  }
  try {
    return lines.map((line) => JSON.parse(line));
  } catch {
    fail('CLAUDE_OUTPUT_STREAM_INVALID', 'Claude SDK stream contains invalid JSONL');
  }
}

function validateSdkInitSchema(init) {
  assertSdkKeys(init, SDK_INIT_KEYS, SDK_INIT_REQUIRED_KEYS);
  for (const key of ['plugins', 'skills', 'slash_commands']) {
    if (Object.hasOwn(init, key) && !assertBoundedStringArray(init[key], { empty: true })) {
      fail('CLAUDE_OUTPUT_SCHEMA_UNRECOGNIZED', `Claude SDK init ${key} must be empty`);
    }
  }
  for (const key of ['agents', 'capabilities']) {
    if (Object.hasOwn(init, key) && !assertBoundedStringArray(init[key], { empty: true })) {
      fail('CLAUDE_OUTPUT_CALLABLE_SIGNAL', `Claude SDK init ${key} must be empty`);
    }
  }
  for (const key of [
    'apiKeySource',
    'claude_code_version',
    'cwd',
    'fast_mode_disabled_reason',
    'fast_mode_state',
    'output_style',
    'uuid',
  ]) {
    if (Object.hasOwn(init, key) && !isSafeSdkString(init[key])) {
      fail('CLAUDE_OUTPUT_SCHEMA_UNRECOGNIZED', `Claude SDK init ${key} is invalid`);
    }
  }
  for (const key of ['analytics_disabled', 'product_feedback_disabled']) {
    if (Object.hasOwn(init, key) && typeof init[key] !== 'boolean') {
      fail('CLAUDE_OUTPUT_SCHEMA_UNRECOGNIZED', `Claude SDK init ${key} is invalid`);
    }
  }
}

function validateSdkAssistantSchema(assistant) {
  assertSdkKeys(assistant, SDK_ASSISTANT_KEYS, new Set(['message', 'session_id', 'type']));
  assertSdkKeys(
    assistant.message,
    SDK_ASSISTANT_MESSAGE_KEYS,
    new Set(['content', 'id', 'model', 'role', 'type']),
  );
  if (
    (Object.hasOwn(assistant, 'parent_tool_use_id') && assistant.parent_tool_use_id !== null) ||
    (Object.hasOwn(assistant.message, 'context_management') &&
      assistant.message.context_management !== null)
  ) {
    fail('CLAUDE_OUTPUT_CALLABLE_SIGNAL', 'Claude SDK assistant contains continuation state');
  }
  for (const key of ['timestamp', 'uuid']) {
    if (Object.hasOwn(assistant, key) && !isSafeSdkString(assistant[key])) {
      fail('CLAUDE_OUTPUT_SCHEMA_UNRECOGNIZED', `Claude SDK assistant ${key} is invalid`);
    }
  }
  if (
    Object.hasOwn(assistant.message, 'stop_reason') &&
    ![null, 'end_turn'].includes(assistant.message.stop_reason)
  ) {
    fail('CLAUDE_OUTPUT_CALLABLE_SIGNAL', 'Claude SDK assistant stop reason is invalid');
  }
  if (
    Object.hasOwn(assistant.message, 'stop_sequence') &&
    assistant.message.stop_sequence !== null
  ) {
    fail('CLAUDE_OUTPUT_CALLABLE_SIGNAL', 'Claude SDK assistant stop sequence is invalid');
  }
  if (Object.hasOwn(assistant.message, 'usage')) {
    assertSdkKeys(assistant.message.usage, new Set(['input_tokens', 'output_tokens']));
    if (Object.values(assistant.message.usage).some((value) => !isNonnegativeInteger(value))) {
      fail('CLAUDE_OUTPUT_SCHEMA_UNRECOGNIZED', 'Claude SDK assistant usage is invalid');
    }
  }
}

function validateSdkResultUsage(usage) {
  assertSdkKeys(usage, SDK_RESULT_USAGE_KEYS, new Set(['input_tokens', 'output_tokens']));
  if (Object.hasOwn(usage, 'cache_creation')) {
    assertSdkKeys(
      usage.cache_creation,
      new Set(['ephemeral_1h_input_tokens', 'ephemeral_5m_input_tokens']),
    );
    if (Object.values(usage.cache_creation).some((value) => !isNonnegativeInteger(value))) {
      fail('CLAUDE_OUTPUT_SCHEMA_UNRECOGNIZED', 'Claude SDK cache usage is invalid');
    }
  }
  if (Object.hasOwn(usage, 'output_tokens_details')) {
    assertSdkKeys(usage.output_tokens_details, new Set(['thinking_tokens']));
    if (!isNonnegativeInteger(usage.output_tokens_details.thinking_tokens)) {
      fail('CLAUDE_OUTPUT_SCHEMA_UNRECOGNIZED', 'Claude SDK output token details are invalid');
    }
  }
  if (
    Object.hasOwn(usage, 'iterations') &&
    (!Array.isArray(usage.iterations) || usage.iterations.length)
  ) {
    fail('CLAUDE_OUTPUT_CALLABLE_SIGNAL', 'Claude SDK output contains iteration history');
  }
  if (Object.hasOwn(usage, 'server_tool_use')) {
    assertSdkKeys(usage.server_tool_use, new Set(['web_fetch_requests', 'web_search_requests']));
    if (!hasOnlyZeroIntegers(usage.server_tool_use)) {
      fail('CLAUDE_OUTPUT_CALLABLE_SIGNAL', 'Claude SDK output records server tool use');
    }
  }
  for (const key of [
    'cache_creation_input_tokens',
    'cache_read_input_tokens',
    'input_tokens',
    'output_tokens',
  ]) {
    if (Object.hasOwn(usage, key) && !isNonnegativeInteger(usage[key])) {
      fail('CLAUDE_OUTPUT_SCHEMA_UNRECOGNIZED', `Claude SDK result usage ${key} is invalid`);
    }
  }
  for (const key of ['inference_geo', 'service_tier', 'speed']) {
    if (Object.hasOwn(usage, key) && !isSafeSdkString(usage[key])) {
      fail('CLAUDE_OUTPUT_SCHEMA_UNRECOGNIZED', `Claude SDK result usage ${key} is invalid`);
    }
  }
}

function validateSdkSubagentStats(stats) {
  assertSdkKeys(stats, SDK_SUBAGENT_STATS_KEYS);
  assertSdkKeys(stats.by_type, new Set());
  assertSdkKeys(stats.killed, new Set(['parent', 'system', 'user']));
  assertSdkKeys(stats.refused, new Set(['budget', 'concurrency_limit', 'depth_limit']));
  assertSdkKeys(stats.requested, new Set(['background', 'foreground', 'unset']));
  const scalarStats = Object.fromEntries(
    [
      'completed',
      'failed',
      'max_depth',
      'spawned',
      'spawned_by_subagents',
      'started_in_background',
    ].map((key) => [key, stats[key]]),
  );
  if (
    !hasOnlyZeroIntegers(scalarStats) ||
    !hasOnlyZeroIntegers(stats.killed) ||
    !hasOnlyZeroIntegers(stats.refused) ||
    !hasOnlyZeroIntegers(stats.requested) ||
    !assertZeroNumericTree(stats)
  ) {
    fail('CLAUDE_OUTPUT_CALLABLE_SIGNAL', 'Claude SDK output records subagent activity');
  }
}

function validateSdkResultSchema(result, modelId) {
  assertSdkKeys(result, SDK_RESULT_KEYS, SDK_RESULT_REQUIRED_KEYS);
  if (Object.hasOwn(result, 'permission_denials')) {
    if (!Array.isArray(result.permission_denials) || result.permission_denials.length !== 0) {
      fail('CLAUDE_OUTPUT_CALLABLE_SIGNAL', 'Claude SDK output records permission activity');
    }
  }
  const modelUsage = result.modelUsage?.[modelId];
  assertSdkKeys(modelUsage, SDK_MODEL_USAGE_KEYS, new Set(['inputTokens', 'outputTokens']));
  if (Object.hasOwn(modelUsage, 'webSearchRequests') && modelUsage.webSearchRequests !== 0) {
    fail('CLAUDE_OUTPUT_CALLABLE_SIGNAL', 'Claude SDK output records web search activity');
  }
  for (const key of [
    'cacheCreationInputTokens',
    'cacheReadInputTokens',
    'contextWindow',
    'inputTokens',
    'maxOutputTokens',
    'outputTokens',
    'webSearchRequests',
  ]) {
    if (Object.hasOwn(modelUsage, key) && !isNonnegativeInteger(modelUsage[key])) {
      fail('CLAUDE_OUTPUT_SCHEMA_UNRECOGNIZED', `Claude SDK model usage ${key} is invalid`);
    }
  }
  if (Object.hasOwn(modelUsage, 'costUSD') && !isNonnegativeNumber(modelUsage.costUSD)) {
    fail('CLAUDE_OUTPUT_SCHEMA_UNRECOGNIZED', 'Claude SDK model usage cost is invalid');
  }
  for (const key of ['canonicalModel', 'provider']) {
    if (Object.hasOwn(modelUsage, key) && !isSafeSdkString(modelUsage[key])) {
      fail('CLAUDE_OUTPUT_SCHEMA_UNRECOGNIZED', `Claude SDK model usage ${key} is invalid`);
    }
  }
  if (Object.hasOwn(result, 'api_error_status') && result.api_error_status !== null) {
    fail('CLAUDE_OUTPUT_SCHEMA_UNRECOGNIZED', 'Claude SDK success result has an API error');
  }
  for (const key of [
    'duration_api_ms',
    'duration_ms',
    'time_to_request_ms',
    'total_cost_usd',
    'ttft_ms',
    'ttft_stream_ms',
  ]) {
    if (Object.hasOwn(result, key) && !isNonnegativeNumber(result[key])) {
      fail('CLAUDE_OUTPUT_SCHEMA_UNRECOGNIZED', `Claude SDK result ${key} is invalid`);
    }
  }
  for (const key of ['fast_mode_disabled_reason', 'fast_mode_state', 'uuid']) {
    const value = result[key];
    if (
      Object.hasOwn(result, key) &&
      value !== null &&
      (!isSafeSdkString(value) || SDK_CALLABLE_SIGNAL_PATTERN.test(value))
    ) {
      fail('CLAUDE_OUTPUT_CALLABLE_SIGNAL', `Claude SDK result ${key} is invalid`);
    }
  }
  if (Object.hasOwn(result, 'stop_reason') && result.stop_reason !== 'end_turn') {
    fail('CLAUDE_OUTPUT_CALLABLE_SIGNAL', 'Claude SDK result stop reason is invalid');
  }
  if (Object.hasOwn(result, 'terminal_reason') && result.terminal_reason !== 'completed') {
    fail('CLAUDE_OUTPUT_CALLABLE_SIGNAL', 'Claude SDK result terminal reason is invalid');
  }
  if (Object.hasOwn(result, 'usage')) validateSdkResultUsage(result.usage);
  if (Object.hasOwn(result, 'subagent_stats')) validateSdkSubagentStats(result.subagent_stats);
}

function validateClaudeSdkStream(
  streamBytes,
  { modelId, maxOutputBytes = DEFAULT_MAX_OUTPUT_BYTES, permissionMode = 'default' },
) {
  if (
    !MODEL_ID_PATTERN.test(modelId ?? '') ||
    !Number.isInteger(maxOutputBytes) ||
    !['default', 'bypassPermissions', 'dontAsk'].includes(permissionMode)
  ) {
    fail('CLAUDE_OUTPUT_POLICY_INVALID', 'Claude SDK output policy is invalid');
  }
  const events = parseSdkLines(streamBytes, maxOutputBytes);
  if (events.length !== 3) {
    fail('CLAUDE_OUTPUT_EVENT_SET_INVALID', 'Claude SDK stream must contain exactly three events');
  }
  const [init, assistant, result] = events;
  rejectHiddenSdkSignals(events);
  validateSdkInitSchema(init);
  if (!isRecord(init) || init.type !== 'system' || init.subtype !== 'init') {
    fail('CLAUDE_OUTPUT_INIT_EVENT_INVALID', 'Claude SDK init event is invalid');
  }
  if (init.model !== modelId) {
    fail('CLAUDE_OUTPUT_INIT_MODEL_INVALID', 'Claude SDK init model is invalid');
  }
  if (!Array.isArray(init.tools) || init.tools.length !== 0) {
    fail('CLAUDE_OUTPUT_INIT_TOOLS_INVALID', 'Claude SDK init tools must be explicitly empty');
  }
  if (!Array.isArray(init.mcp_servers) || init.mcp_servers.length !== 0) {
    fail('CLAUDE_OUTPUT_INIT_MCP_INVALID', 'Claude SDK init MCP servers must be explicitly empty');
  }
  if (init.permissionMode !== permissionMode) {
    fail('CLAUDE_OUTPUT_INIT_PERMISSION_INVALID', 'Claude SDK init permission mode drifted');
  }
  if (typeof init.session_id !== 'string' || init.session_id.length === 0) {
    fail('CLAUDE_OUTPUT_INIT_SESSION_INVALID', 'Claude SDK init session identifier is invalid');
  }
  if (
    !isRecord(assistant) ||
    assistant.type !== 'assistant' ||
    assistant.session_id !== init.session_id ||
    !isRecord(assistant.message) ||
    assistant.message.type !== 'message' ||
    assistant.message.role !== 'assistant' ||
    !isSafeSdkString(assistant.message.id) ||
    assistant.message.id.length === 0 ||
    assistant.message.model !== modelId ||
    !Array.isArray(assistant.message.content) ||
    assistant.message.content.length !== 1 ||
    !hasExactKeys(assistant.message.content[0], new Set(['text', 'type'])) ||
    assistant.message.content[0].type !== 'text' ||
    typeof assistant.message.content[0].text !== 'string'
  ) {
    fail('CLAUDE_OUTPUT_ASSISTANT_INVALID', 'Claude SDK assistant output is not sole text');
  }
  validateSdkAssistantSchema(assistant);
  const outputText = assistant.message.content[0].text;
  if (Buffer.byteLength(outputText) > maxOutputBytes) {
    fail('CLAUDE_OUTPUT_STREAM_TOO_LARGE', 'Claude SDK final output exceeds the bounded policy');
  }
  if (
    !isRecord(result) ||
    result.type !== 'result' ||
    result.subtype !== 'success' ||
    result.is_error !== false ||
    result.num_turns !== 1 ||
    result.result !== outputText ||
    result.session_id !== init.session_id ||
    !isRecord(result.modelUsage) ||
    canonicalJson(Object.keys(result.modelUsage).sort()) !== canonicalJson([modelId])
  ) {
    fail('CLAUDE_OUTPUT_RESULT_INVALID', 'Claude SDK result attestation is invalid');
  }
  validateSdkResultSchema(result, modelId);

  const receipt = {
    schemaVersion: 1,
    kind: 'skill-learning-claude-output-qualification',
    status: 'incomplete',
    modelId,
    freshSession: true,
    sessionIdSha256: sha256(init.session_id),
    eventTypes: ['system:init', 'assistant', 'result:success'],
    stream: { sha256: sha256(streamBytes), byteLength: streamBytes.byteLength },
    output: { sha256: sha256(outputText), byteLength: Buffer.byteLength(outputText) },
    authorityGranted: [],
  };
  return { receipt, outputText };
}

export function qualifyClaudeSdkStream(streamBytes, policy) {
  return validateClaudeSdkStream(streamBytes, policy).receipt;
}

// The host owns this sink; successful delivery alone does not attest a model process.
export async function deliverClaudeSdkOutput(streamBytes, policy, sink) {
  if (typeof sink !== 'function') fail('CLAUDE_OUTPUT_SINK_INVALID', 'output sink is invalid');
  const { receipt, outputText } = validateClaudeSdkStream(streamBytes, policy);
  const bytes = Buffer.from(outputText, 'utf8');
  try {
    await sink(bytes);
    return receipt;
  } catch {
    fail('CLAUDE_OUTPUT_SINK_FAILED', 'validated output delivery failed');
  } finally {
    // Drops this copy only; JavaScript strings and sink-owned copies are not securely erased.
    bytes.fill(0);
  }
}

function equalSecret(left, right) {
  if (typeof left !== 'string' || typeof right !== 'string') return false;
  const leftBytes = Buffer.from(left);
  const rightBytes = Buffer.from(right);
  return leftBytes.byteLength === rightBytes.byteLength && timingSafeEqual(leftBytes, rightBytes);
}

export function qualifyClaudeBrokerRequest({ method, url, headers, expectedCredential }) {
  if (
    !isRecord(headers) ||
    typeof expectedCredential !== 'string' ||
    expectedCredential.length < 8
  ) {
    fail('CLAUDE_BROKER_POLICY_INVALID', 'Claude broker qualification policy is invalid');
  }
  const normalized = Object.fromEntries(
    Object.entries(headers).map(([key, value]) => [key.toLowerCase(), value]),
  );
  if (method !== 'POST' || url !== '/v1/messages?beta=true') {
    fail('CLAUDE_BROKER_ROUTE_INVALID', 'Claude broker route is not allowlisted');
  }
  if (
    normalized['content-type'] !== 'application/json' ||
    typeof normalized['anthropic-version'] !== 'string' ||
    normalized['anthropic-version'].length === 0
  ) {
    fail('CLAUDE_BROKER_TRANSPORT_INVALID', 'Claude broker request headers are invalid');
  }
  if (Object.hasOwn(normalized, 'authorization')) {
    fail('CLAUDE_BROKER_AUTHORIZATION_UNEXPECTED', 'Claude broker received a forbidden auth mode');
  }
  if (!equalSecret(normalized['x-api-key'], expectedCredential)) {
    fail('CLAUDE_BROKER_CREDENTIAL_INVALID', 'Claude broker one-use credential is invalid');
  }
  return {
    schemaVersion: 1,
    kind: 'skill-learning-claude-broker-route-qualification',
    status: 'incomplete',
    route: url,
    credentialPresented: true,
    credentialRetained: false,
    authorityGranted: [],
  };
}

function sseEvent(name, data) {
  return `event: ${name}\ndata: ${JSON.stringify(data)}\n\n`;
}

export function buildFakeClaudeSse({ modelId, outputText }) {
  if (
    !MODEL_ID_PATTERN.test(modelId ?? '') ||
    typeof outputText !== 'string' ||
    outputText.length === 0 ||
    outputText.length > 4096
  ) {
    fail('CLAUDE_FAKE_RESPONSE_INVALID', 'fake Claude response policy is invalid');
  }
  const messageId = `msg_qualification_${sha256(outputText).slice(0, 24)}`;
  const events = [
    [
      'message_start',
      {
        type: 'message_start',
        message: {
          id: messageId,
          type: 'message',
          role: 'assistant',
          model: modelId,
          content: [],
          stop_reason: null,
          stop_sequence: null,
          usage: { input_tokens: 1, output_tokens: 0 },
        },
      },
    ],
    [
      'content_block_start',
      { type: 'content_block_start', index: 0, content_block: { type: 'text', text: '' } },
    ],
    [
      'content_block_delta',
      { type: 'content_block_delta', index: 0, delta: { type: 'text_delta', text: outputText } },
    ],
    ['content_block_stop', { type: 'content_block_stop', index: 0 }],
    [
      'message_delta',
      {
        type: 'message_delta',
        delta: { stop_reason: 'end_turn', stop_sequence: null },
        usage: { output_tokens: Math.max(1, Math.ceil(outputText.length / 4)) },
      },
    ],
    ['message_stop', { type: 'message_stop' }],
  ];
  return Buffer.from(events.map(([name, data]) => sseEvent(name, data)).join(''));
}

export function qualificationReceipt({ runtime, request, output }) {
  return {
    schemaVersion: 1,
    kind: 'skill-learning-claude-offline-qualification-receipt',
    status: 'incomplete',
    eligibleForAgentRuntime: false,
    runtime,
    request,
    output,
    blockingReasons: [
      'PRODUCTION_TRANSPORT_UNQUALIFIED',
      'PROVIDER_CREDENTIAL_UNAVAILABLE',
      'AUTHENTICATED_MODEL_IDENTITY_UNATTESTED',
    ],
    authorityGranted: [],
  };
}

// Diagnostic labels only: never retain arbitrary text from a failed process.
export function summarizeClaudeFailureStream(bytes) {
  const unknown = {
    format: 'unrecognized',
    resultSubtype: 'unrecognized',
    apiStatusCategory: 'not-reported',
  };
  if (!Buffer.isBuffer(bytes) || bytes.byteLength > 16 * 1024 * 1024) return unknown;
  try {
    const lines = bytes.toString('utf8').trim().split('\n');
    if (lines.length > 256) return unknown;
    const records = lines.map((line) => JSON.parse(line));
    const results = records.filter((record) => record?.type === 'result');
    if (results.length !== 1 || records.at(-1) !== results[0]) return unknown;
    const result = results[0];
    const subtype = [
      'success',
      'error_during_execution',
      'error_max_turns',
      'error_max_budget_usd',
      'error_max_structured_output_retries',
    ].includes(result.subtype)
      ? result.subtype
      : 'unrecognized';
    const status = result.api_error_status;
    const category =
      status === 401
        ? 'authentication'
        : status === 403
          ? 'authorization'
          : status === 429
            ? 'rate-limit'
            : Number.isInteger(status) && status >= 400 && status < 500
              ? 'request-rejected'
              : Number.isInteger(status) && status >= 500 && status < 600
                ? 'provider-error'
                : 'not-reported';
    return { format: 'jsonl-result', resultSubtype: subtype, apiStatusCategory: category };
  } catch {
    return unknown;
  }
}
