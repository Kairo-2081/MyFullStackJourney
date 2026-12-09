// ─────────────────────────────────────────────
// Day 2 · Arrow functions
// Concept: the same function can be written three ways.
// Arrow functions are shorter, and React code uses them
// almost everywhere.
// ─────────────────────────────────────────────

// 1. Classic function
function isOut(bat, bowl) {
  return bat === bowl;
}

// 2. Arrow function with a body: needs { } and return
const isOut2 = (bat, bowl) => {
  return bat === bowl;
};

// 3. Arrow function with one expression: no { }, no return
const isOut3 = (bat, bowl) => bat === bowl;

// ── Try it ──
console.log(isOut(4, 4), isOut2(4, 2), isOut3(6, 6)); // true false true

// ── Questions for this lesson: day-02/QUESTIONS.md ──
