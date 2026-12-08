# Day 2 questions

Work through these after reading and running each lesson. Write your answer down **before** checking [ANSWERS.md](ANSWERS.md).

| Lesson | Concept | Questions |
| --- | --- | --- |
| [arrow-functions.js](#arrow-functionsjs) | Three ways to write a function | 4 |
| [immutability.js](#immutabilityjs) | Never change an object; build a new one | 5 |
| [modules/math.js](#modulesmathjs) | Exporting from a file | 2 |
| [modules/main.js](#modulesmainjs) | Importing into a file | 4 |

---

## arrow-functions.js

> **Concept:** the same function can be written three ways. Arrow functions are shorter, and React code uses them almost everywhere.
>
> **Run:** `node day-02/arrow-functions.js`

### Q1. Rewrite as a one-line arrow function

```javascript
function double(n) {
  return n * 2;
}
```

### Q2. What does `make()` return, and why?

```javascript
const make = () => { runs: 0 };
console.log(make());
```

How do you fix it?

### Q3. Are the missing brackets allowed?

```javascript
const greet = name => `Hi ${name}`;
console.log(greet("Raian"));
```

What does it print? Is leaving out the `( )` around `name` allowed?

### Q4. Why does this crash?

```javascript
console.log(triple(3));
const triple = (n) => n * 3;
```

The classic `isOut` at the top of the lesson can be called before the line that defines it. Why can't `triple`?

---

## immutability.js

> **Concept:** never change the object you were given. Build a new one with `{ ...old, field: newValue }`. React only redraws when it gets a **new** object.
>
> **Run:** `node day-02/immutability.js`

### Q1. Before and after

After all the lesson's code runs, what are `player.level` and `after.level`?

### Q2. What does this print, and why?

```javascript
const p2 = player;
p2.level = 99;
console.log(player.level);
```

### Q3. What does this print? (Careful.)

```javascript
const s = { runs: 0, last: { bat: 4 } };
const copy = { ...s };
copy.last.bat = 6;
console.log(s.last.bat);
```

### Q4. Write `gainXp(p, amount)`

It returns a new player with `xp` increased by `amount`, without changing `p`.

### Q5. Why the outer brackets?

```javascript
const newInnings = () => ({ runs: 0, wickets: 0, balls: 0 });
```

Why are the `( )` around the object needed?

---

## modules/math.js

> **Concept:** `export` makes a function or value available to other files. Without it, everything stays private to the file.
>
> **Run:** `node day-02/modules/main.js` (this file is used by `main.js`)

### Q1. Forget `export`

Add a function `multiply(a, b)` to `math.js` **without** `export`. Then try to import it in `main.js`. What error do you get?

### Q2. Nothing happens

Running `node day-02/modules/math.js` prints nothing. Why is that not a bug?

---

## modules/main.js

> **Concept:** `import { name } from "./file.js"` brings in what another file exported. Node needs `"type": "module"` in `package.json` to allow it.
>
> **Run:** `node day-02/modules/main.js`

### Q1. Drop the extension

Change the import to `"./math"`, with no `.js`. What happens?

### Q2. Rename on import

How do you import `PI` under the name `CIRCLE`, so that `console.log(CIRCLE)` prints `3.14`?

### Q3. A typo

Change the import to `{ add, PIE }`. What error appears, and does it point at `main.js` or `math.js`?

### Q4. The wrong module type

If `package.json` said `"type": "commonjs"`, what would happen when you run this file?
