// ─────────────────────────────────────────────
// Day 5 · Basic types
// Concept: write a type on every parameter. tsc works out
// return types by itself, but writing them makes it check
// you return what you promised. Types are lowercase.
// Run:   node day-05/basics.ts
// Check: npx tsc --ignoreConfig --noEmit day-05/basics.ts
// ─────────────────────────────────────────────

function randomPickOne(): number {
  return Math.floor(Math.random() * 6) + 1;
}

function isOutOne(bat: number, bowl: number): boolean {
  return bat === bowl;
}

// ── Try it ──
const batOne: number = randomPickOne();
const bowlOne: number = randomPickOne();
console.log(
  `bat ${batOne}, bowl ${bowlOne}, out: ${isOutOne(batOne, bowlOne)}`,
);

/*
function randomPickOne(){
  return Math.floor(Math.random() * 6) + 1;
}

function isOutOne(bat, bowl){
  return bat === bowl;
}

// ── Try it ──
const batOne = randomPickOne();
const bowlOne= randomPickOne();
console.log(`bat ${batOne}, bowl ${bowlOne}, out: ${isOutOne(batOne, bowlOne)}`);

If we run [npx tsc --ignoreConfig --noEmit day-05/basics.ts] , the terminal gives:
day-05/basics.ts:18:19 - error TS7006: Parameter 'bat' implicitly has an 'any' type.

18 function isOutOne(bat, bowl){
                     ~~~

day-05/basics.ts:18:24 - error TS7006: Parameter 'bowl' implicitly has an 'any' type.

18 function isOutOne(bat, bowl){
                          ~~~~


Found 2 errors in the same file, starting at: day-05/basics.ts:18
The reason:
always type parameters. Return types are optional but useful. randomPickOne doesn't give errors as the return type is worked out.


console.log(`out: ${isOutOne(3, "3")}`);

also gives error even if types are sorted out:
day-05/basics.ts:13:33 - error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.

13 console.log(`out: ${isOutOne(3, "3")}`);
                                   ~~~


Found 1 error in day-05/basics.ts:13
*/
