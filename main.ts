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
// with a machine verb and a consequence that follows them. The failed human
// is added to the test itself, so future humans will click on them to prove
// they are not them: the person who came to prove they are human becomes
// the proof. The flat "Incorrect." verdict plus the calm administrative
// menace is pure CAPTCHA voice — polite, suspicious, faintly smug — and
// the closing phrase mirrors the challenge's own catchphrase, so the twist
// completes itself in the same breath. Chosen by GLM duel: 2-0 against the
// incumbent "Changed It While You Were Clicking" (margin 3 + 3).
const CAPTCHA_LINE =
  "Incorrect. I have added you to the test. Future humans will click on you to prove they are not you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, CAPTCHA_LINE + "\n", "utf8");
chmodSync(outPath, 0o644);
