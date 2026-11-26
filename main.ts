// One Line, One Laugh — make.fun bounty u-deysumbrella-one-line-one-laugh-e0cdcda9
// Writes a single funny line (1-140 chars, UTF-8) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I told my AI agent to take a day off — it spent the whole day updating itself and came back more burned out than me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
