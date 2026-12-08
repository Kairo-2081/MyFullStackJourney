// ─────────────────────────────────────────────
// Day 2 · Modules (part 2 of 2): importing
// Concept: `import { name } from "./file.js"` brings in
// what another file exported. Node needs
// "type": "module" in package.json to allow this.
// Run with: node day-02/modules/main.js
// ─────────────────────────────────────────────

// main.js
import { add, PI } from "./math.js";   // the .js extension is required in Node
console.log(add(2, 3), PI);              // 5 3.14

// ── Questions (answers: day-02/ANSWERS.md) ──
//
// Q1. Change the import to "./math" (no .js). What happens?
//
// Q2. How do you import PI under a different name, CIRCLE,
//     so that console.log(CIRCLE) prints 3.14?
//
// Q3. Change the import to { add, PIE } (a typo). What error
//     appears, and does it point at main.js or math.js?
//
// Q4. If package.json said "type": "commonjs", what would
//     happen when you run this file?
