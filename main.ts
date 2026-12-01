// sell-ice-penguin-01: one line that sells ice to a penguin.
// Deterministic: writes the same single line on every run, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Imported from the North Pole, this cube crossed the equator just to meet you: hand-carved, crystal-clear, and it melts slower than gossip. First cube's free — the second comes with a tiny umbrella.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
