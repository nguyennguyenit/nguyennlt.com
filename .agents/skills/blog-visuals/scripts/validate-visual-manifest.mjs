#!/usr/bin/env node

import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readSiteConfig } from "../../blog-write/scripts/lib/site-pack.mjs";

const ROLES = new Set([
  "orient",
  "explain",
  "compare",
  "demonstrate",
  "summarize",
]);
const FORMATS = new Set([
  "raster",
  "svg",
  "html",
  "diagram",
  "chart",
  "screenshot",
]);
const ROUTE_FORMATS = new Map([
  ["imagegen", new Set(["raster"])],
  ["deterministic-svg", new Set(["svg"])],
  ["deterministic-html", new Set(["html"])],
  ["diagram", new Set(["diagram", "svg", "raster"])],
  ["verified-chart", new Set(["chart"])],
  ["verified-screenshot", new Set(["screenshot"])],
]);
const INSPECTION_KEYS = ["factual", "accessibility", "responsive", "brand"];

function isRecord(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function nonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function add(errors, location, message) {
  errors.push(`${location}: ${message}`);
}

function decodedPath(value) {
  try {
    return decodeURIComponent(value).replaceAll("\\", "/");
  } catch {
    return null;
  }
}

function validateRepoPath(value, expectedRoot, location, errors) {
  if (!nonEmptyString(value)) {
    add(errors, location, "must be a non-empty repository-relative path");
    return;
  }
  const normalized = decodedPath(value);
  if (!normalized) {
    add(errors, location, "contains invalid URL encoding");
    return;
  }
  if (path.posix.isAbsolute(normalized) || /^[A-Za-z]:\//.test(normalized)) {
    add(errors, location, "must not be absolute");
    return;
  }
  if (normalized.split("/").includes("..")) {
    add(
      errors,
      location,
      "must not contain literal or encoded traversal segments",
    );
    return;
  }
  if (!expectedRoot) return;
  const normalizedRoot = expectedRoot.endsWith("/")
    ? expectedRoot
    : `${expectedRoot}/`;
  if (!normalized.startsWith(normalizedRoot) || normalized === normalizedRoot) {
    add(errors, location, `must stay under ${normalizedRoot}`);
  }
}

function validHttpUrl(value) {
  if (!nonEmptyString(value)) return false;
  try {
    const parsed = new URL(value);
    return (
      (parsed.protocol === "http:" || parsed.protocol === "https:") &&
      nonEmptyString(parsed.hostname)
    );
  } catch {
    return false;
  }
}

function validIsoDate(value) {
  return (
    nonEmptyString(value) &&
    /^\d{4}-\d{2}-\d{2}T/.test(value) &&
    Number.isFinite(Date.parse(value))
  );
}

function validateAspectRatio(value, location, errors) {
  if (!nonEmptyString(value)) {
    add(errors, location, "is required");
    return;
  }
  const match = value.match(/^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?)$/);
  if (!match || Number(match[1]) <= 0 || Number(match[2]) <= 0) {
    add(
      errors,
      location,
      "must use a positive width:height ratio such as 16:9",
    );
  }
}

function validateNormalizedBox(value, fields, location, errors) {
  if (!isRecord(value)) {
    add(errors, location, "must be an object");
    return false;
  }
  let valid = true;
  for (const field of fields) {
    if (
      !Number.isFinite(value[field]) ||
      value[field] < 0 ||
      value[field] > 1
    ) {
      add(
        errors,
        `${location}.${field}`,
        "must be a finite number between 0 and 1",
      );
      valid = false;
    }
  }
  return valid;
}

function validateEvidence(groundTruth, location, errors) {
  if (!isRecord(groundTruth)) {
    add(errors, location, "is required");
    return;
  }
  if (!["verified", "not-applicable"].includes(groundTruth.status)) {
    add(errors, `${location}.status`, "must be verified or not-applicable");
  }
  if (!Array.isArray(groundTruth.evidence)) {
    add(errors, `${location}.evidence`, "must be an array");
  } else {
    for (const [index, source] of groundTruth.evidence.entries()) {
      if (!validHttpUrl(source))
        add(errors, `${location}.evidence[${index}]`, "must be an HTTP(S) URL");
    }
  }
}

function validateAccessibility(accessibility, route, location, errors) {
  if (!isRecord(accessibility)) {
    add(errors, location, "is required");
    return;
  }
  if (typeof accessibility.decorative !== "boolean") {
    add(errors, `${location}.decorative`, "must be boolean");
  }
  if (typeof accessibility.alt !== "string") {
    add(errors, `${location}.alt`, "must be a string");
  } else if (
    accessibility.alt.trim() === "" &&
    accessibility.decorative !== true
  ) {
    add(errors, `${location}.alt`, "may be empty only when decorative is true");
  }
  if (!("caption" in accessibility)) {
    add(
      errors,
      `${location}.caption`,
      "must be present; use null when no caption is needed",
    );
  }
  if (typeof accessibility.longDescriptionRequired !== "boolean") {
    add(errors, `${location}.longDescriptionRequired`, "must be boolean");
  }
  if (
    accessibility.longDescriptionRequired &&
    !nonEmptyString(accessibility.longDescription)
  ) {
    add(
      errors,
      `${location}.longDescription`,
      "is required for a complex visual",
    );
  }
  if (
    ["diagram", "verified-chart"].includes(route) &&
    accessibility.longDescriptionRequired !== true
  ) {
    add(
      errors,
      `${location}.longDescriptionRequired`,
      "must be true for diagrams and charts",
    );
  }
}

function validateProvenance(provenance, route, groundTruth, location, errors) {
  if (!isRecord(provenance)) {
    add(errors, location, "is required");
    return;
  }
  if (!nonEmptyString(provenance.tool))
    add(errors, `${location}.tool`, "is required");
  if (provenance.sourceUrl != null) {
    if (!validHttpUrl(provenance.sourceUrl))
      add(errors, `${location}.sourceUrl`, "must be an HTTP(S) URL");
    if (typeof provenance.publicSource !== "boolean") {
      add(
        errors,
        `${location}.publicSource`,
        "must state whether sourceUrl is safe for public review metadata",
      );
    }
  }
  if (
    route === "imagegen" &&
    !(typeof provenance.promptReviewedBy === "string" &&
      /^Claude Opus(?: \d+(?:\.\d+)*)?$/.test(provenance.promptReviewedBy))
  ) {
    add(
      errors,
      `${location}.promptReviewedBy`,
      "must name a Claude Opus model (for example \"Claude Opus 5.5\") for imagegen",
    );
  }
  if (route === "imagegen" && !nonEmptyString(provenance.model)) {
    add(errors, `${location}.model`, "is required for imagegen");
  }
  if (route === "verified-chart") {
    if (!validHttpUrl(provenance.sourceUrl))
      add(errors, `${location}.sourceUrl`, "is required for verified-chart");
  }
  if (route === "verified-screenshot") {
    if (
      groundTruth?.status !== "verified" ||
      !Array.isArray(groundTruth?.evidence) ||
      groundTruth.evidence.length === 0
    ) {
      add(
        errors,
        location,
        "verified-screenshot requires verified ground truth with evidence",
      );
    }
    if (!validHttpUrl(provenance.sourceUrl))
      add(
        errors,
        `${location}.sourceUrl`,
        "is required for verified-screenshot",
      );
    if (!validIsoDate(provenance.capturedAt))
      add(errors, `${location}.capturedAt`, "must be an ISO capture timestamp");
    if (!nonEmptyString(provenance.sourceVersion))
      add(
        errors,
        `${location}.sourceVersion`,
        "is required for verified-screenshot",
      );
    if (!nonEmptyString(provenance.license))
      add(errors, `${location}.license`, "must record ownership or rights");
  }
}

function validateAsset(decision, slug, location, errors, assetRoot) {
  for (const field of [
    "format",
    "route",
    "styleFamily",
    "assetPath",
    "textPolicy",
  ]) {
    if (!nonEmptyString(decision[field]))
      add(errors, `${location}.${field}`, "is required");
  }
  if (nonEmptyString(decision.format) && !FORMATS.has(decision.format)) {
    add(errors, `${location}.format`, `unsupported format ${decision.format}`);
  }
  const allowedFormats = ROUTE_FORMATS.get(decision.route);
  if (!allowedFormats) {
    if (nonEmptyString(decision.route))
      add(errors, `${location}.route`, `unsupported route ${decision.route}`);
  } else if (!allowedFormats.has(decision.format)) {
    add(
      errors,
      location,
      `${decision.route} route does not support ${decision.format} format`,
    );
  }
  if (
    decision.styleFamily === "explainer-sketchnote" &&
    decision.route !== "imagegen"
  ) {
    add(
      errors,
      `${location}.route`,
      "explainer-sketchnote must use the imagegen route after a Claude Opus prompt pass, not deterministic SVG/HTML boxes",
    );
  }
  validateRepoPath(
    decision.assetPath,
    assetRoot ? assetRoot.replaceAll("{slug}", slug) : null,
    `${location}.assetPath`,
    errors,
  );
  validateAspectRatio(decision.aspectRatio, `${location}.aspectRatio`, errors);
  validateEvidence(decision.groundTruth, `${location}.groundTruth`, errors);
  validateAccessibility(
    decision.accessibility,
    decision.route,
    `${location}.accessibility`,
    errors,
  );
  validateProvenance(
    decision.provenance,
    decision.route,
    decision.groundTruth,
    `${location}.provenance`,
    errors,
  );

  if (!isRecord(decision.inspection)) {
    add(errors, `${location}.inspection`, "is required");
  } else {
    for (const key of INSPECTION_KEYS) {
      if (decision.inspection[key] !== "pass")
        add(
          errors,
          `${location}.inspection.${key}`,
          "must be pass before handoff",
        );
    }
  }

  if (!Array.isArray(decision.limitations)) {
    add(errors, `${location}.limitations`, "must be an array");
  } else if (decision.limitations.some((item) => !nonEmptyString(item))) {
    add(
      errors,
      `${location}.limitations`,
      "must contain only non-empty strings",
    );
  }

  if (
    !isRecord(decision.homepage) ||
    typeof decision.homepage.suitable !== "boolean"
  ) {
    add(errors, `${location}.homepage.suitable`, "must be boolean");
  } else if (decision.homepage.suitable) {
    validateNormalizedBox(
      decision.homepage.focalPoint,
      ["x", "y"],
      `${location}.homepage.focalPoint`,
      errors,
    );
    if (
      validateNormalizedBox(
        decision.homepage.safeArea,
        ["x", "y", "width", "height"],
        `${location}.homepage.safeArea`,
        errors,
      ) &&
      (decision.homepage.safeArea.x + decision.homepage.safeArea.width > 1 ||
        decision.homepage.safeArea.y + decision.homepage.safeArea.height > 1)
    ) {
      add(
        errors,
        `${location}.homepage.safeArea`,
        "must remain within image bounds",
      );
    }
  }

  const evidence = decision.groundTruth?.evidence;
  if (
    decision.route === "imagegen" &&
    decision.groundTruth?.status === "verified"
  ) {
    add(
      errors,
      `${location}.groundTruth.status`,
      "generated raster cannot claim verified evidence",
    );
  }
  if (
    [
      "diagram",
      "deterministic-svg",
      "deterministic-html",
      "verified-chart",
    ].includes(decision.route)
  ) {
    if (
      decision.groundTruth?.status !== "verified" ||
      !Array.isArray(evidence) ||
      evidence.length === 0
    ) {
      add(
        errors,
        location,
        `${decision.route} requires verified ground truth with evidence`,
      );
    }
  }
}

/**
 * Site paths come from the site pack (`.editorial/site.json`): `contentRoot` for the article and
 * `assetRoot` (with `{slug}`) for images. Without them a path only has to be safe and repo-relative.
 */
export function validateManifest(manifest, { contentRoot = null, assetRoot = null } = {}) {
  const errors = [];
  if (!isRecord(manifest))
    return {
      valid: false,
      errors: ["manifest: must be an object"],
      summary: null,
    };

  if (manifest.version !== 1) add(errors, "version", "must be 1");
  if (!isRecord(manifest.article)) add(errors, "article", "is required");
  const slug = manifest.article?.slug;
  if (!nonEmptyString(slug) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    add(errors, "article.slug", "must be a non-empty kebab-case slug");
  }
  validateRepoPath(
    manifest.article?.path,
    contentRoot,
    "article.path",
    errors,
  );
  if (!Array.isArray(manifest.decisions) || manifest.decisions.length === 0) {
    add(
      errors,
      "decisions",
      "must contain at least one asset, no-visual, or blocked decision",
    );
  }

  const ids = new Set();
  const decisions = Array.isArray(manifest.decisions) ? manifest.decisions : [];
  for (const [index, decision] of decisions.entries()) {
    const location = `decisions[${index}]`;
    if (!isRecord(decision)) {
      add(errors, location, "must be an object");
      continue;
    }
    for (const field of ["id", "section", "role", "status"]) {
      if (!nonEmptyString(decision[field]))
        add(errors, `${location}.${field}`, "is required");
    }
    if (nonEmptyString(decision.id)) {
      if (ids.has(decision.id))
        add(errors, `${location}.id`, `duplicate id ${decision.id}`);
      ids.add(decision.id);
    }
    if (nonEmptyString(decision.role) && !ROLES.has(decision.role)) {
      add(errors, `${location}.role`, `unsupported role ${decision.role}`);
    }
    if (!["asset", "no-visual", "blocked"].includes(decision.status)) {
      add(errors, `${location}.status`, "must be asset, no-visual, or blocked");
      continue;
    }
    if (decision.status === "no-visual") {
      if (!nonEmptyString(decision.reason))
        add(errors, `${location}.reason`, "is required");
      continue;
    }
    if (decision.status === "blocked") {
      if (!nonEmptyString(decision.reason))
        add(errors, `${location}.reason`, "is required");
      if (
        !Array.isArray(decision.missingInputs) ||
        decision.missingInputs.some((item) => !nonEmptyString(item))
      ) {
        add(
          errors,
          `${location}.missingInputs`,
          "must contain the unresolved inputs",
        );
      }
      add(errors, location, "blocking decision is unresolved");
      continue;
    }
    validateAsset(decision, slug ?? "", location, errors, assetRoot);
  }

  const summary = errors.length === 0 ? sanitizeManifest(manifest) : null;
  return { valid: errors.length === 0, errors, summary };
}

export function sanitizeManifest(manifest) {
  return {
    version: manifest.version,
    article: { slug: manifest.article.slug },
    decisions: manifest.decisions.map((decision) => {
      if (decision.status === "no-visual") {
        return {
          id: decision.id,
          section: decision.section,
          role: decision.role,
          status: decision.status,
          reason: decision.reason,
        };
      }
      return {
        id: decision.id,
        section: decision.section,
        role: decision.role,
        status: decision.status,
        assetPath: decision.assetPath,
        route: decision.route,
        tool: decision.provenance.tool,
        model: decision.provenance.model ?? null,
        sourceUrl:
          decision.provenance.publicSource === true
            ? (decision.provenance.sourceUrl ?? null)
            : null,
        license: decision.provenance.license ?? null,
        alt: decision.accessibility.alt,
        caption: decision.accessibility.caption,
        factualStatus: decision.inspection.factual,
        accessibilityStatus: decision.inspection.accessibility,
        homepageSuitable: decision.homepage.suitable,
      };
    }),
  };
}

async function readInput(inputPath) {
  if (!inputPath || inputPath === "-") {
    const chunks = [];
    for await (const chunk of process.stdin) chunks.push(chunk);
    return Buffer.concat(chunks).toString("utf8");
  }
  return readFile(inputPath, "utf8");
}

async function main() {
  const inputPath = process.argv[2];
  if (process.argv.length > 3 || inputPath === "--help" || inputPath === "-h") {
    console.log("Usage: node validate-visual-manifest.mjs <manifest.json|->");
    process.exit(inputPath === "--help" || inputPath === "-h" ? 0 : 2);
  }
  try {
    const manifest = JSON.parse(await readInput(inputPath));
    const site = readSiteConfig();
    const result = validateManifest(manifest, {
      contentRoot: site.contentRoot ?? null,
      assetRoot: site.assetRoot ?? null,
    });
    if (!result.valid) {
      for (const error of result.errors) console.error(`ERROR ${error}`);
      process.exit(1);
    }
    console.log(JSON.stringify(result.summary, null, 2));
  } catch (error) {
    console.error(
      `ERROR manifest: ${error instanceof Error ? error.message : String(error)}`,
    );
    process.exit(1);
  }
}

if (
  process.argv[1] &&
  fileURLToPath(import.meta.url) === path.resolve(process.argv[1])
)
  await main();
