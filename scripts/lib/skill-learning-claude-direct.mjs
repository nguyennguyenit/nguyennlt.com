import { createClaudeArtifactSink } from './skill-learning-claude-artifact-delivery.mjs';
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
    'stream-json',
    '--verbose',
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
  if (!Buffer.isBuffer(bytes) || bytes.byteLength > maxOutputBytes)
    fail('DIRECT_CLAUDE_OUTPUT_INVALID');
  let text;
  try {
    text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    fail('DIRECT_CLAUDE_OUTPUT_INVALID');
  }
  const lines = text.trim().split('\n');
  if (lines.length > 256) fail('DIRECT_CLAUDE_OUTPUT_INVALID');
  const events = lines.map((line) => parseJson(Buffer.from(line), maxOutputBytes));
  const result = events.at(-1);
  let primaryModel;
  if (events.length > 1) {
    const init = events.filter((event) => event.type === 'system' && event.subtype === 'init');
    const assistant = events.filter((event) => event.type === 'assistant');
    if (
      init.length !== 1 ||
      events[0] !== init[0] ||
      !assistant.length ||
      events.filter((event) => event.type === 'result').length !== 1 ||
      events.some(
        (event) => !['system', 'assistant', 'result', 'rate_limit_event'].includes(event.type),
      ) ||
      events.some((event) => event.type === 'system' && event !== init[0])
    )
      fail('DIRECT_CLAUDE_OUTPUT_INVALID');
    primaryModel = init[0].model;
    if (!modelPattern.test(primaryModel ?? '')) fail('DIRECT_CLAUDE_OUTPUT_INVALID');
    let text = '';
    for (const event of assistant) {
      if (event.message?.model !== primaryModel || !Array.isArray(event.message.content))
        fail('DIRECT_CLAUDE_MODEL_DRIFT');
      for (const block of event.message.content) {
        if (!['text', 'thinking', 'redacted_thinking'].includes(block?.type))
          fail('DIRECT_CLAUDE_OUTPUT_INVALID');
        if (block.type === 'text') {
          if (typeof block.text !== 'string') fail('DIRECT_CLAUDE_OUTPUT_INVALID');
          text += block.text;
        }
      }
    }
    if (text !== result.result) fail('DIRECT_CLAUDE_OUTPUT_INVALID');
  }
  if (
    result.type !== 'result' ||
    result.subtype !== 'success' ||
    result.is_error !== false ||
    result.num_turns !== 1 ||
    (result.api_error_status !== undefined && result.api_error_status !== null) ||
    (result.errors !== undefined && (!Array.isArray(result.errors) || result.errors.length > 0)) ||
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
  if (
    !models.length ||
    models.length > 8 ||
    models.some((model) => !modelPattern.test(model)) ||
    (!primaryModel && models.length !== 1)
  )
    fail('DIRECT_CLAUDE_OUTPUT_INVALID');
  primaryModel ??= models[0];
  if (!models.includes(primaryModel)) fail('DIRECT_CLAUDE_OUTPUT_INVALID');
  if (expectedModel && primaryModel !== expectedModel) fail('DIRECT_CLAUDE_MODEL_DRIFT');
  return { modelId: primaryModel, usageModels: models.sort(), text: result.result };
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

// A host-selected arm is locked by content, independently of the controller source.
export async function prepareDirectClaudeSkills({ skillSource, modelId } = {}) {
  let repositoryRoot = root;
  if (skillSource !== undefined) {
    if (
      !skillSource ||
      typeof skillSource !== 'object' ||
      Object.keys(skillSource).sort().join(',') !== 'expectedPacketSha256,repositoryRoot' ||
      typeof skillSource.repositoryRoot !== 'string' ||
      !path.isAbsolute(skillSource.repositoryRoot) ||
      !/^[a-f0-9]{64}$/.test(skillSource.expectedPacketSha256 ?? '') ||
      typeof modelId !== 'string' ||
      !modelPattern.test(modelId) ||
      /(?:^|-)(?:latest|default|current|auto)(?:-|$)/i.test(modelId)
    )
      fail('DIRECT_CLAUDE_SKILL_SOURCE_INVALID');
    repositoryRoot = await realpath(skillSource.repositoryRoot);
    if (repositoryRoot !== skillSource.repositoryRoot) fail('DIRECT_CLAUDE_SKILL_SOURCE_INVALID');
  }
  const packet = await buildSkillQualificationPacket({
    repositoryRoot,
    skillNames: ['blog-write', 'blog-audit', 'blog-visuals'],
  });
  if (skillSource && packet.receipt.sha256 !== skillSource.expectedPacketSha256)
    fail('DIRECT_CLAUDE_SKILL_SOURCE_DRIFT');
  return packet;
}

// Host orchestration only; this runner never owns approval, promotion or publication.
export async function runDirectClaude({
  prompt = 'Reply with exactly OAUTH_CLI_OK. Do not use tools.',
  modelId,
  sink,
  skillSource,
} = {}) {
  if (
    typeof prompt !== 'string' ||
    !prompt.trim() ||
    Buffer.byteLength(prompt) > 65536 ||
    (sink !== undefined && typeof sink !== 'function')
  )
    fail('DIRECT_CLAUDE_OPTIONS_INVALID');
  const lockedSkillSource = skillSource === undefined ? undefined : structuredClone(skillSource);
  const skillsBefore = await prepareDirectClaudeSkills({ skillSource: lockedSkillSource, modelId });
  const args = buildDirectClaudeArguments(modelId);
  const env = buildDirectClaudeEnvironment();
  const executable = await realpath(resolveClaudePath());
  const executableHash = hash(await readFile(executable));
  const sourceBefore = await attestControllerSource({ repositoryRoot: root, entrypointPath });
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
    skillPacket: {
      sha256: skillsBefore.receipt.sha256,
      promptBound: true,
      sourceExplicitlyLocked: lockedSkillSource !== undefined,
      treeSha256: skillsBefore.receipt.treeSha256,
      entries: skillsBefore.receipt.entries,
    },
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
    const skillsAfter = await prepareDirectClaudeSkills({
      skillSource: lockedSkillSource,
      modelId,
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
      usageModels: result.usageModels,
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

export async function runDirectClaudeWithArtifact({
  storageOptions,
  request,
  prompt,
  modelId,
  skillSource,
}) {
  const lockedSkillSource = skillSource === undefined ? undefined : structuredClone(skillSource);
  if (lockedSkillSource !== undefined)
    await prepareDirectClaudeSkills({ skillSource: lockedSkillSource, modelId });
  const sink = createClaudeArtifactSink(
    lockedSkillSource === undefined
      ? storageOptions
      : {
          ...storageOptions,
          forbiddenRoots: [...storageOptions.forbiddenRoots, lockedSkillSource.repositoryRoot],
        },
    request,
  );
  const run = await runDirectClaude({
    prompt,
    modelId,
    skillSource: lockedSkillSource,
    sink: (bytes) => sink.write(bytes),
  });
  if (run.status !== 'completed') return run;
  const artifact = sink.receipt();
  if (artifact.sha256 !== run.output.sha256 || artifact.byteLength !== run.output.byteLength)
    fail('DIRECT_CLAUDE_ARTIFACT_MISMATCH');
  run.artifact = artifact;
  run.output.retained = true;
  run.output.rawStreamRetained = false;
  run.blockingReasons = run.blockingReasons.filter(
    (reason) => reason !== 'PRODUCTION_ARTIFACT_RECEIPT_MISSING',
  );
  run.blockingReasons.push(
    'RETENTION_DESTRUCTION_AUTHORIZATION_UNAVAILABLE',
    'PAIRED_EVALUATION_REQUIRED',
  );
  return run;
}
