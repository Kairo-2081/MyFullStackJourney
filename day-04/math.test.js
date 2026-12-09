// ─────────────────────────────────────────────
// Day 4 · Unit tests with Vitest
// Concept: a test calls a function with a known input
// and checks the result with expect(...). Vitest finds
// every file ending in .test.js and runs it.
// Run: npm test
// ─────────────────────────────────────────────

import { describe, test, expect } from "vitest";
import { isEven, add } from "./math.js";

describe("mathCheck", () => {
  test("add 2 and 3", () => {
    const result = add(2, 3);
    expect(result).toBe(5);
  });

  test("4 is even", () => {
    const checkEven = isEven(4);
    expect(checkEven).toBe(true);
  });

  test("7 is odd", () => {
    const checkEven = isEven(7);
    expect(checkEven).toBe(false);
  });
});

// ── Questions for this lesson: day-04/QUESTIONS.md ──
