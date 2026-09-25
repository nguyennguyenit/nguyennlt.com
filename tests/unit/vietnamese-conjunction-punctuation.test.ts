import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const SKILL_ROOTS = ['.agents/skills', '.claude/skills', '.cursor/skills'];
const ANALYZER = '.agents/skills/blog-audit/scripts/analyze-article.mjs';

function readSkill(root: string, relativePath: string): string {
  return readFileSync(`${root}/${relativePath}`, 'utf-8');
}

function analyzeFixture(body: string) {
  const dir = mkdtempSync(join(tmpdir(), 'conjunction-punct-'));
  const file = join(dir, 'fixture.md');
  writeFileSync(
    file,
    `---
title: Fixture
description: Conjunction punctuation fixture
---

${body}
`,
  );
  const output = execFileSync('node', [ANALYZER, file, '--json'], {
    encoding: 'utf8',
  });
  return JSON.parse(output) as {
    candidate: {
      sentencePunctuation: {
        commaThiCount: number;
        commaVaCount: number;
        periodVaCount: number;
        conjunctionStackCount: number;
      };
      warnings: string[];
    };
  };
}

describe('Vietnamese pause-mark + thì/và house style', () => {
  it.each(SKILL_ROOTS)('teaches the pick-one rule in %s', (root) => {
    const punctuation = readSkill(root, 'blog-write/references/vietnamese-punctuation.md');
    const writeSkill = readSkill(root, 'blog-write/SKILL.md');
    const editorial = readSkill(root, 'blog-write/references/editorial-method.md');
    const auditSkill = readSkill(root, 'blog-audit/SKILL.md');
    const auditMethod = readSkill(root, 'blog-audit/references/audit-method.md');
    const visuals = readSkill(root, 'blog-visuals/SKILL.md');

    expect(punctuation).toContain('One connector: pause mark or thì / và, not both');
    expect(punctuation).toContain('`, thì`');
    expect(punctuation).toContain('`, và`');
    expect(punctuation).toContain('`. Và`');
    expect(punctuation).toContain('A, B và C');
    expect(punctuation).toContain('Khi X thì Y');

    expect(writeSkill).toContain('no `, thì`');
    expect(writeSkill).toContain('no `, và`');
    expect(writeSkill).toContain('no `. Và`');

    expect(editorial).toContain('Do not stack dấu phẩy with `thì` or `và`');
    expect(auditSkill).toContain('stacked `, thì` / `, và` / `. Và`');
    expect(auditMethod).toContain('Flag `, thì`, `, và`');
    expect(visuals).toContain('Do not stack `, thì`, `, và`, or `. Và`');
  });

  it('flags stacked , thì / , và / . Và and keeps licensed forms quiet', () => {
    const stacked = analyzeFixture(`
Khi đã gắn RAG, thì bạn vẫn chưa có memory.

RAG lục tài liệu, và memory nhớ khách.

RAG lục tài liệu. Và memory nhớ khách.
`);
    expect(stacked.candidate.sentencePunctuation.commaThiCount).toBe(1);
    expect(stacked.candidate.sentencePunctuation.commaVaCount).toBe(1);
    expect(stacked.candidate.sentencePunctuation.periodVaCount).toBe(1);
    expect(stacked.candidate.sentencePunctuation.conjunctionStackCount).toBe(3);
    expect(
      stacked.candidate.warnings.some((warning) =>
        warning.includes('Stacked pause mark with thì/và'),
      ),
    ).toBe(true);

    const licensed = analyzeFixture(`
Khi đã gắn RAG thì bạn vẫn chưa có memory.

RAG lục tài liệu và memory nhớ khách.

RAG lục tài liệu. Memory nhớ khách.

Kiểm tra SEO, AEO và GEO.

Không gắn nhãn vàng, vàng chỉ là ví dụ.

Không bắt đầu bằng vàng. Vàng ở đây là màu.
`);
    expect(licensed.candidate.sentencePunctuation.conjunctionStackCount).toBe(0);
    expect(
      licensed.candidate.warnings.some((warning) =>
        warning.includes('Stacked pause mark with thì/và'),
      ),
    ).toBe(false);
  });
});
