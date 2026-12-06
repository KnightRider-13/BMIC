// Builds the Salaah Tracker backgrounds from the photo of Bosmont Masjid: the day
// scene, a sunrise and an evening sky, a night scene with the minaret lit, a mask of
// the open sky (so the sun and moon pass behind the minaret and buildings) and the moon.
// Run from the project root: node scripts/prepare-tracker.mjs [--debug]
import fs from "node:fs";
import sharp from "sharp";

const SRC = "public/images/hero-palestine.webp";
const OUT = "public/images/masjid-sky";
const DEBUG = process.argv.includes("--debug");

/** The photo's size. */
const PW = 1675, PH = 939;
/** Sky added above the photo inside the frame, for headroom over the minaret. */
const HEAD = 260;
/** The frame the tracker positions things in (keep in step with src/lib/tracker.ts). */
const W = PW, H = PH + HEAD;
/** More sky above the frame, for tall phone screens. */
const MORE_SKY = 1500;

const clamp = (v) => Math.max(0, Math.min(255, v));

/** 1 where the photo shows open sky: flooded down from the top through blue sky and clouds. */
function findSky(px) {
  const sky = new Uint8Array(PW * PH), stack = [];
  const open = (p) => {
    const x = p % PW, y = (p / PW) | 0;
    const r = px[p * 3], g = px[p * 3 + 1], b = px[p * 3 + 2];
    const blue = b > 150 && b - r > 48 && b >= g;
    // Whitish cloud, above the rooflines and clear of the minaret (its dome, balcony and shaft).
    const minaret = y < 145 ? x > 266 && x < 396 : x > 286 && x < 388;
    const roofline = x > 1000 ? 440 : 470;
    const cloud = y < roofline && r + g + b > 520 && b >= r - 6 && !minaret;
    return y < 640 && (blue || cloud);
  };
  const push = (p) => {
    if (!sky[p] && open(p)) {
      sky[p] = 1;
      stack.push(p);
    }
  };
  for (let x = 0; x < PW; x++) push(x);
  while (stack.length) {
    const p = stack.pop(), x = p % PW;
    if (x > 0) push(p - 1);
    if (x < PW - 1) push(p + 1);
    if (p >= PW) push(p - PW);
    if (p < PW * (PH - 1)) push(p + PW);
  }
  return sky;
}

/** The sky's colour in each column near the top of the photo, where there is sky. */
function topSkyColours(px, sky) {
  const sum = new Float32Array(PW * 3), n = new Float32Array(PW);
  for (let y = 0; y < 24; y++)
    for (let x = 0; x < PW; x++) {
      const p = y * PW + x;
      // Clear sky only: no cloud.
      if (!sky[p] || px[p * 3] + px[p * 3 + 1] + px[p * 3 + 2] > 600) continue;
      n[x]++;
      for (let k = 0; k < 3; k++) sum[x * 3 + k] += px[p * 3 + k];
    }
  // The average clear sky colour, which columns with little clear sky lean towards.
  const all = [0, 1, 2].map((k) => sum.filter((_, i) => i % 3 === k).reduce((a, b) => a + b, 0) / n.reduce((a, b) => a + b, 0));
  // Spread across columns with no sky (the minaret), then smooth.
  const out = new Float32Array(PW * 3);
  for (let x = 0; x < PW; x++) {
    let wsum = 0;
    const acc = [0, 0, 0];
    for (let dx = -160; dx <= 160; dx += 2) {
      const sx = x + dx;
      if (sx < 0 || sx >= PW || !n[sx]) continue;
      const w = n[sx] * Math.exp(-(dx * dx) / (2 * 70 * 70));
      wsum += w;
      for (let k = 0; k < 3; k++) acc[k] += (sum[sx * 3 + k] / n[sx]) * w;
    }
    const lean = 400;
    for (let k = 0; k < 3; k++) out[x * 3 + k] = (acc[k] + all[k] * lean) / (wsum + lean);
  }
  return out;
}

/** The photo placed at the bottom of a taller canvas, with clear sky above it that darkens upward. */
function extend(px, top, rows, sky) {
  const out = new Float32Array(W * rows * 3);
  const offset = rows - PH;
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < W; x++) {
      const o = (y * W + x) * 3;
      if (y >= offset) {
        const p = ((y - offset) * PW + x) * 3;
        // The photo's top rows of sky fade in from the added sky, hiding the seam.
        const fadeIn = sky[p / 3] ? Math.min(1, (y - offset) / 70) : 1;
        for (let k = 0; k < 3; k++) out[o + k] = px[p + k] * fadeIn + top[x * 3 + k] * (1 - fadeIn);
      } else {
        const up = offset - y;
        const dark = 0.45 + 0.55 * Math.exp(-up / 900);
        const grain = Math.random() - 0.5;
        // Blend into the photo's own top rows over the first 40 rows.
        for (let k = 0; k < 3; k++) out[o + k] = top[x * 3 + k] * dark + grain;
      }
    }
  // Soften the seam where the added sky meets the photo (sky only).
  return out;
}

/** A sky gradient from `stops` (top to bottom, 0..1), with a warm glow centred at `glowX` (0..1). */
function paintSky(rows, stops, glow) {
  const out = new Float32Array(W * rows * 3);
  const horizon = rows - PH + 600; // the fence tops, in canvas rows
  for (let y = 0; y < rows; y++) {
    const t = Math.min(1, Math.max(0, 1 - (horizon - y) / 1100)); // 0 high up, 1 at the horizon
    let i = 0;
    while (i < stops.length - 2 && t > stops[i + 1][0]) i++;
    const [t0, c0] = stops[i], [t1, c1] = stops[i + 1];
    const u = Math.min(1, Math.max(0, (t - t0) / (t1 - t0)));
    for (let x = 0; x < W; x++) {
      const o = (y * W + x) * 3;
      let g = 0;
      if (glow) {
        const dx = (x / W - glow.x) * 1.6, dy = (horizon - y) / 700;
        g = glow.strength * Math.exp(-(dx * dx + dy * dy) * 2.2);
      }
      for (let k = 0; k < 3; k++) out[o + k] = c0[k] + (c1[k] - c0[k]) * u + (glow ? glow.colour[k] * g : 0) + (Math.random() - 0.5);
    }
  }
  return out;
}

/** The photo's buildings and ground over a new sky, with the buildings graded by `grade`. */
function compose(px, skyMask, skyPaint, rows, grade) {
  const out = Float32Array.from(skyPaint);
  const offset = rows - PH;
  for (let y = 0; y < PH; y++)
    for (let x = 0; x < PW; x++) {
      const p = y * PW + x, o = ((y + offset) * W + x) * 3;
      const s = skyMask[p] / 255;
      const graded = grade(px[p * 3], px[p * 3 + 1], px[p * 3 + 2], x, y);
      for (let k = 0; k < 3; k++) out[o + k] = skyPaint[o + k] * s + graded[k] * (1 - s);
    }
  return out;
}

const save = (data, rows, name, channels = 3) =>
  sharp(Buffer.from(Uint8ClampedArray.from(data, clamp)), { raw: { width: W, height: rows, channels } })
    .webp({ quality: channels === 4 ? 80 : 86, alphaQuality: 90 })
    .toFile(`${OUT}/${name}.webp`);

/** The near side of the moon, the way up it is seen from South Africa (from the KBW tracker). */
async function moon() {
  const N = 256, buf = Buffer.alloc(N * N * 4);
  const maria = [[-0.6,0.22,0.34],[-0.25,0.53,0.27],[0.27,0.45,0.17],[0.45,0.15,0.22],[0.8,0.29,0.1],[0.74,-0.12,0.15],[0.54,-0.26,0.1],[-0.25,-0.33,0.19],[-0.58,-0.4,0.11],[0.05,0.22,0.09],[-0.4,-0.05,0.2]];
  const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
  const noise = (x, y) => {
    const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, s = u * u * (3 - 2 * u), t = v * v * (3 - 2 * v);
    return (hash(i, j) * (1 - s) + hash(i + 1, j) * s) * (1 - t) + (hash(i, j + 1) * (1 - s) + hash(i + 1, j + 1) * s) * t;
  };
  const fbm = (x, y) => noise(x, y) * 0.5 + noise(x * 2.1, y * 2.1) * 0.27 + noise(x * 4.3, y * 4.3) * 0.15 + noise(x * 9, y * 9) * 0.08;
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++) {
      const u = ((i + 0.5) / N) * 2 - 1, v = ((j + 0.5) / N) * 2 - 1, d = Math.hypot(u, v);
      const wx = -u + (fbm(u * 5 + 9, v * 5) - 0.5) * 0.28, wy = v + (fbm(u * 5, v * 5 + 7) - 0.5) * 0.28;
      let dark = 0;
      for (const [x, y, s] of maria) dark = Math.max(dark, Math.min(1, Math.max(0, (s * 1.15 - Math.hypot(wx - x, wy - y)) / (s * 0.8))));
      const tx = -u + 0.14, ty = v + 0.68, td = Math.hypot(tx, ty);
      const rays = Math.pow(Math.abs(Math.cos(Math.atan2(ty, tx) * 4.5 + 0.4)), 14) * Math.max(0, 1 - td / 1.1) * 11 + Math.max(0, 1 - td / 0.09) * 30;
      const l = (212 + (fbm(u * 11, v * 11) - 0.5) * 80 - dark * 60 + rays) * (0.72 + 0.28 * Math.sqrt(Math.max(0, 1 - d * d)));
      const o = (j * N + i) * 4;
      [1.04, 1.0, 0.93].forEach((g, k) => { buf[o + k] = Math.max(0, Math.min(255, l * g)); });
      buf[o + 3] = Math.max(0, Math.min(1, (1 - d) * N / 2)) * 255;
    }
  await sharp(buf, { raw: { width: N, height: N, channels: 4 } }).webp({ quality: 92 }).toFile(`${OUT}/moon.webp`);
}

/** The minaret's windows and the porch light, which glow at night. */
const lit = (x, y) =>
  (x > 300 && x < 378 && y > 360 && y < 630 ? 1 : 0) + (x > 268 && x < 392 && y > 100 && y < 140 ? 0.5 : 0);

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const px = await sharp(SRC).removeAlpha().resize(PW, PH).raw().toBuffer();
  const skyBits = findSky(px);
  const skyMask = await sharp(Buffer.from(skyBits.map((s) => s * 255)), { raw: { width: PW, height: PH, channels: 1 } })
    .blur(0.8)
    .extractChannel(0)
    .raw()
    .toBuffer();

  const rows = HEAD + MORE_SKY + PH;
  const top = topSkyColours(px, skyBits);

  if (DEBUG) {
    const frame = extend(px, top, H, skyBits);
    for (let p = 0; p < PW * PH; p++)
      if (skyBits[p]) {
        const o = (p + HEAD * W) * 3;
        frame[o] = frame[o] * 0.5 + 255 * 0.5;
      }
    await sharp(Buffer.from(Uint8ClampedArray.from(frame, clamp)), { raw: { width: W, height: H, channels: 3 } })
      .png()
      .toFile(process.argv[process.argv.indexOf("--debug") + 1] ?? "tracker-debug.png");
    console.log("debug frame written");
    return;
  }

  // Day: the photo as it is, with clear sky above.
  const day = extend(px, top, rows, skyBits);

  // Sunrise and evening: warm skies, the glow low on the left (east) or the right (west).
  const warmStops = [
    [0, [18, 26, 58]],
    [0.45, [62, 66, 116]],
    [0.75, [196, 110, 96]],
    [1, [250, 178, 112]],
  ];
  const warmGrade = (r, g, b) => [r * 0.74 + 12, g * 0.6 + 4, b * 0.52 + 6];
  const sunrise = compose(px, skyMask, paintSky(rows, warmStops, { x: 0.12, colour: [255, 150, 70], strength: 0.55 }), rows, warmGrade);
  const evening = compose(px, skyMask, paintSky(rows, warmStops, { x: 0.9, colour: [255, 120, 60], strength: 0.6 }), rows, warmGrade);

  // Night: deep navy sky with stars, the buildings dimmed, the minaret lit.
  const nightSky = paintSky(rows, [[0, [3, 6, 16]], [0.6, [10, 18, 40]], [1, [26, 38, 70]]]);
  for (let i = 0; i < 900; i++) {
    const x = Math.floor(Math.random() * W), y = Math.floor(Math.random() * (rows - PH + 560));
    const v = 120 + Math.random() * 135;
    for (let k = 0; k < 3; k++) nightSky[(y * W + x) * 3 + k] = v;
  }
  const night = compose(px, skyMask, nightSky, rows, (r, g, b, x, y) => {
    // Only the amber window panes glow, not the concrete between them.
    const glow = lit(x, y) * Math.min(1, Math.max(0, (r - b - 10) / 40));
    const base = [r * 0.13 + 4, g * 0.18 + 8, b * 0.32 + 20];
    if (!glow) return base;
    const warm = [Math.min(255, r * 0.9 + 30), g * 0.62 + 10, b * 0.3];
    return base.map((v, k) => v * (1 - glow * 0.6) + warm[k] * glow * 0.6);
  });

  // The open sky in the frame, so the sun and moon can pass behind the minaret and buildings.
  const alpha = Buffer.alloc(W * H * 4, 255);
  for (let p = 0; p < PW * PH; p++) alpha[(p + HEAD * W) * 4 + 3] = skyMask[p];

  await Promise.all([
    save(day, rows, "day"),
    save(sunrise, rows, "sunrise"),
    save(evening, rows, "evening"),
    save(night, rows, "night"),
    save(alpha, H, "sky-mask", 4),
    moon(),
  ]);
  console.log(`Tracker images written to ${OUT} (${W} x ${rows}; the frame is the bottom ${H} rows)`);
})();
