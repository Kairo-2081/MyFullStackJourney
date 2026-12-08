// ─────────────────────────────────────────────
// Day 2 · Arrow functions
// Concept: the same function can be written three ways.
// Arrow functions are shorter, and React code uses them
// almost everywhere.
// ─────────────────────────────────────────────

// 1. Classic function
function isOut(bat, bowl)
{
    return (bat===bowl);
}

// 2. Arrow function with a body: needs { } and return
const isOut2= (bat, bowl)=>{
    return bat===bowl;
}

// 3. Arrow function with one expression: no { }, no return
const isOut3=(bat,bowl) => bat===bowl;

// ── Try it ──
console.log(isOut(4, 4), isOut2(4, 2), isOut3(6, 6));   // true false true

// ── Questions (answers: day-02/ANSWERS.md) ──
//
// Q1. Rewrite this as a one-line arrow function:
//       function double(n) {
//         return n * 2;
//       }
//
// Q2. What does make() return here, and why? How do you fix it?
//       const make = () => { runs: 0 };
//       console.log(make());
//
// Q3. What does this print?
//       const greet = name => `Hi ${name}`;
//       console.log(greet("Raian"));
//     Is the missing ( ) around name allowed?
//
// Q4. This crashes. Why, when the classic version at the top
//     of this file can be called before it is defined?
//       console.log(triple(3));
//       const triple = (n) => n * 3;
