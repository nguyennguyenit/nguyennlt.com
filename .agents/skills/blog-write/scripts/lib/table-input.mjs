import fs from "node:fs";
import path from "node:path";
import { readWorkbook } from "./xlsx.mjs";

/**
 * Read a keyword table from CSV/TSV/TXT/XLSX/XLSM into { headers, rows, ... }.
 * Cells are kept raw (CSV strings untrimmed, xlsx numbers as numbers); pandas default NA strings become null.
 */

/** pandas default na_values (read_csv and read_excel). */
export const NA_VALUES = new Set([
  "", "NA", "N/A", "n/a", "NaN", "nan", "null", "NULL", "None", "#N/A", "<NA>", "-NaN", "-nan",
  "1.#IND", "1.#QNAN", "#NA", "#N/A N/A", "-1.#IND", "-1.#QNAN",
]);

/**
 * Column-name candidates copied from the Python scripts; each caller passes its own list.
 * cleaner.py:683-706 and analyzer.py:131-143 use case-insensitive substring match over headers (match: "substring");
 * analyze_intent.py:590-603 uses exact match on lower-cased, trimmed headers in candidate order (match: "exact").
 */
export const COLUMN_CANDIDATES = Object.freeze({
  cleaner: Object.freeze({
    match: "substring",
    keyword: Object.freeze(["keyword", "tu khoa", "query", "term", "từ khóa", "từ khoá"]),
    volume: Object.freeze(["volume", "vol", "search", "luong", "lượng"]),
  }),
  analyzer: Object.freeze({
    match: "substring",
    keyword: Object.freeze(["keyword", "tu khoa", "từ khoá", "từ khóa", "query", "term"]),
    volume: Object.freeze(["volume", "vol", "search", "lượng", "luong"]),
  }),
  intent: Object.freeze({
    match: "exact",
    keyword: Object.freeze(["keyword", "keywords", "từ khoá", "từ khóa", "tu khoa", "query"]),
    volume: Object.freeze(["volume", "search volume", "sv", "lượt tìm", "monthly searches"]),
  }),
});

// Python's cp1258 for bytes 0x80..0xFF; U+FFFD marks bytes Python leaves undefined (decode error).
const CP1258_HIGH =
  "\u20ac\ufffd\u201a\u0192\u201e\u2026\u2020\u2021\u02c6\u2030\ufffd\u2039\u0152\ufffd\ufffd\ufffd\ufffd\u2018\u2019\u201c\u201d\u2022\u2013\u2014\u02dc\u2122\ufffd\u203a\u0153\ufffd\ufffd\u0178" +
  "\u00a0\u00a1\u00a2\u00a3\u00a4\u00a5\u00a6\u00a7\u00a8\u00a9\u00aa\u00ab\u00ac\u00ad\u00ae\u00af\u00b0\u00b1\u00b2\u00b3\u00b4\u00b5\u00b6\u00b7\u00b8\u00b9\u00ba\u00bb\u00bc\u00bd\u00be\u00bf" +
  "\u00c0\u00c1\u00c2\u0102\u00c4\u00c5\u00c6\u00c7\u00c8\u00c9\u00ca\u00cb\u0300\u00cd\u00ce\u00cf\u0110\u00d1\u0309\u00d3\u00d4\u01a0\u00d6\u00d7\u00d8\u00d9\u00da\u00db\u00dc\u01af\u0303\u00df" +
  "\u00e0\u00e1\u00e2\u0103\u00e4\u00e5\u00e6\u00e7\u00e8\u00e9\u00ea\u00eb\u0301\u00ed\u00ee\u00ef\u0111\u00f1\u0323\u00f3\u00f4\u01a1\u00f6\u00f7\u00f8\u00f9\u00fa\u00fb\u00fc\u01b0\u20ab\u00ff";

function decodeCp1258(buf) {
  let out = "";
  for (const b of buf) {
    if (b < 0x80) out += String.fromCharCode(b);
    else {
      const ch = CP1258_HIGH[b - 0x80];
      if (ch === "\ufffd") return null;
      out += ch;
    }
  }
  return out;
}

/** utf-8 (fatal, BOM stripped) -> cp1258 -> latin1. Returns { text, encoding }. */
export function decodeText(buf) {
  try {
    const text = new TextDecoder("utf-8", { fatal: true, ignoreBOM: false }).decode(buf);
    return { text, encoding: "utf-8" };
  } catch {
    // fall through
  }
  const cp = decodeCp1258(buf);
  if (cp !== null) return { text: cp, encoding: "cp1258" };
  return { text: buf.toString("latin1"), encoding: "latin1" };
}

/** Split delimited text into records (RFC 4180 quotes, CRLF/LF/CR, blank lines skipped like pandas). */
export function parseDelimited(text, delimiter) {
  const records = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  let fieldStart = true;
  let i = 0;
  const n = text.length;
  const endField = () => {
    row.push(field);
    field = "";
    fieldStart = true;
  };
  const endRow = () => {
    endField();
    if (!(row.length === 1 && row[0] === "")) records.push(row);
    row = [];
  };
  while (i < n) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 2;
          continue;
        }
        inQuotes = false;
        i++;
        continue;
      }
      field += ch;
      i++;
      continue;
    }
    if (ch === '"' && fieldStart) {
      inQuotes = true;
      fieldStart = false;
      i++;
    } else if (ch === delimiter) {
      endField();
      i++;
    } else if (ch === "\n" || ch === "\r") {
      endRow();
      i += ch === "\r" && text[i + 1] === "\n" ? 2 : 1;
    } else {
      field += ch;
      fieldStart = false;
      i++;
    }
  }
  if (field !== "" || row.length > 0 || inQuotes) endRow();
  return records;
}

const DELIMITERS = [",", ";", "\t", "|"];

/** Pick the delimiter that splits the first lines consistently; null when none occurs (single column). */
export function detectDelimiter(text) {
  let best = null;
  let bestScore = 0;
  for (const d of DELIMITERS) {
    const recs = parseDelimited(text, d).slice(0, 20);
    if (recs.length === 0) continue;
    const widths = recs.map((r) => r.length);
    const header = widths[0];
    if (header < 2) continue;
    const splitting = widths.filter((w) => w >= 2).length;
    // Header must split, and at least half of the sampled lines must split too (ragged rows are tolerated).
    if (splitting * 2 < recs.length) continue;
    const score = splitting * header;
    if (score > bestScore) {
      best = d;
      bestScore = score;
    }
  }
  return best;
}

function makeHeaders(first) {
  const seen = new Map();
  return first.map((h, i) => {
    let name = h === null || h === undefined || h === "" ? `Unnamed: ${i}` : String(h);
    const count = seen.get(name);
    if (count !== undefined) {
      seen.set(name, count + 1);
      name = `${name}.${count + 1}`;
    } else seen.set(name, 0);
    return name;
  });
}

function naToNull(v) {
  return typeof v === "string" && NA_VALUES.has(v) ? null : v;
}

/**
 * Find a column by candidates. "substring": first header (in order) whose lower-case contains any candidate.
 * "exact": first candidate (in order) equal to a lower-cased, trimmed header. Returns index or -1.
 */
export function findColumn(headers, candidates, { match = "substring" } = {}) {
  if (match === "exact") {
    const lower = headers.map((h) => String(h).toLowerCase().trim());
    for (const c of candidates) {
      const i = lower.indexOf(c);
      if (i !== -1) return i;
    }
    return -1;
  }
  return headers.findIndex((h) => typeof h === "string" && candidates.some((c) => h.toLowerCase().includes(c)));
}

function loadRaw(file, ext, sheet) {
  const buf = fs.readFileSync(file);
  if (ext === ".xlsx" || ext === ".xls" || ext === ".xlsm") {
    const wb = readWorkbook(buf, { sheet: sheet ?? 0 });
    const { rows } = wb.sheets[0];
    return { grid: rows.map((r) => r.map((v) => (v !== null && typeof v === "object" ? null : naToNull(v)))), encoding: null, delimiter: null };
  }
  const { text, encoding } = decodeText(buf);
  const body = text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
  const delimiter = ext === ".tsv" ? "\t" : detectDelimiter(body);
  const grid = parseDelimited(body, delimiter ?? "\0").map((r) => r.map(naToNull));
  return { grid, encoding, delimiter };
}

/**
 * Read a table. Options: sheet (xlsx name/index), keywordCol / volumeCol (exact header names),
 * keywordCandidates / volumeCandidates / match (fallback detection; defaults to COLUMN_CANDIDATES.cleaner).
 * Returns { headers, rows, keywordIndex, volumeIndex, keywordCol, volumeCol, encoding, delimiter }.
 * rows are arrays of raw values padded to header width; NA strings and error cells are null.
 * keywordIndex falls back to column 0; volumeIndex is -1 when absent. volumeCol is only resolved when asked
 * (volumeCol given, or detectVolume: true).
 */
export function readTable(file, opts = {}) {
  const ext = path.extname(file).toLowerCase();
  if (![".csv", ".tsv", ".txt", ".xlsx", ".xls", ".xlsm"].includes(ext)) throw new Error(`Định dạng file không hỗ trợ: ${ext || "(không có đuôi)"}`);
  const { grid, encoding, delimiter } = loadRaw(file, ext, opts.sheet);
  if (grid.length === 0) throw new Error(`File rỗng hoặc không có dòng tiêu đề: ${file}`);
  const defaults = COLUMN_CANDIDATES.cleaner;
  const match = opts.match ?? defaults.match;
  const width = Math.max(...grid.map((r) => r.length));
  const headers = makeHeaders(Array.from({ length: width }, (_, i) => grid[0][i] ?? null));
  const rows = grid.slice(1).map((r) => Array.from({ length: width }, (_, i) => (i < r.length ? r[i] : null)));

  let keywordIndex = opts.keywordCol ? headers.indexOf(opts.keywordCol) : -1;
  if (keywordIndex === -1) keywordIndex = findColumn(headers, opts.keywordCandidates ?? defaults.keyword, { match });
  if (keywordIndex === -1) keywordIndex = 0;

  let volumeIndex = opts.volumeCol ? headers.indexOf(opts.volumeCol) : -1;
  if (volumeIndex === -1 && (opts.volumeCol || opts.detectVolume)) {
    volumeIndex = findColumn(headers, opts.volumeCandidates ?? defaults.volume, { match });
  }
  return {
    headers,
    rows,
    keywordIndex,
    volumeIndex,
    keywordCol: headers[keywordIndex],
    volumeCol: volumeIndex === -1 ? null : headers[volumeIndex],
    encoding,
    delimiter,
  };
}
