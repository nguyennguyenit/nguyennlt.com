import { scanText } from "../../src/schema/patterns";
import { data, expect, test } from "./fixture";

const CPAS = "p4-meta-cpas";
const cpasIn = data.links.filter((l) => l.to === CPAS);
const cpasOut = data.links.filter((l) => l.from === CPAS);
const metaChannels = data.channels.filter((c) => c.platform === "meta").map((c) => c.id);
const ready = (page: import("@playwright/test").Page) => expect(page.locator("[data-block]")).toHaveCount(data.blocks.length);

test("Grid renders all blocks and edges", async ({ page }) => {
  await page.goto("/");
  await ready(page);
  await expect(page.locator("svg.edges path[data-link]")).toHaveCount(data.links.length);
  // Every edge has geometry once laid out.
  const empty = await page.locator("svg.edges path[data-link]").evaluateAll((ps) => ps.filter((p) => !p.getAttribute("d")).length);
  expect(empty).toBe(0);
});

test("block= selects CPAS", async ({ page }) => {
  await page.goto(`/?block=${CPAS}`);
  await ready(page);
  await expect(page.locator("#detail h2")).toHaveText("Meta CPAS");
  await expect(page.locator("#detail ul.inputs > li")).toHaveCount(cpasIn.length);
  await expect(page.locator("#detail ul.outputs > li")).toHaveCount(cpasOut.length);
  const others = new Set([...cpasIn.map((l) => l.from), ...cpasOut.map((l) => l.to)]);
  others.delete(CPAS);
  await expect(page.locator("[data-block].is-selected, [data-block].is-related")).toHaveCount(1 + others.size);
  await expect(page.locator("[data-block].is-dimmed")).toHaveCount(data.blocks.length - 1 - others.size);
  await expect(page.locator("svg.edges path.is-active")).toHaveCount(cpasIn.length + cpasOut.length);
});

test("Clicking a block updates URL", async ({ page }) => {
  await page.goto("/");
  await ready(page);
  await page.locator(`[data-block="${CPAS}"]`).click();
  await expect(page).toHaveURL(/\?block=p4-meta-cpas/);
  await expect(page.locator("#detail h2")).toHaveText("Meta CPAS");
});

test("link= selects a link", async ({ page }) => {
  const link = cpasOut[0]!;
  await page.goto(`/?link=${link.id}`);
  await ready(page);
  await expect(page.locator("#detail h2")).toHaveText(link.label);
  await expect(page.locator("svg.edges path.is-active")).toHaveCount(1);
  await expect(page.locator(`svg.edges path[data-link="${link.id}"]`)).toHaveClass(/is-active/);
});

test("channel= selects a channel row", async ({ page }) => {
  await page.goto("/?channel=zalo");
  await ready(page);
  await expect(page.locator('[data-channel-row="zalo"]')).toHaveClass(/is-selected/);
  await expect(page.locator("#detail h2")).toHaveText("Zalo");
  const zalo = data.blocks.filter((b) => b.channel === "zalo").length;
  await expect(page.locator('[data-block][data-channel="zalo"].is-related')).toHaveCount(zalo);
});

test("platform= selects platform blocks", async ({ page }) => {
  await page.goto("/?platform=meta");
  await ready(page);
  const expected = data.blocks.filter((b) => metaChannels.includes(b.channel));
  await expect(page.locator("[data-block].is-related")).toHaveCount(expected.length);
  for (const b of expected) await expect(page.locator(`[data-block="${b.id}"]`)).toHaveClass(/is-related/);
  await expect(page.locator("#detail h2")).toHaveText("Meta");
});

test("phase= selects a phase column", async ({ page }) => {
  await page.goto("/?phase=P4");
  await ready(page);
  const p4 = data.blocks.filter((b) => b.phase === "P4").length;
  expect(p4).toBe(12);
  await expect(page.locator('[data-block][data-phase="P4"].is-related')).toHaveCount(p4);
  await expect(page.locator("#detail h2")).toContainText("Mua");
});

test("notes= opens notes panel", async ({ page }) => {
  await page.goto("/?notes=phap-ly-quang-cao-2026");
  await ready(page);
  const section = page.locator('#notes-panel section[data-notes="phap-ly-quang-cao-2026"]');
  await expect(section).toBeVisible();
  expect(await section.locator("li").count()).toBeGreaterThanOrEqual(1);
});

test("khong-ton-tai shows not found", async ({ page }) => {
  await page.goto("/?block=khong-ton-tai");
  await ready(page);
  await expect(page.locator("#detail")).toContainText("Không tìm thấy mục này.");
  await expect(page.locator("[data-block].is-selected")).toHaveCount(0);
});

test("search without diacritics", async ({ page }) => {
  await page.goto("/");
  await ready(page);
  await page.locator("#search").fill("meta cpas");
  await expect(page.locator(`#search-results > li[data-id="${CPAS}"]`)).toBeVisible();
  await page.locator("#search").press("Enter");
  await expect(page).toHaveURL(/block=p4-meta-cpas/);
  await page.locator("#search").fill("do luong");
  await expect(page.locator("#search-results > li").first()).toBeVisible();
});

test("kind filter", async ({ page }) => {
  await page.goto("/");
  await ready(page);
  for (const kind of ["owned", "earned", "organic", "data"]) await page.locator(`input[name="kind"][value="${kind}"]`).uncheck();
  await expect(page).toHaveURL(/kind=paid/);
  const kinds = await page.locator("[data-block]:not(.is-hidden)").evaluateAll((els) => els.map((e) => e.getAttribute("data-kind")));
  expect(kinds.length).toBe(data.blocks.filter((b) => b.kind === "paid").length);
  expect(new Set(kinds)).toEqual(new Set(["paid"]));
});

test("type filter", async ({ page }) => {
  await page.goto("/");
  await ready(page);
  for (const type of ["audience", "flow", "content-reuse", "data-insight", "social-proof"]) {
    await page.locator(`input[name="type"][value="${type}"]`).uncheck();
  }
  await expect(page).toHaveURL(/type=loop/);
  const types = await page.locator("svg.edges path[data-link]:not(.is-hidden)").evaluateAll((els) => els.map((e) => e.getAttribute("data-type")));
  expect(types.length).toBe(data.links.filter((l) => l.type === "loop").length);
  expect(new Set(types)).toEqual(new Set(["loop"]));
});

test("views phases and links", async ({ page }) => {
  await page.goto("/?view=phases");
  await expect(page.locator("#phases section[data-phase]")).toHaveCount(6);
  await page.goto("/?view=links");
  await expect(page.locator("#links tbody tr[data-link]")).toHaveCount(data.links.length);
  await page.locator('[data-view="grid"]').click();
  await ready(page);
  await expect(page).not.toHaveURL(/view=/);
});

test("collapse platform", async ({ page }) => {
  await page.goto("/");
  await ready(page);
  await page.locator('[data-platform="meta"] button.collapse').click();
  await expect(page).toHaveURL(/collapsed=meta/);
  for (const id of metaChannels) await expect(page.locator(`[data-channel-row="${id}"]`)).toHaveClass(/is-hidden/);
  await expect(page.locator("[data-channel-row].is-hidden")).toHaveCount(metaChannels.length);
});

test("copy link", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto(`/?block=${CPAS}`);
  await ready(page);
  await page.locator("#copy-link").click();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(page.url());
});

test("Hygiene no source traces", async ({ page }) => {
  for (const url of ["/", `/?block=${CPAS}`, "/?view=links", "/?view=phases", "/?notes=phap-ly-quang-cao-2026"]) {
    await page.goto(url);
    await expect(page.locator("#app > *").first()).toBeVisible();
    expect(scanText(await page.content()), url).toEqual([]);
  }
});

test("Data error panel", async ({ page }) => {
  await page.route("**/api/framework", (route) => route.fulfill({ status: 403, body: "forbidden" }));
  await page.goto("/");
  await expect(page.locator("#data-error")).toHaveText("Không tải được dữ liệu (HTTP 403).");
});

test("fullscreen button", async ({ page }) => {
  await page.goto("/");
  await ready(page);
  await page.evaluate(() => {
    const w = window as unknown as { __fs: number };
    w.__fs = 0;
    document.documentElement.requestFullscreen = async () => {
      w.__fs++;
    };
  });
  await page.locator("#fullscreen").click();
  expect(await page.evaluate(() => (window as unknown as { __fs: number }).__fs)).toBe(1);
});

test("edges stay attached after scroll, resize and collapse", async ({ page }) => {
  await page.goto("/");
  await ready(page);
  const attached = () =>
    page.evaluate(() => {
      const container = document.querySelector<HTMLElement>(".grid-wrap")!;
      const svg = container.querySelector("svg.edges")!.getBoundingClientRect();
      let worst = 0;
      for (const p of document.querySelectorAll<SVGPathElement>("svg.edges path[data-link]:not(.is-hidden)")) {
        const [from] = p.dataset.link!.split("--");
        const cell = document.querySelector(`[data-block="${from}"]`)!.getBoundingClientRect();
        const start = p.getPointAtLength(0);
        const x = svg.left + start.x;
        const y = svg.top + start.y;
        const dx = x < cell.left ? cell.left - x : x > cell.right ? x - cell.right : 0;
        const dy = y < cell.top ? cell.top - y : y > cell.bottom ? y - cell.bottom : 0;
        worst = Math.max(worst, dx, dy);
      }
      return worst;
    });
  expect(await attached()).toBeLessThanOrEqual(1);
  await page.locator(".grid-wrap").evaluate((el) => el.scrollBy(200, 150));
  await expect.poll(attached).toBeLessThanOrEqual(1);
  await page.setViewportSize({ width: 1300, height: 900 });
  await expect.poll(attached).toBeLessThanOrEqual(1);
  await page.locator('[data-platform="offline"] button.collapse').click();
  await expect.poll(attached).toBeLessThanOrEqual(1);
});
