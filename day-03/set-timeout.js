// ─────────────────────────────────────────────
// Day 3 · setTimeout and callbacks
// Concept: setTimeout(function, ms) runs the function
// once, after ms milliseconds. You hand over the function
// itself; it is called later, not now. A function handed
// over to be called later is a "callback".
// ─────────────────────────────────────────────

//Day-03 practice
setTimeout(() => console.log("Nini"), 1000); //first one is arrow function and second one is delay amount
//setTimeOut(arrow function, wait time); //It and async doesnt work together as it returns a timer id

function coinLands() {
  console.log("Nini");
}
setTimeout(coinLands, 1000);

// ── Questions for this lesson: day-03/QUESTIONS.md ──
