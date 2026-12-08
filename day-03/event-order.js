// ─────────────────────────────────────────────
// Day 3 · The event loop
// Concept: setTimeout schedules code for LATER; it never
// pauses the program. Timers only run once all the code
// that can run right now has finished.
// ─────────────────────────────────────────────

console.log("A");
setTimeout(() => console.log("B"), 1000);
setTimeout(() => console.log("C"), 0);
console.log("D");

// ── Questions (answers: day-03/ANSWERS.md) ──
//
// Q1. Predict the output order BEFORE running this file.
//     (My own notes at the bottom give it away: don't scroll yet.)
//
// Q2. What does this print, and why isn't it 0, 1, 2?
//       for (var i = 0; i < 3; i++) {
//         setTimeout(() => console.log(i), 0);
//       }
//     What changes if you replace var with let?
//
// Q3. If a loop between the two setTimeouts and "D" took
//     5 seconds to finish, when would "C" print?
//
// Q4. Two timers both wait 1000 ms. Which one prints first?
//       setTimeout(() => console.log("first?"), 1000);
//       setTimeout(() => console.log("second?"), 1000);


// ── My notes (spoiler for Q1) ──
/*
Output Format:
A-> D-> C-> B
Reason: A and D doesnt need to wait and then C runs after A,D runs and then B as it waits the most.
setTimeout means as soon as you are free ..So others except setTimeout will execute and then the setTimeout ones will.
*/
