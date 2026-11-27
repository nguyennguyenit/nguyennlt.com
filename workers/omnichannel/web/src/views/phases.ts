import type { App } from "../app";
import { phaseDetail, selectButton } from "../detail";
import { h } from "../dom";

/** `#phases`: one section per phase with its question, outputs, rhythm and blocks by channel. */
export function buildPhases(app: App, root: HTMLElement): void {
  const { data } = app;
  root.replaceChildren(
    ...data.phases.map((p) => {
      const byChannel = data.channels
        .map((c) => ({ c, blocks: data.blocks.filter((b) => b.phase === p.id && b.channel === c.id) }))
        .filter((g) => g.blocks.length > 0);
      return h(
        "section",
        { "data-phase": p.id },
        ...phaseDetail(p),
        h("h3", {}, "Khối theo kênh"),
        h(
          "dl",
          { class: "by-channel" },
          ...byChannel.flatMap(({ c, blocks }) => [
            h("dt", {}, c.name),
            h("dd", {}, ...blocks.map((b) => selectButton(app, "block", b.id, b.name))),
          ]),
        ),
      );
    }),
  );
}
