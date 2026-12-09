# My Full-Stack Journey

Exercises, experiments and notes from learning full-stack web development from zero, by building one real project: **[CrickNiro](https://github.com/Kairo-2081/CrickNiro)**, a hand-cricket game for the browser.

CrickNiro holds the finished code. This repo holds everything that comes before it: the small programs I write to understand a concept before using it in the game.

## The plan

20 days, about 8 hours a day, from JavaScript basics to a production launch (December 2026).

| Phase | Days | Topics |
| --- | --- | --- |
| 1. Foundations | 1–5 | JavaScript, async/await, testing, TypeScript |
| 2. The browser and React | 6–10 | How the web works, HTML/CSS, React, Tailwind |
| 3. Backend | 11–13 | Express, PostgreSQL, authentication |
| 4. Real-time | 14–16 | WebSockets, live 1v1 multiplayer |
| 5. Production | 17–21 | End-to-end tests, CI/CD, security, Docker, monitoring, launch |

## How to learn from this repo

If you are starting out too, each day folder is a small course:

```
day-03/
  CONCEPTS.md         ← the theory for the day, start here
  concepts.js         ← every concept as code that checks itself
  event-order.js      ← a lesson: one concept, runnable code
  set-timeout.js
  ...
  QUESTIONS.md        ← questions on every lesson of the day
  ANSWERS.md          ← answers, folded until you open them
```

1. **Read the day's `CONCEPTS.md`,** then run `concepts.js`: every ✓ is a statement from the theory proven true. Change a value and watch one turn into ✗.
2. **Read a lesson.** Its header names the concept it teaches.
3. **Predict, then run.** Guess what the code prints, then run it and compare.
4. **Answer that lesson's questions** in the day's `QUESTIONS.md`. Most have a snippet to try. Write your answer down first.
5. **Check** in the day's `ANSWERS.md`. Each answer is folded, so you only see the one you open.
6. **Read "Mistakes I made"** in `QUESTIONS.md`. They are real bugs I wrote, and common ones for beginners.

## Lessons

| Day | Topic | Theory | Lessons | Practice |
| --- | --- | --- | --- | --- |
| 1 | JavaScript basics: variables, types, comparison, functions, random numbers | [concepts](day-01/CONCEPTS.md) · [run](day-01/concepts.js) | [`random-pick.js`](day-01/random-pick.js) | [questions](day-01/QUESTIONS.md) · [answers](day-01/ANSWERS.md) |
| 2 | Arrow functions, immutability and spread, ES modules | [concepts](day-02/CONCEPTS.md) · [run](day-02/concepts.js) | [`arrow-functions.js`](day-02/arrow-functions.js), [`immutability.js`](day-02/immutability.js), [`modules/`](day-02/modules) | [questions](day-02/QUESTIONS.md) · [answers](day-02/ANSWERS.md) |
| 3 | Event loop, setTimeout, promises and await, terminal input | [concepts](day-03/CONCEPTS.md) · [run](day-03/concepts.js) | [`event-order.js`](day-03/event-order.js), [`set-timeout.js`](day-03/set-timeout.js), [`sleep-promise.js`](day-03/sleep-promise.js), [`countdown.js`](day-03/countdown.js), [`ask-name.js`](day-03/ask-name.js), [`name.js`](day-03/name.js) | [questions](day-03/QUESTIONS.md) · [answers](day-03/ANSWERS.md) |
| 4 | Unit tests with Vitest, Promise.race, time limits with AbortSignal, npm, ESLint, Prettier, merge conflicts | [concepts](day-04/CONCEPTS.md) · [run](day-04/concepts.js) | [`math.js`](day-04/math.js) + [`math.test.js`](day-04/math.test.js), [`race.js`](day-04/race.js), [`timeout.js`](day-04/timeout.js) | [questions](day-04/QUESTIONS.md) · [answers](day-04/ANSWERS.md) |

## Running a lesson

Requires [Node.js](https://nodejs.org) 20 or later.

```powershell
git clone https://github.com/Kairo-2081/MyFullStackJourney.git
cd MyFullStackJourney
node day-03/event-order.js
```

Run any lesson the same way: `node day-XX/<file>.js` from the repo's top folder.

From Day 4 on, some lessons are tests. Install the tools once, then run every test in the repo:

```powershell
npm install
npm test
```
