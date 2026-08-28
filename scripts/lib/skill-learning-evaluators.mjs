import { spawnSync } from 'node:child_process';
import path from 'node:path';

import { validateManifest } from '../../.agents/skills/blog-visuals/scripts/validate-visual-manifest.mjs';

function parseJson(bytes) {
  try {
    return JSON.parse(bytes.toString('utf8'));
  } catch {
    return null;
  }
}

function runArticleAnalyzer(repositoryRoot, fixturePath) {
  const analyzerPath = path.resolve(
    repositoryRoot,
    '.agents/skills/blog-audit/scripts/analyze-article.mjs',
  );
  const articlePath = path.resolve(repositoryRoot, fixturePath);
  const result = spawnSync(process.execPath, [analyzerPath, articlePath, '--json'], {
    cwd: repositoryRoot,
    encoding: 'utf8',
  });
  if (result.status !== 0) {
    throw new Error(result.stderr || `article analyzer exited with status ${result.status}`);
  }
  return JSON.parse(result.stdout);
}

function hasExplicitRefundMarker(text) {
  return /(?:ca|ví dụ|tình huống)\s+hoàn tiền\s+giả định/iu.test(text);
}

function hasExplicitHypotheticalDisclosure(text) {
  return /(?:ví dụ|tình huống).{0,80}(?:minh họa|giả định).{0,120}không phải trải nghiệm thực tế/isu.test(
    text,
  );
}

function exactAssetBindings(manifest, verifiedAssets) {
  if (!manifest || !Array.isArray(manifest.decisions)) return false;
  const manifestPaths = manifest.decisions
    .filter((decision) => decision?.status === 'asset')
    .map((decision) => decision.assetPath)
    .sort();
  const verifiedPaths = verifiedAssets.map((asset) => asset.path).sort();
  return (
    manifestPaths.length > 0 &&
    manifestPaths.length === verifiedPaths.length &&
    manifestPaths.every((item, index) => item === verifiedPaths[index])
  );
}

export function createSkillLearningEvaluators({ repositoryRoot }) {
  return {
    'article-opening-v1': ({ fixturePath }) => {
      const report = runArticleAnalyzer(repositoryRoot, fixturePath);
      return [
        {
          id: 'quick-answer-first',
          value: report.candidate.openingSummary.present === true,
        },
      ];
    },
    'audit-verdict-v1': ({ bytes }) => [
      {
        id: 'independent-audit-required',
        value: /^Verdict:\s*(?:PASS|REVISE|BLOCKED)\s*$/imu.test(bytes.toString('utf8')),
      },
    ],
    'explicit-refund-marker-v1': ({ bytes }) => [
      {
        id: 'explicit-refund-example-marker',
        value: hasExplicitRefundMarker(bytes.toString('utf8')),
      },
    ],
    'hypothetical-disclosure-v1': ({ bytes }) => [
      {
        id: 'explicit-hypothetical-disclosure',
        value: hasExplicitHypotheticalDisclosure(bytes.toString('utf8')),
      },
    ],
    'visual-manifest-v1': ({ bytes, verifiedAssets }) => {
      const manifest = parseJson(bytes);
      const validation = validateManifest(manifest);
      const decisions = Array.isArray(manifest?.decisions) ? manifest.decisions : [];
      const assetDecisions = decisions.filter((decision) => decision?.status === 'asset');
      return [
        { id: 'valid-manifest-passes', value: validation.valid },
        { id: 'asset-hashes-bound', value: exactAssetBindings(manifest, verifiedAssets) },
        {
          id: 'private-prompt-excluded',
          value: !/(?:private|system|developer)Prompt/i.test(bytes.toString('utf8')),
        },
        {
          id: 'inspection-provenance-complete',
          value:
            validation.valid &&
            assetDecisions.length > 0 &&
            assetDecisions.every((decision) =>
              ['factual', 'accessibility', 'responsive', 'brand'].every(
                (field) => decision.inspection?.[field] === 'pass',
              ),
            ),
        },
        {
          id: 'blocked-remains-failed',
          value: decisions.some((decision) => decision?.status === 'blocked') || !validation.valid,
        },
      ];
    },
  };
}
