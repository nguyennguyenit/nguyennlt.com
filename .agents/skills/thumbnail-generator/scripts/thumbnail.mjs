#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { findSitePack, readSiteConfig, siteRoot, SITE_DIR, SITE_FILES } from "../../blog-write/scripts/lib/site-pack.mjs";
import { findBrowser } from "./lib/browser.mjs";
import { readImageSize, sniffMime } from "./lib/image-header.mjs";
import { buildPage, parseDump, toDataUrl } from "./lib/page.mjs";

const HEX = /^#[0-9a-fA-F]{6}$/;
const FORMATS = ["png", "webp"];
const USAGE = `Dùng:
  thumbnail.mjs init --ratio 16:9 --width 1200 --primary #0B3D6E --accent #FFC531 --text #FFFFFF [--logo file] [--background file]
  thumbnail.mjs render --title "..." --photo file [--out path] [--format png|webp] [--slug slug] [--html] [--json]`;

class UsageError extends Error {}

export function parseArgs(argv) {
  const flags = {};
  const bool = new Set(["html", "json"]);
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (!arg.startsWith("--")) throw new UsageError(`Tham số không hợp lệ: ${arg}`);
    const key = arg.slice(2);
    if (bool.has(key)) flags[key] = true;
    else {
      if (i + 1 >= argv.length) throw new UsageError(`Thiếu giá trị cho --${key}`);
      flags[key] = argv[(i += 1)];
    }
  }
  return flags;
}

export function parseRatio(text) {
  const match = /^(\d+(?:\.\d+)?)(?::(\d+(?:\.\d+)?))?$/.exec(String(text ?? ""));
  const ratio = match ? Number(match[1]) / Number(match[2] ?? 1) : NaN;
  if (!(ratio > 0.2 && ratio < 6)) throw new UsageError(`--ratio không hợp lệ: ${text} (ví dụ 16:9, 1.91:1, 4:3)`);
  return ratio;
}

export function slugify(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function mix(hex, factor) {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => Math.min(255, Math.round(c * factor)));
  return `#${ch.map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}

function waveSegments(w, h) {
  const edge = Math.round(w * 0.14);
  const amp = Math.round(w * 0.06);
  const n = 4;
  const seg = h / n;
  let d = "";
  for (let k = 0; k < n; k += 1) {
    const mid = h - (k + 0.5) * seg;
    const end = h - (k + 1) * seg;
    d += ` Q ${edge + (k % 2 ? amp : -amp) * 2} ${round1(mid)} ${edge} ${round1(end)}`;
  }
  return { edge, d };
}

/** Closed photo mask with a wavy left edge, in coordinates relative to the photo region. */
export function wavePath(w, h) {
  const { edge, d } = waveSegments(w, h);
  return `M ${edge} 0 L ${w} 0 L ${w} ${h} L ${edge} ${h}${d} Z`;
}

function round1(n) {
  return Math.round(n * 10) / 10;
}

export function buildTemplate({ width, height, background, backgroundSha256, logoFile }) {
  const photoX = Math.round(width * 0.5);
  return {
    schemaVersion: 1,
    width,
    height,
    background,
    backgroundSha256,
    photo: { x: photoX, y: 0, w: width - photoX, h: height, maskPath: wavePath(width - photoX, height) },
    title: {
      x: Math.round(width * 0.06),
      y: Math.round(height * 0.18),
      w: Math.round(width * 0.44),
      h: Math.round(height * 0.64),
      maxLines: 4,
      minSize: Math.round(height * 0.055),
      maxSize: Math.round(height * 0.12),
      color: "#FFFFFF",
      accentColor: "#FFC531",
      font: { family: "Be Vietnam Pro", weight: 800 },
    },
    logo: {
      x: width - Math.round(width * 0.04) - Math.round(width * 0.18),
      y: Math.round(height * 0.04),
      w: Math.round(width * 0.18),
      h: Math.round(height * 0.13),
      file: logoFile,
    },
  };
}

/** Brand background: gradient, accent wave line beside the photo, polka dots and "+" marks. No text, no logo. */
export function backgroundSvg({ width, height, primary, accent, template }) {
  const px = template.photo.x;
  const { edge, d: curve } = waveSegments(template.photo.w, height);
  const wave = `M ${edge} ${height}${curve}`;
  const offset = Math.round(width * 0.02);
  const dot = Math.max(2, Math.round(width * 0.004));
  const gap = Math.round(width * 0.03);
  const dots = [];
  for (let r = 0; r < 3; r += 1) {
    for (let c = 0; c < 6; c += 1) {
      dots.push(`<circle cx="${Math.round(width * 0.06 + c * gap)}" cy="${Math.round(height * 0.06 + r * gap)}" r="${dot}" fill="${accent}" fill-opacity="0.55"/>`);
    }
  }
  const arm = Math.round(width * 0.012);
  const plus = (cx, cy) =>
    `<path d="M ${cx - arm} ${cy} H ${cx + arm} M ${cx} ${cy - arm} V ${cy + arm}" stroke="${accent}" stroke-width="${Math.max(2, dot)}" stroke-linecap="round"/>`;
  const stroke = Math.max(3, Math.round(width * 0.008));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${primary}"/><stop offset="1" stop-color="${mix(primary, 0.7)}"/></linearGradient></defs>
<rect width="${width}" height="${height}" fill="url(#g)"/>
<path transform="translate(${px - offset} 0)" d="${wave}" fill="none" stroke="${accent}" stroke-width="${stroke}" stroke-linejoin="round"/>
${dots.join("\n")}
${plus(Math.round(width * 0.07), Math.round(height * 0.92))}
${plus(Math.round(width * 0.46), Math.round(height * 0.92))}
${plus(Math.round(width * 0.47), Math.round(height * 0.08))}
</svg>
`;
}

function sha256(buffer) {
  return crypto.createHash("sha256").update(buffer).digest("hex");
}

function sitePack(create) {
  const found = findSitePack();
  if (found) return found;
  if (!create) throw new UsageError("Không thấy .editorial/ — chạy `thumbnail.mjs init` ở thư mục gốc site trước.");
  return path.join(process.cwd(), SITE_DIR);
}

function readImage(file, label, allowed) {
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) throw new UsageError(`Không thấy file ${label}: ${file}`);
  const buffer = fs.readFileSync(file);
  const mime = sniffMime(buffer);
  if (!mime || !allowed.includes(mime)) throw new UsageError(`${label} phải là ${allowed.map((m) => m.split("/")[1]).join("/")}: ${file}`);
  return { buffer, mime };
}

const RASTER_OR_SVG = ["image/png", "image/jpeg", "image/webp", "image/svg+xml"];

function placeholderPhoto(primary, accent) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800"><defs><linearGradient id="p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${accent}"/><stop offset="1" stop-color="${mix(primary, 1.4)}"/></linearGradient></defs><rect width="800" height="800" fill="url(#p)"/><circle cx="400" cy="330" r="150" fill="#ffffff" fill-opacity="0.35"/><rect x="200" y="520" width="400" height="160" rx="80" fill="#ffffff" fill-opacity="0.35"/></svg>`;
  return { buffer: Buffer.from(svg), mime: "image/svg+xml" };
}

// Under CPU load headless Chrome sometimes dumps the DOM before the page's async font/image work finished
// (observed ~40% of runs with 16 parallel renders; a zero-delay keep-alive task chain did not prevent it),
// so an unfinished page is retried before reporting failure.
const ATTEMPTS = 4;

function runBrowser(browser, html) {
  const work = fs.mkdtempSync(path.join(os.tmpdir(), "seokit-thumb-"));
  try {
    const page = path.join(work, "page.html");
    fs.writeFileSync(page, html);
    let lastError;
    for (let attempt = 1; attempt <= ATTEMPTS; attempt += 1) {
      const run = spawnSync(
        browser,
        [
          "--headless=new",
          "--disable-gpu",
          "--no-first-run",
          "--disable-extensions",
          // A fresh profile otherwise asks macOS Keychain for "Chrome Safe Storage", which pops a dialog from headless runs.
          "--use-mock-keychain",
          "--password-store=basic",
          `--user-data-dir=${path.join(work, `profile${attempt}`)}`,
          "--virtual-time-budget=15000",
          "--dump-dom",
          pathToFileURL(page).href,
        ],
        { encoding: "utf8", maxBuffer: 256 * 1024 * 1024, timeout: 90000 },
      );
      if (run.error) throw new Error(`Không chạy được trình duyệt ${browser}: ${run.error.message}`);
      try {
        return parseDump(run.stdout ?? "");
      } catch (error) {
        lastError = error;
        if (!/thiếu data-done/.test(error.message)) throw error;
      }
    }
    throw new Error(`Trình duyệt không render xong sau ${ATTEMPTS} lần thử (trang chưa ghi data-done). Thử lại khi máy rảnh hơn, hoặc dùng --html để tải ảnh bằng tay.`);
  } finally {
    fs.rmSync(work, { recursive: true, force: true });
  }
}

/** Render `data` to `out`; falls back to `<out>.html` (download button) when no browser or `forceHtml`. */
export function renderToFile({ data, out, forceHtml = false, env = process.env }) {
  const browser = forceHtml ? null : findBrowser({ env });
  if (!browser) {
    const htmlFile = `${out}.html`;
    fs.mkdirSync(path.dirname(htmlFile), { recursive: true });
    fs.writeFileSync(htmlFile, buildPage({ ...data, filename: path.basename(out) }, { interactive: true }));
    return { mode: "html", file: htmlFile };
  }
  const { dataUrl, meta, scripts } = runBrowser(browser, buildPage({ ...data, filename: path.basename(out) }));
  const bytes = Buffer.from(dataUrl.slice(dataUrl.indexOf(",") + 1), "base64");
  const size = readImageSize(bytes);
  if (!size || size.width !== data.width || size.height !== data.height || size.format !== data.format) {
    throw new Error(`Ảnh xuất ra sai kích thước/định dạng: nhận ${JSON.stringify(size)}, cần ${data.width}x${data.height} ${data.format}.`);
  }
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, bytes);
  return { mode: "image", file: out, meta, scripts, width: size.width, height: size.height };
}

function loadTemplate(dir) {
  const file = path.join(dir, "template.json");
  if (!fs.existsSync(file)) throw new UsageError(`Chưa có ${file} — chạy \`thumbnail.mjs init\` trước.`);
  const template = JSON.parse(fs.readFileSync(file, "utf8"));
  if (template.schemaVersion !== 1) throw new UsageError(`template.json schemaVersion không hỗ trợ: ${template.schemaVersion}`);
  return template;
}

function templateData(template, dir, { title, photo, format }) {
  const bg = readImage(path.join(dir, template.background), "nền", RASTER_OR_SVG);
  if (sha256(bg.buffer) !== template.backgroundSha256) {
    process.stderr.write("Cảnh báo: file nền khác với lúc init (backgroundSha256 không khớp).\n");
  }
  const logo = template.logo?.file ? readImage(path.join(dir, template.logo.file), "logo", RASTER_OR_SVG) : null;
  return {
    width: template.width,
    height: template.height,
    format,
    title,
    template: { photo: template.photo, title: template.title, logo: template.logo },
    images: {
      background: toDataUrl(bg.buffer, bg.mime),
      photo: toDataUrl(photo.buffer, photo.mime),
      logo: logo ? toDataUrl(logo.buffer, logo.mime) : null,
    },
  };
}

function init(flags) {
  const width = Number(flags.width ?? 1200);
  if (!Number.isInteger(width) || width < 200 || width > 4000) throw new UsageError("--width phải là số nguyên 200–4000.");
  const ratio = parseRatio(flags.ratio ?? "16:9");
  const height = Math.round(width / ratio);
  const primary = flags.primary ?? "#0B3D6E";
  const accent = flags.accent ?? "#FFC531";
  const text = flags.text ?? "#FFFFFF";
  for (const [name, value] of [["primary", primary], ["accent", accent], ["text", text]]) {
    if (!HEX.test(value)) throw new UsageError(`--${name} phải là mã màu #RRGGBB: ${value}`);
  }
  const EXT = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/svg+xml": "svg" };

  // Validate every input before touching the template directory.
  const logo = flags.logo ? readImage(path.resolve(flags.logo), "logo", RASTER_OR_SVG) : null;
  const logoFile = logo ? `logo.${EXT[logo.mime]}` : null;
  let bgBuffer;
  let bgName;
  const draft = buildTemplate({ width, height, background: "", backgroundSha256: "", logoFile });
  if (flags.background) {
    const bg = readImage(path.resolve(flags.background), "nền", RASTER_OR_SVG);
    const size = readImageSize(bg.buffer);
    if (!size) throw new UsageError(`Không xác định được kích thước nền (SVG cần width/height hoặc viewBox): ${flags.background}`);
    if (Math.abs(size.width / size.height - width / height) > 0.01) {
      throw new UsageError(`Nền ${size.width}x${size.height} không đúng tỷ lệ ${width}x${height}.`);
    }
    bgBuffer = bg.buffer;
    bgName = `background.${EXT[bg.mime]}`;
  } else {
    bgBuffer = Buffer.from(backgroundSvg({ width, height, primary, accent, template: draft }));
    bgName = "background.svg";
  }

  const dir = path.join(sitePack(true), SITE_FILES.thumbnailDir);
  fs.mkdirSync(dir, { recursive: true });
  if (logo) fs.writeFileSync(path.join(dir, logoFile), logo.buffer);
  for (const stale of fs.readdirSync(dir)) if (/^background\./.test(stale) && stale !== bgName) fs.rmSync(path.join(dir, stale));
  fs.writeFileSync(path.join(dir, bgName), bgBuffer);

  const template = buildTemplate({ width, height, background: bgName, backgroundSha256: sha256(bgBuffer), logoFile });
  template.title.color = text;
  template.title.accentColor = accent;
  fs.writeFileSync(path.join(dir, "template.json"), `${JSON.stringify(template, null, 2)}\n`);

  const sampleOut = path.join(dir, "sample.png");
  const data = templateData(template, dir, { title: "Tiêu đề mẫu: phần nhấn màu của bài viết", photo: placeholderPhoto(primary, accent), format: "png" });
  const result = renderToFile({ data, out: sampleOut });
  console.log(`Đã tạo khuôn ${width}x${height} tại ${dir}`);
  console.log(result.mode === "image" ? `Ảnh mẫu để duyệt: ${result.file}` : `Không có Chrome/Edge — mở ${result.file} trong trình duyệt để xem mẫu.`);
}

function render(flags, { env = process.env } = {}) {
  if (!flags.title) throw new UsageError("Thiếu --title.");
  if (!flags.photo) throw new UsageError("Thiếu --photo.");
  const pack = sitePack(false);
  const dir = path.join(pack, SITE_FILES.thumbnailDir);
  const template = loadTemplate(dir);

  const outExt = flags.out ? path.extname(flags.out).slice(1).toLowerCase() : "";
  let format = flags.format ?? (FORMATS.includes(outExt) ? outExt : "png");
  if (!FORMATS.includes(format)) throw new UsageError(`--format phải là png hoặc webp: ${format}`);
  if (flags.format && outExt && FORMATS.includes(outExt) && outExt !== flags.format) {
    throw new UsageError(`--out (.${outExt}) không khớp --format ${flags.format}.`);
  }

  let out;
  if (flags.out) out = path.resolve(flags.out);
  else {
    const assetRoot = readSiteConfig(pack).assetRoot;
    if (!assetRoot) throw new UsageError("Thiếu --out và site.json không có assetRoot.");
    const slug = flags.slug ?? slugify(flags.title);
    if (!slug) throw new UsageError("Không tạo được slug từ tiêu đề; truyền --slug.");
    out = path.resolve(siteRoot(pack), assetRoot.replaceAll("{slug}", slug), `cover.${format}`);
  }

  const photo = readImage(path.resolve(flags.photo), "ảnh", RASTER_OR_SVG);
  const data = templateData(template, dir, { title: flags.title, photo, format });
  const result = renderToFile({ data, out, forceHtml: Boolean(flags.html), env });
  if (flags.json) {
    console.log(JSON.stringify({ mode: result.mode, file: result.file, width: template.width, height: template.height, format, ...(result.meta ?? {}), scripts: result.scripts }));
  } else if (result.mode === "image") {
    console.log(`Đã xuất ${result.file} (${result.width}x${result.height}, ${format}).`);
  } else {
    console.log(`Không dùng trình duyệt headless — đã ghi ${result.file}.`);
    console.log(`Mở file này bằng Chrome/Edge/Safari, bấm "Tải ảnh" để lưu ${path.basename(out)}, rồi đặt vào ${path.dirname(out)}.`);
  }
}

export function main(argv, io = {}) {
  const [command, ...rest] = argv;
  try {
    const flags = parseArgs(rest);
    if (command === "init") init(flags);
    else if (command === "render") render(flags, io);
    else throw new UsageError("Lệnh không hợp lệ.");
    return 0;
  } catch (error) {
    process.stderr.write(`${error.message}\n`);
    if (error instanceof UsageError) process.stderr.write(`${USAGE}\n`);
    return error instanceof UsageError ? 2 : 1;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = main(process.argv.slice(2));
}
