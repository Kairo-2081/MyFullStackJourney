// ─────────────────────────────────────────────
// Day 5 · Exporting a type
// Concept: a type is exported like a value, but it only
// exists for tsc. When Node removes the types, this
// export disappears. main.ts imports from here.
// Run:   node day-05/modules/main.ts
// ─────────────────────────────────────────────

export type Innings = { runs: number };
export const newInnings = (): Innings => ({ runs: 0 });
