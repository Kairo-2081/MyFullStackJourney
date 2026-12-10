# Day 5 concepts: TypeScript

TypeScript is JavaScript with types written in. The types are only for checking: they catch mistakes **before** you run anything, then they're removed. Every claim on this page is checked in [`concepts.ts`](concepts.ts), which runs the real TypeScript checker on small snippets:

```powershell
node day-05/concepts.ts
```

The last line reads `53 passed, 0 failed`.

| # | Concept | In one line |
| --- | --- | --- |
| 1 | [Node runs, tsc checks](#1-node-runs-tsc-checks) | Node removes the types and runs; tsc checks and runs nothing |
| 2 | [Modules, import type and tsconfig.json](#2-modules-import-type-and-tsconfigjson) | Import `.ts` files, and import types with `import type` |
| 3 | [Basic types](#3-basic-types) | Type every parameter; lowercase `number`, `string`, `boolean` |
| 4 | [Object types](#4-object-types) | A type is the shape an object must have |
| 5 | [Optional fields and async functions](#5-optional-fields-and-async-functions) | `?` means maybe missing; async returns `Promise<T>` |
| 6 | [Reading a tsc error](#6-reading-a-tsc-error) | A code, a place, and a sentence: read the sentence |
| 7 | [Unions and narrowing](#7-unions-and-narrowing) | `A \| B` is one of these; an `if` narrows it down |
| 8 | [A caught error is unknown](#8-a-caught-error-is-unknown) | Check `instanceof Error` before `.message` |
| 9 | [Adding TypeScript to a project](#9-adding-typescript-to-a-project) | tsconfig.json, the packages, and the typecheck script |

---

## 1. Node runs, tsc checks

Two programs, two jobs:

| | `node file.ts` | `npx tsc --noEmit` |
| --- | --- | --- |
| Reads the types? | Only to **delete** them | Yes, every one |
| Runs the code? | Yes | No |
| Reports type mistakes? | Never | Yes |

```typescript
const runs: number = "seven";
console.log(runs + 1);
```

- `node` deletes `: number`, runs `const runs = "seven"`, and prints **`seven1`**: `+` with a string joins text. No warning.
- `tsc` reports `TS2322: Type 'string' is not assignable to type 'number'.` and runs nothing.

So a program with type errors can still run, sometimes correctly by luck (`"4" * 2` gives 8). The types only protect you if you **run tsc**.

## 2. Modules, import type and tsconfig.json

Node opens **exactly** the file you name, so imports of TypeScript files end in `.ts`:

```typescript
import type { Innings } from "./rules.ts"; // a type: the whole line is deleted
import { newInnings } from "./rules.ts"; // a value: stays for Node to load
```

Why `import type` matters: Node deletes `export type Innings` from rules.ts. If main.ts imports `Innings` with a plain `import`, Node asks for it at runtime and crashes with `does not provide an export named 'Innings'`. tsc catches this first with `TS1484: 'Innings' is a type and must be imported using a type-only import`.

A project's settings live in **`tsconfig.json`** at its top folder. CrickNiro's:

| Setting | What it does |
| --- | --- |
| `"strict": true` | The full set of checks: no untyped parameters, `catch` errors are `unknown`, and so on |
| `"noEmit": true` | tsc only checks; Node runs the `.ts` files itself |
| `"allowImportingTsExtensions": true` | Allows `from "./rules.ts"` |
| `"verbatimModuleSyntax": true` | Requires `import type` for types (TS1484) |
| `"erasableSyntaxOnly": true` | Bans TypeScript features Node can't simply delete, like `enum` |
| `"types": ["node"]` | Loads the description of Node's built-ins from `@types/node` |
| `"include": ["*.ts"]` | Which files to check |

You don't need to memorize these. Copy a working config, and look a setting up when an error points at it.

## 3. Basic types

```typescript
function isOut(bat: number, bowl: number): boolean {
  return bat === bowl;
}
```

| Where | Rule |
| --- | --- |
| Parameters | **Always** write a type. Without one, tsc reports `TS7006: Parameter 'bat' implicitly has an 'any' type.` |
| Return type | Optional: tsc works it out from the body. Writing it makes tsc check you return what you promised |
| Variables | Usually not needed: `const n = 7` is already a `number` |

Types are **lowercase**: `number`, `string`, `boolean`. Capital `Number` is JavaScript's wrapper object (`new Number(3)`), and two wrapped 3s are **not** equal, because objects compare by identity.

Calling a typed function wrongly gives `TS2345`: `isOut(3, "3")` → `Argument of type 'string' is not assignable to parameter of type 'number'.`

## 4. Object types

```typescript
type Ball = { bat: number; bowl: number; out: boolean };
type Innings = {
  runs: number;
  wickets: number;
  balls: number;
  lastBall?: Ball; // ? = may be missing
};
```

A type is a **shape**. tsc checks every object against it:

| Mistake | Example | Code |
| --- | --- | --- |
| Missing field | `{ runs: 0, wickets: 0 }` | TS2741 |
| Wrong type | `{ runs: "0", ... }` | TS2322 |
| Extra field | `{ ..., name: "Kairo" }` | TS2353 |
| Field the type doesn't have | `state.target` | TS2339 |

tsc stops at the **first** problem in an object. Test one mistake at a time.

`export type` shares a type between files, the same way `export` shares a function.

## 5. Optional fields and async functions

**Optional fields.** `lastBall?: Ball` means `lastBall` is either a `Ball` or `undefined`. Reading through it needs care:

| Code | Missing `lastBall` | tsc |
| --- | --- | --- |
| `state.lastBall.out` | **Crashes**: `Cannot read properties of undefined` | TS18048: 'state.lastBall' is possibly 'undefined' |
| `state.lastBall?.out` | Gives `undefined` | OK |
| `state.lastBall && state.lastBall.out` | `&&` stops at the missing part | OK |

**Async functions.** An async function hands back a **promise** straight away: a box that holds the value later. The return type describes the box:

```typescript
async function askPick(): Promise<number> {
  return 3; // you write a number; the caller gets a box holding 3
}
const sleep = (ms: number): Promise<void> => // Promise<void>: holds nothing
  new Promise((resolve) => setTimeout(resolve, ms));
```

| Mistake | tsc |
| --- | --- |
| `async function three(): number` | TS1064: must be the global Promise<T> type. Did you mean 'Promise<number>'? |
| `Promise<number>` but nothing returned | TS2355: must return a value |
| `const bat: number = askPick();` (no `await`) | TS2322: Type 'Promise<number>' is not assignable to type 'number' |
| `sleep(1000);` (no `await`) | **Nothing.** The result isn't used, so no type is wrong |

The last row is why you still run the code: a missing `await` on `sleep` makes a countdown print everything at once, and tsc can't see it.

## 6. Reading a tsc error

```
why.ts(1,7): error TS2322: Type 'string' is not assignable to type 'number'.
```

| Part | Meaning |
| --- | --- |
| `why.ts` | The file |
| `(1,7)` | Line 1, column 7 (both count from 1). Column 7 is where `runs` starts |
| `TS2322` | The code: useful for searching, not for memorizing |
| The sentence | What's wrong. **Read this** |

The sentences that come up most:

| Sentence contains | Means | Codes |
| --- | --- | --- |
| "implicitly has an 'any' type" | A parameter has no type | TS7006 |
| "is not assignable to" | A value of the wrong type (into a variable / into a function) | TS2322 / TS2345 |
| "is missing in type" | A required field is missing | TS2741 |
| "does not exist" | A field the type doesn't have | TS2353, TS2339 |
| "Cannot find name" | A name used before it's created or imported | TS2304 |
| "is possibly 'undefined'" | Something optional is used without checking | TS18048 |
| "is of type 'unknown'" | A caught error is used without checking | TS18046 |

## 7. Unions and narrowing

`|` means **one of these**:

```typescript
type Coin = "h" | "t"; // only these two strings
const c: Coin = "heads"; // TS2322: Type '"heads"' is not assignable to type 'Coin'.

function describeTarget(target: number | undefined): string {
  if (target === undefined) {
    return "First innings";
  }
  return `Chasing ${target + 1}`; // here target is a number
}
```

**Narrowing:** after `if (target === undefined) return`, the only thing `target` can still be is a `number`, and tsc knows it. Without the `if`, `target + 1` gives `TS18048: 'target' is possibly 'undefined'.`

Careful: `` `Chasing ${target}` `` with no `if` gives **no** error, because `undefined` is allowed in a template string. It just prints `Chasing undefined`.

## 8. A caught error is unknown

JavaScript can `throw` anything, even a plain string (`throw "oops"`). So in strict mode, the `err` in `catch (err)` has the type **`unknown`**, and tsc won't let you read `err.message` (`TS18046: 'err' is of type 'unknown'`). Check first:

```typescript
try {
  parsePick("7");
} catch (err) {
  if (err instanceof Error) {
    console.log(err.message); // narrowed: err is an Error here
  }
}
```

**Types check the kind of value, not its range.** `2.5` is a `number`, so tsc is happy for it to be a pick. Rules like "a whole number from 1 to 6" are your code's job: `Number.isInteger(n) && n >= 1 && n <= 6`.

## 9. Adding TypeScript to a project

What CrickNiro needed, in order:

```powershell
npm install --save-dev typescript@6 @types/node@24 typescript-eslint
npm pkg set "scripts.typecheck=tsc"
npm pkg set "scripts.start=node game.ts"
```

| Piece | Why |
| --- | --- |
| `typescript` | The `tsc` command itself |
| `@types/node` | Describes Node's built-ins. Without it: `TS2688: Cannot find type definition file for 'node'` |
| `typescript-eslint` | Lets ESLint read `.ts` files. Add `...tseslint.configs.recommended` after `js.configs.recommended` |
| `tsconfig.json` | The settings (concept 2). An empty file doesn't work |
| `npm run typecheck` | Runs `tsc` with the project's tsconfig |

Two things to know about where tsc looks:

- `npm run typecheck` only exists in the project whose `package.json` has it. Each `package.json` has its own scripts.
- tsc searches **upward** for a `tsconfig.json`. This repo sits inside CrickNiro's folder, so checking a single file here finds CrickNiro's config and stops with `TS5112`. Add `--ignoreConfig`: `npx tsc --ignoreConfig --noEmit day-05/basics.ts`. TypeScript 6 turns strict mode on by default, so the checks are still strict.
