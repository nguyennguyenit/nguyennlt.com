import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, test } from "vitest";
import { scanDist } from "../scripts/lib/scan-dist";

function fixture(files: Record<string, string>, framework: object = { blocks: [{ id: "p4-meta-cpas", name: "Meta CPAS" }, { id: "p1-ab", name: "Ngắn" }] }) {
  const root = mkdtempSync(join(tmpdir(), "omni-scan-"));
  const dist = join(root, "dist");
  mkdirSync(join(dist, "assets"), { recursive: true });
  for (const [path, content] of Object.entries(files)) writeFileSync(join(dist, path), content);
  const json = join(root, "framework.json");
  writeFileSync(json, JSON.stringify(framework));
  return { dist, json };
}

describe("scanDist", () => {
  test("a clean build has no findings", () => {
    const { dist, json } = fixture({ "index.html": "<div id=app></div>", "assets/app.js": "console.log(1)" });
    expect(scanDist(dist, json)).toEqual([]);
  });

  test("flags the source brand", () => {
    const { dist, json } = fixture({ "assets/app.js": "// from noti.vn" });
    expect(scanDist(dist, json).join("\n")).toMatch(/assets\/app\.js.*BRAND/);
  });

  test("flags the internal rewritten flag", () => {
    const { dist, json } = fixture({ "assets/app.js": 'x={"rewritten":false}' });
    expect(scanDist(dist, json).join("\n")).toMatch(/rewritten/);
  });

  test("flags framework block ids and long names bundled into assets", () => {
    const { dist, json } = fixture({ "assets/a.js": 'go("p4-meta-cpas")', "assets/b.js": "Meta CPAS" });
    const findings = scanDist(dist, json).join("\n");
    expect(findings).toMatch(/assets\/a\.js.*p4-meta-cpas/);
    expect(findings).toMatch(/assets\/b\.js.*Meta CPAS/);
  });

  test("ignores names shorter than six characters", () => {
    const { dist, json } = fixture({ "assets/a.js": "Ngắn" });
    expect(scanDist(dist, json)).toEqual([]);
  });

  test("scans the framework JSON itself for brand and rewritten", () => {
    const { dist, json } = fixture({ "index.html": "ok" }, { blocks: [], note: "noti.vn", rewritten: true });
    const findings = scanDist(dist, json).join("\n");
    expect(findings).toMatch(/framework\.json.*BRAND/);
    expect(findings).toMatch(/framework\.json.*rewritten/);
  });
});
