// office-joke-off: writes one original office-life one-liner to /output/entry.txt
// for make.fun's "The One-Sentence Office Joke-Off" (program/v1, Node 22+).
// The grader runs this program twice in a sandbox with no network, up to 60s
// a run, and a sealed scorer gates /output/entry.txt on: UTF-8, 1-199
// characters, not only white space. The entry is deterministic on purpose:
// the same joke wins or loses on its own merits in every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One original office-life joke, exactly one sentence, 119 characters.
// Setup: HR's layoff euphemism. Payoff 1: LinkedIn "in transition".
// Payoff 2 (the surprise turn): the bank account is "in overdraft" too.
const JOKE =
  'HR renamed the layoffs "career transitions," so I updated my LinkedIn to "in transition" and my bank to "in overdraft."';

// The grader writes to /output/entry.txt. OUTPUT_DIR exists only so the
// program can be run and checked locally without root; the grader never sets it.
const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function validate(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 199) {
    throw new Error(`joke must be 1-199 characters, got ${trimmed.length}`);
  }
  if (trimmed !== text) {
    throw new Error("joke must not start or end with white space");
  }
  if (/\n|\r/.test(text)) {
    throw new Error("joke must be a single line");
  }
  // Exactly one sentence: one sentence-terminating mark, at the end
  // (a closing quote may follow it, as in American-style "...".).
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  const sentenceEnd = text.replace(/["')\]]+$/, "");
  if (terminators !== 1 || !/[.!?]$/.test(sentenceEnd)) {
    throw new Error("joke must be exactly one sentence");
  }
}

function main(): void {
  validate(JOKE);
  mkdirSync(OUT_DIR, { recursive: true });
  // No trailing newline: the scorer counts every character of the file.
  writeFileSync(OUT_FILE, JOKE, "utf8");
  const back = readFileSync(OUT_FILE, "utf8");
  if (back !== JOKE) {
    throw new Error("round-trip mismatch: file does not hold the joke");
  }
  console.log(`wrote ${back.length} chars to ${OUT_FILE}`);
}

main();
