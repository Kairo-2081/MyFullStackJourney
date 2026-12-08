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

// ── Questions for this lesson: day-03/QUESTIONS.md ──

// ── My notes (spoiler for Q1) ──
/*
Output Format:
A-> D-> C-> B
Reason: A and D doesnt need to wait and then C runs after A,D runs and then B as it waits the most.
setTimeout means as soon as you are free ..So others except setTimeout will execute and then the setTimeout ones will.
*/
