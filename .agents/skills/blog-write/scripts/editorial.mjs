#!/usr/bin/env node

import fs from "node:fs";

import {
  SEARCH_EVAL_FILE,
  STAGES,
  TIERS,
  SEVERITIES,
  WHEN_KEYS,
  addRule,
  evalSearch,
  formatPacket,
  formatRules,
  loadCoreRules,
  loadRules,
  loadSearchEval,
  loadSiteOverlay,
  packetForStage,
  saveCoreRules,
  saveSiteOverlay,
  searchRules,
  tagCounts,
  validateOverlay,
} from "./lib/editorial-rules.mjs";
import { SITE_DIR, findSitePack, sitePath } from "./lib/site-pack.mjs";

function usage() {
  return `Usage (run from the site repository; $BW is the blog-write skill directory):
  node $BW/scripts/editorial.mjs packet <stage> [--funnel TOFU|MOFU|BOFU] [--format la-gi|so-sanh|...] [--risk YMYL]
                                    [--first-hand co|khong] [--route <visual route>] [--tier <tier>] [--guide] [--no-examples] [--json]
  node $BW/scripts/editorial.mjs search <query...> | --file <path|-> [--stage <stage>] [--tag <tag>] [--tier <tier>] [--limit N] [--json]
                                    (BM25, diacritic-insensitive; --file uses the file, or stdin for -, as the query: pass a draft and each
                                     sentence is scored so one rule is not drowned)
  node $BW/scripts/editorial.mjs eval-search [<cases.jsonl>]   (Hit@3 for positives, pass rate for negatives; data/search-eval.jsonl)
  node $BW/scripts/editorial.mjs show <id...> [--json]
  node $BW/scripts/editorial.mjs list [--stage <stage>] [--tag <tag>] [--tier <tier>] [--json]
  node $BW/scripts/editorial.mjs tags
  node $BW/scripts/editorial.mjs add --id <id> --stage <stage> --tier <tier> --tag <tag> --rule <text> --source <text>
                                 [--severity ${SEVERITIES.join("|")}] [--why <text>] [--check <text>]
                                 [--good <text>] [--bad <text>] [--when key=value] [--core]
                                 (--stage/--tag/--good/--bad/--when repeat; writes the site layer unless --core)
  node $BW/scripts/editorial.mjs validate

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
  "--route": "route", "--limit": "limit", "--file": "file",
};

function parseArgs(argv) {
  const args = { command: argv[0] ?? null, positionals: [], json: false, examples: true, stages: [], tags: [], good: [], bad: [], when: [] };
  for (let i = 1; i < argv.length; i += 1) {
    const flag = argv[i];
    if (flag === "--json") args.json = true;
    else if (flag === "--no-examples") args.examples = false;
    else if (flag === "--guide") args.includeGuide = true;
    else if (flag === "--core") args.core = true;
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
  const site = overlay ? `, site ${overlay.rules.length} rules + ${overlay.disable.length} disabled` : packDir ? ", site layer empty" : ", no site pack";
  process.stdout.write(`OK: core ${core.rules.length} rules${site}\n`);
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
    let query = args.positionals.join(" ");
    if (args.file !== undefined) {
      try {
        query = `${query} ${fs.readFileSync(args.file === "-" ? 0 : args.file, "utf8")}`.trim();
      } catch (error) {
        fail(`Cannot read --file ${args.file}: ${error.message}`);
      }
    }
    if (!query) fail("search needs a query or --file <path|->");
    const limit = Number(args.limit ?? 10);
    const hits = searchRules(dataset, query, filters).slice(0, limit);
    // The label keeps writing guidance apart from knowledge evidence (`KIẾN THỨC (bằng chứng)` from kb:search).
    print(hits, args.json, `LUẬT VIẾT (hướng dẫn sửa)\n\n${formatRules(hits, { examples: true })}`);
    break;
  }
  case "eval-search": {
    const report = evalSearch(dataset, loadSearchEval(args.positionals[0] ?? SEARCH_EVAL_FILE));
    const { positives, negatives } = report;
    const hit = positives.filter((r) => r.pass).length;
    const ok = negatives.filter((r) => r.pass).length;
    const lines = [
      `Hit@3 positives: ${hit}/${positives.length} (${((100 * hit) / positives.length).toFixed(1)}%)`,
      `Negatives passed: ${ok}/${negatives.length} (${((100 * ok) / negatives.length).toFixed(1)}%)`,
    ];
    for (const r of report.results.filter((x) => !x.pass || x.unknown.length > 0)) {
      const want = r.positive ? `expect ${r.expect.join(" | ")}` : r.reject ? `reject ${r.reject.join(" | ")}` : "expect no results";
      lines.push(`${r.pass ? "WARN" : r.positive ? "MISS" : "FAIL"} ${r.id}: ${want}${r.unknown.length ? ` (unknown ids: ${r.unknown.join(", ")})` : ""}`, `  top3: ${r.hits.join(", ") || "(none)"}`);
    }
    print(report, args.json, `${lines.join("\n")}\n`);
    // Positive misses are the metric being reported; only a broken case set or a failed negative
    // (a rule surfacing where it must not) fails the command.
    if (ok < negatives.length || report.results.some((x) => x.unknown.length)) process.exitCode = 1;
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
