// ─────────────────────────────────────────────
// Day 4 · Racing promises
// Concept: Promise.race([a, b]) settles as soon as the
// FIRST promise in the array settles, with its value.
// It picks a winner; it does not stop the loser.
// Run: node day-04/race.js
// ─────────────────────────────────────────────

function sleep(ms, value) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, ms);
  });
}
const winner = await Promise.race([sleep(1000, "slow"), sleep(300, "fast")]);
console.log(winner);

// ── Questions for this lesson: day-04/QUESTIONS.md ──

// ── My notes (spoilers for Q2 to Q4) ──
/*
const slow= new Promise((resolve)=>{
    setTimeout(()=>{
        console.log("Slow Printed anyway");
        resolve("slow");
    },1000);
});

const winner= await Promise.race([slow,sleep(300,"fast")]);
console.log(winner);

In this case, both line prints because promise.race just chooses one winner. It doesnt cancel out the loser. So the loser keeps running and if anything is to be printed among the loser function, it will print it anyway.
*/

/*Bug watch:
const winner= await Promise.race([sleep(2000,"slow")],[sleep(500,"fast")]);
Here slow prints because promise.race takes only the first argument and rejects the second one.
*/

/*Edge watch:
const winner= await Promise.race([sleep(300,"fast"),sleep(300,"slow")]);
Here both have the same timer. So always the first one will print.
*/
