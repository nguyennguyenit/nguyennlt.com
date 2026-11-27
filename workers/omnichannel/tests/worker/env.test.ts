import { env } from "cloudflare:workers";
import { describe, expect, test } from "vitest";
import { isAllowed, type WorkerEnv } from "../../src/worker/env";

const base = env as WorkerEnv;
const withEmails = (ALLOWED_EMAILS: string | undefined): WorkerEnv => ({ ...base, ALLOWED_EMAILS });

describe("isAllowed", () => {
  test("matches case-insensitively", () => {
    expect(isAllowed("Owner@Test.vn", base)).toBe(true);
  });

  test("rejects emails outside the list", () => {
    expect(isAllowed("x@test.vn", base)).toBe(false);
  });

  test("tolerates spaces around entries", () => {
    expect(isAllowed("member@test.vn", withEmails(" owner@test.vn , member@test.vn "))).toBe(true);
  });

  test.each([undefined, "", " , "])("fails closed when ALLOWED_EMAILS is %j", (value) => {
    expect(isAllowed("owner@test.vn", withEmails(value))).toBe(false);
    expect(isAllowed("", withEmails(value))).toBe(false);
  });

  test("rejects missing emails", () => {
    expect(isAllowed(undefined, base)).toBe(false);
  });
});
