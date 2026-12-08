// ─────────────────────────────────────────────
// Day 3 · setTimeout and callbacks
// Concept: setTimeout(function, ms) runs the function
// once, after ms milliseconds. You hand over the function
// itself; it is called later, not now. A function handed
// over to be called later is a "callback".
// ─────────────────────────────────────────────

//Day-03 practice
setTimeout(()=>console.log("Nini"),1000); //first one is arrow function and second one is delay amount
//setTimeOut(arrow function, wait time); //It and async doesnt work together as it returns a timer id

function coinLands()
{
    console.log("Nini");

}
setTimeout(coinLands,1000);

// ── Questions (answers: day-03/ANSWERS.md) ──
//
// Q1. What happens if you add () after coinLands?
//       setTimeout(coinLands(), 1000);
//
// Q2. Both timers above wait 1000 ms and print "Nini". Change the
//     arrow one to print "arrow" and coinLands to print "named".
//     Which prints first, and why?
//
// Q3. How do you cancel a timer before it fires? Make this
//     print nothing:
//       const t = setTimeout(() => console.log("boom"), 2000);
//       // your line here
//
// Q4. Write a countdown 3, 2, 1, "Go!" one second apart using
//     ONLY setTimeout (no promises). How deep does the nesting
//     get? Keep it: you will rewrite it with await in
//     sleep-promise.js.
