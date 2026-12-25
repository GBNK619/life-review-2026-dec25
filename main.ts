// Funniest One-Line Review of Your Own Life in 2026
// Craft: star-rating verdict up front, one counted behaviour (31 fridge
// openings) as the specific evidence, then a film-critic turn ("a bold
// sequel") that lands the self-roast on the final image — cold rice,
// eaten standing up. Setup first, surprise last; reads clean aloud.
// Length: 152 characters (limit 1-200).
import { mkdirSync, writeFileSync } from "node:fs";

// Competition constraint: a single line of 1-200 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

const line =
  "★★☆☆☆ — I opened the fridge 31 times in one night hoping snacks had spawned, a bold sequel where the hero learns nothing and eats cold rice standing up.";

// Count code points (not UTF-16 units) so the star glyphs count as one each,
// matching how the 152-character length was validated.
const charCount = [...line].length;
if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
  throw new Error(
    `Entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${charCount}.`,
  );
}
if (line.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
// Keep stdout as exactly the entry; report validation on stderr.
console.error(`OK: ${charCount}/${MAX_CHARS} characters, single line.`);
console.log(line);
