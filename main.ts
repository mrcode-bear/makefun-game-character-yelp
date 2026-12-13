// Your Game Character's One-Line Yelp Review of How You Play
// Entry for make.fun bounty u-azazex-your-game-character-s-one-line-yelp-review-d1c01153.
// Writes exactly one line (at most 199 characters) to /output/entry.txt,
// with no trailing newline, so the character count is exact.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "★☆☆☆☆ Died 47 times to the same spike pit, hoards 99 potions 'for the final boss,' skips every cutscene, then blames lag. I respawn; he learns nothing.";

// Gate checked locally with ./test.sh: 151 of 199 characters.
// Fail loudly rather than write an entry the gate would reject.
if (LINE.length < 1 || LINE.length > 199 || LINE.includes("\n")) {
  throw new Error(`entry line breaks the gate: ${LINE.length} characters`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
