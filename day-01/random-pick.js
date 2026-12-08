// ─────────────────────────────────────────────
// Day 1 · Random numbers and true/false functions
// Concept: Math.random() gives a decimal from 0 up to
// (not including) 1. Scale it, round it down, shift it.
// A function can return a comparison directly: it is
// already true or false.
// ─────────────────────────────────────────────

function randomPick()
{
    return Math.floor(Math.random()*6)+1;
}

function isOut(bat, bowl)
{
    return (bat===bowl);
}

// ── Try it ──
const bat = randomPick();
const bowl = randomPick();
console.log(`bat ${bat}, bowl ${bowl}, out: ${isOut(bat, bowl)}`);

// ── Questions (answers: day-01/ANSWERS.md) ──
//
// Q1. What range of numbers does each line give?
//       Math.random() * 6
//       Math.floor(Math.random() * 6)
//       Math.floor(Math.random() * 6) + 1
//
// Q2. This looks almost the same. What does it always return, and why?
//       return Math.floor(Math.random()) * 6 + 1;
//
// Q3. Write randomBetween(min, max) that returns a whole number
//     from min to max, both included. randomBetween(1, 6) should
//     behave exactly like randomPick().
//
// Q4. What do these return? Why does the second one matter
//     once players start typing their picks?
//       isOut(3, 3)
//       isOut(3, "3")
//
// Q5. How can you PROVE randomPick() never returns 0 or 7,
//     instead of just running it a few times and hoping?
//
// ── Mistakes I made ──
// 1. Generated 1–10 and threw away numbers >= 8 in a loop. That
//    still allowed 7. Scaling with * 6 is simpler and can't be wrong.
// 2. Wrote Math.floor(Math.random()) * 6 + 1 (see Q2).
