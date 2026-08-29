import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import {
  SkillQualificationPacketError,
  buildSkillQualificationPacket,
  verifySkillQualificationPacket,
} from './lib/skill-learning-skill-packet.mjs';

async function fixture(context) {
  const root = await mkdtemp(path.join(tmpdir(), 'skill-qualification-packet-'));
  context.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(path.join(root, '.agents/skills/blog-write/references'), { recursive: true });
  await mkdir(path.join(root, '.agents/skills/blog-audit/scripts'), { recursive: true });
  await writeFile(path.join(root, '.agents/skills/blog-write/SKILL.md'), 'writer contract\n');
  await writeFile(
    path.join(root, '.agents/skills/blog-write/references/style.md'),
    'adult clarity\n',
  );
  await writeFile(path.join(root, '.agents/skills/blog-audit/SKILL.md'), 'audit contract\n');
  await writeFile(path.join(root, '.agents/skills/blog-audit/scripts/check.mjs'), 'export {};\n');
  return root;
}

test('seals exact canonical skill bytes while exposing only a sanitized receipt', async (context) => {
  const root = await fixture(context);
  const result = await buildSkillQualificationPacket({
    repositoryRoot: root,
    skillNames: ['blog-write', 'blog-audit'],
  });

  assert.ok(result.packetBytes.byteLength > 0);
  assert.match(result.packetBytes.toString('utf8'), /writer contract|adult clarity/);
  assert.deepEqual(
    result.receipt.entries.map((entry) => entry.path),
    [
      '.agents/skills/blog-audit/SKILL.md',
      '.agents/skills/blog-audit/scripts/check.mjs',
      '.agents/skills/blog-write/SKILL.md',
      '.agents/skills/blog-write/references/style.md',
    ],
  );
  assert.equal(result.receipt.skillCount, 2);
  assert.equal(result.receipt.fileCount, 4);
  assert.equal(result.receipt.rawBytesRetained, false);
  assert.deepEqual(result.receipt.authorityGranted, []);
  assert.doesNotMatch(
    JSON.stringify(result.receipt),
    /writer contract|adult clarity|skill-qualification-packet-/,
  );
});

test('rejects symlinks, undeclared skills, and oversized packet bytes', async (context) => {
  const root = await fixture(context);
  await symlink(
    path.join(root, '.agents/skills/blog-write/SKILL.md'),
    path.join(root, '.agents/skills/blog-write/references/linked.md'),
  );
  await assert.rejects(
    () => buildSkillQualificationPacket({ repositoryRoot: root, skillNames: ['blog-write'] }),
    (error) =>
      error instanceof SkillQualificationPacketError && error.code === 'SKILL_PACKET_SYMLINK',
  );
  await assert.rejects(
    () => buildSkillQualificationPacket({ repositoryRoot: root, skillNames: ['unknown-skill'] }),
    (error) =>
      error instanceof SkillQualificationPacketError && error.code === 'SKILL_PACKET_SKILL_INVALID',
  );
  await assert.rejects(
    () =>
      buildSkillQualificationPacket({
        repositoryRoot: root,
        skillNames: ['blog-audit'],
        maxPacketBytes: 10,
      }),
    (error) =>
      error instanceof SkillQualificationPacketError && error.code === 'SKILL_PACKET_TOO_LARGE',
  );
});

test('recomputes every receipt field from canonical packet bytes', async (context) => {
  const root = await fixture(context);
  const result = await buildSkillQualificationPacket({
    repositoryRoot: root,
    skillNames: ['blog-write', 'blog-audit'],
  });
  assert.deepEqual(
    verifySkillQualificationPacket(result.packetBytes, result.receipt),
    result.receipt,
  );

  const tampered = structuredClone(result.receipt);
  tampered.entries[0].sha256 = '0'.repeat(64);
  assert.throws(
    () => verifySkillQualificationPacket(result.packetBytes, tampered),
    (error) =>
      error instanceof SkillQualificationPacketError && error.code === 'SKILL_PACKET_RECEIPT_DRIFT',
  );
});
