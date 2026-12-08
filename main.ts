// Funniest CAPTCHA One-Liner — revision 2 build.
//
// The bounty asks for the single funniest line a CAPTCHA challenge could say
// to a human proving they are not a robot, at most 200 characters, judged
// head-to-head. This entrypoint writes the chosen line to entry.txt inside
// MAKEFUN_OUTPUT_DIR so the grader can pick it up, using node:fs only (the
// grading server runs node, not bun).
//
// Revision 2 diagnosis: the round-2 incumbent "Added You to the Test"
// (rank 93 of 3568) won on its becoming-the-test twist but paid a riddle-tax
// on its closing phrase and a blunter voice than the record-specific lines
// around it. The round-2 neighbours show the winning families at this band:
// a specific observed behaviour plus a smug verdict, a machine act with a
// concrete consequence that follows the human, and the competence paradox
// (doing the test too well is itself suspicious). This line keeps the
// machine act and removes the decode step: proving you are human now means
// clicking on yourself, a consequence that lands on the first read.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CAPTCHA_LINE =
  "Incorrect. I have added you to the test. From now on, proving you are human means clicking on yourself.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, CAPTCHA_LINE + "\n", "utf8");
chmodSync(outPath, 0o644);
