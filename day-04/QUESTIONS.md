# Day 4 questions

Work through these after reading and running each lesson. Write your answer down **before** checking [ANSWERS.md](ANSWERS.md).

| Lesson | Concept | Questions |
| --- | --- | --- |
| [math.test.js](#mathtestjs) | Unit tests with Vitest | 5 |
| [race.js](#racejs) | Racing promises | 5 |
| [timeout.js](#timeoutjs) | A question with a time limit | 5 |

---

## math.test.js

> **Concept:** a test calls a function with a known input and checks the result with `expect(...)`. Vitest finds every file ending in `.test.js` and runs it. `math.js` holds the functions under test.
>
> **Run:** `npm install` once, then `npm test`

### Q1. Break it on purpose

Change `add` in `math.js` to return `a - b`, then run `npm test`.

1. What number does the failure say it **expected**, and what did it **receive**?
2. Which file and line does the failure point at: the bug in `math.js`, or somewhere else?

Put `add` back afterwards.

### Q2. Two identical objects

```javascript
test("same score", () => {
  expect({ runs: 0 }).toBe({ runs: 0 });
});
```

Does this pass? What would you write instead, and why?

### Q3. Rename the test file

Rename `math.test.js` to `math-check.js` and run `npm test`. What happens, and what does that tell you about how Vitest finds tests?

### Q4. Edge cases

What do these return?

```javascript
isEven(0)
isEven(-2)
isEven(-3)
isEven(3.5)
```

Are all of them right? Write one more test for the case you think is most likely to break in a future version of `isEven`.

### Q5. A test that can't fail

```javascript
test("adds", () => {
  add(2, 3);
});
```

This passes. Change `add` to return `999` and it still passes. Why?

### Mistakes I made

1. Used `toBe` to compare two objects and got `expected { runs: +0 } to be { runs: +0 }`, which looks like it should pass. See Q2.
2. Wrote `typeof x` and compared it to `Boolean`. `typeof` returns a **string**, so the check needs `"boolean"` in quotes.
3. Counted dice results into `[0, 0, 0, 0, 0, 0]` (6 slots) and indexed it with picks 1 to 6. Slot 6 doesn't exist, `undefined++` gives `NaN`, and the test failed with `expected NaN to be greater than 1400`. Indexes 1 to 6 need **7** slots.
4. Wrote a "does not change the state it was given" test that passed `newInnings()` into the function instead of the `start` object it then checked. The test could never fail.

---

## race.js

> **Concept:** `Promise.race([a, b])` settles as soon as the **first** promise in the array settles, with its value. It picks a winner; it does not stop the loser.
>
> **Run:** `node day-04/race.js`

### Q1. Predict

Before running: what does the lesson print, and roughly how long after starting?

### Q2. Does the loser stop?

```javascript
const slow = new Promise((resolve) => {
  setTimeout(() => {
    console.log("slow finished anyway");
    resolve("slow");
  }, 1000);
});

const winner = await Promise.race([slow, sleep(300, "fast")]);
console.log(winner);
```

How many lines print, and in what order? What does that mean for the game, where the race would be between the player typing and a timer?

### Q3. Two arrays

```javascript
const winner = await Promise.race([sleep(2000, "slow")], [sleep(500, "fast")]);
```

What prints, after how long, and why is there no error?

### Q4. A tie

```javascript
const winner = await Promise.race([sleep(300, "A"), sleep(300, "B")]);
```

Both wait 300 ms. Which wins?

### Q5. A failing runner

```javascript
const winner = await Promise.race([
  Promise.reject(new Error("boom")),
  sleep(100, "ok"),
]);
```

Does `winner` become `"ok"`? What do you need around this line so the program doesn't crash?

### Mistakes I made

1. Put each runner in its own array: `Promise.race([a], [b])`. See Q3. No error, just a wrong answer, which is the hardest kind of bug to notice.

---

## timeout.js

> **Concept:** `AbortSignal.timeout(ms)` is a cancel button that presses itself after `ms` milliseconds. Pass it to `rl.question` as `{ signal }` and the question gives up, throwing an error named `"AbortError"`.
>
> **Run:** `node day-04/timeout.js`, once without typing and once answering quickly

### Q1. Both paths

Run the lesson twice: once waiting without typing, once typing `4` straight away. What prints each time? After the timeout, does the second question still work?

### Q2. Comparing the error

```javascript
} catch (err) {
  if (err === "AbortError") {
```

What happens when the time runs out with this version, and why?

### Q3. One signal for many tries

In the game, `askPick` asks again when the player types something invalid. What goes wrong if the signal is created **once**, before the loop?

```javascript
const signal = AbortSignal.timeout(15000);
while (true) {
  const text = await rl.question("Your shot (1-6): ", { signal });
  // ... validate, maybe loop again
}
```

### Q4. A real auto-pick

The lesson prints `<random 1-6>` as a placeholder. Replace it with a real random pick from 1 to 6 and print it. In the game, what must `askPick` do with that pick, apart from printing it?

### Q5. Why not race?

You could build the time limit with `Promise.race([rl.question(...), sleep(15000, "timeout")])`. Using Q2 from race.js, explain why the signal is the better tool here.

### Mistakes I made

1. Compared the whole error to a string: `err === "AbortError"`. See Q2.
2. Set the timer to `150000` instead of `15000`: 150 seconds, not 15. A named constant like `TIMER_MS` at the top of the file makes this easy to spot.
3. Logged the auto-pick but forgot to `return` it, so the `while (true)` loop asked the question again and the pick never reached the game.
4. Wrote `"Auto-picked ${choice}"` with **quotes**, which prints `${choice}` literally. Template literals need backticks.
