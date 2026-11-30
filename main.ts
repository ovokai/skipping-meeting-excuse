// main.ts — writes one funny excuse for skipping a meeting to /output/entry.txt.
// Node standard library only; no dependencies, no network, no reading outside files.

// 1. Hold the excuse as one fixed string. It is the whole entry: an excuse a
//    person would actually say, with a small absurd twist that earns the laugh.
const EXCUSE =
  "Sorry — my dog ate the meeting link. He's been promoted to my assistant.";

// 2. Validate the excuse before doing anything else: it must be real text,
//    between 1 and 140 characters long, and not only whitespace.
const length = [...EXCUSE].length;
if (length < 1 || length > 140) {
  throw new Error(`Excuse must be 1-140 characters, got ${length}.`);
}
if (EXCUSE.trim().length === 0) {
  throw new Error("Excuse must not be only whitespace.");
}

// 3. Prepare the output directory without deleting it: create /output if it is
//    missing, then remove only the files inside it, leaving the directory itself.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
mkdirSync(OUT_DIR, { recursive: true });
for (const name of readdirSync(OUT_DIR)) {
  rmSync(`${OUT_DIR}/${name}`, { recursive: true, force: true });
}

// 4. Write exactly the excuse line to /output/entry.txt, with no trailing
//    newline, so the file holds the line and nothing else.
writeFileSync(`${OUT_DIR}/entry.txt`, EXCUSE, "utf8");

// 5. Log what was written, so the run leaves a visible record of the entry.
console.log(`Wrote ${length} characters to /output/entry.txt:`);
console.log(EXCUSE);
