import { fileURLToPath } from "node:url";
import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

// Tests always run against the committed fixture, never against a locally generated index.
const fixture = fileURLToPath(new URL("./tests/fixtures/posts.json", import.meta.url));

export default defineConfig({
  plugins: [cloudflareTest({ wrangler: { configPath: "./wrangler.jsonc" } })],
  resolve: { alias: [{ find: /^.*\/generated\/posts\.json$/, replacement: fixture }] },
  test: { include: ["tests/worker/**/*.test.ts"] },
});
