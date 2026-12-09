// ─────────────────────────────────────────────
// Day 3 · Turning typed text into a number
// Concept: rl.question always gives a string. Convert it
// with Number(...) straight away; anything that isn't a
// number becomes NaN, and NaN poisons every sum after it.
// ─────────────────────────────────────────────

import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

const name = await rl.question("What's your name? ");
const favNum = Number(await rl.question("What's your favourite number? "));

console.log(`Hello ${name}, your number doubled is ${favNum * 2}`);
rl.close();

// ── Questions for this lesson: day-03/QUESTIONS.md ──

// ── My notes (spoiler for Q1) ──
/*
If 7,abc typed then  Number("abc") is NaN, and NaN * 2 is still NaN. So 7 prints normally but other gets issue.
What's your name? 7
What's your favourite number? abc
Hello 7, your number doubled is NaN
*/
