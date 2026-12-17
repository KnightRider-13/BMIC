// Makes public/icons/<name>.webp from the site's line icons (src/lib/icons.ts), for
// the pictures events and classes can use. Run from the project root after
// changing an icon:
//
//   node scripts/prepare-icons.mjs

import { mkdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { iconArt, iconStroke } from "../src/lib/icons.ts";

const OUT = "public/icons";
const SIZE = 512;
const INK = "#204937";
const GOLD = "#b09051";
mkdirSync(OUT, { recursive: true });

for (const [name, art] of Object.entries(iconArt)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${SIZE}" height="${SIZE}" fill="none" stroke="${INK}" stroke-width="${iconStroke}" stroke-linecap="round" stroke-linejoin="round"><style>.a{stroke:${GOLD}}.af{fill:${GOLD};stroke:none}</style>${art}</svg>`;
  await sharp(Buffer.from(svg)).webp({ quality: 92, alphaQuality: 100 }).toFile(path.join(OUT, `${name}.webp`));
}

console.log("Done:", Object.keys(iconArt).length, "icons in", OUT);
