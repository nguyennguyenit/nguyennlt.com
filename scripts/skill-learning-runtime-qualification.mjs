#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { closeSync, fstatSync, openSync, readSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { canonicalJson } from './lib/skill-learning-contract.mjs';

const MAX_REQUEST_BYTES = 1_048_576;
const MAX_REQUEST_DEPTH = 128;
const MAX_REQUEST_NODES = 100_000;
const SHA256_PATTERN = /^[a-f0-9]{64}$/;
const IMAGE_DIGEST_PATTERN = /^sha256:[a-f0-9]{64}$/;
const MUTABLE_ID_PATTERN = /\b(?:latest|default|current|auto)\b/i;
const MODEL_ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._:-]{0,159}$/;
const RUNTIME_VERSION_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._+-]{0,63} [0-9][A-Za-z0-9._+-]{0,54}$/;
const SENSITIVE_ID_PATTERN = /\b(?:sk[-_]|ghp_|github_pat_)[A-Za-z0-9_-]{16,}\b/i;
const CATALOG_SIGNAL_PATTERN = /(?:tool|function|callable|capabilit|catalog)/i;
const UTF8_DECODER = new TextDecoder('utf-8', { fatal: true });
export const AGENT_RUNTIME_TOOL_CATALOG_KEYS = Object.freeze([
  'tools',
  'additional_tools',
  'additionalTools',
  'functions',
  'tool_catalog',
  'toolCatalog',
  'available_tools',
  'availableTools',
  'function_tools',
]);
const TOOL_CATALOG_KEYS = new Set(AGENT_RUNTIME_TOOL_CATALOG_KEYS);
const ALLOWED_TOP_LEVEL_REQUEST_KEYS = new Set([
  'background',
  'client_metadata',
  'conversation',
  'include',
  'input',
  'instructions',
  'max_output_tokens',
  'metadata',
  'model',
  'parallel_tool_calls',
  'previous_response_id',
  'prompt_cache_key',
  'reasoning',
  'safety_identifier',
  'service_tier',
  'store',
  'stream',
  'temperature',
  'text',
  'tool_choice',
  'top_p',
  'truncation',
  'user',
  ...TOOL_CATALOG_KEYS,
]);
const KNOWN_CATALOG_CONTROL_KEYS = new Set([
  ...TOOL_CATALOG_KEYS,
  'function_call',
  'parallel_tool_calls',
  'parallelToolCalls',
  'tool_call_id',
  'tool_choice',
  'toolChoice',
]);
const KNOWN_CATALOG_TYPE_VALUES = new Set([
  'additional_tools',
  'computer_call',
  'computer_call_output',
  'custom_tool_call',
  'custom_tool_call_output',
  'function',
  'function_call',
  'function_call_output',
  'mcp_call',
  'mcp_call_output',
  'namespace',
  'web_search_call',
]);
const IDENTITY_KEYS = Object.freeze([
  'containerImageDigest',
  'executionConfigSha256',
  'modelId',
  'runtimeBinarySha256',
  'runtimeVersion',
]);

export class RuntimeQualificationError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'RuntimeQualificationError';
    this.code = code;
  }
}

function sha256(bytes) {
  return createHash('sha256').update(bytes).digest('hex');
}

function assertIdentity(identity) {
  if (!identity || typeof identity !== 'object' || Array.isArray(identity)) {
    throw new RuntimeQualificationError(
      'RUNTIME_IDENTITY_INVALID',
      'runtime identity must be an object',
    );
  }
  const actualKeys = Object.keys(identity).sort();
  if (canonicalJson(actualKeys) !== canonicalJson([...IDENTITY_KEYS].sort())) {
    throw new RuntimeQualificationError(
      'RUNTIME_IDENTITY_FIELDS',
      'runtime identity contains missing or unknown fields',
    );
  }
  if (
    typeof identity.runtimeVersion !== 'string' ||
    identity.runtimeVersion.trim().length === 0 ||
    identity.runtimeVersion.length > 120
  ) {
    throw new RuntimeQualificationError(
      'RUNTIME_VERSION_INVALID',
      'runtime version must be a bounded non-empty string',
    );
  }
  if (
    !RUNTIME_VERSION_PATTERN.test(identity.runtimeVersion) ||
    SENSITIVE_ID_PATTERN.test(identity.runtimeVersion)
  ) {
    throw new RuntimeQualificationError(
      'RUNTIME_IDENTITY_PRIVACY_INVALID',
      'runtime version must use the sanitized product-and-version format',
    );
  }
  for (const field of ['runtimeBinarySha256', 'executionConfigSha256']) {
    if (!SHA256_PATTERN.test(identity[field])) {
      throw new RuntimeQualificationError(
        'RUNTIME_IDENTITY_HASH_INVALID',
        `${field} must be a lowercase SHA-256 digest`,
      );
    }
  }
  if (!IMAGE_DIGEST_PATTERN.test(identity.containerImageDigest)) {
    throw new RuntimeQualificationError(
      'CONTAINER_IMAGE_DIGEST_INVALID',
      'container image must be pinned by SHA-256 digest',
    );
  }
  if (
    typeof identity.modelId !== 'string' ||
    identity.modelId.trim().length === 0 ||
    identity.modelId.length > 160 ||
    MUTABLE_ID_PATTERN.test(identity.modelId)
  ) {
    throw new RuntimeQualificationError(
      'MUTABLE_MODEL_ID',
      'model identity must be bounded and immutable',
    );
  }
  if (!MODEL_ID_PATTERN.test(identity.modelId) || SENSITIVE_ID_PATTERN.test(identity.modelId)) {
    throw new RuntimeQualificationError(
      'RUNTIME_IDENTITY_PRIVACY_INVALID',
      'model identity must use the sanitized immutable identifier format',
    );
  }
}

function assertBoundedRequestStructure(request) {
  const pending = [{ value: request, depth: 0 }];
  let visited = 0;

  while (pending.length > 0) {
    const { value, depth } = pending.pop();
    visited += 1;
    if (visited > MAX_REQUEST_NODES) {
      throw new RuntimeQualificationError(
        'REQUEST_STRUCTURE_TOO_LARGE',
        'model-facing request contains too many structured values',
      );
    }
    if (depth > MAX_REQUEST_DEPTH) {
      throw new RuntimeQualificationError(
        'REQUEST_NESTING_TOO_DEEP',
        'model-facing request nesting exceeds the qualification limit',
      );
    }
    if (Array.isArray(value)) {
      for (const child of value) pending.push({ value: child, depth: depth + 1 });
    } else if (value && typeof value === 'object') {
      for (const child of Object.values(value)) {
        pending.push({ value: child, depth: depth + 1 });
      }
    }
  }
}

export function inspectJsonDuplicateKeys(requestText) {
  const stack = [];
  let duplicateKeyCount = 0;
  let duplicateCatalogKeyCount = 0;

  for (let index = 0; index < requestText.length; index += 1) {
    const character = requestText[index];
    if (character === '"') {
      const start = index;
      index += 1;
      while (requestText[index] !== '"') {
        if (requestText[index] === '\\') index += 1;
        index += 1;
      }
      const context = stack.at(-1);
      if (context?.type === 'object' && context.expectingKey) {
        const key = JSON.parse(requestText.slice(start, index + 1));
        if (context.keys.has(key)) {
          duplicateKeyCount += 1;
          if (TOOL_CATALOG_KEYS.has(key)) duplicateCatalogKeyCount += 1;
        } else {
          context.keys.add(key);
        }
        context.expectingKey = false;
      }
      continue;
    }
    if (character === '{') {
      stack.push({ type: 'object', expectingKey: true, keys: new Set() });
    } else if (character === '[') {
      stack.push({ type: 'array' });
    } else if (character === '}' || character === ']') {
      stack.pop();
    } else if (character === ',' && stack.at(-1)?.type === 'object') {
      stack.at(-1).expectingKey = true;
    }
  }

  return { duplicateKeyCount, duplicateCatalogKeyCount };
}

function inspectToolCatalogs(request) {
  const catalogs = [];
  const unrecognizedCatalogSignals = [];
  let malformed = false;
  const pending = [{ value: request, pointer: '' }];

  while (pending.length > 0) {
    const { value, pointer } = pending.pop();
    if (Array.isArray(value)) {
      value.forEach((item, index) => pending.push({ value: item, pointer: `${pointer}/${index}` }));
      continue;
    }
    if (!value || typeof value !== 'object') continue;

    for (const [key, child] of Object.entries(value)) {
      const escapedKey = key.replaceAll('~', '~0').replaceAll('/', '~1');
      const childPointer = `${pointer}/${escapedKey}`;
      if (TOOL_CATALOG_KEYS.has(key)) {
        const locationHash = sha256(childPointer);
        if (!Array.isArray(child)) {
          malformed = true;
          catalogs.push({
            locationHash,
            entryCount: 0,
            valueHash: sha256(canonicalJson({ malformedType: typeof child })),
          });
        } else {
          catalogs.push({
            locationHash,
            entryCount: child.length,
            valueHash: sha256(canonicalJson(child)),
          });
        }
      } else if (CATALOG_SIGNAL_PATTERN.test(key) && !KNOWN_CATALOG_CONTROL_KEYS.has(key)) {
        unrecognizedCatalogSignals.push(sha256(`key:${childPointer}`));
      }
      if (
        key === 'type' &&
        typeof child === 'string' &&
        CATALOG_SIGNAL_PATTERN.test(child) &&
        !KNOWN_CATALOG_TYPE_VALUES.has(child)
      ) {
        unrecognizedCatalogSignals.push(sha256(`type:${pointer}`));
      }
      pending.push({ value: child, pointer: childPointer });
    }

    if (value.type === 'additional_tools' && !Object.hasOwn(value, 'tools')) {
      malformed = true;
      catalogs.push({
        locationHash: sha256(`${pointer}/tools`),
        entryCount: 0,
        valueHash: sha256(canonicalJson({ missing: true })),
      });
    }
  }
  const ordered = catalogs.sort((left, right) =>
    left.locationHash.localeCompare(right.locationHash),
  );
  const orderedSignals = unrecognizedCatalogSignals.sort();
  return {
    malformed,
    catalogs: ordered,
    unrecognizedCatalogSignals: orderedSignals,
    catalogArrayCount: ordered.length,
    nonEmptyCatalogCount: ordered.filter((item) => item.entryCount > 0).length,
    catalogEntryCount: ordered.reduce((total, item) => total + item.entryCount, 0),
  };
}

export function qualifyAgentRuntimeRequest(requestBytes, identity) {
  assertIdentity(identity);
  if (!(requestBytes instanceof Uint8Array) || requestBytes.byteLength === 0) {
    throw new RuntimeQualificationError(
      'REQUEST_BYTES_INVALID',
      'model-facing request bytes must be non-empty',
    );
  }
  if (requestBytes.byteLength > MAX_REQUEST_BYTES) {
    throw new RuntimeQualificationError(
      'REQUEST_BYTES_TOO_LARGE',
      `model-facing request exceeds ${MAX_REQUEST_BYTES} bytes`,
    );
  }

  let requestText;
  try {
    requestText = UTF8_DECODER.decode(requestBytes);
  } catch {
    throw new RuntimeQualificationError(
      'REQUEST_UTF8_INVALID',
      'model-facing request must use valid UTF-8',
    );
  }
  let request;
  try {
    request = JSON.parse(requestText);
  } catch {
    throw new RuntimeQualificationError(
      'REQUEST_JSON_INVALID',
      'model-facing request must be valid JSON',
    );
  }
  if (!request || typeof request !== 'object' || Array.isArray(request)) {
    throw new RuntimeQualificationError(
      'REQUEST_SHAPE_INVALID',
      'model-facing request must be a JSON object',
    );
  }
  const duplicates = inspectJsonDuplicateKeys(requestText);
  if (duplicates.duplicateKeyCount === 0 && request.model !== identity.modelId) {
    throw new RuntimeQualificationError(
      'MODEL_ID_MISMATCH',
      'model-facing request does not match the locked model identity',
    );
  }

  assertBoundedRequestStructure(request);
  const inspected = inspectToolCatalogs(request);
  const ambiguousCatalog = duplicates.duplicateCatalogKeyCount > 0;
  const ambiguousRequest = duplicates.duplicateKeyCount > 0;
  const unknownTopLevelKeys = Object.keys(request)
    .filter((key) => !ALLOWED_TOP_LEVEL_REQUEST_KEYS.has(key))
    .sort();
  const code = inspected.malformed
    ? 'BLOCKED_MALFORMED_TOOL_CATALOG'
    : ambiguousCatalog
      ? 'BLOCKED_AMBIGUOUS_TOOL_CATALOG'
      : ambiguousRequest
        ? 'BLOCKED_AMBIGUOUS_REQUEST_JSON'
        : unknownTopLevelKeys.length > 0 || inspected.unrecognizedCatalogSignals.length > 0
          ? 'BLOCKED_UNRECOGNIZED_REQUEST_FIELDS'
          : inspected.nonEmptyCatalogCount > 0
            ? 'BLOCKED_NONEMPTY_TOOL_CATALOG'
            : 'EMPTY_TOOL_CATALOG_REQUIRES_ADDITIONAL_ATTESTATION';
  const blocked =
    ambiguousCatalog ||
    ambiguousRequest ||
    inspected.malformed ||
    unknownTopLevelKeys.length > 0 ||
    inspected.unrecognizedCatalogSignals.length > 0 ||
    inspected.nonEmptyCatalogCount > 0;

  return {
    schemaVersion: 1,
    kind: 'skill-learning-runtime-qualification-receipt',
    scope: 'tool-catalog-only',
    status: blocked ? 'blocked' : 'incomplete',
    code,
    runtimeIdentity: { ...identity },
    request: {
      sha256: sha256(requestBytes),
      byteLength: requestBytes.byteLength,
    },
    toolCatalog: {
      empty:
        !ambiguousCatalog &&
        !ambiguousRequest &&
        !inspected.malformed &&
        unknownTopLevelKeys.length === 0 &&
        inspected.unrecognizedCatalogSignals.length === 0 &&
        inspected.nonEmptyCatalogCount === 0,
      catalogArrayCount: inspected.catalogArrayCount,
      nonEmptyCatalogCount: inspected.nonEmptyCatalogCount,
      catalogEntryCount: inspected.catalogEntryCount,
      catalogDigest: sha256(canonicalJson(inspected.catalogs)),
    },
    requestSchema: {
      duplicateKeyCount: duplicates.duplicateKeyCount,
      unrecognizedCatalogSignalCount: inspected.unrecognizedCatalogSignals.length,
      unrecognizedCatalogSignalDigest: sha256(canonicalJson(inspected.unrecognizedCatalogSignals)),
      unknownTopLevelFieldCount: unknownTopLevelKeys.length,
      unknownTopLevelFieldDigest: sha256(canonicalJson(unknownTopLevelKeys)),
    },
    eligibleForAgentRuntime: false,
    blockingReasons: [code],
    authorityGranted: [],
  };
}

function parseArguments(arguments_) {
  const names = new Map([
    ['--request', 'requestPath'],
    ['--runtime-version', 'runtimeVersion'],
    ['--runtime-binary-sha256', 'runtimeBinarySha256'],
    ['--container-image-digest', 'containerImageDigest'],
    ['--model-id', 'modelId'],
    ['--execution-config-sha256', 'executionConfigSha256'],
  ]);
  const parsed = {};
  for (let index = 0; index < arguments_.length; index += 2) {
    const flag = arguments_[index];
    const key = names.get(flag);
    const value = arguments_[index + 1];
    if (!key || typeof value !== 'string' || value.startsWith('--') || Object.hasOwn(parsed, key)) {
      throw new RuntimeQualificationError(
        'INVALID_ARGUMENT',
        'runtime qualification requires each declared flag exactly once',
      );
    }
    parsed[key] = value;
  }
  if (Object.keys(parsed).length !== names.size) {
    throw new RuntimeQualificationError(
      'INVALID_ARGUMENT',
      'runtime qualification requires request and immutable runtime identity flags',
    );
  }
  return parsed;
}

function readRequestBytes(requestPath) {
  let descriptor;
  try {
    descriptor = openSync(path.resolve(requestPath), 'r');
    const status = fstatSync(descriptor);
    if (!status.isFile()) {
      throw new RuntimeQualificationError(
        'REQUEST_FILE_INVALID',
        'model-facing request source must be a regular file',
      );
    }
    if (status.size > MAX_REQUEST_BYTES) {
      throw new RuntimeQualificationError(
        'REQUEST_BYTES_TOO_LARGE',
        `model-facing request exceeds ${MAX_REQUEST_BYTES} bytes`,
      );
    }
    const bounded = Buffer.allocUnsafe(MAX_REQUEST_BYTES + 1);
    let byteLength = 0;
    while (byteLength < bounded.byteLength) {
      const bytesRead = readSync(
        descriptor,
        bounded,
        byteLength,
        bounded.byteLength - byteLength,
        null,
      );
      if (bytesRead === 0) break;
      byteLength += bytesRead;
    }
    if (byteLength > MAX_REQUEST_BYTES) {
      throw new RuntimeQualificationError(
        'REQUEST_BYTES_TOO_LARGE',
        `model-facing request exceeds ${MAX_REQUEST_BYTES} bytes`,
      );
    }
    return Buffer.from(bounded.subarray(0, byteLength));
  } catch (error) {
    if (error instanceof RuntimeQualificationError) throw error;
    throw new RuntimeQualificationError(
      'REQUEST_READ_FAILED',
      'model-facing request could not be read',
    );
  } finally {
    if (descriptor !== undefined) {
      try {
        closeSync(descriptor);
      } catch {
        // Cleanup failure cannot change the already bounded request bytes.
      }
    }
  }
}

function main() {
  const parsed = parseArguments(process.argv.slice(2));
  const receipt = qualifyAgentRuntimeRequest(readRequestBytes(parsed.requestPath), {
    runtimeVersion: parsed.runtimeVersion,
    runtimeBinarySha256: parsed.runtimeBinarySha256,
    containerImageDigest: parsed.containerImageDigest,
    modelId: parsed.modelId,
    executionConfigSha256: parsed.executionConfigSha256,
  });
  process.stdout.write(`${canonicalJson(receipt)}\n`);
  process.exitCode = receipt.status === 'blocked' ? 2 : 3;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main();
  } catch (error) {
    const known = error instanceof RuntimeQualificationError;
    process.stderr.write(
      `${canonicalJson({
        error: known ? error.code : 'RUNTIME_QUALIFICATION_FAILED',
        message: known ? error.message : 'runtime qualification failed',
      })}\n`,
    );
    process.exitCode = 1;
  }
}
