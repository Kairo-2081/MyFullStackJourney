# Day 3 concepts: async, promises, input and errors

How JavaScript waits for things (timers, typing, the network) without ever stopping, and how to handle input and errors safely. Every example here also runs in [`concepts.js`](concepts.js):

```powershell
node day-03/concepts.js
```

| # | Concept | In one line |
| --- | --- | --- |
| 1 | [The event loop](#1-the-event-loop) | Run everything now, then handle what's ready |
| 2 | [Callbacks](#2-callbacks) | A function handed over to be called later |
| 3 | [Promises](#3-promises) | An object standing for a value that isn't ready yet |
| 4 | [async and await](#4-async-and-await) | Wait for a promise as if it were normal code |
| 5 | [Writing a promise](#5-writing-your-own-promise) | `new Promise((resolve, reject) => ...)` |
| 6 | [Errors](#6-errors-throw-try-and-catch) | `throw` stops; `catch` handles |
| 7 | [Terminal input](#7-reading-terminal-input) | `await rl.question(...)` always gives a string |
| 8 | [Validating input](#8-turning-text-into-a-valid-number) | Convert with `Number`, then check |

---

## 1. The event loop

JavaScript runs one thing at a time and **never pauses** to wait. It runs all the code it can right now, then handles whatever has become ready: a timer, a key press, a network reply.

```javascript
console.log("A");
setTimeout(() => console.log("B"), 1000);
setTimeout(() => console.log("C"), 0);
console.log("D");
// prints A, D, C, B
```

`setTimeout(fn, 0)` means "as soon as you're free", never "right now". `C` waits until `D` has run.

## 2. Callbacks

A **callback** is a function you hand to someone else to call later.

```javascript
function coinLands() { console.log("heads"); }
setTimeout(coinLands, 1000);      // pass the function itself: no ()
setTimeout(coinLands(), 1000);    // ❌ runs it NOW, passes undefined, crashes
```

The problem with callbacks: every "then do this next" goes **inside** the previous one, so steps nest deeper and deeper (*callback hell*):

```javascript
setTimeout(() => {
  console.log(2);
  setTimeout(() => {
    console.log(1);
    setTimeout(() => console.log("Go!"), 1000);
  }, 1000);
}, 1000);
```

## 3. Promises

A **promise** is an object standing for a value that isn't ready yet, like a receipt. It is always in one of three states, and changes only once:

| State | Meaning |
| --- | --- |
| pending | Still waiting |
| resolved (fulfilled) | Finished, with a value |
| rejected | Failed, with an error |

You will mostly *receive* promises (Node's `rl.question`, `fetch` in the browser) rather than create them.

## 4. async and await

`await` pauses **the current function** until a promise settles, then gives you its value. The rest of the program keeps running.

```javascript
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function countdown() {
  console.log(3);
  await sleep(1000);
  console.log(2);
  await sleep(1000);
  console.log(1);
}

await countdown();
console.log("Go!");
```

Rules:

- `await` only works inside an `async` function, or at the top level of an ES module.
- An `async` function **always returns a promise**, so its caller must `await` it too. Async spreads upward to every caller.
- `await` only waits for promises. `await setTimeout(...)` does not wait, because `setTimeout` returns a timer handle, not a promise. That's why `sleep` wraps it.
- Forgetting `await` gives you the promise itself: `console.log` shows `Promise { <pending> }`.

## 5. Writing your own promise

Every hand-written promise has the same shape:

```javascript
function doSomethingLater() {
  return new Promise((resolve, reject) => {
    // start the slow thing (a timer, a file read...)
    // on success:  resolve(theResult)
    // on failure:  reject(new Error("what went wrong"))
  });
}
```

| Part | Meaning |
| --- | --- |
| `new Promise(fn)` | Creates the promise and runs `fn` **immediately** |
| `resolve(value)` | "Done." `await` gives back `value` |
| `reject(error)` | "Failed." `await` throws `error` |

Example, a coin that lands after one second:

```javascript
const flipCoin = () =>
  new Promise((resolve) => {
    setTimeout(() => resolve(Math.random() < 0.5 ? "heads" : "tails"), 1000);
  });

console.log(await flipCoin());   // "heads" or "tails", 1 second later
```

You may also see the older `.then(...)` / `.catch(...)` style. It does the same as `await` with `try`/`catch`.

## 6. Errors: throw, try and catch

`throw` stops the current function and sends an error up to the nearest `catch`. With no `catch`, the program crashes and prints it.

```javascript
function parsePick(text) {
  const n = Number(text);
  if (!Number.isInteger(n) || n < 1 || n > 6) {
    throw new Error(`Invalid pick: "${text}"`);
  }
  return n;
}

try {
  parsePick("9");
} catch (err) {
  console.log(err.message);   // Invalid pick: "9"
}
```

A rejected promise behaves the same way: `await` throws its error, so wrap it in `try`/`catch`.

## 7. Reading terminal input

Node's built-in `readline/promises` asks a question and returns a promise of the answer:

```javascript
import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });
const name = await rl.question("Your name: ");
console.log(`Hello ${name}`);
rl.close();   // without this, the program never exits
```

- Create **one** `rl` at the start, pass it to whatever needs it, close it once at the end.
- The answer is **always a string**, even when the user types `7`.

## 8. Turning text into a valid number

Convert first, then check:

```javascript
const n = Number(text);
const valid = Number.isInteger(n) && n >= 1 && n <= 6;
```

| Typed | `Number(...)` | Valid 1 to 6? |
| --- | --- | --- |
| `4` | `4` | ✓ |
| ` 4 ` | `4` (spaces ignored) | ✓ |
| `7` | `7` | ✗ out of range |
| `abc` | `NaN` | ✗ not an integer |
| `3.5` | `3.5` | ✗ not an integer |
| empty line | `0` (not `NaN`!) | ✗ out of range |

Without converting, strings behave strangely: `"7" + 1` is `"71"`, while `"7" * 2` is `14`. Always convert on purpose with `Number(...)`.

## Common async mistakes

| Symptom | Cause |
| --- | --- |
| `Promise { <pending> }` printed, or a value is `NaN` | Forgot `await` |
| `SyntaxError: Unexpected reserved word` | `await` inside a function not marked `async` |
| Program never exits | Forgot `rl.close()` |
| Program sits doing nothing | Waiting for input; press Ctrl + C to stop |
