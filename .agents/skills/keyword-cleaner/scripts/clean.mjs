#!/usr/bin/env node
/**
 * keyword-cleaner: làm sạch và chuẩn hoá từ khoá SEO (port của cleaner.py, giữ pipeline và ngưỡng).
 *
 * Dùng:
 *   node clean.mjs --input keywords.csv --output cleaned.xlsx [--volume-col volume] [--date 2026-10-17] [--map [--replace]]
 *
 * Thứ tự trong clean() (đúng như bản Python):
 *   1. normalize + lọc rác -> 2. off-topic -> 3. exact dedup -> 3b. auto-tune -> 4. fuzzy dedup
 *   -> 4b. cờ review -> 5. gộp variants (chỉ record còn giữ) -> 6. resolve canonical chains.
 * Output: .xlsx 5 sheet (Cleaned / Removed / Variants / Needs_review / Report) và JSON tóm tắt ra stdout.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { buildArticleIndex } from "../../blog-write/scripts/lib/article-index.mjs";
import { ratio } from "../../blog-write/scripts/lib/fuzzy.mjs";
import { importCleaned, keyOf, resolveMapLocation, updateMap } from "../../blog-write/scripts/lib/keyword-map.mjs";
import { readTable } from "../../blog-write/scripts/lib/table-input.mjs";
import { stripAccentsPy } from "../../blog-write/scripts/lib/vi-text.mjs";
import { writeWorkbook } from "../../blog-write/scripts/lib/xlsx.mjs";
import { STOPWORDS } from "./stopwords.mjs";

// ---------------------------------------------------------------------------
// Patterns (cleaner.py:58-76). Python `\s`/`\S` = str.isspace, `\w` = alnum + "_", `\d` = Unicode decimal.
// ---------------------------------------------------------------------------

const WS = "\\p{White_Space}\\x1c-\\x1f";
const NS = `[^${WS}]`;
const URL_RE = new RegExp(`^(?:https?://|www\\.|ftp://)${NS}+|^${NS}+\\.(?:com|vn|net|org|io|co|edu|gov)(?:/${NS}*)?$`, "iu");
const EMAIL_RE = new RegExp(`^${NS}+@${NS}+\\.${NS}+$`, "u");
const NUMERIC_RE = new RegExp(`^[\\p{Nd}${WS}.,/\\-+]+$`, "u");
const LEGAL_CHAR_RE = new RegExp(`^[\\p{L}\\p{N}_${WS}\\-\\u00C0-\\u024F\\u1E00-\\u1EFF\\u0300-\\u036f]+$`, "u");
const SPECIAL_CHARS_RE = new RegExp(`[^\\p{L}\\p{N}_${WS}\\u00C0-\\u024F\\u1E00-\\u1EFF\\u0300-\\u036f]`, "gu");
const MULTI_SPACE_RE = new RegExp(`[${WS}]+`, "gu");
const EDGE_SPACE_RE = new RegExp(`^[${WS}]+|[${WS}]+$`, "gu");
const YEAR_RE = /(?<!\p{Nd})(19[0-9]{2}|20[0-9]{2})(?!\p{Nd})/gu;
const NON_ALNUM_RE = new RegExp(`[^a-z0-9${WS}]`, "gu");

const pyStrip = (s) => s.replace(EDGE_SPACE_RE, "");
const cpLength = (s) => {
  let n = s.length;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    if (c >= 0xd800 && c <= 0xdbff && i + 1 < s.length) {
      const d = s.charCodeAt(i + 1);
      if (d >= 0xdc00 && d <= 0xdfff) {
        n--;
        i++;
      }
    }
  }
  return n;
};

/** Python str comparison (code point order); JS `<` compares UTF-16 units, which differs around surrogates. */
export function cmpCodePoints(a, b) {
  const n = Math.min(a.length, b.length);
  for (let i = 0; i < n; i++) {
    let x = a.charCodeAt(i);
    let y = b.charCodeAt(i);
    if (x === y) continue;
    if (x >= 0xd800) x += x <= 0xdfff ? 0x2000 : -0x800;
    if (y >= 0xd800) y += y <= 0xdfff ? 0x2000 : -0x800;
    return x < y ? -1 : 1;
  }
  return a.length === b.length ? 0 : a.length < b.length ? -1 : 1;
}

/** Python `f"{x:.1f}"`: exact decimal value, ties to even (toFixed rounds ties up). */
export function formatFixed1(x) {
  const wide = x.toFixed(30);
  const dot = wide.indexOf(".");
  const tail = wide.slice(dot + 2);
  if (/^50*$/.test(tail)) {
    const base = wide.slice(0, dot + 2);
    const last = Number(base[base.length - 1]);
    if (last % 2 === 0) return base;
  }
  return x.toFixed(1);
}

// ---------------------------------------------------------------------------
// Config / records
// ---------------------------------------------------------------------------

export function defaultConfig(overrides = {}) {
  return {
    language: "vi",
    minLength: 2,
    maxLength: 80,
    fuzzyThreshold: 95,
    fuzzyReviewThreshold: 92,
    fuzzy: true,
    variants: true,
    keepStopwords: false,
    keepNumeric: false,
    offTopic: true,
    topicThresholdPct: 30,
    topicSeeds: [],
    outdatedYear: true,
    outdatedYearCutoff: 2,
    autoTune: true,
    reviewCap: -1,
    currentYear: new Date().getFullYear(),
    ...overrides,
  };
}

export function makeRecord(original, volume = null) {
  return {
    original,
    keyword: "",
    volume,
    reason: "",
    canonical: "",
    kept: true,
    needsReview: false,
    reviewReason: "",
    reviewRelatedTo: "",
    reviewSimilarity: null,
  };
}

// ---------------------------------------------------------------------------
// Normalization / junk
// ---------------------------------------------------------------------------

export function normalizeKeyword(raw) {
  if (typeof raw !== "string") return "";
  let text = pyStrip(raw.normalize("NFC").toLowerCase());
  text = text.replace(SPECIAL_CHARS_RE, " ");
  return pyStrip(text.replace(MULTI_SPACE_RE, " "));
}

export function detectJunkReason(original, normalized, cfg) {
  const raw = pyStrip(original);
  if (EMAIL_RE.test(raw)) return "email";
  if (URL_RE.test(raw)) return "url";
  if (!normalized) return "empty";

  const length = cpLength(normalized);
  if (length < cfg.minLength) return "too_short";
  if (length > cfg.maxLength) return "too_long";

  if (!cfg.keepNumeric && NUMERIC_RE.test(normalized)) return "numeric_only";

  const tokens = normalized.split(" ").filter(Boolean);
  if (!cfg.keepStopwords && tokens.length > 0 && tokens.every((t) => STOPWORDS.has(t))) return "stopwords_only";

  if (!LEGAL_CHAR_RE.test(normalized)) return "junk_chars";

  if (cfg.outdatedYear) {
    const years = [...normalized.matchAll(YEAR_RE)].map((m) => Number(m[1]));
    if (years.length > 0 && Math.max(...years) < cfg.currentYear - cfg.outdatedYearCutoff) return "outdated_year";
  }
  return "";
}

// ---------------------------------------------------------------------------
// Off-topic
// ---------------------------------------------------------------------------

export function topicTokens(keyword) {
  const stripped = stripAccentsPy(keyword).toLowerCase();
  const out = new Set();
  for (const t of stripped.split(/[^a-z0-9]+/)) {
    if (t.length <= 1) continue;
    if (/^[0-9]+$/.test(t)) continue;
    if (STOPWORDS.has(t)) continue;
    out.add(t);
  }
  return out;
}

export function detectOffTopic(records, cfg) {
  if (!cfg.offTopic) return 0;
  const candidates = records.filter((r) => r.kept);
  if (candidates.length < 10 && cfg.topicSeeds.length === 0) return 0;
  const total = candidates.length;

  if (cfg.topicSeeds.length > 0) {
    const core = new Set();
    for (const seed of cfg.topicSeeds) for (const t of topicTokens(seed)) core.add(t);
    let removed = 0;
    for (const r of candidates) {
      if (![...topicTokens(r.keyword)].some((t) => core.has(t))) {
        r.kept = false;
        r.reason = "off_topic";
        removed++;
      }
    }
    return removed;
  }

  const docFreq = new Map();
  const tokenCache = new Map();
  for (const r of candidates) {
    const tokens = topicTokens(r.keyword);
    tokenCache.set(r, tokens);
    for (const t of tokens) docFreq.set(t, (docFreq.get(t) ?? 0) + 1);
  }
  if (docFreq.size === 0) return 0;

  const maxDf = Math.max(...docFreq.values());
  if ((maxDf / total) * 100 < cfg.topicThresholdPct) return 0;

  const popularity = Math.max(2, Math.trunc(maxDf * 0.15));
  let removed = 0;
  for (const r of candidates) {
    const tokens = tokenCache.get(r);
    if (tokens.size === 0) continue;
    let top = 0;
    for (const t of tokens) top = Math.max(top, docFreq.get(t) ?? 0);
    if (top < popularity) {
      r.kept = false;
      r.reason = "off_topic";
      removed++;
    }
  }
  return removed;
}

// ---------------------------------------------------------------------------
// Dedup & variants
// ---------------------------------------------------------------------------

export function canonicalizeForMatch(text) {
  return pyStrip(stripAccentsPy(text).replace(NON_ALNUM_RE, " ").replace(MULTI_SPACE_RE, " "));
}

/** Python `unicodedata.combining(c) != 0` count over NFD, via the shared NFKD-based strip. */
function diacriticCount(keyword) {
  let n = 0;
  for (const ch of keyword.normalize("NFD")) if (stripAccentsPy(ch) === "") n++;
  return n;
}

export function groupVariants(records, cfg) {
  if (!cfg.variants) return;
  const buckets = new Map();
  for (const r of records) {
    if (!r.kept) continue;
    const key = canonicalizeForMatch(r.keyword);
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(r);
  }
  for (const group of buckets.values()) {
    if (group.length === 1) continue;
    const keyed = group.map((r) => ({ r, vol: r.volume !== null ? r.volume : -1, dia: diacriticCount(r.keyword), len: cpLength(r.keyword) }));
    keyed.sort((a, b) => -a.vol - -b.vol || -a.dia - -b.dia || -a.len - -b.len);
    const canonical = keyed[0].r.keyword;
    for (const { r } of keyed) r.canonical = canonical;
  }
}

export function dedupExact(records) {
  const seen = new Map();
  let removed = 0;
  for (const r of records) {
    if (!r.kept) continue;
    const existing = seen.get(r.keyword);
    if (existing) {
      if (r.volume !== null) existing.volume = (existing.volume ?? 0) + r.volume;
      r.kept = false;
      r.reason = "duplicate";
      r.canonical = existing.keyword;
      removed++;
    } else {
      seen.set(r.keyword, r);
    }
  }
  return removed;
}

export function dedupFuzzy(records, cfg, log = () => {}) {
  if (!cfg.fuzzy) return { merged: 0, candidates: [] };
  const kept = records.filter((r) => r.kept);
  if (kept.length < 10) return { merged: 0, candidates: [] };
  if (kept.length > 2000) log(`[cleaner] Fuzzy dedup trên ${kept.length} keyword - có thể mất 5-30s...`);

  const info = new Map();
  const blocks = new Map();
  for (const r of kept) {
    const stripped = stripAccentsPy(r.keyword);
    info.set(r, { stripped, len: cpLength(stripped) });
    const space = stripped.indexOf(" ");
    const first = space === -1 ? stripped : stripped.slice(0, space);
    if (!blocks.has(first)) blocks.set(first, []);
    blocks.get(first).push(r);
  }

  let merged = 0;
  const candidates = [];
  for (const block of blocks.values()) {
    if (block.length < 2) continue;
    for (let i = 0; i < block.length; i++) {
      const r1 = block[i];
      if (!r1.kept) continue;
      const a = info.get(r1);
      for (let j = i + 1; j < block.length; j++) {
        const r2 = block[j];
        if (!r2.kept) continue;
        const b = info.get(r2);
        if (Math.abs(a.len - b.len) > 5) continue;
        const score = ratio(a.stripped, b.stripped);
        if (score >= cfg.fuzzyThreshold) {
          let keep = r1;
          let drop = r2;
          if ((r2.volume ?? 0) > (r1.volume ?? 0)) [keep, drop] = [r2, r1];
          if (drop.volume !== null) keep.volume = (keep.volume ?? 0) + drop.volume;
          drop.kept = false;
          drop.reason = "duplicate";
          drop.canonical = keep.keyword;
          merged++;
        } else if (score >= cfg.fuzzyReviewThreshold) {
          const lower = (r1.volume ?? 0) <= (r2.volume ?? 0) ? r1 : r2;
          const higher = lower === r1 ? r2 : r1;
          candidates.push({ lower, higher, similarity: score });
        }
      }
    }
  }
  return { merged, candidates };
}

export function applyReviewFlags(candidates, cfg, totalKept) {
  if (candidates.length === 0) return 0;
  const keyed = candidates.map((c) => ({ c, vol: (c.lower.volume ?? 0) + (c.higher.volume ?? 0), len: cpLength(c.lower.keyword) }));
  keyed.sort((a, b) => -a.c.similarity - -b.c.similarity || -a.vol - -b.vol || a.len - b.len);

  let cap;
  if (cfg.reviewCap === -1 && cfg.autoTune) {
    if (totalKept < 500) cap = candidates.length;
    else if (totalKept < 2000) cap = 100;
    else if (totalKept < 5000) cap = 50;
    else cap = 0;
  } else {
    cap = cfg.reviewCap >= 0 ? cfg.reviewCap : candidates.length;
  }
  if (cap === 0) return 0;

  let applied = 0;
  const seenLower = new Set();
  for (const { c } of keyed) {
    if (seenLower.size >= cap) break;
    if (seenLower.has(c.lower)) continue;
    if (c.lower.needsReview) continue;
    c.lower.needsReview = true;
    c.lower.reviewReason = "near_duplicate";
    c.lower.reviewRelatedTo = c.higher.keyword;
    c.lower.reviewSimilarity = c.similarity;
    seenLower.add(c.lower);
    applied++;
  }
  return applied;
}

export function applyAutoTune(cfg, keptCount) {
  if (!cfg.autoTune) return;
  if (keptCount >= 5000) cfg.fuzzyReviewThreshold = cfg.fuzzyThreshold;
  else if (keptCount >= 2000 && cfg.fuzzyReviewThreshold < 94) cfg.fuzzyReviewThreshold = 94;
}

export function resolveCanonicalChains(records) {
  const keptKeywords = new Set(records.filter((r) => r.kept).map((r) => r.keyword));
  const step = new Map();
  for (const r of records) {
    if (!r.canonical || r.canonical === r.keyword) continue;
    if (!step.has(r.keyword) || r.kept) step.set(r.keyword, r.canonical);
  }
  for (const r of records) {
    if (!r.canonical) continue;
    const seen = new Set();
    let current = r.canonical;
    while (!keptKeywords.has(current) && step.has(current) && !seen.has(current)) {
      seen.add(current);
      current = step.get(current);
    }
    if (keptKeywords.has(current)) r.canonical = current;
  }
}

export function clean(records, cfg, log = () => {}) {
  const junk = new Map();
  for (const r of records) {
    r.keyword = normalizeKeyword(r.original);
    const reason = detectJunkReason(r.original, r.keyword, cfg);
    if (reason) {
      r.kept = false;
      r.reason = reason;
      junk.set(reason, (junk.get(reason) ?? 0) + 1);
    }
  }
  let junkRemoved = 0;
  for (const n of junk.values()) junkRemoved += n;

  const offTopicRemoved = detectOffTopic(records, cfg);
  if (offTopicRemoved) junk.set("off_topic", offTopicRemoved);

  const exactDup = dedupExact(records);

  const keptAfterExact = records.filter((r) => r.kept).length;
  applyAutoTune(cfg, keptAfterExact);

  const { merged, candidates } = dedupFuzzy(records, cfg, log);
  const flagged = applyReviewFlags(candidates, cfg, keptAfterExact);

  groupVariants(records, cfg);
  resolveCanonicalChains(records);

  return {
    total_input: records.length,
    after_clean: records.filter((r) => r.kept).length,
    junk_removed: junkRemoved + offTopicRemoved,
    junk_breakdown: Object.fromEntries(junk),
    exact_duplicates: exactDup,
    fuzzy_duplicates: merged,
    fuzzy_flagged_for_review: flagged,
    off_topic_removed: offTopicRemoved,
    needs_review: records.filter((r) => r.kept && r.needsReview).length,
  };
}

// ---------------------------------------------------------------------------
// IO
// ---------------------------------------------------------------------------

/** Python `float(v)` for a table cell; null when Python would raise or the value is not finite. */
function pyFloat(v) {
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  if (typeof v === "boolean") return v ? 1 : 0;
  if (typeof v !== "string") return null;
  const s = pyStrip(v);
  const digits = "[0-9]+(?:_[0-9]+)*";
  const re = new RegExp(`^[+-]?(?:${digits}(?:\\.(?:${digits})?)?|\\.${digits})(?:[eE][+-]?${digits})?$`);
  if (!re.test(s)) return null;
  const n = Number(s.replaceAll("_", ""));
  return Number.isFinite(n) ? n : null;
}

function cellText(v) {
  if (typeof v === "boolean") return v ? "True" : "False";
  return String(v);
}

export function readInput(file, keywordCol, volumeCol) {
  const table = readTable(file, { keywordCol, volumeCol: volumeCol ?? undefined, detectVolume: true });
  const volumeIndex = table.volumeIndex === table.keywordIndex ? -1 : table.volumeIndex;
  const records = [];
  for (const row of table.rows) {
    const raw = row[table.keywordIndex];
    if (raw === null || raw === undefined) continue;
    const vol = volumeIndex === -1 ? null : pyFloat(row[volumeIndex]);
    records.push(makeRecord(cellText(raw), vol));
  }
  return { records, table: { volumeCol: volumeIndex === -1 ? null : table.headers[volumeIndex], keywordCol: table.keywordCol } };
}

const blank = (v) => (v === "" || v === undefined ? null : v);

/** The five sheets plus the data the Variants sheet is built from. */
export function buildOutput(records, summary) {
  const kept = records.filter((r) => r.kept);
  const removed = records.filter((r) => !r.kept);
  kept.sort((a, b) => -(a.volume ?? 0) - -(b.volume ?? 0) || cmpCodePoints(a.keyword, b.keyword));

  const cleanedRows = kept.length ? [["keyword", "original", "volume"], ...kept.map((r) => [blank(r.keyword), blank(r.original), r.volume])] : [];
  const removedRows = removed.length ? [["keyword", "normalized", "reason"], ...removed.map((r) => [blank(r.original), blank(r.keyword), blank(r.reason)])] : [];

  const canonGroups = new Map();
  const push = (key, r) => {
    if (!canonGroups.has(key)) canonGroups.set(key, []);
    canonGroups.get(key).push(r);
  };
  for (const r of kept) if (r.canonical && r.canonical !== r.keyword) push(r.canonical, r);
  for (const r of removed) if (r.reason === "duplicate" && r.canonical) push(r.canonical, r);

  const keptByKeyword = new Map(kept.map((r) => [r.keyword, r]));
  const variantRows = [];
  for (const canonical of [...canonGroups.keys()].sort(cmpCodePoints)) {
    const base = keptByKeyword.get(canonical);
    if (base) variantRows.push([canonical, base.keyword, base.original, base.volume, "kept_canonical"]);
    for (const m of canonGroups.get(canonical)) {
      if (m.keyword === canonical && m.kept) continue;
      variantRows.push([canonical, m.keyword, m.original, m.volume, m.kept ? "variant_kept" : "merged"]);
    }
  }
  const variantsSheet = variantRows.length
    ? [["canonical", "variant", "original", "volume", "status"], ...variantRows.map((r) => r.map(blank))]
    : [["canonical", "variant", "original", "volume"]];

  const reduction = summary.total_input ? (1 - summary.after_clean / summary.total_input) * 100 : 0;
  const report = [
    ["metric", "value"],
    ["total_input", summary.total_input],
    ["after_clean", summary.after_clean],
    ["reduction_pct", `${formatFixed1(reduction)}%`],
    ["exact_duplicates", summary.exact_duplicates],
    ["fuzzy_duplicates", summary.fuzzy_duplicates],
    ["fuzzy_flagged_for_review", summary.fuzzy_flagged_for_review ?? 0],
    ["needs_review_total", summary.needs_review ?? 0],
    ["junk_removed_total", summary.junk_removed],
  ];
  for (const [reason, count] of Object.entries(summary.junk_breakdown)) report.push([`removed_${reason}`, count]);
  const topCanons = [...canonGroups.entries()].sort((a, b) => b[1].length - a[1].length).slice(0, 10);
  for (const [canon, members] of topCanons) if (members.length > 1) report.push([`variant_group:${canon}`, members.length]);

  const review = [
    ["keyword", "original", "volume", "review_reason", "related_to", "similarity"],
    ...records.filter((r) => r.kept && r.needsReview).map((r) => [blank(r.keyword), blank(r.original), r.volume, blank(r.reviewReason), blank(r.reviewRelatedTo), r.reviewSimilarity]),
  ];

  return {
    sheets: [
      { name: "Cleaned", rows: cleanedRows },
      { name: "Removed", rows: removedRows },
      { name: "Variants", rows: variantsSheet },
      { name: "Needs_review", rows: review },
      { name: "Report", rows: report },
    ],
    kept,
    canonGroups,
  };
}

/** Rows for importCleaned: each Cleaned keyword with the removed duplicates folded into it. */
export function mapRows(kept, canonGroups) {
  return kept.map((r) => {
    const variants = [];
    const seen = new Set([keyOf(r.keyword)]);
    for (const m of canonGroups.get(r.keyword) ?? []) {
      if (m.kept || !m.keyword) continue;
      const key = keyOf(m.keyword);
      if (seen.has(key)) continue;
      seen.add(key);
      variants.push(m.keyword);
    }
    return { keyword: r.keyword, volume: r.volume, variants };
  });
}

// ---------------------------------------------------------------------------
// CLI
// ---------------------------------------------------------------------------

const USAGE = `Dùng: node clean.mjs --input <file> --output <file.xlsx> [tuỳ chọn]
  --keyword-col <tên>          cột keyword (tự dò nếu không khớp)
  --volume-col <tên>           cột volume (tự dò nếu bỏ trống)
  --language vi|en|mixed       mặc định vi (ngưỡng fuzzy 97; en/mixed: 95)
  --min-length N --max-length N
  --fuzzy-threshold N          ngưỡng gộp tự động
  --fuzzy-review-threshold N   ngưỡng gắn cờ review (mặc định 92)
  --no-fuzzy --no-variants --no-outdated-year --no-auto-tune --no-off-topic
  --outdated-year-cutoff N     mặc định 2
  --review-cap N               -1 tự động, 0 tắt, N cap cứng
  --keep-stopwords --keep-numeric
  --topic-threshold-pct N      mặc định 30
  --topic-seeds "a,b"          chủ đề do người dùng chỉ định
  --date YYYY-MM-DD            ngày tính "năm quá cũ" (mặc định hôm nay)
  --map [--replace]            ghi kết quả vào .editorial/keyword-map.json (--replace: đánh dấu entry vắng mặt là removed)`;

function fail(message) {
  process.stderr.write(`Lỗi: ${message}\n`);
  process.exitCode = 1;
}

function intOption(args, name, fallback) {
  const raw = args[name];
  if (raw === undefined) return fallback;
  if (!/^[+-]?\d+$/.test(raw.trim())) throw new Error(`--${name} phải là số nguyên, nhận được "${raw}"`);
  return Number(raw);
}

function localToday() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function main(argv) {
  let args;
  try {
    ({ values: args } = parseArgs({
      args: argv,
      options: {
        input: { type: "string" },
        output: { type: "string" },
        "keyword-col": { type: "string", default: "keyword" },
        "volume-col": { type: "string" },
        language: { type: "string", default: "vi" },
        "min-length": { type: "string" },
        "max-length": { type: "string" },
        "fuzzy-threshold": { type: "string" },
        "fuzzy-review-threshold": { type: "string" },
        "no-fuzzy": { type: "boolean" },
        "no-variants": { type: "boolean" },
        "no-outdated-year": { type: "boolean" },
        "outdated-year-cutoff": { type: "string" },
        "no-auto-tune": { type: "boolean" },
        "review-cap": { type: "string" },
        "keep-stopwords": { type: "boolean" },
        "keep-numeric": { type: "boolean" },
        "no-off-topic": { type: "boolean" },
        "topic-threshold-pct": { type: "string" },
        "topic-seeds": { type: "string" },
        date: { type: "string" },
        map: { type: "boolean" },
        replace: { type: "boolean" },
        help: { type: "boolean", short: "h" },
      },
    }));
  } catch (error) {
    return fail(`${error.message}\n${USAGE}`);
  }
  if (args.help) {
    process.stdout.write(`${USAGE}\n`);
    return;
  }
  if (!args.input || !args.output) return fail(`thiếu --input hoặc --output\n${USAGE}`);
  if (!["vi", "en", "mixed"].includes(args.language)) return fail(`--language phải là vi, en hoặc mixed, nhận được "${args.language}"`);
  if (args.replace && !args.map) return fail("--replace chỉ dùng cùng --map");

  const date = args.date ?? localToday();
  const dateMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  const parsed = dateMatch && new Date(Date.UTC(+dateMatch[1], +dateMatch[2] - 1, +dateMatch[3]));
  if (!parsed || parsed.toISOString().slice(0, 10) !== date) return fail(`--date phải có dạng YYYY-MM-DD hợp lệ, nhận được "${date}"`);

  let cfg;
  try {
    const seeds = (args["topic-seeds"] ?? "").split(",").map((s) => pyStrip(s)).filter(Boolean);
    cfg = defaultConfig({
      language: args.language,
      minLength: intOption(args, "min-length", 2),
      maxLength: intOption(args, "max-length", 80),
      fuzzyThreshold: intOption(args, "fuzzy-threshold", args.language === "vi" ? 97 : 95),
      fuzzyReviewThreshold: intOption(args, "fuzzy-review-threshold", 92),
      fuzzy: !args["no-fuzzy"],
      variants: !args["no-variants"],
      keepStopwords: !!args["keep-stopwords"],
      keepNumeric: !!args["keep-numeric"],
      offTopic: !args["no-off-topic"],
      topicThresholdPct: intOption(args, "topic-threshold-pct", 30),
      topicSeeds: seeds,
      outdatedYear: !args["no-outdated-year"],
      outdatedYearCutoff: intOption(args, "outdated-year-cutoff", 2),
      autoTune: !args["no-auto-tune"],
      reviewCap: intOption(args, "review-cap", -1),
      currentYear: Number(date.slice(0, 4)),
    });
  } catch (error) {
    return fail(error.message);
  }

  let mapFile = null;
  if (args.map) {
    const location = resolveMapLocation(process.cwd());
    if (!fs.existsSync(location.packDir)) {
      return fail(`không tìm thấy thư mục .editorial (tìm từ ${process.cwd()} lên tới gốc git). Tạo site pack trước (skill blog-write), rồi chạy lại với --map; cleaner không tự tạo .editorial.`);
    }
    mapFile = location.file;
  }

  let records;
  try {
    ({ records } = readInput(args.input, args["keyword-col"], args["volume-col"] ?? null));
  } catch (error) {
    return fail(error.code === "ENOENT" ? `không đọc được file input: ${args.input}` : error.message);
  }
  if (records.length === 0) {
    process.stderr.write(`${JSON.stringify({ error: "Không tìm thấy dòng dữ liệu nào trong file input" })}\n`);
    process.exitCode = 1;
    return;
  }

  const summary = clean(records, cfg, (m) => process.stderr.write(`${m}\n`));
  const built = buildOutput(records, summary);

  const outPath = args.output;
  fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
  fs.writeFileSync(outPath, writeWorkbook(built.sheets));

  const result = { ...summary, output_path: outPath };
  if (mapFile) {
    let stats;
    try {
      const articles = buildArticleIndex(path.dirname(mapFile));
      const isReferenced = (id) => articles.status(id) !== "none";
      stats = updateMap(mapFile, (map) => importCleaned(map, mapRows(built.kept, built.canonGroups), { isReferenced, replace: !!args.replace, ...(args.date ? { now: `${date}T00:00:00.000Z` } : {}) }));
    } catch (error) {
      return fail(`không cập nhật được bản đồ từ khoá: ${error.message}`);
    }
    const { ids, ...counts } = stats;
    result.map = { path: mapFile, ...counts };
    process.stderr.write(`Bản đồ từ khoá: ${mapFile} (mới ${counts.created}, cập nhật ${counts.updated}, gộp ${counts.merged}, loại ${counts.removed}, khôi phục ${counts.restored})\n`);
  }
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  main(process.argv.slice(2));
}
