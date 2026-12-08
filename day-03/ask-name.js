// ─────────────────────────────────────────────
// Day 3 · Reading input from the terminal
// Concept: rl.question(...) returns a promise of whatever
// the user types. await it to get the text. The answer is
// ALWAYS a string, even if they type a number.
// ─────────────────────────────────────────────

import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

const name = await rl.question("Your name: ");
console.log(`Hello ${name}`);

rl.close();   // without this, the program never exits

// ── Questions for this lesson: day-03/QUESTIONS.md ──
