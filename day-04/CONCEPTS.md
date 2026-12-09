# Day 4 concepts: tests, timers and tooling

How to prove code works (tests), how to give a slow task a time limit, and the tools that keep a project tidy: npm, ESLint, Prettier and git. Most examples here also run in [`concepts.js`](concepts.js):

```powershell
node day-04/concepts.js
```

| # | Concept | In one line |
| --- | --- | --- |
| 1 | [npm and package.json](#1-npm-and-packagejson) | One file lists what a project needs and how to run it |
| 2 | [npm scripts](#2-npm-scripts) | `npm run <name>` runs a command saved in package.json |
| 3 | [Unit tests with Vitest](#3-unit-tests-with-vitest) | Call a function, check the result with `expect` |
| 4 | [Matchers](#4-matchers-tobe-toequal-and-friends) | `toBe` for values, `toEqual` for contents |
| 5 | [Reading a failure](#5-reading-a-failure) | Received, expected, and where |
| 6 | [Promise.race](#6-promiserace) | First to settle wins; the loser keeps running |
| 7 | [Time limits with AbortSignal](#7-time-limits-with-abortsignal) | A cancel button that presses itself |
| 8 | [ESLint](#8-eslint) | Catches likely bugs before you run the code |
| 9 | [Prettier](#9-prettier) | Formats code so nobody argues about spaces |
| 10 | [Git: pull and merge conflicts](#10-git-pull-and-merge-conflicts) | Two changes to one line: you decide |

---

## 1. npm and package.json

**npm** installs code other people wrote (packages) and runs your project's commands. Everything it knows about a project lives in `package.json`.

| File or folder | What it is | Commit it? |
| --- | --- | --- |
| `package.json` | What the project needs, and its scripts. You edit it | ✓ |
| `package-lock.json` | The **exact** version of every package installed, so everyone gets identical copies. npm writes it | ✓ |
| `node_modules/` | The installed packages themselves. Often thousands of files | ✗ add to `.gitignore` |

Anyone who clones the repo runs `npm install`, and npm rebuilds `node_modules/` from the lock file.

```powershell
npm install -D vitest     # -D: a devDependency, a tool for building, not part of the app
```

- `dependencies`: needed when the app **runs** (React, later).
- `devDependencies`: needed only while **developing** (Vitest, ESLint, Prettier).

**Every `package.json` is its own world**: its own dependencies, its own scripts, its own `node_modules/`. A tool installed in one folder doesn't exist in another.

## 2. npm scripts

The `"scripts"` section saves commands under short names:

```json
"scripts": {
  "test": "vitest run",
  "lint": "eslint .",
  "format": "prettier --write ."
}
```

```powershell
npm run lint      # runs: eslint .
npm test          # test is special: npm run test, shortened
```

**Installing a package never adds a script.** `npm error Missing script: "format"` means the `package.json` in the folder you're in has no `format` entry. Add one by editing the file, or with:

```powershell
npm pkg set "scripts.format=prettier --write ."
```

## 3. Unit tests with Vitest

A **unit test** calls one function with a known input and checks the result.

```javascript
import { describe, test, expect } from "vitest";
import { add } from "./math.js";

describe("add", () => {                 // a group, for a readable report
  test("adds 2 and 3", () => {          // one fact being checked
    expect(add(2, 3)).toBe(5);          // the check itself
  });
});
```

- Vitest only runs files named `*.test.js` (or `*.spec.js`). Anything else is ignored.
- A test passes unless an `expect` fails or the code throws. **A test with no `expect` always passes.**
- Prove every new test can fail: break the code on purpose, watch it go red, then put it back.
- Pure functions (same input → same output, nothing changed outside) are the easiest code to test. That's one reason the game's rules live in pure functions.

## 4. Matchers: toBe, toEqual and friends

| Matcher | Passes when | Use for |
| --- | --- | --- |
| `toBe(x)` | **Same value**, like `===` | Numbers, strings, booleans; "same object" checks |
| `toEqual(x)` | **Same contents**, checked deeply | Objects and arrays |
| `toBeUndefined()` | The value is `undefined` | A missing field |
| `toHaveLength(n)` | `.length` is `n` | Arrays, strings |
| `toBeGreaterThan(n)`, `toBeLessThanOrEqual(n)` … | Number comparisons | Ranges |
| `.not.` before any matcher | The opposite | `expect(next).not.toBe(start)` |

The trap: every `{ runs: 0 }` you write is a **new object**, so `expect({ runs: 0 }).toBe({ runs: 0 })` fails. Two copies with the same contents are not the same object.

`typeof` returns a **string**: `expect(typeof x).toBe("boolean")`, not `toBe(Boolean)`.

Loops in tests can label each check, so a failure says which case broke:

```javascript
expect(isOut(a, b), `${a},${b}`).toBe(false);
```

Many cases of the same shape fit one `test.each`:

```javascript
test.each([
  [2, 3, 5],
  [0, 0, 0],
  [-1, 1, 0],
])("add(%i, %i) is %i", (a, b, sum) => {
  expect(add(a, b)).toBe(sum);
});
```

## 5. Reading a failure

```
FAIL  day-04/math.test.js > mathCheck > add 2 and 3
AssertionError: expected -1 to be 5 // Object.is equality
 ❯ day-04/math.test.js:7:20
```

| Part | Meaning |
| --- | --- |
| `math.test.js > mathCheck > add 2 and 3` | file › `describe` name › `test` name |
| `expected -1` | what the code actually **returned** |
| `to be 5` | what the test **wanted** |
| `math.test.js:7:20` | the `expect` line in the **test**, not the bug |

The failure tells you which promise was broken. Finding why is still your job: open the function the test calls.

## 6. Promise.race

`Promise.race([a, b])` settles as soon as the **first** promise in the array settles, with that promise's value.

```javascript
const sleep = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));

const winner = await Promise.race([sleep(1000, "slow"), sleep(300, "fast")]);
// "fast", after 0.3 s
```

- It takes **one** array. `Promise.race([a], [b])` silently ignores the second array.
- It picks a winner but **cancels nothing**: the slow timer still fires.
- "First to settle" includes failing: if the first promise to finish rejects, the race rejects.
- A tie goes to the one created first.

## 7. Time limits with AbortSignal

`AbortSignal.timeout(ms)` creates a **signal**: a cancel button that presses itself after `ms` milliseconds. Tasks that accept a signal stop when it fires.

```javascript
try {
  const text = await rl.question("Your shot (1-6): ", {
    signal: AbortSignal.timeout(15000),
  });
  // answered in time
} catch (err) {
  if (err.name === "AbortError") {
    // 15 seconds passed: auto-pick
  } else {
    throw err; // a real bug: don't hide it
  }
}
```

- The cancelled question **rejects** with an error whose `name` is `"AbortError"`. Compare `err.name`, not `err` itself.
- Re-throw every other error. A `catch` that swallows everything hides real bugs.
- The countdown starts when the signal is **created**. Make a new one for every question, inside any retry loop. A signal that has fired stays fired, and every later question using it gives up instantly.
- Only that one question is cancelled; the same `rl` keeps working.
- **Race or signal?** `Promise.race` only picks the first result. A signal actually **stops** the slow task. For keyboard input, use the signal.

## 8. ESLint

**ESLint** reads your code without running it and reports likely bugs: unused variables, `==` instead of `===`, variables that are never defined.

```javascript
// eslint.config.js
import js from "@eslint/js";
import globals from "globals";
import prettier from "eslint-config-prettier";

export default [
  { ignores: ["Learning/"] },                     // folders to skip
  js.configs.recommended,                         // the standard rule set
  { languageOptions: { globals: globals.node } }, // Node's globals (process, console)
  { rules: { eqeqeq: "error" } },                 // ban == and !=
  prettier,                                       // leave formatting to Prettier
];
```

- ESLint has **no rules until a config file exists**. Each project needs its own `eslint.config.js`.
- An object holding only `ignores` applies to the whole project, wherever it sits in the list.
- `npx eslint --print-config <file>` prints `undefined` when that file is ignored.

Why ban `==`: it converts types before comparing, so `0 == ""` and `7 == "7"` are both `true`. `===` never converts.

## 9. Prettier

**Prettier** rewrites code into one consistent style: spacing, quotes, line breaks. It changes how code looks, never what it does.

```powershell
npm run format     # prettier --write .
```

- `.prettierignore` lists what Prettier must not touch. Hand-formatted markdown and legal text such as `LICENSE.md` belong there.
- Prettier writes **LF** line endings (Linux/Mac). Windows tools often use **CRLF**. After formatting on Windows, git may show files as "modified" with no visible change: the warning `LF will be replaced by CRLF` means only line endings differ. `git diff --ignore-all-space` shows the real changes.

## 10. Git: pull and merge conflicts

**`git pull`** updates the branch you're on from its own copy on GitHub. **`git pull origin main`** brings `main` into the branch you're on. Pull **before** you start working, not when you're about to push.

**Uncommitted changes belong to no branch.** They travel with you when you switch branches, and a merge only sees commits.

A **merge conflict** happens when two branches commit **different changes to the same lines**. Git can't choose, so it marks the file:

```
<<<<<<< HEAD
Runs: 30
=======
Runs: 20
>>>>>>> friend
```

The top part is your branch, the bottom part is the branch being merged in. To resolve: edit the file to what it should be, delete the three marker lines, then `git add <file>` and `git commit`.

`git log --oneline --graph` draws the history: read it bottom-up; `|/` is where branches split, `|\` is where they join.

## Common Day 4 mistakes

| Symptom | Cause |
| --- | --- |
| `expected { runs: +0 } to be { runs: +0 }` | `toBe` on two objects; use `toEqual` |
| `expected NaN to be greater than ...` | Counted into an array with too few slots; `undefined++` is `NaN` |
| A test passes even after you break the code | No `expect`, or it checks a different object from the one used |
| `No test files found` | Test file isn't named `*.test.js` |
| `Missing script: "format"` | No such entry in this folder's `package.json` |
| Program crashes on timeout instead of auto-picking | `err === "AbortError"` instead of `err.name === "AbortError"` |
| `Promise.race` returns the slow one | Two arrays instead of one |
| Every file "modified" after formatting | LF vs CRLF line endings |
| A merge says "Already up to date" | One side has no commits; uncommitted changes don't merge |
