# Day 1 concepts: JavaScript basics

The building blocks of every JavaScript program, written for someone who already knows a little C or C++. Every example here also runs in [`concepts.js`](concepts.js):

```powershell
node day-01/concepts.js
```

| # | Concept | In one line |
| --- | --- | --- |
| 1 | [Variables](#1-variables-const-and-let) | `const` by default, `let` when it must change |
| 2 | [Types](#2-types) | Values have types; variables don't |
| 3 | [Comparison](#3-comparison-always-) | Always `===`, never `==` |
| 4 | [Truthy and falsy](#4-truthy-and-falsy) | Six values count as false in an `if` |
| 5 | [Template strings](#5-template-strings) | `` `Total: ${runs}` `` |
| 6 | [Functions](#6-functions) | No types written; no `return` means `undefined` |
| 7 | [Arrays and objects](#7-arrays-and-objects) | Lists that grow; structs with no declaration |
| 8 | [Random numbers](#8-random-numbers) | Scale, round down, shift |

---

## 1. Variables: `const` and `let`

```javascript
const BALLS_PER_INNINGS = 12;   // never reassigned
let runs = 0;                    // changes over time
runs = runs + 4;
```

- Use **`const` by default**. Switch to `let` only when the variable must be reassigned.
- Never use `var`. It is the old keyword, and it has surprising rules (see Day 3, event-order Q2).
- **Naming:** `CAPITALS` for fixed settings you type into the code (`TIMER_SECONDS = 15`); `camelCase` for everything else, including `const` values worked out while the program runs (`const target = firstScore + 1`).

> **C++ comparison:** `const int x = 5;` becomes `const x = 5;`. There is no type in the declaration.

## 2. Types

A **value** has a type; a **variable** does not. The same `let` can hold a number now and a string later.

| Type | Examples | `typeof` gives |
| --- | --- | --- |
| number | `42`, `3.5`, `-1` | `"number"` |
| string | `"hi"`, `'hi'`, `` `hi` `` | `"string"` |
| boolean | `true`, `false` | `"boolean"` |
| undefined | a variable never given a value | `"undefined"` |
| null | "deliberately empty" | `"object"` (a famous old bug) |
| object | `{ runs: 0 }` | `"object"` |
| array | `[4, 6, 1]` | `"object"` (use `Array.isArray`) |

**Traps:**

- There is one number type. `7 / 2` is `3.5`, not `3`. Use `Math.floor(7 / 2)` for whole-number division.
- Reading a field that doesn't exist gives `undefined`, silently. `undefined + 1` is `NaN` ("not a number").

## 3. Comparison: always `===`

```javascript
5 === 5      // true
5 === "5"    // false: different types
5 == "5"     // true: == converts types first. Never use it.
```

Use `===` and `!==` everywhere. Input typed by a user is always a string, and `==` hides that.

## 4. Truthy and falsy

In an `if`, these six values count as **false**:

```javascript
false   0   ""   null   undefined   NaN
```

Everything else counts as **true**, including `"0"`, `"false"`, `[]` and `{}`.

## 5. Template strings

Backticks let you put values inside text:

```javascript
const runs = 10;
console.log(`Total: ${runs} runs`);          // Total: 10 runs
console.log(`Double: ${runs * 2}`);          // any expression works
console.log(`${runs === 1 ? "run" : "runs"}`); // so does a ternary
```

- `${}` only works inside backticks. In `'single'` or `"double"` quotes it prints literally.
- Backtick strings keep line breaks. Splitting one across two lines puts the line break in the output.

## 6. Functions

```javascript
function isOut(bat, bowl) {
  return bat === bowl;    // a comparison is already true/false
}
```

- No return type or parameter types are written. Anything can be passed.
- A function without `return` gives back `undefined`.
- A `return` inside a loop leaves the **whole function**, not just the loop.
- Variables used without `const`/`let` silently become **global**. Always declare them.

## 7. Arrays and objects

```javascript
const balls = [4, 6, 1];
balls.push(3);            // [4, 6, 1, 3]: arrays grow
balls.length;             // 4
balls[0];                 // 4

const state = { runs: 0, wickets: 0 };
state.runs += 6;          // change a field
console.log(state);       // { runs: 6, wickets: 0 }
```

An object is like a C++ struct, with no declaration needed. Keep a whole game's state in **one object**: that habit pays off in React and on the server.

> `const` stops the variable from pointing at a different object. It does **not** stop you changing what is inside: `state.runs = 99` works on a `const state`.

## 8. Random numbers

`Math.random()` gives a decimal from 0 up to, but never including, 1. To get a whole number in a range:

```javascript
Math.random()                        // 0 to 0.999…
Math.random() * 6                    // 0 to 5.999…   (scale)
Math.floor(Math.random() * 6)        // 0 to 5        (round down)
Math.floor(Math.random() * 6) + 1    // 1 to 6        (shift)
```

`Math.floor` must wrap the multiplication. `Math.floor(Math.random()) * 6` is always `0`.

**Prove a range, don't hope:** call the function 100,000 times and track the smallest and largest result. `concepts.js` does this.
