import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const ANALYZER = '.agents/skills/blog-audit/scripts/analyze-article.mjs';

function analyzeFixture(body: string) {
  const dir = mkdtempSync(join(tmpdir(), 'analyze-links-'));
  const file = join(dir, 'fixture.md');
  writeFileSync(file, `---\ntitle: Fixture\ndescription: Link repetition fixture\n---\n\n${body}\n`);
  const output = execFileSync('node', [ANALYZER, file, '--json'], { encoding: 'utf8' });
  return JSON.parse(output) as {
    candidate: { repeatedLinkTargets: { target: string; count: number }[]; warnings: string[] };
  };
}

const PRICING = 'https://n8n.io/pricing/';

describe('repeated link destinations', () => {
  it('flags a destination linked three times, not twice, and ignores other URLs', () => {
    const twice = analyzeFixture(
      `Xem [bảng giá](${PRICING}) và [tài liệu](https://docs.n8n.io/).\n\nSau đó so lại [giá Cloud](${PRICING}).`,
    ).candidate;
    expect(twice.repeatedLinkTargets).toEqual([]);
    expect(twice.warnings.some((w) => w.startsWith('Same destination linked'))).toBe(false);

    const thrice = analyzeFixture(
      `Xem [bảng giá](${PRICING}).\n\nSau đó so lại [giá Cloud](${PRICING}).\n\nCuối cùng là [gói Business](${PRICING}) và [bài AI Agent](/ai/ai-agent-khac-chatbot-o-diem-nao).`,
    ).candidate;
    expect(thrice.repeatedLinkTargets).toEqual([{ target: PRICING, count: 3 }]);
    expect(thrice.warnings).toContain(`Same destination linked 3 or more times (${PRICING} ×3)`);
  });
});
