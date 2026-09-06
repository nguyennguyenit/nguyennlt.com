import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFile, realpath } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { canonicalJson } from './skill-learning-contract.mjs';
import { collectBoundedProcess } from './skill-learning-claude-host-sandbox.mjs';
import { resolveClaudePath } from './skill-learning-claude-subscription-sandbox.mjs';
import { buildSkillQualificationPacket } from './skill-learning-skill-packet.mjs';
import {
  attestControllerSource,
  compareLocallyObservedSourceAttestationInterval,
} from './skill-learning-source-attestation.mjs';
import { inspectJsonDuplicateKeys } from '../skill-learning-runtime-qualification.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const entrypointPath = 'scripts/skill-learning-claude-subscription-qualification.mjs';
const modelPattern = /^claude-[a-z0-9-]{3,80}$/;
const maxOutputBytes = 2 * 1024 * 1024;
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');
const fail = (code) => {
  throw Object.assign(new Error(code), { code });
};

function parseJson(bytes, limit) {
  if (!Buffer.isBuffer(bytes) || bytes.length > limit) fail('DIRECT_CLAUDE_OUTPUT_INVALID');
  try {
    const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    if (inspectJsonDuplicateKeys(text).duplicateKeyCount) fail('DIRECT_CLAUDE_OUTPUT_INVALID');
    const result = JSON.parse(text);
    if (!result || typeof result !== 'object' || Array.isArray(result))
      fail('DIRECT_CLAUDE_OUTPUT_INVALID');
    return result;
  } catch {
    fail('DIRECT_CLAUDE_OUTPUT_INVALID');
  }
}

export function buildDirectClaudeEnvironment(environment = process.env) {
  const result = { ...environment };
  for (const key of Object.keys(result)) {
    if (
      key.startsWith('ANTHROPIC_') ||
      key.startsWith('CLAUDE_CODE_USE_') ||
      [
        'CLAUDE_CODE_OAUTH_TOKEN',
        'HTTP_PROXY',
        'HTTPS_PROXY',
        'ALL_PROXY',
        'http_proxy',
        'https_proxy',
        'all_proxy',
      ].includes(key)
    )
      delete result[key];
  }
  result.ENABLE_CLAUDEAI_MCP_SERVERS = 'false';
  return result;
}

export function buildDirectClaudeArguments(modelId) {
  if (modelId !== undefined && !modelPattern.test(modelId)) fail('DIRECT_CLAUDE_MODEL_INVALID');
  return [
    '-p',
    '--tools',
    '',
    '--strict-mcp-config',
    '--mcp-config',
    '{"mcpServers":{}}',
    '--max-turns',
    '1',
    '--no-session-persistence',
    '--settings',
    '{"disableAllHooks":true}',
    '--output-format',
    'json',
    ...(modelId ? ['--model', modelId] : []),
  ];
}

export function requireSubscriptionAuth(bytes) {
  const status = parseJson(bytes, 16384);
  if (
    status.loggedIn !== true ||
    status.authMethod !== 'claude.ai' ||
    status.apiProvider !== 'firstParty' ||
    !['pro', 'max'].includes(status.subscriptionType)
  )
    fail('DIRECT_CLAUDE_SUBSCRIPTION_REQUIRED');
  return { mode: 'subscription-oauth', subscriptionType: status.subscriptionType };
}

export function parseDirectClaudeResult(bytes, expectedModel) {
  const result = parseJson(bytes, maxOutputBytes);
  if (
    result.type !== 'result' ||
    result.subtype !== 'success' ||
    result.is_error !== false ||
    result.num_turns !== 1 ||
    typeof result.result !== 'string' ||
    !result.result.trim() ||
    (result.permission_denials !== undefined &&
      (!Array.isArray(result.permission_denials) || result.permission_denials.length)) ||
    !result.modelUsage ||
    typeof result.modelUsage !== 'object' ||
    Array.isArray(result.modelUsage)
  )
    fail('DIRECT_CLAUDE_OUTPUT_INVALID');
  const models = Object.keys(result.modelUsage);
  if (models.length !== 1 || !modelPattern.test(models[0])) fail('DIRECT_CLAUDE_OUTPUT_INVALID');
  if (expectedModel && models[0] !== expectedModel) fail('DIRECT_CLAUDE_MODEL_DRIFT');
  return { modelId: models[0], text: result.result };
}

async function invoke(executable, args, env, input, timeoutMs) {
  const child = spawn(executable, args, { cwd: root, env, stdio: ['pipe', 'pipe', 'pipe'] });
  return collectBoundedProcess(child, {
    input,
    timeoutMs,
    maxStdoutBytes: maxOutputBytes,
    maxStderrBytes: 65536,
    captureFailureSummary: true,
  });
}

// Host orchestration only; this runner never owns approval, promotion or publication.
export async function runDirectClaude({
  prompt = 'Reply with exactly OAUTH_CLI_OK. Do not use tools.',
  modelId,
  sink,
} = {}) {
  if (
    typeof prompt !== 'string' ||
    !prompt.trim() ||
    Buffer.byteLength(prompt) > 65536 ||
    (sink !== undefined && typeof sink !== 'function')
  )
    fail('DIRECT_CLAUDE_OPTIONS_INVALID');
  const args = buildDirectClaudeArguments(modelId);
  const env = buildDirectClaudeEnvironment();
  const executable = await realpath(resolveClaudePath());
  const executableHash = hash(await readFile(executable));
  const sourceBefore = await attestControllerSource({ repositoryRoot: root, entrypointPath });
  const skillsBefore = await buildSkillQualificationPacket({
    repositoryRoot: root,
    skillNames: ['blog-write', 'blog-audit', 'blog-visuals'],
  });
  const input = Buffer.from(
    `The following skill packet is read-only reference. Do not execute tools, edit files, approve, promote or publish anything.\n<skill-packet>\n${skillsBefore.packetBytes.toString('utf8')}\n</skill-packet>\nTask:\n${prompt}`,
  );
  const receipt = {
    schemaVersion: 1,
    kind: 'skill-learning-claude-direct-run',
    status: 'blocked',
    eligibleForAgentRuntime: false,
    execution: {
      directCli: true,
      proxy: false,
      binarySnapshot: false,
      toolsConfiguredEmpty: true,
      hooksDisabled: true,
      osIsolation: false,
      timeoutMs: 120000,
    },
    invocation: {
      argumentVectorSha256: hash(canonicalJson(args)),
      inputSha256: hash(input),
      requestedModel: modelId ?? 'cli-default',
    },
    runtime: { sha256: executableHash },
    skillPacket: { sha256: skillsBefore.receipt.sha256, promptBound: true },
    authorityGranted: [],
    blockingReasons: [
      'PRODUCTION_ARTIFACT_RECEIPT_MISSING',
      'TRUSTED_USER_ROLE_APPROVAL_INGRESS_UNAVAILABLE',
    ],
  };
  let outcome;
  let processError;
  try {
    const auth = await invoke(
      executable,
      ['auth', 'status', '--json'],
      env,
      Buffer.alloc(0),
      20000,
    );
    receipt.authentication = requireSubscriptionAuth(auth.stdout);
    auth.stdout.fill(0);
    outcome = await invoke(executable, args, env, input, 120000);
  } catch (error) {
    processError = error;
  }
  try {
    const sourceAfter = await attestControllerSource({ repositoryRoot: root, entrypointPath });
    receipt.controllerSource = compareLocallyObservedSourceAttestationInterval({
      before: sourceBefore,
      after: sourceAfter,
      expectedEntrypointPath: entrypointPath,
    });
    const skillsAfter = await buildSkillQualificationPacket({
      repositoryRoot: root,
      skillNames: ['blog-write', 'blog-audit', 'blog-visuals'],
    });
    if (
      hash(skillsBefore.packetBytes) !== hash(skillsAfter.packetBytes) ||
      executable !== (await realpath(resolveClaudePath())) ||
      executableHash !== hash(await readFile(executable))
    )
      fail('DIRECT_CLAUDE_EXECUTION_DRIFT');
    receipt.skillPacket.stableAcrossInterval = true;
    receipt.runtime.stableAcrossInterval = true;
    if (processError) throw processError;
    const result = parseDirectClaudeResult(outcome.stdout, modelId);
    receipt.output = {
      modelId: result.modelId,
      sha256: hash(result.text),
      byteLength: Buffer.byteLength(result.text),
      retained: false,
    };
    receipt.process = {
      exitStatus: 0,
      modelResponseObserved: true,
      stderrByteLength: outcome.stderrByteLength,
    };
    if (sink) {
      const bytes = Buffer.from(result.text);
      try {
        await sink(bytes);
      } catch {
        fail('DIRECT_CLAUDE_SINK_FAILED');
      } finally {
        bytes.fill(0);
      }
      receipt.output.sinkDeliveryCompleted = true;
    }
    receipt.status = 'completed';
  } catch (error) {
    const code = /^(DIRECT_CLAUDE|CLAUDE|SOURCE|SKILL)_[A-Z0-9_]+$/.test(error?.code ?? '')
      ? error.code
      : 'DIRECT_CLAUDE_FAILED';
    receipt.failure = {
      code,
      ...(processError?.diagnostics ? { diagnostics: processError.diagnostics } : {}),
    };
    receipt.blockingReasons.unshift(code);
  } finally {
    input.fill(0);
    outcome?.stdout.fill(0);
  }
  return receipt;
}
