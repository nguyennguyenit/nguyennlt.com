import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const SKILL_ROOTS = ['.agents/skills', '.claude/skills', '.cursor/skills'];

function readSkill(root: string, relativePath: string): string {
  return readFileSync(`${root}/${relativePath}`, 'utf-8');
}

describe('blog-write calls blog-visuals at image work', () => {
  it.each(SKILL_ROOTS)('requires an immediate blog-visuals call in %s', (root) => {
    const writeSkill = readSkill(root, 'blog-write/SKILL.md');
    const editorial = readSkill(root, 'blog-write/references/editorial-method.md');
    const visuals = readSkill(root, 'blog-visuals/SKILL.md');
    const auditSkill = readSkill(root, 'blog-audit/SKILL.md');
    const auditMethod = readSkill(root, 'blog-audit/references/audit-method.md');

    expect(writeSkill).toContain('**call `blog-visuals` now**');
    expect(writeSkill).toContain('Read `blog-visuals/SKILL.md`');
    expect(writeSkill).toContain('Do not jump from the saved draft to audit');
    expect(writeSkill).toContain('**Visuals:** as soon as the draft is saved');
    expect(editorial).toContain('When writing reaches image work, **immediately** read and follow `blog-visuals`');
    expect(visuals).toContain('Writing calls this skill **immediately** when image work starts');
    expect(auditSkill).toContain('images were generated or placed without a `blog-visuals` call');
    expect(auditMethod).toContain('Images generated or placed without a `blog-visuals` call are at least `REVISE`');
  });
});
