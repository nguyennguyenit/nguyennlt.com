import assert from 'node:assert/strict';
import { lstat, mkdtemp, mkdir, realpath, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { HostCapabilityError, probeSkillLearningHost } from './skill-learning-host-probe.mjs';

async function createFixture() {
  const temporary = await mkdtemp(path.join(tmpdir(), 'skill-learning-host-'));
  const parent = await realpath(temporary);
  const repositoryRoot = path.join(parent, 'repo');
  await mkdir(repositoryRoot);
  return {
    parent,
    repositoryRoot,
    roots: {
      privateStore: path.join(parent, 'private-store'),
      approvalEvidence: path.join(parent, 'approval-evidence'),
      controllerEvidence: path.join(parent, 'controller-evidence'),
      promotionTransactions: path.join(parent, 'promotion-transactions'),
      syncTransactions: path.join(parent, 'sync-transactions'),
    },
  };
}

test('provisions only distinct private external roots and reports unavailable host boundaries', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));

  const report = probeSkillLearningHost({
    repositoryRoots: [fixture.repositoryRoot],
    roots: fixture.roots,
    provision: true,
  });

  assert.equal(report.status, 'blocked');
  assert.equal(report.rootSeparation.distinctAndNonNested, true);
  assert.equal(report.capabilities.privateExternalRoots.status, 'verified');
  assert.equal(report.capabilities.roleWriteIsolation.status, 'blocked');
  assert.equal(report.capabilities.trustedUserRoleApprovalIngress.status, 'blocked');
  assert.equal(report.capabilities.runtimeIsolation.status, 'blocked');
  assert.equal(report.capabilities.toolAndNetworkIsolation.status, 'blocked');
  assert.equal(report.capabilities.singleOutputChannel.status, 'blocked');
  assert.doesNotMatch(JSON.stringify(report), new RegExp(fixture.parent.replaceAll('/', '\\/')));
  for (const root of Object.values(fixture.roots)) {
    assert.equal((await lstat(root)).mode & 0o777, 0o700);
  }
});

test('rejects nested authority roots before provisioning any of them', async (context) => {
  const fixture = await createFixture();
  context.after(() => rm(fixture.parent, { recursive: true, force: true }));
  fixture.roots.approvalEvidence = path.join(fixture.roots.privateStore, 'approvals');

  assert.throws(
    () =>
      probeSkillLearningHost({
        repositoryRoots: [fixture.repositoryRoot],
        roots: fixture.roots,
        provision: true,
      }),
    (error) => error instanceof HostCapabilityError && error.code === 'ROOTS_OVERLAP',
  );
  await assert.rejects(lstat(fixture.roots.privateStore));
});
