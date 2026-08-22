import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const SKILL_ROOTS = ['.agents/skills', '.claude/skills', '.cursor/skills'];

function readSkill(root: string, relativePath: string): string {
  return readFileSync(`${root}/${relativePath}`, 'utf-8');
}

describe('hand-drawn style variants', () => {
  it.each(SKILL_ROOTS)('exposes a three-variant catalog in %s', (root) => {
    const spec = readSkill(root, 'blog-visuals/references/explainer-sketchnote.md');
    const visuals = readSkill(root, 'blog-visuals/SKILL.md');
    const writeSkill = readSkill(root, 'blog-write/SKILL.md');
    const editorial = readSkill(root, 'blog-write/references/editorial-method.md');
    const auditSkill = readSkill(root, 'blog-audit/SKILL.md');
    const auditMethod = readSkill(root, 'blog-audit/references/audit-method.md');

    expect(spec).toContain('## Hand-drawn variants');
    expect(spec).toContain('`whiteboard-doodle`');
    expect(spec).toContain('`colorful-learning-poster`');
    expect(spec).toContain('`conceptual-metaphor-sketch`');
    expect(spec).toContain('Hỏi một lần: yes / đổi');
    expect(spec).toContain('Không bịa variant thứ tư');

    expect(visuals).toContain('styleVariant": "colorful-learning-poster"');
    expect(visuals).toContain('propose one id and ask once');
    expect(writeSkill).toContain('pick one article-wide `styleVariant`');
    expect(editorial).toContain('one article-wide hand-drawn `styleVariant`');
    expect(auditSkill).toContain('`REVISE` mixed variants in one article');
    expect(auditMethod).toContain('Reject mixed variants in one article');
  });
});
