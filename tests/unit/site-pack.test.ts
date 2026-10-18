import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

// The SEOKit package owns the skill tests; this repo only checks that its own site pack loads.
const BW = path.resolve(process.cwd(), '.agents/skills/blog-write/scripts');

function run(script: string) {
  return spawnSync(process.execPath, [path.join(BW, script), 'validate'], {
    cwd: process.cwd(),
    encoding: 'utf-8',
  });
}

describe('.editorial site pack', () => {
  it('passes editorial rules validation with the site layer', () => {
    const result = run('editorial.mjs');
    expect(result.stderr).toBe('');
    expect(result.status).toBe(0);
    expect(result.stdout).toMatch(/^OK: core \d+ rules, site \d+ rules/);
  });

  it('passes terminology validation with the site layer', () => {
    const result = run('terminology.mjs');
    expect(result.stderr).toBe('');
    expect(result.status).toBe(0);
    expect(result.stdout).toMatch(/^OK/);
  });
});
