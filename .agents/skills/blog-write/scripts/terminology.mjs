#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  BUCKETS,
  DOMAINS,
  addTerm,
  checkArticle,
  formatPacket,
  formatSearch,
  loadCoreLexicon,
  loadLexicon,
  loadSiteLexicon,
  packetForTerms,
  saveLexicon,
  searchTerms,
  CORE_LEXICON_FILE,
} from "./lib/editorial-terminology.mjs";
import { SITE_DIR, findSitePack, sitePath } from "./lib/site-pack.mjs";

function fail(message) {
  process.stderr.write(`${message}\n`);
  process.exit(1);
}

/** Quoted so the printed commands stay copyable when the install path has spaces. */
const SELF = `"${fileURLToPath(import.meta.url)}"`;

function usage() {
  return `Usage (run from the site repository):
  node ${SELF} search <query> [--domain ${DOMAINS.join("|")}|<site domain>] [--json]
  node ${SELF} packet [--domain ...] [--json] [term ...]
  node ${SELF} check <article.md> [--json]
  node ${SELF} add --id <id> --bucket <bucket> --working-term <term> [options] [--core]
  node ${SELF} validate

Terms = core lexicon (inside the skill) + site terms (${SITE_DIR}/terminology.json). add writes the site layer unless --core.

Look up decided terms. Do not grow word lists inside skills.

add options:
  --english <form>          (repeatable)
  --vietnamese <form>       (repeatable)
  --false-friend <form>     (repeatable)
  --gloss <text>
  --expansion <English full form>
  --first-use <text>
  --beginner-clause <text>
  --domain ${DOMAINS.join("|")}  (repeatable)
  --notes <text>
`;
}

function parseArgs(argv) {
  const args = {
    command: null,
    positionals: [],
    domain: null,
    json: false,
    id: null,
    bucket: null,
    workingTerm: null,
    english: [],
    vietnamese: [],
    falseFriends: [],
    gloss: null,
    expansion: null,
    firstUse: null,
    beginnerClause: null,
    domains: [],
    notes: null,
  };

  for (let index = 0; index < argv.length; index += 1) {
    const value = argv[index];
    const next = argv[index + 1];
    const take = () => {
      if (!next || next.startsWith("--")) fail(`${value} requires a value`);
      index += 1;
      return next;
    };

    if (!args.command && !value.startsWith("--")) {
      args.command = value;
    } else if (value === "--json") {
      args.json = true;
    } else if (value === "--core") {
      if (process.env.SEOKIT_DEV !== "1") fail("--core chỉ dùng khi phát triển bộ skill (SEOKIT_DEV=1). Trong gói đã cài, hãy ghi vào lớp site (.editorial/), bỏ cờ --core.");
      args.core = true;
    } else if (value === "--domain") {
      const domain = take();
      args.domain = domain;
      args.domains.push(domain);
    } else if (value === "--id") {
      args.id = take();
    } else if (value === "--bucket") {
      args.bucket = take();
    } else if (value === "--working-term") {
      args.workingTerm = take();
    } else if (value === "--english") {
      args.english.push(take());
    } else if (value === "--vietnamese") {
      args.vietnamese.push(take());
    } else if (value === "--false-friend") {
      args.falseFriends.push(take());
    } else if (value === "--gloss") {
      args.gloss = take();
    } else if (value === "--expansion") {
      args.expansion = take();
    } else if (value === "--first-use") {
      args.firstUse = take();
    } else if (value === "--beginner-clause") {
      args.beginnerClause = take();
    } else if (value === "--notes") {
      args.notes = take();
    } else if (value.startsWith("--")) {
      fail(`Unknown flag: ${value}`);
    } else {
      args.positionals.push(value);
    }
  }

  return args;
}

function print(data, asJson, text) {
  process.stdout.write(asJson ? `${JSON.stringify(data, null, 2)}\n` : text);
}

function formatCheck(result) {
  const lines = ["## Lexicon hits in article", ""];
  if (result.hits.length === 0) lines.push("- (none)");
  else {
    for (const term of result.hits) {
      const extra = term.expansion
        ? ` first use: ${term.firstUse ?? `${term.workingTerm} (${term.expansion})`}`
        : term.bucket === "keep-english-gloss-once"
          ? ` first use: ${term.firstUse}`
          : term.falseFriends.length > 0
            ? ` do not use: ${term.falseFriends.join(", ")}`
            : "";
      lines.push(`- ${term.workingTerm} [${term.bucket}]${extra}`);
    }
  }

  lines.push("", "## False-friend glosses", "");
  if (result.falseFriendGlosses.length === 0) lines.push("- (none)");
  else {
    for (const item of result.falseFriendGlosses) {
      lines.push(`- ${item.label}: ${item.excerpt}`);
    }
  }

  lines.push("", "## Missing English expansions", "");
  if (!result.missingExpansions || result.missingExpansions.length === 0) {
    lines.push("- (none)");
  } else {
    for (const item of result.missingExpansions) {
      lines.push(`- ${item.workingTerm}: write ${item.firstUse} once, then only ${item.workingTerm}`);
    }
  }

  return `${lines.join("\n")}\n`;
}

const args = parseArgs(process.argv.slice(2));
if (!args.command || args.command === "help" || args.command === "-h" || args.command === "--help") {
  process.stdout.write(usage());
  process.exit(args.command ? 0 : 1);
}

const packDir = findSitePack();

if (args.command === "validate") {
  try {
    const core = loadCoreLexicon();
    const site = loadSiteLexicon(packDir);
    process.stdout.write(`OK core ${core.terms.length} terms${site ? `, site ${site.terms.length} terms` : ""}\n`);
  } catch (error) {
    fail(error.message);
  }
  process.exit(0);
}

const lexicon = loadLexicon({ packDir });

if (args.command === "search") {
  const query = args.positionals.join(" ").trim();
  if (!query) fail(usage());
  const terms = searchTerms(lexicon, query, { domain: args.domain });
  print(terms, args.json, formatSearch(terms));
} else if (args.command === "packet") {
  const queries = args.positionals;
  if (queries.length === 0) fail("packet needs at least one term to look up");
  const result = packetForTerms(lexicon, queries, { domain: args.domain });
  print(result, args.json, formatPacket(result));
} else if (args.command === "check") {
  const file = args.positionals[0];
  if (!file) fail("check needs an article path");
  const markdown = fs.readFileSync(path.resolve(file), "utf8");
  const result = checkArticle(lexicon, markdown);
  print(result, args.json, formatCheck(result));
} else if (args.command === "add") {
  if (!args.id || !args.bucket || !args.workingTerm) {
    fail("add requires --id, --bucket, and --working-term");
  }
  if (!BUCKETS.includes(args.bucket)) fail(`bucket must be one of ${BUCKETS.join(", ")}`);
  const domains = args.domains.length > 0 ? args.domains : args.domain ? [args.domain] : [];
  const english =
    args.english.length > 0
      ? args.english
      : args.bucket.startsWith("keep-english")
        ? [args.workingTerm]
        : [];
  const vietnamese =
    args.vietnamese.length > 0
      ? args.vietnamese
      : args.bucket === "vietnamese-working"
        ? [args.workingTerm]
        : [];
  if (lexicon.terms.some((existing) => existing.id === args.id)) fail(`Term id already exists: ${args.id}`);
  if (!args.core && !packDir) fail(`No ${SITE_DIR}/ site pack: run the setup stage first, or pass --core to grow the shared lexicon.`);
  const target = args.core
    ? loadCoreLexicon()
    : (loadSiteLexicon(packDir) ?? { version: 1, updated: null, terms: [] });
  const term = addTerm(target, {
    id: args.id,
    bucket: args.bucket,
    domains,
    workingTerm: args.workingTerm,
    english,
    vietnamese,
    falseFriends: args.falseFriends,
    gloss: args.gloss,
    expansion: args.expansion,
    firstUse: args.firstUse,
    beginnerClause: args.beginnerClause,
    notes: args.notes,
  });
  const file = args.core ? CORE_LEXICON_FILE : sitePath(packDir, "terminology");
  saveLexicon(target, file);
  print(term, args.json, `Added ${term.id} [${term.bucket}] to ${file}: ${term.workingTerm}\n`);
} else {
  fail(usage());
}
