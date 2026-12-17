#!/usr/bin/env node
/**
 * keyword-map: đọc/chọn từ khoá từ `.editorial/keyword-map.json`.
 *
 *   node keyword-map.mjs show [--id <id>] [--json]
 *   node keyword-map.mjs next [--json]
 *   node keyword-map.mjs plan --id <id> planned|skipped|clear      (lệnh ghi duy nhất)
 *   node keyword-map.mjs export --output map.xlsx
 *
 * Trạng thái bài (none/draft/live) được suy ra từ frontmatter các bài viết, không lưu trong map.
 */
import fs from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";
import { pathToFileURL } from "node:url";
import { buildArticleIndex } from "./lib/article-index.mjs";
import { loadMap, resolveMapLocation, updateMap } from "./lib/keyword-map.mjs";
import { writeWorkbook } from "./lib/xlsx.mjs";

const USAGE = `Dùng: node keyword-map.mjs <lệnh> [tuỳ chọn]
  show [--id <id>] [--json]             liệt kê entry kèm trạng thái bài (none|draft|live)
  next [--json]                         từ khoá kế tiếp nên viết
  plan --id <id> planned|skipped|clear  đặt kế hoạch cho một từ khoá
  export --output map.xlsx              xuất bản đồ ra Excel`;

class CliError extends Error {}

function locate() {
  const location = resolveMapLocation(process.cwd());
  if (!fs.existsSync(location.packDir)) {
    throw new CliError(`không tìm thấy thư mục .editorial (tìm từ ${process.cwd()} lên tới gốc git); chạy từ thư mục repo của site.`);
  }
  process.stderr.write(`Site pack: ${location.packDir}\n`);
  return location;
}

function loadExisting(location) {
  const map = loadMap(location.file);
  if (!map) throw new CliError(`chưa có bản đồ từ khoá (${location.file}); chạy keyword-cleaner --map trước`);
  return map;
}

const byVolume = (a, b) => (b.volume ?? -Infinity) - (a.volume ?? -Infinity);

/** Eligible entries for `next`, best first. */
export function candidates(map, articles) {
  return [...map.keywords]
    .filter(([id, e]) => !e.removed && e.plan !== "skipped" && e.cluster?.eligible !== false && articles.status(id) === "none")
    .sort(([, a], [, b]) => (b.plan === "planned") - (a.plan === "planned") || byVolume(a, b) || a.keyword.localeCompare(b.keyword, "vi"));
}

function view(id, e, articles) {
  return { id, keyword: e.keyword, volume: e.volume, cluster: e.cluster, intent: e.intent, plan: e.plan, removed: e.removed, articleStatus: articles.status(id) };
}

function cell(v) {
  return v === null || v === undefined ? "-" : String(v);
}

function line(v) {
  return `${v.id}  ${v.articleStatus.padEnd(5)}  ${cell(v.volume).padStart(8)}  ${v.plan ?? "-"}${v.removed ? " (removed)" : ""}  ${v.keyword}`;
}

function run(argv) {
  const [command, ...rest] = argv;
  if (!command || command === "--help" || command === "-h") {
    process.stdout.write(`${USAGE}\n`);
    return command ? 0 : 1;
  }
  const { values, positionals } = parseArgs({
    args: rest,
    options: { id: { type: "string" }, json: { type: "boolean" }, output: { type: "string" } },
    allowPositionals: true,
  });
  const out = (text) => process.stdout.write(text);

  switch (command) {
    case "show": {
      const location = locate();
      const map = loadExisting(location);
      const articles = buildArticleIndex(location.packDir);
      if (values.id) {
        const e = map.keywords.get(values.id);
        if (!e) throw new CliError(`không có id ${values.id} trong bản đồ`);
        const v = view(values.id, e, articles);
        out(values.json ? `${JSON.stringify(v, null, 2)}\n` : `${line(v)}\n`);
      } else {
        const all = [...map.keywords].map(([id, e]) => view(id, e, articles));
        out(values.json ? `${JSON.stringify(all, null, 2)}\n` : all.map((v) => `${line(v)}\n`).join(""));
      }
      return 0;
    }
    case "next": {
      const location = locate();
      const map = loadExisting(location);
      const articles = buildArticleIndex(location.packDir);
      const first = candidates(map, articles)[0];
      if (!first) throw new CliError("không còn từ khoá nào để viết (hết entry đủ điều kiện).");
      const [id, e] = first;
      if (values.json) out(`${JSON.stringify({ id, keyword: e.keyword, volume: e.volume, cluster: e.cluster, intent: e.intent }, null, 2)}\n`);
      else out(`${id}  ${e.keyword}  (volume ${cell(e.volume)})\n`);
      return 0;
    }
    case "plan": {
      const value = positionals[0];
      if (!values.id || !["planned", "skipped", "clear"].includes(value)) throw new CliError(`cần --id <id> và một trong planned|skipped|clear\n${USAGE}`);
      const location = locate();
      loadExisting(location);
      updateMap(location.file, (map) => {
        const e = map.keywords.get(values.id);
        if (!e) throw new CliError(`không có id ${values.id} trong bản đồ`);
        e.plan = value === "clear" ? null : value;
      }, { mustExist: true });
      out(`${values.id}: plan = ${value === "clear" ? "(trống)" : value}\n`);
      return 0;
    }
    case "export": {
      if (!values.output) throw new CliError(`cần --output <file.xlsx>\n${USAGE}`);
      const location = locate();
      const map = loadExisting(location);
      const articles = buildArticleIndex(location.packDir);
      const header = ["id", "keyword", "aliases", "volume", "cluster_role", "cluster_level", "child_pillar", "eligible", "intent", "journey", "sub_intent", "confidence", "plan", "article_status", "removed"];
      const rows = [...map.keywords].sort(([, a], [, b]) => byVolume(a, b) || a.keyword.localeCompare(b.keyword, "vi")).map(([id, e]) => [
        id, e.keyword, e.aliases.join(" | "), e.volume, e.cluster?.role ?? null, e.cluster?.level ?? null, e.cluster?.childPillar ?? null,
        e.cluster ? e.cluster.eligible : null, e.intent?.primary ?? null, e.intent?.journey ?? null, e.intent?.sub ?? null, e.intent?.confidence ?? null,
        e.plan, articles.status(id), e.removed ? (e.removed.reason ?? "removed") : null,
      ]);
      fs.mkdirSync(path.dirname(path.resolve(values.output)), { recursive: true });
      fs.writeFileSync(values.output, writeWorkbook([{ name: "Keywords", rows: [header, ...rows], freeze: "A2" }]));
      out(`Đã xuất ${rows.length} từ khoá: ${values.output}\n`);
      return 0;
    }
    default:
      throw new CliError(`lệnh không hợp lệ: ${command}\n${USAGE}`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  try {
    process.exitCode = run(process.argv.slice(2));
  } catch (error) {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 1;
  }
}
