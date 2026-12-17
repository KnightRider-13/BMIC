// Makes the browser tab and home screen icons from the masjid's logo: its minaret,
// in cream on a forest green tile (the full logo is too wide and its name too small
// to read at tab size). Run from the project root:
//
//   node scripts/prepare-favicon.mjs
//
// Writes src/app/favicon.ico (16, 32 and 48 pixels), icon.png and apple-icon.png.

import { writeFileSync } from "node:fs";
import sharp from "sharp";

const LOGO = "public/images/bmic-logo.png";
const MINARET = { left: 590, top: 0, width: 440, height: 440 };
const GREEN = "#204937";
const CREAM = "#fbf9f4";

// The logo's thin pen lines would disappear when small, so they are drawn bolder:
// the ink is spread with a blur, then made solid again.
const alpha = await sharp(LOGO).extract(MINARET).extractChannel(3).blur(9).threshold(22).blur(1.2).toBuffer();
const minaret = await sharp({ create: { width: MINARET.width, height: MINARET.height, channels: 3, background: CREAM } })
  .joinChannel(alpha)
  .png()
  .toBuffer();

/** The minaret on a green tile, rounded unless the system rounds it itself. */
async function tile(size, rounded = true) {
  const pad = Math.round(size * 0.12);
  const art = await sharp(minaret).resize(size - pad * 2, size - pad * 2).toBuffer();
  const radius = rounded ? Math.round(size * 0.22) : 0;
  const background = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="${GREEN}"/></svg>`;
  return sharp(Buffer.from(background))
    .composite([{ input: art, left: pad, top: pad }])
    .png()
    .toBuffer();
}

/** An .ico holding PNGs, which every current browser reads. */
function ico(images) {
  const header = Buffer.alloc(6 + images.length * 16);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, png }, i) => {
    const entry = 6 + i * 16;
    header.writeUInt8(size, entry);
    header.writeUInt8(size, entry + 1);
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(png.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += png.length;
  });
  return Buffer.concat([header, ...images.map((image) => image.png)]);
}

const sizes = [16, 32, 48];
writeFileSync("src/app/favicon.ico", ico(await Promise.all(sizes.map(async (size) => ({ size, png: await tile(size) })))));
writeFileSync("src/app/icon.png", await tile(512));
writeFileSync("src/app/apple-icon.png", await tile(180, false));
console.log("Done: src/app/favicon.ico, icon.png and apple-icon.png");
