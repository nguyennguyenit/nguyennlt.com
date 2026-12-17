import fs from "node:fs";
import { nfc, viWordRegex } from "./vi-text.mjs";

/**
 * Keyword bucket rules for the analyzer (`.editorial/keyword-rules.json`, v1).
 *
 * Bucket shape (site and core alike): `{ name, label, pattern, wordBoundary? }`.
 * Core buckets are injected (`coreBuckets`); they ship with the keyword-analyzer skill.
 */

export const RULES_SCHEMA_VERSION = 1;
export const FALLBACK_BUCKET = Object.freeze({ name: "khac", label: "Tổng quan" });
const NAME_PATTERN = /^[a-z0-9]+(?:[-_][a-z0-9]+)*$/;

function compilePattern(bucket) {
  return bucket.wordBoundary === true ? viWordRegex(bucket.pattern) : new RegExp(bucket.pattern, "iu");
}

/** Problems with one bucket definition, as Vietnamese messages prefixed by `where`. */
function bucketErrors(bucket, where, { legacy = false } = {}) {
  const errors = [];
  if (bucket === null || typeof bucket !== "object" || Array.isArray(bucket)) return [`${where}: phải là object`];
  if (typeof bucket.name !== "string" || !(legacy ? bucket.name : NAME_PATTERN.test(bucket.name))) errors.push(`${where}: "name" phải là chữ thường/số/gạch nối`);
  if (bucket.name === FALLBACK_BUCKET.name) errors.push(`${where}: "${FALLBACK_BUCKET.name}" là bucket dự phòng, không được khai báo`);
  if (typeof bucket.label !== "string" || !bucket.label.trim()) errors.push(`${where}: thiếu "label"`);
  if (typeof bucket.pattern !== "string" || !bucket.pattern) {
    errors.push(`${where}: thiếu "pattern"`);
  } else {
    try {
      compilePattern(bucket);
    } catch (error) {
      errors.push(`${where}: pattern không hợp lệ (${error.message})`);
    }
  }
  if (bucket.wordBoundary !== undefined && typeof bucket.wordBoundary !== "boolean") errors.push(`${where}: "wordBoundary" phải là true/false`);
  return errors;
}

/** All problems in a v1 rules object against the available core buckets; `[]` when valid. */
export function validateRules(raw, coreBuckets = []) {
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) return ["gốc phải là object"];
  const errors = [];
  if (raw.schemaVersion !== RULES_SCHEMA_VERSION) errors.push(`schemaVersion phải là ${RULES_SCHEMA_VERSION}`);
  if (raw.core !== undefined && typeof raw.core !== "boolean") errors.push('"core" phải là true/false');
  const coreNames = new Set(coreBuckets.map((b) => b.name));

  const disable = raw.disable ?? [];
  if (!Array.isArray(disable)) {
    errors.push('"disable" phải là mảng tên bucket lõi');
  } else {
    for (const name of disable) {
      if (!coreNames.has(name)) errors.push(`disable: "${name}" không phải bucket lõi (có: ${[...coreNames].join(", ") || "không có"})`);
    }
  }

  const buckets = raw.buckets ?? [];
  if (!Array.isArray(buckets)) {
    errors.push('"buckets" phải là mảng');
    return errors;
  }
  const enabledCore = raw.core === false ? new Set() : new Set([...coreNames].filter((n) => !(Array.isArray(disable) && disable.includes(n))));
  const seen = new Set();
  buckets.forEach((bucket, i) => {
    errors.push(...bucketErrors(bucket, `buckets[${i}]`));
    const name = bucket?.name;
    if (typeof name !== "string") return;
    if (seen.has(name)) errors.push(`buckets[${i}]: tên "${name}" bị trùng trong file`);
    seen.add(name);
    if (enabledCore.has(name)) errors.push(`buckets[${i}]: tên "${name}" trùng bucket lõi đang bật; đổi tên hoặc thêm vào "disable"`);
  });
  return errors;
}

function build(buckets) {
  const compiled = buckets.map((b) => ({ name: b.name, label: b.label, regex: compilePattern(b) }));
  return {
    /** Ordered buckets (without the fallback). */
    buckets: compiled.map(({ name, label }) => ({ name, label })),
    /** Name and label of the first bucket whose pattern matches; the fallback when none does. */
    classify(keyword) {
      const text = nfc(keyword).toLowerCase().trim();
      for (const b of compiled) if (b.regex.test(text)) return { name: b.name, label: b.label };
      return { ...FALLBACK_BUCKET };
    },
  };
}

/**
 * Compile rules. `raw` is either the legacy list `[[name, regex, label], ...]` (replaces everything, core off)
 * or a v1 object. Order: site buckets, then enabled core buckets, then the `khac` fallback; first match wins.
 * Returns `{ buckets, classify(keyword) => {name, label} }`. Throws with every validation error listed.
 */
export function compileRules(raw, coreBuckets = []) {
  if (Array.isArray(raw)) {
    const errors = [];
    const buckets = raw.map((row, i) => {
      if (!Array.isArray(row) || row.length !== 3) {
        errors.push(`rules[${i}]: phải là [name, regex, label]`);
        return null;
      }
      const [name, pattern, label] = row;
      const bucket = { name, label, pattern };
      errors.push(...bucketErrors(bucket, `rules[${i}]`, { legacy: true }));
      return bucket;
    });
    if (errors.length) throw new Error(`Quy tắc keyword không hợp lệ:\n- ${errors.join("\n- ")}`);
    return build(buckets);
  }
  const errors = validateRules(raw, coreBuckets);
  if (errors.length) throw new Error(`Quy tắc keyword không hợp lệ:\n- ${errors.join("\n- ")}`);
  const disabled = new Set(raw.disable ?? []);
  const core = raw.core === false ? [] : coreBuckets.filter((b) => !disabled.has(b.name));
  return build([...(raw.buckets ?? []), ...core]);
}

/** Read a rules file (v1 object or legacy list) and compile it. */
export function loadRules(file, coreBuckets = []) {
  let raw;
  try {
    raw = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (error) {
    throw new Error(`${file}: không đọc được (${error.message})`);
  }
  return compileRules(raw, coreBuckets);
}
