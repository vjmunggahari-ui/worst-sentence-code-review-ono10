// The Worst Sentence in a Code Review — one line, written to /output/entry.txt
// (or $OUTPUT_DIR/entry.txt when the grader sets it).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Can you review your own PR and let me know if it's safe for me to approve?";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
