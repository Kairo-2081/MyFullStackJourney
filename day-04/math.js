// ─────────────────────────────────────────────
// Day 4 · A function worth testing
// Concept: a pure function gives the same output for
// the same input and changes nothing outside itself.
// That makes it the easiest kind of code to test.
// Its tests live in math.test.js.
// ─────────────────────────────────────────────

export function add(a, b) {
  return a + b;
}
export function isEven(n) {
  return n % 2 === 0;
}
