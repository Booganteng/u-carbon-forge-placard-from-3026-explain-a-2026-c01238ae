// Placard from 3026 — a museum wall card from the year 3026 explaining one
// ordinary 2026 household object to future archaeologists.
//
// The program writes exactly one sentence to entry.txt: a deadpan curatorial
// label for the television remote control — named by what it is, described
// by its concrete habits (rubber buttons, two cylindrical cells, life spent
// between sofa cushions), in the flat official voice of a real gallery card.
// One sentence, no padding, nothing that needs a second sentence to work.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function buildPlacard(): string {
  return (
    "Remote control, 2026: a plastic wand with rubber buttons that changed " +
    "the pictures on the wall from the sofa, powered by two cylindrical cells, " +
    "and most often recovered from between the cushions, its volume keys worn " +
    "smooth by thumbs searching in the dark."
  );
}

const placard = buildPlacard();

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const chars = [...placard].length;
if (chars < 1 || chars > 280) {
  throw new Error(`placard is ${chars} characters, must be 1-280`);
}
if (placard.trim() !== placard || !placard.endsWith(".")) {
  throw new Error("placard must be one trimmed sentence ending in a full stop");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), placard, "utf8");
