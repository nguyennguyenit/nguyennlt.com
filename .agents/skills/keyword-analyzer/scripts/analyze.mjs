#!/usr/bin/env node
/**
 * keyword-analyzer: phân nhóm keyword SEO theo Pillar-Cluster (thuật toán v3+).
 *
 * Bucket theo quy tắc ngành (`.editorial/keyword-rules.json`, bucket lõi, `khac`),
 * dựng cây chứa trong từng bucket, rồi ghi file Excel 2 sheet (Keyword Clustering, Summary).
 * Với `--map`, ghi kết quả cụm vào `.editorial/keyword-map.json` (chỉ cập nhật keyword đã có).
 *
 * Cổng từ analyzer.py; chuẩn hoá token dùng NFD (không phải NFKD) đúng như bản Python.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { loadMap, resolveMapLocation, updateCluster, updateMap } from "../../blog-write/scripts/lib/keyword-map.mjs";
import { FALLBACK_BUCKET, compileRules, loadRules } from "../../blog-write/scripts/lib/keyword-rules.mjs";
import { findSitePack, sitePath } from "../../blog-write/scripts/lib/site-pack.mjs";
import { COLUMN_CANDIDATES, readTable } from "../../blog-write/scripts/lib/table-input.mjs";
import { nfc } from "../../blog-write/scripts/lib/vi-text.mjs";
import { writeWorkbook } from "../../blog-write/scripts/lib/xlsx.mjs";

const CORE_BUCKETS_FILE = new URL("../data/core-buckets.json", import.meta.url);

const CLUSTER_LEVEL_NAMES = ["Cluster I", "Cluster II", "Cluster III", "Cluster IV", "Cluster V", "Cluster VI", "Cluster VII"];

const LEVEL_COLORS = {
  "Parent Pillar": "FFC000",
  "Child Pillar": "FFE699",
  "Cluster I": "DAEEF3",
  "Cluster II": "EBF1DE",
  "Cluster III": "F2F2F2",
  "Cluster IV": "FCE4D6",
  "Cluster V": "E2EFDA",
  "Cluster VI": "DDEBF7",
  "Cluster VII": "EDEDED",
};

const HEADER_FILL = "4472C4";
const HEADERS = ["STT", "Keyword", "Volume", "Keyword Type", "Keyword Classification"];

// ============================================================
// Chuẩn hoá văn bản (khớp Python str.lower/strip/split)
// ============================================================

const SPACE_RUN = /[\p{White_Space}\x1c-\x1f]+/u;
const EDGE_SPACE = /^[\p{White_Space}\x1c-\x1f]+|[\p{White_Space}\x1c-\x1f]+$/gu;
const MARK = /\p{M}/u;

/** Python `str.strip()`. */
function pyStrip(text) {
  return text.replace(EDGE_SPACE, "");
}

const combiningCache = new Map();

/** Python `unicodedata.combining(c) != 0`: dấu có canonical combining class khác 0. */
function isCombining(ch) {
  if (!MARK.test(ch)) return false;
  let cached = combiningCache.get(ch);
  if (cached === undefined) {
    const after = `${ch}\u0334`;
    const before = `\u0300${ch}`;
    cached = after.normalize("NFD") !== after || before.normalize("NFD") !== before;
    combiningCache.set(ch, cached);
  }
  return cached;
}

/** Python `strip_accents` của analyzer.py: NFD rồi bỏ dấu kết hợp (giữ `đ`). */
export function stripAccentsNfd(text) {
  let out = "";
  for (const ch of text.normalize("NFD")) if (!isCombining(ch)) out += ch;
  return out;
}

/** Token dùng so sánh cha-con: NFC, chữ thường, bỏ dấu, tách theo khoảng trắng. */
export function normalizeTokens(keyword) {
  const text = stripAccentsNfd(pyStrip(nfc(keyword).toLowerCase()));
  return text.split(SPACE_RUN).filter(Boolean);
}

/** So sánh theo code point như Python (JS `<` so theo UTF-16 nên khác với ký tự ngoài BMP). */
function compareCodePoints(a, b) {
  if (a === b) return 0;
  const n = Math.min(a.length, b.length);
  for (let i = 0; i < n; i++) {
    let x = a.charCodeAt(i);
    let y = b.charCodeAt(i);
    if (x === y) continue;
    if (x >= 0xd800 && y >= 0xd800) {
      x = x >= 0xe000 ? x - 0x800 : x + 0x2000;
      y = y >= 0xe000 ? y - 0x800 : y + 0x2000;
    }
    return x - y;
  }
  return a.length - b.length;
}

// ============================================================
// Đọc input
// ============================================================

const PY_FLOAT = /^[+-]?(?:\d[\d_]*(?:\.[\d_]*)?|\.\d[\d_]*)(?:[eE][+-]?\d+)?$/;

/** Python `float(v)` cho ô volume; null nếu không phải số hữu hạn. */
function toFloat(value) {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value === "boolean") return value ? 1 : 0;
  if (typeof value !== "string") return null;
  const text = pyStrip(value);
  if (!PY_FLOAT.test(text) || /_{2}|\d_$|_\.|\._|^[+-]?_/.test(text)) return null;
  const n = Number(text.replaceAll("_", ""));
  return Number.isFinite(n) ? n : null;
}

/** Trả về [{ keyword, volume }]; trùng (không phân biệt hoa thường) giữ dòng đầu, volume <= 0 thành null. */
export function readInput(file, { keywordCol, volumeCol } = {}) {
  const defaults = COLUMN_CANDIDATES.analyzer;
  const table = readTable(file, {
    keywordCol,
    volumeCol,
    detectVolume: true,
    keywordCandidates: defaults.keyword,
    volumeCandidates: defaults.volume,
    match: defaults.match,
  });
  const items = [];
  const seen = new Set();
  for (const row of table.rows) {
    const cell = row[table.keywordIndex];
    if (cell === null || cell === undefined) continue;
    const keyword = pyStrip(String(cell));
    const key = keyword.toLowerCase();
    if (!keyword || seen.has(key)) continue;
    seen.add(key);
    let volume = null;
    if (table.volumeIndex !== -1) {
      const f = toFloat(row[table.volumeIndex]);
      volume = f !== null && f > 0 ? f : null;
    }
    items.push({ keyword, volume });
  }
  return items;
}

// ============================================================
// Bucket và cây chứa
// ============================================================

/** { name -> { label, items } }, theo thứ tự rule rồi `khac`; rule đầu khớp thắng, head term bị bỏ. */
export function bucketKeywords(items, headTerm, rules) {
  const buckets = new Map();
  for (const b of rules.buckets) buckets.set(b.name, { label: b.label, items: [] });
  buckets.set(FALLBACK_BUCKET.name, { label: FALLBACK_BUCKET.label, items: [] });
  const head = headTerm.toLowerCase();
  for (const item of items) {
    if (pyStrip(item.keyword.toLowerCase()) === head) continue;
    buckets.get(rules.classify(item.keyword).name).items.push(item);
  }
  return buckets;
}

function isSubset(small, big) {
  if (small.size > big.size) return false;
  for (const t of small) if (!big.has(t)) return false;
  return true;
}

/**
 * Cây chứa: A là cha của B nếu tokens(A) là tập con thật sự của tokens(B); nhiều cha thì lấy cha nhiều token nhất.
 * Keyword có token lặp (typo) không dựng cây, được giữ làm lá mồ côi ở cuối.
 */
export function buildTree(items) {
  const clean = [];
  const typos = [];
  for (const item of items) {
    const tokens = normalizeTokens(item.keyword);
    (tokens.length === new Set(tokens).size ? clean : typos).push({ item, tokens });
  }

  const nodes = [];
  for (const { item, tokens } of clean) {
    if (!tokens.length) continue;
    nodes.push({ keyword: item.keyword, volume: item.volume, set: new Set(tokens), parent_id: null, children: [] });
  }
  nodes.sort((a, b) => a.set.size - b.set.size || (b.volume || 0) - (a.volume || 0) || compareCodePoints(a.keyword, b.keyword));
  nodes.forEach((n, i) => {
    n.id = i;
  });

  for (let i = 0; i < nodes.length; i++) {
    const set = nodes[i].set;
    let bestId = null;
    let bestSize = -1;
    for (let j = 0; j < i; j++) {
      const p = nodes[j].set;
      if (p.size === set.size) continue; // cùng kích thước, tập con thật sự là không thể
      if (p.size > bestSize && isSubset(p, set)) {
        bestSize = p.size;
        bestId = j;
      }
    }
    nodes[i].parent_id = bestId;
    if (bestId !== null) nodes[bestId].children.push(i);
  }

  for (const { item } of typos) {
    nodes.push({ keyword: item.keyword, volume: item.volume, parent_id: null, children: [], id: nodes.length });
  }
  return nodes;
}

// ============================================================
// Sheet
// ============================================================

const LEFT = { align: "left", valign: "center" };
const CENTER = { align: "center", valign: "center" };

class SheetBuilder {
  constructor(headTerm, headVolume) {
    this.headTerm = headTerm;
    this.headVolume = headVolume;
    this.rows = [HEADERS.map((v) => ({ v, style: { bold: true, color: "FFFFFF", fill: HEADER_FILL, align: "center", valign: "center" } }))];
    this.stt = 0;
    this.levelCounts = new Map();
    /** Dòng cho bản đồ từ khoá, theo thứ tự xuất hiện. */
    this.mapRows = [];
    this.childPillar = null;
  }

  get rowCount() {
    return this.rows.length;
  }

  write(sttValue, keyword, volume, type, classification, { fill = null, bold = false, indent = 0 } = {}) {
    const style = (base) => ({ ...base, ...(bold ? { bold: true } : {}), ...(fill ? { fill } : {}) });
    this.rows.push([
      { v: sttValue === "" ? null : sttValue, style: style(CENTER) },
      { v: "    ".repeat(indent) + keyword, style: style(LEFT) },
      { v: volume ? volume : "#N/A", style: style(CENTER) },
      { v: type === "" ? null : type, style: style(LEFT) },
      { v: classification, style: style(LEFT) },
    ]);
    if (classification === "Primary Keyword" && type) this.bump(type);
    else if (classification) this.bump(classification);
  }

  bump(key) {
    this.levelCounts.set(key, (this.levelCounts.get(key) ?? 0) + 1);
  }

  /**
   * `eligible`: Primary Keyword (không phải nhãn pillar), hoặc gốc Cluster không có con
   * (analyzer xếp thành Secondary/LSI ngay dưới Child Pillar, không thuộc primary nào).
   */
  record(keyword, level, role, eligible) {
    this.mapRows.push({ keyword, childPillar: this.childPillar, level, role, eligible });
  }

  emitSubtree(nodes, nodeId, depth, indent) {
    const n = nodes[nodeId];
    const level = CLUSTER_LEVEL_NAMES[Math.min(depth, CLUSTER_LEVEL_NAMES.length - 1)];
    this.stt += 1;
    this.write(this.stt, n.keyword, n.volume, level, "Primary Keyword", { fill: LEVEL_COLORS[level], bold: true, indent });
    this.record(n.keyword, level, "primary", true);

    const leafSecondary = [];
    const leafLsi = [];
    const sub = [];
    for (const cid of n.children) {
      const c = nodes[cid];
      if (!c.children.length) (c.volume ? leafSecondary : leafLsi).push(c);
      else sub.push(c);
    }
    leafSecondary.sort((a, b) => (b.volume || 0) - (a.volume || 0));
    for (const c of leafSecondary) {
      this.write("", c.keyword, c.volume, "", "Secondary Keyword", { indent: indent + 1 });
      this.record(c.keyword, null, "secondary", false);
    }
    for (const c of leafLsi) {
      this.write("", c.keyword, c.volume, "", "LSI Keyword", { indent: indent + 1 });
      this.record(c.keyword, null, "lsi", false);
    }
    sub.sort((a, b) => (b.volume || 0) - (a.volume || 0));
    for (const c of sub) this.emitSubtree(nodes, c.id, depth + 1, indent + 1);
  }

  emitParentPillar() {
    this.stt += 1;
    this.write(this.stt, this.headTerm, this.headVolume, "Parent Pillar", "Primary Keyword", { fill: LEVEL_COLORS["Parent Pillar"], bold: true });
    this.record(this.headTerm, "Parent Pillar", "primary", false);
  }

  emitChildPillar(label, nodes) {
    this.stt += 1;
    this.childPillar = label;
    this.write(this.stt, label, null, "Child Pillar", "Primary Keyword", { fill: LEVEL_COLORS["Child Pillar"], bold: true, indent: 1 });
    this.record(label, "Child Pillar", "primary", false);
    const roots = nodes.filter((n) => n.parent_id === null).sort((a, b) => (b.volume || 0) - (a.volume || 0));
    for (const root of roots) {
      if (!root.children.length) {
        const secondary = Boolean(root.volume);
        this.write("", root.keyword, root.volume, "", secondary ? "Secondary Keyword" : "LSI Keyword", { indent: 2 });
        this.record(root.keyword, null, secondary ? "secondary" : "lsi", true);
      } else {
        this.emitSubtree(nodes, root.id, 0, 2);
      }
    }
  }

  summarySheet(totalInput, bucketStats) {
    const grid = [];
    const put = (r, c, v, style) => {
      while (grid.length < r) grid.push([null, null, null, null]);
      grid[r - 1][c - 1] = style ? { v, style } : v;
    };
    const bold = { bold: true };
    const header = { bold: true, color: "FFFFFF", fill: HEADER_FILL };

    put(1, 1, "Pillar-Cluster Analysis (v3+)", bold);
    const head = this.headVolume ? `${this.headTerm} (vol ${Math.trunc(this.headVolume).toLocaleString("en-US")})` : this.headTerm;
    const info = [
      ["Tổng keyword input", totalInput],
      ["Tổng row trong sheet chính", this.rowCount],
      ["Parent Pillar", head],
      ["Số Child Pillar", bucketStats.length],
    ];
    info.forEach(([k, v], i) => {
      put(3 + i, 1, k, bold);
      put(3 + i, 2, v);
    });

    let r = info.length + 5;
    put(r, 1, "Cluster level", bold);
    put(r, 2, "Số Primary", bold);
    r += 1;
    for (const level of ["Child Pillar", ...CLUSTER_LEVEL_NAMES]) {
      if (this.levelCounts.has(level)) {
        put(r, 1, level);
        put(r, 2, this.levelCounts.get(level));
        r += 1;
      }
    }
    put(r + 1, 1, "Secondary Keywords");
    put(r + 1, 2, this.levelCounts.get("Secondary Keyword") ?? 0);
    put(r + 2, 1, "LSI Keywords");
    put(r + 2, 2, this.levelCounts.get("LSI Keyword") ?? 0);

    r += 5;
    put(r, 1, "Phân bố theo Child Pillar", bold);
    r += 1;
    ["#", "Child Pillar", "Số keyword", "Số Cluster I"].forEach((h, i) => put(r, i + 1, h, header));
    r += 1;
    bucketStats.forEach(([label, nKeywords, nRoots], i) => {
      put(r, 1, i + 1);
      put(r, 2, label);
      put(r, 3, nKeywords);
      put(r, 4, nRoots);
      r += 1;
    });
    return { name: "Summary", rows: grid, colWidths: [5, 50, 14, 16] };
  }
}

// ============================================================
// Pipeline
// ============================================================

/**
 * Chạy toàn bộ pipeline. Trả về `{ workbook, summary, mapRows }`; `summary` là JSON in ra stdout
 * (chưa có `output_path`). `log(line)` nhận dòng tiến trình.
 */
export function analyze(items, headTermInput, rules, log = () => {}) {
  const headTerm = pyStrip(nfc(headTermInput));
  const head = headTerm.toLowerCase();
  log(`[analyzer] Input: ${items.length} keyword`);

  const headItem = items.find((it) => pyStrip(it.keyword.toLowerCase()) === head);
  const headVolume = headItem ? headItem.volume : null;

  const buckets = bucketKeywords(items, headTerm, rules);
  log("[analyzer] Bucket distribution:");
  for (const [name, b] of buckets) log(`  ${name.padEnd(20)} ${String(b.items.length).padStart(6)}`);

  const trees = new Map([...buckets].map(([name, b]) => [name, buildTree(b.items)]));
  log("[analyzer] Trees built");

  const sheet = new SheetBuilder(headTerm, headVolume);
  sheet.emitParentPillar();

  // `khac` trước để lộ keyword liên quan head term, sau đó theo số keyword giảm dần (ổn định theo thứ tự rule).
  const ordered = [
    FALLBACK_BUCKET.name,
    ...[...buckets.keys()].filter((n) => n !== FALLBACK_BUCKET.name).sort((a, b) => buckets.get(b).items.length - buckets.get(a).items.length),
  ];

  const roots = (name) => trees.get(name).filter((n) => n.parent_id === null).length;
  const bucketStats = [];
  for (const name of ordered) {
    const nodes = trees.get(name);
    if (!nodes.length) continue;
    sheet.emitChildPillar(buckets.get(name).label, nodes);
    bucketStats.push([buckets.get(name).label, nodes.length, roots(name)]);
  }

  const workbook = writeWorkbook([
    { name: "Keyword Clustering", rows: sheet.rows, colWidths: [6, 70, 10, 14, 22], freeze: "A2" },
    sheet.summarySheet(items.length, bucketStats),
  ]);

  const summary = {
    total_input: items.length,
    total_rows: sheet.rowCount,
    level_counts: Object.fromEntries(sheet.levelCounts),
    buckets: ordered.map((name) => ({
      name,
      label: buckets.get(name).label,
      n_keywords: buckets.get(name).items.length,
      n_cluster_i: roots(name),
    })),
  };
  return { workbook, summary, mapRows: sheet.mapRows };
}

// ============================================================
// CLI
// ============================================================

const USAGE = `Dùng: node analyze.mjs --input <file.csv|file.xlsx> --output <file.xlsx> --head-term <keyword chính>
  [--keyword-col <tên cột>] [--volume-col <tên cột>] [--rules-file <file.json>] [--map] [--quiet]`;

function fail(message) {
  process.stderr.write(`LỖI: ${message}\n`);
  process.exit(1);
}

function loadCoreBuckets() {
  return JSON.parse(fs.readFileSync(CORE_BUCKETS_FILE, "utf8"));
}

/** `--rules-file`, else `.editorial/keyword-rules.json` of the site, else core buckets only. */
function resolveRules(rulesFile) {
  const core = loadCoreBuckets();
  if (rulesFile) return loadRules(rulesFile, core);
  const pack = findSitePack(process.cwd());
  const file = pack && sitePath(pack, "keywordRules");
  if (file && fs.existsSync(file)) return loadRules(file, core);
  return compileRules({ schemaVersion: 1 }, core);
}

function main(argv) {
  let args;
  try {
    args = parseArgs({
      args: argv,
      options: {
        input: { type: "string" },
        output: { type: "string" },
        "keyword-col": { type: "string" },
        "volume-col": { type: "string" },
        "head-term": { type: "string" },
        "rules-file": { type: "string" },
        map: { type: "boolean", default: false },
        quiet: { type: "boolean", default: false },
        help: { type: "boolean", default: false },
      },
      strict: true,
    }).values;
  } catch (error) {
    return fail(`${error.message}\n${USAGE}`);
  }
  if (args.help) {
    process.stdout.write(`${USAGE}\n`);
    return;
  }
  if (!args.input || !args.output || !args["head-term"]) return fail(`thiếu --input, --output hoặc --head-term\n${USAGE}`);

  let mapFile = null;
  if (args.map) {
    const location = resolveMapLocation(process.cwd());
    if (!location.exists) return fail(`chưa có bản đồ từ khoá (${location.file}); chạy keyword-cleaner --map trước`);
    mapFile = location.file;
    try {
      loadMap(mapFile);
    } catch (error) {
      return fail(error.message);
    }
  }

  let rules;
  let items;
  try {
    rules = resolveRules(args["rules-file"]);
    items = readInput(args.input, { keywordCol: args["keyword-col"], volumeCol: args["volume-col"] });
  } catch (error) {
    return fail(error.message);
  }
  if (!items.length) return fail("không có keyword nào để phân tích.");

  const log = args.quiet ? () => {} : (line) => process.stderr.write(`${line}\n`);
  const { workbook, summary, mapRows } = analyze(items, args["head-term"], rules, log);

  fs.mkdirSync(path.dirname(path.resolve(args.output)), { recursive: true });
  fs.writeFileSync(args.output, workbook);
  const out = { ...summary, output_path: args.output };

  if (mapFile) {
    const headTerm = pyStrip(nfc(args["head-term"]));
    let result;
    try {
      result = updateMap(
        mapFile,
        (map) => {
          map.headTerm = headTerm;
          return updateCluster(map, mapRows);
        },
        { mustExist: true },
      );
    } catch (error) {
      return fail(error.message);
    }
    out.map = { updated: result.updated, unmatched: result.unmatched };
  }
  process.stdout.write(`${JSON.stringify(out, null, 2)}\n`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  main(process.argv.slice(2));
}
