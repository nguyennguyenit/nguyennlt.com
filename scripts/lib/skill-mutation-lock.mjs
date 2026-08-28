import { spawnSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { chmod, lstat, open, readFile, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

import { canonicalJson } from './skill-learning-contract.mjs';

const PRIVATE_FILE_MODE = 0o600;

export class SkillMutationLockError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'SkillMutationLockError';
    this.code = code;
  }
}

async function fsyncDirectory(directory) {
  const handle = await open(directory, 'r');
  try {
    await handle.sync();
  } finally {
    await handle.close();
  }
}

async function atomicLockRecord(lockPath, value) {
  const temporary = `${lockPath}.${randomUUID()}.tmp`;
  await writeFile(temporary, `${canonicalJson(value)}\n`, {
    mode: PRIVATE_FILE_MODE,
    flag: 'wx',
  });
  await chmod(temporary, PRIVATE_FILE_MODE);
  const handle = await open(temporary, 'r');
  await handle.sync();
  await handle.close();
  await rename(temporary, lockPath);
  await fsyncDirectory(path.dirname(lockPath));
}

async function readLockRecord(lockPath) {
  const status = await lstat(lockPath);
  if (status.isSymbolicLink() || !status.isFile() || (status.mode & 0o777) !== PRIVATE_FILE_MODE) {
    throw new SkillMutationLockError(
      'MUTATION_LOCK_UNSAFE',
      'shared mutation lock must be a regular 0600 file',
    );
  }
  return JSON.parse(await readFile(lockPath, 'utf8'));
}

async function assertLockParent(lockPath) {
  if (typeof lockPath !== 'string' || !path.isAbsolute(lockPath)) {
    throw new SkillMutationLockError(
      'MUTATION_LOCK_PATH_INVALID',
      'shared mutation lock path must be absolute',
    );
  }
  const status = await lstat(path.dirname(lockPath));
  if (status.isSymbolicLink() || !status.isDirectory()) {
    throw new SkillMutationLockError(
      'MUTATION_LOCK_PARENT_UNSAFE',
      'shared mutation lock parent must be a regular directory',
    );
  }
}

export async function acquireSkillMutationLock({ lockPath, operation, transactionId, reconcile }) {
  await assertLockParent(lockPath);
  let handle;
  try {
    handle = await open(lockPath, 'wx', PRIVATE_FILE_MODE);
    await handle.writeFile(
      `${canonicalJson({ operation, transactionId, pid: process.pid, stale: false, reconcile: reconcile === true })}\n`,
    );
    await handle.sync();
    await fsyncDirectory(path.dirname(lockPath));
  } catch (error) {
    throw new SkillMutationLockError(
      'MUTATION_LOCKED',
      `another skill mutation is active: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
  return { lockPath, operation, transactionId, handle };
}

export async function markSkillMutationLockStale(lock) {
  await atomicLockRecord(lock.lockPath, {
    operation: lock.operation,
    transactionId: lock.transactionId,
    pid: process.pid,
    stale: true,
  });
  await lock.handle.close();
}

export async function releaseSkillMutationLock(lock) {
  await lock.handle.close();
  await rm(lock.lockPath, { force: true });
  await fsyncDirectory(path.dirname(lock.lockPath));
}

export async function reconcileSkillMutationLock({ lockPath, operation, transactionId }) {
  await assertLockParent(lockPath);
  try {
    const record = await readLockRecord(lockPath);
    if (record.operation !== operation || record.transactionId !== transactionId) {
      throw new SkillMutationLockError(
        'MUTATION_LOCK_IDENTITY_MISMATCH',
        'shared mutation lock belongs to another transaction',
      );
    }
    if (record.stale !== true && Number.isInteger(record.pid)) {
      try {
        process.kill(record.pid, 0);
        throw new SkillMutationLockError(
          'MUTATION_STILL_ACTIVE',
          'shared skill mutation is still active',
        );
      } catch (error) {
        if (error instanceof SkillMutationLockError) throw error;
        if (error?.code !== 'ESRCH') throw error;
      }
    }
    await rm(lockPath, { force: true });
    await fsyncDirectory(path.dirname(lockPath));
  } catch (error) {
    if (error?.code !== 'ENOENT') throw error;
  }
  return acquireSkillMutationLock({ lockPath, operation, transactionId, reconcile: true });
}

export function resolveGitMutationLockPath(repositoryRoot) {
  const result = spawnSync('git', ['rev-parse', '--path-format=absolute', '--git-common-dir'], {
    cwd: repositoryRoot,
    encoding: 'utf8',
  });
  if (result.status !== 0 || !result.stdout.trim()) {
    throw new SkillMutationLockError(
      'GIT_MUTATION_LOCK_UNRESOLVED',
      'cannot resolve the shared Git mutation lock path',
    );
  }
  return path.join(result.stdout.trim(), 'skill-learning-mutation.lock');
}
