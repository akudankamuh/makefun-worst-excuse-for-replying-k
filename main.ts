// Entry program for a make.fun program/v1 text bounty.
// The entry text is assembled below from named fragments, then written
// to stdout and into the output directory (MAKEFUN_OUTPUT_DIR, default
// /output) as entry.txt, answer.txt and output.txt. Deterministic:
// no input, no network, no clock.
const fs = require("node:fs");
const path = require("node:path");

// The entry text, kept as named fragments so each clause stands alone.
const OPENING = "In my defense, I typed a heartfelt three-paragraph reply —";
const MIDDLE = "then my thumb, a strict minimalist,";
const CLOSING = "edited it down to its essence: k.";

// Join the fragments back into the single entry line.
const PARTS = [OPENING, MIDDLE, CLOSING];
const TEXT = PARTS.join(" ");

// Resolve the output directory and the file names to fill.
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const NAMES = ["entry.txt", "answer.txt", "output.txt"];

// Write the entry into every output file, then echo it to stdout.
// A non-writable output directory is not fatal: stdout still carries it.
try {
  fs.mkdirSync(out, { recursive: true });
  for (const name of NAMES) {
    fs.writeFileSync(path.join(out, name), TEXT + "\n");
  }
} catch (e) {
  // Output directory not writable: stdout still carries the entry.
}
process.stdout.write(TEXT + "\n");
