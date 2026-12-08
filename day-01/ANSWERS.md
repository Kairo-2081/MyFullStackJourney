# Day 1 answers

Answers to [QUESTIONS.md](QUESTIONS.md). Try each question yourself before opening its answer.

## random-pick.js

<details><summary>Q1. Ranges</summary>

| Line | Range |
| --- | --- |
| `Math.random() * 6` | 0 to 5.999…, decimals |
| `Math.floor(Math.random() * 6)` | 0, 1, 2, 3, 4 or 5 |
| `Math.floor(Math.random() * 6) + 1` | 1, 2, 3, 4, 5 or 6 |

</details>

<details><summary>Q2. Always returns 1</summary>

`Math.random()` is always below 1, so `Math.floor(Math.random())` is always `0`. Then `0 * 6 + 1` is `1`. The multiplication has to happen **inside** `Math.floor(...)`.

</details>

<details><summary>Q3. randomBetween(min, max)</summary>

```javascript
function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
```

`max - min + 1` is how many possible values there are (6 for 1 to 6), and `+ min` shifts the start from 0 to `min`.

</details>

<details><summary>Q4. isOut(3, 3) and isOut(3, "3")</summary>

`true` and `false`. `===` compares type as well as value, and `3` (a number) is not `"3"` (a string). Everything a player types arrives as a string, so it must be converted with `Number(...)` before comparing. With `==`, `isOut(3, "3")` would be `true`, which hides that missing conversion.

</details>

<details><summary>Q5. Proving the range</summary>

Call it many times and track the smallest and largest result:

```javascript
let min = Infinity;
let max = -Infinity;
for (let i = 0; i < 100000; i++) {
  const n = randomPick();
  if (n < min) min = n;
  if (n > max) max = n;
}
console.log(`min ${min}, max ${max}`);   // expect: min 1, max 6
```

100,000 calls make it practically certain every value shows up. On day 4 this becomes an automatic test.

</details>
