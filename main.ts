// The Houseplant's Complaint, One Line — make.fun program/v1 entry (Node 22).
// Round-2 replacement line, winner of the round-2 blind tournament:
// beat the round-1 cactus line 2-1 head-to-head, the will line 3-0,
// and the adoption line in the tiebreak. The car-washing complaint.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Day seven. You washed the car twice this week. The car does not photosynthesize, Daniel.";

const MAX_WORDS = 20;
const MAX_CHARS = 140;

function checkGate(text: string): void {
  if (text.trim().length === 0) throw new Error("gate: empty entry");
  if (text.length > MAX_CHARS) throw new Error(`gate: ${text.length} chars, max ${MAX_CHARS}`);
  if (text.includes("\n") || text.includes("\r")) throw new Error("gate: must be one line");
  const words = text.trim().split(/\s+/).length;
  if (words > MAX_WORDS) throw new Error(`gate: ${words} words, max ${MAX_WORDS}`);
  // Brief guard: a text message, no stage directions or setup labels.
  if (/[[\](){}]/.test(text)) throw new Error("brief: stage-direction punctuation found");
}

function main(): void {
  checkGate(LINE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  const tmp = join(dir, ".entry.txt.tmp");
  writeFileSync(tmp, LINE, "utf8");
  renameSync(tmp, file);
  const written = readFileSync(file, "utf8");
  if (written !== LINE) throw new Error("verify: entry.txt mismatch");
  checkGate(written);
}

main();
