#!/usr/bin/env node
/**
 * search-intent-analyzer: phân tích Search Intent cho keyword SEO.
 *
 * Dùng:
 *   node analyze-intent.mjs --input "niềng răng invisalign" --output-dir ./out --slug nieng-rang
 *   node analyze-intent.mjs --input keywords.csv --output-dir ./out [--date 2026-10-17] [--map] [--quiet]
 *
 * Input: một keyword, hoặc file .csv/.xlsx/.xls (cột keyword; cột volume tuỳ chọn).
 * Output (trong --output-dir): search_intent_<slug>_<YYYYMMDD>.xlsx (3 sheet) và .md.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { loadMap, resolveMapLocation, updateIntent, updateMap } from "../../blog-write/scripts/lib/keyword-map.mjs";
import { readTable } from "../../blog-write/scripts/lib/table-input.mjs";
import { writeWorkbook } from "../../blog-write/scripts/lib/xlsx.mjs";
import {
  COMMERCIAL_PATTERNS,
  COMPARISON_PATTERNS,
  CONTENT_GAP_GENERIC,
  CONTENT_TYPE_MAP,
  DEFAULT_JOURNEY,
  H1_MAP,
  INDUSTRY_KEYWORDS,
  INFORMATIONAL_PATTERNS,
  LOCAL_PATTERNS,
  NAVIGATIONAL_BRANDS,
  NAVIGATIONAL_PATTERNS,
  PAIN_POINTS_BY_INDUSTRY,
  SERP_MAP,
  TRANSACTIONAL_PATTERNS,
  compilePattern,
  pairKey,
} from "./patterns.mjs";

const SPACE_RUN = /[\p{White_Space}\x1c-\x1f]+/gu;
const EDGE_SPACE = /^[\p{White_Space}\x1c-\x1f]+|[\p{White_Space}\x1c-\x1f]+$/gu;

const KEYWORD_CANDIDATES = ["keyword", "keywords", "từ khoá", "từ khóa", "tu khoa", "query"];
const VOLUME_CANDIDATES = ["volume", "search volume", "sv", "lượt tìm", "monthly searches"];

const LEADING_STRIPS = [
  "mua ", "giá ", "đặt mua ", "đặt hàng ", "đặt lịch ", "đặt ",
  "tải về ", "tải xuống ", "tải ", "đăng ký ", "đăng nhập ",
  "book ", "review ", "đánh giá ", "so sánh ",
  String.raw`top \d+ `, "top ", "cách ", "làm sao ", "làm thế nào ",
  "tại sao ", "vì sao ", "hướng dẫn ",
  "what is ", "how to ", "why ",
].map((p) => compilePattern(`^(?:${p})`));

const TRAILING_STRIPS = [
  String.raw`\s+giá bao nhiêu( tiền)?$`,
  String.raw`\s+bao nhiêu( tiền)?$`,
  String.raw`\s+là (gì|bao nhiêu)$`,
  String.raw`\s+ở đâu$`,
  String.raw`\s+có (tốt|nên|đáng|hiệu quả)( không)?$`,
  String.raw`\s+(uy tín|chất lượng|tốt nhất|hay nhất)$`,
  String.raw`\s+gần (đây|tôi|nhà)$`,
  String.raw`\s+đăng nhập$`,
  String.raw`\s+review$`,
  String.raw`\s+là gì$`,
  String.raw`\s+vs\.?$`,
  String.raw`\s+chính hãng$`,
  String.raw`\s+(20\d\d)$`,
].map((p) => compilePattern(p, { ignoreCase: true, global: true }));

const JOURNEY_MEANING = {
  TOFU: "Awareness - phát hiện vấn đề, tìm hiểu",
  MOFU: "Consideration - đánh giá, so sánh giải pháp",
  BOFU: "Decision - quyết định mua/hành động",
};

const HEADER_STYLE = { bold: true, color: "FFFFFF", fill: "2E5BFF", align: "center", valign: "center" };

const INTENT_COLUMNS = [
  "Keyword", "Volume", "Primary_Intent", "Journey_Stage", "Sub_Intent",
  "Confidence", "Reasoning", "Industry", "Content_Type", "SERP_Features",
  "Pain_Points", "Content_Gap", "H1_Suggestion",
];

const test = (pattern, text) => compilePattern(pattern).test(text);

// ============================================================
// Phân loại intent
// ============================================================

/** Chữ thường, NFC, gọn khoảng trắng. */
export function normalize(text) {
  return String(text)
    .normalize("NFC")
    .toLowerCase()
    .replace(EDGE_SPACE, "")
    .replace(SPACE_RUN, " ");
}

/** Suy luận ngành từ keyword; hoà điểm lấy ngành khai báo trước. */
export function detectIndustry(keyword) {
  const text = normalize(keyword);
  const scores = new Map();
  for (const [industry, signals] of Object.entries(INDUSTRY_KEYWORDS)) {
    for (const signal of signals) {
      if (text.includes(signal)) scores.set(industry, (scores.get(industry) ?? 0) + 1);
    }
  }
  if (!scores.size) return "Generic";
  let best = null;
  let bestScore = -Infinity;
  for (const [industry, score] of scores) {
    if (score > bestScore) {
      best = industry;
      bestScore = score;
    }
  }
  return best;
}

function matchPatterns(text, table) {
  for (const [pattern, sub] of table) {
    if (test(pattern, text)) return { matched: true, sub };
  }
  return { matched: false, sub: null };
}

function findBrand(text) {
  for (const brand of NAVIGATIONAL_BRANDS) {
    if (test(String.raw`\b${brand}\b`, text)) return brand;
  }
  return null;
}

function buildResult(primary, sub, confidence, reasons) {
  return {
    primary_intent: primary,
    sub_intent: sub || "General",
    journey: DEFAULT_JOURNEY[primary] ?? "MOFU",
    confidence,
    reasoning: reasons.join(" | "),
  };
}

/**
 * Trả về { primary_intent, sub_intent, journey, confidence, reasoning }.
 * Thứ tự ưu tiên: Local → Transactional → Comparison → Commercial → Navigational → Informational.
 */
export function classifyIntent(keyword) {
  const text = normalize(keyword);

  for (const pattern of LOCAL_PATTERNS) {
    if (!test(pattern, text)) continue;
    let sub = "Local-search";
    if ([String.raw`\bgiá\b`, String.raw`\bbao nhiêu\b`, String.raw`\bchi phí\b`].some((p) => test(p, text))) {
      sub = "Local-pricing";
    } else if ([String.raw`\bđặt lịch\b`, String.raw`\bbook\b`, String.raw`\btư vấn\b`].some((p) => test(p, text))) {
      sub = "Local-booking";
    }
    return buildResult("Local", sub, "High", [`Match pattern Local: '${pattern}'`]);
  }

  const groups = [
    ["Transactional", TRANSACTIONAL_PATTERNS],
    ["Comparison", COMPARISON_PATTERNS],
    ["Commercial", COMMERCIAL_PATTERNS],
  ];
  for (const [primary, table] of groups) {
    const { matched, sub } = matchPatterns(text, table);
    if (matched) return buildResult(primary, sub, "High", [`Match pattern ${primary} → sub-intent: ${sub}`]);
  }

  const brand = findBrand(text);
  const nav = matchPatterns(text, NAVIGATIONAL_PATTERNS);
  if (nav.matched) return buildResult("Navigational", nav.sub, "High", ["Match Navigational pattern (login/homepage)"]);
  if (brand) {
    const rest = text.replace(compilePattern(String.raw`\b${brand}\b`, { global: true }), "").replace(EDGE_SPACE, "");
    const restWords = rest.split(SPACE_RUN).filter(Boolean);
    if (!rest || restWords.length <= 1) {
      return buildResult("Navigational", "Brand-search", "High", [`Brand '${brand}' đứng đơn lẻ → Navigational`]);
    }
    return buildResult("Commercial", "Pros-Cons", "Medium", [
      `Brand '${brand}' + spec → Commercial (đang nghiên cứu sản phẩm)`,
    ]);
  }

  const info = matchPatterns(text, INFORMATIONAL_PATTERNS);
  if (info.matched) return buildResult("Informational", info.sub, "High", [`Match pattern Informational → sub-intent: ${info.sub}`]);

  if (text.split(SPACE_RUN).filter(Boolean).length <= 2) {
    return buildResult("Commercial", "Review", "Low", [
      "Keyword ngắn không match pattern; mặc định Commercial (user đang nghiên cứu)",
    ]);
  }
  return buildResult("Informational", "General-info", "Low", [
    "Không match pattern rõ ràng; mặc định Informational (long-tail không có tín hiệu mua)",
  ]);
}

// ============================================================
// Nội dung đề xuất
// ============================================================

function isUpper(word) {
  return word !== word.toLowerCase() && word === word.toUpperCase();
}

function capitalize(word) {
  const first = String.fromCodePoint(word.codePointAt(0));
  return first.toUpperCase() + word.slice(first.length).toLowerCase();
}

/** Viết hoa chữ cái đầu mỗi từ (giữ từ viết hoa toàn bộ). */
export function keywordTitle(keyword) {
  return keyword
    .split(SPACE_RUN)
    .filter(Boolean)
    .map((w) => (isUpper(w) ? w : capitalize(w)))
    .join(" ");
}

/** Bỏ từ tín hiệu đầu/cuối để H1 không bị lặp. */
export function keywordClean(keyword) {
  let cleaned = keyword.replace(EDGE_SPACE, "");
  const lower = cleaned.toLowerCase();
  for (const re of LEADING_STRIPS) {
    const m = re.exec(lower);
    if (m) {
      cleaned = cleaned.slice(m[0].length);
      break;
    }
  }
  for (const re of TRAILING_STRIPS) cleaned = cleaned.replace(re, "");
  return cleaned.replace(EDGE_SPACE, "");
}

export function generateH1(keyword, primary, sub, year) {
  const template = H1_MAP[pairKey(primary, sub)] ?? "{kw_title} - thông tin chi tiết [{year}]";
  const cleaned = keywordClean(keyword);
  return template
    .replaceAll("{kw_title}", () => keywordTitle(cleaned))
    .replaceAll("{kw_clean}", () => cleaned)
    .replaceAll("{year}", () => String(year));
}

function painPoints(industry) {
  return (PAIN_POINTS_BY_INDUSTRY[industry] ?? PAIN_POINTS_BY_INDUSTRY.Generic).slice(0, 5);
}

function contentGap(primary, sub) {
  if (primary === "Comparison") {
    return [
      "Bảng so sánh đa chiều (≥5 tiêu chí, ≥3 lựa chọn)",
      "Video so sánh trực quan",
      "Calculator/Tool tương tác giúp user ước tính",
    ];
  }
  if (primary === "Transactional" && sub === "Pricing") {
    return [
      "Bảng giá minh bạch chi tiết (đối thủ thường giấu)",
      "Calculator/Tool tính chi phí theo từng case",
      "FAQ chi tiết về chi phí phát sinh",
    ];
  }
  if (primary === "Local") {
    return [
      "Local-specific content (data theo từng quận/thành phố)",
      "Bảng giá minh bạch chi tiết",
      "Review tổng hợp từ nhiều nguồn (Google, Facebook, forum)",
    ];
  }
  if (primary === "Commercial") {
    return [
      "Case study thật từ khách hàng có hình ảnh trước/sau",
      "Review tổng hợp từ nhiều nguồn",
      "Hướng dẫn xử lý tình huống xấu",
    ];
  }
  if (primary === "Informational") {
    if (sub === "How-to") {
      return [
        "Video hướng dẫn từng bước trực quan",
        "Infographic tóm tắt quy trình",
        "FAQ chi tiết 20+ câu",
      ];
    }
    return [
      "Expert interview / quote chuyên gia",
      "Original research / khảo sát số liệu mới",
      "Updated content theo năm/tháng",
    ];
  }
  return CONTENT_GAP_GENERIC.slice(0, 3);
}

/** Phân tích một keyword; `year` là năm chèn vào H1. */
export function analyzeKeyword(keyword, volume = null, year = new Date().getFullYear()) {
  const cls = classifyIntent(keyword);
  const primary = cls.primary_intent;
  const sub = cls.sub_intent;
  const industry = detectIndustry(keyword);
  const key = pairKey(primary, sub);
  const result = {
    Keyword: keyword,
    Primary_Intent: primary,
    Journey_Stage: cls.journey,
    Sub_Intent: sub,
    Confidence: cls.confidence,
    Reasoning: cls.reasoning,
    Industry: industry,
    Content_Type: CONTENT_TYPE_MAP[key] ?? "Blog post",
    SERP_Features: (SERP_MAP[key] ?? ["Featured Snippet", "People Also Ask"]).join("; "),
    Pain_Points: painPoints(industry).join("; "),
    Content_Gap: contentGap(primary, sub).join("; "),
    H1_Suggestion: generateH1(keyword, primary, sub, year),
  };
  if (volume !== null && volume !== undefined) result.Volume = volume;
  return result;
}

// ============================================================
// Số liệu: đếm và làm tròn như Python
// ============================================================

/** Counter.most_common(): giảm dần theo số đếm, hoà thì giữ thứ tự xuất hiện. */
export function mostCommon(values) {
  const counts = new Map();
  for (const v of values) counts.set(v, (counts.get(v) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1]);
}

/** f"{x:.{digits}f}" của Python: làm tròn half-even trên giá trị nhị phân chính xác. */
export function formatFixed(x, digits) {
  const exact = x.toFixed(100);
  const dot = exact.indexOf(".");
  const tail = exact.slice(dot + 1 + digits);
  if (!/^50*$/.test(tail)) return x.toFixed(digits);
  const kept = exact.slice(0, dot + 1 + digits).replace(/\.$/, "");
  const lastDigit = Number(kept.replace(".", "").slice(-1));
  if (lastDigit % 2 === 0) return kept;
  return Number(x).toFixed(digits);
}

const pct = (part, total, digits = 1) => formatFixed((part / total) * 100, digits);

// ============================================================
// Đọc input
// ============================================================

/** Python `int(float(v))`; null nếu không phải số hữu hạn. */
function toVolume(value) {
  if (value === null || value === undefined) return null;
  let n;
  if (typeof value === "number") n = value;
  else if (typeof value === "boolean") n = value ? 1 : 0;
  else {
    const text = String(value).trim();
    if (!/^[+-]?(\d+(_\d+)*\.?(\d+(_\d+)*)?|\.\d+(_\d+)*)([eE][+-]?\d+)?$/.test(text)) return null;
    n = Number(text.replaceAll("_", ""));
  }
  return Number.isFinite(n) ? Math.trunc(n) : null;
}

/** Trả về [{ keyword, volume }]; input không phải file thì coi là một keyword. */
export function readInput(input) {
  if (!fs.existsSync(input)) return [{ keyword: input.replace(EDGE_SPACE, ""), volume: null }];
  const ext = path.extname(input).toLowerCase();
  if (![".csv", ".xlsx", ".xls"].includes(ext)) throw new Error(`Định dạng file không hỗ trợ: ${ext || "(không có đuôi)"}`);
  const table = readTable(input, {
    match: "exact",
    detectVolume: true,
    keywordCandidates: KEYWORD_CANDIDATES,
    volumeCandidates: VOLUME_CANDIDATES,
  });
  const rows = [];
  for (const row of table.rows) {
    const raw = row[table.keywordIndex];
    if (raw === null || raw === undefined) continue;
    const keyword = String(raw).replace(EDGE_SPACE, "");
    if (!keyword || keyword.toLowerCase() === "nan") continue;
    rows.push({ keyword, volume: table.volumeIndex >= 0 ? toVolume(row[table.volumeIndex]) : null });
  }
  return rows;
}

// ============================================================
// Output
// ============================================================

/** Python `df.nlargest(5, "Volume")`: bỏ NaN, giảm dần, hoà thì giữ thứ tự gốc. */
function topRows(rows, hasVolume) {
  if (hasVolume && rows.some((r) => r.Volume !== undefined)) {
    return rows
      .filter((r) => r.Volume !== undefined)
      .map((r, i) => [r, i])
      .sort((a, b) => b[0].Volume - a[0].Volume || a[1] - b[1])
      .slice(0, 5)
      .map(([r]) => r);
  }
  return rows.slice(0, 5);
}

function summarySheet(records) {
  const total = records.length;
  const blank = [null, null, null, null];
  const rows = [["Category", "Item", "Count", "Pct"], ["TOTAL", "Tổng số keyword", total, "100%"], blank];
  const section = (title, values, last = false) => {
    rows.push([title, null, null, null]);
    for (const [k, v] of mostCommon(values)) rows.push([null, k, v, `${pct(v, total)}%`]);
    if (!last) rows.push(blank);
  };
  section("PRIMARY INTENT", records.map((r) => r.Primary_Intent));
  section("JOURNEY STAGE", records.map((r) => r.Journey_Stage));
  section("CONTENT TYPE", records.map((r) => r.Content_Type));
  section("INDUSTRY", records.map((r) => r.Industry), true);
  return rows;
}

function recommendationSheet(records, hasVolume) {
  const rows = [["Priority", "Item", "Detail"]];
  const stages = [
    ["BOFU", "1. Quick Wins (BOFU)", "Top BOFU keywords - tạo landing page ngay"],
    ["MOFU", "2. Nurture (MOFU)", "Content review/comparison để chuyển đổi"],
    ["TOFU", "3. Awareness (TOFU)", "Pillar content - xây thẩm quyền chủ đề"],
  ];
  for (const [stage, priority, item] of stages) {
    const group = records.filter((r) => r.Journey_Stage === stage);
    if (!group.length) continue;
    if (stage !== "BOFU") rows.push([null, null, null]);
    rows.push([priority, item, null]);
    for (const r of topRows(group, hasVolume)) rows.push([null, r.Keyword, r.H1_Suggestion]);
  }
  return rows;
}

const cellLength = (value) => (value === null || value === undefined || value === "" || value === 0 ? 0 : [...String(value)].length);

function toSheet(name, rows) {
  const widths = rows[0].map((_, col) => Math.min(Math.max(...rows.map((r) => cellLength(r[col]))) + 2, 50));
  return {
    name,
    rows: rows.map((row, i) => (i === 0 ? row.map((v) => ({ v, style: HEADER_STYLE })) : row)),
    colWidths: widths,
    freeze: "A2",
  };
}

export function buildWorkbook(records) {
  const hasVolume = records.some((r) => r.Volume !== undefined);
  const columns = INTENT_COLUMNS.filter((c) => c !== "Volume" || hasVolume);
  const intentRows = [columns, ...records.map((r) => columns.map((c) => r[c] ?? null))];
  return writeWorkbook([
    toSheet("Intent_Analysis", intentRows),
    toSheet("Summary", summarySheet(records)),
    toSheet("Recommendations", recommendationSheet(records, hasVolume)),
  ]);
}

export function buildMarkdown(records, topic, date) {
  const total = records.length;
  const intents = mostCommon(records.map((r) => r.Primary_Intent));
  const journeys = mostCommon(records.map((r) => r.Journey_Stage));
  const intentCount = new Map(intents);
  const journeyCount = new Map(journeys);
  const topIntent = intents.length ? intents[0][0] : "N/A";
  const topJourney = journeys.length ? journeys[0][0] : "N/A";

  const lines = [`# Search Intent Analysis: ${topic}`, "", `**Phân tích:** ${total} keyword | **Ngày:** ${date}`, ""];
  lines.push("## Tóm tắt nhanh", "");
  if (total === 1) {
    const r = records[0];
    lines.push(
      `Keyword **"${r.Keyword}"** thuộc nhóm **${r.Primary_Intent}** ` +
        `(${r.Journey_Stage} stage), sub-intent **${r.Sub_Intent}** ` +
        `với mức tự tin **${r.Confidence}**. ` +
        `Đề xuất content type: **${r.Content_Type}**.`,
    );
  } else {
    lines.push(
      `Bộ ${total} keyword chủ yếu thuộc nhóm **${topIntent}** ` +
        `(${intentCount.get(topIntent)} keyword, ` +
        `${pct(intentCount.get(topIntent), total, 0)}%), ` +
        `giai đoạn **${topJourney}** chiếm phần lớn ` +
        `(${pct(journeyCount.get(topJourney), total, 0)}%).`,
    );
  }
  lines.push("");

  lines.push("## Phân bố Intent", "", "| Primary Intent | Số lượng | % |", "|----------------|----------|---|");
  for (const [k, v] of intents) lines.push(`| ${k} | ${v} | ${pct(v, total)}% |`);
  lines.push("");

  lines.push("## Customer Journey Map", "", "| Stage | Số keyword | % | Ý nghĩa |", "|-------|-----------|---|---------|");
  for (const k of ["TOFU", "MOFU", "BOFU"]) {
    const v = journeyCount.get(k) ?? 0;
    lines.push(`| ${k} | ${v} | ${total ? pct(v, total) : "0.0"}% | ${JOURNEY_MEANING[k]} |`);
  }
  lines.push("");

  lines.push("## Phân tích chi tiết từng keyword", "");
  const cap = Math.min(total, 50);
  if (total > 50) lines.push(`_(Hiển thị ${cap}/${total} keyword đầu tiên - xem đầy đủ trong file Excel)_`, "");
  for (const r of records.slice(0, cap)) {
    lines.push(
      `### ${r.Keyword}`,
      "",
      `- **Primary Intent:** ${r.Primary_Intent} (${r.Journey_Stage})`,
      `- **Sub-intent:** ${r.Sub_Intent}`,
      `- **Confidence:** ${r.Confidence}`,
      `- **Reasoning:** ${r.Reasoning}`,
      `- **Content Type đề xuất:** ${r.Content_Type}`,
      `- **SERP Features dự đoán:** ${r.SERP_Features}`,
      `- **H1 đề xuất:** ${r.H1_Suggestion}`,
      "",
      "**Pain points & Questions tiềm ẩn:**",
      ...r.Pain_Points.split("; ").map((p) => `- ${p}`),
      "",
      "**Content Gap (cơ hội tạo lợi thế):**",
      ...r.Content_Gap.split("; ").map((g) => `- ${g}`),
      "",
    );
  }

  lines.push("## Action Plan đề xuất", "");
  const plans = [
    ["BOFU", "### Ưu tiên 1: Quick Wins (BOFU - ra tiền nhanh)"],
    ["MOFU", "### Ưu tiên 2: Nurture (MOFU - dẫn dắt chuyển đổi)"],
    ["TOFU", "### Ưu tiên 3: Awareness (TOFU - xây thẩm quyền chủ đề)"],
  ];
  for (const [stage, title] of plans) {
    const group = records.filter((r) => r.Journey_Stage === stage);
    if (!group.length) continue;
    lines.push(title, "");
    for (const r of group.slice(0, 5)) lines.push(`- **${r.Keyword}** → ${r.Content_Type} | H1: *${r.H1_Suggestion}*`);
    lines.push("");
  }
  lines.push("---", "", "_Generated by **search-intent-analyzer** skill_");
  return lines.join("\n");
}

/** Slug an toàn cho tên file (bỏ dấu, chỉ a-z0-9 và gạch ngang). */
export function slugify(text, maxLen = 40) {
  const slug = text
    .normalize("NFD")
    .replace(/\p{Mn}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug.slice(0, maxLen) || "keyword";
}

// ============================================================
// CLI
// ============================================================

const USAGE = `Dùng: node analyze-intent.mjs --input <keyword|file.csv|file.xlsx> --output-dir <thư mục>
  [--slug <slug>] [--date YYYY-MM-DD] [--map] [--quiet]`;

function localToday() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function fail(message) {
  process.stderr.write(`LỖI: ${message}\n`);
  process.exit(1);
}

function main(argv) {
  let args;
  try {
    args = parseArgs({
      args: argv,
      options: {
        input: { type: "string" },
        "output-dir": { type: "string" },
        slug: { type: "string" },
        date: { type: "string" },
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
  if (!args.input || !args["output-dir"]) return fail(`thiếu --input hoặc --output-dir\n${USAGE}`);

  const date = args.date ?? localToday();
  const dateMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  const parsed = dateMatch && new Date(Date.UTC(+dateMatch[1], +dateMatch[2] - 1, +dateMatch[3]));
  if (!parsed || parsed.toISOString().slice(0, 10) !== date) return fail(`--date phải có dạng YYYY-MM-DD hợp lệ, nhận được "${date}"`);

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

  let rows;
  try {
    rows = readInput(args.input);
  } catch (error) {
    return fail(error.message);
  }
  if (!rows.length) return fail("không có keyword nào để phân tích.");

  const year = Number(date.slice(0, 4));
  const records = rows.map((r) => analyzeKeyword(r.keyword, r.volume, year));
  const slug = slugify(args.slug ?? rows[0].keyword);
  const topic = records.length === 1 ? records[0].Keyword : `${rows[0].keyword} (và ${records.length - 1} keyword khác)`;

  const outDir = args["output-dir"];
  fs.mkdirSync(outDir, { recursive: true });
  const stem = `search_intent_${slug}_${date.replaceAll("-", "")}`;
  const xlsxPath = path.join(outDir, `${stem}.xlsx`);
  const mdPath = path.join(outDir, `${stem}.md`);
  fs.writeFileSync(xlsxPath, buildWorkbook(records));
  fs.writeFileSync(mdPath, buildMarkdown(records, topic, date));

  const out = [`OK: phân tích ${records.length} keyword`];
  out.push(`XLSX: ${args.quiet ? path.basename(xlsxPath) : xlsxPath}`);
  out.push(`MD:   ${args.quiet ? path.basename(mdPath) : mdPath}`);
  out.push("", "Intent distribution:");
  for (const [k, v] of mostCommon(records.map((r) => r.Primary_Intent))) out.push(`  ${k}: ${v}`);
  process.stdout.write(`${out.join("\n")}\n`);

  if (mapFile) {
    const mapRows = records.map((r) => ({
      keyword: r.Keyword,
      primary: r.Primary_Intent,
      journey: r.Journey_Stage,
      sub: r.Sub_Intent,
      confidence: r.Confidence,
    }));
    let result;
    try {
      result = updateMap(mapFile, (map) => updateIntent(map, mapRows), { mustExist: true });
    } catch (error) {
      return fail(error.message);
    }
    const lines = [`\nBản đồ từ khoá: cập nhật ${result.updated} keyword`];
    if (result.unmatched.length) {
      lines.push(`Không khớp ${result.unmatched.length} keyword:`);
      for (const u of result.unmatched) lines.push(`  - ${u.keyword}: ${u.reason}`);
    }
    process.stdout.write(`${lines.join("\n")}\n`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  main(process.argv.slice(2));
}
