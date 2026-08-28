#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  corpusHash,
  evaluatorBundleHash,
  replayCorpus,
  validateCorpus,
} from './lib/skill-learning-contract.mjs';
import { createSkillLearningEvaluators } from './lib/skill-learning-evaluators.mjs';

class SkillLearningEvalError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'SkillLearningEvalError';
    this.code = code;
  }
}

function parseArguments(arguments_) {
  if (arguments_.length === 0) return {};
  if (arguments_.length === 2 && arguments_[0] === '--case' && arguments_[1]) {
    return { caseId: arguments_[1] };
  }
  throw new SkillLearningEvalError(
    'INVALID_ARGUMENTS',
    'usage: skill-learning-eval.mjs [--case <id>]',
  );
}

function gitBlobReader(repositoryRoot) {
  return ({ revision, path: blobPath }) => {
    const result = spawnSync('git', ['show', `${revision}:${blobPath}`], {
      cwd: repositoryRoot,
      encoding: null,
      maxBuffer: 16 * 1024 * 1024,
    });
    if (result.status !== 0) {
      throw new SkillLearningEvalError(
        'GIT_BLOB_UNRESOLVED',
        `cannot read frozen Git blob ${revision}:${blobPath}`,
      );
    }
    return result.stdout;
  };
}

export function runDeterministicEvaluation({ repositoryRoot, caseId } = {}) {
  const root = path.resolve(
    repositoryRoot ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'),
  );
  const corpusPath = path.join(root, 'tests', 'fixtures', 'skill-learning', 'corpus-v1.json');
  const frozenCorpus = validateCorpus(JSON.parse(readFileSync(corpusPath, 'utf8')));
  const frozenCorpusHash = corpusHash(frozenCorpus);
  const frozenEvaluatorHash = evaluatorBundleHash(frozenCorpus);
  let replayManifest = frozenCorpus;
  if (caseId) {
    const selected = frozenCorpus.cases.find((item) => item.id === caseId);
    if (!selected)
      throw new SkillLearningEvalError('CASE_NOT_FOUND', `unknown eval case: ${caseId}`);
    replayManifest = { ...structuredClone(frozenCorpus), cases: [structuredClone(selected)] };
  }
  const replay = replayCorpus(replayManifest, {
    repositoryRoot: root,
    readGitBlob: gitBlobReader(root),
    evaluators: createSkillLearningEvaluators({ repositoryRoot: root }),
  });
  const report = {
    schemaVersion: 1,
    kind: 'deterministic-skill-evaluation',
    status: replay.failedAssertions.length === 0 ? 'pass' : 'fail',
    corpusHash: frozenCorpusHash,
    evaluatorHash: frozenEvaluatorHash,
    cases: replay.cases.length,
    assertions: replay.assertions,
    failedAssertions: replay.failedAssertions.length,
    ...(caseId ? { caseId } : {}),
  };
  if (report.status !== 'pass') {
    throw new SkillLearningEvalError(
      'DETERMINISTIC_ASSERTION_FAILURE',
      `${replay.failedAssertions.length} frozen assertion(s) failed`,
    );
  }
  return report;
}

function main() {
  const options = parseArguments(process.argv.slice(2));
  process.stdout.write(`${JSON.stringify(runDeterministicEvaluation(options))}\n`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main();
  } catch (error) {
    const code = error instanceof SkillLearningEvalError ? error.code : 'EVALUATION_FAILED';
    process.stderr.write(`${JSON.stringify({ error: code, message: error.message })}\n`);
    process.exitCode = 1;
  }
}
