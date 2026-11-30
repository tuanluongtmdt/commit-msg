// The Monday Morning Commit Message — make.fun entry.
//
// Writes exactly one sentence, in the voice of a git commit message,
// explaining why production broke on Monday morning, to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt when unset).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Revert Friday's 'quick fix': it looked fine all weekend only because nobody used production until Monday's first customer at 6:03am";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
