// Cuts the gold calligraphy at the top of the times board out of its pale background.
//
//   node scripts/prepare-board-art.mjs <folder with the three "Salaah Board" images>

import path from "node:path";
import sharp from "sharp";

// `yellow` is how yellow a pixel must be to count as gold: the roundels are on cream, with brown
// shadows, so they need more than the Bismillah, which is on white. `red` is the most that red may
// exceed green in the shine on the gold; the background showing through a gap is redder. `solid` is
// a box of gold whose shine is as white as the background next to it: the foot of the lam in Allah.
const ART = [
  ["Salaah Board Left.jpeg", "board-muhammad", 400, { yellow: 0.24, red: 9 }],
  ["Salaah Board Middle.jpeg", "board-bismillah", 1200, { yellow: 0.11, red: 2, solid: [880, 779, 910, 798] }],
  ["Salaah Board Right.jpeg", "board-allah", 400, { yellow: 0.24, red: 9 }],
];

// Shapes up to this many pixels are too small to be a gap in the gold, or a piece of it.
const SPECK = 60;

const middle = (numbers) => numbers.sort((a, b) => a - b)[numbers.length >> 1];

for (const [file, name, width, { yellow, red, solid }] of ART) {
  const { data, info } = await sharp(path.join(process.argv[2], file))
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;

  // Gold has far less blue than red. The white, the cream and their shadows don't.
  const yellowness = (i) => 1 - data[i * 3 + 2] / Math.max(data[i * 3], 1);
  const gold = Uint8Array.from({ length: w * h }, (_, i) => (yellowness(i) > yellow ? 1 : 0));

  if (solid) {
    const [left, top, right, bottom] = solid;
    for (let y = top; y < bottom; y++) gold.fill(1, y * w + left, y * w + right);
  }

  const around = (i) => {
    const x = i % w;
    return [x ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w].filter((j) => j >= 0 && j < w * h);
  };
  /** Turns the joined-up shapes of `value` that are `wrong` into the other value. */
  const correct = (value, wrong) => {
    const seen = new Uint8Array(w * h);
    for (let start = 0; start < seen.length; start++) {
      if (seen[start] || gold[start] !== value) continue;
      const shape = [start];
      seen[start] = 1;
      for (let n = 0; n < shape.length; n++)
        for (const j of around(shape[n]))
          if (!seen[j] && gold[j] === value) {
            seen[j] = 1;
            shape.push(j);
          }
      if (wrong(shape)) for (const j of shape) gold[j] = 1 - value;
    }
  };
  // Bright shine is nearly white. It is part of the gold, not a gap in it.
  const shine = (shape) =>
    middle(shape.map(yellowness)) > 0.04 && middle(shape.map((i) => data[i * 3] - data[i * 3 + 1])) <= red;
  correct(0, (shape) => shape.length <= SPECK || shine(shape));
  correct(1, (shape) => shape.length <= SPECK);

  // The gold keeps its own colours. Its outermost pixels are part background, so they are left out;
  // making the image smaller then smooths the edge.
  const out = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    for (let c = 0; c < 3; c++) out[i * 4 + c] = data[i * 3 + c];
    out[i * 4 + 3] = gold[i] && around(i).every((j) => gold[j]) ? 255 : 0;
  }

  const cut = await sharp(out, { raw: { width: w, height: h, channels: 4 } }).trim({ threshold: 1 }).png().toBuffer();
  const saved = await sharp(cut)
    .resize({ width })
    .webp({ quality: 88, alphaQuality: 95 })
    .toFile(`public/images/${name}.webp`);
  console.log(name, saved.width, saved.height, saved.size);
}
