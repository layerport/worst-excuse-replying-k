// The Worst Excuse for Replying k to a Three-Paragraph Message
// A tiny deterministic program: it writes one funny one-line excuse
// to /output/entry.txt, with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line: a concrete, vivid excuse with a punchline twist.
const entry =
  "I wrote a whole paragraph back, then dropped my phone in the sink " +
  "mid-send — the k was the only letter that made it out alive.";

// The gate wants UTF-8 text, 1 to 280 characters, one line, no trailing
// newline. Guard it here so a future edit cannot silently break the gate.
const chars = [...entry];
if (chars.length < 1 || chars.length > 280) {
  throw new Error(`entry is ${chars.length} characters, must be 1-280`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

// Write the entry. The grader's output directory is /output; create it
// if it does not exist yet, then write the text with no trailing newline.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
