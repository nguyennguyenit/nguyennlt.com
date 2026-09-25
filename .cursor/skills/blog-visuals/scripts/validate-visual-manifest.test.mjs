import assert from "node:assert/strict";
import test from "node:test";

import { validateManifest } from "./validate-visual-manifest.mjs";

function validAsset(overrides = {}) {
  return {
    id: "architecture-overview",
    section: "Kiến trúc tổng thể",
    role: "explain",
    status: "asset",
    format: "diagram",
    route: "diagram",
    styleFamily: "clean-technical-vector",
    assetPath: "public/images/blog/example/architecture-overview.svg",
    aspectRatio: "16:9",
    groundTruth: {
      status: "verified",
      evidence: ["https://example.com/architecture"],
    },
    textPolicy: "deterministic-labels",
    accessibility: {
      decorative: false,
      alt: "Ba lớp hệ thống và luồng trạng thái.",
      caption: null,
      longDescriptionRequired: true,
      longDescription:
        "The article section provides an equivalent description.",
    },
    provenance: {
      tool: "SVG",
      model: null,
      sourceUrl: "https://example.com/architecture",
      publicSource: true,
      license: null,
      capturedAt: null,
      sourceVersion: null,
      promptReviewedBy: null,
    },
    inspection: {
      factual: "pass",
      accessibility: "pass",
      responsive: "pass",
      brand: "pass",
    },
    homepage: {
      suitable: true,
      focalPoint: { x: 0.5, y: 0.5 },
      safeArea: { x: 0.08, y: 0.08, width: 0.84, height: 0.84 },
    },
    limitations: [],
    ...overrides,
  };
}

function manifest(decisions = [validAsset()]) {
  return {
    version: 1,
    article: {
      slug: "example",
      path: "src/content/blog/ai/2026-08-12-example.md",
    },
    decisions,
  };
}

test("accepts a valid asset and emits a sanitized summary", () => {
  const source = manifest();
  source.decisions[0].privatePrompt = "must not leak";
  const result = validateManifest(source);
  assert.equal(result.valid, true);
  assert.equal(result.summary.decisions[0].homepageSuitable, true);
  assert.equal(result.summary.article.path, undefined);
  assert.equal("privatePrompt" in result.summary.decisions[0], false);
});

test("accepts an explicit no-visual decision", () => {
  const result = validateManifest(
    manifest([
      {
        id: "hero",
        section: "Mở bài",
        role: "orient",
        status: "no-visual",
        reason: "The opening is sufficient.",
      },
    ]),
  );
  assert.equal(result.valid, true);
});

test("returns validation errors instead of throwing for a malformed decisions value", () => {
  const source = manifest();
  source.decisions = {};
  assert.doesNotThrow(() => validateManifest(source));
  const result = validateManifest(source);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /decisions/);
});

test("rejects unresolved blocked decisions while preserving their reason", () => {
  const result = validateManifest(
    manifest([
      {
        id: "tutorial-screenshot",
        section: "Thiết lập",
        role: "demonstrate",
        status: "blocked",
        reason: "No owned current screenshot source was supplied.",
        missingInputs: [
          "owned screenshot or capturable product URL",
          "capture version",
        ],
      },
    ]),
  );
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /blocking decision is unresolved/);
});

test("rejects missing ground truth and generated or unverified charts", () => {
  const missing = validAsset();
  delete missing.groundTruth;
  assert.match(
    validateManifest(manifest([missing])).errors.join("\n"),
    /groundTruth/,
  );
  const chart = validAsset({
    format: "chart",
    route: "verified-chart",
    assetPath: "public/images/blog/example/benchmark.svg",
    groundTruth: { status: "not-applicable", evidence: [] },
    provenance: { tool: "imagegen", sourceUrl: null },
  });
  assert.match(
    validateManifest(manifest([chart])).errors.join("\n"),
    /verified-chart requires/,
  );
});

test("rejects screenshots without verified source, timestamp, version, and rights", () => {
  const screenshot = validAsset({
    format: "screenshot",
    route: "verified-screenshot",
    assetPath: "public/images/blog/example/product.webp",
    groundTruth: { status: "not-applicable", evidence: [] },
    provenance: {
      tool: "browser",
      sourceUrl: "fictional-tool",
      capturedAt: "yesterday",
    },
  });
  const errors = validateManifest(manifest([screenshot])).errors.join("\n");
  for (const expected of [
    "verified ground truth",
    "sourceUrl",
    "capturedAt",
    "sourceVersion",
    "license",
  ]) {
    assert.match(errors, new RegExp(expected));
  }
});

test("rejects duplicate IDs and unsupported route-format pairs", () => {
  assert.match(
    validateManifest(manifest([validAsset(), validAsset()])).errors.join("\n"),
    /duplicate id/,
  );
  const mismatch = validAsset({ route: "deterministic-svg", format: "raster" });
  assert.match(
    validateManifest(manifest([mismatch])).errors.join("\n"),
    /does not support raster/,
  );
});

test("rejects missing accessibility fields, empty informative alt, and missing diagram equivalent text", () => {
  const accessibility = {
    decorative: false,
    alt: "",
    caption: null,
    longDescriptionRequired: false,
  };
  const errors = validateManifest(
    manifest([validAsset({ accessibility })]),
  ).errors.join("\n");
  assert.match(errors, /may be empty only/);
  assert.match(errors, /must be true for diagrams/);
});

test("rejects missing provenance and hides non-public sources from the summary", () => {
  const missing = validAsset();
  delete missing.provenance;
  assert.match(
    validateManifest(manifest([missing])).errors.join("\n"),
    /provenance/,
  );
  const privateSource = validAsset({
    provenance: {
      ...validAsset().provenance,
      sourceUrl: "https://private.example/source",
      publicSource: false,
    },
  });
  const result = validateManifest(manifest([privateSource]));
  assert.equal(result.valid, true);
  assert.equal(result.summary.decisions[0].sourceUrl, null);
});

test("rejects absolute, literal traversal, and encoded traversal paths", () => {
  const cases = [
    manifest([validAsset({ assetPath: "/tmp/cover.webp" })]),
    manifest([
      validAsset({
        assetPath: "public/images/blog/example/../../private.webp",
      }),
    ]),
    manifest([
      validAsset({
        assetPath: "public/images/blog/example/%2e%2e/private.webp",
      }),
    ]),
    {
      ...manifest(),
      article: { slug: "example", path: "/Users/example/private.md" },
    },
  ];
  for (const source of cases)
    assert.equal(validateManifest(source).valid, false);
});

test("rejects invalid aspect, non-finite focal points, and escaping safe areas", () => {
  const invalid = validAsset({
    aspectRatio: "not-a-ratio",
    homepage: {
      suitable: true,
      focalPoint: { x: Number.NaN, y: 0.5 },
      safeArea: { x: 0.8, y: 0.8, width: 0.8, height: 0.8 },
    },
  });
  const errors = validateManifest(manifest([invalid])).errors.join("\n");
  assert.match(errors, /positive width:height/);
  assert.match(errors, /finite number/);
  assert.match(errors, /within image bounds/);
});

test("requires a Claude Opus prompt pass for generated raster, any Opus version", () => {
  const generatedWith = (promptReviewedBy) =>
    validAsset({
      format: "raster",
      route: "imagegen",
      assetPath: "public/images/blog/example/hero.webp",
      groundTruth: { status: "not-applicable", evidence: [] },
      accessibility: {
        decorative: true,
        alt: "",
        caption: null,
        longDescriptionRequired: false,
      },
      provenance: {
        tool: "imagegen",
        model: "gpt-image-1",
        promptReviewedBy,
      },
    });
  const errorsFor = (reviewer) =>
    validateManifest(manifest([generatedWith(reviewer)])).errors.join("\n");

  for (const rejected of [null, "Claude Sonnet 5", "GPT 5.6", "Claude Opusx"]) {
    assert.match(errorsFor(rejected), /Claude Opus/);
  }
  for (const accepted of ["Claude Opus 5", "Claude Opus 5.5", "Claude Opus"]) {
    assert.doesNotMatch(errorsFor(accepted), /promptReviewedBy/);
  }
});

test("rejects explainer-sketchnote shipped as deterministic SVG boxes", () => {
  const fakeSketch = validAsset({
    styleFamily: "explainer-sketchnote",
    route: "deterministic-svg",
    format: "svg",
    assetPath: "public/images/blog/example/overview.svg",
  });
  assert.match(
    validateManifest(manifest([fakeSketch])).errors.join("\n"),
    /explainer-sketchnote must use the imagegen route/,
  );
});
