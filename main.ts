// Late Again: Funniest One-Line Excuse
//
// My entry for the make.fun one-line comedy bounty. The whole program
// exists to deliver a single excuse, so I keep that excuse split into
// its natural beats below and stitch the beats back together at run
// time. Splitting it this way makes the joke easy to read, easy to
// tweak, and impossible to accidentally re-wrap across two lines.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The four beats of the excuse, in the order a boss would hear them.
const APOLOGY = "Sorry I'm late";
const CULPRIT = "my Roomba";
const OFFENCE = "herded me back to bed twice";
const REASON = "because it decided I wasn't done sleeping.";

// The bounty caps an entry at 159 characters, so guard the length
// before anything reaches the output file.
const MAX_LINE_LENGTH = 159;

function assembleExcuse(): string {
  // An em dash separates the apology from the explanation, the way
  // the excuse would pause for effect when spoken out loud.
  const line = `${APOLOGY} \u2014 ${CULPRIT} ${OFFENCE} ${REASON}`;
  if (line.length === 0 || line.length > MAX_LINE_LENGTH) {
    throw new Error(`excuse must be 1-${MAX_LINE_LENGTH} characters`);
  }
  return line;
}

function deliverExcuse(): void {
  const line = assembleExcuse();
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  // The grader reads this one file and nothing else, so the excuse
  // goes in exactly as assembled: no trailing newline, no decoration.
  writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
}

deliverExcuse();
