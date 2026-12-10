<div align="center">

# My Full-Stack Journey

**Learn it small. Then build it for real.**

Exercises, theory and self-checking code from learning full-stack web
development from zero in 20 days, by building one real project:
[CrickNiro](https://github.com/Kairo-2081/CrickNiro), a hand-cricket game.

![Day](https://img.shields.io/badge/day-5%20of%2020-blue)
![Node.js](https://img.shields.io/badge/Node.js-22.18%2B-5fa04e?logo=nodedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES%20modules-f7df1e?logo=javascript&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript&logoColor=white)
![Tests](https://img.shields.io/badge/tests-Vitest-6e9f18?logo=vitest&logoColor=white)
![Self-checks](https://img.shields.io/badge/self--checks-171%20passing-brightgreen)

[CrickNiro, the game](https://github.com/Kairo-2081/CrickNiro) ·
[Lessons](#lessons) ·
[How to learn from this repo](#how-to-learn-from-this-repo) ·
[Get started](#get-started)

</div>

<div align="center">

[At a glance](#at-a-glance) · [The plan](#the-plan) · [How a day works](#how-a-day-works) ·
[Lessons](#lessons) · [Inside a day folder](#inside-a-day-folder) ·
[How to learn](#how-to-learn-from-this-repo) · [Get started](#get-started) ·
[Status](#project-status-and-next-steps)

</div>

CrickNiro holds the finished game. This repo holds everything that comes before
it: the small programs written to understand one concept before using it in the
game, the theory behind each day, questions to test yourself, and the real
mistakes made along the way. If you are starting from zero too, every day folder
works as a small course on its own.

## At a glance

| | |
| --- | --- |
| **One project, from zero** | Every concept is learned here first, then used in [CrickNiro](https://github.com/Kairo-2081/CrickNiro) the same day. |
| **Where it stands** | Day 5 of 20: JavaScript, async code, testing, tooling and the TypeScript lessons are done. CrickNiro is halfway through its TypeScript conversion. |
| **22 lessons** | Each one is a short runnable file that teaches a single concept, with its name in the header. |
| **42 concepts** | Explained in each day's `CONCEPTS.md`, with tables and examples instead of long prose. |
| **171 self-checks** | Every day has a `concepts.js` (Day 5: `concepts.ts`) that proves its theory true when you run it. All pass. |
| **91 questions** | Most with a snippet to try, each answered in a folded section you open only when ready. |
| **Real mistakes** | Bugs actually written while learning, kept as "Mistakes I made" so you can skip them. |

## The plan

20 days at about 8 hours a day, from JavaScript basics to a production launch
in December 2026.

| Phase | Days | Topics | Status |
| --- | --- | --- | --- |
| 1. Foundations | 1–5 | JavaScript, async/await, testing, TypeScript | Days 1–4 done, Day 5 in progress |
| 2. The browser and React | 6–10 | How the web works, HTML/CSS, React, Tailwind | Next |
| 3. Backend | 11–13 | Express, PostgreSQL, authentication | |
| 4. Real-time | 14–16 | WebSockets, live 1v1 multiplayer | |
| 5. Production | 17–21 | End-to-end tests, CI/CD, security, Docker, monitoring, launch | |

## How a day works

Each day runs the same loop. A concept is learned in a small file here, then
put to work in the game.

```mermaid
flowchart LR
    A[Read the theory<br/>CONCEPTS.md] --> B[Run the proof<br/>concepts.js]
    B --> C[Write a lesson<br/>one concept, one file]
    C --> D[Answer questions<br/>QUESTIONS.md]
    D --> E[Check answers<br/>ANSWERS.md]
    E --> F[Use it in<br/>CrickNiro]
    F -. mistakes found .-> G[Mistakes I made]
    G -.-> D
```

## Lessons

| Day | Topic | Theory | Lessons | Practice | Self-checks |
| --- | --- | --- | --- | --- | --- |
| 1 | JavaScript basics: variables, types, comparison, functions, random numbers | [concepts](day-01/CONCEPTS.md) · [run](day-01/concepts.js) | [`random-pick.js`](day-01/random-pick.js) | [questions](day-01/QUESTIONS.md) · [answers](day-01/ANSWERS.md) | 29 |
| 2 | Arrow functions, immutability and spread, ES modules | [concepts](day-02/CONCEPTS.md) · [run](day-02/concepts.js) | [`arrow-functions.js`](day-02/arrow-functions.js), [`immutability.js`](day-02/immutability.js), [`modules/`](day-02/modules) | [questions](day-02/QUESTIONS.md) · [answers](day-02/ANSWERS.md) | 22 |
| 3 | Event loop, setTimeout, promises and await, terminal input | [concepts](day-03/CONCEPTS.md) · [run](day-03/concepts.js) | [`event-order.js`](day-03/event-order.js), [`set-timeout.js`](day-03/set-timeout.js), [`sleep-promise.js`](day-03/sleep-promise.js), [`countdown.js`](day-03/countdown.js), [`ask-name.js`](day-03/ask-name.js), [`name.js`](day-03/name.js) | [questions](day-03/QUESTIONS.md) · [answers](day-03/ANSWERS.md) | 24 |
| 4 | Unit tests with Vitest, Promise.race, time limits with AbortSignal, npm, ESLint, Prettier, merge conflicts | [concepts](day-04/CONCEPTS.md) · [run](day-04/concepts.js) | [`math.js`](day-04/math.js) + [`math.test.js`](day-04/math.test.js), [`race.js`](day-04/race.js), [`timeout.js`](day-04/timeout.js) | [questions](day-04/QUESTIONS.md) · [answers](day-04/ANSWERS.md) | 43 |
| 5 | TypeScript: node vs tsc, `import type`, basic and object types, optional fields, async types, reading errors, unions, `unknown` errors | [concepts](day-05/CONCEPTS.md) · [run](day-05/concepts.ts) | [`why.ts`](day-05/why.ts), [`modules/`](day-05/modules), [`basics.ts`](day-05/basics.ts), [`shapes.ts`](day-05/shapes.ts), [`async.ts`](day-05/async.ts), [`error.ts`](day-05/error.ts), [`unions.ts`](day-05/unions.ts), [`errors.ts`](day-05/errors.ts) | [questions](day-05/QUESTIONS.md) · [answers](day-05/ANSWERS.md) | 53 |

### What each day added to the game

| Day | In this repo | In CrickNiro |
| --- | --- | --- |
| 1 | Random numbers, `===`, functions | `randomPick` and `isOut`: the rules of a single ball |
| 2 | Immutability, modules | `rules.js`: pure functions that build each new game state |
| 3 | Promises, `await`, terminal input | A full match against the computer, with a toss |
| 4 | Vitest, `Promise.race`, `AbortSignal` | 50 unit tests for the rules, and a 15-second auto-pick timer |
| 5 | Types, `import type`, unions, `unknown` errors | `rules.ts` and its tests in TypeScript, with `npm run typecheck` (input and game next) |

## Inside a day folder

```
day-04/
  CONCEPTS.md      ← the theory for the day: start here
  concepts.js      ← every concept as code that checks itself
  math.js          ← a lesson: one concept, runnable code
  math.test.js
  race.js
  timeout.js
  QUESTIONS.md     ← questions on every lesson, plus "Mistakes I made"
  ANSWERS.md       ← answers, folded until you open them
```

| File | What it is | When to open it |
| --- | --- | --- |
| `CONCEPTS.md` | The day's theory: one section per concept, with a summary table at the top | First |
| `concepts.js` | Each statement from `CONCEPTS.md` as a check that prints ✓ or ✗ | Right after the theory |
| Lesson files | One concept each; the header names it and says how to run it | One at a time |
| `QUESTIONS.md` | Questions per lesson, most with a snippet to try | After each lesson |
| `ANSWERS.md` | Every answer in a folded section | Only after writing your own answer |

## How to learn from this repo

1. **Read the day's `CONCEPTS.md`,** then run `concepts.js`: every ✓ is a statement from the theory proven true. Change a value and watch one turn into ✗.
2. **Read a lesson.** Its header names the concept it teaches.
3. **Predict, then run.** Guess what the code prints, then run it and compare.
4. **Answer that lesson's questions** in the day's `QUESTIONS.md`. Most have a snippet to try. Write your answer down first.
5. **Check** in the day's `ANSWERS.md`. Each answer is folded, so you only see the one you open.
6. **Read "Mistakes I made"** in `QUESTIONS.md`. They are real bugs written while learning, and common ones for beginners.

## Get started

### Requirements

- [Node.js](https://nodejs.org) 22.18 or later (Day 5 runs `.ts` files directly)
- Git

### Install

```powershell
git clone https://github.com/Kairo-2081/MyFullStackJourney.git
cd MyFullStackJourney
npm install
```

`npm install` is only needed for the Day 4 tests, the Day 5 self-check (it uses
the TypeScript checker) and the formatter. Every other lesson runs with Node alone.

### Run a lesson

From the repo's top folder:

```powershell
node day-03/event-order.js
```

Any lesson runs the same way: `node day-XX/<file>.js`, or `.ts` for Day 5.

### Run a day's self-checks

```powershell
node day-04/concepts.js
```

The last line reads `43 passed, 0 failed`.

### Useful commands

| Command | What it does |
| --- | --- |
| `node day-XX/<file>.js` | Run one lesson |
| `node day-XX/concepts.js` | Prove a day's theory with self-checks (`concepts.ts` for Day 5) |
| `npx tsc --ignoreConfig --noEmit day-05/<file>.ts` | Type-check one Day 5 file |
| `npm test` | Run every Vitest test in the repo |
| `npm run format` | Format the code with Prettier (markdown is left alone) |

## Project layout

```
MyFullStackJourney/
  day-01/              JavaScript basics
  day-02/              Arrow functions, immutability, modules
    modules/           A two-file ES module example
  day-03/              Async code and terminal input
  day-04/              Tests, timers and tooling
  day-05/              TypeScript
    modules/           Importing a type from another file
  package.json         Scripts and dev tools (Vitest, Prettier, ESLint)
  .prettierignore      Keeps hand-formatted markdown untouched
```

## Project status and next steps

- **Day 5:** finish converting CrickNiro to TypeScript (`input.ts` and `game.ts`), then merge Phase 1.
- **Days 6 to 10:** each day gets a folder here before its work reaches the game: browser basics, HTML and CSS, then React.
- **Linting:** `npm run lint` needs an `eslint.config.js` in this repo. The Day 1 and Day 4 self-checks use `==` on purpose to show why it's banned, so the config will need to allow that.
