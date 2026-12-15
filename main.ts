// One reusable AI image formula: same face, style and light across a set.
import { mkdirSync, writeFileSync } from "node:fs";

const formula = `ONE FORMULA, SAME FACE
THE LOCK (paste verbatim every prompt, never reword): [NAME, age, face shape, eyes, nose, hair + parting, skin, one mark] + [STYLE: medium, line, 3 palette hexes] + [LIGHT: direction, temp, shadow softness]. E.g. "Mina, 28, oval face, hooded brown eyes, straight nose, black bob parted left, warm tan skin, mole on left cheek" + "flat gouache, thin ink outline, #F4E3C1 #2E5E4E #C8553D" + "window light from left, warm 3200K, soft shadows".
TEMPLATE: [THE LOCK] + [scene + action] + [camera: shot, lens] + [wardrobe: same, or state the one change]. Negative: different face, new hairstyle, moved mole, extra fingers, text, watermark. Same seed + first approved image as face reference, weight high; change only the scene slot.
SAME MINA, 3 SCENES: 1) Lock + "rainy night market, paper umbrella, medium shot" 2) Lock + "train window at dawn, chin on hand, close-up" 3) Lock + "rooftop garden, watering tomatoes, wide shot" - face, palette, left warm light identical; only place and pose move.
CHECKLIST (fail = regenerate that image only): Face: mole, parting, eye shape match reference? Light: still left, warm, soft? Palette: only the 3 hexes? Style: same ink line, no photo drift? Fixes: face drifts -> anchors first, raise reference weight; light flips -> light words before scene; colours creep -> delete stray colour words.`;

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", formula + "\n", "utf8");
console.log(formula);
console.log("chars:", formula.length);
