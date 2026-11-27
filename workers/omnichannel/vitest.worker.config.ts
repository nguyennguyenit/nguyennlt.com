import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    cloudflareTest({
      wrangler: { configPath: "./wrangler.jsonc" },
      miniflare: {
        // Explicit bindings win over .dev.vars (which sets DEV=1 for local dev).
        bindings: {
          ACCESS_TEAM_DOMAIN: "https://team.test",
          POLICY_AUD: "aud-test",
          ALLOWED_EMAILS: "owner@test.vn,member@test.vn",
          OWNER_EMAIL: "owner@test.vn",
          ACCESS_CLIENT_ID: "cid-test",
          ACCESS_CLIENT_SECRET: "secret-test",
          PUBLIC_BASE_URL: "https://omnichannel.nguyennlt.com",
          DEV: "0",
          ACCESS_TOKEN_TTL: "60",
        },
        kvNamespaces: ["OAUTH_KV"],
      },
    }),
  ],
  test: { include: ["tests/worker/**/*.test.ts"] },
});
