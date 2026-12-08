# Day 3 questions

Work through these after reading and running each lesson. Write your answer down **before** checking [ANSWERS.md](ANSWERS.md).

| Lesson | Concept | Questions |
| --- | --- | --- |
| [event-order.js](#event-orderjs) | The event loop | 4 |
| [set-timeout.js](#set-timeoutjs) | `setTimeout` and callbacks | 4 |
| [sleep-promise.js](#sleep-promisejs) | Promises and `await` | 5 |
| [ask-name.js](#ask-namejs) | Reading input from the terminal | 5 |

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
