// One-Liner Laughs — u-coral-404-one-liner-laughs-aa872d41
// Writes exactly one joke line to $MAKEFUN_OUTPUT_DIR/entry.txt,
// then reads it back and self-checks byte-exact (1-200 chars, non-blank).
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I asked ChatGPT to write my dating profile. It described me as 'a low-maintenance man with 47 browser tabs open.' My date left after reading tab 3.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

writeFileSync(outPath, LINE, "utf8");

const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error(
    `entry.txt mismatch: wrote ${LINE.length} chars, read back ${back.length} chars`,
  );
}
// Gate is 1-200 chars, one line, no trailing newline: assert each loudly.
if (Buffer.byteLength(back, "utf8") !== LINE.length) {
  throw new Error(
    `entry.txt byte length ${Buffer.byteLength(back, "utf8")} != char length ${LINE.length}`,
  );
}
if (back !== back.trim() || back.includes("\n")) {
  throw new Error("entry.txt must be a single line with no leading/trailing whitespace");
}
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`line fails gate: ${LINE.length} chars`);
}
console.log(`wrote ${LINE.length} chars to ${outPath}`);
