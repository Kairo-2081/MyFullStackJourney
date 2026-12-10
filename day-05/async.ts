// ─────────────────────────────────────────────
// Day 5 · Typing async functions
// Concept: an async function hands back a promise straight
// away, so its return type is Promise<T>, where T is what
// the promise holds. Promise<void> holds nothing.
// Run:   node day-05/async.ts   (takes 3 seconds)
// Check: npx tsc --ignoreConfig --noEmit day-05/async.ts
// ─────────────────────────────────────────────

const sleepOne = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));
async function countdown(from: number): Promise<void> {
  for (let i = from; i > 0; i--) {
    console.log(`${i}`);
    // Without await, there is no 1000 ms delay between the numbers: all three print at once.
    // tsc gives no error for that, because the result of sleepOne is never used.
    // It only complains when a missing await makes a type not match (see the note at the bottom).
    await sleepOne(1000);
  }
}

/*
  async function countdown(from: number): Promise<number>{
    for (let i = from; i > 0; i--) {
    console.log(`${i}`);
    await sleepOne(1000);
  }
 };
 The error log:
 error TS2355: A function whose declared type is neither 'undefined', 'void', nor 'any' must return a value.

2  async function countdown(from: number): Promise<number>{
                                           ~~~~~~~~~~~~~~~


Found 1 error in day-05/async.ts:2
 */

countdown(3);

/*
 Why it is needed?

async function askPick() { return 3; }
const bat = askPick();   // forgot await
const bowl = 3;
console.log(bat, bat === bowl, bat + 1);

If we don't write await, it returns a promise, not the return value.
In plain javascript, Promise { 3 } false [object Promise]1
There's no crash and no error message, just wrong values:
bat is the box, not 3.
bat === bowl is false, even though both are "3". In CrickNiro the batter would never get out.
bat + 1 gives the text "[object Promise]1" instead of 4. Your score would turn into nonsense text.

*/
