import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { nfc } from "./vi-text.mjs";

/**
 * Keyword map v1: `.editorial/keyword-map.json`, the site's single list of target keywords.
 *
 * In memory a map is `{ schemaVersion: 1, headTerm, keywords: Map<id, entry> }`.
 * Entries are plain data; keywords never become object keys, so `__proto__` is just a string.
 * Entry: `{ keyword, aliases[], volume|null, cluster|null, intent|null, plan|null, removed|null }`.
 * Article status is NOT stored here; it is derived from article frontmatter.
 */

export const MAP_FILE = "keyword-map.json";
export const MAP_SCHEMA_VERSION = 1;
export const LOCK_STALE_MS = 10 * 60 * 1000;
const RENAME_RETRIES = 5;
const ID_PATTERN = /^kw-[0-9a-f]{12}$/;
const CONTROL_CHARS = /[\u0000-\u001f\u007f-\u009f]/;
const PLANS = ["planned", "skipped"];
const PILLAR_LEVELS = new Set(["parent pillar", "child pillar"]);

/** Normalised comparison key: NFC, lowercase, single spaces. */
export function keyOf(text) {
  return nfc(text).toLowerCase().trim().replace(/\s+/g, " ");
}

/** Stable id from the keyword as first created; later display changes never alter it. */
export function makeId(keyword) {
  return `kw-${crypto.createHash("sha256").update(keyOf(keyword)).digest("hex").slice(0, 12)}`;
}

function cleanKeyword(value, label) {
  if (typeof value !== "string") throw new Error(`${label}: keyword phải là chuỗi`);
  if (CONTROL_CHARS.test(value)) throw new Error(`${label}: keyword chứa ký tự điều khiển: ${JSON.stringify(value)}`);
  const text = nfc(value).trim().replace(/\s+/g, " ");
  if (!text) throw new Error(`${label}: keyword rỗng`);
  return text;
}

/** A new, empty map. */
export function createMap(headTerm = null) {
  return { schemaVersion: MAP_SCHEMA_VERSION, headTerm, keywords: new Map() };
}

const CLUSTER_KEYS = ["childPillar", "level", "role", "eligible"];
const INTENT_KEYS = ["primary", "journey", "sub", "confidence"];

function pick(source, keys) {
  const out = {};
  for (const k of keys) out[k] = source[k] ?? null;
  return out;
}

/** Entry with the fixed key order the file uses. */
function normalizeEntry(e) {
  return {
    keyword: e.keyword,
    aliases: [...e.aliases],
    volume: e.volume ?? null,
    cluster: e.cluster ? { ...pick(e.cluster, CLUSTER_KEYS), eligible: e.cluster.eligible === true } : null,
    intent: e.intent ? pick(e.intent, INTENT_KEYS) : null,
    plan: e.plan ?? null,
    removed: e.removed ? { reason: e.removed.reason ?? null, at: e.removed.at ?? null } : null,
  };
}

/** Parse and validate map JSON text; throws a Vietnamese error on any structural problem. */
export function parseMap(text, label = MAP_FILE) {
  let raw;
  try {
    raw = JSON.parse(text);
  } catch (error) {
    throw new Error(`${label}: JSON không hợp lệ (${error.message})`);
  }
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) throw new Error(`${label}: gốc phải là object`);
  if (raw.schemaVersion !== MAP_SCHEMA_VERSION) {
    throw new Error(`${label}: phiên bản bản đồ không hỗ trợ (${JSON.stringify(raw.schemaVersion)}, cần ${MAP_SCHEMA_VERSION})`);
  }
  if (raw.keywords === null || typeof raw.keywords !== "object" || Array.isArray(raw.keywords)) {
    throw new Error(`${label}: "keywords" phải là object`);
  }
  const map = createMap(typeof raw.headTerm === "string" ? raw.headTerm : null);
  for (const [id, e] of Object.entries(raw.keywords)) {
    if (!ID_PATTERN.test(id)) throw new Error(`${label}: id không hợp lệ ${JSON.stringify(id)}`);
    if (e === null || typeof e !== "object" || Array.isArray(e)) throw new Error(`${label}: ${id} phải là object`);
    const keyword = cleanKeyword(e.keyword, `${label}: ${id}`);
    const aliases = Array.isArray(e.aliases) ? e.aliases.map((a) => cleanKeyword(a, `${label}: ${id} alias`)) : [];
    if (e.plan != null && !PLANS.includes(e.plan)) throw new Error(`${label}: ${id} plan phải là ${PLANS.join(" | ")} hoặc null`);
    const volume = typeof e.volume === "number" && Number.isFinite(e.volume) ? e.volume : null;
    map.keywords.set(id, normalizeEntry({ ...e, keyword, aliases, volume }));
  }
  return map;
}

/** Deterministic JSON text: ids sorted, entry keys in fixed order, trailing newline. */
export function serializeMap(map) {
  const keywords = {};
  for (const id of [...map.keywords.keys()].sort()) keywords[id] = normalizeEntry(map.keywords.get(id));
  return `${JSON.stringify({ schemaVersion: MAP_SCHEMA_VERSION, headTerm: map.headTerm ?? null, keywords }, null, 2)}\n`;
}

/** Read the map at `file`; null when the file does not exist. */
export function loadMap(file) {
  if (!fs.existsSync(file)) return null;
  return parseMap(fs.readFileSync(file, "utf8"), file);
}

/**
 * Where the map lives: the `.editorial/` found walking up from `start`, stopping at the nearest git root
 * (never climbing past `.git`). With no pack yet, a new one is planned at the git root, else at `start`.
 * Returns `{ packDir, file, exists }`.
 */
export function resolveMapLocation(start = process.cwd()) {
  let dir = path.resolve(start);
  const origin = dir;
  while (true) {
    const pack = path.join(dir, ".editorial");
    if (fs.existsSync(pack) && fs.statSync(pack).isDirectory()) {
      return { packDir: pack, file: path.join(pack, MAP_FILE), exists: fs.existsSync(path.join(pack, MAP_FILE)) };
    }
    if (fs.existsSync(path.join(dir, ".git"))) {
      const packDir = path.join(dir, ".editorial");
      return { packDir, file: path.join(packDir, MAP_FILE), exists: false };
    }
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  const packDir = path.join(origin, ".editorial");
  return { packDir, file: path.join(packDir, MAP_FILE), exists: false };
}

function sleep(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function pidAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return error.code === "EPERM";
  }
}

function readLockInfo(lockFile) {
  try {
    return JSON.parse(fs.readFileSync(lockFile, "utf8"));
  } catch {
    return null;
  }
}

function lockIsStale(lockFile, now) {
  let stat;
  try {
    stat = fs.statSync(lockFile);
  } catch {
    return false;
  }
  const info = readLockInfo(lockFile);
  const at = typeof info?.at === "number" ? info.at : stat.mtimeMs;
  if (now - at > LOCK_STALE_MS) return true;
  return info !== null && !pidAlive(info.pid);
}

let lockCounter = 0;

/**
 * Atomically move the lock aside, so exactly one caller gets to judge it. `remove(capturedFile)` decides
 * whether it stays removed; if it returns false, it is linked back (create-exclusive, so a newer lock is never overwritten).
 * Returns true when the lock was removed.
 */
function takeLockAside(lockFile, remove) {
  const aside = `${lockFile}.aside-${process.pid}-${++lockCounter}-${crypto.randomBytes(4).toString("hex")}`;
  try {
    fs.renameSync(lockFile, aside);
  } catch (error) {
    if (error.code === "ENOENT") return false;
    throw error;
  }
  try {
    if (remove(aside)) return true;
    try {
      fs.linkSync(aside, lockFile);
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
    }
    return false;
  } finally {
    fs.rmSync(aside, { force: true });
  }
}

/**
 * Take `<file>.lock` (create-exclusive; pid, time and a private token inside). A stale lock (older than 10 min or
 * dead pid) is renamed aside before it is judged and removed, so two takers never delete each other's fresh lock.
 * Returns `{ release, owns }`: `release` unlinks the lock only if it still holds our token; `owns` re-checks that.
 */
export function acquireLock(file, { waitMs = 5000, now = Date.now } = {}) {
  const lockFile = `${file}.lock`;
  fs.mkdirSync(path.dirname(lockFile), { recursive: true });
  const token = crypto.randomBytes(16).toString("hex");
  const deadline = now() + waitMs;
  while (true) {
    try {
      const fd = fs.openSync(lockFile, "wx");
      try {
        fs.writeSync(fd, JSON.stringify({ pid: process.pid, at: now(), token }));
      } finally {
        fs.closeSync(fd);
      }
      const owns = () => readLockInfo(lockFile)?.token === token;
      const release = () => {
        takeLockAside(lockFile, (aside) => readLockInfo(aside)?.token === token);
      };
      return { release, owns };
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
    }
    if (lockIsStale(lockFile, now())) {
      takeLockAside(lockFile, (aside) => lockIsStale(aside, now()));
      continue;
    }
    if (now() >= deadline) throw new Error(`${path.basename(file)} đang bị tiến trình khác khoá (${lockFile}); thử lại sau`);
    sleep(50);
  }
}

/**
 * Write `text` to `file` via `.tmp-<pid>` + rename; a failure leaves `file` untouched.
 * `beforeRename` is a test seam; `mayCommit()` is checked last and a falsy result aborts (lock fencing).
 */
export function writeFileAtomic(file, text, { beforeRename, mayCommit } = {}) {
  const tmp = `${file}.tmp-${process.pid}`;
  try {
    fs.writeFileSync(tmp, text);
    if (beforeRename) beforeRename(tmp);
    if (mayCommit && !mayCommit()) throw new Error(`${path.basename(file)}: mất khoá trước khi ghi; không ghi gì, hãy chạy lại`);
    for (let attempt = 1; ; attempt++) {
      try {
        fs.renameSync(tmp, file);
        return;
      } catch (error) {
        if ((error.code !== "EPERM" && error.code !== "EBUSY") || attempt >= RENAME_RETRIES) throw error;
        sleep(20 * attempt);
      }
    }
  } catch (error) {
    fs.rmSync(tmp, { force: true });
    throw error;
  }
}

/**
 * Locked read-modify-write. Loads the map (or creates it with `headTerm`), runs `mutate(map)`, writes
 * atomically only if `mutate` returned without throwing and the lock is still ours, and returns `mutate`'s result.
 * Options: `headTerm`, `waitMs` (lock wait), `mustExist` (throw instead of creating a map; for analyzer/intent updates), `beforeRename` (test seam).
 */
export function updateMap(file, mutate, { headTerm = null, waitMs, beforeRename, mustExist = false } = {}) {
  const lock = acquireLock(file, { waitMs });
  try {
    const loaded = loadMap(file);
    if (!loaded && mustExist) throw new Error(`chưa có bản đồ từ khoá (${file}); chạy keyword-cleaner --map trước`);
    const map = loaded ?? createMap(headTerm);
    if (headTerm && !map.headTerm) map.headTerm = headTerm;
    const result = mutate(map);
    writeFileAtomic(file, serializeMap(map), { beforeRename, mayCommit: lock.owns });
    return result;
  } finally {
    lock.release();
  }
}

/** key -> Set(ids) over every entry's keyword and aliases. */
function buildIndex(map) {
  const index = new Map();
  for (const [id, entry] of map.keywords) indexEntry(index, id, entry);
  return index;
}

function indexEntry(index, id, entry) {
  for (const text of [entry.keyword, ...entry.aliases]) {
    const key = keyOf(text);
    if (!index.has(key)) index.set(key, new Set());
    index.get(key).add(id);
  }
}

function addAlias(entry, text) {
  const key = keyOf(text);
  if (key === keyOf(entry.keyword) || entry.aliases.some((a) => keyOf(a) === key)) return;
  entry.aliases.push(text);
}

function finiteVolume(v) {
  return typeof v === "number" && Number.isFinite(v) ? v : null;
}

/** Deterministic unused id for a keyword; a clash with another entry's id (48-bit hash, or an entry created under an older display keyword) gets a numbered rehash. */
function freeId(map, keyword) {
  let id = makeId(keyword);
  for (let n = 2; map.keywords.has(id); n++) {
    id = `kw-${crypto.createHash("sha256").update(`${keyOf(keyword)}\u0000${n}`).digest("hex").slice(0, 12)}`;
  }
  return id;
}

/**
 * Apply cleaner output. Only the cleaner calls this. All-or-nothing: the work runs on a copy and `map` is only
 * replaced when every row succeeded.
 *
 * `rows`: `[{ keyword: string, volume: number|null, variants?: string[] }]`, one per cleaned keyword;
 * `variants` are the strings the cleaner folded into it (accent-less or reworded duplicates).
 * Every string of a row is matched (NFC, lowercase) against all keywords and aliases:
 * - no entry: a new one is created (id from the row keyword);
 * - one entry: updated; if the surviving display keyword changed, the old one becomes an alias, id stays;
 * - several: merged into the entry that has `plan` or `isReferenced(id)`; if more than one does the
 *   call throws naming those ids before anything is changed.
 * Split: when 2+ rows resolve to the same existing entry (a fuzzy-merged pair re-imported as separate rows), the
 * row equal to the entry's display keyword keeps the id, else the first such row in input order. Every other row
 * is cut loose: its keyword and variants are removed from that entry's aliases and it is matched/created on its own.
 * Volume: a number overwrites; `null` never does. `replace: true` marks entries absent from `rows`
 * as `removed: {reason, at}`; entries present again lose `removed`. Default leaves untouched entries alone.
 * Options: `replace`, `isReferenced(id) => boolean` (articles referencing an entry), `now` (ISO string), `reason`.
 * Returns `{ ids, created, updated, merged, removed, restored, split }` (`ids` aligned with `rows`; `split` is
 * `[{fromId, keyword, newId}]`; the rest are counts).
 */
export function importCleaned(target, rows, { replace = false, isReferenced = () => false, now = new Date().toISOString(), reason = "không còn trong output cleaner" } = {}) {
  const map = { keywords: new Map([...target.keywords].map(([id, e]) => [id, normalizeEntry(e)])) };
  const stats = { ids: [], created: 0, updated: 0, merged: 0, removed: 0, restored: 0, split: [] };

  // Plan: validate every row and resolve each against the entries as they are now.
  const plan = rows.map((row, n) => {
    const label = `dòng ${n + 1}`;
    const keyword = cleanKeyword(row.keyword, label);
    const group = [keyword, ...(row.variants ?? []).map((v) => cleanKeyword(v, `${label} biến thể`))];
    return { label, keyword, group, volume: finiteVolume(row.volume), splitFrom: null, dropKeys: new Set() };
  });
  const original = buildIndex(map);
  const targets = plan.map((p) => {
    const found = new Set();
    for (const text of p.group) for (const id of original.get(keyOf(text)) ?? []) found.add(id);
    const ids = [...found].sort();
    const held = ids.filter((x) => map.keywords.get(x).plan !== null || isReferenced(x));
    if (held.length > 1) {
      throw new Error(`${p.label}: "${p.keyword}" khớp nhiều entry đều đang được dùng (${held.join(", ")}); hãy gộp tay trước khi nhập`);
    }
    return held[0] ?? ids[0] ?? null;
  });
  const byTarget = new Map();
  targets.forEach((id, n) => {
    if (id !== null) byTarget.set(id, [...(byTarget.get(id) ?? []), n]);
  });
  for (const [id, members] of byTarget) {
    if (members.length < 2) continue;
    const display = keyOf(map.keywords.get(id).keyword);
    const keeper = members.find((n) => keyOf(plan[n].keyword) === display) ?? members[0];
    const keeperKey = keyOf(plan[keeper].keyword);
    const cut = members.filter((n) => n !== keeper && keyOf(plan[n].keyword) !== keeperKey);
    for (const n of cut) {
      plan[n].splitFrom = id;
      plan[n].dropKeys = new Set(plan[n].group.map(keyOf));
    }
    for (const n of cut) for (const k of plan[n].dropKeys) plan[keeper].dropKeys.add(k);
    plan[keeper].dropKeys.delete(keeperKey);
  }

  const index = buildIndex(map);
  const touched = new Set();
  for (const p of plan) {
    const { label, keyword, volume } = p;
    if (p.splitFrom !== null) {
      const from = map.keywords.get(p.splitFrom);
      if (from) {
        from.aliases = from.aliases.filter((x) => !p.dropKeys.has(keyOf(x)));
        for (const k of p.dropKeys) index.get(k)?.delete(p.splitFrom);
      }
    }
    const group = p.splitFrom === null ? p.group.filter((t, i) => i === 0 || !p.dropKeys.has(keyOf(t))) : p.group;

    const found = new Set();
    for (const text of group) for (const id of index.get(keyOf(text)) ?? []) found.add(id);

    let id;
    if (found.size === 0) {
      id = freeId(map, keyword);
      map.keywords.set(id, normalizeEntry({ keyword, aliases: [], volume }));
      stats.created++;
    } else {
      const ids = [...found].sort();
      const held = ids.filter((x) => map.keywords.get(x).plan !== null || isReferenced(x));
      if (held.length > 1) {
        throw new Error(`${label}: "${keyword}" khớp nhiều entry đều đang được dùng (${held.join(", ")}); hãy gộp tay trước khi nhập`);
      }
      id = held[0] ?? ids[0];
      const entry = map.keywords.get(id);
      for (const other of ids.filter((x) => x !== id)) {
        const loser = map.keywords.get(other);
        addAlias(entry, loser.keyword);
        for (const a of loser.aliases) addAlias(entry, a);
        if (entry.volume === null) entry.volume = loser.volume;
        entry.cluster ??= loser.cluster;
        entry.intent ??= loser.intent;
        map.keywords.delete(other);
        touched.delete(other);
        stats.merged++;
      }
      if (volume !== null) entry.volume = volume;
      if (keyOf(entry.keyword) !== keyOf(keyword)) {
        const previous = entry.keyword;
        entry.keyword = keyword;
        entry.aliases = entry.aliases.filter((x) => keyOf(x) !== keyOf(keyword));
        addAlias(entry, previous);
      }
      if (entry.removed) {
        entry.removed = null;
        stats.restored++;
      }
      stats.updated++;
    }

    const entry = map.keywords.get(id);
    for (const text of group) addAlias(entry, text);
    indexEntry(index, id, entry);
    for (const other of found) if (other !== id) for (const set of index.values()) set.delete(other);
    touched.add(id);
    stats.ids.push(id);
    if (p.splitFrom !== null) stats.split.push({ fromId: p.splitFrom, keyword, newId: id });
  }

  if (replace) {
    for (const [id, entry] of map.keywords) {
      if (touched.has(id) || entry.removed) continue;
      entry.removed = { reason, at: now };
      stats.removed++;
    }
  }
  target.keywords = map.keywords;
  return stats;
}

/** Look up each row's keyword; only existing entries (keyword or alias) are returned, ambiguous ones are reported. */
function matchExisting(map, rows, apply) {
  const index = buildIndex(map);
  const unmatched = [];
  let updated = 0;
  for (const row of rows) {
    if (typeof row.keyword !== "string" || CONTROL_CHARS.test(row.keyword)) {
      unmatched.push({ keyword: row.keyword, reason: "keyword không hợp lệ" });
      continue;
    }
    const ids = [...(index.get(keyOf(row.keyword)) ?? [])];
    if (ids.length === 0) {
      unmatched.push({ keyword: row.keyword, reason: "chưa có trong bản đồ, chạy keyword-cleaner --map trước" });
    } else if (ids.length > 1) {
      unmatched.push({ keyword: row.keyword, reason: `khớp nhiều entry (${ids.sort().join(", ")}), bỏ qua` });
    } else {
      apply(map.keywords.get(ids[0]), row);
      updated++;
    }
  }
  return { updated, unmatched };
}

/**
 * Apply analyzer output to entries that already exist; never creates one.
 * `rows`: `[{ keyword, childPillar, level, role, eligible, label? }]`. Rows whose `level` is
 * "Parent Pillar"/"Child Pillar" (or `label: true`) are pillar label rows and are skipped silently.
 * `eligible` is true for a non-pillar Primary Keyword row OR a Cluster root without children; false for Secondary/LSI leaves under a primary.
 * Returns `{ updated, unmatched: [{keyword, reason}] }`.
 */
export function updateCluster(map, rows) {
  const real = rows.filter((r) => !(r.label === true || PILLAR_LEVELS.has(String(r.level ?? "").toLowerCase())));
  return matchExisting(map, real, (entry, row) => {
    entry.cluster = { ...pick(row, CLUSTER_KEYS), eligible: row.eligible === true };
  });
}

/**
 * Apply intent output to entries that already exist; never creates one.
 * `rows`: `[{ keyword, primary, journey, sub, confidence, label? }]`; label rows (`label: true`) are skipped.
 * Returns `{ updated, unmatched: [{keyword, reason}] }`.
 */
export function updateIntent(map, rows) {
  return matchExisting(map, rows.filter((r) => r.label !== true), (entry, row) => {
    entry.intent = pick(row, INTENT_KEYS);
  });
}
