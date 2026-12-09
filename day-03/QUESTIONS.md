# Day 3 questions

Work through these after reading and running each lesson. Write your answer down **before** checking [ANSWERS.md](ANSWERS.md).

| Lesson | Concept | Questions |
| --- | --- | --- |
| [event-order.js](#event-orderjs) | The event loop | 4 |
| [set-timeout.js](#set-timeoutjs) | `setTimeout` and callbacks | 4 |
| [sleep-promise.js](#sleep-promisejs) | Promises and `await` | 5 |
| [countdown.js](#countdownjs) | Awaiting a whole async function | 5 |
| [ask-name.js](#ask-namejs) | Reading input from the terminal | 5 |
| [name.js](#namejs) | Turning typed text into a number | 4 |

---

## event-order.js

> **Concept:** `setTimeout` schedules code for **later**; it never pauses the program. Timers only run once all the code that can run right now has finished.
>
> **Run:** `node day-03/event-order.js`

### Q1. Predict the order

Write down the order `A`, `B`, `C`, `D` will print **before** running the lesson. My notes at the bottom of the lesson give it away, so don't scroll down yet.

### Q2. A loop with timers

```javascript
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
```

What does it print, and why isn't it `0, 1, 2`? What changes if you replace `var` with `let`?

### Q3. A slow line

If a loop just before `console.log("D")` took 5 seconds to finish, when would `C` print?

### Q4. Equal delays

```javascript
setTimeout(() => console.log("first?"), 1000);
setTimeout(() => console.log("second?"), 1000);
```

Both wait 1000 ms. Which prints first?

---

## set-timeout.js

> **Concept:** `setTimeout(fn, ms)` runs `fn` once, after `ms` milliseconds. You hand over the function itself; it is called later, not now. A function handed over to be called later is a **callback**.
>
> **Run:** `node day-03/set-timeout.js`

### Q1. Brackets after the name

```javascript
setTimeout(coinLands(), 1000);
```

What happens if you add `()` after `coinLands`?

### Q2. Which first?

Both timers in the lesson wait 1000 ms and print `Nini`. Change the arrow one to print `arrow` and `coinLands` to print `named`. Which prints first, and why?

### Q3. Cancel a timer

Add one line so that this prints nothing:

```javascript
const t = setTimeout(() => console.log("boom"), 2000);
// your line here
```

### Q4. Countdown without promises

Write a countdown `3`, `2`, `1`, `Go!`, one second apart, using **only** `setTimeout`. How deep does the nesting get? Keep your answer: you will rewrite it in sleep-promise.js Q3.

---

## sleep-promise.js

> **Concept:** `await` can only wait for a **promise**. `setTimeout` does not return one, so we wrap it: `sleep(ms)` returns a promise that resolves after `ms` milliseconds.
>
> **Run:** `node day-03/sleep-promise.js`

### Q1. Without `await`

```javascript
const x = sleep(1000);
console.log(x);
```

What does it print, and why?

### Q2. `await` in a normal function

```javascript
function wait() {
  await sleep(1000);
}
```

This crashes before anything runs. Why, and what are the two ways to fix it?

### Q3. Countdown with `await`

Rewrite your countdown from set-timeout.js Q4 using `sleep` and `await`. Compare the two.

### Q4. Write `delayedValue(ms, value)`

It returns a promise that resolves with `value` after `ms` milliseconds, so that this prints `six!` after half a second:

```javascript
console.log(await delayedValue(500, "six!"));
```

### Q5. Write `riskyPick()`

It waits 500 ms, then resolves with a random number from 1 to 6, but rejects with `new Error("No ball")` if the number is 5. Call it inside `try`/`catch` and print either the pick or the error message.

### Mistake I made

In my `riskyPick` I called `randomPick()` twice: once to check for 5 and once to resolve. They were different rolls, so it could still resolve 5. Roll once, store it in a `const`, then use that.

---

## countdown.js

> **Concept:** an `async` function runs only until its first `await`, then hands back a promise. The caller must `await` that promise to wait for **all** of it.
>
> **Run:** `node day-03/countdown.js`

### Q1. Remove the `await`

Delete the `await` in front of `countDown(5)` and run again. What order does it print in, and why? (My notes at the bottom of the lesson give it away.)

### Q2. How long does it take?

With the `await` back, how many seconds pass between starting the program and `Play!`? Count the `sleep` calls.

### Q3. Swap two lines

Move `await sleep(1000);` **above** `console.log(i);` inside the loop. What changes about when the first number and `Play!` appear?

### Q4. Count from zero

What does `await countDown(0);` print, and how long does it take?

### Q5. Two at once

```javascript
countDown(3);
countDown(3);
```

Both calls without `await`. What does the output look like?

---

## ask-name.js

> **Concept:** `rl.question(...)` returns a promise of whatever the user types. `await` it to get the text. The answer is **always a string**, even when they type a number.
>
> **Run:** `node day-03/ask-name.js`

### Q1. Forget to close

Delete `rl.close()` and run the lesson again. What happens? How do you stop the program?

### Q2. Strings that look like numbers

You type `7`. What is `typeof name`? What do these give?

```javascript
name + 1
name * 2
Number(name) + 1
```

### Q3. Double it

Also ask `Favourite number? ` and print it doubled. Type `7`: do you get `14` or `77`? Then type `abc`: what prints?

### Q4. Ask until valid

Ask for a number from 1 to 6 and keep asking until the answer is valid. Test every input:

| Input | Should be |
| --- | --- |
| `4` | accepted |
| ` 4 ` (with spaces) | accepted |
| `7` | rejected |
| `0` | rejected |
| `abc` | rejected |
| `3.5` | rejected |
| empty line | rejected |

Careful: `Number("")` is `0`, not `NaN`.

### Q5. One `rl`

Why create `rl` **once** at the start, rather than once per question?

---

## name.js

> **Concept:** `rl.question` always gives a string. Convert it with `Number(...)` straight away; anything that isn't a number becomes `NaN`, and `NaN` poisons every sum after it.
>
> **Run:** `node day-03/name.js`

### Q1. Type `abc`

Type `abc` as the favourite number. What prints, and why doesn't the program crash?

### Q2. Forget to convert

Remove the `Number(...)` and change `favNum*2` to `favNum+favNum`. Type `7`. What prints?

### Q3. `Number` vs `parseInt`

What do these give?

```javascript
Number("7abc")
parseInt("7abc")
Number("  ")
```

Which one would you trust for checking a cricket pick, and why?

### Q4. Catch bad input

Change the program so that if the favourite number is not a number, it prints `That's not a number` instead of `NaN`. Which function tells you a value is `NaN`?
