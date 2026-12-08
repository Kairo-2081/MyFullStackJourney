# Day 2 answers

Answers to [QUESTIONS.md](QUESTIONS.md). Try each question yourself before opening its answer.

## arrow-functions.js

<details><summary>Q1. double as an arrow</summary>

```javascript
const double = (n) => n * 2;
```

</details>

<details><summary>Q2. make() returns undefined</summary>

The `{ }` after `=>` is read as a function body, not an object. Inside it, `runs:` is read as a *label* (a rarely used feature), so the body does nothing and returns `undefined`. Wrap the object in parentheses:

```javascript
const make = () => ({ runs: 0 });
```

</details>

<details><summary>Q3. greet without ( )</summary>

It prints `Hi Raian`. With exactly one parameter, the parentheses are optional. With zero or two or more parameters, they are required: `() => ...`, `(a, b) => ...`.

</details>

<details><summary>Q4. Using triple before it is defined</summary>

It crashes with `ReferenceError: Cannot access 'triple' before initialization`. A classic `function` declaration is set up before any code runs (this is called *hoisting*), so it can be called from anywhere in the file. A `const` only exists from the line where it is assigned.

</details>

## immutability.js

<details><summary>Q1. player.level and after.level</summary>

`player.level` is `10` and `after.level` is `11`. `levelUp` built a new object; the original was never touched.

</details>

<details><summary>Q2. p2 = player</summary>

It prints `99`. `const p2 = player` does not copy the object: both names now point at the **same** object, so changing it through `p2` changes what `player` sees too. To copy, write `const p2 = { ...player };`.

</details>

<details><summary>Q3. Spread is shallow</summary>

It prints `6`. Spread copies one level deep: `copy` is a new object, but `copy.last` is the **same** inner object as `s.last`. To change a nested field safely, spread that level too:

```javascript
const copy = { ...s, last: { ...s.last, bat: 6 } };
```

</details>

<details><summary>Q4. gainXp</summary>

```javascript
const gainXp = (p, amount) => ({ ...p, xp: p.xp + amount });
```

</details>

<details><summary>Q5. Parentheses around the object</summary>

Without them, `{ runs: 0, ... }` would be read as a function body, and the function would return `undefined`. Same reason as arrow-functions Q2.

</details>

## modules/math.js

<details><summary>Q1. Importing something not exported</summary>

`SyntaxError: The requested module './math.js' does not provide an export named 'multiply'`. Only exported names can be imported.

</details>

<details><summary>Q2. node math.js prints nothing</summary>

`math.js` only *defines* a function and a constant; it never calls `console.log`. A module like this is a toolbox: it does nothing until another file imports and uses it.

</details>

## modules/main.js

<details><summary>Q1. Import without .js</summary>

It fails with `ERR_MODULE_NOT_FOUND` (Cannot find module). Node's ES modules need the full file name, extension included. Bundlers like Vite (day 7) let you leave it off; plain Node does not.

</details>

<details><summary>Q2. Importing under another name</summary>

```javascript
import { add, PI as CIRCLE } from "./math.js";
console.log(CIRCLE);   // 3.14
```

</details>

<details><summary>Q3. Typo in the import</summary>

`SyntaxError: The requested module './math.js' does not provide an export named 'PIE'`. The error is reported in `main.js`, where the bad import is, before any line of either file runs.

</details>

<details><summary>Q4. "type": "commonjs"</summary>

It crashes with `SyntaxError: Cannot use import statement outside a module`. CommonJS is Node's older module system, which uses `require(...)` instead of `import`. This repo's `package.json` sets `"type": "module"` so that `import` works.

</details>
