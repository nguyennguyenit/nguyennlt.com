import { createHash, randomUUID } from 'node:crypto';
import {
  chmodSync,
  closeSync,
  constants,
  existsSync,
  fstatSync,
  fsyncSync,
  lstatSync,
  mkdirSync,
  openSync,
  readSync,
  readdirSync,
  renameSync,
  rmdirSync,
  unlinkSync,
  writeSync,
} from 'node:fs';
import path from 'node:path';

import { canonicalJson } from './skill-learning-contract.mjs';

export const DIRECTORY_MODE = 0o700;
export const FILE_MODE = 0o600;

export class PrivateArtifactStoreError extends Error {
  constructor(code, message, details = []) {
    super(message);
    this.name = 'PrivateArtifactStoreError';
    this.code = code;
    this.details = details;
  }
}

export function fail(code, message, details = []) {
  throw new PrivateArtifactStoreError(code, message, details);
}

export function assertDirectory(directory) {
  let status;
  try {
    status = lstatSync(directory);
  } catch {
    fail('STORE_DIRECTORY_MISSING', 'private artifact store directory is missing');
  }
  if (status.isSymbolicLink() || !status.isDirectory()) {
    fail('UNSAFE_STORE_DIRECTORY', 'private artifact store directory is unsafe');
  }
  if ((status.mode & 0o777) !== DIRECTORY_MODE) {
    fail('DIRECTORY_PERMISSION_DRIFT', 'private artifact store directory mode must be 0700');
  }
}

export function ensureDirectory(directory, provision) {
  if (!existsSync(directory)) {
    if (!provision) fail('STORE_DIRECTORY_MISSING', 'private artifact store layout is incomplete');
    mkdirSync(directory, { mode: DIRECTORY_MODE });
    chmodSync(directory, DIRECTORY_MODE);
  }
  assertDirectory(directory);
}

export function assertPrivateFile(file) {
  let status;
  try {
    status = lstatSync(file);
  } catch {
    fail('ARTIFACT_BYTES_MISSING', 'private artifact file is missing');
  }
  if (status.isSymbolicLink() || !status.isFile()) {
    fail('UNSAFE_ARTIFACT_FILE', 'private artifact file must be regular and non-symlinked');
  }
  if ((status.mode & 0o777) !== FILE_MODE) {
    fail('FILE_PERMISSION_DRIFT', 'private artifact file mode must be 0600');
  }
  return status;
}

export function fsyncDirectory(directory) {
  const descriptor = openSync(directory, constants.O_RDONLY);
  try {
    fsyncSync(descriptor);
  } finally {
    closeSync(descriptor);
  }
}

export function writePrivateBytes(file, bytes, { exclusive = true } = {}) {
  const flags = constants.O_WRONLY | constants.O_CREAT | constants.O_NOFOLLOW;
  const descriptor = openSync(
    file,
    flags | (exclusive ? constants.O_EXCL : constants.O_TRUNC),
    FILE_MODE,
  );
  try {
    let offset = 0;
    while (offset < bytes.byteLength) {
      offset += writeSync(descriptor, bytes, offset, bytes.byteLength - offset);
    }
    fsyncSync(descriptor);
  } finally {
    closeSync(descriptor);
  }
  chmodSync(file, FILE_MODE);
}

export function atomicWriteJson(destination, value) {
  const parent = path.dirname(destination);
  assertDirectory(parent);
  if (existsSync(destination)) assertPrivateFile(destination);
  const temporary = path.join(parent, `.${path.basename(destination)}.${randomUUID()}.tmp`);
  const bytes = Buffer.from(`${canonicalJson(value)}\n`, 'utf8');
  try {
    writePrivateBytes(temporary, bytes);
    renameSync(temporary, destination);
    fsyncDirectory(parent);
  } finally {
    if (existsSync(temporary)) unlinkSync(temporary);
  }
}

export function readPrivateBytes(file, maxBytes, expectedByteLength) {
  const before = assertPrivateFile(file);
  if (before.size > maxBytes || before.size !== expectedByteLength) {
    fail('ARTIFACT_BYTES_MISMATCH', 'private artifact byte length does not match its metadata');
  }
  let descriptor;
  try {
    descriptor = openSync(file, constants.O_RDONLY | constants.O_NOFOLLOW);
  } catch {
    fail('UNSAFE_ARTIFACT_FILE', 'private artifact file could not be opened safely');
  }
  try {
    const opened = fstatSync(descriptor);
    if (
      !opened.isFile() ||
      (opened.mode & 0o777) !== FILE_MODE ||
      opened.dev !== before.dev ||
      opened.ino !== before.ino ||
      opened.size !== expectedByteLength
    ) {
      fail('ARTIFACT_FILE_CHANGED', 'private artifact file changed during verification');
    }
    const bytes = Buffer.alloc(expectedByteLength);
    let offset = 0;
    while (offset < bytes.byteLength) {
      const count = readSync(descriptor, bytes, offset, bytes.byteLength - offset, offset);
      if (count === 0) break;
      offset += count;
    }
    const after = fstatSync(descriptor);
    if (offset !== expectedByteLength || after.size !== opened.size) {
      fail('ARTIFACT_FILE_CHANGED', 'private artifact file changed during verification');
    }
    return bytes;
  } finally {
    closeSync(descriptor);
  }
}

export function readPrivateFileBytes(file, maxBytes, label) {
  const before = assertPrivateFile(file);
  if (before.size > maxBytes) fail('STORE_JSON_TOO_LARGE', `${label} exceeds the bounded policy`);
  let descriptor;
  try {
    descriptor = openSync(file, constants.O_RDONLY | constants.O_NOFOLLOW);
  } catch {
    fail('UNSAFE_ARTIFACT_FILE', `${label} could not be opened safely`);
  }
  try {
    const opened = fstatSync(descriptor);
    if (
      !opened.isFile() ||
      (opened.mode & 0o777) !== FILE_MODE ||
      opened.dev !== before.dev ||
      opened.ino !== before.ino ||
      opened.size !== before.size
    ) {
      fail('ARTIFACT_FILE_CHANGED', `${label} changed during verification`);
    }
    const bytes = Buffer.alloc(opened.size);
    let offset = 0;
    while (offset < bytes.byteLength) {
      const count = readSync(descriptor, bytes, offset, bytes.byteLength - offset, offset);
      if (count === 0) break;
      offset += count;
    }
    const after = fstatSync(descriptor);
    if (offset !== bytes.byteLength || after.size !== opened.size) {
      fail('ARTIFACT_FILE_CHANGED', `${label} changed during verification`);
    }
    return bytes;
  } finally {
    closeSync(descriptor);
  }
}

export function readJson(file, label) {
  const bytes = readPrivateFileBytes(file, 1_048_576, label);
  try {
    return JSON.parse(bytes.toString('utf8'));
  } catch {
    fail('STORE_JSON_INVALID', `${label} is invalid`);
  }
}

export function removeKnownObjectDirectory(directory) {
  assertDirectory(directory);
  const names = readdirSync(directory).sort();
  if (canonicalJson(names) !== canonicalJson(['metadata.json', 'payload'])) {
    fail('STORE_ENTRY_UNEXPECTED', 'private artifact object contains unexpected entries');
  }
  for (const name of names) {
    const file = path.join(directory, name);
    assertPrivateFile(file);
    unlinkSync(file);
  }
  rmdirSync(directory);
  fsyncDirectory(path.dirname(directory));
}

export function removeKnownPartialObjectDirectory(directory, beforeMutation) {
  assertDirectory(directory);
  const names = readdirSync(directory).sort();
  if (names.some((name) => !['metadata.json', 'payload'].includes(name))) {
    fail('STORE_ENTRY_UNEXPECTED', 'private artifact stage contains unexpected entries');
  }
  for (const name of names) {
    if (typeof beforeMutation === 'function') beforeMutation();
    const file = path.join(directory, name);
    assertPrivateFile(file);
    unlinkSync(file);
    fsyncDirectory(directory);
  }
  if (typeof beforeMutation === 'function') beforeMutation();
  rmdirSync(directory);
  fsyncDirectory(path.dirname(directory));
}

function verifyAuthorizedEntries(directory, artifact, { allowPartial }) {
  assertDirectory(directory);
  const names = readdirSync(directory).sort();
  if (
    names.some((name) => !['metadata.json', 'payload'].includes(name)) ||
    (!allowPartial && canonicalJson(names) !== canonicalJson(['metadata.json', 'payload']))
  ) {
    fail('STORE_ENTRY_UNEXPECTED', 'authorized artifact directory contains unexpected entries');
  }
  if (names.includes('metadata.json')) {
    const metadata = readJson(
      path.join(directory, 'metadata.json'),
      'authorized artifact metadata',
    );
    if (canonicalJson(metadata.artifact) !== canonicalJson(artifact)) {
      fail('DESTRUCTION_STATE_AMBIGUOUS', 'authorized artifact metadata changed');
    }
  }
  if (names.includes('payload')) {
    const bytes = readPrivateBytes(
      path.join(directory, 'payload'),
      artifact.byteLength,
      artifact.byteLength,
    );
    const digest = createHash('sha256').update(bytes).digest('hex');
    if (digest !== artifact.sha256) {
      fail('DESTRUCTION_STATE_AMBIGUOUS', 'authorized artifact bytes changed');
    }
  }
  return names;
}

export function verifyAuthorizedObjectDirectory(directory, artifact) {
  verifyAuthorizedEntries(directory, artifact, { allowPartial: false });
}

export function removeAuthorizedObjectDirectory(
  directory,
  artifact,
  { beforeMutation, afterEntryRemoved } = {},
) {
  const names = verifyAuthorizedEntries(directory, artifact, { allowPartial: true });
  for (const name of names) {
    if (typeof beforeMutation === 'function') beforeMutation();
    unlinkSync(path.join(directory, name));
    fsyncDirectory(directory);
    if (typeof afterEntryRemoved === 'function') afterEntryRemoved(name);
  }
  if (typeof beforeMutation === 'function') beforeMutation();
  rmdirSync(directory);
  fsyncDirectory(path.dirname(directory));
}
