import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { findSitePack, sitePath } from "./site-pack.mjs";

const EDITORIAL_CLI = `"${path.join(path.dirname(fileURLToPath(import.meta.url)), "../editorial.mjs")}"`;

/** Core Vietnamese lexicon ships inside the skill; a site adds or overrides terms in `.editorial/terminology.json`. */
export const CORE_LEXICON_FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../data/terminology.json");
export const BUCKETS = [
  "keep-english",
  "keep-english-gloss-once",
  "vietnamese-working",
];
/** Domains the core lexicon uses; a site may tag its own terms with its own domain names. */
export const DOMAINS = ["AI", "SEO", "DigitalMarketing"];
const DOMAIN_PATTERN = /^[A-Za-z][A-Za-z0-9-]*$/;

export function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function readLexicon(file) {
  const lexicon = JSON.parse(fs.readFileSync(file, "utf8"));
  const errors = validateLexicon(lexicon);
  if (errors.length > 0) {
    throw new Error(`Invalid terminology lexicon (${file}):\n- ${errors.join("\n- ")}`);
  }
  return lexicon;
}

export function loadCoreLexicon(file = CORE_LEXICON_FILE) {
  return readLexicon(file);
}

export function loadSiteLexicon(packDir = findSitePack()) {
  if (!packDir) return null;
  const file = sitePath(packDir, "terminology");
  return fs.existsSync(file) ? readLexicon(file) : null;
}

/** Terms as a run sees them: core, with site terms added or replacing core terms by id. */
export function loadLexicon({ packDir = findSitePack() } = {}) {
  const core = loadCoreLexicon();
  const site = loadSiteLexicon(packDir);
  if (!site) return core;
  const byId = new Map(core.terms.map((term) => [term.id, term]));
  for (const term of site.terms) byId.set(term.id, term);
  return { version: core.version, updated: site.updated ?? core.updated, terms: [...byId.values()] };
}

export function saveLexicon(lexicon, file) {
  const errors = validateLexicon(lexicon);
  if (errors.length > 0) {
    throw new Error(`Invalid terminology lexicon:\n- ${errors.join("\n- ")}`);
  }
  const ordered = {
    version: lexicon.version,
    updated: lexicon.updated,
    terms: [...lexicon.terms].sort((a, b) => a.id.localeCompare(b.id)),
  };
  fs.writeFileSync(file, `${JSON.stringify(ordered, null, 2)}\n`);
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isStringArray(value) {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

export function validateLexicon(lexicon) {
  const errors = [];
  if (!lexicon || typeof lexicon !== "object") return ["lexicon must be an object"];
  if (lexicon.version !== 1) errors.push("version must be 1");
  if (!Array.isArray(lexicon.terms)) {
    errors.push("terms must be an array");
    return errors;
  }

  const ids = new Set();
  for (const [index, term] of lexicon.terms.entries()) {
    const prefix = `terms[${index}]`;
    if (!term || typeof term !== "object") {
      errors.push(`${prefix} must be an object`);
      continue;
    }
    if (!isNonEmptyString(term.id)) errors.push(`${prefix}.id is required`);
    else if (ids.has(term.id)) errors.push(`duplicate id: ${term.id}`);
    else ids.add(term.id);

    if (!BUCKETS.includes(term.bucket)) {
      errors.push(`${prefix}.bucket must be one of ${BUCKETS.join(", ")}`);
    }
    if (!Array.isArray(term.domains) || term.domains.some((domain) => typeof domain !== "string" || !DOMAIN_PATTERN.test(domain))) {
      errors.push(`${prefix}.domains must be an array of domain names (for example ${DOMAINS.join(", ")})`);
    }
    if (!isNonEmptyString(term.workingTerm)) errors.push(`${prefix}.workingTerm is required`);
    if (!isStringArray(term.english)) errors.push(`${prefix}.english must be a string array`);
    if (!isStringArray(term.vietnamese)) errors.push(`${prefix}.vietnamese must be a string array`);
    if (!isStringArray(term.falseFriends)) errors.push(`${prefix}.falseFriends must be a string array`);
    if (term.gloss != null && typeof term.gloss !== "string") {
      errors.push(`${prefix}.gloss must be a string or null`);
    }
    if (term.firstUse != null && typeof term.firstUse !== "string") {
      errors.push(`${prefix}.firstUse must be a string or null`);
    }
    if (term.beginnerClause != null && typeof term.beginnerClause !== "string") {
      errors.push(`${prefix}.beginnerClause must be a string or null`);
    }
    if (term.notes != null && typeof term.notes !== "string") {
      errors.push(`${prefix}.notes must be a string or null`);
    }
    if (term.expansion != null && typeof term.expansion !== "string") {
      errors.push(`${prefix}.expansion must be a string or null`);
    }
    if (isNonEmptyString(term.expansion) && !isNonEmptyString(term.firstUse)) {
      errors.push(`${prefix} terms with expansion need firstUse`);
    }
    if (term.bucket === "keep-english-gloss-once" && !isNonEmptyString(term.gloss)) {
      errors.push(`${prefix} gloss-once terms need a Vietnamese gloss`);
    }
    if (term.bucket === "keep-english" && (term.english?.length ?? 0) === 0) {
      errors.push(`${prefix} keep-english terms need at least one english form`);
    }
    if (term.bucket === "vietnamese-working" && (term.vietnamese?.length ?? 0) === 0) {
      errors.push(`${prefix} vietnamese-working terms need at least one vietnamese form`);
    }
  }

  return errors;
}

function normalize(value) {
  return String(value).trim().toLocaleLowerCase("vi");
}

function haystack(term) {
  return [
    term.id,
    term.workingTerm,
    term.gloss,
    term.expansion,
    term.firstUse,
    term.notes,
    ...(term.english ?? []),
    ...(term.vietnamese ?? []),
    ...(term.falseFriends ?? []),
  ]
    .filter(Boolean)
    .map(normalize)
    .join("\n");
}

export function searchTerms(lexicon, query, { domain } = {}) {
  const needle = normalize(query);
  if (!needle) return [];

  return lexicon.terms
    .filter((term) => !domain || term.domains.includes(domain))
    .map((term) => {
      const fields = {
        id: normalize(term.id),
        workingTerm: normalize(term.workingTerm),
        english: (term.english ?? []).map(normalize),
        vietnamese: (term.vietnamese ?? []).map(normalize),
        falseFriends: (term.falseFriends ?? []).map(normalize),
        gloss: normalize(term.gloss ?? ""),
      };
      let score = 0;
      if (fields.id === needle || fields.workingTerm === needle) score = 100;
      else if (fields.english.includes(needle) || fields.vietnamese.includes(needle)) score = 95;
      else if (fields.falseFriends.includes(needle)) score = 90;
      else if (fields.gloss === needle) score = 85;
      else if (
        fields.workingTerm.startsWith(needle) ||
        fields.english.some((item) => item.startsWith(needle)) ||
        fields.vietnamese.some((item) => item.startsWith(needle))
      ) {
        score = 70;
      } else if (haystack(term).includes(needle)) score = 40;
      return { term, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.term.id.localeCompare(b.term.id))
    .map((item) => item.term);
}

function lookupOne(lexicon, query, { domain } = {}) {
  const exact = normalize(query);
  const ranked = searchTerms(lexicon, query, { domain });
  return (
    ranked.find((term) => {
      const forms = [term.id, term.workingTerm, ...(term.english ?? []), ...(term.vietnamese ?? [])].map(
        normalize,
      );
      return forms.includes(exact);
    }) ??
    ranked[0] ??
    null
  );
}

export function packetForTerms(lexicon, queries, { domain } = {}) {
  const matched = [];
  const unmatched = [];
  const seen = new Set();

  for (const query of queries) {
    const term = lookupOne(lexicon, query, { domain });
    if (!term) {
      unmatched.push(query);
      continue;
    }
    if (seen.has(term.id)) continue;
    seen.add(term.id);
    matched.push(term);
  }

  return { matched, unmatched };
}

export function wordPattern(value) {
  return new RegExp(`(?<![\\p{L}\\p{N}])${escapeRegExp(value)}(?![\\p{L}\\p{N}])`, "giu");
}

export function falseFriendGlossMatchers(lexicon) {
  const matchers = [];
  for (const term of lexicon.terms) {
    const englishForms = term.english?.length ? term.english : [term.workingTerm];
    for (const english of englishForms) {
      const plural = /^[A-Za-z]+$/.test(english) ? "(?:s)?" : "";
      for (const friend of term.falseFriends ?? []) {
        matchers.push({
          id: term.id,
          label: `${english} (${friend})`,
          pattern: new RegExp(
            `\\b${escapeRegExp(english)}${plural}\\s*\\(\\s*${escapeRegExp(friend)}`,
            "gi",
          ),
        });
      }
    }
  }
  return matchers;
}

function stripArticleBody(markdown) {
  return markdown
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "")
    .replace(/^(```|~~~)[^\n]*\n[\s\S]*?^\1\s*$/gm, "");
}

export function checkArticle(lexicon, markdown) {
  const body = stripArticleBody(markdown);
  const hits = lexicon.terms.filter((term) => {
    const forms = [term.workingTerm, ...(term.english ?? [])].filter(Boolean);
    return forms.some((form) => wordPattern(form).test(body));
  });

  const falseFriendGlosses = [];
  for (const matcher of falseFriendGlossMatchers(lexicon)) {
    for (const match of body.matchAll(matcher.pattern)) {
      falseFriendGlosses.push({
        id: matcher.id,
        label: matcher.label,
        index: match.index,
        excerpt: excerptAround(body, match.index),
      });
    }
  }

  const missingExpansions = hits
    .filter((term) => isNonEmptyString(term.expansion))
    .filter((term) => !hasEnglishExpansion(body, term))
    .map((term) => ({
      id: term.id,
      workingTerm: term.workingTerm,
      expansion: term.expansion,
      firstUse: term.firstUse ?? `${term.workingTerm} (${term.expansion})`,
    }));

  return { hits, falseFriendGlosses, missingExpansions };
}

export function hasEnglishExpansion(body, term) {
  if (!isNonEmptyString(term.expansion)) return true;
  const lower = body.toLocaleLowerCase("vi");
  const shortThenLong = `${term.workingTerm} (${term.expansion})`.toLocaleLowerCase("vi");
  const longThenShort = `${term.expansion} (${term.workingTerm})`.toLocaleLowerCase("vi");
  if (lower.includes(shortThenLong) || lower.includes(longThenShort)) return true;
  if (isNonEmptyString(term.firstUse) && lower.includes(term.firstUse.toLocaleLowerCase("vi"))) {
    return true;
  }
  return false;
}

export function excerptAround(text, index, radius = 42) {
  const start = Math.max(0, index - radius);
  const end = Math.min(text.length, index + radius);
  return text.slice(start, end).replace(/\s+/g, " ").trim();
}

export function formatPacket({ matched, unmatched }) {
  const groups = {
    "keep-english": [],
    "keep-english-gloss-once": [],
    "vietnamese-working": [],
  };
  for (const term of matched) groups[term.bucket].push(term);

  const lines = ["## Terminology map (core lexicon + site terms)", ""];

  lines.push("Keep English (do not translate):");
  if (groups["keep-english"].length === 0) lines.push("- (none)");
  else {
    for (const term of groups["keep-english"]) {
      const banned = term.falseFriends.length > 0 ? ` Do not write ${term.falseFriends.join(", ")}.` : "";
      const beginner = term.beginnerClause ? ` Beginner: ${term.workingTerm}, ${term.beginnerClause}` : "";
      const expand = term.expansion
        ? ` First use: ${term.firstUse ?? `${term.workingTerm} (${term.expansion})`}. Then only ${term.workingTerm}.`
        : "";
      lines.push(`- ${term.workingTerm}.${expand}${banned}${beginner}`);
    }
  }

  lines.push("", "Keep English, gloss once:");
  if (groups["keep-english-gloss-once"].length === 0) lines.push("- (none)");
  else {
    for (const term of groups["keep-english-gloss-once"]) {
      lines.push(`- ${term.firstUse ?? `${term.workingTerm} (${term.gloss})`}. Then only ${term.workingTerm}.`);
    }
  }

  lines.push("", "Vietnamese working term:");
  if (groups["vietnamese-working"].length === 0) lines.push("- (none)");
  else {
    for (const term of groups["vietnamese-working"]) {
      const extra = term.english?.[0] ? ` (${term.english[0]})` : "";
      lines.push(
        `- ${term.firstUse ?? `${term.workingTerm}${extra}`}. Then only ${term.workingTerm}.`,
      );
    }
  }

  lines.push("", `Unmatched (classify with \`node ${EDITORIAL_CLI} search terminology bucket\`, then add to the lexicon):`);
  if (unmatched.length === 0) lines.push("- (none)");
  else for (const query of unmatched) lines.push(`- ${query}`);

  return `${lines.join("\n")}\n`;
}

export function formatSearch(terms) {
  if (terms.length === 0) return "No lexicon hits.\n";
  return `${terms
    .map((term) => {
      const gloss = term.gloss ? ` | gloss: ${term.gloss}` : "";
      const expansion = term.expansion ? ` | expand once: ${term.expansion}` : "";
      const friends =
        term.falseFriends.length > 0 ? ` | do not use: ${term.falseFriends.join(", ")}` : "";
      return `${term.id}  [${term.bucket}]  ${term.workingTerm}${gloss}${expansion}${friends}\n  domains: ${term.domains.join(", ")}${term.notes ? `\n  ${term.notes}` : ""}`;
    })
    .join("\n\n")}\n`;
}

export function addTerm(lexicon, input) {
  const expansion = input.expansion ?? null;
  const firstUse =
    input.firstUse ??
    (expansion ? `${input.workingTerm.trim()} (${expansion})` : null);
  const term = {
    id: input.id.trim(),
    bucket: input.bucket,
    domains: input.domains ?? [],
    workingTerm: input.workingTerm.trim(),
    english: input.english ?? [],
    vietnamese: input.vietnamese ?? [],
    falseFriends: input.falseFriends ?? [],
    expansion,
    gloss: input.gloss ?? null,
    firstUse,
    beginnerClause: input.beginnerClause ?? null,
    notes: input.notes ?? null,
  };
  if (lexicon.terms.some((existing) => existing.id === term.id)) {
    throw new Error(`Term id already exists: ${term.id}`);
  }
  lexicon.terms.push(term);
  lexicon.updated = new Date().toISOString().slice(0, 10);
  const errors = validateLexicon(lexicon);
  if (errors.length > 0) {
    lexicon.terms.pop();
    throw new Error(`Invalid term:\n- ${errors.join("\n- ")}`);
  }
  return term;
}
