// ─────────────────────────────────────────────
// Day 4 · A question with a time limit
// Concept: AbortSignal.timeout(ms) is a cancel button
// that presses itself after ms milliseconds. Pass it to
// rl.question as { signal } and the question gives up,
// throwing an error named "AbortError".
// Run: node day-04/timeout.js   (wait 5 seconds without typing)
// ─────────────────────────────────────────────

import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

try {
  const name = await rl.question("Quick! Your Pick: ", {
    signal: AbortSignal.timeout(5000),
  });
  console.log(`Your pick is ${name}`);
} catch (err) {
  if (err.name === "AbortError") {
    console.log("Too slow! Auto-pick: <random 1-6>");
  } else {
    throw err; //some other problem
  }
}

const choice = await rl.question("Choose from 1 to 6: ");
console.log(`Your choice is ${choice}`);
rl.close();

// ── Questions for this lesson: day-04/QUESTIONS.md ──
