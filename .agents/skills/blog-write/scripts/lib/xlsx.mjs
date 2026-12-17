import { openZip, writeZip } from "./zip.mjs";

/**
 * Minimal zero-dependency .xlsx reader/writer.
 *
 * In-memory cell model (both directions):
 *   null | string | number | boolean | { error: "#N/A" } | { v: <one of the former>, style: CellStyle }
 *   CellStyle = { bold, color: "RRGGBB"|"AARRGGBB", fill: same, indent: int, wrap: bool,
 *                 align: "left"|"center"|"right", valign: "top"|"center"|"bottom" }
 * The reader returns plain values (never the {v, style} wrapper); styles come back in a separate map.
 */

export const ERROR_CODES = new Set(["#NULL!", "#DIV/0!", "#VALUE!", "#REF!", "#NAME?", "#NUM!", "#N/A"]);

/** Header look shared by the SEO exports: bold white on blue, centred. */
export const HEADER_STYLE = Object.freeze({ bold: true, color: "FFFFFF", fill: "2E5BFF", align: "center" });

const MAX_CELLS = 10_000_000;
const OLE_MAGIC = Buffer.from([0xd0, 0xcf, 0x11, 0xe0]);

// ---------------------------------------------------------------- XML helpers

const ENTITIES = Object.assign(Object.create(null), { lt: "<", gt: ">", amp: "&", quot: '"', apos: "'" });

function assertNoDoctype(xml, part) {
  if (/<!DOCTYPE/i.test(xml) || /<!ENTITY/i.test(xml)) {
    throw new Error(`File xlsx không an toàn: ${part} chứa DOCTYPE/ENTITY`);
  }
}

function unescapeXml(s) {
  if (!s.includes("&")) return s;
  return s.replace(/&(?:#x([0-9A-Fa-f]+)|#([0-9]+)|([A-Za-z_][\w.-]*));/g, (m, hex, dec, name) => {
    if (name !== undefined) {
      if (Object.hasOwn(ENTITIES, name)) return ENTITIES[name];
      throw new Error(`Entity XML không hỗ trợ: ${m}`);
    }
    const cp = hex !== undefined ? parseInt(hex, 16) : parseInt(dec, 10);
    if (!Number.isFinite(cp) || cp > 0x10ffff || (cp >= 0xd800 && cp <= 0xdfff)) throw new Error(`Ký tự XML không hợp lệ: ${m}`);
    return String.fromCodePoint(cp);
  });
}

/** OOXML escapes control characters in text as _xHHHH_ (and a literal "_x" as _x005F_). */
function decodeOoxmlText(s) {
  return s.includes("_x") ? s.replace(/_x([0-9A-Fa-f]{4})_/g, (_, h) => String.fromCharCode(parseInt(h, 16))) : s;
}

function encodeOoxmlText(s) {
  return s.replace(/_x(?=[0-9A-Fa-f]{4}_)/g, "_x005F_x").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, (c) => `_x${c.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0")}_`);
}

function escapeXml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function parseAttrs(s) {
  const attrs = {};
  for (const m of s.matchAll(/([A-Za-z_][\w:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) attrs[m[1]] = unescapeXml(m[2] ?? m[3]);
  return attrs;
}

/** Concatenate the <t> runs of a <si>/<is> body (rich text aware, phonetic runs skipped). */
function textOf(body) {
  const clean = body.replace(/<rPh\b[\s\S]*?<\/rPh>/g, "");
  let out = "";
  for (const m of clean.matchAll(/<t\b[^>]*?(?:\/>|>([\s\S]*?)<\/t>)/g)) out += m[1] === undefined ? "" : unescapeXml(m[1]);
  return decodeOoxmlText(out);
}

function colToIndex(letters) {
  let n = 0;
  for (const ch of letters) n = n * 26 + (ch.charCodeAt(0) - 64);
  return n - 1;
}

function indexToCol(i) {
  let s = "";
  for (let n = i + 1; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + ((n - 1) % 26)) + s;
  return s;
}

// --------------------------------------------------------------------- reader

function normalizeColor(rgb) {
  if (typeof rgb !== "string") return null;
  const v = rgb.toUpperCase();
  if (/^[0-9A-F]{8}$/.test(v)) return v;
  if (/^[0-9A-F]{6}$/.test(v)) return `00${v}`;
  return null;
}

/** Parse xl/styles.xml into per-xf style objects (only attributes that differ from default). */
function parseStyles(xml) {
  if (!xml) return [];
  const section = (tag) => {
    const m = xml.match(new RegExp(`<${tag}\\b[^>]*?(?:/>|>([\\s\\S]*?)</${tag}>)`));
    return m && m[1] ? m[1] : "";
  };
  const fonts = [...section("fonts").matchAll(/<font\b[^>]*?(?:\/>|>([\s\S]*?)<\/font>)/g)].map((m) => {
    const body = m[1] || "";
    const b = body.match(/<b\b([^>]*?)\/?>/);
    const bold = b ? parseAttrs(b[1]).val !== "0" && parseAttrs(b[1]).val !== "false" : false;
    const c = body.match(/<color\b([^>]*?)\/?>/);
    const color = c ? normalizeColor(parseAttrs(c[1]).rgb) : null;
    return { bold, color };
  });
  const fills = [...section("fills").matchAll(/<fill\b[^>]*?(?:\/>|>([\s\S]*?)<\/fill>)/g)].map((m) => {
    const body = m[1] || "";
    const p = body.match(/<patternFill\b([^>]*?)(?:\/>|>)/);
    if (!p || parseAttrs(p[1]).patternType !== "solid") return null;
    const fg = body.match(/<fgColor\b([^>]*?)\/?>/);
    return { color: fg ? normalizeColor(parseAttrs(fg[1]).rgb) : null };
  });
  const xfs = section("cellXfs");
  return [...xfs.matchAll(/<xf\b([^>]*?)(?:\/>|>([\s\S]*?)<\/xf>)/g)].map((m) => {
    const a = parseAttrs(m[1]);
    const st = {};
    const font = fonts[Number(a.fontId || 0)];
    if (font?.bold) st.bold = true;
    if (font?.color && font.color !== "FF000000") st.color = font.color;
    const fill = fills[Number(a.fillId || 0)];
    if (fill) st.fill = fill.color;
    const al = (m[2] || "").match(/<alignment\b([^>]*?)\/?>/);
    if (al) {
      const aa = parseAttrs(al[1]);
      if (Number(aa.indent) > 0) st.indent = Number(aa.indent);
      if (aa.wrapText === "1" || aa.wrapText === "true") st.wrap = true;
      if (aa.horizontal && aa.horizontal !== "general" && aa.horizontal !== "left") st.align = aa.horizontal;
      if (aa.vertical && aa.vertical !== "bottom") st.valign = aa.vertical;
    }
    return st;
  });
}

function parseSharedStrings(xml) {
  if (!xml) return [];
  const out = [];
  for (const m of xml.matchAll(/<si\b[^>]*?(?:\/>|>([\s\S]*?)<\/si>)/g)) out.push(m[1] === undefined ? "" : textOf(m[1]));
  return out;
}

function parseSheet(xml, shared, xfStyles) {
  const cells = new Map(); // row -> Map(col -> value)
  const styles = {};
  let maxRow = -1;
  let maxCol = -1;
  let count = 0;
  const sd = xml.match(/<sheetData\b[^>]*?(?:\/>|>([\s\S]*?)<\/sheetData>)/);
  const data = sd && sd[1] ? sd[1] : "";
  let rowCursor = -1;
  for (const rm of data.matchAll(/<row\b([^>]*?)(?:\/>|>([\s\S]*?)<\/row>)/g)) {
    const ra = parseAttrs(rm[1]);
    rowCursor = ra.r ? Number(ra.r) - 1 : rowCursor + 1;
    let colCursor = -1;
    for (const cm of (rm[2] || "").matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const ca = parseAttrs(cm[1]);
      let r = rowCursor;
      let c = colCursor + 1;
      if (ca.r) {
        const ref = ca.r.match(/^([A-Za-z]{1,3})(\d+)$/);
        if (!ref) throw new Error(`Tham chiếu ô không hợp lệ: ${ca.r}`);
        c = colToIndex(ref[1].toUpperCase());
        r = Number(ref[2]) - 1;
      }
      colCursor = c;
      const body = cm[2] || "";
      const vm = body.match(/<v\b[^>]*?(?:\/>|>([\s\S]*?)<\/v>)/);
      const raw = vm && vm[1] !== undefined ? vm[1] : null;
      let value = null;
      switch (ca.t) {
        case "s": {
          const idx = Number(unescapeXml(raw ?? ""));
          value = raw === null ? null : (shared[idx] ?? null);
          break;
        }
        case "inlineStr": {
          const im = body.match(/<is\b[^>]*?(?:\/>|>([\s\S]*?)<\/is>)/);
          value = im ? (im[1] === undefined ? "" : textOf(im[1])) : null;
          break;
        }
        case "str":
          value = raw === null ? null : decodeOoxmlText(unescapeXml(raw));
          break;
        case "b":
          value = raw === null ? null : unescapeXml(raw).trim() === "1";
          break;
        case "e":
          value = raw === null ? null : { error: unescapeXml(raw) };
          break;
        default: {
          if (raw === null || raw.trim() === "") value = null;
          else {
            const n = Number(unescapeXml(raw));
            value = Number.isNaN(n) ? unescapeXml(raw) : n;
          }
        }
      }
      const style = ca.s !== undefined ? xfStyles[Number(ca.s)] : null;
      if (style && Object.keys(style).length) styles[`${indexToCol(c)}${r + 1}`] = { ...style };
      if (value !== null) {
        if (++count > MAX_CELLS) throw new Error("Sheet quá lớn để đọc");
        let rowMap = cells.get(r);
        if (!rowMap) cells.set(r, (rowMap = new Map()));
        rowMap.set(c, value);
        if (r > maxRow) maxRow = r;
        if (c > maxCol) maxCol = c;
      }
    }
  }
  if ((maxRow + 1) * (maxCol + 1) > MAX_CELLS) throw new Error("Sheet quá lớn để đọc");
  const rows = [];
  for (let r = 0; r <= maxRow; r++) {
    const rowMap = cells.get(r);
    const row = new Array(maxCol + 1).fill(null);
    if (rowMap) for (const [c, v] of rowMap) row[c] = v;
    rows.push(row);
  }
  const pane = xml.match(/<pane\b([^>]*?)\/?>/);
  const freeze = pane ? parseAttrs(pane[1]).topLeftCell || null : null;
  return { rows, styles, freeze };
}

function resolveTarget(base, target) {
  if (target.startsWith("/")) return target.slice(1);
  const parts = base.split("/").slice(0, -1);
  for (const seg of target.split("/")) {
    if (seg === "..") parts.pop();
    else if (seg !== ".") parts.push(seg);
  }
  return parts.join("/");
}

/**
 * Read an .xlsx held in a Buffer. Formulas are never evaluated; the cached value is returned.
 * Without `sheet` all sheets are parsed; `sheet` (name or 0-based index) restricts to that sheet.
 * Returns { sheetNames, sheets: [{ name, rows, styles, freeze }] }.
 */
export function readWorkbook(buf, { sheet } = {}) {
  if (!Buffer.isBuffer(buf)) buf = Buffer.from(buf);
  if (buf.length >= 4 && buf.subarray(0, 4).equals(OLE_MAGIC)) throw new Error("Đây là file .xls cũ. Hãy lưu lại file dưới dạng .xlsx");
  const zip = openZip(buf);
  const text = (name) => {
    if (!zip.has(name)) return null;
    const xml = zip.read(name).toString("utf8").replace(/^\uFEFF/, "");
    assertNoDoctype(xml, name);
    return xml;
  };
  const wbXml = text("xl/workbook.xml");
  if (!wbXml) throw new Error("File không phải .xlsx hợp lệ (thiếu xl/workbook.xml)");
  const relsXml = text("xl/_rels/workbook.xml.rels");
  if (!relsXml) throw new Error("File không phải .xlsx hợp lệ (thiếu xl/_rels/workbook.xml.rels)");
  const rels = new Map();
  for (const m of relsXml.matchAll(/<Relationship\b([^>]*?)\/?>/g)) {
    const a = parseAttrs(m[1]);
    if (a.Id && a.Target) rels.set(a.Id, a.Target);
  }
  const list = [];
  for (const m of wbXml.matchAll(/<sheet\b([^>]*?)\/?>/g)) {
    const a = parseAttrs(m[1]);
    const target = rels.get(a["r:id"]);
    if (!target) throw new Error(`Sheet "${a.name}" không có quan hệ tới worksheet`);
    list.push({ name: a.name, path: resolveTarget("xl/workbook.xml", target) });
  }
  if (!list.length) throw new Error("Workbook không có sheet nào");
  const sheetNames = list.map((s) => s.name);

  let chosen = list;
  if (sheet !== undefined && sheet !== null) {
    const found = typeof sheet === "number" ? list[sheet] : list.find((s) => s.name === sheet);
    if (!found) throw new Error(`Không tìm thấy sheet "${sheet}". Các sheet có: ${sheetNames.join(", ")}`);
    chosen = [found];
  }

  const shared = parseSharedStrings(text("xl/sharedStrings.xml"));
  const xfStyles = parseStyles(text("xl/styles.xml"));
  const sheets = chosen.map((s) => {
    const xml = text(s.path);
    if (xml === null) throw new Error(`Thiếu worksheet ${s.path}`);
    return { name: s.name, ...parseSheet(xml, shared, xfStyles) };
  });
  return { sheetNames, sheets };
}

// --------------------------------------------------------------------- writer

/** Column widths (characters) fitted to the longest line per column, within [min, max]. */
export function autoColWidths(rows, { min = 8, max = 60 } = {}) {
  const widths = [];
  for (const row of rows) {
    row.forEach((cell, i) => {
      let v = cell && typeof cell === "object" && "v" in cell ? cell.v : cell;
      if (v === null || v === undefined) return;
      if (typeof v === "object") v = v.error;
      const len = Math.max(...String(v).split("\n").map((l) => [...l].length)) + 2;
      widths[i] = Math.max(widths[i] || min, Math.min(max, len));
    });
  }
  return Array.from(widths, (w) => w || min);
}

function normalizeWriteColor(c, what) {
  if (typeof c !== "string" || !/^([0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/.test(c)) throw new Error(`Màu ${what} không hợp lệ: ${c}`);
  return (c.length === 6 ? `FF${c}` : c).toUpperCase();
}

function styleKey(st) {
  return JSON.stringify([!!st.bold, st.color || null, st.fill || null, st.indent || 0, !!st.wrap, st.align || null, st.valign || null]);
}

class StyleBook {
  constructor() {
    this.fonts = ['<font><sz val="11"/><name val="Calibri"/></font>'];
    this.fills = ['<fill><patternFill patternType="none"/></fill>', '<fill><patternFill patternType="gray125"/></fill>'];
    this.xfs = ['<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'];
    this.index = new Map();
    this.fontIdx = new Map();
    this.fillIdx = new Map();
  }

  /** Style index for a CellStyle (0 = default). */
  id(style) {
    if (!style) return 0;
    const bold = !!style.bold;
    const color = style.color ? normalizeWriteColor(style.color, "chữ") : null;
    const fill = style.fill ? normalizeWriteColor(style.fill, "nền") : null;
    const indent = Number(style.indent) > 0 ? Math.trunc(Number(style.indent)) : 0;
    const wrap = !!style.wrap;
    const align = style.align || null;
    const valign = style.valign || null;
    if (align && !["left", "center", "right"].includes(align)) throw new Error(`align không hợp lệ: ${align}`);
    if (valign && !["top", "center", "bottom"].includes(valign)) throw new Error(`valign không hợp lệ: ${valign}`);
    if (!bold && !color && !fill && !indent && !wrap && !align && !valign) return 0;
    const key = styleKey({ bold, color, fill, indent, wrap, align, valign });
    let id = this.index.get(key);
    if (id !== undefined) return id;

    let fontId = 0;
    if (bold || color) {
      const fk = `${bold}|${color}`;
      fontId = this.fontIdx.get(fk);
      if (fontId === undefined) {
        fontId = this.fonts.length;
        this.fonts.push(`<font>${bold ? "<b/>" : ""}<sz val="11"/>${color ? `<color rgb="${color}"/>` : ""}<name val="Calibri"/></font>`);
        this.fontIdx.set(fk, fontId);
      }
    }
    let fillId = 0;
    if (fill) {
      fillId = this.fillIdx.get(fill);
      if (fillId === undefined) {
        fillId = this.fills.length;
        this.fills.push(`<fill><patternFill patternType="solid"><fgColor rgb="${fill}"/><bgColor indexed="64"/></patternFill></fill>`);
        this.fillIdx.set(fill, fillId);
      }
    }
    const horizontal = align || (indent ? "left" : null);
    const alignAttrs = [horizontal && `horizontal="${horizontal}"`, valign && `vertical="${valign}"`, indent && `indent="${indent}"`, wrap && 'wrapText="1"'].filter(Boolean);
    const xf =
      `<xf numFmtId="0" fontId="${fontId}" fillId="${fillId}" borderId="0" xfId="0"` +
      `${fontId ? ' applyFont="1"' : ""}${fillId ? ' applyFill="1"' : ""}${alignAttrs.length ? ' applyAlignment="1">' + `<alignment ${alignAttrs.join(" ")}/></xf>` : "/>"}`;
    id = this.xfs.length;
    this.xfs.push(xf);
    this.index.set(key, id);
    return id;
  }

  xml() {
    return (
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">` +
      `<fonts count="${this.fonts.length}">${this.fonts.join("")}</fonts>` +
      `<fills count="${this.fills.length}">${this.fills.join("")}</fills>` +
      `<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>` +
      `<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>` +
      `<cellXfs count="${this.xfs.length}">${this.xfs.join("")}</cellXfs>` +
      `<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`
    );
  }
}

function validateSheetName(name, seen) {
  if (typeof name !== "string" || name.length === 0 || [...name].length > 31 || /[\[\]:*?/\\]/.test(name) || name.startsWith("'") || name.endsWith("'")) {
    throw new Error(`Tên sheet không hợp lệ: ${JSON.stringify(name)} (1-31 ký tự, không chứa []:*?/\\)`);
  }
  const lower = name.toLowerCase();
  if (seen.has(lower)) throw new Error(`Tên sheet bị trùng: ${name}`);
  seen.add(lower);
}

function parseFreeze(freeze) {
  if (!freeze) return null;
  const ref = freeze === true ? "A2" : String(freeze);
  const m = ref.match(/^([A-Z]{1,3})(\d+)$/);
  if (!m) throw new Error(`freeze không hợp lệ: ${ref}`);
  const x = colToIndex(m[1]);
  const y = Number(m[2]) - 1;
  if (x === 0 && y === 0) return null;
  return { x, y, ref };
}

function cellXml(ref, cell, styles) {
  let v = cell;
  let sid = 0;
  if (cell !== null && typeof cell === "object" && "v" in cell) {
    v = cell.v;
    sid = styles.id(cell.style);
  }
  const s = sid ? ` s="${sid}"` : "";
  if (v === null || v === undefined) return sid ? `<c r="${ref}"${s}/>` : "";
  if (typeof v === "number") {
    if (!Number.isFinite(v)) throw new Error(`Ô ${ref}: số không hữu hạn (${v})`);
    return `<c r="${ref}"${s}><v>${v}</v></c>`;
  }
  if (typeof v === "boolean") return `<c r="${ref}"${s} t="b"><v>${v ? 1 : 0}</v></c>`;
  if (typeof v === "string") {
    if (ERROR_CODES.has(v)) return `<c r="${ref}"${s} t="e"><v>${v}</v></c>`;
    return `<c r="${ref}"${s} t="inlineStr"><is><t xml:space="preserve">${escapeXml(encodeOoxmlText(v))}</t></is></c>`;
  }
  if (typeof v === "object" && typeof v.error === "string") {
    if (!ERROR_CODES.has(v.error)) throw new Error(`Ô ${ref}: mã lỗi không hợp lệ ${v.error}`);
    return `<c r="${ref}"${s} t="e"><v>${v.error}</v></c>`;
  }
  throw new Error(`Ô ${ref}: kiểu giá trị không hỗ trợ (${Object.prototype.toString.call(v)})`);
}

/**
 * Build an .xlsx. sheets: [{ name, rows: Cell[][], colWidths?: (number|null)[], freeze?: "A2"|true }].
 * Strings are written inline; the bare strings "#N/A" etc. and {error} become error cells.
 */
export function writeWorkbook(sheets) {
  if (!Array.isArray(sheets) || sheets.length === 0) throw new Error("Cần ít nhất một sheet");
  const styles = new StyleBook();
  const seen = new Set();
  const sheetXmls = sheets.map((sheet, si) => {
    validateSheetName(sheet.name, seen);
    const freeze = parseFreeze(sheet.freeze);
    let maxCols = 0;
    const rowsXml = sheet.rows.map((row, r) => {
      maxCols = Math.max(maxCols, row.length);
      const cells = row.map((cell, c) => cellXml(`${indexToCol(c)}${r + 1}`, cell, styles)).join("");
      return cells ? `<row r="${r + 1}">${cells}</row>` : "";
    });
    const widths = (sheet.colWidths || [])
      .map((w, i) => (w ? `<col min="${i + 1}" max="${i + 1}" width="${Number(w)}" customWidth="1"/>` : ""))
      .join("");
    const pane = freeze
      ? `<pane${freeze.x ? ` xSplit="${freeze.x}"` : ""}${freeze.y ? ` ySplit="${freeze.y}"` : ""} topLeftCell="${freeze.ref}" activePane="${freeze.x && freeze.y ? "bottomRight" : freeze.y ? "bottomLeft" : "topRight"}" state="frozen"/>`
      : "";
    return (
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">` +
      `<dimension ref="A1:${indexToCol(Math.max(maxCols, 1) - 1)}${Math.max(sheet.rows.length, 1)}"/>` +
      `<sheetViews><sheetView${si === 0 ? ' tabSelected="1"' : ""} workbookViewId="0">${pane}</sheetView></sheetViews>` +
      `<sheetFormatPr defaultRowHeight="15"/>${widths ? `<cols>${widths}</cols>` : ""}<sheetData>${rowsXml.join("")}</sheetData></worksheet>`
    );
  });

  const files = [
    {
      name: "[Content_Types].xml",
      data:
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">` +
        `<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>` +
        `<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>` +
        `<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>` +
        sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("") +
        `</Types>`,
    },
    {
      name: "_rels/.rels",
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
    },
    {
      name: "xl/workbook.xml",
      data:
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>` +
        sheets.map((s, i) => `<sheet name="${escapeXml(s.name)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join("") +
        `</sheets></workbook>`,
    },
    {
      name: "xl/_rels/workbook.xml.rels",
      data:
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
        sheets.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join("") +
        `<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`,
    },
    { name: "xl/styles.xml", data: styles.xml() },
    ...sheetXmls.map((xml, i) => ({ name: `xl/worksheets/sheet${i + 1}.xml`, data: xml })),
  ];
  return writeZip(files);
}
