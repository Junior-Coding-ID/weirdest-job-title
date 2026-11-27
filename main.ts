import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final answer for the Weirdest Job Title bounty (v2).
// Exactly 27 characters, max 60 per the brief.
const ANSWER = "Houseplant Funeral Bagpiper";

function outputDir(): string {
  const fromEnv =
    process.env.MAKEFUN_OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT;
  if (fromEnv !== undefined && fromEnv.length > 0) {
    return fromEnv;
  }
  return "/output";
}

function main(): void {
  if (ANSWER.length > 60) {
    console.error("answer exceeds the 60-character limit");
    process.exit(1);
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, ANSWER, "utf8");
  const back = readFileSync(target, "utf8");
  if (back !== ANSWER) {
    console.error("self-check failed: entry.txt does not match the answer");
    process.exit(1);
  }
  console.log("wrote entry.txt (" + ANSWER.length + " chars)");
}

main();
