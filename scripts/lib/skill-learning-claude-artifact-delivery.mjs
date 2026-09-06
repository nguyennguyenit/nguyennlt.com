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
  let sink;
  const output = await deliverClaudeSdkOutput(streamBytes, policy, async (bytes) => {
    sink = createClaudeArtifactSink(storageOptions, request);
    await sink.write(bytes);
  });
  const delivered = sink.receipt();
  return {
    schemaVersion: 1,
    kind: 'skill-learning-claude-artifact-delivery',
    status: 'incomplete',
    eligibleForAgentRuntime: false,
    executionAttested: false,
    readBackVerified: true,
    output,
    outputQualificationSha256: sha256(canonicalJson(output)),
    storage: delivered.storage,
    storageReceiptSha256: delivered.storageReceiptSha256,
    blockingReasons: ['TRUSTED_EXECUTION_AND_ROOT_BINDING_REQUIRED'],
    authorityGranted: [],
  };
}

// The host owns both the destination and metadata; model output supplies bytes only.
export function createClaudeArtifactSink(storageOptions, request) {
  if (
    !storageOptions ||
    Object.keys(storageOptions).sort().join(',') !== 'forbiddenRoots,root' ||
    !Array.isArray(storageOptions.forbiddenRoots) ||
    !storageOptions.forbiddenRoots.length ||
    !storageOptions.forbiddenRoots.every(
      (root) => typeof root === 'string' && path.isAbsolute(root),
    ) ||
    !request ||
    Object.keys(request).sort().join(',') !== 'artifactId,idempotencyKey,retentionDeadline' ||
    !/^[a-z][a-z0-9-]{2,127}$/.test(request.artifactId ?? '') ||
    !/^[a-zA-Z0-9][a-zA-Z0-9._:-]{2,255}$/.test(request.idempotencyKey ?? '') ||
    request.idempotencyKey.includes('..') ||
    typeof request.retentionDeadline !== 'string' ||
    !Number.isFinite(Date.parse(request.retentionDeadline)) ||
    new Date(request.retentionDeadline).toISOString() !== request.retentionDeadline ||
    Date.parse(request.retentionDeadline) <= Date.now()
  ) {
    throw Object.assign(new Error('invalid artifact sink configuration'), {
      code: 'CLAUDE_ARTIFACT_CONFIG_INVALID',
    });
  }
  const options = {
    root: storageOptions.root,
    forbiddenRoots: [repositoryRoot, ...storageOptions.forbiddenRoots],
  };
  const metadata = { ...request };
  const store = new PrivateArtifactStore(options);
  let evidence;
  return {
    async write(bytes) {
      evidence = undefined;
      const expectedSha256 = sha256(bytes);
      const expectedByteLength = bytes.byteLength;
      const stored = await store.write({ ...metadata, bytes });
      const reopened = createPrivateArtifactResolver(options)({
        opaqueLocatorHash: stored.artifact.opaqueLocatorHash,
        expectedSha256,
        expectedByteLength,
      });
      try {
        if (reopened.byteLength !== expectedByteLength || sha256(reopened) !== expectedSha256)
          throw new Error('artifact read-back mismatch');
      } finally {
        reopened.fill(0);
      }
      evidence = {
        readBackVerified: true,
        sha256: expectedSha256,
        byteLength: expectedByteLength,
        storage: stored.receipt,
        storageReceiptSha256: sha256(canonicalJson(stored.receipt)),
        retentionIsDeletionFloorOnly: true,
        authorityGranted: [],
      };
    },
    receipt() {
      if (!evidence)
        throw Object.assign(new Error('artifact delivery incomplete'), {
          code: 'CLAUDE_ARTIFACT_DELIVERY_INCOMPLETE',
        });
      return structuredClone(evidence);
    },
  };
}
