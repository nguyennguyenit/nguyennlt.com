import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ASSETS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../assets");
export const FONT_FAMILY = "Be Vietnam Pro";
export const FONT_FILES = [
  { weight: 400, file: "BeVietnamPro-Regular.ttf" },
  { weight: 700, file: "BeVietnamPro-Bold.ttf" },
  { weight: 800, file: "BeVietnamPro-ExtraBold.ttf" },
];
export const CSP = "default-src 'none'; img-src data:; font-src data:; script-src 'unsafe-inline'";

/** Data URL from raw bytes; base64 keeps every byte (SVG xmlns included) out of plain-text URL scans. */
export function toDataUrl(buffer, mime) {
  return `data:${mime};base64,${buffer.toString("base64")}`;
}

/** Embed a value as a JS literal inside an inline <script>: `<` and line separators can never close or break it. */
export function safeJson(value) {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

export function loadFonts() {
  return FONT_FILES.map(({ weight, file }) => ({
    weight,
    url: toDataUrl(fs.readFileSync(path.join(ASSETS, "fonts", file)), "font/ttf"),
  }));
}

/**
 * Self-contained page. `data`: { width, height, format, title, template, images:{background,photo,logo}, filename }.
 * `interactive` adds the "Tải ảnh" button (offline fallback); headless runs only need the <pre id="out"> result.
 */
export function buildPage(data, { interactive = false } = {}) {
  const payload = { ...data, interactive, fontFamily: FONT_FAMILY, fonts: loadFonts() };
  const renderer = fs.readFileSync(path.join(ASSETS, "renderer.js"), "utf8");
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<title>Thumbnail</title>
</head>
<body>
<script>
const DATA = ${safeJson(payload)};
${renderer}
</script>
</body>
</html>
`;
}

/** Pull the rendered image and page metadata out of a `--dump-dom` dump; throws when the page never finished. */
export function parseDump(dom) {
  const done = /<pre id="out" data-done="1">(data:image\/(?:png|webp);base64,[A-Za-z0-9+/=]+)<\/pre>/.exec(dom);
  if (!done) {
    const err = /<pre id="out" data-error="1">([^<]*)<\/pre>/.exec(dom);
    throw new Error(err ? `Trang render báo lỗi: ${err[1]}` : "Trình duyệt không hoàn tất render (thiếu data-done=\"1\").");
  }
  const metaMatch = /<pre id="meta">([^<]*)<\/pre>/.exec(dom);
  const meta = metaMatch ? JSON.parse(metaMatch[1]) : {};
  const scripts = (dom.match(/<script\b/g) ?? []).length;
  return { dataUrl: done[1], meta, scripts };
}
