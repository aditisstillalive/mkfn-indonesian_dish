// One Perfect Dish: The Indonesian Recipe Bounty — make.fun entry.
// Writes one Indonesian home recipe, Nasi Goreng Kampung, to /output/entry.txt.
// Gate: 1 to 1000 characters. The judge wants amounts, authentic aromatics
// (bumbu with terasi, kecap manis), heat/time/doneness cues and a taste line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 1000;
const TARGET_CHARS = 960;

const RECIPE: string[] = [
  "Nasi Goreng Kampung (serves 2, 20 min)",
  "Smoky, sweet-salty rice, a crisp-edged fried egg and the deep funk of toasted terasi: Indonesian street-cart breakfast at home.",
  "Bumbu (pound or blend coarse): 5 shallots, 3 garlic cloves, 3 red chillies, 2 bird's-eye chillies, 1 tsp terasi toasted 1 min in a dry pan.",
  "Also: 3 cups day-old cold rice, grains broken apart; 2 tbsp kecap manis; 1/2 tsp salt; 3 tbsp oil; 2 eggs; fried shallots, cucumber, kerupuk.",
  "1. Wok on medium, 2 tbsp oil: fry bumbu 3-4 min until darker red and the raw smell is gone.",
  "2. Heat to high, add rice; toss 3 min, pressing out lumps, until grains hiss and crackle.",
  // Pass 2: criterion 3 wants doneness cues a first-timer can't miss.
  "3. Add kecap manis and salt; toss 2 min until it caramelises on the wok and every grain is evenly brown. Taste, adjust salt.",
  "4. Second pan, 1 tbsp very hot oil: fry telur ceplok until edges are brown and lacy, yolks runny.",
  "Serve: rice topped with egg and fried shallots; cucumber and kerupuk on the side.",
];

const recipe = RECIPE.join("\n");
const chars = [...recipe].length;
if (chars < 1 || chars > TARGET_CHARS || chars > MAX_CHARS) {
  throw new Error(`recipe is ${chars} chars; aim for at most ${TARGET_CHARS}, gate allows ${MAX_CHARS}`);
}
for (const must of ["terasi", "kecap manis", "min"]) {
  if (!recipe.includes(must)) throw new Error(`recipe lost its ${must}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
