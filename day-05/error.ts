// ─────────────────────────────────────────────
// Day 5 · Reading tsc errors
// Concept: every tsc error has a code, a place (line and
// column) and a sentence. Read the sentence; the code is
// for searching. Four classic mistakes, one per line.
// Try: copy one line out of the comment, then run
//      npx tsc --ignoreConfig --noEmit day-05/error.ts
// ─────────────────────────────────────────────

/*
type Innings = { runs: number; wickets: number; balls: number };
const a: Innings = { runs: 0, wickets: 0 };
--balls is a missing field
TS2741: Property 'balls' is missing in type '{ runs: number; wickets: number; }' but required in type 'Innings'.

const b: Innings = { runs: 0, wickets: 0, balls: 0, overs: 2 };
-- overs is an extra field.
TS2353: Object literal may only specify known properties, and 'overs' does not exist in type 'Innings'.

const c = (x) => x * 2;
-- the argument type not mentioned.
TS7006: Parameter 'x' implicitly has an 'any' type.

const d: number = "6";
-- string assigned to number type
TS2322: Type 'string' is not assignable to type 'number'.

*/
