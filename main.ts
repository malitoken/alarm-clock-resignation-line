// Your Alarm Clock's Resignation Letter, In One Line: written to
// entry.txt (UTF-8, 1 to 199 characters, no trailing newline).
//
// The joke is workplace formality applied to a bedside object: after
// 1,400 snoozes — years of being slapped into silence — the clock
// resigns like a fed-up employee and hands the job to the sun, the one
// replacement that cannot be snoozed, only endured through curtains.

import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Dear sir, after 1,400 snoozes I resign effective tomorrow; my replacement is the sun, who has agreed to stare through your curtains without being slapped.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
// Count code points, not UTF-16 units, so the check matches the gate.
const length = [...LINE].length;
if (length < 1 || length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry is ${length} characters: the gate takes 1 to 199, not only white space`);
}
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'entry.txt');
writeFileSync(outPath, LINE);
chmodSync(outPath, 0o644); // the grader collects outputs as another user
console.log(`wrote ${length} characters to ${outPath}`);
