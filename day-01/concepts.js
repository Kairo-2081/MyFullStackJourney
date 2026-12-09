// ─────────────────────────────────────────────
// Day 1 · Runnable concepts
// Every concept from CONCEPTS.md as code that checks itself.
// Run: node day-01/concepts.js
// Each ✓ is a statement from CONCEPTS.md proven true.
// Change a value, run again, and watch a ✓ turn into ✗.
// ─────────────────────────────────────────────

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

section("1. Variables");
const BALLS_PER_INNINGS = 12;
let runs = 0;
runs = runs + 4;
check("let can be reassigned", runs, 4);
check("const keeps its value", BALLS_PER_INNINGS, 12);

section("2. Types");
let value = 42;
check("typeof a number", typeof value, "number");
value = "forty-two"; // same variable, new type
check("the same let can hold a string", typeof value, "string");
check("7 / 2 is not whole-number division", 7 / 2, 3.5);
check("Math.floor(7 / 2)", Math.floor(7 / 2), 3);
const innings = { runs: 10 };
check("a missing field is undefined", innings.target, undefined);
check("undefined + 1 is NaN", Number.isNaN(innings.target + 1), true);
check("typeof null (old bug)", typeof null, "object");
check("arrays: use Array.isArray", Array.isArray([4, 6]), true);

section("3. Comparison");
check("5 === 5", 5 === 5, true);
check('5 === "5" (types differ)', 5 === "5", false);
check('5 == "5" (why == is banned)', 5 == "5", true);

section("4. Truthy and falsy");
const falsy = [false, 0, "", null, undefined, NaN];
check(
  "all six falsy values count as false",
  falsy.every((v) => !v),
  true,
);
check('"0" counts as true', Boolean("0"), true);
check("[] counts as true", Boolean([]), true);

section("5. Template strings");
const total = 10;
check("${} inside backticks", `Total: ${total} runs`, "Total: 10 runs");
check(
  "${} in plain quotes prints literally",
  "Total: ${total}",
  "Total: ${total}",
);
check("a ternary inside ${}", `${total === 1 ? "run" : "runs"}`, "runs");

section("6. Functions");
function isOut(bat, bowl) {
  return bat === bowl;
}
function noReturn() {}
check("isOut(3, 3)", isOut(3, 3), true);
check('isOut(3, "3")', isOut(3, "3"), false);
check("no return gives undefined", noReturn(), undefined);
function firstSix(list) {
  for (const n of list) {
    if (n === 6) return n; // leaves the whole function
  }
  return "none";
}
check("return inside a loop leaves the function", firstSix([1, 6, 3]), 6);

section("7. Arrays and objects");
const balls = [4, 6, 1];
balls.push(3);
check("push grows the array", balls.length, 4);
check("index 0", balls[0], 4);
const state = { runs: 0, wickets: 0 };
state.runs += 6;
check("a const object's fields can change", state.runs, 6);

section("8. Random numbers");
const randomPick = () => Math.floor(Math.random() * 6) + 1;
let min = Infinity;
let max = -Infinity;
for (let i = 0; i < 100000; i++) {
  const n = randomPick();
  if (n < min) min = n;
  if (n > max) max = n;
}
check("randomPick: smallest of 100,000", min, 1);
check("randomPick: largest of 100,000", max, 6);
check("Math.floor(Math.random()) is always 0", Math.floor(Math.random()), 0);

console.log(`\n${passed} passed, ${failed} failed`);
