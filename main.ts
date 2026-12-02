import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late \u2014 my Roomba herded me back to bed twice because it decided I wasn't done sleeping.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, line, "utf8");
