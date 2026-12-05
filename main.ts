// One Line to Your Past Self Before That Trade.
// Entry program: writes exactly one line of text to the output directory
// the grader hands us in MAKEFUN_OUTPUT_DIR (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "You are about to buy that coin at $4.20 after three green candles — by morning it is $0.90, and you paid for someone else's exit.";

// The gate allows 1–280 characters and exactly one line — refuse to write
// anything that breaks either rule instead of shipping a bad entry.
if (ENTRY_LINE.length < 1 || ENTRY_LINE.length > 280 || ENTRY_LINE.includes("\n")) {
  throw new Error("Entry line must be one line of 1-280 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, ENTRY_LINE, "utf8");
console.log(`Wrote ${ENTRY_LINE.length} characters to ${entryPath}`);
