import { createHash } from 'node:crypto';
import { lstat, readFile, readdir, realpath } from 'node:fs/promises';
import path from 'node:path';

import { canonicalJson } from './skill-learning-contract.mjs';

const ALLOWED_SKILLS = new Set(['blog-audit', 'blog-visuals', 'blog-write']);
const DEFAULT_MAX_PACKET_BYTES = 900 * 1024;
const MAX_VERIFIABLE_PACKET_BYTES = 1024 * 1024;
const SHA256_PATTERN = /^[a-f0-9]{64}$/;
const UTF8_DECODER = new TextDecoder('utf-8', { fatal: true });

export class SkillQualificationPacketError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'SkillQualificationPacketError';
    this.code = code;
  }
}

function fail(code, message) {
  throw new SkillQualificationPacketError(code, message);
}

function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

function isRecord(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function hasExactKeys(value, keys) {
  return (
    isRecord(value) &&
    Object.keys(value).length === keys.size &&
    Object.keys(value).every((key) => keys.has(key))
  );
}

function compareText(left, right) {
  if (left < right) return -1;
  if (left > right) return 1;
  return 0;
}

async function collectFiles(root, current, entries) {
  const children = await readdir(current, { withFileTypes: true });
  children.sort((left, right) => compareText(left.name, right.name));
  for (const child of children) {
    const absolutePath = path.join(current, child.name);
    const status = await lstat(absolutePath);
    if (status.isSymbolicLink()) {
      fail('SKILL_PACKET_SYMLINK', 'skill qualification packet cannot include symlinks');
    }
    if (status.isDirectory()) {
      await collectFiles(root, absolutePath, entries);
      continue;
    }
    if (!status.isFile()) {
      fail(
        'SKILL_PACKET_ENTRY_INVALID',
        'skill qualification packet entries must be regular files',
      );
    }
    const bytes = await readFile(absolutePath);
    let content;
    try {
      content = UTF8_DECODER.decode(bytes);
    } catch {
      fail('SKILL_PACKET_UTF8_INVALID', 'skill qualification packet files must be UTF-8 text');
    }
    entries.push({
      path: path.relative(root, absolutePath).split(path.sep).join('/'),
      byteLength: bytes.byteLength,
      sha256: sha256(bytes),
      content,
    });
  }
}

function sanitizedEntry({ path: filePath, byteLength, sha256: digest }) {
  return { path: filePath, byteLength, sha256: digest };
}

function validatePacketBytes(packetBytes) {
  if (
    !(packetBytes instanceof Uint8Array) ||
    packetBytes.byteLength === 0 ||
    packetBytes.byteLength > MAX_VERIFIABLE_PACKET_BYTES
  ) {
    fail('SKILL_PACKET_BYTES_INVALID', 'skill qualification packet bytes are invalid');
  }
  let text;
  try {
    text = UTF8_DECODER.decode(packetBytes);
  } catch {
    fail('SKILL_PACKET_UTF8_INVALID', 'skill qualification packet bytes must be UTF-8');
  }
  let packet;
  try {
    packet = JSON.parse(text);
  } catch {
    fail('SKILL_PACKET_JSON_INVALID', 'skill qualification packet must be valid JSON');
  }
  if (canonicalJson(packet) !== text) {
    fail('SKILL_PACKET_NOT_CANONICAL', 'skill qualification packet must use canonical JSON bytes');
  }
  if (
    !hasExactKeys(packet, new Set(['entries', 'kind', 'schemaVersion', 'skills'])) ||
    packet.schemaVersion !== 1 ||
    packet.kind !== 'skill-learning-locked-skill-packet' ||
    !Array.isArray(packet.skills) ||
    packet.skills.length === 0 ||
    packet.skills.some((name) => !ALLOWED_SKILLS.has(name)) ||
    canonicalJson(packet.skills) !== canonicalJson([...new Set(packet.skills)].sort(compareText)) ||
    !Array.isArray(packet.entries) ||
    packet.entries.length === 0
  ) {
    fail('SKILL_PACKET_SHAPE_INVALID', 'skill qualification packet shape is invalid');
  }
  const paths = [];
  for (const entry of packet.entries) {
    if (
      !hasExactKeys(entry, new Set(['byteLength', 'content', 'path', 'sha256'])) ||
      typeof entry.path !== 'string' ||
      entry.path.includes('\\') ||
      path.posix.isAbsolute(entry.path) ||
      entry.path.split('/').includes('..') ||
      typeof entry.content !== 'string' ||
      entry.content.length === 0
    ) {
      fail('SKILL_PACKET_ENTRY_INVALID', 'skill qualification packet entry is invalid');
    }
    const contentBytes = Buffer.from(entry.content);
    if (
      entry.byteLength !== contentBytes.byteLength ||
      entry.sha256 !== sha256(contentBytes) ||
      !SHA256_PATTERN.test(entry.sha256)
    ) {
      fail('SKILL_PACKET_ENTRY_HASH_INVALID', 'skill qualification packet entry hash is invalid');
    }
    const skillName = packet.skills.find((name) =>
      entry.path.startsWith(`.agents/skills/${name}/`),
    );
    if (!skillName) {
      fail('SKILL_PACKET_ENTRY_PATH_INVALID', 'skill qualification packet entry is undeclared');
    }
    paths.push(entry.path);
  }
  if (
    new Set(paths).size !== paths.length ||
    canonicalJson(paths) !== canonicalJson([...paths].sort(compareText)) ||
    packet.skills.some(
      (name) => !paths.some((entryPath) => entryPath.startsWith(`.agents/skills/${name}/`)),
    )
  ) {
    fail('SKILL_PACKET_ENTRY_SET_INVALID', 'skill qualification packet entry set is invalid');
  }
  return packet;
}

function receiptForPacket(packet, packetBytes) {
  const entries = packet.entries.map(sanitizedEntry);
  return {
    schemaVersion: 1,
    kind: 'skill-learning-locked-skill-packet-receipt',
    skillNames: packet.skills,
    skillCount: packet.skills.length,
    fileCount: entries.length,
    byteLength: packetBytes.byteLength,
    sha256: sha256(packetBytes),
    treeSha256: sha256(canonicalJson(entries)),
    entries,
    rawBytesRetained: false,
    authorityGranted: [],
  };
}

export function verifySkillQualificationPacket(packetBytes, receipt) {
  const packet = validatePacketBytes(packetBytes);
  const expected = receiptForPacket(packet, packetBytes);
  let matches = false;
  try {
    matches = canonicalJson(receipt) === canonicalJson(expected);
  } catch {
    matches = false;
  }
  if (!matches) {
    fail('SKILL_PACKET_RECEIPT_DRIFT', 'skill qualification packet receipt drifted from bytes');
  }
  return expected;
}

export async function buildSkillQualificationPacket({
  repositoryRoot,
  skillNames,
  maxPacketBytes = DEFAULT_MAX_PACKET_BYTES,
}) {
  if (
    typeof repositoryRoot !== 'string' ||
    !path.isAbsolute(repositoryRoot) ||
    !Array.isArray(skillNames) ||
    skillNames.length === 0 ||
    new Set(skillNames).size !== skillNames.length ||
    skillNames.some((name) => !ALLOWED_SKILLS.has(name))
  ) {
    fail('SKILL_PACKET_SKILL_INVALID', 'skill qualification packet skill set is invalid');
  }
  if (!Number.isInteger(maxPacketBytes) || maxPacketBytes <= 0 || maxPacketBytes > 1024 * 1024) {
    fail('SKILL_PACKET_SIZE_POLICY_INVALID', 'skill qualification packet size policy is invalid');
  }
  const root = await realpath(repositoryRoot);
  const entries = [];
  for (const skillName of [...skillNames].sort()) {
    const skillRoot = path.join(root, '.agents', 'skills', skillName);
    if ((await realpath(skillRoot)) !== skillRoot) {
      fail('SKILL_PACKET_SYMLINK', 'skill qualification root must use its canonical realpath');
    }
    await collectFiles(root, skillRoot, entries);
  }
  entries.sort((left, right) => compareText(left.path, right.path));
  if (entries.length === 0 || entries.some((entry) => entry.byteLength === 0)) {
    fail('SKILL_PACKET_ENTRY_INVALID', 'skill qualification packet cannot contain empty trees');
  }
  const packet = {
    schemaVersion: 1,
    kind: 'skill-learning-locked-skill-packet',
    skills: [...skillNames].sort(),
    entries,
  };
  const packetBytes = Buffer.from(canonicalJson(packet));
  if (packetBytes.byteLength > maxPacketBytes) {
    fail('SKILL_PACKET_TOO_LARGE', 'skill qualification packet exceeds the bounded policy');
  }
  const receipt = receiptForPacket(packet, packetBytes);
  verifySkillQualificationPacket(packetBytes, receipt);
  return {
    packetBytes,
    receipt,
  };
}
