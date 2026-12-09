// ─────────────────────────────────────────────
// Day 4 · Runnable concepts
// Every concept from CONCEPTS.md that can be checked
// without a terminal or git, as code that checks itself.
// Run: node day-04/concepts.js   (takes about 2 seconds: it waits on purpose)
// Each ✓ is a statement from CONCEPTS.md proven true.
// Vitest itself runs with npm test (see math.test.js).
// ─────────────────────────────────────────────

import { readFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import * as readline from "node:readline/promises";
import { PassThrough } from "node:stream";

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
const sleep = (ms, value) =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));

// AbortSignal.timeout's timer doesn't keep Node running on its own.
// In a real program the keyboard keeps it alive; here this does.
const keepAlive = setInterval(() => {}, 1000);

section("1. npm and package.json");
const pkg = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf8"),
);
check('this repo uses ES modules ("type": "module")', pkg.type, "module");
check("vitest is a devDependency", "vitest" in pkg.devDependencies, true);
check(
  "vitest is not an app dependency",
  "vitest" in (pkg.dependencies ?? {}),
  false,
);

section("2. npm scripts");
check("npm test runs vitest", pkg.scripts.test, "vitest run");
check("npm run format runs prettier", pkg.scripts.format, "prettier --write .");
check(
  "a script that was never added doesn't exist",
  pkg.scripts.deploy,
  undefined,
);

section("3. Unit tests: what a test checks");
const add = (a, b) => a + b;
const brokenAdd = (a, b) => a - b;
check("add(2, 3) is 5, so its test passes", add(2, 3) === 5, true);
check("a broken add gives -1, so the same test fails", brokenAdd(2, 3), -1);
const testFile = /\.(test|spec)\.[cm]?[jt]sx?$/;
check(
  "math.test.js is picked up as a test file",
  testFile.test("math.test.js"),
  true,
);
check("math-check.js is not", testFile.test("math-check.js"), false);

section("4. Matchers: toBe vs toEqual");
const a = { runs: 0 };
const b = { runs: 0 };
check(
  "two { runs: 0 } literals are different objects (toBe fails)",
  Object.is(a, b),
  false,
);
check(
  "but their contents are equal (toEqual passes)",
  isDeepStrictEqual(a, b),
  true,
);
check(
  "an object is the same object as itself (toBe passes)",
  Object.is(a, a),
  true,
);
const start = { runs: 0, wickets: 0, balls: 0 };
const next = { ...start, balls: 1 };
check(
  "spread makes a new object: next is not start",
  Object.is(next, start),
  false,
);
check('typeof gives the string "boolean"', typeof true, "boolean");
check(
  "typeof never equals the Boolean function",
  typeof true === Boolean,
  false,
);
const six = [0, 0, 0, 0, 0, 0];
six[6]++;
check("counting into a missing slot gives NaN", Number.isNaN(six[6]), true);
const seven = [0, 0, 0, 0, 0, 0, 0];
seven[6]++;
check("7 slots hold indexes 0 to 6", seven[6], 1);

section("5. Reading a failure");
check(
  "in 'expected -1 to be 5', -1 is what the code returned",
  brokenAdd(2, 3),
  -1,
);

section("6. Promise.race");
let t = Date.now();
check(
  "the faster promise wins",
  await Promise.race([sleep(300, "slow"), sleep(50, "fast")]),
  "fast",
);
check("it settles as soon as the winner does", Date.now() - t < 250, true);
let loserRan = false;
const loser = new Promise((resolve) =>
  setTimeout(() => {
    loserRan = true;
    resolve("slow");
  }, 150),
);
await Promise.race([loser, sleep(20, "fast")]);
check("right after the race, the loser hasn't finished", loserRan, false);
await sleep(200);
check("but it still runs: race cancels nothing", loserRan, true);
check(
  "two arrays: only the first counts",
  await Promise.race([sleep(200, "slow")], [sleep(20, "fast")]),
  "slow",
);
check(
  "a tie goes to the one created first",
  await Promise.race([sleep(50, "A"), sleep(50, "B")]),
  "A",
);
let raceError = "no error";
try {
  await Promise.race([Promise.reject(new Error("boom")), sleep(50, "ok")]);
} catch (err) {
  raceError = err.message;
}
check("a failure that settles first makes the race fail", raceError, "boom");

section("7. Time limits with AbortSignal");
const signal = AbortSignal.timeout(50);
check("a new signal hasn't fired yet", signal.aborted, false);
await sleep(100);
check("after its time, it has fired", signal.aborted, true);
check("its reason is a TimeoutError", signal.reason.name, "TimeoutError");

const input = new PassThrough(); // stands in for the keyboard
const rl = readline.createInterface({ input, output: new PassThrough() });
let caught = null;
t = Date.now();
try {
  await rl.question("Your shot (1-6): ", { signal: AbortSignal.timeout(100) });
} catch (err) {
  caught = err;
}
check(
  "an unanswered question gives up with AbortError",
  caught?.name,
  "AbortError",
);
check("it gave up after about 100 ms", Date.now() - t >= 90, true);
check(
  "comparing the whole error to the string never matches",
  caught === "AbortError",
  false,
);

t = Date.now();
let reused = null;
try {
  await rl.question("Again: ", { signal });
} catch (err) {
  reused = err.name;
}
check("reusing a fired signal gives up again...", reused, "AbortError");
check("...instantly, with no time to answer", Date.now() - t < 50, true);

setTimeout(() => input.write("4\n"), 20);
check(
  "the same rl still answers the next question",
  await rl.question("Next: "),
  "4",
);
rl.close();

section("8. ESLint: why == is banned");
check('7 == "7" is true (types converted)', 7 == "7", true);
check('0 == "" is true', 0 == "", true);
check("null == undefined is true", null == undefined, true);
check('7 === "7" is false (no conversion)', 7 === "7", false);
check('0 === "" is false', 0 === "", false);

section("9. Prettier: line endings");
check("an LF line ending is one character", "\n".length, 1);
check("a CRLF line ending is two", "\r\n".length, 2);
check("so the same line differs between them", "runs\n" === "runs\r\n", false);

clearInterval(keepAlive);
console.log(`\n${passed} passed, ${failed} failed`);
