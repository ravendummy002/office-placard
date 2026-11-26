// Office Artifacts: The One-Line Placard Contest — one line
// for a placard on an office artifact. make.fun entry for
// u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2.
// Writes the placard, one line, to /output/entry.txt.
//
// The placard is funny because it is a permanent confession
// that nobody will make: this printer has been out of order
// since 2019, and it will stay out of order until someone
// admits they broke it. Nobody will admit it. The printer
// knows — the printer is the only witness, and it cannot speak.

import { mkdirSync, writeFileSync } from "node:fs";

const placard =
  "PLACARD: This printer is out of order since 2019. It stays out of order until someone confesses. Nobody will admit it. The printer knows.";

const LIMIT = 180;

if (placard.length < 1 || placard.length > LIMIT) {
  throw new Error(`placard must be 1-${LIMIT} characters; got ${placard.length}`);
}
if (placard.includes("\n") || placard.trim().length === 0) {
  throw new Error("placard must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", placard, "utf8");
console.log(`wrote /output/entry.txt (${placard.length} characters)`);
console.log(placard);
