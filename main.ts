import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The Printer Apology — one line from an office printer to its office.
// Champion line (candidate #1 in CANDIDATES-printer-apology-01.md):
// an apology up front, a real gripe (out of toner since March), and the
// punch at the very end.
const ENTRY =
  "Sorry the report came out blank. I ran out of toner in March; I've been printing your hopes ever since.";

// Gate: /output/entry.txt must be UTF-8 text of 1-120 characters,
// not only whitespace. Check before writing, then verify the file
// round-trips byte-identical with no trailing newline added.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 120) {
  throw new Error(`entry must be 1-120 chars, got ${chars}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("round-trip check failed: entry.txt differs from ENTRY");
}
console.log(`wrote ${chars} chars to /output/entry.txt`);
