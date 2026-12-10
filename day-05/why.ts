// ─────────────────────────────────────────────
// Day 5 · Node runs, tsc checks
// Concept: Node removes the types and runs what is left.
// It never checks them. tsc checks the types and runs
// nothing. You need both.
// Run:   node day-05/why.ts
// Check: npx tsc --ignoreConfig --noEmit day-05/why.ts
// ─────────────────────────────────────────────

/*
Problem Version:
const runs: number = "seven";
console.log(runs + 1); 
*/

const runs: number = 7;
console.log(runs + 1);
/*
In javascript, (number + number) adds the number and (string + anything) joins the string with anything.
Node strips the TypeScript types, then runs what's left as JavaScript. tsc checks the types and runs nothing.

In javascript, it is seen like this:

const runs="seven";
console.log(runs + 1);  

But npx tsc gives us the type errors.
The error line:
day-05/why.ts:1:7 - error TS2322: Type 'string' is not assignable to type 'number'.

1 const runs: number = "seven";
        ~~~~


Found 1 error in day-05/why.ts:1

Way to read it: 1 means the line number and 7 means the column number or the character count from the left starting at 1.

The fixed version:
const runs: number = 7;
console.log(runs + 1);
*/
