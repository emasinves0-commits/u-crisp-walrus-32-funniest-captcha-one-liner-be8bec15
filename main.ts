// Funniest CAPTCHA One-Liner — a CAPTCHA asks you to prove you are
// human by picking traffic lights from a grid; this joke flips it:
// the test fails you, enrolls you INTO the grid, and proving you
// are human now means clicking on yourself. Writes entry.txt.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// The entry text, kept as one constant so validation and output
// always refer to exactly the same string.
const ENTRY_TEXT: string =
  "Incorrect. I have added you to the test. From now on, proving you are human means clicking on yourself.";

const SENTENCE_ENDINGS: string[] = [".", "!", "?"];

// Validate the one-liner before writing it anywhere. Four
// rules, failing loudly if any of them break: length 1-280
// characters, exactly one line, no leading or trailing
// whitespace, and sentence punctuation last.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error("entry must be 1-280 characters, got " + String(text.length));
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  const lastChar: string = text.charAt(text.length - 1);
  if (!SENTENCE_ENDINGS.includes(lastChar)) {
    throw new Error("entry must end with sentence punctuation");
  }
}

// Directory part of a path, via plain string work so this file
// needs no imports beyond node:fs.
function directoryOf(filePath: string): string {
  const slash: number = filePath.lastIndexOf("/");
  if (slash <= 0) {
    return slash === 0 ? "/" : ".";
  }
  return filePath.slice(0, slash);
}

// Join directory and file name without doubling the slash.
function joinPath(directory: string, fileName: string): string {
  if (directory.endsWith("/")) {
    return directory + fileName;
  }
  return directory + "/" + fileName;
}

// Write the entry to one location: create the parent directory,
// write text plus a trailing newline, set readable permissions.
function writeEntryTo(filePath: string, text: string): void {
  mkdirSync(directoryOf(filePath), { recursive: true });
  writeFileSync(filePath, text + "\n", "utf8");
  chmodSync(filePath, 0o644);
}

// Output candidates in priority order: $MAKEFUN_OUTPUT_DIR,
// then /output (runner mount), then a local output folder.
function candidatePaths(): string[] {
  const paths: string[] = [];
  const envDir: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir !== undefined && envDir !== "") {
    paths.push(joinPath(envDir, "entry.txt"));
  }
  paths.push("/output/entry.txt");
  paths.push("output/entry.txt");
  return paths;
}

// Validate first, then try each candidate until one succeeds;
// if all fail, rethrow the last error so it stays visible.
function main(): void {
  validateEntry(ENTRY_TEXT);
  let lastError: unknown = null;
  for (const filePath of candidatePaths()) {
    try {
      writeEntryTo(filePath, ENTRY_TEXT);
      return;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error ? lastError : new Error("could not write entry.txt anywhere");
}

main();
