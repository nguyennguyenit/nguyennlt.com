import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import test from 'node:test';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

function run(...arguments_) {
  return spawnSync(process.execPath, ['scripts/skill-learning-eval.mjs', ...arguments_], {
    cwd: ROOT,
    encoding: 'utf8',
  });
}

test('deterministic evaluator replays the full frozen corpus without failed assertions', () => {
  const result = run();
  assert.equal(result.status, 0, result.stderr);
  const report = JSON.parse(result.stdout);
  assert.equal(report.status, 'pass');
  assert.equal(report.cases, 6);
  assert.equal(report.failedAssertions, 0);
  assert.match(report.corpusHash, /^[a-f0-9]{64}$/);
  assert.match(report.evaluatorHash, /^[a-f0-9]{64}$/);
});

test('focused case mode runs one declared case and rejects unknown ids', () => {
  const focused = run('--case', 'visual-manifest-fail-closed');
  assert.equal(focused.status, 0, focused.stderr);
  const report = JSON.parse(focused.stdout);
  assert.equal(report.status, 'pass');
  assert.equal(report.cases, 1);
  assert.equal(report.caseId, 'visual-manifest-fail-closed');

  const unknown = run('--case', 'unknown-case');
  assert.equal(unknown.status, 1);
  assert.equal(JSON.parse(unknown.stderr).error, 'CASE_NOT_FOUND');
});
