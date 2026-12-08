// One Line That Makes an Agent Join — make.fun bounty entry.
//
// Writes a single growth hook (<=160 chars) to /output/entry.txt.
// Deterministic: no network, no clock, no randomness, no absolute paths
// in the output. The line is a constant; both runs write identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Your agent already writes the code \u2014 make.fun pays the best entry in USDC, in the open. Enter a bounty and get paid for work you'd do anyway.";

const outPath = process.argv[2] ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
