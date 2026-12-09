# Day 4 answers

Answers to [QUESTIONS.md](QUESTIONS.md). Try each question yourself before opening its answer.

## math.test.js

<details><summary>Q1. Reading a failure</summary>

```
FAIL  day-04/math.test.js > mathCheck > add 2 and 3
AssertionError: expected -1 to be 5 // Object.is equality
 ❯ day-04/math.test.js:7:20
```

1. "expected **-1** to be **5**": the first number is what the function actually **returned** (2 − 3), the second is what the test **expected**.
2. It points at the `expect` line in **the test file**, not at the bug in `math.js`. A failure tells you *which promise was broken*. Finding *why* is still your job: go to the function the test calls.

The line `mathCheck > add 2 and 3` is the path to the test: file, then `describe` name, then `test` name. Good names make this line tell you what broke without opening any file.

</details>

<details><summary>Q2. toBe on two objects</summary>

It fails, with the confusing message `expected { runs: +0 } to be { runs: +0 }`.

`toBe` asks "is this **the same object**?", like `===`. Each `{ runs: 0 }` you write creates a **new** object, so the two are equal in content but are different objects.

Use `toEqual`, which compares **contents**:

```javascript
expect({ runs: 0 }).toEqual({ runs: 0 });   // passes
```

Rule of thumb: `toBe` for numbers, strings and booleans, `toEqual` for objects and arrays. Use `toBe` on objects only when you really mean "same object", for example `expect(next).not.toBe(start)` to prove a function returned a new object.

</details>

<details><summary>Q3. Renaming the test file</summary>

```
No test files found, exiting with code 1

include: **/*.{test,spec}.?(c|m)[jt]s?(x)
```

Vitest only runs files whose name contains `.test.` or `.spec.`. `math-check.js` is now just an ordinary file, so there are no tests at all, and the run **fails** (exit code 1) rather than quietly passing. That's deliberate: "zero tests ran" should never look like success.

</details>

<details><summary>Q4. isEven edge cases</summary>

| Call | Result | Right? |
| --- | --- | --- |
| `isEven(0)` | `true` | ✓ 0 is even |
| `isEven(-2)` | `true` | ✓ |
| `isEven(-3)` | `false` | ✓ (`-3 % 2` is `-1`, not `1`, but it still isn't `0`) |
| `isEven(3.5)` | `false` | Debatable: 3.5 isn't even, but it isn't odd either |

The case most likely to break later is a **negative odd number**. If someone "improves" `isEven` to `n % 2 !== 1`, then `isEven(-3)` becomes `true`, because `-3 % 2` is `-1`. A test pins it down:

```javascript
test("-3 is odd", () => {
  expect(isEven(-3)).toBe(false);
});
```

</details>

<details><summary>Q5. A test that can't fail</summary>

There is no `expect`. The test calls `add` and throws the result away, so there is nothing to check. A test only fails when an `expect` fails (or the code throws an error).

Always prove a new test can fail: break the code on purpose, watch it go red, then put the code back. A test you have never seen fail proves nothing.

</details>

## race.js

<details><summary>Q1. What race.js prints</summary>

`fast`, after about 0.3 seconds. The 300 ms timer settles first, so its value wins. The program then stays open until the 1-second timer also finishes, even though nobody uses its value.

</details>

<details><summary>Q2. The loser keeps running</summary>

Two lines: `fast` at 0.3 s, then `slow finished anyway` at 1 s.

`Promise.race` only decides which value you get. It **cancels nothing**: the slow timer still fires and its code still runs.

For the game: if a 15-second timer wins a race against `rl.question`, the question is **still waiting** for the keyboard. Whatever the player types next would land in that old, forgotten question. That's why the game uses an `AbortSignal` instead (see timeout.js Q5).

</details>

<details><summary>Q3. Two arrays</summary>

It prints `slow`, after 2 seconds.

`Promise.race` takes **one** argument: an array. The second array is an extra argument that it silently ignores, so the race has one runner, and it wins by default. JavaScript doesn't complain about extra arguments, so there is no error, just a wrong answer.

Fix: one array with both promises inside:

```javascript
Promise.race([sleep(2000, "slow"), sleep(500, "fast")])
```

</details>

<details><summary>Q4. A tie</summary>

`A`. Timers with the same delay fire in the order they were created, and `sleep(300, "A")` is created first because it comes first in the array. (Same rule as Day 3's "two timers with the same delay".)

</details>

<details><summary>Q5. A failing runner</summary>

No. `Promise.reject(...)` has already failed, so it settles first, and the race **rejects** with that error. `await` turns the rejection into a thrown error, and without a `try/catch` the program crashes with `Error: boom`.

```javascript
try {
  const winner = await Promise.race([Promise.reject(new Error("boom")), sleep(100, "ok")]);
  console.log(winner);
} catch (err) {
  console.log("race failed:", err.message);   // race failed: boom
}
```

"First to settle" means first to **succeed or fail**.

</details>

## timeout.js

<details><summary>Q1. Both paths</summary>

**Waiting:** after 5 seconds, `Too slow! Auto-pick: <random 1-6>`, then `Choose from 1 to 6:`. Type a number and `Your choice is ...` prints.

**Typing 4 quickly:** `Your pick is 4`, then the second question.

Yes, the second question works after a timeout. The signal cancels **that one question**, not the whole `rl`. That matters in the game: after an auto-pick, the next ball asks again with the same `rl`.

</details>

<details><summary>Q2. err === "AbortError"</summary>

The time-out goes to the `else` branch and is thrown again, so the program **crashes** instead of auto-picking.

`err` is an **object** (an error), and an object is never `===` a string. The name lives in a property:

```javascript
if (err.name === "AbortError") {
```

</details>

<details><summary>Q3. One signal for many tries</summary>

`AbortSignal.timeout(15000)` starts counting the moment it is **created**, not when the question is asked.

- A player who types `abc` after 12 seconds gets only 3 seconds for the retry, not 15.
- Once the 15 seconds are up, the signal stays aborted for ever. Every later question using it gives up **instantly**.

Create a new signal for every question, inside the loop:

```javascript
while (true) {
  const text = await rl.question("Your shot (1-6): ", {
    signal: AbortSignal.timeout(15000),
  });
```

</details>

<details><summary>Q4. A real auto-pick</summary>

```javascript
const pick = Math.floor(Math.random() * 6) + 1;
console.log(`Too slow! Auto-pick: ${pick}`);
```

In the game, `askPick` must also **`return pick`**. Printing it only tells the player. Returning it is what hands the number to the game. Without the `return`, a `while (true)` loop just asks the question again.

</details>

<details><summary>Q5. Signal or race?</summary>

`Promise.race` picks a winner but **doesn't stop the loser** (race.js Q2). If the timer wins, `rl.question` is still waiting, and the player's next keystrokes go to a question the program has stopped listening to.

The signal **cancels** the question itself, so nothing is left waiting. Use `Promise.race` when you only need the first result. Use an `AbortSignal` when the slower task must actually stop.

</details>
