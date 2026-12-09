// ─────────────────────────────────────────────
// Day 1 · Random numbers and true/false functions
// Concept: Math.random() gives a decimal from 0 up to
// (not including) 1. Scale it, round it down, shift it.
// A function can return a comparison directly: it is
// already true or false.
// ─────────────────────────────────────────────

function randomPick() {
  return Math.floor(Math.random() * 6) + 1;
}

function isOut(bat, bowl) {
  return bat === bowl;
}

// ── Try it ──
const bat = randomPick();
const bowl = randomPick();
console.log(`bat ${bat}, bowl ${bowl}, out: ${isOut(bat, bowl)}`);

// ── Questions for this lesson: day-01/QUESTIONS.md ──
