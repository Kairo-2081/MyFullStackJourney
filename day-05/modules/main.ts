// ─────────────────────────────────────────────
// Day 5 · import type and the .ts extension
// Concept: Node opens exactly the file you name, so
// imports end in .ts. A type is imported with
// `import type`, so Node can delete the whole line.
// Run:   node day-05/modules/main.ts
// Check: npx tsc --ignoreConfig --noEmit --allowImportingTsExtensions
//        --module nodenext --verbatimModuleSyntax day-05/modules/main.ts
// ─────────────────────────────────────────────

import type { Innings } from "./rules.ts";
import { newInnings } from "./rules.ts";

const s: Innings = newInnings();
console.log(s);

/* If we remove type from import type {Innings}, 
the error message becomes :
import  {Innings} from "./rules.ts";
         ^^^^^^^
SyntaxError: The requested module './rules.ts' does not provide an export named 'Innings'
    at #asyncInstantiate (node:internal/modules/esm/module_job:455:21)
    at async ModuleJob.run (node:internal/modules/esm/module_job:553:5)
    at async node:internal/modules/esm/loader:647:26
    at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:101:5)

Node.js v24.20.0

The reason:
export type Innings is deleted from rules.ts, so when main.ts asks for Innings at runtime, rules.ts doesn't export it anymore.
If we run npx, it shows clearly:
day-05/modules/main.ts:1:10 - error TS1484: 'Innings' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.

1 import  {Innings} from "./rules.ts";
           ~~~~~~~


Found 1 error in day-05/modules/main.ts:1
So, both catches the error, but tsc tells us the fix needed.
*/
