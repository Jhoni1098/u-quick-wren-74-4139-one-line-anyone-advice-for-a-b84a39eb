// One Line, Anyone: Advice for a Fresh Start
// Writes a single line of original advice to /output/entry.txt and
// validates it against the competition gate: UTF-8 text, 1-120
// characters, not only whitespace, exactly one line, one sentence.
// The line is tightened to land harder: a concrete act (write the job
// on your hand) whose proof is with you all day.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Write today's one job on your hand, so when doubt comes, the proof is already in your palm.";

const OUT = "/output/entry.txt";

function fail(message) {
  console.error(`gate failed: ${message}`);
  process.exit(1);
}

// Length gate: 1-120 characters, counted as written.
if (LINE.length < 1 || LINE.length > 120) {
  fail(`entry is ${LINE.length} characters, must be 1-120`);
}
if (LINE.trim().length === 0) fail("entry is only whitespace");
if (LINE !== LINE.trim()) fail("entry has leading or trailing whitespace");
// Single line: no line breaks of any kind.
if (/[\n\r]/.test(LINE)) fail("entry must be a single line");
// One sentence: exactly one terminal full stop, at the end, and no
// other sentence-ending punctuation inside the line.
if (!LINE.endsWith(".")) fail("entry must end with a full stop");
if ((LINE.match(/[.!?]/g) ?? []).length !== 1) {
  fail("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, "utf8");

// Verify the written file round-trips byte-for-byte.
const written = readFileSync(OUT, "utf8");
if (written !== LINE) fail("written file does not match the entry");
console.log(`wrote ${LINE.length} characters to ${OUT}`);
console.log(LINE);
