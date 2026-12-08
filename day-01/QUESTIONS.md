# Day 1 questions

Work through these after reading and running the lesson. Write your answer down **before** checking [ANSWERS.md](ANSWERS.md).

| Lesson | Concept | Questions |
| --- | --- | --- |
| [random-pick.js](#random-pickjs) | Random numbers, true/false functions | 5 |

---

## random-pick.js

> **Concept:** `Math.random()` gives a decimal from 0 up to (not including) 1. Scale it, round it down, shift it. A comparison is already `true` or `false`, so a function can return it directly.
>
> **Run:** `node day-01/random-pick.js`

### Q1. What range does each line give?

```javascript
Math.random() * 6
Math.floor(Math.random() * 6)
Math.floor(Math.random() * 6) + 1
```

### Q2. What does this always return, and why?

It looks almost the same as `randomPick`:

```javascript
return Math.floor(Math.random()) * 6 + 1;
```

### Q3. Write `randomBetween(min, max)`

It returns a whole number from `min` to `max`, both included. `randomBetween(1, 6)` should behave exactly like `randomPick()`.

```javascript
function randomBetween(min, max) {
  // your code
}
```

### Q4. What do these return?

```javascript
isOut(3, 3)
isOut(3, "3")
```

Why does the second one matter once players start typing their picks?

### Q5. Prove it

How can you **prove** `randomPick()` never returns `0` or `7`, instead of running it a few times and hoping?

### Mistakes I made

1. Generated 1 to 10 and threw away numbers `>= 8` in a loop. That still allowed `7`. Scaling with `* 6` is simpler and can't be wrong.
2. Wrote `Math.floor(Math.random()) * 6 + 1`. See Q2.
