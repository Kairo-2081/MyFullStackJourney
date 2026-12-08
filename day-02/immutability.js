// ─────────────────────────────────────────────
// Day 2 · Immutability and the spread operator
// Concept: never change the object you were given.
// Build a new one with { ...old, field: newValue }.
// React only redraws when it gets a NEW object.
// ─────────────────────────────────────────────

const newInnings= () => ({runs:0, wickets:0, balls:0});
const player={name:"Raian", level:10, xp:10};
function levelUp(p)
{
    return {...p, level: p.level + 1}; //always create new object because the board doesnt change in react if not new object
}
const after = levelUp(player);
console.log(after.level);
console.log(levelUp(levelUp(player))); // prints whole object

// ── Try it ──
console.log(newInnings());   // { runs: 0, wickets: 0, balls: 0 }
console.log(player.level);   // still 10: levelUp never touched it

// ── Questions (answers: day-02/ANSWERS.md) ──
//
// Q1. After all the code above runs, what are player.level and
//     after.level?
//
// Q2. What does this print, and why?
//       const p2 = player;
//       p2.level = 99;
//       console.log(player.level);
//
// Q3. What does this print? (Careful.)
//       const s = { runs: 0, last: { bat: 4 } };
//       const copy = { ...s };
//       copy.last.bat = 6;
//       console.log(s.last.bat);
//
// Q4. Write gainXp(p, amount) that returns a new player with
//     xp increased by amount, without changing p.
//
// Q5. Why are the outer ( ) needed in newInnings?
//       const newInnings = () => ({ runs: 0, wickets: 0, balls: 0 });
