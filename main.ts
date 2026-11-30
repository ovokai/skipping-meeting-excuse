// The Funniest Excuse for Skipping a Meeting — make.fun one-liner entry.
// Step 1: Use only the Node.js standard library, so the entry runs anywhere.
// Step 2: Keep the excuse as a single fixed string, exactly as submitted.
// Step 3: Validate the excuse is 1-140 characters and not only whitespace.
// Step 4: Prepare the /output directory without deleting /output itself.
// Step 5: Write the excuse to /output/entry.txt with no trailing newline.
// Step 6: Log the exact text and length that were written, for verification.

import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry — my dog ate the meeting link. He's been promoted to my assistant.";

// Step 7: Fail loudly with the exact character count if the gate ever
// rejects the excuse, so a bad string is never written silently.

const trimmed = excuse.trim();
if (trimmed.length === 0) {
  throw new Error(
    "Excuse rejected: it is empty or only whitespace, but the entry gate requires 1-140 non-whitespace characters.",
  );
}
if (excuse.length < 1 || excuse.length > 140) {
  throw new Error(
    `Excuse rejected: length ${excuse.length} is outside the 1-140 character gate.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");

console.log(`Wrote ${excuse.length} characters to /output/entry.txt:`);
console.log(excuse);
