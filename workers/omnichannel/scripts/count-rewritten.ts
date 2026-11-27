import { countRewritten } from "../src/schema/count";
import { loadSourceData } from "../src/schema/load";
import { dataDir } from "./args";

const report = countRewritten(loadSourceData(dataDir()));
let done = 0;
let total = 0;
for (const [name, c] of Object.entries(report)) {
  console.log(`${name} ${c.rewritten}/${c.total}`);
  done += c.rewritten;
  total += c.total;
}
console.log(`total ${done}/${total}`);
