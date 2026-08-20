import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const SKILL_ROOTS = ['.agents/skills', '.claude/skills', '.cursor/skills'];

function readSkill(root: string, relativePath: string): string {
  return readFileSync(`${root}/${relativePath}`, 'utf-8');
}

describe('blog-write draft-model routing', () => {
  it.each(SKILL_ROOTS)('lets the user choose the article draft model in %s', (root) => {
    const skill = readSkill(root, 'blog-write/SKILL.md');
    const editorial = readSkill(root, 'blog-write/references/editorial-method.md');

    expect(skill).toContain('user-chosen draft model');
    expect(skill).toMatch(/Never call Claude CLI from Cursor for (the article|this) draft/);
    expect(skill).toContain('Codex + Opus or Sonnet');
    expect(skill).toContain('claude -p --model opus --effort high --tools "" --no-session-persistence');
    expect(skill).toContain('--model sonnet');
    expect(skill).toContain('Codex + a non-Claude model');
    expect(skill).toContain('Do not call Claude CLI for GPT, Grok, Fable, or other non-Claude choices');
    expect(skill).toContain('Do not silently swap');
    expect(skill).toContain('Before generating an AI raster editorial image, use Claude CLI');
    expect(skill).toContain('Opus 5 to produce the final image-generation prompt');

    expect(editorial).toContain('The model that writes the article draft is **user-owned**');
    expect(editorial).toContain('GPT 5.6 Sol');
    expect(editorial).toContain('GPT 5.6 Terra');
    expect(editorial).toContain('GPT 5.5');
    expect(editorial).toContain('Opus 4.8');
    expect(editorial).toContain('Sonnet 5');
    expect(editorial).toContain('Fable 5');
    expect(editorial).toContain('Grok 4.6');
    expect(editorial).toContain('Do not lock Opus 5 on skip');
    expect(editorial).toMatch(/Never call Claude CLI from\s+Cursor for the article draft/);
    expect(editorial).toContain('Model viết bài:');
  });
});
