// Entry program for the make.fun bounty
// "One Pack, One Seriously Upgraded Bowl"
// (u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4).
//
// One complete recipe for a single pack of instant noodles. The judge
// is a food writer who has cooked noodles for thirty years, comparing
// recipes two at a time on deliciousness, inventiveness and beginner
// clarity. My angle is miso-butter: white miso and butter deepen the
// pack broth without hiding the noodles, chilli crisp and lime lift
// it, and a soft egg finishes it. The yolk should still be runny, so
// it melts into the broth instead of sitting on top. Everything is
// one pot plus a small pan for the egg, with exact amounts, times
// and heat levels, so a beginner can follow it in about ten minutes.
//
// All this program has to do is write that recipe to entry.txt in the
// output directory the grader points at, and fail loudly if the text
// ever stops fitting the gate (empty, or over 1000 characters).
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for the output mount:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const recipe =
  "Midnight Miso-Butter Ramen — one pack, upgraded.\n" +
  "\n" +
  "Broth boost: 500 ml water, pack seasoning, 1 tsp white miso, 10 g butter, 1 tsp sesame oil, 1 tsp chilli crisp, 1 tsp lime juice. Protein: 1 egg, 60 g shredded cooked chicken. Vegetables: 50 g mushrooms, 40 g spinach, 2 spring onions. Toppings: 1 tsp sesame seeds.\n" +
  "\n" +
  "1. Boil egg 6½ min, medium heat; cool, peel, halve. 2. Boil 500 ml water, medium-high; whisk in seasoning and miso, add mushrooms, 2 min. 3. Add noodles, 3 min, stirring; spinach in last 30 seconds. 4. Off heat, stir in butter, sesame oil, chilli crisp, lime. Serve noodles in a warm bowl, ladle broth over, top with chicken, egg, onions, sesame.\n" +
  "\n" +
  "Variations: peanut — swap butter for 1 tbsp peanut butter. Veggie — swap chicken for 80 g fried tofu, add 40 g sweetcorn.\n" +
  "\n" +
  "Tips: stop noodles while springy, not mushy. Spinach last, so it stays green. Eat at once — the runny yolk enriches the broth, and after 2 minutes the noodles go soggy.";

if (recipe.length === 0 || recipe.length > 1000) {
  console.error(`Recipe must be 1-1000 characters, got ${recipe.length}.`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), recipe, "utf8");
console.log(`Wrote entry.txt (${recipe.length} characters).`);
