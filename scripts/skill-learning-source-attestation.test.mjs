import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { canonicalJson } from './lib/skill-learning-contract.mjs';
import {
  SourceAttestationError,
  attestControllerSource,
  compareLocallyObservedSourceAttestationInterval,
  verifySourceAttestationReceiptStructure,
} from './lib/skill-learning-source-attestation.mjs';

const A = 'a'.repeat(64);
const B = 'b'.repeat(64);
const C = 'c'.repeat(64);

function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

function sourceFields(overrides = {}) {
  const fields = {
    schemaVersion: 1,
    kind: 'skill-learning-source-attestation',
    status: 'incomplete',
    traceMode: 'import-only',
    repository: {
      headCommit: '1'.repeat(40),
      headTree: '2'.repeat(40),
      packageJsonSha256: A,
      pnpmLockSha256: B,
    },
    entrypoint: {
      path: 'scripts/skill-learning-claude-host-qualification.mjs',
      format: 'module',
      byteLength: 101,
      sha256: C,
    },
    traceBootstrap: {
      path: 'scripts/lib/skill-learning-source-trace-child.mjs',
      byteLength: 102,
      sha256: A,
    },
    coordinator: {
      path: 'scripts/lib/skill-learning-source-attestation.mjs',
      byteLength: 103,
      sha256: B,
    },
    nodeRuntime: {
      version: 'v24.14.0',
      executableSha256: C,
    },
    trace: {
      processCount: 2,
      identicalAcrossProcesses: true,
      fileModuleCount: 2,
      fileModuleByteLength: 202,
      moduleSetSha256: '',
    },
    traceBoundary: {
      kind: 'macos-seatbelt-import-trace',
      profileSha256: A,
      allowedExecutableSha256: C,
      networkDenied: true,
      fileWritesDenied: true,
      processExecutionRestricted: true,
      sideEffectGuardInstalled: true,
      credentialEnvironmentInherited: false,
    },
    repositoryModules: [
      {
        path: 'scripts/lib/example.mjs',
        format: 'module',
        byteLength: 101,
        sha256: B,
      },
      {
        path: 'scripts/skill-learning-claude-host-qualification.mjs',
        format: 'module',
        byteLength: 101,
        sha256: C,
      },
    ],
    externalModules: [],
    dependencyInstallIntegrityVerified: false,
    builtins: ['node:path'],
    controllerMainInvoked: false,
    executionBound: false,
    modelExecutionObserved: false,
    rawSourceRetained: false,
    absolutePathsRetained: false,
    authorityGranted: [],
    ...overrides,
  };
  if (!overrides.trace) {
    const allModules = [...fields.repositoryModules, ...fields.externalModules];
    fields.trace.moduleSetSha256 = sha256(canonicalJson(allModules));
  }
  return fields;
}

function finalizeFixture(fields) {
  return { ...fields, digestSha256: sha256(canonicalJson(fields)) };
}

test('finalizes and verifies a strict import-only source receipt', () => {
  const receipt = finalizeFixture(sourceFields());
  assert.match(receipt.digestSha256, /^[a-f0-9]{64}$/);
  const verified = verifySourceAttestationReceiptStructure(receipt);

  assert.deepEqual(verified, {
    schemaVersion: 1,
    kind: 'skill-learning-source-attestation-binding',
    digestSha256: receipt.digestSha256,
    headCommit: '1'.repeat(40),
    headTree: '2'.repeat(40),
    entrypointSha256: C,
    moduleSetSha256: receipt.trace.moduleSetSha256,
    fileModuleCount: 2,
    fileModuleByteLength: 202,
    traceMode: 'import-only',
    executionBound: false,
    dependencyInstallIntegrityVerified: false,
  });
  assert.equal(
    receipt.digestSha256,
    sha256(
      canonicalJson(
        Object.fromEntries(Object.entries(receipt).filter(([key]) => key !== 'digestSha256')),
      ),
    ),
  );
  assert.doesNotMatch(
    JSON.stringify(receipt),
    /\/Users\/|sk-ant-|ANTHROPIC_API_KEY|Keychain|promptBodies|processId/i,
  );
});

test('rejects unknown fields, digest drift, and any execution or authority overclaim', () => {
  const receipt = finalizeFixture(sourceFields());
  for (const candidate of [
    { ...receipt, unknown: true },
    { ...receipt, digestSha256: 'f'.repeat(64) },
    { ...receipt, executionBound: true },
    { ...receipt, modelExecutionObserved: true },
    { ...receipt, authorityGranted: ['promotion'] },
  ]) {
    assert.throws(
      () => verifySourceAttestationReceiptStructure(candidate),
      (error) => error instanceof SourceAttestationError,
    );
  }
});

test('rejects unsorted, duplicate, absolute, or non-canonical module identities', () => {
  const valid = sourceFields();
  for (const repositoryModules of [
    [...valid.repositoryModules].reverse(),
    [valid.repositoryModules[0], valid.repositoryModules[0]],
    [{ ...valid.repositoryModules[0], path: '/tmp/example.mjs' }, valid.repositoryModules[1]],
    [{ ...valid.repositoryModules[0], path: '../example.mjs' }, valid.repositoryModules[1]],
    [{ ...valid.repositoryModules[0], path: '.' }, valid.repositoryModules[1]],
    [{ ...valid.repositoryModules[0], path: 'bad\0path.mjs' }, valid.repositoryModules[1]],
  ]) {
    assert.throws(
      () =>
        verifySourceAttestationReceiptStructure(
          finalizeFixture(sourceFields({ repositoryModules })),
        ),
      (error) => error instanceof SourceAttestationError,
    );
  }
});

function git(repositoryRoot, arguments_) {
  const result = spawnSync('git', ['-C', repositoryRoot, ...arguments_], {
    encoding: 'utf8',
    env: { LANG: 'C.UTF-8', PATH: '/usr/bin:/bin' },
  });
  assert.equal(result.status, 0, result.stderr);
}

async function createCommittedFixture({
  externalPackage = false,
  outsideModuleUrl,
  writeTarget,
  duplicateTraceOutput = false,
  prototypeSpawn = false,
} = {}) {
  const repositoryRoot = await mkdtemp(path.join(tmpdir(), 'source-attestation-fixture-'));
  const sourceRoot = path.dirname(fileURLToPath(import.meta.url));
  await mkdir(path.join(repositoryRoot, 'scripts/lib'), { recursive: true });
  for (const relativePath of [
    'scripts/lib/skill-learning-contract.mjs',
    'scripts/lib/skill-learning-source-attestation.mjs',
    'scripts/lib/skill-learning-source-trace-child.mjs',
  ]) {
    if (duplicateTraceOutput && relativePath.endsWith('skill-learning-source-trace-child.mjs')) {
      const entrypointUrl = pathToFileURL(
        path.join(repositoryRoot, 'scripts/skill-learning-claude-host-qualification.mjs'),
      ).href;
      const output = `${canonicalJson({
        schemaVersion: 1,
        kind: 'skill-learning-source-load-trace',
        entrypointUrl,
        modules: [],
        builtins: ['node:path', 'node:path'],
        controllerMainInvoked: false,
        modelExecutionObserved: false,
      })}\n`;
      await writeFile(
        path.join(repositoryRoot, relativePath),
        `process.stdout.write(${JSON.stringify(output)});\n`,
      );
      continue;
    }
    await writeFile(
      path.join(repositoryRoot, relativePath),
      await readFile(path.join(sourceRoot, relativePath.replace('scripts/', ''))),
    );
  }
  await writeFile(
    path.join(repositoryRoot, 'scripts/lib/example.mjs'),
    'export const fixtureValue = 1;\n',
  );
  await writeFile(
    path.join(repositoryRoot, 'scripts/skill-learning-claude-host-qualification.mjs'),
    [
      ...(externalPackage ? ["import { z } from 'zod';", 'void z;'] : []),
      ...(outsideModuleUrl ? [`import ${JSON.stringify(outsideModuleUrl)};`] : []),
      ...(writeTarget
        ? [
            "import { writeFileSync } from 'node:fs';",
            `writeFileSync(${JSON.stringify(writeTarget)}, 'forbidden');`,
          ]
        : []),
      ...(prototypeSpawn
        ? [
            "import { ChildProcess } from 'node:child_process';",
            "new ChildProcess().spawn({ file: process.execPath, args: ['-e', 'process.exit(0)'] });",
          ]
        : []),
      "import { fixtureValue } from './lib/example.mjs';",
      "if (fixtureValue !== 1) throw new Error('fixture invalid');",
      '',
    ].join('\n'),
  );
  await writeFile(
    path.join(repositoryRoot, 'scripts/skill-learning-claude-subscription-qualification.mjs'),
    "import { fixtureValue } from './lib/example.mjs';\nif (fixtureValue !== 1) throw new Error('fixture invalid');\n",
  );
  await writeFile(
    path.join(repositoryRoot, 'package.json'),
    '{"name":"fixture","type":"module"}\n',
  );
  await writeFile(path.join(repositoryRoot, 'pnpm-lock.yaml'), 'lockfileVersion: 9.0\n');
  git(repositoryRoot, ['init', '-q']);
  git(repositoryRoot, ['add', '.']);
  git(repositoryRoot, [
    '-c',
    'user.name=Fixture',
    '-c',
    'user.email=fixture@example.invalid',
    'commit',
    '-qm',
    'fixture',
  ]);
  if (externalPackage) {
    await mkdir(path.join(repositoryRoot, 'node_modules/zod/v4/core'), { recursive: true });
    await writeFile(
      path.join(repositoryRoot, 'node_modules/zod/package.json'),
      '{"name":"zod","version":"4.3.6","type":"module","exports":"./index.js"}\n',
    );
    await writeFile(
      path.join(repositoryRoot, 'node_modules/zod/index.js'),
      "export { nested as z } from './v4/core/index.js';\n",
    );
    await writeFile(
      path.join(repositoryRoot, 'node_modules/zod/v4/core/package.json'),
      '{"type":"module"}\n',
    );
    await writeFile(
      path.join(repositoryRoot, 'node_modules/zod/v4/core/index.js'),
      'export const nested = {};\n',
    );
  }
  return repositoryRoot;
}

test(
  'attests two fresh import-only traces against exact committed bytes',
  { skip: process.platform !== 'darwin' },
  async () => {
    const repositoryRoot = await createCommittedFixture();
    try {
      const receipt = await attestControllerSource({ repositoryRoot, timeoutMs: 5_000 });
      const verified = verifySourceAttestationReceiptStructure(receipt);
      assert.equal(receipt.trace.processCount, 2);
      assert.equal(receipt.trace.identicalAcrossProcesses, true);
      assert.equal(receipt.controllerMainInvoked, false);
      assert.equal(receipt.executionBound, false);
      assert.equal(receipt.modelExecutionObserved, false);
      assert.equal(receipt.repositoryModules.length, 2);
      assert.equal(receipt.externalModules.length, 0);
      assert.equal(Object.isFrozen(receipt), true);
      assert.equal(Object.isFrozen(receipt.repository), true);
      assert.equal(Object.isFrozen(receipt.repositoryModules), true);
      assert.equal(Object.isFrozen(receipt.repositoryModules[0]), true);
      assert.throws(
        () =>
          Object.defineProperty(receipt.repository, 'headCommit', {
            get: () => 'f'.repeat(40),
          }),
        TypeError,
      );
      assert.equal(verified.digestSha256, receipt.digestSha256);
      assert.doesNotMatch(JSON.stringify(receipt), new RegExp(repositoryRoot));
    } finally {
      await rm(repositoryRoot, { recursive: true, force: true });
    }
  },
);

test(
  'binds the subscription entrypoint and compares two locally observed source intervals',
  { skip: process.platform !== 'darwin' },
  async () => {
    const repositoryRoot = await createCommittedFixture();
    const entrypointPath = 'scripts/skill-learning-claude-subscription-qualification.mjs';
    try {
      const before = await attestControllerSource({
        repositoryRoot,
        entrypointPath,
        timeoutMs: 5_000,
      });
      const after = await attestControllerSource({
        repositoryRoot,
        entrypointPath,
        timeoutMs: 5_000,
      });
      const interval = compareLocallyObservedSourceAttestationInterval({
        before,
        after,
        expectedEntrypointPath: entrypointPath,
      });

      assert.equal(before.entrypoint.path, entrypointPath);
      assert.equal(interval.kind, 'skill-learning-source-attestation-interval');
      assert.equal(interval.entrypointPath, entrypointPath);
      assert.equal(interval.stableAcrossInterval, true);
      assert.equal(interval.repositoryBytesStable, true);
      assert.equal(interval.dependencyBytesStable, true);
      assert.equal(interval.dependencyInstallIntegrityVerified, false);
      assert.equal(interval.preDigestSha256, before.digestSha256);
      assert.equal(interval.postDigestSha256, after.digestSha256);
      assert.deepEqual(interval.authorityGranted, []);

      await assert.rejects(
        () =>
          attestControllerSource({
            repositoryRoot,
            entrypointPath: 'scripts/not-allowlisted.mjs',
            timeoutMs: 5_000,
          }),
        (error) =>
          error instanceof SourceAttestationError &&
          error.code === 'SOURCE_ATTESTATION_ENTRYPOINT_INVALID',
      );
    } finally {
      await rm(repositoryRoot, { recursive: true, force: true });
    }
  },
);

test(
  'rejects duplicate identities from a committed trace bootstrap',
  { skip: process.platform !== 'darwin' },
  async () => {
    const repositoryRoot = await createCommittedFixture({ duplicateTraceOutput: true });
    try {
      await assert.rejects(
        () => attestControllerSource({ repositoryRoot, timeoutMs: 5_000 }),
        (error) =>
          error instanceof SourceAttestationError && error.code === 'SOURCE_TRACE_OUTPUT_INVALID',
      );
    } finally {
      await rm(repositoryRoot, { recursive: true, force: true });
    }
  },
);

test(
  'blocks top-level filesystem side effects before accepting traced modules',
  { skip: process.platform !== 'darwin' },
  async () => {
    const outsideRoot = await mkdtemp(path.join(tmpdir(), 'source-attestation-write-'));
    const writeTarget = path.join(outsideRoot, 'must-not-exist');
    const repositoryRoot = await createCommittedFixture({ writeTarget });
    try {
      await assert.rejects(
        () => attestControllerSource({ repositoryRoot, timeoutMs: 5_000 }),
        (error) =>
          error instanceof SourceAttestationError && error.code === 'SOURCE_TRACE_CHILD_FAILED',
      );
      await assert.rejects(
        () => readFile(writeTarget),
        (error) => error.code === 'ENOENT',
      );
    } finally {
      await rm(repositoryRoot, { recursive: true, force: true });
      await rm(outsideRoot, { recursive: true, force: true });
    }
  },
);

test(
  'blocks the ChildProcess prototype path during import-only tracing',
  { skip: process.platform !== 'darwin' },
  async () => {
    const repositoryRoot = await createCommittedFixture({ prototypeSpawn: true });
    try {
      await assert.rejects(
        () => attestControllerSource({ repositoryRoot, timeoutMs: 5_000 }),
        (error) =>
          error instanceof SourceAttestationError && error.code === 'SOURCE_TRACE_CHILD_FAILED',
      );
    } finally {
      await rm(repositoryRoot, { recursive: true, force: true });
    }
  },
);

test(
  'rejects dirty source before launching an attestable receipt',
  { skip: process.platform !== 'darwin' },
  async () => {
    const repositoryRoot = await createCommittedFixture();
    try {
      await writeFile(
        path.join(repositoryRoot, 'scripts/lib/example.mjs'),
        'export const fixtureValue = 1;\n// dirty drift\n',
      );
      await assert.rejects(
        () => attestControllerSource({ repositoryRoot, timeoutMs: 5_000 }),
        (error) =>
          error instanceof SourceAttestationError && error.code === 'SOURCE_ATTESTATION_HEAD_DRIFT',
      );
    } finally {
      await rm(repositoryRoot, { recursive: true, force: true });
    }
  },
);

test(
  'binds allowlisted external package bytes without retaining install paths',
  { skip: process.platform !== 'darwin' },
  async () => {
    const repositoryRoot = await createCommittedFixture({ externalPackage: true });
    try {
      const receipt = await attestControllerSource({ repositoryRoot, timeoutMs: 5_000 });
      assert.equal(receipt.externalModules.length, 2);
      assert.equal(receipt.externalModules[0].identity, 'zod@4.3.6:index.js:module');
      assert.equal(receipt.externalModules[0].packageName, 'zod');
      assert.equal(receipt.externalModules[0].version, '4.3.6');
      assert.equal(receipt.externalModules[1].identity, 'zod@4.3.6:v4/core/index.js:module');
      assert.doesNotMatch(JSON.stringify(receipt), /node_modules|\.pnpm|\/private\//);
    } finally {
      await rm(repositoryRoot, { recursive: true, force: true });
    }
  },
);

test(
  'rejects partial package identity in a nested package scope',
  { skip: process.platform !== 'darwin' },
  async () => {
    const repositoryRoot = await createCommittedFixture({ externalPackage: true });
    try {
      await writeFile(
        path.join(repositoryRoot, 'node_modules/zod/v4/core/package.json'),
        '{"name":"zod","type":"module"}\n',
      );
      await assert.rejects(
        () => attestControllerSource({ repositoryRoot, timeoutMs: 5_000 }),
        (error) =>
          error instanceof SourceAttestationError &&
          error.code === 'SOURCE_ATTESTATION_PACKAGE_INVALID',
      );
    } finally {
      await rm(repositoryRoot, { recursive: true, force: true });
    }
  },
);

test(
  'rejects file modules outside the repository even with allowlisted package metadata',
  { skip: process.platform !== 'darwin' },
  async () => {
    const outsideRoot = await mkdtemp(path.join(tmpdir(), 'source-attestation-outside-'));
    await writeFile(
      path.join(outsideRoot, 'package.json'),
      '{"name":"zod","version":"4.3.6","type":"module"}\n',
    );
    const outsideModulePath = path.join(outsideRoot, 'index.js');
    await writeFile(outsideModulePath, 'export const outside = true;\n');
    const repositoryRoot = await createCommittedFixture({
      outsideModuleUrl: pathToFileURL(outsideModulePath).href,
    });
    try {
      await assert.rejects(
        () => attestControllerSource({ repositoryRoot, timeoutMs: 5_000 }),
        (error) =>
          error instanceof SourceAttestationError && error.code === 'SOURCE_TRACE_OUTSIDE_ROOT',
      );
    } finally {
      await rm(repositoryRoot, { recursive: true, force: true });
      await rm(outsideRoot, { recursive: true, force: true });
    }
  },
);
