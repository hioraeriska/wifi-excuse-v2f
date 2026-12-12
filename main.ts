import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Bedtime block, one spoofed MAC address, and the router calls it fraud.
const excuse =
  "I blocked your son's tablet at 21:30, caught your phone using its MAC address at 21:31, and dropped the family for fraud.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
