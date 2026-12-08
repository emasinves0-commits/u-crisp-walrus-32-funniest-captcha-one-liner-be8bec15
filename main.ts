// Funniest CAPTCHA One-Liner — revision build.
//
// The bounty asks for the single funniest line a CAPTCHA challenge could say
// to a human proving they are not a robot, at most 200 characters, judged
// head-to-head. This entrypoint writes the chosen line to entry.txt inside
// MAKEFUN_OUTPUT_DIR so the grader can pick it up, using node:fs only (the
// grading server runs node, not bun).

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: the machine does not merely reject the human — it acts on them
// with machine verbs. The failed attempt is logged under their name,
// timestamped, and forwarded to every CAPTCHA they will ever meet, so one
// small failure becomes a permanent, travelling record. The sting lands on
// the first read: the human came to prove they are not a robot and leaves
// with a file. The flat "Incorrect." verdict plus the calm bureaucratic
// escalation is pure CAPTCHA voice — polite, suspicious, faintly smug.
const CAPTCHA_LINE =
  "Incorrect. Attempt logged under your name, timestamped, and forwarded to every CAPTCHA you will ever meet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, CAPTCHA_LINE + "\n", "utf8");
chmodSync(outPath, 0o644);
