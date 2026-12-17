// Just One More Dependency — make.fun one-line entry.
// An AI agent's excuse for needing one final package.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Trust me, just one more. It removes one dependency and only installs 40 of its own.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// The gate expects /output/entry.txt, so make sure the directory exists
// before writing, whether we are running locally or under the grader.
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, line + "\n", "utf8");

console.log(`Wrote ${line.length} characters to ${outputPath}`);
console.log(line);
