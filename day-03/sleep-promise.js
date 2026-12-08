// ─────────────────────────────────────────────
// Day 3 · Promises and await
// Concept: await can only wait for a PROMISE. setTimeout
// does not return one, so we wrap it: sleep(ms) returns a
// promise that resolves after ms milliseconds.
// ─────────────────────────────────────────────

const sleep= (ms)=> new Promise((resolve)=>setTimeout(resolve,ms)); // sleep arrow function, we give promise to it and then give promise a function resolve and then setTimeout to arrow.
/*function sleep(ms)
{
    return new Promise(function(resolve){ //sleep returns a new promise and async takes that.
        setTimeout(resolve,ms);  //resolve function has setTimeout in it.
    }); //setTimeOut can run things later, but we can't wait for it.
} //without promise, we need to nest setTimeouts that makes code complex
*/

// ── Try it ──
console.log("Bowler runs in...");
await sleep(1000);
console.log("...and bowls! (1 second later)");

// ── Questions (answers: day-03/ANSWERS.md) ──
//
// Q1. What does this print, and why?
//       const x = sleep(1000);
//       console.log(x);
//
// Q2. This crashes before running anything. Why, and what are
//     the two ways to fix it?
//       function wait() {
//         await sleep(1000);
//       }
//
// Q3. Rewrite your setTimeout countdown (set-timeout.js, Q4)
//     with sleep and await. Compare the two.
//
// Q4. Write delayedValue(ms, value) that returns a promise which
//     resolves with value after ms milliseconds, so that
//       console.log(await delayedValue(500, "six!"));
//     prints six! after half a second.
//
// Q5. Write riskyPick() that waits 500 ms, then resolves with a
//     random 1-6, but rejects with new Error("No ball") if the
//     pick is 5. Call it inside try/catch.
//
// ── Mistake I made ──
// In my riskyPick I called randomPick() twice: once to check for 5
// and once to resolve. They were different rolls, so it could still
// resolve 5. Roll once, store it in a const, then use that.
