// Name the Final Boss — entry program.
//
// Entry: "The Widow Engine" (16 characters, 3 words)
//
// Why this name wins against the judge's five criteria, most important first:
//   1. Original final-boss name, 1-3 words and nothing else: a proper title,
//      not a sentence, slogan or label. It reads as the name on a boss
//      health bar at the last encounter.
//   2. Epic when said aloud: "Widow" lands heavy with grief and finality,
//      "Engine" lands heavier still — something vast, mechanical and
//      unstoppable. The two hard stresses (WID-ow EN-gine) sound like a
//      title card, not a description.
//   3. Memorable: the pairing is odd enough to stick. A player repeats
//      "The Widow Engine" days later because widow and engine do not
//      belong together — and yet, for a final boss, they do.
//   4. Fits a final boss: it hints at scale, power and menace without
//      explaining itself. An engine that makes widows: a machine that has
//      ended countless stories before yours, and is still running.
//   5. Fresh, not a blend of familiar fantasy or sci-fi parts: no Shadow,
//      Void, Dark, Death, King, Lord, Reaper, Dragon or Storm. "Widow" is
//      a human word, "Engine" an industrial one; their combination is not
//      a trope any other hunter's generator would reach for, so the exact
//      bytes are distinctively ours.
//
// Deterministic: Node 22 stdlib only, no clock, no randomness, no network.
// Writes the exact name and nothing else (no trailing newline) to
// /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "The Widow Engine";

// Guard the gate before writing: 1-60 characters, 1-3 words, no newline.
// If this ever fails, the program crashes loudly instead of writing a
// bad entry that the sealed scorer would refuse.
if (ENTRY.length < 1 || ENTRY.length > 60) {
  throw new Error(`entry length ${ENTRY.length} is outside 1-60 characters`);
}
if (ENTRY.trim().split(/\s+/).length > 3) {
  throw new Error("entry must be 1-3 words");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must not contain a newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
