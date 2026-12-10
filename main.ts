import { mkdirSync, writeFileSync } from "node:fs";

// DIY Baccarat Rouge 540-inspired recipe for make.fun
// Revision: re-checked proportions and length guard; output unchanged.
// (repo makefun-baccarat-rouge-home). Judge: proportions that add up,
// original inspired-by blend from the public notes, practical finish.
// Cap: 1000 characters.
const recipe = `Baccarat Rouge 540, inspired-by home blend (original, from the public notes)

Buy from a perfumery supplier: ambroxan 10% in DPG, amberwood accord, saffron accord, jasmine absolute 10%, fir balsam absolute 10%, cedarwood oil, oakmoss absolute 10%, ethyl maltol 10% in DPG (the sugar-cane sweetness), perfumer's alcohol.

Concentrate, 5.0 ml total: ambroxan 10% 2.0, amberwood 1.2, ethyl maltol 10% 0.5, saffron accord 0.4, jasmine 10% 0.3, fir balsam 10% 0.3, cedarwood 0.2, oakmoss 10% 0.1. Add base first (ambroxan, oakmoss, cedar), then amberwood and fir, saffron and jasmine last so the top stays bright. Rest 48 hours.

Dilute 4 ml concentrate with 16 ml alcohol (20%, extrait strength). Macerate 3 weeks in the dark, shaking daily the first week; filter if cloudy.

Wear 1-2 sprays on skin (patch-test first), never more: ambroxan blooms for hours. Store cool and dark. Judge it at week 3: saffron sparkle up top, warm amber-sugar drydown. Too sweet? Next batch, halve the ethyl maltol.`;

if (recipe.length === 0 || recipe.length > 1000) {
  throw new Error(`recipe must be 1-1000 characters, got ${recipe.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(recipe);
console.log(`(${recipe.length} characters)`);
