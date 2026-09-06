import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildDirectClaudeEnvironment,
  buildDirectClaudeArguments,
  parseDirectClaudeResult,
  requireSubscriptionAuth,
  prepareDirectClaudeSkills,
  runDirectClaudeWithArtifact,
} from './lib/skill-learning-claude-direct.mjs';

test('direct CLI preserves normal host paths but removes provider credentials and proxies', () => {
  const env = buildDirectClaudeEnvironment({
    HOME: '/home/user',
    PATH: '/usr/bin',
    ANTHROPIC_API_KEY: 'private',
    ANTHROPIC_BASE_URL: 'private',
    CLAUDE_CODE_OAUTH_TOKEN: 'private',
    CLAUDE_CODE_USE_BEDROCK: '1',
    HTTPS_PROXY: 'private',
    https_proxy: 'private',
  });
  assert.equal(env.HOME, '/home/user');
  assert.equal(env.PATH, '/usr/bin');
  assert.equal(env.ENABLE_CLAUDEAI_MCP_SERVERS, 'false');
  assert.doesNotMatch(JSON.stringify(env), /private/);
  const args = buildDirectClaudeArguments();
  assert.equal(args.includes('--model'), false);
  assert.equal(args.includes('--restricted'), false);
  assert.equal(args.includes('--safe-mode'), false);
  assert.deepEqual(JSON.parse(args[args.indexOf('--settings') + 1]), { disableAllHooks: true });
  assert.deepEqual(buildDirectClaudeArguments('claude-sonnet-4-6').slice(-2), [
    '--model',
    'claude-sonnet-4-6',
  ]);
});

test('direct preflight accepts subscription OAuth only without returning account fields', () => {
  const account = {
    loggedIn: true,
    authMethod: 'claude.ai',
    apiProvider: 'firstParty',
    subscriptionType: 'pro',
    email: 'private',
  };
  assert.deepEqual(requireSubscriptionAuth(Buffer.from(JSON.stringify(account))), {
    mode: 'subscription-oauth',
    subscriptionType: 'pro',
  });
  for (const change of [
    { authMethod: 'console' },
    { subscriptionType: 'api' },
    { apiProvider: 'thirdParty' },
    { loggedIn: false },
  ]) {
    assert.throws(
      () => requireSubscriptionAuth(Buffer.from(JSON.stringify({ ...account, ...change }))),
      { code: 'DIRECT_CLAUDE_SUBSCRIPTION_REQUIRED' },
    );
  }
});

test('direct result binds the observed model and rejects errors, drift and ambiguous output', () => {
  const result = {
    type: 'result',
    subtype: 'success',
    is_error: false,
    num_turns: 1,
    result: 'ok',
    modelUsage: { 'claude-sonnet-4-6': {} },
    permission_denials: [],
  };
  assert.equal(
    parseDirectClaudeResult(Buffer.from(JSON.stringify(result))).modelId,
    'claude-sonnet-4-6',
  );
  assert.throws(
    () => parseDirectClaudeResult(Buffer.from(JSON.stringify(result)), 'claude-other-1'),
    { code: 'DIRECT_CLAUDE_MODEL_DRIFT' },
  );
  for (const change of [
    { is_error: true },
    { subtype: 'error_during_execution' },
    { num_turns: 2 },
    { permission_denials: [{}] },
    { modelUsage: {} },
    { result: '' },
  ]) {
    assert.throws(() =>
      parseDirectClaudeResult(Buffer.from(JSON.stringify({ ...result, ...change }))),
    );
  }
  assert.throws(() => parseDirectClaudeResult(Buffer.from('{"type":"result","type":"result"}')));
});

test('identifies primary generation model separately from auxiliary CLI model usage', () => {
  const events = [
    { type: 'system', subtype: 'init', model: 'claude-opus-5' },
    {
      type: 'assistant',
      message: { model: 'claude-opus-5', content: [{ type: 'text', text: 'ok' }] },
    },
    {
      type: 'result',
      subtype: 'success',
      is_error: false,
      num_turns: 1,
      result: 'ok',
      modelUsage: { 'claude-opus-5': {}, 'claude-haiku-4-5-20251001': {} },
      permission_denials: [],
    },
  ];
  const bytes = () => Buffer.from(events.map((e) => JSON.stringify(e)).join('\n'));
  assert.equal(parseDirectClaudeResult(bytes()).modelId, 'claude-opus-5');
  events[1].message.model = 'claude-haiku-4-5-20251001';
  assert.throws(() => parseDirectClaudeResult(bytes()));
  events[1].message.model = 'claude-opus-5';
  events[1].message.content = [{ type: 'tool_use', name: 'Write' }];
  assert.throws(() => parseDirectClaudeResult(bytes()));
});

test('locked skill sources bind exact arm bytes and reject drift before any invocation', async () => {
  const { mkdtemp, mkdir, writeFile, rm, realpath, symlink } = await import('node:fs/promises');
  const { tmpdir } = await import('node:os');
  const path = await import('node:path');
  const directory = await realpath(await mkdtemp(path.join(tmpdir(), 'direct-skill-source-')));
  try {
    for (const arm of ['baseline', 'candidate']) {
      for (const skill of ['blog-write', 'blog-audit', 'blog-visuals']) {
        const folder = path.join(directory, arm, '.agents/skills', skill);
        await mkdir(folder, { recursive: true });
        await writeFile(path.join(folder, 'reference.txt'), arm + skill);
      }
    }
    const { buildSkillQualificationPacket } = await import('./lib/skill-learning-skill-packet.mjs');
    const packet = await buildSkillQualificationPacket({
      repositoryRoot: directory + '/baseline',
      skillNames: ['blog-write', 'blog-audit', 'blog-visuals'],
    });
    const skillSource = {
      repositoryRoot: directory + '/baseline',
      expectedPacketSha256: packet.receipt.sha256,
    };
    const options = { skillSource, modelId: 'claude-opus-5' };
    const loaded = await prepareDirectClaudeSkills(options);
    assert.deepEqual(loaded.receipt, packet.receipt);
    await assert.rejects(
      runDirectClaudeWithArtifact({
        ...options,
        storageOptions: { root: directory + '/baseline/private', forbiddenRoots: [process.cwd()] },
        request: {
          artifactId: 'opaque-arm',
          idempotencyKey: 'opaque-arm',
          retentionDeadline: new Date(Date.now() + 86400000).toISOString(),
        },
      }),
      { code: 'ROOT_INSIDE_FORBIDDEN_PATH' },
    );
    await assert.rejects(prepareDirectClaudeSkills({ skillSource }), {
      code: 'DIRECT_CLAUDE_SKILL_SOURCE_INVALID',
    });
    await assert.rejects(prepareDirectClaudeSkills({ ...options, modelId: 'claude-opus-latest' }), {
      code: 'DIRECT_CLAUDE_SKILL_SOURCE_INVALID',
    });
    await assert.rejects(
      prepareDirectClaudeSkills({
        ...options,
        skillSource: { ...skillSource, repositoryRoot: directory + '/candidate' },
      }),
      { code: 'DIRECT_CLAUDE_SKILL_SOURCE_DRIFT' },
    );
    await symlink(directory + '/baseline', directory + '/alias');
    await assert.rejects(
      prepareDirectClaudeSkills({
        ...options,
        skillSource: { ...skillSource, repositoryRoot: directory + '/alias' },
      }),
      { code: 'DIRECT_CLAUDE_SKILL_SOURCE_INVALID' },
    );
    await writeFile(directory + '/baseline/.agents/skills/blog-write/reference.txt', 'changed');
    await assert.rejects(prepareDirectClaudeSkills(options), {
      code: 'DIRECT_CLAUDE_SKILL_SOURCE_DRIFT',
    });
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
