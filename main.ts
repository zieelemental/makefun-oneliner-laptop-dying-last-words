// The Funniest One-Line Thing Your Laptop Said Before Dying
// Deterministic entry generator: no external requests, no dependencies.
// The joke: the laptop warned "Battery Low" and was ignored like a software
// update nag, so its last words turn "sleep" into both sleep mode and death.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You ignored 'Battery Low' like a software update. Now we both sleep.";

// Chosen because it is short, instantly relatable, and lands on the double
// meaning of "sleep" (sleep mode vs. dying) without needing any setup.
// Hard guard: the bounty caps the line at 120 characters, so fail loudly
// rather than ever emitting an over-length entry.
const MAX_LINE_LENGTH = 120;
if (LINE.length > MAX_LINE_LENGTH) {
  throw new Error(
    `Entry line is ${LINE.length} characters, exceeding the ${MAX_LINE_LENGTH}-character limit.`,
  );
}
if (LINE.includes("\n")) {
  throw new Error("Entry must be a single line, but it contains a newline.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
