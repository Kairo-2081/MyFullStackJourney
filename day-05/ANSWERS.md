# Day 5 answers

Answers to [QUESTIONS.md](QUESTIONS.md). Try each question yourself before opening its answer. Every error message here was copied from a real run of tsc 6.

## why.ts

<details><summary>Q1. Predict both</summary>

1. Node prints **`seven1`**. It removes `: number` and runs `const runs = "seven"`. In JavaScript, `+` with a string **joins text**, so `"seven" + 1` becomes `"seven1"`. No error.
2. tsc reports:

```
why.ts(1,7): error TS2322: Type 'string' is not assignable to type 'number'.
```

Node never warns you. tsc catches it without running anything.

</details>

<details><summary>Q2. A wrong argument</summary>

Yes, Node runs it and prints **8**. The types are removed, and `"4" * 2` turns the text into a number, because `*` only works on numbers. Compare `+`, which joins text.

tsc reports `TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.` It points at the `"4"`.

The program happened to work this time, but only by luck. With `+` instead of `*` it would have given `"44"`.

</details>

<details><summary>Q3. Reading the place</summary>

**Line 1, column 7.** The column counts characters from the left, starting at 1. In `const runs: number = "seven";`, column 7 is where `runs` starts, the name whose type is wrong.

</details>

## modules/main.ts

<details><summary>Q1. Why .ts?</summary>

Node opens **exactly the file you name**. There is no `rules.js` in this folder, only `rules.ts`, so `"./rules.js"` would fail with "Cannot find module". The Day 2 modules were `.js` files, so their imports ended in `.js`.

tsc needs the `--allowImportingTsExtensions` setting to accept a `.ts` ending (it's in CrickNiro's tsconfig.json).

</details>

<details><summary>Q2. Remove the word type</summary>

**node:**

```
SyntaxError: The requested module './rules.ts' does not provide an export named 'Innings'
```

Node removed `export type Innings` from rules.ts, because it's a type. Then main.ts asks for `Innings` at runtime, and it isn't there anymore.

**tsc:**

```
error TS1484: 'Innings' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
```

Both catch the problem, but only tsc names the fix: `import type`. With `import type`, Node deletes the whole import line, and nothing is asked for at runtime.

</details>

<details><summary>Q3. Wrong folder</summary>

The file is `day-05/modules/main.ts`. The command is missing the `modules/` folder. `MODULE_NOT_FOUND` just means "there is no file at that path". Node doesn't search for it.

</details>

## basics.ts

<details><summary>Q1. Which one complains?</summary>

```
basics.ts:18:19 - error TS7006: Parameter 'bat' implicitly has an 'any' type.
basics.ts:18:24 - error TS7006: Parameter 'bowl' implicitly has an 'any' type.
```

- **Parameters:** tsc can't know what callers will pass in, so without a type it would fall back to `any` ("no checking at all"). Strict mode forbids that silent fallback.
- **Return types:** tsc reads the body. `Math.floor(...) + 1` is clearly a number, so it works out `: number` itself.

Rule: **always type parameters.** Return types are optional, but writing one makes tsc check that you return what you promised.

</details>

<details><summary>Q2. Capital N</summary>

`new Number(3) === new Number(3)` prints **`false`**.

- `number` (lowercase) is the plain value: 3, 7, 6.
- `Number` (capital) is JavaScript's **wrapper object**, the thing `new Number(3)` makes. Objects compare by identity, not by value, so two wrapped 3s are not equal.

Always use lowercase `number`, `string` and `boolean`. CrickNiro's lint catches this with `no-wrapper-object-types`.

</details>

<details><summary>Q3. Typed, but called wrong</summary>

```
error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
```

It's the same mistake as TS2322, a value of the wrong type, but in a different place:

- **TS2322**: putting a value **into a variable** (or returning it).
- **TS2345**: passing a value **into a function**.

</details>

## shapes.ts

<details><summary>Q1. Four codes</summary>

| Line | Code | Message |
| --- | --- | --- |
| `a` | TS2741 | Property 'balls' is missing in type '{ runs: number; wickets: number; }' but required in type 'Innings'. |
| `b` | TS2322 | Type 'string' is not assignable to type 'number'. |
| `c` | TS2353 | Object literal may only specify known properties, and 'name' does not exist in type 'Innings'. |
| `d.target` | TS2339 | Property 'target' does not exist on type 'Innings'. |

Missing field, wrong type, extra field when **creating** the object, unknown field when **reading** it.

</details>

<details><summary>Q2. Two mistakes in one object</summary>

**One:** only TS2322 for `runs`. tsc stops checking that object at the first problem, so the extra `name` field isn't reported until you fix `runs`.

When you test errors, put **one mistake per line**, just as each unit test checks one thing.

</details>

<details><summary>Q3. Remove the ?</summary>

`newInnings` breaks:

```
error TS2741: Property 'lastBall' is missing in type '{ runs: number; wickets: number; balls: number; }' but required in type 'Innings'.
```

A new innings has no last ball yet. The `?` is what makes that legal.

</details>

<details><summary>Q4. Reading an optional field</summary>

```
error TS18048: 's.lastBall' is possibly 'undefined'.
```

Run it anyway and it crashes: `TypeError: Cannot read properties of undefined (reading 'out')`.

The fix is `s.lastBall?.out`. `?.` means "if it's there, read `out`; if not, give `undefined`", and an `if` treats `undefined` as false. The longer version `s.lastBall && s.lastBall.out` does the same: `&&` stops at the missing `lastBall` and never reads `.out`.

CrickNiro's `game.js` has `if (state.lastBall.out)`, which needs this fix when it becomes `game.ts`.

</details>

## async.ts

<details><summary>Q1. Remove one await</summary>

It prints 3, 2, 1 **all at once** and finishes in about 2 ms. Without `await`, the loop starts three timers and moves on without waiting for any of them.

**tsc says nothing.** `sleepOne` returns `Promise<void>`, and nobody uses the result, so no type is wrong. Types catch a lot, but not every missing `await`, so always run the code as well.

</details>

<details><summary>Q2. A promise of what?</summary>

```
error TS2355: A function whose declared type is neither 'undefined', 'void', nor 'any' must return a value.
```

`Promise<number>` promises the caller a number. The body never returns one, so the promise would hold nothing.

</details>

<details><summary>Q3. Forgetting the box</summary>

```
error TS1064: The return type of an async function or method must be the global Promise<T> type. Did you mean to write 'Promise<number>'?
```

The caller of an async function gets the promise (the box) straight away, not the 3, so the type has to describe the box: `Promise<number>`.

</details>

<details><summary>Q4. Forgetting await at the call</summary>

```
error TS2322: Type 'Promise<number>' is not assignable to type 'number'.
```

In plain JavaScript there's no error at all, just wrong values:

| Expression | Value |
| --- | --- |
| `bat` | `Promise { 3 }` |
| `bat === 3` | `false` |
| `bat + 1` | `"[object Promise]1"` |

In CrickNiro the batter would never be out, and the score would turn into text. `await askPick()` opens the box.

</details>

## error.ts

<details><summary>Q1. Predict the codes</summary>

| Line | Problem | Code |
| --- | --- | --- |
| `a` | `balls` is missing | TS2741 |
| `b` | `overs` is an extra field | TS2353 |
| `c` | parameter `x` has no type | TS7006 |
| `d` | string put into a number | TS2322 |

3 out of 4 is a good score. The messages matter more than the numbers.

</details>

<details><summary>Q2. Same mistake, two codes</summary>

Both mean "a value of the wrong type". The difference is where it goes:

- **TS2322**: into a variable, or as a return value: `const d: number = "6";`
- **TS2345**: into a function as an argument: `double("4")`

</details>

## unions.ts

<details><summary>Q1. Not one of the options</summary>

```
error TS2322: Type '"heads"' is not assignable to type 'Coin'.
```

A union of exact strings is just a stricter type: only `"h"` and `"t"` fit. The code is the same TS2322 as putting text into a number.

</details>

<details><summary>Q2. Remove the if</summary>

With `${target}`, there's **no error**, and it prints **`Chasing undefined`**. Putting `undefined` inside a template string is legal, so tsc lets it through.

With `${target + 1}`, tsc reports:

```
error TS18048: 'target' is possibly 'undefined'.
```

Maths on `undefined` isn't allowed. So the `if` is what makes the output right, not just what keeps tsc quiet.

</details>

<details><summary>Q3. After the check</summary>

**`number`.** `target` was `number | undefined`. If it were `undefined`, the function would already have returned, so on the next line only `number` is left. This is called **narrowing**, and it's why `target + 1` is allowed there.

</details>

## errors.ts

<details><summary>Q1. Half a pick</summary>

It returns **2.5**. `2.5 >= 1 && 2.5 <= 6` is true.

tsc can't catch it, because 2.5 *is* a `number`. **Types check the kind of value, not its range.** Range checks are the job of your `if`. `Number.isInteger(2.5)` is `false`, which rejects it.

</details>

<details><summary>Q2. Skip the check</summary>

```
error TS18046: 'err' is of type 'unknown'.
```

tsc won't let you read `.message` from something it knows nothing about. After `if (err instanceof Error)`, it knows `err` is an `Error` (narrowing again), and `err.message` is allowed.

</details>

<details><summary>Q3. Why unknown?</summary>

It prints **`false string`**. JavaScript lets you throw anything: a string, a number, an object. Only real `Error` objects have `.message`. Because the `catch` can't know what it will get, TypeScript calls it `unknown` and makes you check first.

</details>

<details><summary>Q4. Strange inputs</summary>

| Input | `Number(input)` | Result |
| --- | --- | --- |
| `"abc"` | `NaN` | `Not a pick`: every comparison with `NaN` is false |
| `""` | `0` | `Not a pick`: 0 is below 1 |
| `" 3 "` | `3` | **3**: `Number` ignores spaces around the digits |

The last one is fine for a game (a stray space shouldn't cost you a ball), but it's a reminder to test odd inputs instead of assuming.

</details>

## Project setup

<details><summary>Q1. Missing script</summary>

`typecheck` is saved in **CrickNiro's** `package.json`. Every `package.json` is its own world, with its own scripts (Day 4, concept 1). The Learning folder has its own `package.json`, with only `test`, `format` and `lint`. Here, check one file at a time with `npx tsc --ignoreConfig --noEmit day-05/<file>.ts`.

</details>

<details><summary>Q2. TS5112</summary>

When you run tsc without saying which config to use, it searches **upward** from the current folder for a `tsconfig.json`. The Learning folder sits inside CrickNiro, so tsc finds CrickNiro's config. TypeScript 6 refuses to mix a found config with a file named on the command line.

`--ignoreConfig` tells it to forget the found config and check only the file you named. TypeScript 6 turns `strict` on by default, so you don't need `--strict` for errors like TS7006.

</details>

<details><summary>Q3. TS2688</summary>

The **`@types/node`** package. `"types": ["node"]` tells tsc to load the description of Node's built-ins (`process`, `readline` and so on), and that description lives in `@types/node`. Install the version that matches your Node:

```powershell
npm install --save-dev typescript@6 @types/node@24
```

Install `typescript` itself too, so the version is written into `package.json` and every fresh `npm install` gets it.

</details>
