import { countsOf } from "../src/schema/count";
import { loadBaseline, loadSourceData } from "../src/schema/load";
import { validateDataset } from "../src/schema/validate";
import { dataDir } from "./args";

const dir = dataDir();
const data = loadSourceData(dir);
const errors = validateDataset(data, loadBaseline(dir));
if (errors.length > 0) {
  for (const e of errors) console.error(e);
  process.exit(1);
}
const c = countsOf(data);
console.log(
  `OK phases=${c.phases} platforms=${c.platforms} channels=${c.channels} blocks=${c.blocks} links=${c.links} noteItems=${c.noteItems} brokenRefs=0`,
);
