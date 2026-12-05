import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One Line That Earns the Click for FastHan: one line, 1-200 chars.
// A short pitch that says what the site does and gives a concrete reason
// to try it now: free PDF and image tools, no signup.
const entry =
  "Your PDF is one click from done — merge, split, or convert it free at fasthan.com. No signup, no watermark, no waiting room.";

// Gate: the entry must be a single line of 1-200 characters, not only
// whitespace, with no leading/trailing whitespace wasting the budget.
const chars = [...entry];
if (
  chars.length < 1 ||
  chars.length > 200 ||
  entry.includes("\n") ||
  entry.trim() !== entry ||
  entry.trim().length === 0
) {
  throw new Error(`Entry violates the 1-200 char gate (length ${chars.length}).`);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
