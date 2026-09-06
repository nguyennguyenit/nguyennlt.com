import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { canonicalJson } from './skill-learning-contract.mjs';
import { deliverClaudeSdkOutput } from './skill-learning-claude-runtime.mjs';
import {
  PrivateArtifactStore,
  createPrivateArtifactResolver,
} from './skill-learning-private-store.mjs';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex');

// Local byte delivery only. The caller still needs a trusted execution/root capability resolver.
export async function persistClaudeSdkArtifact(streamBytes, policy, storageOptions, request) {
  let stored;
  const output = await deliverClaudeSdkOutput(streamBytes, policy, async (bytes) => {
    if (
      !storageOptions ||
      Object.keys(storageOptions).sort().join(',') !== 'forbiddenRoots,root' ||
      !Array.isArray(storageOptions.forbiddenRoots) ||
      storageOptions.forbiddenRoots.length === 0 ||
      !storageOptions.forbiddenRoots.every(
        (root) => typeof root === 'string' && path.isAbsolute(root),
      ) ||
      !request ||
      Object.keys(request).sort().join(',') !== 'artifactId,idempotencyKey,retentionDeadline'
    )
      throw new Error('invalid delivery configuration');
    const options = {
      root: storageOptions.root,
      forbiddenRoots: [repositoryRoot, ...storageOptions.forbiddenRoots],
    };
    const expectedSha256 = sha256(bytes);
    const expectedByteLength = bytes.byteLength;
    const store = new PrivateArtifactStore(options);
    stored = await store.write({ ...request, bytes });
    const resolve = createPrivateArtifactResolver(options);
    const reopened = resolve({
      opaqueLocatorHash: stored.artifact.opaqueLocatorHash,
      expectedSha256,
      expectedByteLength,
    });
    try {
      if (reopened.byteLength !== expectedByteLength || sha256(reopened) !== expectedSha256) {
        throw new Error('artifact read-back mismatch');
      }
    } finally {
      reopened.fill(0);
    }
  });
  return {
    schemaVersion: 1,
    kind: 'skill-learning-claude-artifact-delivery',
    status: 'incomplete',
    eligibleForAgentRuntime: false,
    executionAttested: false,
    readBackVerified: true,
    output,
    outputQualificationSha256: sha256(canonicalJson(output)),
    storage: stored.receipt,
    storageReceiptSha256: sha256(canonicalJson(stored.receipt)),
    blockingReasons: ['TRUSTED_EXECUTION_AND_ROOT_BINDING_REQUIRED'],
    authorityGranted: [],
  };
}
