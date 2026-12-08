# Day 2 concepts: immutability, arrow functions, modules

How to change data without breaking it, a shorter way to write functions, and how to split code across files. Every example here also runs in [`concepts.js`](concepts.js):

```powershell
node day-02/concepts.js
```

| # | Concept | In one line |
| --- | --- | --- |
| 1 | [References](#1-objects-are-shared-not-copied) | `b = a` shares one object; it doesn't copy it |
| 2 | [Spread](#2-spread-copy-and-override) | `{ ...a, x: 1 }` builds a new object |
| 3 | [Immutability](#3-immutability-return-a-new-object) | Never change your input; return a new object |
| 4 | [Shallow copies](#4-spread-is-shallow) | Spread copies one level deep only |
| 5 | [Arrow functions](#5-arrow-functions) | `(x) => x * 2` |
| 6 | [Hoisting](#6-hoisting-function-vs-const) | `function` works before its line; `const` doesn't |
| 7 | [Modules](#7-modules-export-and-import) | `export` in one file, `import` in another |

---

## 1. Objects are shared, not copied

A variable holds a **reference** to an object, like a C++ pointer. Assigning it copies the reference, not the object.

```javascript
const a = { level: 1 };
const b = a;          // b points to the SAME object
b.level = 5;
console.log(a.level); // 5
```

Passing an object to a function works the same way: the function gets a reference to *your* object, and can change it.

## 2. Spread: copy and override

`{ ...obj }` copies every field of `obj` into a **new** object. Fields written after it override the copies.

```javascript
const player = { name: "Raian", level: 10, xp: 40 };

const copy   = { ...player };              // a new object, same fields
const moved  = { ...player, xp: 90 };      // copy + change one field
const withId = { ...player, id: 7 };       // copy + add a field

const nums = [1, 2, 3];
const more = [...nums, 4];                 // arrays spread too: [1, 2, 3, 4]
```

## 3. Immutability: return a new object

A function that updates data should **return a new object** and leave its input untouched.

```javascript
// ❌ changes the caller's object
function levelUpBad(p) {
  p.level++;
  return p;
}

// ✅ returns a new object; the original is untouched
function levelUp(p) {
  return { ...p, level: p.level + 1 };
}
```

**Why it matters:**

- **React** decides whether to redraw by asking "is this a different object?". Change the old one in place and the screen never updates.
- **Debugging:** keep every state in a list and you can see exactly what the game looked like after each ball.
- **Safety:** a function that can't change its input can't break the code that still holds it.

> `const` does not make an object immutable. It only stops the variable pointing elsewhere. Immutability is a habit: never write `x.field = ...` inside a rule function.

## 4. Spread is shallow

Spread copies **one level** deep. Nested objects are still shared:

```javascript
const s = { runs: 0, last: { bat: 4 } };
const copy = { ...s };
copy.last.bat = 6;
console.log(s.last.bat);  // 6: copy.last IS s.last
```

To change a nested field safely, spread that level too:

```javascript
const fixed = { ...s, last: { ...s.last, bat: 6 } };
```

## 5. Arrow functions

Three ways to write the same function:

```javascript
function isOut(bat, bowl) { return bat === bowl; }     // classic
const isOut2 = (bat, bowl) => { return bat === bowl; }; // arrow with a body
const isOut3 = (bat, bowl) => bat === bowl;             // arrow, one expression
```

| Rule | Example |
| --- | --- |
| One expression: no `{ }`, no `return` | `(n) => n * 2` |
| Several lines: `{ }` and `return` | `(n) => { const d = n * 2; return d; }` |
| One parameter: `( )` optional | `n => n * 2` |
| Zero or 2+ parameters: `( )` required | `() => 1`, `(a, b) => a + b` |
| Returning an object: wrap it in `( )` | `() => ({ runs: 0 })` |

Without the `( )`, `() => { runs: 0 }` reads the braces as a function body and returns `undefined`.

## 6. Hoisting: `function` vs `const`

A `function` declaration is set up before any code runs, so you can call it from anywhere in the file. A function stored in a `const` only exists from its line onward.

```javascript
hello();                    // works
function hello() {}

bye();                      // ReferenceError: Cannot access 'bye' before initialization
const bye = () => {};
```

## 7. Modules: `export` and `import`

Split code across files. Mark what a file shares with `export`; bring it in with `import`.

```javascript
// math.js
export function add(a, b) { return a + b; }
export const PI = 3.14;
```

```javascript
// main.js
import { add, PI } from "./math.js";
import { PI as CIRCLE } from "./math.js";   // rename on import
```

Rules for Node:

- `package.json` must have `"type": "module"`, or `import` is a `SyntaxError`.
- The path needs the `.js` extension: `"./math.js"`, not `"./math"`.
- You can only import names that were exported, spelled exactly the same.
- A file that only exports prints nothing when run on its own. It's a toolbox.

| Error | Cause |
| --- | --- |
| `Cannot use import statement outside a module` | `"type": "module"` missing, or set to `"commonjs"` |
| `ERR_MODULE_NOT_FOUND` | Wrong path, or `.js` missing |
| `does not provide an export named 'x'` | Not exported, or a typo |
