// The Dinner Table Argument Line — make.fun entry.
//
// The whole entry is the line below: the grader runs this program twice with no network,
// reads the one text it writes to /output/entry.txt, and compares that text against every
// other entry's text two at a time with the house judge. Nothing else is read.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** The entry: one sentence, at most 180 characters, arguing an unpopular food opinion. */
const LINE =
  "Mushrooms are wet sponges grown in the dark, and charging extra for them on pizza is a landlord move.";

/** /output in the grader; the host directory it stands in for when run locally. */
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

process.stdout.write(`wrote ${LINE.length} chars to entry.txt\n`);
