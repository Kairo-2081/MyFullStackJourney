// ─────────────────────────────────────────────
// Day 2 · Immutability and the spread operator
// Concept: never change the object you were given.
// Build a new one with { ...old, field: newValue }.
// React only redraws when it gets a NEW object.
// ─────────────────────────────────────────────

const newInnings = () => ({ runs: 0, wickets: 0, balls: 0 });
const player = { name: "Raian", level: 10, xp: 10 };
function levelUp(p) {
  return { ...p, level: p.level + 1 }; //always create new object because the board doesnt change in react if not new object
}
const after = levelUp(player);
console.log(after.level);
console.log(levelUp(levelUp(player))); // prints whole object

// ── Try it ──
console.log(newInnings()); // { runs: 0, wickets: 0, balls: 0 }
console.log(player.level); // still 10: levelUp never touched it

// ── Questions for this lesson: day-02/QUESTIONS.md ──
