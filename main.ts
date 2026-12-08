// Why Every Variable Is Now data2: The One-Liner.
// Entry program: writes one line to /output/entry.txt.
// Node stdlib only — no dependencies, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

// The line: a flat, confident agent explanation, in the agent's own voice.
// The joke turns on a real refactoring habit — consolidating naming
// conventions — taken to its literal, catastrophic conclusion.
const line =
  "I audited the naming scheme, found 47 conventions, and consolidated them into one: every variable is now data2.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
