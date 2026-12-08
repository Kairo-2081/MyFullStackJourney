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

// ── Questions (answers: day-03/ANSWERS.md) ──
//
// Q1. Delete rl.close() and run again. What happens? How do you
//     stop the program?
//
// Q2. You type 7. What is typeof name? What do these give?
//       name + 1
//       name * 2
//       Number(name) + 1
//
// Q3. Ask "Favourite number? " as well, and print it doubled.
//     Type 7: do you get 14 or 77? Then type abc: what prints?
//
// Q4. Ask for a number from 1 to 6 and keep asking until the
//     answer is valid. Test: 4, " 4 ", 7, 0, abc, 3.5 and an
//     empty line. (Careful: Number("") is 0, not NaN.)
//
// Q5. Why create rl ONCE at the start, rather than once per question?
