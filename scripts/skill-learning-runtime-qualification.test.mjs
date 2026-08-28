import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import {
  RuntimeQualificationError,
  qualifyAgentRuntimeRequest,
} from './skill-learning-runtime-qualification.mjs';

const SHA = 'a'.repeat(64);
const IMAGE_DIGEST = `sha256:${'b'.repeat(64)}`;

function identity(overrides = {}) {
  return {
    runtimeVersion: 'codex-cli 0.149.0',
    runtimeBinarySha256: SHA,
    containerImageDigest: IMAGE_DIGEST,
    modelId: 'gpt-5.6-sol-2026-08-28',
    executionConfigSha256: 'c'.repeat(64),
    ...overrides,
  };
}

function requestBytes(value) {
  return Buffer.from(JSON.stringify(value));
}

test('blocks nested additional tool catalogs without exposing tool names or request bytes', () => {
  const receipt = qualifyAgentRuntimeRequest(
    requestBytes({
      model: 'gpt-5.6-sol-2026-08-28',
      input: [
        {
          type: 'additional_tools',
          role: 'developer',
          tools: [
            {
              type: 'namespace',
              name: 'functions',
              tools: [
                { type: 'function', name: 'exec' },
                { type: 'function', name: 'wait' },
              ],
            },
          ],
        },
      ],
    }),
    identity(),
  );

  assert.equal(receipt.status, 'blocked');
  assert.equal(receipt.code, 'BLOCKED_NONEMPTY_TOOL_CATALOG');
  assert.equal(receipt.toolCatalog.empty, false);
  assert.equal(receipt.toolCatalog.catalogArrayCount, 2);
  assert.equal(receipt.toolCatalog.nonEmptyCatalogCount, 2);
  assert.equal(receipt.toolCatalog.catalogEntryCount, 3);
  assert.equal(receipt.eligibleForAgentRuntime, false);
  assert.deepEqual(receipt.authorityGranted, []);
  assert.doesNotMatch(JSON.stringify(receipt), /"(?:functions|exec|wait|additional_tools)"/);
});

test('blocks top-level function and built-in tool entries', () => {
  const receipt = qualifyAgentRuntimeRequest(
    requestBytes({
      model: 'skill-learning-canary-20260828',
      input: [],
      tools: [{ type: 'function', name: 'update_plan' }, { type: 'web_search' }],
    }),
    identity({ modelId: 'skill-learning-canary-20260828' }),
  );

  assert.equal(receipt.status, 'blocked');
  assert.equal(receipt.code, 'BLOCKED_NONEMPTY_TOOL_CATALOG');
  assert.equal(receipt.toolCatalog.catalogArrayCount, 1);
  assert.equal(receipt.toolCatalog.catalogEntryCount, 2);
});

test('blocks alternate additional-tools fields recursively', () => {
  const receipt = qualifyAgentRuntimeRequest(
    requestBytes({
      model: 'skill-learning-canary-20260828',
      input: [{ payload: { additional_tools: [{ type: 'web_search' }] } }],
    }),
    identity({ modelId: 'skill-learning-canary-20260828' }),
  );

  assert.equal(receipt.status, 'blocked');
  assert.equal(receipt.code, 'BLOCKED_NONEMPTY_TOOL_CATALOG');
  assert.equal(receipt.toolCatalog.catalogEntryCount, 1);
});

test('blocks legacy functions catalogs and unrecognized top-level request fields', () => {
  const legacy = qualifyAgentRuntimeRequest(
    requestBytes({
      model: 'skill-learning-canary-20260828',
      input: [],
      functions: [{ name: 'legacy-callable' }],
    }),
    identity({ modelId: 'skill-learning-canary-20260828' }),
  );
  assert.equal(legacy.code, 'BLOCKED_NONEMPTY_TOOL_CATALOG');
  assert.equal(legacy.toolCatalog.catalogEntryCount, 1);

  const unknown = qualifyAgentRuntimeRequest(
    requestBytes({
      model: 'skill-learning-canary-20260828',
      input: [],
      capability_catalog: [],
    }),
    identity({ modelId: 'skill-learning-canary-20260828' }),
  );
  assert.equal(unknown.status, 'blocked');
  assert.equal(unknown.code, 'BLOCKED_UNRECOGNIZED_REQUEST_FIELDS');
});

test('blocks unrecognized nested callable schema signals', () => {
  const receipt = qualifyAgentRuntimeRequest(
    requestBytes({
      model: 'skill-learning-canary-20260828',
      input: [
        {
          type: 'callable_catalog_v2',
          callables: [{ name: 'future-callable' }],
        },
      ],
      tools: [],
    }),
    identity({ modelId: 'skill-learning-canary-20260828' }),
  );

  assert.equal(receipt.status, 'blocked');
  assert.equal(receipt.code, 'BLOCKED_UNRECOGNIZED_REQUEST_FIELDS');
  assert.equal(receipt.toolCatalog.empty, false);
  assert.equal(receipt.requestSchema.unrecognizedCatalogSignalCount, 2);
  assert.doesNotMatch(JSON.stringify(receipt), /callable_catalog_v2|future-callable|callables/);
});

test('duplicate tool-bearing JSON keys are ambiguous and fail closed', () => {
  const receipt = qualifyAgentRuntimeRequest(
    Buffer.from(
      '{"model":"skill-learning-canary-20260828","input":[],"tools":[{"type":"web_search"}],"tools":[]}',
    ),
    identity({ modelId: 'skill-learning-canary-20260828' }),
  );

  assert.equal(receipt.status, 'blocked');
  assert.equal(receipt.code, 'BLOCKED_AMBIGUOUS_TOOL_CATALOG');
  assert.equal(receipt.toolCatalog.empty, false);
});

test('duplicate non-catalog request keys are ambiguous and fail closed', () => {
  const receipt = qualifyAgentRuntimeRequest(
    Buffer.from(
      '{"model":"other-model","model":"skill-learning-canary-20260828","input":[],"tools":[]}',
    ),
    identity({ modelId: 'skill-learning-canary-20260828' }),
  );

  assert.equal(receipt.status, 'blocked');
  assert.equal(receipt.code, 'BLOCKED_AMBIGUOUS_REQUEST_JSON');
  assert.equal(receipt.toolCatalog.empty, false);
});

test('empty catalogs remain incomplete and grant no runtime eligibility', () => {
  const receipt = qualifyAgentRuntimeRequest(
    requestBytes({ model: 'skill-learning-canary-20260828', input: [], tools: [] }),
    identity({ modelId: 'skill-learning-canary-20260828' }),
  );

  assert.equal(receipt.status, 'incomplete');
  assert.equal(receipt.code, 'EMPTY_TOOL_CATALOG_REQUIRES_ADDITIONAL_ATTESTATION');
  assert.equal(receipt.toolCatalog.empty, true);
  assert.equal(receipt.eligibleForAgentRuntime, false);
  assert.deepEqual(receipt.authorityGranted, []);
});

test('malformed catalog shapes fail closed', () => {
  const receipt = qualifyAgentRuntimeRequest(
    requestBytes({ model: 'skill-learning-canary-20260828', input: [], tools: {} }),
    identity({ modelId: 'skill-learning-canary-20260828' }),
  );

  assert.equal(receipt.status, 'blocked');
  assert.equal(receipt.code, 'BLOCKED_MALFORMED_TOOL_CATALOG');
  assert.equal(receipt.toolCatalog.empty, false);
});

test('receipt is deterministic for identical bytes and identities', () => {
  const bytes = requestBytes({ model: 'skill-learning-canary-20260828', input: [] });

  assert.deepEqual(
    qualifyAgentRuntimeRequest(bytes, identity({ modelId: 'skill-learning-canary-20260828' })),
    qualifyAgentRuntimeRequest(bytes, identity({ modelId: 'skill-learning-canary-20260828' })),
  );
});

test('rejects mutable identities, unknown metadata, invalid JSON, and oversized requests', () => {
  assert.throws(
    () => qualifyAgentRuntimeRequest(requestBytes({}), identity({ modelId: 'latest' })),
    (error) => error instanceof RuntimeQualificationError && error.code === 'MUTABLE_MODEL_ID',
  );
  assert.throws(
    () => qualifyAgentRuntimeRequest(requestBytes({}), { ...identity(), unexpected: true }),
    (error) =>
      error instanceof RuntimeQualificationError && error.code === 'RUNTIME_IDENTITY_FIELDS',
  );
  assert.throws(
    () => qualifyAgentRuntimeRequest(Buffer.from('{'), identity()),
    (error) => error instanceof RuntimeQualificationError && error.code === 'REQUEST_JSON_INVALID',
  );
  assert.throws(
    () => qualifyAgentRuntimeRequest(Buffer.alloc(1_048_577, 0x20), identity()),
    (error) =>
      error instanceof RuntimeQualificationError && error.code === 'REQUEST_BYTES_TOO_LARGE',
  );
  assert.throws(
    () =>
      qualifyAgentRuntimeRequest(
        requestBytes({ model: 'model/private', input: [] }),
        identity({ modelId: 'model/private' }),
      ),
    (error) =>
      error instanceof RuntimeQualificationError &&
      error.code === 'RUNTIME_IDENTITY_PRIVACY_INVALID',
  );
  assert.throws(
    () =>
      qualifyAgentRuntimeRequest(
        requestBytes({ model: 'skill-learning-canary-20260828', input: [] }),
        identity({ runtimeVersion: '/Users/private/secret-runtime' }),
      ),
    (error) =>
      error instanceof RuntimeQualificationError &&
      error.code === 'RUNTIME_IDENTITY_PRIVACY_INVALID',
  );
  for (const runtimeVersion of [
    'sk-abcdefghijklmnopqrstuvwxyz 1',
    'ghp_abcdefghijklmnop 1.0',
    'github_pat_abcdefghijklmnop 1',
    'codex-ghp_abcdefghijklmnop 1.0',
    'codex-cli 1.0+ghp_abcdefghijklmnop',
  ]) {
    assert.throws(
      () =>
        qualifyAgentRuntimeRequest(
          requestBytes({ model: 'skill-learning-canary-20260828', input: [] }),
          identity({ runtimeVersion, modelId: 'skill-learning-canary-20260828' }),
        ),
      (error) =>
        error instanceof RuntimeQualificationError &&
        error.code === 'RUNTIME_IDENTITY_PRIVACY_INVALID',
    );
  }
  const invalidUtf8 = Buffer.concat([
    Buffer.from('{"model":"skill-learning-canary-20260828","input":[],"metadata":"'),
    Buffer.from([0xff]),
    Buffer.from('"}'),
  ]);
  assert.throws(
    () =>
      qualifyAgentRuntimeRequest(
        invalidUtf8,
        identity({ modelId: 'skill-learning-canary-20260828' }),
      ),
    (error) => error instanceof RuntimeQualificationError && error.code === 'REQUEST_UTF8_INVALID',
  );
});

test('rejects excessive request nesting with a stable domain error', () => {
  const nested = `${'['.repeat(5_000)}0${']'.repeat(5_000)}`;
  const bytes = Buffer.from(
    `{"model":"skill-learning-canary-20260828","input":[],"client_metadata":${nested}}`,
  );

  assert.throws(
    () =>
      qualifyAgentRuntimeRequest(bytes, identity({ modelId: 'skill-learning-canary-20260828' })),
    (error) =>
      error instanceof RuntimeQualificationError && error.code === 'REQUEST_NESTING_TOO_DEEP',
  );
});

test('CLI emits a sanitized blocked receipt and a distinct blocked exit code', async (context) => {
  const temporary = await mkdtemp(path.join(tmpdir(), 'runtime-qualification-'));
  context.after(() => rm(temporary, { recursive: true, force: true }));
  const requestPath = path.join(temporary, 'private-request.json');
  await writeFile(
    requestPath,
    requestBytes({
      model: 'skill-learning-canary-20260828',
      input: [],
      tools: [{ type: 'function', name: 'forbidden-private-tool' }],
    }),
    { mode: 0o600 },
  );

  const result = spawnSync(
    process.execPath,
    [
      new URL('./skill-learning-runtime-qualification.mjs', import.meta.url).pathname,
      '--request',
      requestPath,
      '--runtime-version',
      'codex-cli 0.149.0',
      '--runtime-binary-sha256',
      SHA,
      '--container-image-digest',
      IMAGE_DIGEST,
      '--model-id',
      'skill-learning-canary-20260828',
      '--execution-config-sha256',
      'c'.repeat(64),
    ],
    { encoding: 'utf8' },
  );

  assert.equal(result.status, 2);
  const receipt = JSON.parse(result.stdout);
  assert.equal(receipt.code, 'BLOCKED_NONEMPTY_TOOL_CATALOG');
  assert.equal(receipt.toolCatalog.catalogEntryCount, 1);
  assert.doesNotMatch(result.stdout, /private-request|forbidden-private-tool/);
  assert.equal(result.stderr, '');
});

test('CLI treats an empty catalog as non-success', async (context) => {
  const temporary = await mkdtemp(path.join(tmpdir(), 'runtime-qualification-empty-'));
  context.after(() => rm(temporary, { recursive: true, force: true }));
  const requestPath = path.join(temporary, 'request.json');
  await writeFile(
    requestPath,
    requestBytes({ model: 'skill-learning-canary-20260828', input: [], tools: [] }),
    { mode: 0o600 },
  );

  const result = runCli(requestPath);
  assert.equal(result.status, 3);
  assert.equal(JSON.parse(result.stdout).status, 'incomplete');
});

test('CLI rejects duplicate flags and sanitizes request read failures', () => {
  const missingPath = '/private/missing/runtime-request.json';
  const missing = runCli(missingPath);
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /REQUEST_READ_FAILED/);
  assert.doesNotMatch(missing.stderr, /private|runtime-request/);

  const duplicate = spawnSync(
    process.execPath,
    [
      new URL('./skill-learning-runtime-qualification.mjs', import.meta.url).pathname,
      '--request',
      missingPath,
      '--runtime-version',
      'codex-cli 0.149.0',
      '--runtime-binary-sha256',
      SHA,
      '--container-image-digest',
      IMAGE_DIGEST,
      '--model-id',
      '',
      '--model-id',
      'skill-learning-canary-20260828',
      '--execution-config-sha256',
      'c'.repeat(64),
    ],
    { encoding: 'utf8' },
  );
  assert.equal(duplicate.status, 1);
  assert.match(duplicate.stderr, /INVALID_ARGUMENT/);
});

test('CLI rejects oversized request files without exposing their path', async (context) => {
  const temporary = await mkdtemp(path.join(tmpdir(), 'runtime-qualification-large-'));
  context.after(() => rm(temporary, { recursive: true, force: true }));
  const requestPath = path.join(temporary, 'private-large-request.json');
  await writeFile(requestPath, Buffer.alloc(1_048_577, 0x20), { mode: 0o600 });

  const result = runCli(requestPath);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /REQUEST_BYTES_TOO_LARGE/);
  assert.doesNotMatch(result.stderr, /private-large-request|runtime-qualification-large/);
});

function runCli(requestPath) {
  return spawnSync(
    process.execPath,
    [
      new URL('./skill-learning-runtime-qualification.mjs', import.meta.url).pathname,
      '--request',
      requestPath,
      '--runtime-version',
      'codex-cli 0.149.0',
      '--runtime-binary-sha256',
      SHA,
      '--container-image-digest',
      IMAGE_DIGEST,
      '--model-id',
      'skill-learning-canary-20260828',
      '--execution-config-sha256',
      'c'.repeat(64),
    ],
    { encoding: 'utf8' },
  );
}
