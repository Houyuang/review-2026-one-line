import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line review of my own 2026, critic voice: trailer promised a CEO,
// the film delivered reheated coffee and a concerned Duolingo owl.
const entry =
  "Two stars: 2026's trailer promised a 5am CEO, but the 12-month film was me reheating one coffee four times until my Duolingo owl filed a missing-person report.";

// Self-check (finisher): gate is 1-200 chars, one sentence, punch last.
if (entry.length < 1 || entry.length > 200) throw new Error("entry outside 1-200 char gate");
if (!entry.endsWith("missing-person report.")) throw new Error("punchline moved");

// Fall back to /output when the override is unset or empty.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
process.stdout.write(entry);
