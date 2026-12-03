import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My office chair gives me more support than my manager — and it never cancels our one-on-one.";

// The gate only accepts 1-200 characters of non-blank UTF-8 text on one line,
// so fail loudly instead of submitting an entry the gate would refuse.
if (
  LINE.length < 1 ||
  LINE.length > 200 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n") ||
  LINE.includes("\r")
) {
  throw new Error(`entry line must be one line of 1-200 non-blank characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
