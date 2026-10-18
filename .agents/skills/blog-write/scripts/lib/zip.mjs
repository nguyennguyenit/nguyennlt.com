import zlib from "node:zlib";

/** Safe ZIP reader and small ZIP writer. Reads in memory only; there is deliberately no extract-to-disk here. */

export const ZIP_LIMITS = Object.freeze({
  maxEntryBytes: 50 * 1024 * 1024,
  maxTotalBytes: 200 * 1024 * 1024,
  maxRatio: 200,
  maxEntries: 20000,
});

const SIG_EOCD = 0x06054b50;
const SIG_CEN = 0x02014b50;
const SIG_LOC = 0x04034b50;
const SIG_EOCD64 = 0x07064b50;

export class ZipError extends Error {
  constructor(message) {
    super(message);
    this.name = "ZipError";
  }
}

/** Reject names that could escape a destination directory or are otherwise unsafe. */
export function assertSafeEntryName(name) {
  if (name.length === 0) throw new ZipError("Tên entry zip rỗng");
  if (name.includes("\0")) throw new ZipError(`Tên entry zip không hợp lệ: ${JSON.stringify(name)}`);
  if (name.includes("\\")) throw new ZipError(`Tên entry zip chứa dấu "\\": ${name}`);
  if (name.startsWith("/")) throw new ZipError(`Tên entry zip là đường dẫn tuyệt đối: ${name}`);
  if (/^[A-Za-z]:/.test(name)) throw new ZipError(`Tên entry zip chứa ký tự ổ đĩa: ${name}`);
  if (name.split("/").includes("..")) throw new ZipError(`Tên entry zip chứa "..": ${name}`);
}

function findEocd(buf) {
  const min = Math.max(0, buf.length - 22 - 0xffff);
  for (let i = buf.length - 22; i >= min; i--) {
    if (buf.readUInt32LE(i) === SIG_EOCD) return i;
  }
  throw new ZipError("Không phải file zip hợp lệ (thiếu central directory)");
}

/**
 * Open a zip held in memory. Names, attributes and local headers are validated up front;
 * sizes are enforced on the real inflated output, never on the declared ones.
 * Returns { entries: [{name, size, compressedSize, method}], has(name), read(name) -> Buffer, readAll() -> Map }.
 */
export function openZip(buf, limits = {}) {
  const lim = { ...ZIP_LIMITS, ...limits };
  if (!Buffer.isBuffer(buf)) buf = Buffer.from(buf);
  const eocd = findEocd(buf);
  if (eocd >= 20 && buf.readUInt32LE(eocd - 20) === SIG_EOCD64) throw new ZipError("Zip64 chưa được hỗ trợ");
  const count = buf.readUInt16LE(eocd + 10);
  const cenSize = buf.readUInt32LE(eocd + 12);
  const cenOffset = buf.readUInt32LE(eocd + 16);
  if (count === 0xffff || cenSize === 0xffffffff || cenOffset === 0xffffffff) throw new ZipError("Zip64 chưa được hỗ trợ");
  if (count > lim.maxEntries) throw new ZipError(`Zip có quá nhiều entry (${count})`);
  if (cenOffset + cenSize > eocd) throw new ZipError("Central directory của zip bị hỏng");

  const entries = [];
  const byName = new Map();
  let p = cenOffset;
  for (let i = 0; i < count; i++) {
    if (p + 46 > buf.length || buf.readUInt32LE(p) !== SIG_CEN) throw new ZipError("Central directory của zip bị hỏng");
    const flags = buf.readUInt16LE(p + 8);
    const method = buf.readUInt16LE(p + 10);
    const crc = buf.readUInt32LE(p + 16);
    const compressedSize = buf.readUInt32LE(p + 20);
    const size = buf.readUInt32LE(p + 24);
    const nameLen = buf.readUInt16LE(p + 28);
    const extraLen = buf.readUInt16LE(p + 30);
    const commentLen = buf.readUInt16LE(p + 32);
    const externalAttr = buf.readUInt32LE(p + 38);
    const localOffset = buf.readUInt32LE(p + 42);
    if (p + 46 + nameLen + extraLen + commentLen > buf.length) throw new ZipError("Central directory của zip bị hỏng");
    const name = buf.toString("utf8", p + 46, p + 46 + nameLen);
    p += 46 + nameLen + extraLen + commentLen;

    assertSafeEntryName(name);
    if (((externalAttr >>> 16) & 0xf000) === 0xa000) throw new ZipError(`Zip chứa symlink: ${name}`);
    if (flags & 1) throw new ZipError(`Entry zip bị mã hoá: ${name}`);
    if (method !== 0 && method !== 8) throw new ZipError(`Phương thức nén không hỗ trợ (${method}): ${name}`);
    if (byName.has(name)) throw new ZipError(`Zip có entry trùng tên: ${name}`);
    const entry = { name, size, compressedSize, method, crc, flags, localOffset };
    entries.push(entry);
    byName.set(name, entry);
  }

  // Local header must agree with the central one, otherwise two readers would see different files.
  for (const e of entries) {
    const o = e.localOffset;
    if (o + 30 > buf.length || buf.readUInt32LE(o) !== SIG_LOC) throw new ZipError(`Local header của zip bị hỏng: ${e.name}`);
    const lFlags = buf.readUInt16LE(o + 6);
    const lMethod = buf.readUInt16LE(o + 8);
    const lCrc = buf.readUInt32LE(o + 14);
    const lCompressed = buf.readUInt32LE(o + 18);
    const lSize = buf.readUInt32LE(o + 22);
    const lNameLen = buf.readUInt16LE(o + 26);
    const lExtraLen = buf.readUInt16LE(o + 28);
    const lName = buf.toString("utf8", o + 30, o + 30 + lNameLen);
    if (lName !== e.name) throw new ZipError(`Local header lệch central directory (tên): ${e.name}`);
    if (lFlags !== e.flags) throw new ZipError(`Local header lệch central directory (cờ): ${e.name}`);
    if (lMethod !== e.method) throw new ZipError(`Local header lệch central directory (phương thức): ${e.name}`);
    const dataStart = o + 30 + lNameLen + lExtraLen;
    if (dataStart + e.compressedSize > buf.length) throw new ZipError(`Dữ liệu entry zip bị cắt cụt: ${e.name}`);
    if (e.flags & 8) {
      // Sizes and CRC live in the trailing descriptor (optional PK\x07\x08 signature, 32-bit fields).
      let d = dataStart + e.compressedSize;
      if (d + 4 <= buf.length && buf.readUInt32LE(d) === 0x08074b50) d += 4;
      if (d + 12 > buf.length) throw new ZipError(`Thiếu data descriptor: ${e.name}`);
      if (buf.readUInt32LE(d) !== e.crc) throw new ZipError(`Data descriptor lệch central directory (CRC): ${e.name}`);
      if (buf.readUInt32LE(d + 4) !== e.compressedSize || buf.readUInt32LE(d + 8) !== e.size) {
        throw new ZipError(`Data descriptor lệch central directory (kích thước): ${e.name}`);
      }
    } else {
      if (lCrc !== e.crc) throw new ZipError(`Local header lệch central directory (CRC): ${e.name}`);
      if (lCompressed !== e.compressedSize || lSize !== e.size) throw new ZipError(`Local header lệch central directory (kích thước): ${e.name}`);
    }
    e.dataStart = dataStart;
  }

  let total = 0;
  const cache = new Map();

  function read(name) {
    const e = byName.get(name);
    if (!e) throw new ZipError(`Zip không có entry: ${name}`);
    if (cache.has(name)) return cache.get(name);
    const raw = buf.subarray(e.dataStart, e.dataStart + e.compressedSize);
    const budget = lim.maxTotalBytes - total;
    const cap = Math.min(lim.maxEntryBytes, budget);
    let out;
    if (e.method === 0) {
      if (raw.length > cap) throw capError(name, lim, budget < lim.maxEntryBytes);
      out = Buffer.from(raw);
    } else {
      try {
        // maxOutputLength is a hard stop on real output; +1 would only matter for exact-fit, handled below.
        out = zlib.inflateRawSync(raw, { maxOutputLength: Math.max(cap, 1) });
      } catch (err) {
        if (err && err.code === "ERR_BUFFER_TOO_LARGE") throw capError(name, lim, budget < lim.maxEntryBytes);
        throw new ZipError(`Entry zip bị hỏng (${name}): ${err.message}`);
      }
    }
    if (out.length > lim.maxEntryBytes) throw capError(name, lim, false);
    if (out.length > budget) throw capError(name, lim, true);
    if (out.length !== e.size) throw new ZipError(`Kích thước khai báo không khớp dữ liệu thật: ${name}`);
    if (out.length > lim.maxRatio * Math.max(e.compressedSize, 1)) {
      throw new ZipError(`Tỷ lệ nén quá cao (nghi zip bomb): ${name}`);
    }
    if (zlib.crc32(out) !== e.crc) throw new ZipError(`CRC32 không khớp: ${name}`);
    total += out.length;
    cache.set(name, out);
    return out;
  }

  return {
    entries: entries.map(({ name, size, compressedSize, method }) => ({ name, size, compressedSize, method })),
    has: (name) => byName.has(name),
    read,
    readAll() {
      const map = new Map();
      for (const e of entries) if (!e.name.endsWith("/")) map.set(e.name, read(e.name));
      return map;
    },
  };
}

function capError(name, lim, cumulative) {
  return cumulative
    ? new ZipError(`Zip vượt trần tổng ${lim.maxTotalBytes} byte sau khi giải nén (nghi zip bomb): ${name}`)
    : new ZipError(`Entry vượt trần ${lim.maxEntryBytes} byte sau khi giải nén (nghi zip bomb): ${name}`);
}

/** Convenience: read every file entry into a Map<name, Buffer>. */
export function readZip(buf, limits) {
  return openZip(buf, limits).readAll();
}

/**
 * Build a zip. files: [{name, data: Buffer|string, method?: "store"|"deflate"}] (deflate by default).
 * Output is deterministic (fixed 1980-01-01 timestamp).
 */
export function writeZip(files) {
  const chunks = [];
  const central = [];
  let offset = 0;
  const seen = new Set();
  for (const f of files) {
    assertSafeEntryName(f.name);
    if (seen.has(f.name)) throw new ZipError(`Entry trùng tên: ${f.name}`);
    seen.add(f.name);
    const data = Buffer.isBuffer(f.data) ? f.data : Buffer.from(f.data, "utf8");
    const name = Buffer.from(f.name, "utf8");
    const crc = zlib.crc32(data);
    let method = f.method === "store" ? 0 : 8;
    let body = method === 8 ? zlib.deflateRawSync(data, { level: 6 }) : data;
    if (method === 8 && body.length >= data.length) {
      method = 0;
      body = data;
    }
    const local = Buffer.alloc(30);
    local.writeUInt32LE(SIG_LOC, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(method, 8);
    local.writeUInt16LE(0, 10);
    local.writeUInt16LE(0x21, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(body.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(name.length, 26);
    chunks.push(local, name, body);
    const cen = Buffer.alloc(46);
    cen.writeUInt32LE(SIG_CEN, 0);
    cen.writeUInt16LE(20, 4);
    cen.writeUInt16LE(20, 6);
    cen.writeUInt16LE(0x0800, 8);
    cen.writeUInt16LE(method, 10);
    cen.writeUInt16LE(0, 12);
    cen.writeUInt16LE(0x21, 14);
    cen.writeUInt32LE(crc, 16);
    cen.writeUInt32LE(body.length, 20);
    cen.writeUInt32LE(data.length, 24);
    cen.writeUInt16LE(name.length, 28);
    cen.writeUInt32LE(offset, 42);
    central.push(cen, name);
    offset += 30 + name.length + body.length;
  }
  const cenBuf = Buffer.concat(central);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(SIG_EOCD, 0);
  eocd.writeUInt16LE(files.length, 8);
  eocd.writeUInt16LE(files.length, 10);
  eocd.writeUInt32LE(cenBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  return Buffer.concat([...chunks, cenBuf, eocd]);
}
