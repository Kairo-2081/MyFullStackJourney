// ─────────────────────────────────────────────
// Day 5 · Runnable concepts
// Every concept from CONCEPTS.md as code that checks itself.
// Run:   node day-05/concepts.ts   (takes about 2 seconds: it
//        starts the TypeScript checker and waits on purpose)
// Check: npx tsc --ignoreConfig --noEmit --module nodenext day-05/concepts.ts
// Each ✓ is a statement from CONCEPTS.md proven true.
//
// Most checks here are about what tsc REPORTS, so this file runs
// tsc itself on small snippets, in memory, with the same strict
// settings CrickNiro uses. tscCodes("name") gives the error codes
// tsc reported for that snippet.
// ─────────────────────────────────────────────

import ts from "typescript";

let passed = 0;
let failed = 0;
function check(label: string, actual: unknown, expected: unknown): void {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (ok) passed++;
  else failed++;
  console.log(
    `${ok ? "✓" : "✗"} ${label}  →  got ${JSON.stringify(actual)}${ok ? "" : `, expected ${JSON.stringify(expected)}`}`,
  );
}
function section(title: string): void {
  console.log(`\n── ${title} ──`);
}
const sleep = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

// ── The snippets tsc checks (each is its own file) ──
const snippets: Record<string, string> = {
  "rules.ts": `export type Innings = { runs: number };
export const newInnings = (): Innings => ({ runs: 0 });`,
  "why.ts": `const runs: number = "seven";`,
  "double.ts": `function double(n: number) { return n * 2; }
double("4");`,
  "import-type.ts": `import type { Innings } from "./rules.ts";
import { newInnings } from "./rules.ts";
const s: Innings = newInnings();`,
  "import-plain.ts": `import { Innings, newInnings } from "./rules.ts";
const s: Innings = newInnings();`,
  "untyped-param.ts": `function isOut(bat, bowl) { return bat === bowl; }`,
  "untyped-return.ts": `function randomPick() { return Math.floor(Math.random() * 6) + 1; }
const pick: number = randomPick();`,
  "wrong-arg.ts": `function isOut(bat: number, bowl: number): boolean { return bat === bowl; }
isOut(3, "3");`,
  "missing.ts": `type Innings = { runs: number; wickets: number; balls: number };
const a: Innings = { runs: 0, wickets: 0 };`,
  "wrong-type.ts": `type Innings = { runs: number; wickets: number; balls: number };
const b: Innings = { runs: "0", wickets: 0, balls: 0 };`,
  "extra.ts": `type Innings = { runs: number; wickets: number; balls: number };
const c: Innings = { runs: 0, wickets: 0, balls: 0, name: "Kairo" };`,
  "unknown-field.ts": `type Innings = { runs: number; wickets: number; balls: number };
const d: Innings = { runs: 0, wickets: 0, balls: 0 };
d.target;`,
  "two-mistakes.ts": `type Innings = { runs: number; wickets: number; balls: number };
const e: Innings = { runs: "0", wickets: 0, balls: 0, name: "Kairo" };`,
  "optional-ok.ts": `type Ball = { bat: number; bowl: number; out: boolean };
type Innings = { runs: number; lastBall?: Ball };
const s: Innings = { runs: 0 };`,
  "optional-dot.ts": `type Ball = { bat: number; bowl: number; out: boolean };
type Innings = { runs: number; lastBall?: Ball };
const s: Innings = { runs: 0 };
if (s.lastBall.out) {}`,
  "optional-chain.ts": `type Ball = { bat: number; bowl: number; out: boolean };
type Innings = { runs: number; lastBall?: Ball };
const s: Innings = { runs: 0 };
if (s.lastBall?.out) {}
if (s.lastBall && s.lastBall.out) {}`,
  "async-number.ts": `async function three(): number { return 3; }`,
  "async-ok.ts": `async function three(): Promise<number> { return 3; }
async function main() { const n: number = await three(); }`,
  "no-await.ts": `async function three(): Promise<number> { return 3; }
const n: number = three();`,
  "no-return.ts": `async function countdown(): Promise<number> { console.log(3); }`,
  "void-no-await.ts": `const sleep = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));
async function countdown() { sleep(1000); }`,
  "union-bad.ts": `type Coin = "h" | "t";
const c: Coin = "heads";`,
  "union-template.ts": `function describe(target: number | undefined): string {
  return \`Chasing \${target}\`;
}`,
  "union-plus.ts": `function describe(target: number | undefined): string {
  return \`Chasing \${target + 1}\`;
}`,
  "union-narrowed.ts": `function describe(target: number | undefined): string {
  if (target === undefined) { return "First innings"; }
  return \`Chasing \${target + 1}\`;
}`,
  "catch-unknown.ts": `try { JSON.parse("{"); } catch (err) { console.log(err.message); }`,
  "catch-safe.ts": `try { JSON.parse("{"); } catch (err) {
  if (err instanceof Error) { console.log(err.message); }
}`,
};

const options: ts.CompilerOptions = {
  strict: true,
  noEmit: true,
  target: ts.ScriptTarget.ESNext,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  allowImportingTsExtensions: true,
  verbatimModuleSyntax: true,
  moduleDetection: ts.ModuleDetectionKind.Force, // each snippet is its own file
  types: [],
};
const host = ts.createCompilerHost(options);
const realGetSourceFile = host.getSourceFile;
const realFileExists = host.fileExists;
const realReadFile = host.readFile;
// "./rules.ts" arrives as a full path, so match on the file name alone
const baseName = (name: string): string => name.split(/[\\/]/).pop() ?? name;
const isSnippet = (name: string): boolean =>
  !name.includes("node_modules") && baseName(name) in snippets;
const textOf = (name: string): string => snippets[baseName(name)];
host.getSourceFile = (name, version, ...rest) =>
  isSnippet(name)
    ? ts.createSourceFile(name, textOf(name), version)
    : realGetSourceFile(name, version, ...rest);
host.fileExists = (name) => isSnippet(name) || realFileExists(name);
host.readFile = (name) => (isSnippet(name) ? textOf(name) : realReadFile(name));
const program = ts.createProgram(Object.keys(snippets), options, host);

function diagnostics(name: string): readonly ts.Diagnostic[] {
  return ts.getPreEmitDiagnostics(program, program.getSourceFile(name));
}
function tscCodes(name: string): string[] {
  return diagnostics(name).map((d) => `TS${d.code}`);
}

section("1. Node runs, tsc checks");
const stripped = ts.transpileModule("const runs: number = 7;", {
  compilerOptions: options,
}).outputText;
check(
  "removing types leaves plain JavaScript",
  stripped.includes("const runs = 7;"),
  true,
);
check("...with no type left in it", stripped.includes(": number"), false);
const seven: string = "seven";
check('JavaScript: "seven" + 1 joins text', seven + 1, "seven1");
// any switches checking off, so this line does what Node does with the types removed
const four: any = "4";
check('JavaScript: "4" * 2 converts to a number', four * 2, 8);
check("tsc: a string put into a number", tscCodes("why.ts"), ["TS2322"]);
check("tsc: a string passed to a number parameter", tscCodes("double.ts"), [
  "TS2345",
]);

section("2. Modules and import type");
check("import type: no errors", tscCodes("import-type.ts"), []);
check("a type imported without `type`", tscCodes("import-plain.ts"), [
  "TS1484",
]);
const typeOnly = ts.transpileModule(snippets["import-type.ts"], {
  compilerOptions: options,
}).outputText;
check(
  "Node deletes an `import type` line completely",
  typeOnly.includes("import type"),
  false,
);
const plain = ts.transpileModule(snippets["import-plain.ts"], {
  compilerOptions: options,
}).outputText;
check(
  "a plain import of a type stays, and asks for it at runtime",
  plain.includes("import { Innings"),
  true,
);

section("3. Basic types");
check("a parameter with no type", tscCodes("untyped-param.ts"), [
  "TS7006",
  "TS7006",
]);
check(
  "a function with no return type: tsc works it out",
  tscCodes("untyped-return.ts"),
  [],
);
check("right types, wrong argument", tscCodes("wrong-arg.ts"), ["TS2345"]);
check("lowercase number is the plain value", typeof 3, "number");
check("capital Number makes a wrapper object", typeof Object(3), "object");
check(
  "two wrapped 3s are not equal (objects compare by identity)",
  Object(3) === Object(3),
  false,
);

section("4. Object types");
check("missing field", tscCodes("missing.ts"), ["TS2741"]);
check("field of the wrong type", tscCodes("wrong-type.ts"), ["TS2322"]);
check("extra field", tscCodes("extra.ts"), ["TS2353"]);
check("reading a field the type doesn't have", tscCodes("unknown-field.ts"), [
  "TS2339",
]);
check(
  "two mistakes in one object: only the first is reported",
  tscCodes("two-mistakes.ts"),
  ["TS2322"],
);
check("a field marked ? may be left out", tscCodes("optional-ok.ts"), []);

section("5. Optional fields and async");
type Ball = { bat: number; bowl: number; out: boolean };
type Innings = { runs: number; lastBall?: Ball };
const fresh: Innings = { runs: 0 };
check("reading .out from a missing lastBall", tscCodes("optional-dot.ts"), [
  "TS18048",
]);
check("?. and && both satisfy tsc", tscCodes("optional-chain.ts"), []);
check("?. gives undefined instead of crashing", fresh.lastBall?.out, undefined);
let crashed = false;
try {
  (fresh.lastBall as Ball).out; // pretend it's there, like plain JavaScript
} catch {
  crashed = true;
}
check("a plain . on the missing lastBall crashes", crashed, true);

async function three(): Promise<number> {
  return 3;
}
check(
  "an async function hands back a promise straight away",
  three() instanceof Promise,
  true,
);
check("await opens it", await three(), 3);
check("async with return type number", tscCodes("async-number.ts"), ["TS1064"]);
check("Promise<number> and await: no errors", tscCodes("async-ok.ts"), []);
check("forgetting await where a number is needed", tscCodes("no-await.ts"), [
  "TS2322",
]);
check("Promise<number> with nothing returned", tscCodes("no-return.ts"), [
  "TS2355",
]);
check(
  "forgetting await on Promise<void>: tsc says nothing",
  tscCodes("void-no-await.ts"),
  [],
);
let t = Date.now();
for (let i = 0; i < 3; i++) {
  sleep(100); // no await
}
check(
  "3 sleeps of 100 ms without await take no time",
  Date.now() - t < 50,
  true,
);
t = Date.now();
for (let i = 0; i < 3; i++) {
  await sleep(100);
}
check("...and with await, at least 300 ms", Date.now() - t >= 290, true);

section("6. Reading an error");
const [whyError] = diagnostics("why.ts");
const place = ts.getLineAndCharacterOfPosition(
  whyError.file as ts.SourceFile,
  whyError.start as number,
);
check("why.ts(1,7): line 1 (counting from 1)", place.line + 1, 1);
check("...column 7, where `runs` starts", place.character + 1, 7);
check(
  "the sentence says what's wrong",
  ts.flattenDiagnosticMessageText(whyError.messageText, "\n"),
  "Type 'string' is not assignable to type 'number'.",
);

section("7. Unions and narrowing");
check('"heads" is not one of "h" | "t"', tscCodes("union-bad.ts"), ["TS2322"]);
check(
  "undefined inside a template string: no error",
  tscCodes("union-template.ts"),
  [],
);
check(
  "...but it prints the word undefined",
  `Chasing ${fresh.lastBall}`,
  "Chasing undefined",
);
check("maths on a maybe-undefined number", tscCodes("union-plus.ts"), [
  "TS18048",
]);
check(
  "after the undefined check, it's a number: no errors",
  tscCodes("union-narrowed.ts"),
  [],
);

section("8. A caught error is unknown");
check("reading err.message straight away", tscCodes("catch-unknown.ts"), [
  "TS18046",
]);
check("after instanceof Error: no errors", tscCodes("catch-safe.ts"), []);
let thrown: unknown;
try {
  throw "oops";
} catch (e) {
  thrown = e;
}
check("JavaScript can throw a plain string", typeof thrown, "string");
check(
  "...which is not an Error, so it has no .message",
  thrown instanceof Error,
  false,
);

function parsePick(text: string): number {
  const n = Number(text);
  if (Number.isInteger(n) && n >= 1 && n <= 6) {
    return n;
  }
  throw new Error("Not a pick");
}
function tryPick(text: string): number | string {
  try {
    return parsePick(text);
  } catch (err) {
    return err instanceof Error ? err.message : "unknown error";
  }
}
check('parsePick("4")', tryPick("4"), 4);
check('parsePick("7")', tryPick("7"), "Not a pick");
check('parsePick("2.5"): isInteger rejects it', tryPick("2.5"), "Not a pick");
check(
  "without isInteger, 2.5 would pass the range check",
  2.5 >= 1 && 2.5 <= 6,
  true,
);
check('parsePick("abc"): Number gives NaN', tryPick("abc"), "Not a pick");
check('parsePick(" 3 "): Number ignores the spaces', tryPick(" 3 "), 3);

console.log(`\n${passed} passed, ${failed} failed`);
