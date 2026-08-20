import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)));
const fonts = path.resolve(root, "../../../src/assets/fonts");

const files = ["hero.svg", "scorecard.svg", "checklist.svg"];

for (const file of files) {
  const svg = readFileSync(path.join(root, file), "utf8");
  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: 1200 },
    font: {
      fontFiles: [
        path.join(fonts, "BeVietnamPro-Regular.ttf"),
        path.join(fonts, "BeVietnamPro-Bold.ttf"),
      ],
      defaultFontFamily: "Be Vietnam Pro",
      loadSystemFonts: false,
    },
    background: "#FAFAFA",
  });
  const png = resvg.render().asPng();
  const out = path.join(root, file.replace(".svg", ".png"));
  writeFileSync(out, png);
  console.log(`wrote ${path.relative(process.cwd(), out)} (${png.length} bytes)`);
}
