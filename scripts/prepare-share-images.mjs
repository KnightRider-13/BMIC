// Makes the pictures WhatsApp and Facebook show when an event or class is shared:
// JPEGs at 1200 x 630, which every app can show. Run again after adding a photo
// or icon to src/lib/content.ts.
//
//   node scripts/prepare-share-images.mjs

import { mkdirSync, readFileSync } from "node:fs";
import sharp from "sharp";

sharp.cache(false);
const content = readFileSync("src/lib/content.ts", "utf8");
const list = (name) =>
  [...content.match(new RegExp(`export const ${name} = \\[([^\\]]*)\\]`))[1].matchAll(/"([\w-]+)"/g)].map((m) => m[1]);
const out = "public/images/share";
mkdirSync(out, { recursive: true });

for (const photo of list("photos")) {
  await sharp(`public/images/${photo}.webp`)
    .resize(1200, 630, { fit: "cover", position: "attention" })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`${out}/${photo}.jpg`);
}

// An icon sits in the middle of the cards' cream colour.
for (const icon of list("icons")) {
  const art = await sharp(`public/icons/${icon}.webp`)
    .resize(420, 420, { fit: "contain", background: "#0000" })
    .toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#f5f3ea" } })
    .composite([{ input: art }])
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(`${out}/icon-${icon}.jpg`);
}

console.log("Done:", out);
