// ─────────────────────────────────────────────
// Day 2 · Runnable concepts
// Every concept from CONCEPTS.md as code that checks itself.
// Run: node day-02/concepts.js
// Each ✓ is a statement from CONCEPTS.md proven true.
// Change a value, run again, and watch a ✓ turn into ✗.
// ─────────────────────────────────────────────

import { add, PI as CIRCLE } from "./modules/math.js";

let passed = 0;
let failed = 0;
function check(label, actual, expected) {
  const ok = actual === expected;
  if (ok) passed++;
  else failed++;
  console.log(
    `${ok ? "✓" : "✗"} ${label}  →  got ${JSON.stringify(actual)}${ok ? "" : `, expected ${JSON.stringify(expected)}`}`,
  );
}
function section(title) {
  console.log(`\n── ${title} ──`);
}

section("1. Objects are shared, not copied");
const a = { level: 1 };
const b = a;
b.level = 5;
check("changing b changed a", a.level, 5);
check("a and b are the same object", a === b, true);

section("2. Spread: copy and override");
const player = { name: "Raian", level: 10, xp: 40 };
const copy = { ...player };
const moved = { ...player, xp: 90 };
check("a spread copy is a different object", copy === player, false);
check("...but has the same fields", copy.name, "Raian");
check("a field after the spread overrides", moved.xp, 90);
check("the original is untouched", player.xp, 40);
check("arrays spread too", [...[1, 2, 3], 4].length, 4);

section("3. Immutability");
function levelUpBad(p) {
  p.level++;
  return p;
}
function levelUp(p) {
  return { ...p, level: p.level + 1 };
}
const p1 = { level: 10 };
levelUpBad(p1);
check("levelUpBad changed the caller's object", p1.level, 11);
const p2 = { level: 10 };
const after = levelUp(p2);
check("levelUp left the original alone", p2.level, 10);
check("levelUp returned the new level", after.level, 11);
check("levelUp returned a new object", after === p2, false);

section("4. Spread is shallow");
const s = { runs: 0, last: { bat: 4 } };
const shallow = { ...s };
shallow.last.bat = 6;
check(
  "changing a nested field through the copy changed the original",
  s.last.bat,
  6,
);
const s2 = { runs: 0, last: { bat: 4 } };
const deep = { ...s2, last: { ...s2.last, bat: 6 } };
check("spreading the nested level too keeps the original safe", s2.last.bat, 4);
check("...and the copy has the new value", deep.last.bat, 6);

section("5. Arrow functions");
const double = (n) => n * 2;
const greet = (name) => `Hi ${name}`;
const makeGood = () => ({ runs: 0 });
const makeBad = () => {
  runs: 0;
}; // braces read as a body
check("one-expression arrow", double(4), 8);
check("one parameter: ( ) optional", greet("Raian"), "Hi Raian");
check("object wrapped in ( ) is returned", makeGood().runs, 0);
check("object without ( ) returns undefined", makeBad(), undefined);

section("6. Hoisting");
check("a function declaration works before its line", hello(), "hello");
function hello() {
  return "hello";
}
let message;
try {
  bye();
  message = "no error";
} catch (err) {
  message = err.name;
}
const bye = () => "bye";
check("a const arrow used before its line throws", message, "ReferenceError");

section("7. Modules");
check("imported add works", add(2, 3), 5);
check("PI imported under a new name", CIRCLE, 3.14);

console.log(`\n${passed} passed, ${failed} failed`);
