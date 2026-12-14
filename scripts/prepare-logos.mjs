// Makes the web versions of the school's and the BPIC's logos, without the empty space around them.
//
//   node scripts/prepare-logos.mjs <folder with the two logos>

import path from "node:path";
import sharp from "sharp";

for (const [file, name] of [
  ["BMS Logo.png", "logo-school"],
  ["BPIC Logo.png", "logo-bpic"],
]) {
  const { width, height, size } = await sharp(path.join(process.argv[2], file))
    .trim()
    .resize(400, 400, { fit: "inside" })
    .webp({ quality: 90 })
    .toFile(`public/images/${name}.webp`);
  console.log(name, width, height, size);
}
