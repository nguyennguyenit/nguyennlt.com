import type { Core } from "../../src/core/index";
import type { PublicData } from "../../src/schema/public";
import type { ViewState } from "./state";

/** Shared app context passed to every UI module. */
export interface App {
  data: PublicData;
  core: Core;
  state: ViewState;
  /** Replaces the state, rewrites the URL (replaceState) and re-renders. */
  set(next: ViewState): void;
}
