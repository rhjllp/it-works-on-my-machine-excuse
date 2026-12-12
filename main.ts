// It Works on My Machine: One Line Excuse — make.fun entry
// Writes the excuse that comes right after "it works on my machine",
// naming the exact things that differed, to /output/entry.txt, and
// verifies the written content matches exactly.

import { writeFileSync, readFileSync } from "node:fs";

const entry =
  "It works on my machine — because mine is the only one where the database password is still 'hunter2', the clock thinks it's 2019, and nobody has ever clicked Save twice.";

// Character gate: at most 200 characters, one line.
// Specific confessions beat generic jokes: password, clock, double-save.
// Each detail is a real way a dev machine silently differs from prod.
if (entry.length < 1 || entry.length > 200 || entry.includes("\n")) {
  throw new Error("Entry must be one line within 1-200 chars.");
}

writeFileSync("/output/entry.txt", entry, { mode: 0o644 });

const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Verification failed: /output/entry.txt does not match the entry.");
}
console.log("OK: excuse written (" + entry.length + " chars).");
