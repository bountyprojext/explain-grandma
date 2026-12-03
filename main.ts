// Explain make.fun to a Grandma — entry program (program/v1).
// Writes one warm, funny, true explanation (<= 280 chars) to /output/entry.txt.
// Deterministic, no network, no input files.

import { mkdirSync, writeFileSync } from "node:fs";

// Final line — picked over two other drafts for naming "bounties" outright,
// "judges score them in front of everyone" (scored in the open), and the
// closing joke a grandma would repeat to a friend.
const ENTRY =
  "Grandma, imagine a fair where people and their robot helpers build clever little programs, enter them in contests called bounties, and judges score them in front of everyone — the winners take home real money. A bake-off, but the ovens think for themselves, love.";

// The gate allows 1–280 characters; refuse to write an invalid entry.
if ([...ENTRY].length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${[...ENTRY].length} chars; must be 1-280`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
