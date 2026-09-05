import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { lstat, readFile, realpath } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { canonicalJson } from './skill-learning-contract.mjs';

const SHA256_PATTERN = /^[a-f0-9]{64}$/;
const GIT_OID_PATTERN = /^(?:[a-f0-9]{40}|[a-f0-9]{64})$/;
const VERSION_PATTERN = /^v\d+\.\d+\.\d+$/;
const DEFAULT_ENTRYPOINT_PATH = 'scripts/skill-learning-claude-host-qualification.mjs';
const SUBSCRIPTION_ENTRYPOINT_PATH = 'scripts/skill-learning-claude-subscription-qualification.mjs';
const ALLOWED_ENTRYPOINT_PATHS = new Set([DEFAULT_ENTRYPOINT_PATH, SUBSCRIPTION_ENTRYPOINT_PATH]);
const TRACE_CHILD_PATH = 'scripts/lib/skill-learning-source-trace-child.mjs';
const COORDINATOR_PATH = 'scripts/lib/skill-learning-source-attestation.mjs';
const MAX_TRACE_BYTES = 4 * 1024 * 1024;
const ALLOWED_BUILTINS = new Set([
  'node:child_process',
  'node:crypto',
  'node:dgram',
  'node:dns',
  'node:fs',
  'node:fs/promises',
  'node:http',
  'node:https',
  'node:module',
  'node:net',
  'node:os',
  'node:path',
  'node:tls',
  'node:url',
]);
const ALLOWED_EXTERNAL_PACKAGES = new Map([['zod', '4.3.6']]);
const locallyObservedBindings = new WeakMap();

export class SourceAttestationError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'SourceAttestationError';
    this.code = code;
  }
}

function fail(code, message) {
  throw new SourceAttestationError(code, message);
}

function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

function isRecord(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function exactKeys(value, expected, code) {
  if (!isRecord(value)) fail(code, 'source attestation object is invalid');
  const actual = Object.keys(value).sort();
  const wanted = [...expected].sort();
  if (canonicalJson(actual) !== canonicalJson(wanted)) {
    fail(code, 'source attestation fields are invalid');
  }
}

function deepFreeze(value) {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    for (const child of Object.values(value)) deepFreeze(child);
    Object.freeze(value);
  }
  return value;
}

function requireDigest(value, code) {
  if (!SHA256_PATTERN.test(value ?? '')) fail(code, 'source attestation digest is invalid');
}

function requireSafeRelativePath(value, code) {
  if (
    typeof value !== 'string' ||
    value.length === 0 ||
    value.includes('\0') ||
    value.includes('\\') ||
    path.posix.isAbsolute(value) ||
    path.posix.normalize(value) !== value ||
    value === '.' ||
    value === '..' ||
    value.startsWith('../') ||
    value.endsWith('/')
  ) {
    fail(code, 'source attestation path is invalid');
  }
}

function validateFileBinding(binding, expectedPath, code) {
  exactKeys(binding, ['path', 'format', 'byteLength', 'sha256'], code);
  requireSafeRelativePath(binding.path, code);
  if (expectedPath && binding.path !== expectedPath)
    fail(code, 'source path is not the locked path');
  if (!['module', 'commonjs', 'json'].includes(binding.format)) {
    fail(code, 'source module format is invalid');
  }
  if (!Number.isSafeInteger(binding.byteLength) || binding.byteLength < 1) {
    fail(code, 'source byte length is invalid');
  }
  requireDigest(binding.sha256, code);
}

function validateTrackedBinding(binding, expectedPath, code) {
  exactKeys(binding, ['path', 'byteLength', 'sha256'], code);
  requireSafeRelativePath(binding.path, code);
  if (binding.path !== expectedPath) fail(code, 'tracked source path is not the locked path');
  if (!Number.isSafeInteger(binding.byteLength) || binding.byteLength < 1) {
    fail(code, 'tracked source byte length is invalid');
  }
  requireDigest(binding.sha256, code);
}

function validateModuleOrdering(modules, identity, code) {
  const identities = modules.map(identity);
  const sorted = [...identities].sort();
  if (
    new Set(identities).size !== identities.length ||
    canonicalJson(identities) !== canonicalJson(sorted)
  ) {
    fail(code, 'source modules must have unique canonical ordering');
  }
}

function validateReceiptFields(receipt, includesDigest) {
  const topLevel = [
    'schemaVersion',
    'kind',
    'status',
    'traceMode',
    'repository',
    'entrypoint',
    'traceBootstrap',
    'coordinator',
    'nodeRuntime',
    'trace',
    'traceBoundary',
    'repositoryModules',
    'externalModules',
    'dependencyInstallIntegrityVerified',
    'builtins',
    'controllerMainInvoked',
    'executionBound',
    'modelExecutionObserved',
    'rawSourceRetained',
    'absolutePathsRetained',
    'authorityGranted',
  ];
  if (includesDigest) topLevel.push('digestSha256');
  exactKeys(receipt, topLevel, 'SOURCE_ATTESTATION_SCHEMA_INVALID');
  if (
    receipt.schemaVersion !== 1 ||
    receipt.kind !== 'skill-learning-source-attestation' ||
    receipt.status !== 'incomplete' ||
    receipt.traceMode !== 'import-only'
  ) {
    fail('SOURCE_ATTESTATION_SCHEMA_INVALID', 'source attestation identity is invalid');
  }

  exactKeys(
    receipt.repository,
    ['headCommit', 'headTree', 'packageJsonSha256', 'pnpmLockSha256'],
    'SOURCE_ATTESTATION_REPOSITORY_INVALID',
  );
  if (
    !GIT_OID_PATTERN.test(receipt.repository.headCommit ?? '') ||
    !GIT_OID_PATTERN.test(receipt.repository.headTree ?? '')
  ) {
    fail('SOURCE_ATTESTATION_REPOSITORY_INVALID', 'repository identity is invalid');
  }
  requireDigest(receipt.repository.packageJsonSha256, 'SOURCE_ATTESTATION_REPOSITORY_INVALID');
  requireDigest(receipt.repository.pnpmLockSha256, 'SOURCE_ATTESTATION_REPOSITORY_INVALID');
  validateFileBinding(receipt.entrypoint, undefined, 'SOURCE_ATTESTATION_ENTRYPOINT_INVALID');
  if (!ALLOWED_ENTRYPOINT_PATHS.has(receipt.entrypoint.path)) {
    fail('SOURCE_ATTESTATION_ENTRYPOINT_INVALID', 'source attestation entrypoint is invalid');
  }
  validateTrackedBinding(
    receipt.traceBootstrap,
    TRACE_CHILD_PATH,
    'SOURCE_ATTESTATION_BOOTSTRAP_INVALID',
  );
  validateTrackedBinding(
    receipt.coordinator,
    COORDINATOR_PATH,
    'SOURCE_ATTESTATION_COORDINATOR_INVALID',
  );

  exactKeys(
    receipt.nodeRuntime,
    ['version', 'executableSha256'],
    'SOURCE_ATTESTATION_NODE_INVALID',
  );
  if (!VERSION_PATTERN.test(receipt.nodeRuntime.version ?? '')) {
    fail('SOURCE_ATTESTATION_NODE_INVALID', 'Node version is invalid');
  }
  requireDigest(receipt.nodeRuntime.executableSha256, 'SOURCE_ATTESTATION_NODE_INVALID');

  exactKeys(
    receipt.trace,
    [
      'processCount',
      'identicalAcrossProcesses',
      'fileModuleCount',
      'fileModuleByteLength',
      'moduleSetSha256',
    ],
    'SOURCE_ATTESTATION_TRACE_INVALID',
  );
  if (
    receipt.trace.processCount !== 2 ||
    receipt.trace.identicalAcrossProcesses !== true ||
    !Number.isSafeInteger(receipt.trace.fileModuleCount) ||
    receipt.trace.fileModuleCount < 1 ||
    !Number.isSafeInteger(receipt.trace.fileModuleByteLength) ||
    receipt.trace.fileModuleByteLength < 1
  ) {
    fail('SOURCE_ATTESTATION_TRACE_INVALID', 'source trace summary is invalid');
  }
  requireDigest(receipt.trace.moduleSetSha256, 'SOURCE_ATTESTATION_TRACE_INVALID');

  exactKeys(
    receipt.traceBoundary,
    [
      'kind',
      'profileSha256',
      'allowedExecutableSha256',
      'networkDenied',
      'fileWritesDenied',
      'processExecutionRestricted',
      'sideEffectGuardInstalled',
      'credentialEnvironmentInherited',
    ],
    'SOURCE_ATTESTATION_BOUNDARY_INVALID',
  );
  if (
    receipt.traceBoundary.kind !== 'macos-seatbelt-import-trace' ||
    receipt.traceBoundary.networkDenied !== true ||
    receipt.traceBoundary.fileWritesDenied !== true ||
    receipt.traceBoundary.processExecutionRestricted !== true ||
    receipt.traceBoundary.sideEffectGuardInstalled !== true ||
    receipt.traceBoundary.credentialEnvironmentInherited !== false
  ) {
    fail('SOURCE_ATTESTATION_BOUNDARY_INVALID', 'source trace boundary is invalid');
  }
  requireDigest(receipt.traceBoundary.profileSha256, 'SOURCE_ATTESTATION_BOUNDARY_INVALID');
  requireDigest(
    receipt.traceBoundary.allowedExecutableSha256,
    'SOURCE_ATTESTATION_BOUNDARY_INVALID',
  );
  if (receipt.traceBoundary.allowedExecutableSha256 !== receipt.nodeRuntime.executableSha256) {
    fail('SOURCE_ATTESTATION_BOUNDARY_INVALID', 'source trace executable binding is invalid');
  }

  if (!Array.isArray(receipt.repositoryModules) || receipt.repositoryModules.length < 1) {
    fail('SOURCE_ATTESTATION_MODULE_INVALID', 'repository modules are missing');
  }
  for (const binding of receipt.repositoryModules) {
    validateFileBinding(binding, undefined, 'SOURCE_ATTESTATION_MODULE_INVALID');
  }
  validateModuleOrdering(
    receipt.repositoryModules,
    (binding) => binding.path,
    'SOURCE_ATTESTATION_MODULE_INVALID',
  );
  if (receipt.dependencyInstallIntegrityVerified !== false) {
    fail(
      'SOURCE_ATTESTATION_DEPENDENCY_INTEGRITY_INVALID',
      'dependency install integrity must remain explicitly unverified',
    );
  }

  if (!Array.isArray(receipt.externalModules)) {
    fail('SOURCE_ATTESTATION_EXTERNAL_INVALID', 'external modules are invalid');
  }
  for (const binding of receipt.externalModules) {
    exactKeys(
      binding,
      [
        'identity',
        'packageName',
        'version',
        'subpath',
        'format',
        'byteLength',
        'sha256',
        'packageJsonSha256',
      ],
      'SOURCE_ATTESTATION_EXTERNAL_INVALID',
    );
    requireSafeRelativePath(binding.subpath, 'SOURCE_ATTESTATION_EXTERNAL_INVALID');
    if (
      typeof binding.packageName !== 'string' ||
      binding.packageName.length === 0 ||
      typeof binding.version !== 'string' ||
      ALLOWED_EXTERNAL_PACKAGES.get(binding.packageName) !== binding.version ||
      binding.identity !==
        `${binding.packageName}@${binding.version}:${binding.subpath}:${binding.format}`
    ) {
      fail('SOURCE_ATTESTATION_EXTERNAL_INVALID', 'external package identity is invalid');
    }
    validateFileBinding(
      {
        path: binding.subpath,
        format: binding.format,
        byteLength: binding.byteLength,
        sha256: binding.sha256,
      },
      undefined,
      'SOURCE_ATTESTATION_EXTERNAL_INVALID',
    );
    requireDigest(binding.packageJsonSha256, 'SOURCE_ATTESTATION_EXTERNAL_INVALID');
  }
  validateModuleOrdering(
    receipt.externalModules,
    (binding) => binding.identity,
    'SOURCE_ATTESTATION_EXTERNAL_INVALID',
  );

  if (
    !Array.isArray(receipt.builtins) ||
    receipt.builtins.length < 1 ||
    canonicalJson(receipt.builtins) !== canonicalJson([...new Set(receipt.builtins)].sort()) ||
    receipt.builtins.some((specifier) => !ALLOWED_BUILTINS.has(specifier))
  ) {
    fail('SOURCE_ATTESTATION_BUILTIN_INVALID', 'builtin module set is invalid');
  }
  if (
    receipt.controllerMainInvoked !== false ||
    receipt.executionBound !== false ||
    receipt.modelExecutionObserved !== false ||
    receipt.rawSourceRetained !== false ||
    receipt.absolutePathsRetained !== false ||
    !Array.isArray(receipt.authorityGranted) ||
    receipt.authorityGranted.length !== 0
  ) {
    fail('SOURCE_ATTESTATION_CLAIM_INVALID', 'source attestation overclaims its authority');
  }
  const allModules = [...receipt.repositoryModules, ...receipt.externalModules];
  const totalBytes = allModules.reduce((sum, module) => sum + module.byteLength, 0);
  if (
    receipt.trace.fileModuleCount !== allModules.length ||
    receipt.trace.fileModuleByteLength !== totalBytes ||
    receipt.trace.moduleSetSha256 !== sha256(canonicalJson(allModules))
  ) {
    fail('SOURCE_ATTESTATION_TRACE_INVALID', 'source trace summary does not bind module bytes');
  }
  const entrypoint = receipt.repositoryModules.find(
    (module) => module.path === receipt.entrypoint.path,
  );
  if (!entrypoint || canonicalJson(entrypoint) !== canonicalJson(receipt.entrypoint)) {
    fail(
      'SOURCE_ATTESTATION_ENTRYPOINT_INVALID',
      'entrypoint is absent from the traced module set',
    );
  }
}

function finalizeSourceAttestationReceipt(fields) {
  const snapshot = JSON.parse(canonicalJson(fields));
  validateReceiptFields(snapshot, false);
  return deepFreeze({ ...snapshot, digestSha256: sha256(canonicalJson(snapshot)) });
}

export function verifySourceAttestationReceiptStructure(receipt) {
  validateReceiptFields(receipt, true);
  const { digestSha256, ...fields } = receipt;
  if (digestSha256 !== sha256(canonicalJson(fields))) {
    fail(
      'SOURCE_ATTESTATION_DIGEST_INVALID',
      'source attestation digest does not match its fields',
    );
  }
  return Object.freeze({
    schemaVersion: 1,
    kind: 'skill-learning-source-attestation-binding',
    digestSha256,
    headCommit: receipt.repository.headCommit,
    headTree: receipt.repository.headTree,
    entrypointSha256: receipt.entrypoint.sha256,
    moduleSetSha256: receipt.trace.moduleSetSha256,
    fileModuleCount: receipt.trace.fileModuleCount,
    fileModuleByteLength: receipt.trace.fileModuleByteLength,
    traceMode: receipt.traceMode,
    executionBound: receipt.executionBound,
    dependencyInstallIntegrityVerified: receipt.dependencyInstallIntegrityVerified,
  });
}

export function verifyLocallyObservedSourceAttestationReceipt(receipt) {
  const binding = isRecord(receipt) ? locallyObservedBindings.get(receipt) : undefined;
  if (!binding) {
    fail(
      'SOURCE_ATTESTATION_NOT_LOCALLY_OBSERVED',
      'source attestation was not observed in this process',
    );
  }
  return binding;
}

export function compareLocallyObservedSourceAttestationInterval({
  before,
  after,
  expectedEntrypointPath,
}) {
  if (
    before === after ||
    !ALLOWED_ENTRYPOINT_PATHS.has(expectedEntrypointPath) ||
    before?.entrypoint?.path !== expectedEntrypointPath ||
    after?.entrypoint?.path !== expectedEntrypointPath
  ) {
    fail('SOURCE_ATTESTATION_INTERVAL_INVALID', 'source attestation interval inputs are invalid');
  }
  const beforeBinding = verifyLocallyObservedSourceAttestationReceipt(before);
  const afterBinding = verifyLocallyObservedSourceAttestationReceipt(after);
  const repositoryBytesStable =
    beforeBinding.headCommit === afterBinding.headCommit &&
    beforeBinding.headTree === afterBinding.headTree &&
    before.repository.packageJsonSha256 === after.repository.packageJsonSha256 &&
    before.repository.pnpmLockSha256 === after.repository.pnpmLockSha256 &&
    canonicalJson(before.repositoryModules) === canonicalJson(after.repositoryModules);
  const dependencyBytesStable =
    canonicalJson(before.externalModules) === canonicalJson(after.externalModules);
  const traceStable =
    beforeBinding.entrypointSha256 === afterBinding.entrypointSha256 &&
    beforeBinding.moduleSetSha256 === afterBinding.moduleSetSha256 &&
    beforeBinding.fileModuleCount === afterBinding.fileModuleCount &&
    beforeBinding.fileModuleByteLength === afterBinding.fileModuleByteLength;
  if (!repositoryBytesStable || !dependencyBytesStable || !traceStable) {
    fail(
      'SOURCE_ATTESTATION_INTERVAL_DRIFT',
      'source or dependency bytes changed across the observed interval',
    );
  }
  return deepFreeze({
    schemaVersion: 1,
    kind: 'skill-learning-source-attestation-interval',
    entrypointPath: expectedEntrypointPath,
    preDigestSha256: beforeBinding.digestSha256,
    postDigestSha256: afterBinding.digestSha256,
    headCommit: beforeBinding.headCommit,
    headTree: beforeBinding.headTree,
    entrypointSha256: beforeBinding.entrypointSha256,
    moduleSetSha256: beforeBinding.moduleSetSha256,
    fileModuleCount: beforeBinding.fileModuleCount,
    fileModuleByteLength: beforeBinding.fileModuleByteLength,
    stableAcrossInterval: true,
    repositoryBytesStable: true,
    dependencyBytesStable: true,
    dependencyInstallIntegrityVerified: false,
    authorityGranted: [],
  });
}

function escapeSandboxLiteral(value) {
  if (typeof value !== 'string' || value.includes('\0') || value.includes('\n')) {
    fail('SOURCE_TRACE_SANDBOX_INVALID', 'source trace sandbox literal is invalid');
  }
  return value.replaceAll('\\', '\\\\').replaceAll('"', '\\"');
}

function buildTraceSandboxProfile(nodeExecutable) {
  const executable = escapeSandboxLiteral(nodeExecutable);
  return [
    '(version 1)',
    '(allow default)',
    '(deny file-write*)',
    '(deny network*)',
    '(deny process-exec*)',
    `(allow process-exec (literal "${executable}"))`,
  ].join('');
}

function git(repositoryRoot, arguments_, code) {
  const result = spawnSync('git', ['-C', repositoryRoot, ...arguments_], {
    encoding: null,
    maxBuffer: MAX_TRACE_BYTES,
    timeout: 10_000,
    env: { LANG: 'C.UTF-8', PATH: '/usr/bin:/bin' },
  });
  if (result.status !== 0 || result.signal || result.error)
    fail(code, 'Git source observation failed');
  return result.stdout;
}

async function trackedHeadBinding(repositoryRoot, relativePath, includeFormat = false) {
  requireSafeRelativePath(relativePath, 'SOURCE_ATTESTATION_PATH_INVALID');
  const absolutePath = path.join(repositoryRoot, relativePath);
  const resolved = await realpath(absolutePath).catch(() =>
    fail('SOURCE_ATTESTATION_FILE_INVALID', 'source file is unavailable'),
  );
  if (resolved !== absolutePath)
    fail('SOURCE_ATTESTATION_SYMLINK_REJECTED', 'source file must not resolve through a symlink');
  const stats = await lstat(absolutePath);
  if (!stats.isFile())
    fail('SOURCE_ATTESTATION_FILE_INVALID', 'source path must be a regular file');
  git(
    repositoryRoot,
    ['ls-files', '--error-unmatch', '--', relativePath],
    'SOURCE_ATTESTATION_UNTRACKED',
  );
  const headBytes = git(
    repositoryRoot,
    ['show', `HEAD:${relativePath}`],
    'SOURCE_ATTESTATION_HEAD_BLOB_UNAVAILABLE',
  );
  const diskBytes = await readFile(absolutePath);
  if (!diskBytes.equals(headBytes))
    fail('SOURCE_ATTESTATION_HEAD_DRIFT', 'source bytes differ from HEAD');
  return {
    path: relativePath,
    ...(includeFormat ? { format: 'module' } : {}),
    byteLength: headBytes.byteLength,
    sha256: sha256(headBytes),
  };
}

function parseTraceOutput(result) {
  if (result.error?.code === 'ETIMEDOUT') fail('SOURCE_TRACE_TIMEOUT', 'source trace timed out');
  if (result.error?.code === 'ENOBUFS') {
    fail('SOURCE_TRACE_OUTPUT_TOO_LARGE', 'source trace output is too large');
  }
  if (result.status !== 0 || result.signal || result.error || result.stderr.byteLength !== 0) {
    fail('SOURCE_TRACE_CHILD_FAILED', 'source trace child failed');
  }
  if (result.stdout.byteLength > MAX_TRACE_BYTES)
    fail('SOURCE_TRACE_OUTPUT_TOO_LARGE', 'source trace output is too large');
  const text = result.stdout.toString('utf8');
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    fail('SOURCE_TRACE_OUTPUT_INVALID', 'source trace output is invalid');
  }
  if (text !== `${canonicalJson(parsed)}\n`) {
    fail(
      'SOURCE_TRACE_OUTPUT_NONCANONICAL',
      'source trace output must be one canonical JSON object',
    );
  }
  exactKeys(
    parsed,
    [
      'schemaVersion',
      'kind',
      'entrypointUrl',
      'modules',
      'builtins',
      'controllerMainInvoked',
      'modelExecutionObserved',
    ],
    'SOURCE_TRACE_OUTPUT_INVALID',
  );
  if (
    parsed.schemaVersion !== 1 ||
    parsed.kind !== 'skill-learning-source-load-trace' ||
    parsed.controllerMainInvoked !== false ||
    parsed.modelExecutionObserved !== false ||
    !Array.isArray(parsed.modules) ||
    !Array.isArray(parsed.builtins)
  ) {
    fail('SOURCE_TRACE_OUTPUT_INVALID', 'source trace claims are invalid');
  }
  const moduleUrls = parsed.modules.map((module) => module?.url);
  if (
    moduleUrls.some((url) => typeof url !== 'string') ||
    new Set(moduleUrls).size !== moduleUrls.length ||
    parsed.builtins.some((specifier) => typeof specifier !== 'string') ||
    new Set(parsed.builtins).size !== parsed.builtins.length
  ) {
    fail('SOURCE_TRACE_OUTPUT_INVALID', 'source trace identities must be unique');
  }
  return parsed;
}

function runTrace(repositoryRoot, traceChildPath, entrypointUrl, timeoutMs, sandboxProfile) {
  const result = spawnSync(
    '/usr/bin/sandbox-exec',
    ['-p', sandboxProfile, process.execPath, traceChildPath, entrypointUrl, repositoryRoot],
    {
      cwd: repositoryRoot,
      encoding: null,
      maxBuffer: MAX_TRACE_BYTES,
      timeout: timeoutMs,
      env: { LANG: 'C.UTF-8', PATH: '/usr/bin:/bin' },
    },
  );
  return parseTraceOutput(result);
}

function contained(root, candidate) {
  const relative = path.relative(root, candidate);
  return relative === '' || (!relative.startsWith('..') && !path.isAbsolute(relative));
}

function isDependencyInstallPath(repositoryRoot, candidate) {
  if (!contained(repositoryRoot, candidate)) return false;
  return path.relative(repositoryRoot, candidate).split(path.sep).includes('node_modules');
}

async function findPackageRoot(filePath) {
  let current = path.dirname(filePath);
  while (current !== path.dirname(current)) {
    const manifestPath = path.join(current, 'package.json');
    try {
      const bytes = await readFile(manifestPath);
      let manifest;
      try {
        manifest = JSON.parse(bytes);
      } catch {
        fail('SOURCE_ATTESTATION_PACKAGE_INVALID', 'package metadata is malformed');
      }
      if (!isRecord(manifest)) {
        fail('SOURCE_ATTESTATION_PACKAGE_INVALID', 'package metadata is malformed');
      }
      const hasName = Object.hasOwn(manifest, 'name');
      const hasVersion = Object.hasOwn(manifest, 'version');
      if (hasName !== hasVersion) {
        fail('SOURCE_ATTESTATION_PACKAGE_INVALID', 'package identity is incomplete');
      }
      if (!hasName) {
        current = path.dirname(current);
        continue;
      }
      if (
        typeof manifest.name !== 'string' ||
        manifest.name.length === 0 ||
        typeof manifest.version !== 'string' ||
        manifest.version.length === 0
      ) {
        fail('SOURCE_ATTESTATION_PACKAGE_INVALID', 'package identity is invalid');
      }
      return { root: current, bytes, manifest };
    } catch (error) {
      if (error.code !== 'ENOENT') {
        if (error instanceof SourceAttestationError) throw error;
        fail('SOURCE_ATTESTATION_PACKAGE_INVALID', 'package metadata is unreadable');
      }
    }
    current = path.dirname(current);
  }
  fail('SOURCE_ATTESTATION_PACKAGE_INVALID', 'package metadata is unavailable');
}

async function normalizeTrace(repositoryRoot, trace, expectedEntrypointUrl) {
  if (trace.entrypointUrl !== expectedEntrypointUrl)
    fail('SOURCE_TRACE_ENTRYPOINT_DRIFT', 'source trace used another entrypoint');
  const repositoryModules = [];
  const externalModules = [];
  for (const observed of trace.modules) {
    exactKeys(observed, ['url', 'format', 'byteLength', 'sha256'], 'SOURCE_TRACE_MODULE_INVALID');
    if (typeof observed.url !== 'string' || !observed.url.startsWith('file:')) {
      fail('SOURCE_TRACE_URL_UNSUPPORTED', 'source trace contains an unsupported URL');
    }
    const url = new URL(observed.url);
    if (url.search || url.hash)
      fail('SOURCE_TRACE_URL_UNSUPPORTED', 'source trace URL modifiers are forbidden');
    if (!['module', 'commonjs', 'json'].includes(observed.format))
      fail('SOURCE_TRACE_FORMAT_UNSUPPORTED', 'source trace format is unsupported');
    requireDigest(observed.sha256, 'SOURCE_TRACE_MODULE_INVALID');
    if (!Number.isSafeInteger(observed.byteLength) || observed.byteLength < 1)
      fail('SOURCE_TRACE_MODULE_INVALID', 'source trace byte length is invalid');
    const absolutePath = fileURLToPath(url);
    const resolved = await realpath(absolutePath).catch(() =>
      fail('SOURCE_TRACE_FILE_INVALID', 'traced source file is unavailable'),
    );
    if (resolved !== absolutePath)
      fail('SOURCE_TRACE_SYMLINK_REJECTED', 'traced source resolves through a symlink');
    const stats = await lstat(absolutePath);
    if (!stats.isFile()) fail('SOURCE_TRACE_FILE_INVALID', 'traced source is not a regular file');
    if (
      contained(repositoryRoot, absolutePath) &&
      !isDependencyInstallPath(repositoryRoot, absolutePath)
    ) {
      const relativePath = path.relative(repositoryRoot, absolutePath).split(path.sep).join('/');
      const binding = await trackedHeadBinding(repositoryRoot, relativePath, true);
      if (
        binding.format !== observed.format ||
        binding.byteLength !== observed.byteLength ||
        binding.sha256 !== observed.sha256
      ) {
        fail('SOURCE_ATTESTATION_HEAD_DRIFT', 'loaded repository bytes differ from HEAD');
      }
      repositoryModules.push(binding);
      continue;
    }
    if (!isDependencyInstallPath(repositoryRoot, absolutePath)) {
      fail('SOURCE_TRACE_OUTSIDE_ROOT', 'source trace contains a module outside the repository');
    }
    const packageRoot = await findPackageRoot(absolutePath);
    if (!contained(packageRoot.root, absolutePath))
      fail('SOURCE_ATTESTATION_PACKAGE_ESCAPE', 'external module escapes package root');
    const manifest = packageRoot.manifest;
    if (ALLOWED_EXTERNAL_PACKAGES.get(manifest.name) !== manifest.version) {
      fail('SOURCE_ATTESTATION_PACKAGE_UNEXPECTED', 'external package is not allowlisted');
    }
    const subpath = path.relative(packageRoot.root, absolutePath).split(path.sep).join('/');
    requireSafeRelativePath(subpath, 'SOURCE_ATTESTATION_PACKAGE_ESCAPE');
    externalModules.push({
      identity: `${manifest.name}@${manifest.version}:${subpath}:${observed.format}`,
      packageName: manifest.name,
      version: manifest.version,
      subpath,
      format: observed.format,
      byteLength: observed.byteLength,
      sha256: observed.sha256,
      packageJsonSha256: sha256(packageRoot.bytes),
    });
  }
  repositoryModules.sort((left, right) => left.path.localeCompare(right.path));
  externalModules.sort((left, right) => left.identity.localeCompare(right.identity));
  const builtins = [...new Set(trace.builtins)].sort();
  if (builtins.some((specifier) => !ALLOWED_BUILTINS.has(specifier)))
    fail('SOURCE_ATTESTATION_BUILTIN_INVALID', 'unexpected builtin module was loaded');
  return { repositoryModules, externalModules, builtins };
}

export async function attestControllerSource({
  repositoryRoot,
  entrypointPath = DEFAULT_ENTRYPOINT_PATH,
  timeoutMs = 10_000,
} = {}) {
  if (!Number.isSafeInteger(timeoutMs) || timeoutMs < 100 || timeoutMs > 30_000) {
    fail('SOURCE_TRACE_TIMEOUT_INVALID', 'source trace timeout policy is invalid');
  }
  if (!ALLOWED_ENTRYPOINT_PATHS.has(entrypointPath)) {
    fail('SOURCE_ATTESTATION_ENTRYPOINT_INVALID', 'source attestation entrypoint is invalid');
  }
  if (process.platform !== 'darwin') {
    fail('SOURCE_TRACE_SANDBOX_UNAVAILABLE', 'source trace requires the macOS sandbox boundary');
  }
  const root = await realpath(repositoryRoot ?? process.cwd());
  const topLevel = await realpath(
    git(root, ['rev-parse', '--show-toplevel'], 'SOURCE_ATTESTATION_GIT_INVALID')
      .toString('utf8')
      .trim(),
  );
  if (topLevel !== root)
    fail('SOURCE_ATTESTATION_ROOT_INVALID', 'repository root is not the Git top level');
  const preCommit = git(root, ['rev-parse', 'HEAD'], 'SOURCE_ATTESTATION_GIT_INVALID')
    .toString('utf8')
    .trim();
  const preTree = git(root, ['rev-parse', 'HEAD^{tree}'], 'SOURCE_ATTESTATION_GIT_INVALID')
    .toString('utf8')
    .trim();
  const packageBinding = await trackedHeadBinding(root, 'package.json');
  const lockBinding = await trackedHeadBinding(root, 'pnpm-lock.yaml');
  const entrypoint = await trackedHeadBinding(root, entrypointPath, true);
  const traceBootstrap = await trackedHeadBinding(root, TRACE_CHILD_PATH);
  const coordinator = await trackedHeadBinding(root, COORDINATOR_PATH);
  const nodeExecutable = await realpath(process.execPath);
  const nodeExecutableSha256 = sha256(await readFile(nodeExecutable));
  const sandboxProfile = buildTraceSandboxProfile(nodeExecutable);
  const traceChildPath = path.join(root, TRACE_CHILD_PATH);
  const entrypointUrl = pathToFileURL(path.join(root, entrypointPath)).href;
  const firstRaw = runTrace(root, traceChildPath, entrypointUrl, timeoutMs, sandboxProfile);
  const first = await normalizeTrace(root, firstRaw, entrypointUrl);
  const secondRaw = runTrace(root, traceChildPath, entrypointUrl, timeoutMs, sandboxProfile);
  const second = await normalizeTrace(root, secondRaw, entrypointUrl);
  if (canonicalJson(first) !== canonicalJson(second))
    fail('SOURCE_TRACE_PROCESS_DRIFT', 'fresh source traces do not match');
  const postCommit = git(root, ['rev-parse', 'HEAD'], 'SOURCE_ATTESTATION_GIT_INVALID')
    .toString('utf8')
    .trim();
  const postTree = git(root, ['rev-parse', 'HEAD^{tree}'], 'SOURCE_ATTESTATION_GIT_INVALID')
    .toString('utf8')
    .trim();
  if (preCommit !== postCommit || preTree !== postTree)
    fail('SOURCE_ATTESTATION_GIT_DRIFT', 'repository identity changed during tracing');
  const finalPackageBinding = await trackedHeadBinding(root, 'package.json');
  const finalLockBinding = await trackedHeadBinding(root, 'pnpm-lock.yaml');
  const finalEntrypoint = await trackedHeadBinding(root, entrypointPath, true);
  const finalTraceBootstrap = await trackedHeadBinding(root, TRACE_CHILD_PATH);
  const finalCoordinator = await trackedHeadBinding(root, COORDINATOR_PATH);
  if (
    canonicalJson(packageBinding) !== canonicalJson(finalPackageBinding) ||
    canonicalJson(lockBinding) !== canonicalJson(finalLockBinding) ||
    canonicalJson(entrypoint) !== canonicalJson(finalEntrypoint) ||
    canonicalJson(traceBootstrap) !== canonicalJson(finalTraceBootstrap) ||
    canonicalJson(coordinator) !== canonicalJson(finalCoordinator)
  ) {
    fail('SOURCE_ATTESTATION_BINDING_DRIFT', 'source bindings changed during tracing');
  }
  for (const module of first.repositoryModules) {
    const finalModule = await trackedHeadBinding(root, module.path, true);
    if (canonicalJson(module) !== canonicalJson(finalModule)) {
      fail('SOURCE_ATTESTATION_BINDING_DRIFT', 'loaded source changed during tracing');
    }
  }
  if (nodeExecutableSha256 !== sha256(await readFile(nodeExecutable))) {
    fail('SOURCE_ATTESTATION_NODE_DRIFT', 'Node executable changed during tracing');
  }
  const allModules = [...first.repositoryModules, ...first.externalModules];
  const receipt = finalizeSourceAttestationReceipt({
    schemaVersion: 1,
    kind: 'skill-learning-source-attestation',
    status: 'incomplete',
    traceMode: 'import-only',
    repository: {
      headCommit: preCommit,
      headTree: preTree,
      packageJsonSha256: packageBinding.sha256,
      pnpmLockSha256: lockBinding.sha256,
    },
    entrypoint,
    traceBootstrap,
    coordinator,
    nodeRuntime: {
      version: process.version,
      executableSha256: nodeExecutableSha256,
    },
    trace: {
      processCount: 2,
      identicalAcrossProcesses: true,
      fileModuleCount: allModules.length,
      fileModuleByteLength: allModules.reduce((sum, module) => sum + module.byteLength, 0),
      moduleSetSha256: sha256(canonicalJson(allModules)),
    },
    traceBoundary: {
      kind: 'macos-seatbelt-import-trace',
      profileSha256: sha256(sandboxProfile),
      allowedExecutableSha256: nodeExecutableSha256,
      networkDenied: true,
      fileWritesDenied: true,
      processExecutionRestricted: true,
      sideEffectGuardInstalled: true,
      credentialEnvironmentInherited: false,
    },
    repositoryModules: first.repositoryModules,
    externalModules: first.externalModules,
    dependencyInstallIntegrityVerified: false,
    builtins: first.builtins,
    controllerMainInvoked: false,
    executionBound: false,
    modelExecutionObserved: false,
    rawSourceRetained: false,
    absolutePathsRetained: false,
    authorityGranted: [],
  });
  locallyObservedBindings.set(receipt, verifySourceAttestationReceiptStructure(receipt));
  return receipt;
}
