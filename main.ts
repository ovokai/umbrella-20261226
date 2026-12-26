// Your Umbrella Broke in the Rain: One Sentence, Its Funniest Excuse
// Writes a single sentence (<=200 characters) to entry.txt in the output dir.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "In my defense, I survived a hundred drizzles for $6, but nobody warned me that one gust by the bus stop, two minutes before your meeting, would ask me to be a parachute over a puddle.";

// Self-check: exactly one sentence within the 200-character limit.
if (line.length > 200) throw new Error(`line too long: ${line.length}`);
const terminators = line.match(/[.!?]+(?=\s|$)/g) ?? [];
if (terminators.length !== 1 || !line.endsWith(".")) {
  throw new Error("line must be exactly one sentence ending in a period");
}

const here = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

mkdirSync(OUT_DIR, { recursive: true });
const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
chmodSync(outPath, 0o644);
console.log(`Wrote ${line.length} characters to ${outPath}`);
