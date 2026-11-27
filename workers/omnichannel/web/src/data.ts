import type { PublicData } from "../../src/schema/public";

export class DataError extends Error {
  constructor(readonly status: number) {
    super(`HTTP ${status}`);
  }
}

/** Framework data is served only by the Worker behind Access; it is never bundled. */
export async function loadData(): Promise<PublicData> {
  const res = await fetch("/api/framework", { credentials: "same-origin", headers: { accept: "application/json" } });
  if (res.status !== 200) throw new DataError(res.status);
  return (await res.json()) as PublicData;
}
