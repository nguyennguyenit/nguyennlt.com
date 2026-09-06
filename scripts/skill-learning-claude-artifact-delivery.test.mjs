import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdtemp, rm, chmod } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { PrivateArtifactStore } from './lib/skill-learning-private-store.mjs';
import { createClaudeArtifactSink } from './lib/skill-learning-claude-artifact-delivery.mjs';

test('direct artifact sink verifies real stored bytes and replay without exposing output', async (t) => {
  const parent = await mkdtemp(path.join(tmpdir(), 'direct-artifact-'));
  t.after(() => rm(parent, { recursive: true, force: true }));
  const root = path.join(parent, 'store');
  new PrivateArtifactStore({ root, provision: true, forbiddenRoots: [process.cwd()] });
  const options = { root, forbiddenRoots: [process.cwd()] };
  const request = {
    artifactId: 'direct-test',
    idempotencyKey: 'direct-test-write',
    retentionDeadline: new Date(Date.now() + 86400000).toISOString(),
  };
  const sink = createClaudeArtifactSink(options, request);
  assert.throws(() => sink.receipt());
  await sink.write(Buffer.from('private-canary'));
  const receipt = sink.receipt();
  assert.equal(receipt.readBackVerified, true);
  assert.equal(receipt.storage.created, true);
  assert.equal(receipt.storage.artifact.retentionDeadline, request.retentionDeadline);
  assert.doesNotMatch(JSON.stringify(receipt), /private-canary/);
  receipt.storage.created = 'changed';
  assert.equal(sink.receipt().storage.created, true);
  await sink.write(Buffer.from('private-canary'));
  assert.equal(sink.receipt().storage.created, false);
  await assert.rejects(() => sink.write(Buffer.from('different')));
  assert.throws(() => sink.receipt());
  const second = createClaudeArtifactSink(options, {
    ...request,
    artifactId: 'other-test',
    idempotencyKey: 'other-test-write',
  });
  await chmod(root, 0o755);
  await assert.rejects(() => second.write(Buffer.from('private-canary')));
  await chmod(root, 0o700);
  assert.throws(() =>
    createClaudeArtifactSink(options, {
      ...request,
      retentionDeadline: '2020-01-01T00:00:00.000Z',
    }),
  );
  assert.throws(() => createClaudeArtifactSink({ ...options, root: process.cwd() }, request));
});

test('storage CLI requires explicit safe artifact identity and future retention', async () => {
  const { parseClaudeSubscriptionQualificationArguments: parse } =
    await import('./skill-learning-claude-subscription-qualification.mjs');
  const deadline = new Date(Date.now() + 86400000).toISOString();
  assert.deepEqual(parse(['--direct-store', 'opaque-run', '--retain-until', deadline]), {
    directStore: true,
    artifactId: 'opaque-run',
    retentionDeadline: deadline,
  });
  for (const args of [
    ['--direct-store', '../escape', '--retain-until', deadline],
    ['--direct-store', 'opaque-run'],
    ['--direct-store', 'opaque-run', '--retain-until', '2020-01-01T00:00:00.000Z'],
    ['--direct-store', 'opaque-run', '--retain-until', deadline, '--root', '/tmp/override'],
  ])
    assert.throws(() => parse(args));
});
