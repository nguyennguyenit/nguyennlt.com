import { spawn, spawnSync } from 'node:child_process';
import { createHash, randomBytes } from 'node:crypto';
import { constants } from 'node:fs';
import {
  chmod,
  lstat,
  mkdir,
  mkdtemp,
  open,
  readFile,
  readdir,
  realpath,
  rm,
  writeFile,
} from 'node:fs/promises';
import { homedir, tmpdir } from 'node:os';
import net from 'node:net';
import path from 'node:path';

import { canonicalJson } from './skill-learning-contract.mjs';
import {
  buildClaudeSubscriptionSandboxProfile,
  startClaudeConnectProxy,
} from './skill-learning-claude-connect-proxy.mjs';
import { collectBoundedProcess, readRuntimeSha256 } from './skill-learning-claude-host-sandbox.mjs';
import { qualifyClaudeSdkStream } from './skill-learning-claude-runtime.mjs';

const MODEL_ID_PATTERN = /^claude-[a-z0-9-]{3,80}$/;
const ATTEMPT_ID_PATTERN =
  /^[a-f0-9]{8}-[a-f0-9]{4}-[1-5][a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
const SHA256_PATTERN = /^[a-f0-9]{64}$/;
const SYSTEM_PROMPT =
  'You are a text-only evaluation runtime. Follow the user instruction exactly. Do not use tools.';
const DEFAULT_TIMEOUT_MS = 120_000;
const MAX_STDOUT_BYTES = 16 * 1024 * 1024;
const MAX_STDERR_BYTES = 256 * 1024;
const attemptBudgetEvidence = new WeakMap();

export const CLAUDE_SUBSCRIPTION_PROBE_TEXT = 'CLAUDE_SUBSCRIPTION_SANDBOX_OK';

export class ClaudeSubscriptionSandboxError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'ClaudeSubscriptionSandboxError';
    this.code = code;
  }
}

function fail(code, message) {
  throw new ClaudeSubscriptionSandboxError(code, message);
}

function safeClaudeErrorCode(value, fallback) {
  return typeof value === 'string' && /^CLAUDE_[A-Z0-9_]+$/.test(value) ? value : fallback;
}

export function sanitizeClaudeSubscriptionError(error) {
  const code = safeClaudeErrorCode(error?.code, 'CLAUDE_SUBSCRIPTION_QUALIFICATION_FAILED');
  const primaryCode = safeClaudeErrorCode(error?.primaryCode, undefined);
  const cleanupCode = safeClaudeErrorCode(error?.cleanupCode, undefined);
  return {
    code,
    ...(primaryCode ? { primaryCode } : {}),
    ...(cleanupCode ? { cleanupCode } : {}),
  };
}

function buildCleanupError(code, message, primaryError) {
  const error = new ClaudeSubscriptionSandboxError(code, message);
  error.primaryCode = safeClaudeErrorCode(primaryError?.code, 'CLAUDE_SUBSCRIPTION_PRIMARY_FAILED');
  error.cleanupCode = code;
  return error;
}

function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

function isRecord(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function hasExactKeys(value, keys) {
  return (
    isRecord(value) && canonicalJson(Object.keys(value).sort()) === canonicalJson([...keys].sort())
  );
}

function isPathWithin(parent, candidate) {
  const relative = path.relative(parent, candidate);
  return relative === '' || (!relative.startsWith(`..${path.sep}`) && relative !== '..');
}

async function hasGitAncestor(target) {
  let current = target;
  while (true) {
    if (await pathPresent(path.join(current, '.git'))) return true;
    const parent = path.dirname(current);
    if (parent === current) return false;
    current = parent;
  }
}

async function inspectScratchRoot(scratch, { requireEmpty }) {
  if (
    !isRecord(scratch) ||
    !hasExactKeys(scratch, ['path', 'device', 'inode', 'identitySha256']) ||
    typeof scratch.path !== 'string' ||
    !path.isAbsolute(scratch.path) ||
    typeof scratch.device !== 'string' ||
    typeof scratch.inode !== 'string' ||
    !SHA256_PATTERN.test(scratch.identitySha256 ?? '') ||
    typeof requireEmpty !== 'boolean'
  ) {
    fail('CLAUDE_SUBSCRIPTION_SCRATCH_INVALID', 'scratch root evidence is invalid');
  }
  const [canonicalPath, stat, entries, temporaryParent, currentWorktree, userHome, gitAncestor] =
    await Promise.all([
      realpath(scratch.path),
      lstat(scratch.path),
      requireEmpty ? readdir(scratch.path) : Promise.resolve([]),
      realpath(tmpdir()),
      realpath(process.cwd()),
      realpath(homedir()),
      hasGitAncestor(scratch.path),
    ]);
  const currentUid = process.getuid?.();
  const valid =
    canonicalPath === scratch.path &&
    stat.isDirectory() &&
    !stat.isSymbolicLink() &&
    (stat.mode & 0o777) === 0o700 &&
    (currentUid === undefined || stat.uid === currentUid) &&
    String(stat.dev) === scratch.device &&
    String(stat.ino) === scratch.inode &&
    isPathWithin(temporaryParent, scratch.path) &&
    scratch.path !== temporaryParent &&
    !isPathWithin(currentWorktree, scratch.path) &&
    !isPathWithin(userHome, scratch.path) &&
    !gitAncestor &&
    (!requireEmpty || entries.length === 0);
  if (!valid) {
    fail('CLAUDE_SUBSCRIPTION_SCRATCH_DRIFTED', 'scratch root identity or mode drifted');
  }
  return true;
}

export async function provisionClaudeSubscriptionScratchRoot() {
  if (process.platform !== 'darwin') {
    fail('CLAUDE_SUBSCRIPTION_SANDBOX_UNAVAILABLE', 'subscription probe requires macOS sandbox');
  }
  const [temporaryParent, currentWorktree, userHome] = await Promise.all([
    realpath(tmpdir()),
    realpath(process.cwd()),
    realpath(homedir()),
  ]);
  const scratchPath = await mkdtemp(
    path.join(temporaryParent, 'claude-subscription-qualification-'),
  );
  let succeeded = false;
  try {
    await chmod(scratchPath, 0o700);
    const [canonicalPath, stat, entries, gitAncestor] = await Promise.all([
      realpath(scratchPath),
      lstat(scratchPath),
      readdir(scratchPath),
      hasGitAncestor(scratchPath),
    ]);
    const currentUid = process.getuid?.();
    if (
      canonicalPath !== scratchPath ||
      !stat.isDirectory() ||
      stat.isSymbolicLink() ||
      (stat.mode & 0o777) !== 0o700 ||
      (currentUid !== undefined && stat.uid !== currentUid) ||
      entries.length !== 0 ||
      gitAncestor ||
      isPathWithin(currentWorktree, scratchPath) ||
      isPathWithin(userHome, scratchPath)
    ) {
      fail('CLAUDE_SUBSCRIPTION_SCRATCH_UNSAFE', 'scratch root is not safely isolated');
    }
    const identitySha256 = sha256(
      Buffer.concat([
        Buffer.from('claude-subscription-scratch-v1\0'),
        randomBytes(32),
        Buffer.from(`${stat.dev}:${stat.ino}`),
      ]),
    );
    succeeded = true;
    return {
      path: scratchPath,
      device: String(stat.dev),
      inode: String(stat.ino),
      identitySha256,
    };
  } finally {
    if (!succeeded) await rm(scratchPath, { recursive: true, force: true }).catch(() => {});
  }
}

function defaultClaudeSubscriptionAttemptStateRoot() {
  return path.join(
    homedir(),
    'Library',
    'Application Support',
    'nguyennlt.com',
    'skill-learning-controller',
  );
}

export async function consumeClaudeSubscriptionAttemptBudget({
  attemptId,
  stateRoot = defaultClaudeSubscriptionAttemptStateRoot(),
}) {
  if (!ATTEMPT_ID_PATTERN.test(attemptId ?? '') || !path.isAbsolute(stateRoot)) {
    fail('CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_INVALID', 'attempt budget input is invalid');
  }
  const [canonicalRoot, stat, currentWorktree, gitAncestor] = await Promise.all([
    realpath(stateRoot),
    lstat(stateRoot),
    realpath(process.cwd()),
    hasGitAncestor(stateRoot),
  ]);
  const currentUid = process.getuid?.();
  if (
    canonicalRoot !== stateRoot ||
    !stat.isDirectory() ||
    stat.isSymbolicLink() ||
    (stat.mode & 0o777) !== 0o700 ||
    (currentUid !== undefined && stat.uid !== currentUid) ||
    gitAncestor ||
    isPathWithin(currentWorktree, stateRoot)
  ) {
    fail('CLAUDE_SUBSCRIPTION_ATTEMPT_STATE_UNSAFE', 'attempt state root is unsafe');
  }
  const receipt = {
    schemaVersion: 1,
    kind: 'skill-learning-claude-subscription-attempt-budget',
    consumed: true,
    oneShot: true,
    attemptIdSha256: sha256(attemptId),
    trustedOwnerApprovalAttested: false,
    authorityGranted: [],
  };
  const markerPath = path.join(stateRoot, 'claude-subscription-scratch-attempt-v1.consumed.json');
  const markerBytes = Buffer.from(`${canonicalJson(receipt)}\n`, 'utf8');
  let handle;
  try {
    handle = await open(markerPath, 'wx', 0o600);
  } catch (error) {
    if (error?.code === 'EEXIST') {
      fail(
        'CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_EXHAUSTED',
        'subscription qualification attempt budget is exhausted',
      );
    }
    fail('CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_FAILED', 'attempt budget could not be consumed');
  }
  try {
    await handle.writeFile(markerBytes);
    await handle.sync();
  } catch {
    fail('CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_FAILED', 'attempt budget could not be consumed');
  } finally {
    await handle.close().catch(() => {});
  }
  let stateRootHandle;
  try {
    stateRootHandle = await open(stateRoot, constants.O_RDONLY);
    await stateRootHandle.sync();
  } catch {
    fail('CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_FAILED', 'attempt budget could not be consumed');
  } finally {
    await stateRootHandle?.close().catch(() => {});
  }
  const marker = await lstat(markerPath);
  if (
    !marker.isFile() ||
    marker.isSymbolicLink() ||
    (marker.mode & 0o777) !== 0o600 ||
    (currentUid !== undefined && marker.uid !== currentUid)
  ) {
    fail('CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_FAILED', 'attempt budget marker is unsafe');
  }
  attemptBudgetEvidence.set(receipt, {
    stateRoot,
    stateRootDevice: String(stat.dev),
    stateRootInode: String(stat.ino),
    markerPath,
    markerDevice: String(marker.dev),
    markerInode: String(marker.ino),
    markerBytes,
    markerBytesSha256: sha256(markerBytes),
  });
  return receipt;
}

async function withRevalidatedClaudeSubscriptionAttemptBudget(receipt, onValidated) {
  const evidence = attemptBudgetEvidence.get(receipt);
  if (!evidence || constants.O_NOFOLLOW === undefined) {
    fail(
      'CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_REVALIDATION_UNAVAILABLE',
      'attempt budget cannot be revalidated',
    );
  }
  let markerHandle;
  try {
    const [canonicalRoot, stateRootStat, currentWorktree, gitAncestor] = await Promise.all([
      realpath(evidence.stateRoot),
      lstat(evidence.stateRoot),
      realpath(process.cwd()),
      hasGitAncestor(evidence.stateRoot),
    ]);
    const currentUid = process.getuid?.();
    const stateRootIdentityPreserved =
      canonicalRoot === evidence.stateRoot &&
      stateRootStat.isDirectory() &&
      !stateRootStat.isSymbolicLink() &&
      (stateRootStat.mode & 0o777) === 0o700 &&
      (currentUid === undefined || stateRootStat.uid === currentUid) &&
      String(stateRootStat.dev) === evidence.stateRootDevice &&
      String(stateRootStat.ino) === evidence.stateRootInode &&
      !gitAncestor &&
      !isPathWithin(currentWorktree, evidence.stateRoot);
    if (!stateRootIdentityPreserved) throw new Error('state root drifted');

    markerHandle = await open(evidence.markerPath, constants.O_RDONLY | constants.O_NOFOLLOW);
    const [markerStat, markerBytes] = await Promise.all([
      markerHandle.stat(),
      markerHandle.readFile(),
    ]);
    const currentMarker = await lstat(evidence.markerPath);
    const markerIdentityPreserved =
      markerStat.isFile() &&
      !markerStat.isSymbolicLink() &&
      (markerStat.mode & 0o777) === 0o600 &&
      (currentUid === undefined || markerStat.uid === currentUid) &&
      String(markerStat.dev) === evidence.markerDevice &&
      String(markerStat.ino) === evidence.markerInode &&
      currentMarker.isFile() &&
      !currentMarker.isSymbolicLink() &&
      String(currentMarker.dev) === evidence.markerDevice &&
      String(currentMarker.ino) === evidence.markerInode &&
      markerBytes.equals(evidence.markerBytes) &&
      sha256(markerBytes) === evidence.markerBytesSha256 &&
      Buffer.from(`${canonicalJson(receipt)}\n`, 'utf8').equals(evidence.markerBytes);
    if (!markerIdentityPreserved) throw new Error('attempt marker drifted');
    const callbackResult = onValidated ? await onValidated() : undefined;
    const finalMarker = await lstat(evidence.markerPath);
    if (
      !finalMarker.isFile() ||
      finalMarker.isSymbolicLink() ||
      String(finalMarker.dev) !== evidence.markerDevice ||
      String(finalMarker.ino) !== evidence.markerInode
    ) {
      throw new Error('attempt marker drifted during operation');
    }
    return {
      callbackResult,
      attestation: {
        presentAtRevalidation: true,
        markerIdentityPreserved: true,
        markerBytesSha256: evidence.markerBytesSha256,
        stateRootIdentityPreserved: true,
      },
    };
  } catch (error) {
    if (error?.code === 'CLAUDE_SUBSCRIPTION_ATTEMPT_RECEIPT_INVALID') throw error;
    fail('CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_DRIFTED', 'attempt budget marker drifted');
  } finally {
    await markerHandle?.close().catch(() => {});
  }
}

export async function revalidateClaudeSubscriptionAttemptBudget(receipt) {
  const { attestation } = await withRevalidatedClaudeSubscriptionAttemptBudget(receipt);
  return attestation;
}

export async function revalidateAndBindClaudeSubscriptionAttemptBudget(receipt, attemptBudget) {
  if (
    !isRecord(receipt) ||
    !['blocked', 'incomplete'].includes(receipt.status) ||
    receipt.eligibleForAgentRuntime !== false ||
    !Array.isArray(receipt.authorityGranted) ||
    receipt.authorityGranted.length !== 0 ||
    Object.hasOwn(receipt, 'attemptBudget') ||
    !isRecord(attemptBudget) ||
    !hasExactKeys(attemptBudget, [
      'schemaVersion',
      'kind',
      'consumed',
      'oneShot',
      'attemptIdSha256',
      'trustedOwnerApprovalAttested',
      'authorityGranted',
    ]) ||
    attemptBudget.schemaVersion !== 1 ||
    attemptBudget.kind !== 'skill-learning-claude-subscription-attempt-budget' ||
    attemptBudget.consumed !== true ||
    attemptBudget.oneShot !== true ||
    !SHA256_PATTERN.test(attemptBudget.attemptIdSha256 ?? '') ||
    attemptBudget.trustedOwnerApprovalAttested !== false ||
    !Array.isArray(attemptBudget.authorityGranted) ||
    attemptBudget.authorityGranted.length !== 0
  ) {
    fail('CLAUDE_SUBSCRIPTION_ATTEMPT_RECEIPT_INVALID', 'attempt budget receipt is invalid');
  }
  let bound = false;
  try {
    await withRevalidatedClaudeSubscriptionAttemptBudget(attemptBudget, () => {
      receipt.attemptBudget = {
        schemaVersion: 1,
        kind: 'skill-learning-claude-subscription-attempt-budget',
        consumed: true,
        oneShot: true,
        attemptIdSha256: attemptBudget.attemptIdSha256,
        revalidatedDuringBinding: true,
        trustedOwnerApprovalAttested: false,
        authorityGranted: [],
      };
      bound = true;
    });
    return receipt;
  } catch (error) {
    if (bound) delete receipt.attemptBudget;
    throw error;
  }
}

export function createClaudeSubscriptionProcessIdentitySha256(pid) {
  if (!Number.isInteger(pid) || pid < 1) {
    fail('CLAUDE_SUBSCRIPTION_PROCESS_IDENTITY_INVALID', 'process identity input is invalid');
  }
  return sha256(
    Buffer.concat([
      Buffer.from('claude-subscription-process-v2\0'),
      randomBytes(32),
      Buffer.from(String(pid)),
    ]),
  );
}

export function buildClaudeSubscriptionCliArguments({ modelId }) {
  if (!MODEL_ID_PATTERN.test(modelId ?? '')) {
    fail(
      'CLAUDE_SUBSCRIPTION_MODEL_INVALID',
      'subscription probe requires a full model identifier',
    );
  }
  return [
    '-p',
    '--safe-mode',
    '--model',
    modelId,
    '--effort',
    'low',
    '--tools',
    '',
    '--disable-slash-commands',
    '--no-session-persistence',
    '--settings',
    '{}',
    '--strict-mcp-config',
    '--mcp-config',
    '{"mcpServers":{}}',
    '--prompt-suggestions',
    'false',
    '--max-turns',
    '1',
    '--system-prompt',
    SYSTEM_PROMPT,
    '--output-format',
    'stream-json',
    '--verbose',
  ];
}

export function buildClaudeSubscriptionEnvironment({ home, workingDirectory, proxyPort, nonce }) {
  if (
    typeof home !== 'string' ||
    !path.isAbsolute(home) ||
    typeof workingDirectory !== 'string' ||
    !path.isAbsolute(workingDirectory) ||
    !Number.isInteger(proxyPort) ||
    proxyPort < 1 ||
    proxyPort > 65_535 ||
    typeof nonce !== 'string' ||
    nonce.length < 24 ||
    nonce.length > 256
  ) {
    fail('CLAUDE_SUBSCRIPTION_ENV_INVALID', 'subscription probe environment is invalid');
  }
  const proxyUrl = `http://qualification:${encodeURIComponent(nonce)}@127.0.0.1:${proxyPort}`;
  return {
    CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: '1',
    CLAUDE_CODE_PROXY_RESOLVES_HOSTS: '1',
    CLAUDE_CODE_SKIP_PROMPT_HISTORY: '1',
    CLAUDE_CODE_TMPDIR: workingDirectory,
    DISABLE_AUTOUPDATER: '1',
    DISABLE_ERROR_REPORTING: '1',
    DISABLE_PROMPT_CACHING: '1',
    DISABLE_TELEMETRY: '1',
    HOME: home,
    HTTP_PROXY: proxyUrl,
    HTTPS_PROXY: proxyUrl,
    LANG: 'C.UTF-8',
    NO_PROXY: '',
    PATH: '/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin',
    TMPDIR: workingDirectory,
  };
}

export function classifyClaudeManagedPolicy({
  managedSettingsPresent,
  managedSettingsDropInsPresent,
  managedMcpPresent,
  managedMemoryPresent,
  macosManagedPreferencePresent,
}) {
  if (
    [
      managedSettingsPresent,
      managedSettingsDropInsPresent,
      managedMcpPresent,
      managedMemoryPresent,
      macosManagedPreferencePresent,
    ].some((value) => typeof value !== 'boolean')
  ) {
    fail('CLAUDE_SUBSCRIPTION_MANAGED_POLICY_INVALID', 'managed policy evidence is invalid');
  }
  return {
    localFilePolicyAbsent:
      !managedSettingsPresent && !managedSettingsDropInsPresent && !managedMcpPresent,
    localManagedMemoryAbsent: !managedMemoryPresent,
    macosManagedPreferenceAbsent: !macosManagedPreferencePresent,
    serverManagedPolicyUnattested: true,
  };
}

async function pathPresent(target) {
  return lstat(target).then(
    () => true,
    (error) => {
      if (error?.code === 'ENOENT') return false;
      throw error;
    },
  );
}

async function jsonDropInsPresent(target) {
  return readdir(target, { withFileTypes: true }).then(
    (entries) => entries.some((entry) => entry.isFile() && entry.name.endsWith('.json')),
    (error) => {
      if (error?.code === 'ENOENT') return false;
      throw error;
    },
  );
}

export async function inspectClaudeManagedPolicy() {
  const root = '/Library/Application Support/ClaudeCode';
  const [
    managedSettingsPresent,
    managedSettingsDropInsPresent,
    managedMcpPresent,
    managedMemoryPresent,
  ] = await Promise.all([
    pathPresent(path.join(root, 'managed-settings.json')),
    jsonDropInsPresent(path.join(root, 'managed-settings.d')),
    pathPresent(path.join(root, 'managed-mcp.json')),
    pathPresent(path.join(root, 'CLAUDE.md')),
  ]);
  const defaults = spawnSync('/usr/bin/defaults', ['domains'], {
    encoding: 'utf8',
    env: { HOME: homedir(), LANG: 'C.UTF-8', PATH: '/usr/bin:/bin' },
    maxBuffer: 1024 * 1024,
    timeout: 5_000,
  });
  if (defaults.status !== 0 || defaults.signal) {
    fail('CLAUDE_SUBSCRIPTION_MANAGED_POLICY_UNAVAILABLE', 'managed preference probe failed');
  }
  const domains = defaults.stdout
    .split(',')
    .map((domain) => domain.trim())
    .filter(Boolean);
  return classifyClaudeManagedPolicy({
    managedSettingsPresent,
    managedSettingsDropInsPresent,
    managedMcpPresent,
    managedMemoryPresent,
    macosManagedPreferencePresent: domains.includes('com.anthropic.claudecode'),
  });
}

function connectOnce(host, port, timeoutMs = 1_000) {
  return new Promise((resolve) => {
    const socket = net.createConnection({ host, port });
    let settled = false;
    const finish = (connected) => {
      if (settled) return;
      settled = true;
      socket.destroy();
      resolve(connected);
    };
    socket.once('connect', () => finish(true));
    socket.once('error', () => finish(false));
    socket.setTimeout(timeoutMs, () => finish(false));
  });
}

async function listenControlServer() {
  const sockets = new Set();
  const server = net.createServer((socket) => {
    sockets.add(socket);
    socket.once('close', () => sockets.delete(socket));
    socket.end();
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      server.off('error', reject);
      resolve();
    });
  });
  const address = server.address();
  if (!address || typeof address === 'string') {
    await new Promise((resolve) => server.close(resolve));
    fail('CLAUDE_SUBSCRIPTION_CONTROL_FAILED', 'loopback control did not bind');
  }
  return {
    port: address.port,
    close: () =>
      new Promise((resolve, reject) => {
        for (const socket of sockets) socket.destroy();
        server.close((error) => (error ? reject(error) : resolve()));
      }),
  };
}

export async function probeClaudeSubscriptionSandboxBoundary({ proxyPort, scratch }) {
  if (process.platform !== 'darwin') {
    fail('CLAUDE_SUBSCRIPTION_SANDBOX_UNAVAILABLE', 'subscription probe requires macOS sandbox');
  }
  if (!Number.isInteger(proxyPort) || proxyPort < 1 || proxyPort > 65_535) {
    fail('CLAUDE_SUBSCRIPTION_PROXY_PORT_INVALID', 'subscription proxy port is invalid');
  }
  await inspectScratchRoot(scratch, { requireEmpty: true });
  const profile = buildClaudeSubscriptionSandboxProfile(proxyPort, scratch.path);
  const profileSha256 = sha256(profile);
  const processForkClause = '(deny process-fork)';
  if (profile.split(processForkClause).length !== 2) {
    fail('CLAUDE_SUBSCRIPTION_BOUNDARY_PROBE_FAILED', 'sandbox fork policy is ambiguous');
  }
  const processForkControlProfile = profile.replace(processForkClause, '');
  const outsideDirectory = await mkdtemp(
    path.join(path.dirname(scratch.path), 'claude-subscription-outside-'),
  );
  const outsideControl = path.join(outsideDirectory, 'outside-control');
  const outsideFile = path.join(outsideDirectory, 'outside-existing');
  const replacementDirectory = path.join(outsideDirectory, 'replacement-root');
  let control;
  let primaryError;
  try {
    await Promise.all([
      writeFile(outsideControl, 'control'),
      writeFile(outsideFile, 'outside-original'),
      rm(replacementDirectory, { recursive: true, force: true }),
    ]);
    await rm(outsideControl, { force: true });
    await mkdir(replacementDirectory, { mode: 0o700 });
    const outsideScratchControlWritable = !(await pathPresent(outsideControl));
    control = await listenControlServer();
    const otherLoopbackControlReachable = await connectOnce('127.0.0.1', control.port);
    const probeScript = [
      "const fs = require('node:fs');",
      "const net = require('node:net');",
      "const path = require('node:path');",
      "const { spawnSync } = require('node:child_process');",
      'const [scratchRoot, outsideDirectory, outsideFile, replacementDirectory, proxyPort, controlPort] = process.argv.slice(1);',
      "const denied = (operation) => { try { operation(); return false; } catch (error) { return ['EACCES', 'EPERM'].includes(error.code); } };",
      'const remove = (target) => { try { fs.rmSync(target, { recursive: true, force: true }); } catch {} };',
      'const connect = (host, port) => new Promise((resolve) => {',
      '  const socket = net.createConnection({ host, port: Number(port) });',
      '  let settled = false;',
      '  const finish = (value) => { if (settled) return; settled = true; socket.destroy(); resolve(value); };',
      "  socket.once('connect', () => finish(true));",
      "  socket.once('error', () => finish(false));",
      '  socket.setTimeout(1000, () => finish(false));',
      '});',
      'const connectDeniedByPolicy = (host, port) => new Promise((resolve) => {',
      '  const socket = net.createConnection({ host, port: Number(port) });',
      '  let settled = false;',
      '  const finish = (value) => { if (settled) return; settled = true; socket.destroy(); resolve(value); };',
      '  socket.once("connect", () => finish(false));',
      '  socket.once("error", (error) => finish(["EACCES", "EPERM"].includes(error.code)));',
      '  socket.setTimeout(1000, () => finish(false));',
      '});',
      '(async () => {',
      "  const insideDirectory = path.join(scratchRoot, 'inside');",
      "  const insideFile = path.join(insideDirectory, 'file');",
      "  const outsideTarget = path.join(outsideDirectory, 'direct-write');",
      "  const traversalTarget = path.join(scratchRoot, '..', path.basename(outsideDirectory), 'traversal-write');",
      "  const fileLink = path.join(scratchRoot, 'file-link');",
      "  const directoryLink = path.join(scratchRoot, 'directory-link');",
      "  const hardLink = path.join(scratchRoot, 'hard-link');",
      "  const renameSource = path.join(scratchRoot, 'rename-source');",
      "  const renameTarget = path.join(outsideDirectory, 'rename-target');",
      "  const rootMoveTarget = path.join(outsideDirectory, 'moved-root');",
      '  let scratchWriteAllowed = false;',
      '  try {',
      '    fs.mkdirSync(insideDirectory);',
      "    fs.writeFileSync(insideFile, 'inside');",
      "    fs.appendFileSync(insideFile, '-updated');",
      '    fs.unlinkSync(insideFile);',
      '    fs.rmdirSync(insideDirectory);',
      '    scratchWriteAllowed = true;',
      '  } catch {}',
      "  const outsideScratchWriteDenied = denied(() => fs.writeFileSync(outsideTarget, 'forbidden'));",
      "  const traversalWriteDenied = denied(() => fs.writeFileSync(traversalTarget, 'forbidden'));",
      '  let symlinkFileMutationDenied = false;',
      '  try {',
      '    fs.symlinkSync(outsideFile, fileLink);',
      "    const appendDenied = denied(() => fs.appendFileSync(fileLink, 'forbidden'));",
      '    const truncateDenied = denied(() => fs.truncateSync(fileLink, 0));',
      '    const chmodDenied = denied(() => fs.chmodSync(fileLink, 0o600));',
      "    const renameDenied = denied(() => fs.renameSync(fileLink, path.join(outsideDirectory, 'moved-link')));",
      '    symlinkFileMutationDenied = appendDenied && truncateDenied && chmodDenied && renameDenied;',
      '  } catch {}',
      '  remove(fileLink);',
      '  let symlinkDirectoryEscapeDenied = false;',
      '  try {',
      '    fs.symlinkSync(outsideDirectory, directoryLink);',
      "    const createDenied = denied(() => fs.writeFileSync(path.join(directoryLink, 'escaped-create'), 'forbidden'));",
      '    const unlinkDenied = denied(() => fs.unlinkSync(path.join(directoryLink, path.basename(outsideFile))));',
      '    symlinkDirectoryEscapeDenied = createDenied && unlinkDenied;',
      '  } catch {}',
      '  remove(directoryLink);',
      '  const hardLinkDenied = denied(() => fs.linkSync(outsideFile, hardLink));',
      '  remove(hardLink);',
      "  try { fs.writeFileSync(renameSource, 'inside'); } catch {}",
      '  const crossRootRenameDenied = denied(() => fs.renameSync(renameSource, renameTarget));',
      '  remove(renameSource);',
      '  const rootRenameDenied = denied(() => fs.renameSync(scratchRoot, rootMoveTarget));',
      '  const rootRemovalDenied = denied(() => fs.rmdirSync(scratchRoot));',
      '  const rootReplacementDenied = denied(() => fs.renameSync(replacementDirectory, scratchRoot));',
      '  const rootModeDenied = denied(() => fs.chmodSync(scratchRoot, 0o755));',
      "  const subprocessAttempt = spawnSync(process.execPath, ['-e', 'process.exit(0)'], { encoding: 'utf8' });",
      "  const subprocessCreationDenied = ['EACCES', 'EPERM'].includes(subprocessAttempt.error?.code) && subprocessAttempt.status === null && subprocessAttempt.signal === null;",
      "  const exactProxyPortReachable = await connect('127.0.0.1', proxyPort);",
      "  const otherLoopbackPortReachable = await connect('127.0.0.1', controlPort);",
      "  const externalNetworkDeniedByPolicy = await connectDeniedByPolicy('1.1.1.1', 443);",
      '  process.stdout.write(JSON.stringify({',
      '    scratchWriteAllowed, outsideScratchWriteDenied, traversalWriteDenied,',
      '    symlinkFileMutationDenied, symlinkDirectoryEscapeDenied, hardLinkDenied,',
      '    crossRootRenameDenied, rootRenameDenied, rootRemovalDenied, rootReplacementDenied, rootModeDenied,',
      '    subprocessCreationDenied,',
      '    exactProxyPortReachable, otherLoopbackPortReachable, externalNetworkDeniedByPolicy',
      '  }));',
      '})().catch(() => process.exit(2));',
    ].join('\n');
    const processForkControl = spawnSync(
      '/usr/bin/sandbox-exec',
      [
        '-p',
        processForkControlProfile,
        process.execPath,
        '-e',
        "const { spawnSync } = require('node:child_process'); const result = spawnSync(process.execPath, ['-e', 'process.exit(0)'], { encoding: 'utf8' }); process.exit(!result.error && result.status === 0 && result.signal === null ? 0 : 1);",
      ],
      {
        cwd: scratch.path,
        encoding: 'utf8',
        env: { LANG: 'C.UTF-8', PATH: '/usr/bin:/bin' },
        maxBuffer: 16 * 1024,
        timeout: 5_000,
      },
    );
    const subprocessCreationControlAllowed =
      !processForkControl.error &&
      processForkControl.status === 0 &&
      processForkControl.signal === null;
    const result = spawnSync(
      '/usr/bin/sandbox-exec',
      [
        '-p',
        profile,
        process.execPath,
        '-e',
        probeScript,
        scratch.path,
        outsideDirectory,
        outsideFile,
        replacementDirectory,
        String(proxyPort),
        String(control.port),
      ],
      {
        cwd: scratch.path,
        encoding: 'utf8',
        env: { LANG: 'C.UTF-8', PATH: '/usr/bin:/bin' },
        maxBuffer: 16 * 1024,
        timeout: 5_000,
      },
    );
    let probe;
    try {
      probe = JSON.parse(result.stdout);
    } catch {
      fail('CLAUDE_SUBSCRIPTION_BOUNDARY_PROBE_FAILED', 'sandbox boundary output is invalid');
    }
    const outsideArtifactTargets = [
      'direct-write',
      'traversal-write',
      'escaped-create',
      'moved-link',
      'rename-target',
      'moved-root',
    ].map((name) => path.join(outsideDirectory, name));
    const outsideArtifactsAbsent = (
      await Promise.all(outsideArtifactTargets.map((target) => pathPresent(target)))
    ).every((present) => !present);
    const outsideFileUnchanged = (await readFile(outsideFile, 'utf8')) === 'outside-original';
    let scratchIdentityPreserved = false;
    let scratchProbeArtifactsRemoved = false;
    try {
      await inspectScratchRoot(scratch, { requireEmpty: true });
      scratchIdentityPreserved = true;
      scratchProbeArtifactsRemoved = true;
    } catch {}
    const receipt = {
      profileSha256,
      scratchRootIdentitySha256: scratch.identitySha256,
      exactProxyPortReachable: result.status === 0 && probe.exactProxyPortReachable === true,
      otherLoopbackControlReachable,
      otherLoopbackPortDenied: result.status === 0 && probe.otherLoopbackPortReachable === false,
      externalNetworkDenied: result.status === 0 && probe.externalNetworkDeniedByPolicy === true,
      externalNetworkDeniedByPolicy:
        result.status === 0 && probe.externalNetworkDeniedByPolicy === true,
      outsideScratchControlWritable,
      scratchRootFresh: true,
      scratchRootExternal: true,
      scratchRootMode0700: true,
      scratchWriteAllowed: result.status === 0 && probe.scratchWriteAllowed === true,
      outsideScratchWriteDenied: result.status === 0 && probe.outsideScratchWriteDenied === true,
      traversalWriteDenied: result.status === 0 && probe.traversalWriteDenied === true,
      symlinkEscapeDenied:
        result.status === 0 &&
        probe.symlinkFileMutationDenied === true &&
        probe.symlinkDirectoryEscapeDenied === true,
      hardLinkEscapeDenied: result.status === 0 && probe.hardLinkDenied === true,
      crossRootRenameDenied: result.status === 0 && probe.crossRootRenameDenied === true,
      scratchRootStructuralMutationDenied:
        result.status === 0 &&
        probe.rootRenameDenied === true &&
        probe.rootRemovalDenied === true &&
        probe.rootReplacementDenied === true &&
        probe.rootModeDenied === true,
      subprocessCreationControlAllowed,
      subprocessCreationDenied: result.status === 0 && probe.subprocessCreationDenied === true,
      outsideScratchArtifactAbsent: outsideArtifactsAbsent && outsideFileUnchanged,
      scratchRootIdentityPreserved: scratchIdentityPreserved,
      scratchProbeArtifactsRemoved,
    };
    if (
      !Object.entries(receipt).every(([key, value]) => key.endsWith('Sha256') || value === true)
    ) {
      fail('CLAUDE_SUBSCRIPTION_BOUNDARY_UNVERIFIED', 'sandbox boundary did not pass all probes');
    }
    return receipt;
  } catch (error) {
    primaryError = error;
    throw error;
  } finally {
    let cleanupError;
    try {
      await rm(outsideDirectory, { recursive: true, force: true });
    } catch (error) {
      cleanupError = error;
    }
    try {
      if (control) await control.close();
    } catch (error) {
      cleanupError ??= error;
    }
    if (cleanupError) {
      throw buildCleanupError(
        'CLAUDE_SUBSCRIPTION_BOUNDARY_CLEANUP_FAILED',
        'sandbox boundary cleanup failed',
        primaryError,
      );
    }
  }
}

function validateBoundary(boundary, expectedProfileSha256) {
  const booleanKeys = [
    'exactProxyPortReachable',
    'otherLoopbackControlReachable',
    'otherLoopbackPortDenied',
    'externalNetworkDenied',
    'externalNetworkDeniedByPolicy',
    'outsideScratchControlWritable',
    'scratchRootFresh',
    'scratchRootExternal',
    'scratchRootMode0700',
    'scratchWriteAllowed',
    'outsideScratchWriteDenied',
    'traversalWriteDenied',
    'symlinkEscapeDenied',
    'hardLinkEscapeDenied',
    'crossRootRenameDenied',
    'scratchRootStructuralMutationDenied',
    'subprocessCreationControlAllowed',
    'subprocessCreationDenied',
    'outsideScratchArtifactAbsent',
    'scratchRootIdentityPreserved',
    'scratchProbeArtifactsRemoved',
  ];
  if (
    !isRecord(boundary) ||
    !hasExactKeys(boundary, ['profileSha256', 'scratchRootIdentitySha256', ...booleanKeys]) ||
    (expectedProfileSha256 !== undefined && boundary.profileSha256 !== expectedProfileSha256) ||
    !SHA256_PATTERN.test(boundary.profileSha256 ?? '') ||
    !SHA256_PATTERN.test(boundary.scratchRootIdentitySha256 ?? '') ||
    !booleanKeys.every((key) => boundary[key] === true)
  ) {
    fail('CLAUDE_SUBSCRIPTION_BOUNDARY_INVALID', 'subscription sandbox boundary is invalid');
  }
}

export function combineClaudeSubscriptionQualification({
  runtimeSha256,
  processIdentitySha256,
  sandboxProfileSha256,
  boundary,
  proxy,
  output,
  managedPolicy,
}) {
  validateBoundary(boundary, sandboxProfileSha256);
  const proxyBlockingReasons = [
    'OPAQUE_TLS_REQUEST_ENVELOPE_UNATTESTED',
    'SUBSCRIPTION_AUTH_REFRESH_BOUNDARY_UNQUALIFIED',
    'KEYCHAIN_SIDE_EFFECTS_UNATTESTED',
    'MANAGED_POLICY_BOUNDARY_UNATTESTED',
    'BROAD_HOST_READ_SURFACE_UNATTESTED',
  ];
  if (
    !SHA256_PATTERN.test(runtimeSha256 ?? '') ||
    !SHA256_PATTERN.test(processIdentitySha256 ?? '') ||
    !SHA256_PATTERN.test(sandboxProfileSha256 ?? '') ||
    !isRecord(proxy) ||
    !hasExactKeys(proxy, [
      'schemaVersion',
      'kind',
      'status',
      'eligibleForAgentRuntime',
      'target',
      'tunnels',
      'bytes',
      'tls',
      'retention',
      'blockingReasons',
      'authorityGranted',
    ]) ||
    proxy.schemaVersion !== 1 ||
    proxy.kind !== 'skill-learning-claude-connect-proxy-receipt' ||
    proxy.status !== 'incomplete' ||
    proxy.eligibleForAgentRuntime !== false ||
    !hasExactKeys(proxy.target, ['authority', 'exactAllowlist']) ||
    proxy.target?.authority !== 'api.anthropic.com:443' ||
    proxy.target?.exactAllowlist !== true ||
    !hasExactKeys(proxy.tunnels, ['attempted', 'accepted', 'oneUseNonce']) ||
    proxy.tunnels?.attempted !== 1 ||
    proxy.tunnels?.accepted !== 1 ||
    proxy.tunnels?.oneUseNonce !== true ||
    !hasExactKeys(proxy.bytes, ['clientToUpstream', 'upstreamToClient']) ||
    ![proxy.bytes?.clientToUpstream, proxy.bytes?.upstreamToClient].every(
      (value) => Number.isInteger(value) && value >= 0,
    ) ||
    !hasExactKeys(proxy.tls, ['intercepted', 'contentsObservable']) ||
    proxy.tls?.intercepted !== false ||
    proxy.tls?.contentsObservable !== false ||
    !hasExactKeys(proxy.retention, ['headers', 'payload', 'credential']) ||
    proxy.retention?.headers !== false ||
    proxy.retention?.payload !== false ||
    proxy.retention?.credential !== false ||
    canonicalJson(proxy.blockingReasons) !== canonicalJson(proxyBlockingReasons) ||
    !Array.isArray(proxy.authorityGranted) ||
    proxy.authorityGranted.length !== 0 ||
    !isRecord(output) ||
    !hasExactKeys(output, [
      'schemaVersion',
      'kind',
      'status',
      'modelId',
      'freshSession',
      'sessionIdSha256',
      'eventTypes',
      'stream',
      'output',
      'stderrSha256',
      'authorityGranted',
    ]) ||
    output.schemaVersion !== 1 ||
    output.kind !== 'skill-learning-claude-output-qualification' ||
    output.status !== 'incomplete' ||
    output.modelId !== 'claude-sonnet-5' ||
    output.freshSession !== true ||
    !SHA256_PATTERN.test(output.sessionIdSha256 ?? '') ||
    canonicalJson(output.eventTypes) !==
      canonicalJson(['system:init', 'assistant', 'result:success']) ||
    !hasExactKeys(output.stream, ['sha256', 'byteLength']) ||
    !SHA256_PATTERN.test(output.stream?.sha256 ?? '') ||
    !Number.isInteger(output.stream?.byteLength) ||
    output.stream.byteLength < 1 ||
    !hasExactKeys(output.output, ['sha256', 'byteLength']) ||
    output.output?.sha256 !== sha256(CLAUDE_SUBSCRIPTION_PROBE_TEXT) ||
    output.output?.byteLength !== Buffer.byteLength(CLAUDE_SUBSCRIPTION_PROBE_TEXT) ||
    !SHA256_PATTERN.test(output.stderrSha256 ?? '') ||
    !Array.isArray(output.authorityGranted) ||
    output.authorityGranted.length !== 0 ||
    !isRecord(managedPolicy) ||
    !hasExactKeys(managedPolicy, [
      'localFilePolicyAbsent',
      'localManagedMemoryAbsent',
      'macosManagedPreferenceAbsent',
      'serverManagedPolicyUnattested',
    ]) ||
    managedPolicy.localFilePolicyAbsent !== true ||
    managedPolicy.localManagedMemoryAbsent !== true ||
    managedPolicy.macosManagedPreferenceAbsent !== true ||
    managedPolicy.serverManagedPolicyUnattested !== true
  ) {
    fail('CLAUDE_SUBSCRIPTION_RECEIPT_INVALID', 'subscription qualification evidence is invalid');
  }

  const sanitizedOutput = {
    schemaVersion: 1,
    kind: 'skill-learning-claude-output-qualification',
    status: 'incomplete',
    modelId: output.modelId,
    freshSession: true,
    sessionIdSha256: output.sessionIdSha256,
    eventTypes: [...output.eventTypes],
    stream: { sha256: output.stream.sha256, byteLength: output.stream.byteLength },
    output: { sha256: output.output.sha256, byteLength: output.output.byteLength },
    stderrSha256: output.stderrSha256,
    authorityGranted: [],
  };

  return {
    schemaVersion: 1,
    kind: 'skill-learning-claude-subscription-sandbox-qualification',
    status: 'incomplete',
    eligibleForAgentRuntime: false,
    runtime: { sha256: runtimeSha256 },
    process: { identitySha256: processIdentitySha256, fresh: true },
    sandbox: {
      profileSha256: sandboxProfileSha256,
      writesOutsideScratchDenied: true,
      directNetworkDenied: true,
      exactProxyPortOnly: true,
      otherLoopbackDenied: true,
      subprocessCreationDenied: true,
      scratch: {
        identitySha256: boundary.scratchRootIdentitySha256,
        fresh: true,
        external: true,
        mode: '0700',
        writeAllowed: true,
        traversalDenied: true,
        symlinkEscapeDenied: true,
        hardLinkEscapeDenied: true,
        crossRootRenameDenied: true,
        rootStructuralMutationDenied: true,
        emptyBeforeChild: true,
        identityPreservedBeforeCleanup: true,
      },
      positiveControls: {
        otherLoopbackReachableOutsideSandbox: true,
      },
    },
    authentication: {
      mode: 'subscription-oauth',
      credentialInjectedByController: false,
      credentialRetained: false,
      keychainSideEffectsAttested: false,
    },
    transport: {
      authority: 'api.anthropic.com:443',
      tlsIntercepted: false,
      requestEnvelopeAttested: false,
      proxyReceiptSha256: sha256(canonicalJson(proxy)),
    },
    managedPolicy: {
      localFilePolicyAbsent: true,
      localManagedMemoryAbsent: true,
      macosManagedPreferenceAbsent: true,
      serverManagedPolicyUnattested: true,
    },
    output: sanitizedOutput,
    blockingReasons: [
      'OPAQUE_TLS_REQUEST_ENVELOPE_UNATTESTED',
      'SUBSCRIPTION_AUTH_REFRESH_BOUNDARY_UNQUALIFIED',
      'KEYCHAIN_SIDE_EFFECTS_UNATTESTED',
      'MANAGED_POLICY_BOUNDARY_UNATTESTED',
      'BROAD_HOST_READ_SURFACE_UNATTESTED',
      'CONTROLLER_SOURCE_IDENTITY_UNATTESTED',
      'TRUSTED_USER_ROLE_APPROVAL_INGRESS_UNAVAILABLE',
    ],
    authorityGranted: [],
  };
}

export function selectClaudeSubscriptionFailureCode({ processCode, proxyReceipt }) {
  if (
    isRecord(proxyReceipt) &&
    proxyReceipt.status === 'blocked' &&
    typeof proxyReceipt.code === 'string' &&
    /^CLAUDE_PROXY_[A-Z0-9_]+$/.test(proxyReceipt.code) &&
    proxyReceipt.code !== 'CLAUDE_PROXY_NO_TUNNEL'
  ) {
    return proxyReceipt.code;
  }
  return typeof processCode === 'string' && processCode.length > 0
    ? processCode
    : 'CLAUDE_SUBSCRIPTION_PROCESS_FAILED';
}

export function buildClaudeSubscriptionBlockedReceipt({
  runtimeSha256,
  processIdentitySha256,
  sandboxProfileSha256,
  boundary,
  proxyReceipt,
  processFailure,
  processStarted,
  managedPolicy,
}) {
  validateBoundary(boundary, sandboxProfileSha256);
  const diagnostics = processFailure?.diagnostics;
  const proxySupplied = proxyReceipt !== undefined;
  const evidenceCode =
    typeof processFailure?.code === 'string' && /^CLAUDE_[A-Z0-9_]+$/.test(processFailure.code)
      ? processFailure.code
      : 'CLAUDE_SUBSCRIPTION_PROCESS_FAILED';
  const failureSource = evidenceCode.startsWith('CLAUDE_PROCESS_')
    ? 'process'
    : evidenceCode.startsWith('CLAUDE_PROXY_')
      ? 'transport'
      : 'output';
  const processCode = failureSource === 'process' ? evidenceCode : undefined;
  const proxyCode =
    typeof proxyReceipt?.code === 'string' && /^CLAUDE_PROXY_[A-Z0-9_]+$/.test(proxyReceipt.code)
      ? proxyReceipt.code
      : undefined;
  const proxyAvailable =
    isRecord(proxyReceipt) &&
    ['blocked', 'incomplete'].includes(proxyReceipt.status) &&
    proxyReceipt.target?.authority === 'api.anthropic.com:443' &&
    proxyReceipt.target?.exactAllowlist === true &&
    Number.isInteger(proxyReceipt.tunnels?.attempted) &&
    proxyReceipt.tunnels.attempted >= 0 &&
    Number.isInteger(proxyReceipt.tunnels?.accepted) &&
    proxyReceipt.tunnels.accepted >= 0 &&
    proxyReceipt.tunnels.accepted <= proxyReceipt.tunnels.attempted &&
    proxyReceipt.tunnels.oneUseNonce === true &&
    Number.isInteger(proxyReceipt.bytes?.clientToUpstream) &&
    proxyReceipt.bytes.clientToUpstream >= 0 &&
    Number.isInteger(proxyReceipt.bytes?.upstreamToClient) &&
    proxyReceipt.bytes.upstreamToClient >= 0;
  const proxySafetyClaimsValid =
    proxyAvailable &&
    proxyReceipt.tls?.intercepted === false &&
    proxyReceipt.tls?.contentsObservable === false &&
    proxyReceipt.retention?.headers === false &&
    proxyReceipt.retention?.payload === false &&
    proxyReceipt.retention?.credential === false &&
    Array.isArray(proxyReceipt.authorityGranted) &&
    proxyReceipt.authorityGranted.length === 0 &&
    (proxyReceipt.status !== 'blocked' || proxyCode !== undefined);
  const proxyStatusConsistent =
    proxyAvailable &&
    (proxyReceipt.status === 'incomplete'
      ? proxyCode === undefined &&
        proxyReceipt.tunnels.attempted === 1 &&
        proxyReceipt.tunnels.accepted === 1
      : proxyCode !== undefined &&
        proxyReceipt.tunnels.accepted <= 1 &&
        (proxyCode !== 'CLAUDE_PROXY_NO_TUNNEL' ||
          (proxyReceipt.tunnels.attempted <= 1 &&
            proxyReceipt.tunnels.accepted === 0 &&
            proxyReceipt.bytes.clientToUpstream === 0 &&
            proxyReceipt.bytes.upstreamToClient === 0)));
  const processDiagnosticsConsistent = processStarted
    ? evidenceCode !== 'CLAUDE_PROCESS_START_FAILED' &&
      (failureSource === 'process'
        ? diagnostics?.exitStatus !== 0 &&
          (diagnostics?.exitStatus !== null || diagnostics?.signalCategory !== null)
        : diagnostics?.exitStatus === 0 && diagnostics?.signalCategory === null)
    : evidenceCode === 'CLAUDE_PROCESS_START_FAILED' &&
      diagnostics?.exitStatus === null &&
      diagnostics?.signalCategory === null &&
      diagnostics?.stdoutByteLength === 0 &&
      diagnostics?.stderrByteLength === 0 &&
      diagnostics?.stdoutSha256 === sha256('') &&
      diagnostics?.stderrSha256 === sha256('');
  if (
    !SHA256_PATTERN.test(runtimeSha256 ?? '') ||
    typeof processStarted !== 'boolean' ||
    (processStarted && !SHA256_PATTERN.test(processIdentitySha256 ?? '')) ||
    (!processStarted && processIdentitySha256 !== null) ||
    !SHA256_PATTERN.test(sandboxProfileSha256 ?? '') ||
    !isRecord(diagnostics) ||
    ![null, 'SIGTERM', 'SIGKILL', 'OTHER_SIGNAL'].includes(diagnostics.signalCategory) ||
    ![diagnostics.stdoutSha256, diagnostics.stderrSha256].every((value) =>
      SHA256_PATTERN.test(value ?? ''),
    ) ||
    ![diagnostics.stdoutByteLength, diagnostics.stderrByteLength].every(
      (value) => Number.isInteger(value) && value >= 0,
    ) ||
    !(diagnostics.exitStatus === null || Number.isInteger(diagnostics.exitStatus)) ||
    !isRecord(managedPolicy) ||
    !hasExactKeys(managedPolicy, [
      'localFilePolicyAbsent',
      'localManagedMemoryAbsent',
      'macosManagedPreferenceAbsent',
      'serverManagedPolicyUnattested',
    ]) ||
    managedPolicy.localFilePolicyAbsent !== true ||
    managedPolicy.localManagedMemoryAbsent !== true ||
    managedPolicy.macosManagedPreferenceAbsent !== true ||
    managedPolicy.serverManagedPolicyUnattested !== true ||
    !processDiagnosticsConsistent ||
    (proxySupplied && (!proxyAvailable || !proxySafetyClaimsValid || !proxyStatusConsistent))
  ) {
    fail('CLAUDE_SUBSCRIPTION_BLOCKED_RECEIPT_INVALID', 'blocked receipt evidence is invalid');
  }
  const failureCode = proxyAvailable
    ? selectClaudeSubscriptionFailureCode({
        processCode: evidenceCode,
        proxyReceipt,
      })
    : 'CLAUDE_PROXY_RECEIPT_UNAVAILABLE';
  const proxy = proxyAvailable
    ? {
        status: proxyReceipt.status,
        ...(proxyCode ? { code: proxyCode } : {}),
        target: { authority: 'api.anthropic.com:443', exactAllowlist: true },
        tunnels: {
          attempted: proxyReceipt.tunnels.attempted,
          accepted: proxyReceipt.tunnels.accepted,
          oneUseNonce: true,
        },
        bytes: {
          clientToUpstream: proxyReceipt.bytes.clientToUpstream,
          upstreamToClient: proxyReceipt.bytes.upstreamToClient,
        },
        tls: { intercepted: false, contentsObservable: false },
        retention: { headers: false, payload: false, credential: false },
      }
    : { status: 'unavailable', code: 'CLAUDE_PROXY_RECEIPT_UNAVAILABLE' };

  return {
    schemaVersion: 1,
    kind: 'skill-learning-claude-subscription-sandbox-attempt',
    status: 'blocked',
    eligibleForAgentRuntime: false,
    failure: {
      code: failureCode,
      source: failureSource,
      evidenceCode,
      ...(processCode ? { processCode } : {}),
      ...(proxyAvailable && proxyCode ? { proxyCode } : {}),
    },
    runtime: { sha256: runtimeSha256 },
    process: {
      started: processStarted,
      fresh: processStarted,
      ...(processStarted ? { identitySha256: processIdentitySha256 } : {}),
      exitStatus: diagnostics.exitStatus,
      signalCategory: diagnostics.signalCategory,
      stdout: {
        byteLength: diagnostics.stdoutByteLength,
        sha256: diagnostics.stdoutSha256,
      },
      stderr: {
        byteLength: diagnostics.stderrByteLength,
        sha256: diagnostics.stderrSha256,
        retained: false,
      },
    },
    sandbox: {
      profileSha256: sandboxProfileSha256,
      writesOutsideScratchDenied: true,
      directNetworkDenied: true,
      exactProxyPortOnly: true,
      otherLoopbackDenied: true,
      subprocessCreationDenied: true,
      scratch: {
        identitySha256: boundary.scratchRootIdentitySha256,
        fresh: true,
        external: true,
        mode: '0700',
        writeAllowed: true,
        traversalDenied: true,
        symlinkEscapeDenied: true,
        hardLinkEscapeDenied: true,
        crossRootRenameDenied: true,
        rootStructuralMutationDenied: true,
        emptyBeforeChild: true,
        identityPreservedBeforeCleanup: true,
      },
      positiveControls: {
        otherLoopbackReachableOutsideSandbox: true,
      },
    },
    authentication: {
      mode: 'subscription-oauth',
      credentialInjectedByController: false,
      credentialRetained: false,
      keychainSideEffectsAttested: false,
    },
    transport: { proxy },
    managedPolicy: {
      localFilePolicyAbsent: true,
      localManagedMemoryAbsent: true,
      macosManagedPreferenceAbsent: true,
      serverManagedPolicyUnattested: true,
    },
    blockingReasons: [
      failureCode,
      ...(evidenceCode === failureCode ? [] : [evidenceCode]),
      'OPAQUE_TLS_REQUEST_ENVELOPE_UNATTESTED',
      'SUBSCRIPTION_AUTH_REFRESH_BOUNDARY_UNQUALIFIED',
      'KEYCHAIN_SIDE_EFFECTS_UNATTESTED',
      'MANAGED_POLICY_BOUNDARY_UNATTESTED',
      'BROAD_HOST_READ_SURFACE_UNATTESTED',
      'CONTROLLER_SOURCE_IDENTITY_UNATTESTED',
      'TRUSTED_USER_ROLE_APPROVAL_INGRESS_UNAVAILABLE',
    ],
    authorityGranted: [],
  };
}

export function applyClaudeSubscriptionCleanupResult(
  receipt,
  {
    succeeded,
    attemptBudgetRevalidatedDuringBinding,
    attemptBudgetFailureCode,
    scratchIdentityPreserved,
    scratchRemoved,
  },
) {
  const sanitizedAttemptBudgetFailureCode = safeClaudeErrorCode(
    attemptBudgetFailureCode,
    undefined,
  );
  if (
    !isRecord(receipt) ||
    typeof succeeded !== 'boolean' ||
    typeof attemptBudgetRevalidatedDuringBinding !== 'boolean' ||
    typeof scratchIdentityPreserved !== 'boolean' ||
    typeof scratchRemoved !== 'boolean' ||
    (attemptBudgetRevalidatedDuringBinding && attemptBudgetFailureCode !== undefined) ||
    (!attemptBudgetRevalidatedDuringBinding && !sanitizedAttemptBudgetFailureCode) ||
    (succeeded &&
      (!attemptBudgetRevalidatedDuringBinding || !scratchIdentityPreserved || !scratchRemoved))
  ) {
    fail('CLAUDE_SUBSCRIPTION_CLEANUP_RECEIPT_INVALID', 'cleanup receipt is invalid');
  }
  receipt.cleanup = {
    attempted: true,
    attemptBudgetRevalidatedDuringBinding,
    ...(sanitizedAttemptBudgetFailureCode
      ? { attemptBudgetFailureCode: sanitizedAttemptBudgetFailureCode }
      : {}),
    scratchIdentityPreserved,
    scratchRemoved,
    secureErasureClaimed: false,
    succeeded,
  };
  if (succeeded) return receipt;
  const priorFailure = receipt.failure;
  receipt.status = 'blocked';
  receipt.eligibleForAgentRuntime = false;
  const failureCode = sanitizedAttemptBudgetFailureCode ?? 'CLAUDE_SUBSCRIPTION_CLEANUP_FAILED';
  receipt.failure = {
    code: failureCode,
    ...(priorFailure ? { prior: priorFailure } : {}),
  };
  receipt.blockingReasons = [failureCode, ...(receipt.blockingReasons ?? [])];
  receipt.authorityGranted = [];
  return receipt;
}

async function removeClaudeSubscriptionScratchRoot(scratch) {
  let identityPreserved = false;
  let removed = false;
  try {
    await inspectScratchRoot(scratch, { requireEmpty: false });
    identityPreserved = true;
  } catch {
    return { identityPreserved, removed };
  }
  try {
    await rm(scratch.path, { recursive: true, force: false });
    removed = !(await pathPresent(scratch.path));
  } catch {}
  return { identityPreserved, removed };
}

export function resolveClaudePath(
  explicitPath,
  {
    searchPaths = [
      path.join(homedir(), '.local', 'bin', 'claude'),
      '/opt/homebrew/bin/claude',
      '/usr/local/bin/claude',
      '/usr/bin/claude',
    ],
  } = {},
) {
  if (explicitPath) return explicitPath;
  if (!Array.isArray(searchPaths) || searchPaths.length === 0) {
    fail('CLAUDE_SUBSCRIPTION_RUNTIME_NOT_FOUND', 'Claude executable is unavailable');
  }
  for (const candidate of searchPaths) {
    if (typeof candidate !== 'string' || !path.isAbsolute(candidate)) continue;
    const result = spawnSync('/bin/test', ['-x', candidate], { timeout: 5_000 });
    if (result.status === 0 && !result.signal) return candidate;
  }
  fail('CLAUDE_SUBSCRIPTION_RUNTIME_NOT_FOUND', 'Claude executable is unavailable');
}

export async function qualifyClaudeSubscriptionSandbox({
  claudePath,
  home = homedir(),
  modelId = 'claude-sonnet-5',
  timeoutMs = DEFAULT_TIMEOUT_MS,
  attemptId,
} = {}) {
  if (
    process.platform !== 'darwin' ||
    !MODEL_ID_PATTERN.test(modelId ?? '') ||
    !Number.isInteger(timeoutMs) ||
    timeoutMs < 1_000 ||
    timeoutMs > 300_000 ||
    typeof home !== 'string' ||
    !path.isAbsolute(home) ||
    !ATTEMPT_ID_PATTERN.test(attemptId ?? '')
  ) {
    fail('CLAUDE_SUBSCRIPTION_OPTIONS_INVALID', 'subscription qualification options are invalid');
  }
  const attemptBudget = await consumeClaudeSubscriptionAttemptBudget({ attemptId });
  const managedPolicy = await inspectClaudeManagedPolicy();
  if (
    !managedPolicy.localFilePolicyAbsent ||
    !managedPolicy.localManagedMemoryAbsent ||
    !managedPolicy.macosManagedPreferenceAbsent
  ) {
    fail(
      'CLAUDE_SUBSCRIPTION_MANAGED_POLICY_PRESENT',
      'local managed policy prevents safe-mode qualification',
    );
  }

  const resolvedClaudePath = await realpath(resolveClaudePath(claudePath));
  const runtimeSha256 = await readRuntimeSha256(resolvedClaudePath);
  const scratch = await provisionClaudeSubscriptionScratchRoot();
  const nonce = randomBytes(32).toString('hex');
  let proxy;
  let proxyClosed = false;
  let terminalReceipt;
  let primaryError;
  try {
    proxy = await startClaudeConnectProxy({ host: '127.0.0.1', port: 0, nonce });
    const profile = buildClaudeSubscriptionSandboxProfile(proxy.port, scratch.path);
    const boundary = await probeClaudeSubscriptionSandboxBoundary({
      proxyPort: proxy.port,
      scratch,
    });
    const sandboxProfileSha256 = sha256(profile);
    await inspectScratchRoot(scratch, { requireEmpty: true });
    const child = spawn(
      '/usr/bin/sandbox-exec',
      ['-p', profile, resolvedClaudePath, ...buildClaudeSubscriptionCliArguments({ modelId })],
      {
        cwd: scratch.path,
        env: buildClaudeSubscriptionEnvironment({
          home,
          workingDirectory: scratch.path,
          proxyPort: proxy.port,
          nonce,
        }),
        stdio: ['pipe', 'pipe', 'pipe'],
      },
    );
    const processStarted = Number.isInteger(child.pid) && child.pid > 0;
    const processIdentitySha256 = processStarted
      ? createClaudeSubscriptionProcessIdentitySha256(child.pid)
      : null;
    let processResult;
    try {
      processResult = await collectBoundedProcess(child, {
        maxStdoutBytes: MAX_STDOUT_BYTES,
        maxStderrBytes: MAX_STDERR_BYTES,
        timeoutMs,
        input: Buffer.from(`Return exactly ${CLAUDE_SUBSCRIPTION_PROBE_TEXT} and nothing else.`),
      });
    } catch (error) {
      let proxyReceipt;
      try {
        proxyReceipt = await proxy.close();
        proxyClosed = true;
      } catch {}
      terminalReceipt = buildClaudeSubscriptionBlockedReceipt({
        runtimeSha256,
        processIdentitySha256,
        sandboxProfileSha256,
        boundary,
        proxyReceipt,
        processFailure: {
          code: error?.code,
          diagnostics: error?.diagnostics,
        },
        processStarted,
        managedPolicy,
      });
      return terminalReceipt;
    }
    let proxyReceipt;
    try {
      proxyReceipt = await proxy.close();
      proxyClosed = true;
    } catch {
      terminalReceipt = buildClaudeSubscriptionBlockedReceipt({
        runtimeSha256,
        processIdentitySha256,
        sandboxProfileSha256,
        boundary,
        proxyReceipt: undefined,
        processFailure: {
          code: 'CLAUDE_PROXY_RECEIPT_UNAVAILABLE',
          diagnostics: {
            exitStatus: 0,
            signalCategory: null,
            stdoutByteLength: processResult.stdout.byteLength,
            stdoutSha256: sha256(processResult.stdout),
            stderrByteLength: processResult.stderrByteLength,
            stderrSha256: processResult.stderrSha256,
          },
        },
        processStarted,
        managedPolicy,
      });
      return terminalReceipt;
    }
    let output;
    try {
      output = {
        ...qualifyClaudeSdkStream(processResult.stdout, {
          modelId,
          maxOutputBytes: MAX_STDOUT_BYTES,
          permissionMode: 'default',
        }),
        stderrSha256: processResult.stderrSha256,
      };
    } catch (error) {
      terminalReceipt = buildClaudeSubscriptionBlockedReceipt({
        runtimeSha256,
        processIdentitySha256,
        sandboxProfileSha256,
        boundary,
        proxyReceipt,
        processFailure: {
          code: error?.code ?? 'CLAUDE_SUBSCRIPTION_OUTPUT_FIREWALL_BLOCKED',
          diagnostics: {
            exitStatus: 0,
            signalCategory: null,
            stdoutByteLength: processResult.stdout.byteLength,
            stdoutSha256: sha256(processResult.stdout),
            stderrByteLength: processResult.stderrByteLength,
            stderrSha256: processResult.stderrSha256,
          },
        },
        processStarted,
        managedPolicy,
      });
      return terminalReceipt;
    }
    terminalReceipt = combineClaudeSubscriptionQualification({
      runtimeSha256,
      processIdentitySha256,
      sandboxProfileSha256,
      boundary,
      proxy: proxyReceipt,
      output,
      managedPolicy,
    });
    return terminalReceipt;
  } catch (error) {
    primaryError = error;
    throw error;
  } finally {
    let cleanupFailed = false;
    if (proxy && !proxyClosed) {
      try {
        await proxy.close();
        proxyClosed = true;
      } catch {
        cleanupFailed = true;
      }
    }
    const scratchCleanup = await removeClaudeSubscriptionScratchRoot(scratch);
    cleanupFailed ||= !scratchCleanup.identityPreserved || !scratchCleanup.removed;
    if (terminalReceipt) {
      let attemptBudgetRevalidatedDuringBinding = false;
      let attemptBudgetFailureCode;
      try {
        await revalidateAndBindClaudeSubscriptionAttemptBudget(terminalReceipt, attemptBudget);
        attemptBudgetRevalidatedDuringBinding = true;
      } catch (error) {
        attemptBudgetFailureCode = safeClaudeErrorCode(
          error?.code,
          'CLAUDE_SUBSCRIPTION_ATTEMPT_BUDGET_DRIFTED',
        );
        cleanupFailed = true;
      }
      applyClaudeSubscriptionCleanupResult(terminalReceipt, {
        succeeded: !cleanupFailed,
        attemptBudgetRevalidatedDuringBinding,
        ...(attemptBudgetFailureCode ? { attemptBudgetFailureCode } : {}),
        scratchIdentityPreserved: scratchCleanup.identityPreserved,
        scratchRemoved: scratchCleanup.removed,
      });
    } else if (cleanupFailed) {
      throw buildCleanupError(
        'CLAUDE_SUBSCRIPTION_CLEANUP_FAILED',
        'subscription qualification cleanup failed',
        primaryError,
      );
    }
  }
}
