// ─────────────────────────────────────────────
// Day 5 · Object types
// Concept: a type describes the shape of an object. tsc
// rejects a missing field, an extra field or a field of
// the wrong type. A `?` marks a field that may be missing.
// Run:   node day-05/shapes.ts
// Check: npx tsc --ignoreConfig --noEmit day-05/shapes.ts
// ─────────────────────────────────────────────

type Ball = { bat: number; bowl: number; out: boolean };
type Innings = {
  runs: number;
  wickets: number;
  balls: number;
  lastBall?: Ball; // the question mark specifies the optionality of its presence.
};
const newInnings = (): Innings => ({ runs: 0, wickets: 0, balls: 0 });

// ── Try it ──
console.log(newInnings()); // { runs: 0, wickets: 0, balls: 0 }: no lastBall, and that's allowed
/*
const newInningsOne=():Innings=>({runs:0,wickets:0});
error TS2741: Property 'balls' is missing in type '{ runs: number; wickets: number; }' but required in type 'Innings'.

const newInningsTwo=():Innings=>({runs:"0",wickets:0,balls:0});
error TS2322: Type 'string' is not assignable to type 'number'.

const newInningsThree=():Innings=>({runs:0,wickets:0,balls:0,name:"Kairo"});
error TS2353: Object literal may only specify known properties, and 'name' does not exist in type 'Innings'.

const state=newInnings();
state.target;
error TS2339: Property 'target' does not exist on type 'Innings'.

type Innings={
    runs:number;
    wickets:number;
    balls:number;
    lastBall:Ball;
}
const newInnings=():Innings=>({runs:0,wickets:0,balls:0});
error TS2741: Property 'lastBall' is missing in type '{ runs: number; wickets: number; balls: number; }' but required in type 'Innings'.
*/
