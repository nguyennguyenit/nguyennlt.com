import { setupNetwork } from "@msw/cloudflare";
import { http, HttpResponse } from "msw";
import { afterAll, afterEach, beforeAll, beforeEach } from "vitest";
import { ISSUER, jwksOf, TEAM } from "./keys";

/** What the mocked Access endpoints saw during the current test. */
export const seen = {
  certs: 0,
  jwks: 0,
  tokenRequests: [] as URLSearchParams[],
  unexpected: [] as string[],
};

let idToken: () => Promise<string> = () => Promise.reject(new Error("no id_token configured for this test"));
/** Sets the id_token the mocked SaaS token endpoint returns. */
export function onToken(factory: () => Promise<string>): void {
  idToken = factory;
}

const handlers = [
  http.get(`${TEAM}/cdn-cgi/access/certs`, () => {
    seen.certs++;
    return HttpResponse.json(jwksOf("access"));
  }),
  http.get(`${ISSUER}/jwks`, () => {
    seen.jwks++;
    return HttpResponse.json(jwksOf("saas"));
  }),
  http.post(`${ISSUER}/token`, async ({ request }) => {
    seen.tokenRequests.push(new URLSearchParams(await request.text()));
    return HttpResponse.json({ access_token: "upstream-access", token_type: "Bearer", id_token: await idToken() });
  }),
  // Any other outbound request is a test bug: record it and fail the fetch.
  http.all("*", ({ request }) => {
    seen.unexpected.push(`${request.method} ${request.url}`);
    return HttpResponse.error();
  }),
];

const network = setupNetwork();

/** Installs the mocked Access endpoints for every test in the calling file. */
export function useAccessNetwork(): void {
  beforeAll(async () => {
    await network.enable();
    // beforeAll hooks in the test file (e.g. obtaining a bearer) run before any beforeEach.
    network.resetHandlers(...handlers);
  });
  beforeEach(() => {
    network.resetHandlers(...handlers);
    seen.certs = 0;
    seen.jwks = 0;
    seen.tokenRequests = [];
    seen.unexpected = [];
  });
  afterEach(() => {
    if (seen.unexpected.length > 0) throw new Error(`Unexpected outbound requests: ${seen.unexpected.join(", ")}`);
  });
  afterAll(() => network.disable());
}
