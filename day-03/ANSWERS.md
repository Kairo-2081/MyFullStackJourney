# Day 3 answers

Answers to [QUESTIONS.md](QUESTIONS.md). Try each question yourself before opening its answer.

## event-order.js

<details><summary>Q1. Output order</summary>

`A`, `D`, `C`, `B`. `A` and `D` run straight away. Both timers go on a "later" list; once all current code is done, `C` (0 ms) is ready first, then `B` after 1 second.

</details>

<details><summary>Q2. var in a loop with setTimeout</summary>

With `var` it prints `3`, `3`, `3`. There is only **one** `i` shared by the whole loop, and by the time the timers run, the loop has finished and `i` is 3.

With `let` it prints `0`, `1`, `2`: `let` creates a fresh `i` for each pass of the loop, and each timer remembers its own. This is one of the main reasons to never use `var`.

</details>

<details><summary>Q3. A 5-second loop before "D"</summary>

`C` prints after `D`, at about the 5-second mark. A timer can only run once the current code has completely finished, however short its delay. `setTimeout(fn, 0)` means "as soon as you're free", never "right now".

</details>

<details><summary>Q4. Two timers with the same delay</summary>

The one scheduled first (`"first?"`) prints first. Timers with equal delays run in the order they were created.

</details>

## set-timeout.js

<details><summary>Q1. setTimeout(coinLands(), 1000)</summary>

`coinLands()` with brackets runs **immediately**, so `Nini` prints straight away. Its return value, `undefined`, is what gets handed to `setTimeout`, and Node crashes with:

```
TypeError [ERR_INVALID_ARG_TYPE]: The "callback" argument must be of type function. Received undefined
```

Pass the function itself, with no brackets: `setTimeout(coinLands, 1000)`.

</details>

<details><summary>Q2. Which prints first</summary>

`arrow`, then `named`. Both wait 1000 ms, so they run in the order they were scheduled, and the arrow one is first in the file.

</details>

<details><summary>Q3. Cancelling a timer</summary>

```javascript
const t = setTimeout(() => console.log("boom"), 2000);
clearTimeout(t);
```

`setTimeout` returns a handle for the timer (a `Timeout` object in Node, a number in browsers). `clearTimeout` takes that handle and cancels it. That handle is also why `await setTimeout(...)` doesn't wait: it is not a promise.

</details>

<details><summary>Q4. Countdown with only setTimeout</summary>

```javascript
console.log(3);
setTimeout(() => {
  console.log(2);
  setTimeout(() => {
    console.log(1);
    setTimeout(() => {
      console.log("Go!");
    }, 1000);
  }, 1000);
}, 1000);
```

Three levels deep for three steps. Each step after a wait has to go **inside** the previous callback. This shape is called *callback hell*, and it is the problem promises solve.

</details>

## sleep-promise.js

<details><summary>Q1. console.log(sleep(1000))</summary>

It prints `Promise { <pending> }`. `sleep(1000)` returns the promise itself, which is not finished yet. Without `await`, you get the "receipt", not the result.

</details>

<details><summary>Q2. await inside a normal function</summary>

In an ES module like this one, it fails with `SyntaxError: Unexpected reserved word` before any line runs. (Older CommonJS files say `await is only valid in async functions` instead.) `await` is only allowed:

1. inside a function marked `async`: `async function wait() { await sleep(1000); }`
2. at the top level of an ES module, as in the "Try it" lines above.

</details>

<details><summary>Q3. Countdown with await</summary>

```javascript
console.log(3);
await sleep(1000);
console.log(2);
await sleep(1000);
console.log(1);
await sleep(1000);
console.log("Go!");
```

Same timing as the setTimeout version, but flat: each step is just the next line.

</details>

<details><summary>Q4. delayedValue(ms, value)</summary>

```javascript
const delayedValue = (ms, value) =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));
```

The difference from `sleep` is that `resolve` is called **with** `value`, and that is what `await` hands back.

</details>

<details><summary>Q5. riskyPick with reject</summary>

```javascript
function riskyPick() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const pick = Math.floor(Math.random() * 6) + 1;   // roll ONCE
      if (pick === 5) {
        reject(new Error("No ball"));
        return;
      }
      resolve(pick);
    }, 500);
  });
}

try {
  console.log(`Pick: ${await riskyPick()}`);
} catch (err) {
  console.log(`Failed: ${err.message}`);
}
```

</details>

## countdown.js

<details><summary>Q1. Without await</summary>

`5`, `Play!`, `4`, `3`, `2`, `1`. `countDown(5)` runs until its first `await`, printing `5`, then pauses and hands back a promise. Nobody waits for that promise, so the next line, `console.log("Play!")`, runs at once. `countDown` then resumes once a second.

</details>

<details><summary>Q2. Total time</summary>

About **5 seconds**. The loop runs 5 times and sleeps 1 second **after** each number, including after `1`, so `Play!` comes a full second after `1`.

</details>

<details><summary>Q3. sleep before console.log</summary>

Now each number appears **after** its one-second wait: `5` appears at 1 second instead of straight away, and `Play!` comes immediately after `1`. The total is still 5 seconds.

</details>

<details><summary>Q4. countDown(0)</summary>

Nothing from the loop: `i = 0` already fails `i > 0`, so the body never runs and `sleep` is never called. It finishes instantly, and then `Play!` prints.

</details>

<details><summary>Q5. Two countdowns at once</summary>

```
3
3
2
2
1
1
```

Both start straight away (each prints `3`, then pauses at its first `await`). From then on they take turns, one second apart. This is how one JavaScript program can do several things "at once" without threads: each task runs until it waits, and the event loop switches to whichever is ready.

</details>

## ask-name.js

<details><summary>Q1. Without rl.close()</summary>

The program never exits: `rl` keeps listening to the keyboard. Press **Ctrl + C** to stop it.

</details>

<details><summary>Q2. Typing 7</summary>

`typeof name` is `"string"`. Then:

| Expression | Result | Why |
| --- | --- | --- |
| `name + 1` | `"71"` | `+` with a string joins text |
| `name * 2` | `14` | `*` only works on numbers, so JS converts `"7"` silently |
| `Number(name) + 1` | `8` | Converted on purpose: the safe way |

Don't rely on the silent conversion in the middle row. Convert with `Number(...)` yourself.

</details>

<details><summary>Q3. Doubling the favourite number</summary>

```javascript
const fav = await rl.question("Favourite number? ");
console.log(`Doubled: ${Number(fav) * 2}`);
```

With `7` you get `14`. With `abc`, `Number("abc")` is `NaN`, so it prints `Doubled: NaN`. That is why input needs checking (Q4).

</details>

<details><summary>Q4. Asking until valid</summary>

The approach: a `while (true)` loop. Each pass, ask, convert with `Number(...)`, and `return` the number if `Number.isInteger(n)` and it is from 1 to 6; otherwise print a hint and loop again. The `return` is what ends the loop.

| Input | `Number(...)` | Accepted? |
| --- | --- | --- |
| `4` | 4 | yes |
| ` 4 ` | 4 (spaces are ignored) | yes |
| `7` | 7 | no: out of range |
| `0` | 0 | no: out of range |
| `abc` | NaN | no: not an integer |
| `3.5` | 3.5 | no: not an integer |
| empty line | 0 | no: out of range (`Number("")` is 0, not NaN) |

</details>

<details><summary>Q5. Why one rl</summary>

Each `rl` takes over the keyboard. Creating several at once makes them compete for the same keystrokes, so typed answers can go to the wrong question or appear twice. Create one at the start, pass it to whatever needs it, and close it once at the end.

</details>

## name.js

<details><summary>Q1. Typing abc</summary>

`Hello <name>, your number doubled is NaN`. `Number("abc")` is `NaN`, and any arithmetic with `NaN` gives `NaN`. JavaScript doesn't throw an error for this, which is exactly why bad input must be checked: the program carries on with a useless value.

</details>

<details><summary>Q2. Without Number(...)</summary>

`Hello <name>, your number doubled is 77`. Without converting, `favNum` is the string `"7"`, and `+` between two strings joins them. (`favNum*2` happened to work because `*` converts strings silently, which hid the bug.)

</details>

<details><summary>Q3. Number vs parseInt</summary>

| Expression | Result |
| --- | --- |
| `Number("7abc")` | `NaN` |
| `parseInt("7abc")` | `7` |
| `Number("  ")` | `0` |

`parseInt` reads digits from the start and silently ignores the rest, so `"7abc"` would sneak through as a valid 7. `Number` rejects anything that isn't entirely a number, so it is safer for checking input. Watch out for blank input, though: `Number("  ")` is `0`, which a range check (1 to 6) catches.

</details>

<details><summary>Q4. Catching NaN</summary>

```javascript
if (Number.isNaN(favNum)) {
  console.log("That's not a number");
} else {
  console.log(`Hello ${name}, your number doubled is ${favNum * 2}`);
}
```

`favNum === NaN` does **not** work: `NaN` is the only value in JavaScript that is not equal to itself. Always use `Number.isNaN(...)`.

</details>
