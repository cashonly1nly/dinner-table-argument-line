import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY_LINE =
  "Your 'secret family recipe' is just the back of the box with extra butter and a lie about your grandmother.";

const OUTPUT_PATH = "/output/entry.txt";

// Runtime guard: the gate requires 1-180 characters, non-whitespace,
// a single line with no newline characters inside.
if (ENTRY_LINE.length < 1 || ENTRY_LINE.length > 179) {
  throw new Error(
    `entry line must be 1-179 characters, got ${ENTRY_LINE.length}`
  );
}
if (ENTRY_LINE.trim().length === 0) {
  throw new Error("entry line must not be only white space");
}
if (ENTRY_LINE.includes("\n") || ENTRY_LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY_LINE, "utf8");

const back = readFileSync(OUTPUT_PATH, "utf8");
if (back !== ENTRY_LINE) {
  throw new Error("entry.txt does not match the entry line");
}
console.log(`Wrote ${ENTRY_LINE.length} characters to ${OUTPUT_PATH}`);
