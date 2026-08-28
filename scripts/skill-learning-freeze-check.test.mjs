import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, rename, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { FreezeGovernanceError, verifyFreezeGovernance } from './skill-learning-freeze-check.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const ATTESTATION = path.join(
  ROOT,
  'plans',
  '260827-1837-skill-learning-loop',
  'reports',
  'phase-02-freeze-governance-attestation.json',
);
const BASELINE_ROOT = '/Users/plateau/Project/worktrees/nguyennlt.com-skill-learning-baseline';
const CANDIDATE_ROOT = '/Users/plateau/Project/worktrees/nguyennlt.com-skill-learning-candidate';
const HAS_APPROVED_LOCAL_WORKTREES = existsSync(BASELINE_ROOT) && existsSync(CANDIDATE_ROOT);

async function withTamperedAttestation(context, mutate) {
  const temporary = await mkdtemp(path.join(tmpdir(), 'freeze-governance-'));
  context.after(() => rm(temporary, { recursive: true, force: true }));
  const record = JSON.parse(await readFile(ATTESTATION, 'utf8'));
  mutate(record);
  const attestationPath = path.join(temporary, 'attestation.json');
  await writeFile(attestationPath, `${JSON.stringify(record, null, 2)}\n`, { mode: 0o600 });
  return attestationPath;
}

test('verifies both historical and operational freeze attestations from exact bytes', () => {
  const report = verifyFreezeGovernance({ repositoryRoot: ROOT });
  assert.deepEqual(report, {
    schemaVersion: 1,
    kind: 'skill-learning-freeze-verification',
    status: 'pass',
    historicalPaths: 14,
    operationalPaths: 13,
    historicalAggregateSha256: 'e6aaf4488289228fb0667f4ea70db6bd27951c064f9bfcfef34c52b245715a53',
    operationalAggregateSha256: 'c42a76a7f61e1909a920ffb2db37a78ce9c66ebd6e73a37775191cb5511b7df9',
    worktreesVerified: false,
  });
});

test('rejects changed operational bytes instead of normalizing or silently excluding them', async (context) => {
  const attestationPath = await withTamperedAttestation(context, (record) => {
    record.operationalAttestation.entries[0].sha256 = '0'.repeat(64);
  });
  assert.throws(
    () => verifyFreezeGovernance({ repositoryRoot: ROOT, attestationPath }),
    (error) => error instanceof FreezeGovernanceError && error.code === 'OPERATIONAL_PATH_MISMATCH',
  );
});

test('rejects a current operational path replaced by a same-byte symlink', async (context) => {
  const temporary = await mkdtemp(path.join(tmpdir(), 'freeze-symlink-'));
  context.after(() => rm(temporary, { recursive: true, force: true }));
  const cloneRoot = path.join(temporary, 'repo');
  const clone = spawnSync('git', ['clone', '--quiet', ROOT, cloneRoot], { encoding: 'utf8' });
  assert.equal(clone.status, 0, clone.stderr);
  const target = path.join(cloneRoot, 'scripts', 'lib', 'skill-learning-contract.mjs');
  const external = path.join(temporary, 'skill-learning-contract.mjs');
  await rename(target, external);
  await symlink(external, target);

  assert.throws(
    () => verifyFreezeGovernance({ repositoryRoot: cloneRoot, attestationPath: ATTESTATION }),
    (error) => error instanceof FreezeGovernanceError && error.code === 'OPERATIONAL_PATH_UNSAFE',
  );
});

test('rejects any attestation that expands governance approval into mutation authority', async (context) => {
  const attestationPath = await withTamperedAttestation(context, (record) => {
    record.claims.promotionAuthorized = true;
  });
  assert.throws(
    () => verifyFreezeGovernance({ repositoryRoot: ROOT, attestationPath }),
    (error) => error instanceof FreezeGovernanceError && error.code === 'AUTHORITY_EXPANSION',
  );
});

test('rejects unknown authority fields, rationale drift, and secondary exclusions', async (context) => {
  const unknownAuthority = await withTamperedAttestation(context, (record) => {
    record.claims.deployAuthorized = true;
  });
  assert.throws(
    () => verifyFreezeGovernance({ repositoryRoot: ROOT, attestationPath: unknownAuthority }),
    (error) => error instanceof FreezeGovernanceError && error.code === 'AUTHORITY_EXPANSION',
  );

  const rationaleDrift = await withTamperedAttestation(context, (record) => {
    record.mutableProjection.rationale = 'state file';
  });
  assert.throws(
    () => verifyFreezeGovernance({ repositoryRoot: ROOT, attestationPath: rationaleDrift }),
    (error) => error instanceof FreezeGovernanceError && error.code === 'GOVERNANCE_SCOPE_MISMATCH',
  );

  const secondaryExclusion = await withTamperedAttestation(context, (record) => {
    record.additionalExcludedPaths = ['README.md'];
  });
  assert.throws(
    () => verifyFreezeGovernance({ repositoryRoot: ROOT, attestationPath: secondaryExclusion }),
    (error) => error instanceof FreezeGovernanceError && error.code === 'GOVERNANCE_SCOPE_MISMATCH',
  );
});

test('rejects an attestation that redefines the approved worktree identities', async (context) => {
  const attestationPath = await withTamperedAttestation(context, (record) => {
    record.worktreeIdentities.candidateShell.commit = 'f'.repeat(40);
  });
  assert.throws(
    () => verifyFreezeGovernance({ repositoryRoot: ROOT, attestationPath }),
    (error) => error instanceof FreezeGovernanceError && error.code === 'WORKTREE_POLICY_MISMATCH',
  );
});

test(
  'optionally re-attests the exact clean baseline and candidate worktrees',
  { skip: !HAS_APPROVED_LOCAL_WORKTREES },
  () => {
    const report = verifyFreezeGovernance({
      repositoryRoot: ROOT,
      worktreeRoots: {
        baseline: BASELINE_ROOT,
        candidateShell: CANDIDATE_ROOT,
      },
    });
    assert.equal(report.status, 'pass');
    assert.equal(report.worktreesVerified, true);
  },
);

test(
  'CLI accepts the pnpm argument separator for local worktree verification',
  { skip: !HAS_APPROVED_LOCAL_WORKTREES },
  () => {
    const result = spawnSync(
      process.execPath,
      [
        'scripts/skill-learning-freeze-check.mjs',
        '--',
        '--baseline-root',
        BASELINE_ROOT,
        '--candidate-root',
        CANDIDATE_ROOT,
      ],
      { cwd: ROOT, encoding: 'utf8' },
    );
    assert.equal(result.status, 0, result.stderr);
    assert.equal(JSON.parse(result.stdout).worktreesVerified, true);
  },
);
