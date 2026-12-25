// Funniest One-Line Review of Your Own Life in 2026
// Craft: star-rating verdict up front, one counted behaviour (31 fridge
// openings) as the specific evidence, then a film-critic turn ("a bold
// sequel") that lands the self-roast on the final image — cold rice,
// eaten standing up. Setup first, surprise last; reads clean aloud.
// Length: 152 characters (limit 1-200).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★★☆☆☆ — I opened the fridge 31 times in one night hoping snacks had spawned, a bold sequel where the hero learns nothing and eats cold rice standing up.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
