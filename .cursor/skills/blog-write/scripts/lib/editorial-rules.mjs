import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { findSitePack, sitePath } from "./site-pack.mjs";

/** Core rules ship inside the skill; a site adds, overrides, or disables them in `.editorial/rules.json`. */
export const CORE_RULES_FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../data/rules.json");
export const STAGES = ["setup", "brief", "research", "outline", "draft", "links", "visuals", "audit", "publish", "learn"];
/** Output order: what must never break first, reference knowledge last. */
export const TIERS = ["hard", "taste", "default", "lint", "guide"];
export const SEVERITIES = ["BLOCKER", "MAJOR", "MINOR"];
export const WHEN_KEYS = {
  funnel: ["TOFU", "MOFU", "BOFU"],
  format: ["la-gi", "so-sanh", "how-to", "review", "news", "opinion"],
  risk: ["YMYL"],
  firstHand: ["co", "khong"],
  route: ["imagegen", "deterministic-svg", "deterministic-html", "diagram", "verified-chart", "verified-screenshot"],
};

const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function assertValid(errors, label) {
  if (errors.length > 0) throw new Error(`Invalid ${label}:\n- ${errors.join("\n- ")}`);
}

export function loadCoreRules(file = CORE_RULES_FILE) {
  const dataset = readJson(file);
  assertValid(validateRules(dataset), "core editorial rules");
  return dataset;
}

/** The site layer, or null when the site has no pack or no rules file yet. */
export function loadSiteOverlay(packDir = findSitePack()) {
  if (!packDir) return null;
  const file = sitePath(packDir, "rules");
  if (!fs.existsSync(file)) return null;
  const overlay = readJson(file);
  return { version: overlay.version, updated: overlay.updated, rules: overlay.rules ?? [], disable: overlay.disable ?? [] };
}

/** A site may add rules and override or disable non-hard ones; hard rules are the same on every site. */
export function validateOverlay(overlay, core) {
  const errors = validateRules({ version: overlay.version, rules: overlay.rules }).map((e) => `site ${e}`);
  const coreById = new Map(core.rules.map((rule) => [rule.id, rule]));
  if (!Array.isArray(overlay.disable) || overlay.disable.some((id) => typeof id !== "string")) {
    return [...errors, "site disable must be an array of rule ids"];
  }
  for (const rule of overlay.rules) {
    if (coreById.get(rule.id)?.tier === "hard") errors.push(`site cannot override hard rule: ${rule.id}`);
    if (overlay.disable.includes(rule.id)) errors.push(`site both overrides and disables: ${rule.id}`);
  }
  for (const id of overlay.disable) {
    const target = coreById.get(id);
    if (!target) errors.push(`site disables unknown core rule: ${id}`);
    else if (target.tier === "hard") errors.push(`site cannot disable hard rule: ${id}`);
  }
  return errors;
}

export function mergeRules(core, overlay) {
  if (!overlay) return { ...core, layers: ["core"] };
  assertValid(validateOverlay(overlay, core), "site editorial rules");
  const byId = new Map(core.rules.map((rule) => [rule.id, rule]));
  for (const id of overlay.disable) byId.delete(id);
  for (const rule of overlay.rules) byId.set(rule.id, rule);
  return { version: core.version, updated: core.updated, rules: [...byId.values()], layers: ["core", "site"] };
}

/** Rules as a run sees them: core plus the nearest site pack's layer. */
export function loadRules({ packDir = findSitePack() } = {}) {
  return mergeRules(loadCoreRules(), loadSiteOverlay(packDir));
}

function writeDataset(file, dataset, extra = {}) {
  const ordered = {
    version: dataset.version,
    updated: dataset.updated,
    ...extra,
    rules: [...dataset.rules].sort((a, b) => a.id.localeCompare(b.id)),
  };
  fs.writeFileSync(file, `${JSON.stringify(ordered, null, 2)}\n`);
}

export function saveCoreRules(dataset, file = CORE_RULES_FILE) {
  assertValid(validateRules(dataset), "core editorial rules");
  writeDataset(file, dataset);
}

export function saveSiteOverlay(overlay, packDir) {
  assertValid(validateOverlay(overlay, loadCoreRules()), "site editorial rules");
  writeDataset(sitePath(packDir, "rules"), overlay, overlay.disable.length > 0 ? { disable: [...overlay.disable].sort() } : {});
}

const isNonEmptyString = (value) => typeof value === "string" && value.trim().length > 0;
const isStringArray = (value) => Array.isArray(value) && value.every(isNonEmptyString);

export function validateRules(dataset) {
  const errors = [];
  if (!dataset || typeof dataset !== "object") return ["dataset must be an object"];
  if (dataset.version !== 1) errors.push("version must be 1");
  if (!Array.isArray(dataset.rules)) return [...errors, "rules must be an array"];

  const ids = new Set();
  for (const [index, rule] of dataset.rules.entries()) {
    const at = `rules[${index}]${rule?.id ? ` (${rule.id})` : ""}`;
    if (!rule || typeof rule !== "object") {
      errors.push(`${at} must be an object`);
      continue;
    }
    if (!isNonEmptyString(rule.id) || !ID_PATTERN.test(rule.id)) errors.push(`${at}.id must be kebab-case`);
    else if (ids.has(rule.id)) errors.push(`duplicate id: ${rule.id}`);
    else ids.add(rule.id);

    if (!isStringArray(rule.stages) || rule.stages.length === 0 || rule.stages.some((s) => !STAGES.includes(s))) {
      errors.push(`${at}.stages must be a non-empty array of ${STAGES.join(", ")}`);
    }
    if (!TIERS.includes(rule.tier)) errors.push(`${at}.tier must be one of ${TIERS.join(", ")}`);
    if (rule.severity != null && !SEVERITIES.includes(rule.severity)) {
      errors.push(`${at}.severity must be one of ${SEVERITIES.join(", ")} or null`);
    }
    if (rule.tier === "hard" && !["BLOCKER", "MAJOR"].includes(rule.severity)) {
      errors.push(`${at} hard rules need severity BLOCKER or MAJOR`);
    }
    if (rule.tier === "guide" && rule.severity != null) errors.push(`${at} guide entries carry no severity`);
    if (!isStringArray(rule.tags) || rule.tags.length === 0 || rule.tags.some((t) => !ID_PATTERN.test(t))) {
      errors.push(`${at}.tags must be a non-empty array of kebab-case tags`);
    }
    if (!isNonEmptyString(rule.rule)) errors.push(`${at}.rule is required`);
    else if (rule.rule.length > 600) errors.push(`${at}.rule must be at most 600 characters; split it`);
    for (const field of ["why", "check", "source"]) {
      if (rule[field] != null && !isNonEmptyString(rule[field])) errors.push(`${at}.${field} must be a non-empty string`);
    }
    if (!isNonEmptyString(rule.source)) errors.push(`${at}.source is required`);
    for (const field of ["good", "bad"]) {
      if (rule[field] != null && !isStringArray(rule[field])) errors.push(`${at}.${field} must be a string array`);
    }
    if (rule.when != null) {
      if (typeof rule.when !== "object" || Array.isArray(rule.when)) errors.push(`${at}.when must be an object`);
      else {
        for (const [key, values] of Object.entries(rule.when)) {
          if (!(key in WHEN_KEYS)) errors.push(`${at}.when.${key} is not one of ${Object.keys(WHEN_KEYS).join(", ")}`);
          else if (!isStringArray(values) || values.some((v) => !WHEN_KEYS[key].includes(v))) {
            errors.push(`${at}.when.${key} must be an array of ${WHEN_KEYS[key].join(", ")}`);
          }
        }
      }
    }
  }
  return errors;
}

/** Lowercase and strip Vietnamese diacritics so "sapo" finds "Sapô" and "mo bai" finds "mở bài". */
export function fold(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .toLowerCase();
}

function tokens(query) {
  return fold(query).split(/[^a-z0-9]+/).filter((token) => token.length > 1);
}

function applies(rule, filters) {
  if (filters.stage && !rule.stages.includes(filters.stage)) return false;
  if (filters.tier && rule.tier !== filters.tier) return false;
  if (filters.tag && !rule.tags.includes(filters.tag)) return false;
  return true;
}

export function searchRules(dataset, query, filters = {}) {
  const words = tokens(query);
  if (words.length === 0) return [];
  const phrase = fold(query).trim();

  return dataset.rules
    .filter((rule) => applies(rule, filters))
    .map((rule) => {
      const id = fold(rule.id);
      const tags = rule.tags.map(fold);
      const text = fold(rule.rule);
      const notes = fold([rule.why, rule.check].filter(Boolean).join(" "));
      const extra = fold([...(rule.good ?? []), ...(rule.bad ?? []), rule.source].join(" "));
      let score = 0;
      let matched = 0;
      for (const word of words) {
        let hit = 0;
        if (tags.includes(word)) hit += 6;
        if (id.split("-").includes(word)) hit += 6;
        else if (id.includes(word)) hit += 3;
        if (text.includes(word)) hit += 3;
        if (notes.includes(word)) hit += 2;
        if (extra.includes(word)) hit += 1;
        if (hit > 0) matched += 1;
        score += hit;
      }
      if (matched === words.length) score += 10;
      if (words.length > 1 && (text.includes(phrase) || id.includes(phrase.replace(/\s+/g, "-")))) score += 8;
      return { rule, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || TIERS.indexOf(a.rule.tier) - TIERS.indexOf(b.rule.tier) || a.rule.id.localeCompare(b.rule.id))
    .map((item) => item.rule);
}

/**
 * Rules for one workflow stage. A rule whose `when` names a key the caller supplied applies only
 * on a match; a key the caller left unset keeps the rule, flagged as conditional, so nothing that
 * might apply is silently dropped. Guide entries are reference knowledge: they stay out of the
 * packet unless asked for (`includeGuide` or `tier: "guide"`), and `search` always reaches them.
 */
export function packetForStage(dataset, stage, context = {}) {
  if (!STAGES.includes(stage)) throw new Error(`Unknown stage: ${stage}. Use one of ${STAGES.join(", ")}`);
  const selected = [];
  for (const rule of dataset.rules) {
    if (!rule.stages.includes(stage)) continue;
    if (context.tier ? rule.tier !== context.tier : rule.tier === "guide" && !context.includeGuide) continue;
    const conditions = [];
    let excluded = false;
    for (const [key, values] of Object.entries(rule.when ?? {})) {
      if (context[key] == null) conditions.push(`${key}=${values.join("|")}`);
      else if (!values.includes(context[key])) excluded = true;
    }
    if (!excluded) selected.push({ rule, conditions });
  }
  selected.sort(
    (a, b) =>
      TIERS.indexOf(a.rule.tier) - TIERS.indexOf(b.rule.tier) ||
      a.rule.tags[0].localeCompare(b.rule.tags[0]) ||
      a.rule.id.localeCompare(b.rule.id),
  );
  return { stage, context, layers: dataset.layers ?? ["core"], items: selected };
}

const TIER_TITLES = {
  hard: "Hard: never break",
  taste: "Owner taste: apply by default",
  default: "Defaults: deviate only with a stated reason",
  lint: "Lint: tools check these; fix before audit",
  guide: "Guide: reference knowledge",
};

function formatRuleLine(rule, conditions = [], { examples = true } = {}) {
  const severity = rule.severity ? ` [${rule.severity}]` : "";
  const when = conditions.length > 0 ? ` _(khi ${conditions.join(", ")})_` : "";
  const lines = [`- \`${rule.id}\`${severity}${when}: ${rule.rule}`];
  if (examples) {
    for (const good of rule.good ?? []) lines.push(`  - Nên: ${good}`);
    for (const bad of rule.bad ?? []) lines.push(`  - Tránh: ${bad}`);
  }
  return lines.join("\n");
}

export function formatPacket(packet, { examples = true } = {}) {
  const context = Object.entries(packet.context)
    .filter(([, value]) => value != null)
    .map(([key, value]) => `${key}=${value}`)
    .join(", ");
  const lines = [`## Editorial rules: ${packet.stage}${context ? ` (${context})` : ""}`, `Layers: ${(packet.layers ?? ["core"]).join(" + ")}`];
  for (const tier of TIERS) {
    const group = packet.items.filter((item) => item.rule.tier === tier);
    if (group.length === 0) continue;
    lines.push("", `### ${TIER_TITLES[tier]}`);
    for (const { rule, conditions } of group) lines.push(formatRuleLine(rule, conditions, { examples }));
  }
  if (packet.items.length === 0) lines.push("", "(no rules for this stage)");
  return `${lines.join("\n")}\n`;
}

export function formatRules(rules, { examples = false } = {}) {
  if (rules.length === 0) return "No matching rules.\n";
  return `${rules
    .map((rule) => {
      const head = `${rule.id}  [${rule.tier}${rule.severity ? `/${rule.severity}` : ""}]  stages: ${rule.stages.join(",")}  tags: ${rule.tags.join(",")}`;
      const when = rule.when ? `\n  when: ${JSON.stringify(rule.when)}` : "";
      const body = `\n  ${rule.rule}`;
      const why = rule.why ? `\n  why: ${rule.why}` : "";
      const check = rule.check ? `\n  check: ${rule.check}` : "";
      const ex = examples
        ? [...(rule.good ?? []).map((g) => `\n  nên: ${g}`), ...(rule.bad ?? []).map((b) => `\n  tránh: ${b}`)].join("")
        : "";
      const source = examples ? `\n  source: ${rule.source}` : "";
      return `${head}${when}${body}${why}${check}${ex}${source}`;
    })
    .join("\n\n")}\n`;
}

export function tagCounts(dataset) {
  const counts = new Map();
  for (const rule of dataset.rules) for (const tag of rule.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

export function addRule(dataset, input) {
  const rule = {
    id: input.id?.trim(),
    stages: input.stages ?? [],
    tier: input.tier,
    severity: input.severity ?? null,
    tags: input.tags ?? [],
    ...(input.when && Object.keys(input.when).length > 0 ? { when: input.when } : {}),
    rule: input.rule?.trim(),
    ...(input.why ? { why: input.why } : {}),
    ...(input.check ? { check: input.check } : {}),
    ...(input.good?.length ? { good: input.good } : {}),
    ...(input.bad?.length ? { bad: input.bad } : {}),
    source: input.source,
  };
  if (dataset.rules.some((existing) => existing.id === rule.id)) throw new Error(`Rule id already exists: ${rule.id}`);
  const next = { ...dataset, rules: [...dataset.rules, rule], updated: new Date().toISOString().slice(0, 10) };
  const errors = validateRules(next);
  if (errors.length > 0) throw new Error(`Invalid rule:\n- ${errors.join("\n- ")}`);
  dataset.rules.push(rule);
  dataset.updated = next.updated;
  return rule;
}
