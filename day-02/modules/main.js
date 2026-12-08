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

// ── Questions for this lesson: day-02/QUESTIONS.md ──
