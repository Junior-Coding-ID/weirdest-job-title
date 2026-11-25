// Weirdest Job Title — Blind Judge Showdown
// Entry: one job title, 60 characters at most, written to /output/entry.txt.
// The grader runs this program with no arguments; the output directory is
// /output by default (MAKEFUN_OUTPUT overrides it for local testing).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Ventriloquist Dummy Dental Hygienist";

const outDir = process.env.MAKEFUN_OUTPUT ?? "/output";

// The output path is a directory in the grader, so create it first.
mkdirSync(outDir, { recursive: true });

// One title only, nothing else — no extra words, no trailing newline.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
