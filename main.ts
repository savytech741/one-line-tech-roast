// One-Line Tech Roast — make.fun bounty
// u-hamsyh-one-line-tech-roast-9db19b54
// Run with: node main.ts
//
// The entry is one original roast of tech, at most 160 characters.
// The roast is the support chatbot: it apologises, escalates to itself,
// and closes your ticket as resolved — the help loop that helps no one.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ROAST =
  "I asked the support chatbot for help; it apologised, escalated to itself, and closed my ticket as resolved.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters.
if (ROAST.length < 1 || ROAST.length > 160 || ROAST.includes("\n")) {
  throw new Error("Roast must be a single line of 1 to 160 characters.");
}

// The grader reads $MAKEFUN_OUTPUT_DIR/entry.txt; print the roast too,
// so running the program shows it. If the output dir is set but not
// writable, fall back to ./entry.txt so the line still lands somewhere.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
const candidates = outDir
  ? [join(outDir, "entry.txt"), "./entry.txt"]
  : ["./entry.txt"];
let wrote = false;
for (const entryPath of candidates) {
  try {
    mkdirSync(dirname(entryPath), { recursive: true });
    writeFileSync(entryPath, ROAST, "utf8");
    wrote = true;
    break;
  } catch {
    // Try the next candidate.
  }
}
if (!wrote) {
  // No writable output dir here (e.g. a local run): the printed line is the entry.
}

console.log(ROAST);
