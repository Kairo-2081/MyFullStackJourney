// ─────────────────────────────────────────────
// Day 5 · A safe catch
// Concept: anything can be thrown, so a caught error is
// `unknown`. Check `err instanceof Error` before reading
// `err.message`.
// Run:   node day-05/errors.ts
// Check: npx tsc --ignoreConfig --noEmit day-05/errors.ts
// ─────────────────────────────────────────────

function parsePick(text: string): number {
  const n: number = Number(text); // turn the text into a number
  if (Number.isInteger(n) && n >= 1 && n <= 6) {
    // the same check as askPick in CrickNiro's input.js
    return n; // a good pick: give it back
  }
  throw new Error("Not a pick"); // anything else: stop here and throw
}

try {
  console.log(parsePick("7"));
} catch (err) {
  if (err instanceof Error) {
    console.log(err.message);
  }
}

try {
  console.log(parsePick("4"));
} catch (err) {
  if (err instanceof Error) {
    console.log(err.message);
  }
}
/*
try{
    console.log(parsePick("7"));
}
catch(err)
{
    console.log(err.message); // err is of type unknown
}
TS18046: 'err' is of type 'unknown'.
*/
