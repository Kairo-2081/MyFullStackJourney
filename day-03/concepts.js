// ─────────────────────────────────────────────
// Day 3 · Runnable concepts
// Every concept from CONCEPTS.md as code that checks itself.
// Run: node day-03/concepts.js   (takes about 2 seconds: it waits on purpose)
// Each ✓ is a statement from CONCEPTS.md proven true.
// Terminal input (concept 7) needs typing, so try it in ask-name.js.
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
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

section("1. The event loop");
const order = [];
order.push("A");
setTimeout(() => order.push("B"), 100);
setTimeout(() => order.push("C"), 0);
order.push("D");
check("right after scheduling, only A and D have run", order.join(""), "AD");
await sleep(150);
check("after waiting: A, D, then C, then B", order.join(""), "ADCB");

section("2. Callbacks");
let landed = "not yet";
setTimeout(() => {
  landed = "heads";
}, 50);
check("a callback has not run yet right after setTimeout", landed, "not yet");
await sleep(100);
check("it ran once the timer fired", landed, "heads");
let crash = "no error";
try {
  setTimeout(undefined, 10); // what setTimeout(coinLands(), …) passes
} catch (err) {
  crash = err.code;
}
check(
  "passing a non-function to setTimeout throws",
  crash,
  "ERR_INVALID_ARG_TYPE",
);

section("3. Promises");
const pending = sleep(10);
check("sleep() returns a promise", pending instanceof Promise, true);
check(
  "setTimeout does NOT return a promise",
  setTimeout(() => {}, 0) instanceof Promise,
  false,
);

section("4. async and await");
async function getSix() {
  return 6;
}
check("an async function returns a promise", getSix() instanceof Promise, true);
check("await unwraps it", await getSix(), 6);
const start = Date.now();
await sleep(300);
check(
  "await sleep(300) really waited ~300 ms",
  Date.now() - start >= 290,
  true,
);

section("5. Writing your own promise");
const delayedValue = (ms, value) =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));
check(
  "resolve(value) is what await returns",
  await delayedValue(50, "six!"),
  "six!",
);
const noBall = () =>
  new Promise((resolve, reject) =>
    setTimeout(() => reject(new Error("No ball")), 50),
  );
let caught = "nothing";
try {
  await noBall();
} catch (err) {
  caught = err.message;
}
check("reject(error) makes await throw it", caught, "No ball");
const settledOnce = await new Promise((resolve) => {
  resolve("first");
  resolve("second"); // ignored: a promise settles once
});
check("a promise settles only once", settledOnce, "first");

section("6. Errors");
function parsePick(text) {
  const n = Number(text);
  if (!Number.isInteger(n) || n < 1 || n > 6) {
    throw new Error(`Invalid pick: "${text}"`);
  }
  return n;
}
check("a valid pick is returned", parsePick("4"), 4);
let message = "no error";
try {
  parsePick("9");
} catch (err) {
  message = err.message;
}
check("an invalid pick is thrown and caught", message, 'Invalid pick: "9"');

section("8. Turning text into a valid number");
const isValidPick = (text) => {
  const n = Number(text);
  return Number.isInteger(n) && n >= 1 && n <= 6;
};
check('"4" is valid', isValidPick("4"), true);
check('" 4 " is valid (spaces ignored)', isValidPick(" 4 "), true);
check('"7" is invalid', isValidPick("7"), false);
check('"abc" is invalid', isValidPick("abc"), false);
check('"3.5" is invalid', isValidPick("3.5"), false);
check("an empty line is invalid", isValidPick(""), false);
check('Number("") is 0, not NaN', Number(""), 0);
check('"7" + 1 joins text', "7" + 1, "71");
check('"7" * 2 converts silently', "7" * 2, 14);

console.log(`\n${passed} passed, ${failed} failed`);
