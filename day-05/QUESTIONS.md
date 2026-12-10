# Day 5 questions

Work through these after reading and running each lesson. Write your answer down **before** checking [ANSWERS.md](ANSWERS.md).

To check a single file with tsc from the repo's top folder:

```powershell
npx tsc --ignoreConfig --noEmit day-05/<file>.ts
```

| Lesson | Concept | Questions |
| --- | --- | --- |
| [why.ts](#whyts) | Node runs, tsc checks | 3 |
| [modules/main.ts](#modulesmaints) | `import type` and the `.ts` extension | 3 |
| [basics.ts](#basicsts) | Basic types | 3 |
| [shapes.ts](#shapests) | Object types | 4 |
| [async.ts](#asyncts) | Typing async functions | 4 |
| [error.ts](#errorts) | Reading tsc errors | 2 |
| [unions.ts](#unionsts) | Unions and narrowing | 3 |
| [errors.ts](#errorsts) | A safe catch | 4 |
| [Project setup](#project-setup) | Adding TypeScript to a project | 3 |

---

## why.ts

> **Concept:** Node removes the types and runs what is left. It never checks them. tsc checks the types and runs nothing.
>
> **Run:** `node day-05/why.ts`, then check it with tsc

### Q1. Predict both

```typescript
const runs: number = "seven";
console.log(runs + 1);
```

1. What does `node` print?
2. What does tsc say?

### Q2. A wrong argument

```typescript
function double(n: number) {
  return n * 2;
}
console.log(double("4"));
```

Does Node run this? If it does, what does it print? Which error code does tsc give?

### Q3. Reading the place

An error starts with `why.ts(1,7)` or `why.ts:1:7`. What do the `1` and the `7` mean?

### Mistakes I made

1. Wrote in my notes that types are "passed to TypeScript" before Node runs the file. Nothing is passed anywhere: Node removes the types itself, and tsc isn't involved when you run `node`.

---

## modules/main.ts

> **Concept:** Node opens exactly the file you name, so imports end in `.ts`. A type is imported with `import type`, so Node can delete the whole line.
>
> **Run:** `node day-05/modules/main.ts`

### Q1. Why `.ts`?

Why does main.ts import from `"./rules.ts"` and not `"./rules.js"`, the way the Day 2 modules did?

### Q2. Remove the word `type`

Change the first import to `import { Innings } from "./rules.ts";`. What does `node` say? What does tsc say? Which of the two tells you how to fix it?

### Q3. Wrong folder

From the repo's top folder you run `node day-05/main.ts` and get `Error: Cannot find module`. What's wrong?

### Mistakes I made

1. Ran `node day-05/main.ts`. The file is in `day-05/modules/`, and Node opens exactly the path you give it.

---

## basics.ts

> **Concept:** write a type on every parameter. tsc works out return types by itself, but writing them makes it check you return what you promised. Types are lowercase.
>
> **Run:** `node day-05/basics.ts`

### Q1. Which one complains?

Remove every type from `randomPickOne` and `isOutOne` and run tsc. It reports `isOutOne`'s parameters but says nothing about `randomPickOne`, which lost its return type. Why the difference?

### Q2. Capital N

```typescript
function isOut(bat: Number, bowl: Number) {
  return bat === bowl;
}
```

tsc accepts this. Why is it still wrong? What does `new Number(3) === new Number(3)` print?

### Q3. Typed, but called wrong

With the types in place, what does tsc say about `isOutOne(3, "3")`? How is that code different from TS2322?

### Mistakes I made

1. Wrote `Number` instead of `number` on every type. tsc let it through; ESLint with typescript-eslint reported `Prefer using the primitive number as a type name` on all five.
2. Added types to new copies called `randomPickOne` and `isOutOne`, but the "Try it" lines still called the old untyped `randomPick` and `isOut`. The typed versions were never used, so nothing was being tested.

---

## shapes.ts

> **Concept:** a type describes the shape of an object. tsc rejects a missing field, an extra field or a field of the wrong type. A `?` marks a field that may be missing.
>
> **Run:** `node day-05/shapes.ts`

### Q1. Four codes

Predict the error code for each line, then check:

```typescript
const a: Innings = { runs: 0, wickets: 0 };
const b: Innings = { runs: "0", wickets: 0, balls: 0 };
const c: Innings = { runs: 0, wickets: 0, balls: 0, name: "Kairo" };
const d: Innings = newInnings();
d.target;
```

### Q2. Two mistakes in one object

```typescript
const e: Innings = { runs: "0", wickets: 0, balls: 0, name: "Kairo" };
```

This object has a wrong type **and** an extra field. How many errors does tsc report?

### Q3. Remove the `?`

Change `lastBall?: Ball` to `lastBall: Ball`. Which line breaks, and with which code?

### Q4. Reading an optional field

```typescript
const s: Innings = newInnings();
if (s.lastBall.out) {
  console.log("out");
}
```

What does tsc say? What happens if you run it anyway? Give a one-character fix.

### Mistakes I made

1. Put two mistakes in one test line (`runs: "0"` and `name: "Kairo"`). tsc only reported the first, so the extra-field error never showed. See Q2.
2. Wrote `state.target;` without creating `state` first, and got TS2304 "Cannot find name 'state'" instead of the TS2339 the test was meant to show.

---

## async.ts

> **Concept:** an async function hands back a promise straight away, so its return type is `Promise<T>`, where `T` is what the promise holds. `Promise<void>` holds nothing.
>
> **Run:** `node day-05/async.ts`

### Q1. Remove one `await`

Delete the `await` in front of `sleepOne(1000)`. What does the countdown do now? Does tsc complain?

### Q2. A promise of what?

Change `countdown`'s return type to `Promise<number>` without changing the body. What does tsc say, and why?

### Q3. Forgetting the box

```typescript
async function three(): number {
  return 3;
}
```

What does tsc say about this return type?

### Q4. Forgetting `await` at the call

```typescript
async function askPick(): Promise<number> {
  return 3;
}
const bat: number = askPick();
```

What does tsc say? Without the `: number` (plain JavaScript), what would `bat`, `bat === 3` and `bat + 1` be?

### Mistakes I made

1. Called `sleepOne(1000)` without `await`. The countdown printed 3, 2, 1 at once and finished in about 2 ms, and tsc gave no error. See Q1.

---

## error.ts

> **Concept:** every tsc error has a code, a place (line and column) and a sentence. Read the sentence; the code is for searching.
>
> **Try:** copy one line out of the comment and check the file with tsc

### Q1. Predict the codes

Before copying anything out, write the code you expect for each of the four lines. Then check them one at a time.

### Q2. Same mistake, two codes

TS2322 and TS2345 both say a value "is not assignable to" a type. What is the difference between them?

### Mistakes I made

1. Wrote the reason for each line but not the code, although the practice asked for a prediction of the codes. Writing a guess first and checking it is how the common codes stick without memorizing them.

---

## unions.ts

> **Concept:** `A | B` means "one of these". An `if` that rules one out **narrows** the type: after `if (x === undefined) return`, tsc knows `x` is the other one.
>
> **Run:** `node day-05/unions.ts`

### Q1. Not one of the options

What does tsc say about `const c: Coin = "heads";`?

### Q2. Remove the `if`

```typescript
function describeTarget(target: number | undefined): string {
  return `Chasing ${target}`;
}
console.log(describeTarget(undefined));
```

Does tsc complain? What does it print? What changes if the line is `` `Chasing ${target + 1}` ``?

### Q3. After the check

In the working `describeTarget`, what is the type of `target` on the line after `if (target === undefined) { return ... }`?

---

## errors.ts

> **Concept:** anything can be thrown, so a caught error is `unknown`. Check `err instanceof Error` before reading `err.message`.
>
> **Run:** `node day-05/errors.ts`

### Q1. Half a pick

Remove `Number.isInteger(n) &&` from `parsePick`. What does `parsePick("2.5")` return now? Why can't tsc catch this?

### Q2. Skip the check

```typescript
try {
  parsePick("7");
} catch (err) {
  console.log(err.message);
}
```

What does tsc say?

### Q3. Why `unknown`?

```javascript
try {
  throw "oops";
} catch (e) {
  console.log(e instanceof Error, typeof e);
}
```

What does this print? What does it tell you about why TypeScript makes `err` `unknown`?

### Q4. Strange inputs

Predict what the working `parsePick` does with `"abc"`, `""` and `" 3 "` (with spaces), then try them.

### Mistakes I made

1. Left out `Number.isInteger(n)`, so `parsePick("2.5")` returned 2.5. A batter could have scored half a run. See Q1.
2. Called `parsePick("4")` in a `try` without printing the result. It worked, but nothing on screen showed it.

---

## Project setup

Mistakes made while adding TypeScript to CrickNiro itself.

### Q1. Missing script

In the Learning folder, `npm run typecheck` gives `Missing script: "typecheck"`, but the same command works in the CrickNiro folder. Why?

### Q2. TS5112

Inside a project that has a `tsconfig.json`, `npx tsc --noEmit day-05/basics.ts` stops with `error TS5112: tsconfig.json is present but will not be loaded if files are specified on commandline`. What's going on, and what's the fix?

### Q3. TS2688

`npm run typecheck` says `error TS2688: Cannot find type definition file for 'node'`, pointing at `"types": ["node"]` in tsconfig.json. What's missing?

### Mistakes I made

1. Created `tsconfig.json` but left it empty. tsc can't read an empty file; it needs the settings in it.
2. Added `...tseslint.configs.recommended` to `eslint.config.js` without the `import tseslint from "typescript-eslint";` line. Using a name you never imported fails straight away.
3. Installed typescript-eslint but not `typescript` and `@types/node`. tsc only ran because npm had pulled TypeScript in for typescript-eslint, and the Node types were missing completely. See Q3.
4. Used `Add-Content` to add `.vscode/` to `.gitignore`. It joined it onto the last line, giving `.env.vscode/`, so **`.env` stopped being ignored**. Later in the project `.env` holds passwords. `Set-Content` with one value per line fixed it.
5. Staged a rename (`rules.js -> rules.ts`), then committed other files. The rename went into that commit with the old JavaScript inside, and the typed `rules.ts` was left uncommitted. Check `git status` after every commit.
