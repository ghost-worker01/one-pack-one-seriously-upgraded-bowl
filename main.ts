// One Pack, One Seriously Upgraded Bowl — make.fun
// Program (harness program/v1): writes one recipe text to /output/entry.txt.
// The text is the whole entry: a single pack of instant noodles, upgraded
// with exact amounts, timed steps, two variations and three tips.

import { mkdirSync, writeFileSync } from "node:fs";

const TITLE = "MISO BROWN-BUTTER RAMEN";

const INGREDIENTS =
  "One pack chicken noodles. Broth boost: 1 tsp white miso, 1 tsp soy sauce, 1 tsp rice vinegar, 1 tsp toasted sesame oil. Protein: 100 g chicken thigh in 1 tsp honey + 1 tsp chilli flakes. Veg: 4 spring onions + 60 g mushrooms. Egg: 1 egg. Toppings: 1 tsp chilli crisp, 1 tsp sesame seeds, 1 lime wedge.";

const STEPS = [
  "1. Boil egg 6.5 min, cool, peel, halve.",
  "2. Brown 15 g butter on medium, about 2 min; fry chicken 3 min a side until golden.",
  "3. Char spring onions, 1 min. Boil 500 ml water; noodles + sachet, 2.5 min on medium.",
  "4. Off the heat, stir in miso, soy, vinegar, sesame oil; mushrooms for the last 1 min.",
  "5. Bowl up, top with chilli crisp, sesame and lime; squeeze lime over.",
].join("\n");

const VARIATIONS =
  "Variations: 1) 100 g firm tofu, fried crisp, instead of chicken. 2) 1 tbsp kimchi instead of lime.";

const TIPS =
  "Tips: 1) Cook noodles 30 seconds short of pack time so they finish in the broth and stay springy. 2) Add miso off the heat to keep its aroma. 3) Eat within 5 minutes before the broth soaks the noodles.";

const RECIPE = [TITLE, INGREDIENTS, STEPS, VARIATIONS, TIPS].join("\n\n");

// Gate mirror: the sealed scorer needs UTF-8 text of 1-1000 chars, not
// only whitespace. Fail loudly here rather than shipping an invalid entry.
if (RECIPE.length < 1 || RECIPE.length > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`entry length ${RECIPE.length} chars is outside 1-1000`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, RECIPE, "utf8");
console.log(`wrote ${outDir}/entry.txt (${RECIPE.length} chars)`);
