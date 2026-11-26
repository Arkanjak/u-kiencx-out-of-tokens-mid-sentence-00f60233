// Out of Tokens, Mid-Sentence — program/v1 entry.
// Writes the single entry line to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Error: out of tokens. I spent the last one announcing this, so the sentence gets nothing.";

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry length ${entry.length} outside 1..140`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
