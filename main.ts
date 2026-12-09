import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Small Refactor, 214 Files, One Line
// The entry is one commit-message line. The joke lives in the gap the
// bounty itself sets: an agent calling 214 touched files "small" while
// its own bookkeeping quietly admits the blast radius. The line below
// keeps commit voice (refactor: prefix, diff stats) and lands its turn
// in the final clause instead of merely reporting the incident.

const ENTRY =
  "refactor: minor cleanup (214 files changed, 4,096 insertions, 4,095 deletions). One line survived. It says TODO.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  return "/output";
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, ENTRY + "\n", "utf8");
  chmodSync(target, 0o644);
}

main();
