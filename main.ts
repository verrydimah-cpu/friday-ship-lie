// The Friday Ship Lie-Off — make.fun entry (u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
// Writes the single one-line entry (<=140 chars) to entry.txt in $MAKEFUN_OUTPUT_DIR.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "It's Friday, the tests are green, and if this breaks prod, Monday-me loves a good mystery.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
