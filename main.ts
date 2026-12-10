// Funniest One-Line Excuse for Being Late
// Writes one single-line excuse for being late to /output/entry.txt.
// Node 22+, standard library only. Deterministic: no network, no clock,
// no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I got stuck behind a hearse, a marching band, and a man walking a tortoise \u2014 in that order, and none of them were in a hurry.";

function fail(message: string): never {
  throw new Error(`entry validation failed: ${message}`);
}

// --- Validation: the joke must satisfy the gate, or fail hard. ---
// (1) Single line: no newline characters anywhere.
if (/\n/.test(JOKE)) {
  fail("must be a single line");
}

// (2) On subject: an excuse for being late.
if (!/\b(late|stuck behind|hurry)\b/i.test(JOKE)) {
  fail("must be an excuse for being late");
}

// (3) One joke, one turn: exactly one sentence-ending mark, at the end.
// The em dash is a pause inside the sentence, not a second sentence.
const terminators = JOKE.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !JOKE.endsWith(".")) {
  fail("must contain exactly one sentence");
}

// (4) No filler templates: no well-worn traffic / alarm / cat phrasing.
if (/\b(traffic was bad|traffic jam|my alarm|alarm didn't go off|my cat)\b/i.test(JOKE)) {
  fail("must not lean on a well-worn late excuse template");
}

// (5) Specific, not generic: the excuse must name a concrete culprit
// (a hearse, a marching band, a tortoise) instead of a vague delay.
if (!/\b(hearse|marching band|tortoise)\b/i.test(JOKE)) {
  fail("must name a concrete, specific culprit");
}

// (6) Original: must differ from the entrant's earlier excuse entries
// (Wi-Fi/motivation, alarm/motivation, AI apologizing for being late).
const PRIOR_EXCUSES = [
  "My best excuse is that my Wi-Fi died, my laptop died, and my motivation died, all in the same meeting.",
  "I am late again because my alarm and my motivation had a meeting this morning, and neither of them showed up.",
  "The AI runs late because it spent an hour apologizing for being late, which is technically also being late.",
];
if (PRIOR_EXCUSES.includes(JOKE)) {
  fail("must not repeat an earlier excuse entry");
}

// Gate: 1-200 characters (counted as Unicode code points), not only whitespace.
const length = [...JOKE].length;
if (length < 1 || length > 200) {
  fail(`length ${length} is outside the 1-200 character gate`);
}
if (!/\S/.test(JOKE)) {
  fail("must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
