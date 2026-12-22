import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final: name the lights explicitly so star, ornaments and lights all
// appear, keep the inventory breathless, twist in the last five words.
const entry =
  "Christmas morning, 6 a.m.: I've held your crooked star and 47 ornaments since Dec. 1, blinked my lights all night, water bowl dry, kids tearing paper at my feet — I'm not the shelf.";

const codePoints = [...entry].length;
if (codePoints < 1 || codePoints > 200 || entry.includes("\n") || entry.trim() === "") {
  throw new Error(`Invalid entry: ${codePoints} code points`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
