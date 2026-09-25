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
    expect(spec).toContain('Đưa ra **đủ ba lựa chọn**');
    expect(spec).toContain('**phân tích bài này**');
    expect(spec).toContain('**khuyến nghị một id**');
    expect(spec).toContain('Nói vì sao hai id kia thua');
    expect(spec).toContain('Không bịa variant thứ tư');

    expect(visuals).toContain('styleVariant": "colorful-learning-poster"');
    expect(visuals).toContain('list all three hand-drawn variants, analyze this article against each, recommend one');
    expect(writeSkill).toContain('list all three variants, analyze this article against each, recommend one id');
    expect(editorial).toContain('list the three variants, analyze the article, and recommend one');
    expect(auditSkill).toContain('`REVISE` mixed variants in one article');
    expect(auditMethod).toContain('Reject mixed variants in one article');
  });
});
