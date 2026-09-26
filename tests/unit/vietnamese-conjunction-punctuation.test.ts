import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const ANALYZER = '.agents/skills/blog-audit/scripts/analyze-article.mjs';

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
