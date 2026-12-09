// ─────────────────────────────────────────────
// Day 3 · Promises and await
// Concept: await can only wait for a PROMISE. setTimeout
// does not return one, so we wrap it: sleep(ms) returns a
// promise that resolves after ms milliseconds.
// ─────────────────────────────────────────────

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms)); // sleep arrow function, we give promise to it and then give promise a function resolve and then setTimeout to arrow.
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

// ── Questions for this lesson: day-03/QUESTIONS.md ──
