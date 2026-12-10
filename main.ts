// The One-Sentence Dev Horror Story — make.fun entry.
// Writes exactly one horror story, in a single sentence of at most
// 200 characters, to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

// The scare escalates in three beats: green tests, the database was
// production, and the fixtures were deleting real customers all along.
const story =
  "All 4,000 tests passed for three sprints because the test database was production, and every green CI run had been deleting real customers one fixture at a time.";

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} characters, over the ${MAX_CHARS} cap`);
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a full stop");
  }
  const periods = [...text].filter((ch) => ch === ".").length;
  if (periods !== 1) {
    throw new Error(`entry must be a single sentence, found ${periods} full stops`);
  }
  if (/[!?\n]/.test(text)) {
    throw new Error("entry must be one sentence on one line");
  }
  if (text !== text.trim() || / {2}/.test(text)) {
    throw new Error("entry must have no stray or double spaces");
  }
}

validate(story);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), story, "utf8");

console.log(`wrote ${story.length} characters to ${join(outDir, "entry.txt")}`);
