// Makes the site's icons from the KBW site's icon art (../KBW/public/icons): the navy
// becomes Bosmont's forest green and the gold stays. Run from the project root:
//
//   node scripts/prepare-icons.mjs [path to the icons]

import { mkdirSync, readdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC = process.argv[2] ?? "../KBW/public/icons";
const OUT = "public/icons";
mkdirSync(OUT, { recursive: true });

// Forest green (#204937) is hue 154°.
const GREEN_HUE = 154 / 360;

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h / 6, s, l];
}

function hslToRgb(h, s, l) {
  if (!s) return [l, l, l].map((v) => Math.round(v * 255));
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const channel = (t) => {
    t = (t + 1) % 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  return [channel(h + 1 / 3), channel(h), channel(h - 1 / 3)].map((v) => Math.round(v * 255));
}

// Social media uses the official logos instead (components/Socials.tsx).
const unused = ["facebook.webp", "instagram.webp", "tiktok.webp", "whatsapp.webp"];
for (const file of readdirSync(SRC).filter((f) => f.endsWith(".webp") && !unused.includes(f))) {
  const { data, info } = await sharp(path.join(SRC, file)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const [h, s, l] = rgbToHsl(data[i], data[i + 1], data[i + 2]);
    // Navy and its highlights are blue; the gold, white and shadows are left alone.
    if (h > 0.5 && h < 0.75 && s > 0.15) {
      const [r, g, b] = hslToRgb(GREEN_HUE, Math.min(1, s * 0.75), l * 1.05);
      data[i] = r;
      data[i + 1] = g;
      data[i + 2] = b;
    }
  }
  await sharp(data, { raw: info }).webp({ quality: 90, alphaQuality: 90 }).toFile(path.join(OUT, file));
}

console.log("Done:", OUT);
