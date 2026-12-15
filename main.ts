// One Formula, Same Face: face, style and light locked across a set.
// Judged on face consistency, style lock and reusability, so every
// required piece is explicit: the lock, a fill-in template, the same
// example character in three scenes, and a drift-catching checklist.
import { mkdirSync, writeFileSync } from "node:fs";

const formula = `ONE FORMULA, SAME FACE
THE LOCK - paste verbatim into every prompt, never reword it: [NAME, age, face shape, eyes, nose, hair + parting, skin, one mark] + [STYLE: medium, line weight, exactly 3 palette hexes] + [LIGHT: direction, colour temperature, shadow softness]. Worked lock: "Mina, 28, oval face, hooded brown eyes, straight nose, black bob parted on the left, warm tan skin, mole on her left cheek" + "flat gouache, thin ink outline, #F4E3C1 #2E5E4E #C8553D" + "window light from the left, warm 3200K, soft shadows".
TEMPLATE: [THE LOCK] + [scene + action] + [camera: shot size, lens] + [wardrobe: same outfit, or name the single change]. Negative prompt: different face, new hairstyle, moved mole, extra fingers, text, watermark. Keep one seed and the first approved image as the face reference at high weight; between images, change only the scene slot.
SAME MINA, THREE SCENES: 1) Lock + "rainy night market, paper umbrella, medium shot" 2) Lock + "dawn train window, chin resting on her hand, close-up" 3) Lock + "rooftop garden, watering tomato plants, wide shot". Her face, the gouache palette and the warm left light stay identical; only place and pose move.
QUALITY CHECKLIST - any fail means regenerate that one image: Face: do mole, parting and eye shape match the reference? Light: still from the left, warm and soft? Palette: only the 3 hexes, no colour creep? Style: same ink line, no drift toward photo? Quick fixes: face drifts -> put anchors first and raise reference weight; light flips -> move the light words before the scene; colours creep -> delete every stray colour word.`;

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", formula + "\n", "utf8");
console.log(formula);
console.log("chars:", formula.length);
