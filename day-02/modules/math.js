// ─────────────────────────────────────────────
// Day 2 · Modules (part 1 of 2): exporting
// Concept: `export` makes a function or value available
// to other files. Without it, everything stays private
// to this file. Run main.js, not this file.
// ─────────────────────────────────────────────

// math.js
export function add(a, b) {
  return a + b;
}
export const PI = 3.14;

// ── Questions (answers: day-02/ANSWERS.md) ──
//
// Q1. Add a function multiply(a, b) here, but WITHOUT export.
//     Then try to import it in main.js. What error do you get?
//
// Q2. Running `node math.js` prints nothing. Why is that not a bug?
