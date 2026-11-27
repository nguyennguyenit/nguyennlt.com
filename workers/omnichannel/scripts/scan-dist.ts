import { scanDist } from "./lib/scan-dist";

const findings = scanDist("dist", "generated/framework.json");
if (findings.length > 0) {
  for (const f of findings) console.error(f);
  process.exit(1);
}
console.log("OK dist has no framework data or source traces");
