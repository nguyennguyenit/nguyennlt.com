#!/usr/bin/env node

import { fileURLToPath } from "node:url";
import {
  STAGES,
  TIERS,
  SEVERITIES,
  WHEN_KEYS,
  addRule,
  formatPacket,
  formatRules,
  loadCoreRules,
  loadRules,
  loadSiteOverlay,
  packetForStage,
  saveCoreRules,
  saveSiteOverlay,
  searchRules,
  tagCounts,
  validateOverlay,
} from "./lib/editorial-rules.mjs";
import { KEYWORD_COMPONENTS, SITE_DIR, findSitePack, missingComponents, sitePath } from "./lib/site-pack.mjs";

/** Quoted so the printed commands stay copyable when the install path has spaces. */
const SELF = `"${fileURLToPath(import.meta.url)}"`;

function usage() {
  return `Usage (run from the site repository):
  node ${SELF} packet <stage> [--funnel TOFU|MOFU|BOFU] [--format la-gi|so-sanh|...] [--risk YMYL]
                                    [--first-hand co|khong] [--route <visual route>] [--tier <tier>] [--guide] [--no-examples] [--json]
  node ${SELF} search <query...> [--stage <stage>] [--tag <tag>] [--tier <tier>] [--limit N] [--json]
  node ${SELF} show <id...> [--json]
  node ${SELF} list [--stage <stage>] [--tag <tag>] [--tier <tier>] [--json]
  node ${SELF} tags
  node ${SELF} add --id <id> --stage <stage> --tier <tier> --tag <tag> --rule <text> --source <text>
                                 [--severity ${SEVERITIES.join("|")}] [--why <text>] [--check <text>]
                                 [--good <text>] [--bad <text>] [--when key=value] [--core]
                                 (--stage/--tag/--good/--bad/--when repeat; writes the site layer unless --core)
  node ${SELF} validate

Stages: ${STAGES.join(", ")}
Tiers:  ${TIERS.join(", ")}
When:   ${Object.entries(WHEN_KEYS).map(([k, v]) => `${k}=${v.join("|")}`).join("; ")}

Rules = core (inside the skill) + the site layer (${SITE_DIR}/rules.json). Grow the data, not the skills.
`;
}

function fail(message) {
  process.stderr.write(`${message}\n`);
  process.exit(1);
}

const REPEATABLE = { "--stage": "stages", "--tag": "tags", "--good": "good", "--bad": "bad", "--when": "when" };
const SINGLE = {
  "--id": "id", "--tier": "tier", "--severity": "severity", "--rule": "rule", "--why": "why", "--check": "check",
  "--source": "source", "--funnel": "funnel", "--format": "format", "--risk": "risk", "--first-hand": "firstHand",
  "--route": "route", "--limit": "limit",
};

function parseArgs(argv) {
  const args = { command: argv[0] ?? null, positionals: [], json: false, examples: true, stages: [], tags: [], good: [], bad: [], when: [] };
  for (let i = 1; i < argv.length; i += 1) {
    const flag = argv[i];
    if (flag === "--json") args.json = true;
    else if (flag === "--no-examples") args.examples = false;
    else if (flag === "--guide") args.includeGuide = true;
    else if (flag === "--core") {
      if (process.env.SEOKIT_DEV !== "1") fail("--core chỉ dùng khi phát triển bộ skill (SEOKIT_DEV=1). Trong gói đã cài, hãy ghi vào lớp site (.editorial/), bỏ cờ --core.");
      args.core = true;
    }
    else if (flag === "-h" || flag === "--help") args.command = "help";
    else if (flag in REPEATABLE || flag in SINGLE) {
      const value = argv[i + 1];
      if (value === undefined || value.startsWith("--")) fail(`${flag} needs a value`);
      if (flag in REPEATABLE) args[REPEATABLE[flag]].push(value);
      else args[SINGLE[flag]] = value;
      i += 1;
    } else if (flag.startsWith("--")) fail(`Unknown option: ${flag}\n\n${usage()}`);
    else args.positionals.push(flag);
  }
  return args;
}

function print(data, json, text) {
  process.stdout.write(json ? `${JSON.stringify(data, null, 2)}\n` : text);
}

function parseWhen(pairs) {
  const when = {};
  for (const pair of pairs) {
    const [key, value] = pair.split("=");
    if (!key || !value) fail(`--when expects key=value, got ${pair}`);
    (when[key] ??= []).push(value);
  }
  return when;
}

const args = parseArgs(process.argv.slice(2));

if (!args.command || args.command === "help") {
  process.stdout.write(usage());
  process.exit(args.command ? 0 : 1);
}

const packDir = findSitePack();

if (args.command === "validate") {
  let core;
  try {
    core = loadCoreRules();
  } catch (error) {
    fail(error.message);
  }
  const overlay = loadSiteOverlay(packDir);
  if (overlay) {
    const errors = validateOverlay(overlay, core);
    if (errors.length > 0) fail(`Invalid site editorial rules:\n- ${errors.join("\n- ")}`);
  }
  if (!packDir) {
    process.stdout.write(`OK: core ${core.rules.length} rules, no site pack\n`);
    process.exit(0);
  }
  const lines = [`OK: core ${core.rules.length} rules, site ${overlay ? overlay.rules.length : 0} rules`];
  const missing = missingComponents(packDir);
  const optional = new Set(KEYWORD_COMPONENTS.filter((c) => c.optional).map((c) => c.name));
  const required = missing.filter((name) => !optional.has(name));
  const unset = missing.filter((name) => optional.has(name));
  if (required.length > 0) lines.push(`Thiếu: ${required.join(", ")}`);
  if (unset.length > 0) lines.push(`Tuỳ chọn chưa thiết lập: ${unset.join(", ")}`);
  process.stdout.write(`${lines.join("\n")}\n`);
  process.exit(0);
}

let dataset;
try {
  dataset = loadRules({ packDir });
} catch (error) {
  fail(error.message);
}
const filters = { stage: args.stages[0], tag: args.tags[0], tier: args.tier };

switch (args.command) {
  case "packet": {
    const stage = args.positionals[0] ?? args.stages[0];
    if (!stage) fail(`packet needs a stage: ${STAGES.join(", ")}`);
    const context = { funnel: args.funnel, format: args.format, risk: args.risk, firstHand: args.firstHand, route: args.route, tier: args.tier, includeGuide: args.includeGuide };
    let packet;
    try {
      packet = packetForStage(dataset, stage, context);
      if (!packDir && stage !== "setup") {
        process.stderr.write(`No ${SITE_DIR}/ site pack found above ${process.cwd()}: run the setup stage before writing.\n`);
      }
    } catch (error) {
      fail(error.message);
    }
    print(packet, args.json, formatPacket(packet, { examples: args.examples }));
    break;
  }
  case "search": {
    const query = args.positionals.join(" ");
    if (!query) fail("search needs a query");
    const limit = Number(args.limit ?? 10);
    const hits = searchRules(dataset, query, filters).slice(0, limit);
    print(hits, args.json, formatRules(hits, { examples: true }));
    break;
  }
  case "show": {
    if (args.positionals.length === 0) fail("show needs at least one id");
    const found = args.positionals.map((id) => dataset.rules.find((rule) => rule.id === id) ?? fail(`No rule: ${id}`));
    print(found, args.json, formatRules(found, { examples: true }));
    break;
  }
  case "list": {
    const rules = dataset.rules.filter(
      (rule) =>
        (!filters.stage || rule.stages.includes(filters.stage)) &&
        (!filters.tag || rule.tags.includes(filters.tag)) &&
        (!filters.tier || rule.tier === filters.tier),
    );
    print(rules, args.json, formatRules(rules));
    break;
  }
  case "tags": {
    const counts = tagCounts(dataset);
    print(Object.fromEntries(counts), args.json, `${counts.map(([tag, n]) => `${tag} ${n}`).join("\n")}\n`);
    break;
  }
  case "add": {
    const input = {
      id: args.id, stages: args.stages, tier: args.tier, severity: args.severity, tags: args.tags,
      when: parseWhen(args.when), rule: args.rule, why: args.why, check: args.check,
      good: args.good, bad: args.bad, source: args.source,
    };
    let rule;
    try {
      if (dataset.rules.some((existing) => existing.id === input.id?.trim())) fail(`Rule id already exists (core or site layer): ${input.id}`);
      if (args.core) {
        const core = loadCoreRules();
        rule = addRule(core, input);
        saveCoreRules(core);
      } else {
        if (!packDir) fail(`No ${SITE_DIR}/ site pack: run the setup stage first, or pass --core to grow the shared rules.`);
        const overlay = loadSiteOverlay(packDir) ?? { version: 1, updated: null, rules: [], disable: [] };
        rule = addRule(overlay, input);
        saveSiteOverlay(overlay, packDir);
      }
    } catch (error) {
      fail(error.message);
    }
    const where = args.core ? "core" : sitePath(packDir, "rules");
    print(rule, args.json, `Added ${rule.id} [${rule.tier}] to ${where}: ${rule.rule}\n`);
    break;
  }
  default:
    fail(`Unknown command: ${args.command}\n\n${usage()}`);
}
