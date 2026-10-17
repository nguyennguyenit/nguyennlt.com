import { createCore } from "../../src/core/index";
import { loadSourceData } from "../../src/schema/load";
import { toPublic } from "../../src/schema/public";

export const BASE = "https://omnichannel.test";

export function loadCore() {
  return createCore(toPublic(loadSourceData()), { baseUrl: BASE });
}
