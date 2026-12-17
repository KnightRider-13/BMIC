// Builds the Salaah Tracker backgrounds from the two photos of Bosmont Masjid, by day and by
// night: the day scene, a sunrise and an evening sky (the day photo under painted skies), the
// night scene, a mask of the open sky in each photo (so the sun and moon pass behind the minaret
// and buildings) and the moon.
// Run from the project root: node scripts/prepare-tracker.mjs [--debug <file>]
import fs from "node:fs";
import sharp from "sharp";

const DAY = "originals/public-images/Bosmont Islamic School in Daylight.png";
const NIGHT = "originals/public-images/BMIC School Under the Crescent Moon.png";
const OUT = "public/images/tracker";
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

/** How high the rooftops, the trees and the minaret's balcony reach in the photos, by column. */
const roofline = (x) => (x < 255 ? 540 : x < 395 ? 0 : x < 680 ? 540 : x < 1060 ? 505 : 340);

/** Open sky by day: blue, or whitish cloud above the rooftops. */
const daySky = (r, g, b, x, y) =>
  (b > 150 && b - r > 48 && b >= g) || (y < roofline(x) && r + g + b > 520 && b >= r - 6);

/** Open sky by night: navy, and the clouds in it, which are bluer than the trees and the lit buildings
 * and darker than the moonlit dome. */
const nightSky = (r, g, b) => r < 90 && b >= 36 && b - r >= 26 && b - g >= 18;

/** Stars and other specks, up to this many pixels, inside the sky are sky. */
const SPECK = 90;

/** 1 where the photo shows open sky: flooded down from the top through `isSky`. */
function findSky(px, isSky) {
  const sky = new Uint8Array(PW * PH), stack = [];
  const open = (p) => {
    const x = p % PW, y = (p / PW) | 0;
    return y < 640 && isSky(px[p * 3], px[p * 3 + 1], px[p * 3 + 2], x, y);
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
  // Fill in the specks: small shapes with sky all round them.
  const seen = new Uint8Array(PW * PH);
  for (let start = 0; start < seen.length; start++) {
    if (seen[start] || sky[start]) continue;
    const shape = [start];
    seen[start] = 1;
    let edge = false;
    for (let n = 0; n < shape.length && shape.length <= SPECK; n++) {
      const p = shape[n], x = p % PW;
      if (x === 0 || x === PW - 1 || p < PW || p >= PW * (PH - 1)) edge = true;
      for (const q of [x > 0 ? p - 1 : -1, x < PW - 1 ? p + 1 : -1, p - PW, p + PW])
        if (q >= 0 && q < PW * PH && !seen[q] && !sky[q]) {
          seen[q] = 1;
          shape.push(q);
        }
    }
    if (!edge && shape.length <= SPECK) for (const p of shape) sky[p] = 1;
  }
  return sky;
}

/**
 * The photos cut the top of the minaret's dome off. Rounds it off above the photo, in `canvas`
 * (`rows` high, the photo at the bottom), from the curve of the dome's sides in the top rows.
 */
function roundDome(px, sky, canvas, rows) {
  const offset = rows - PH;
  const span = (y) => {
    let left = -1, right = -1;
    for (let x = 270; x < 390; x++)
      if (!sky[y * PW + x]) {
        if (left < 0) left = x;
        right = x;
      }
    return left < 0 ? null : { y, centre: (left + right) / 2, half: (right - left) / 2 };
  };
  // The dome is an ellipse: its widest row, and the row the photo cuts it at.
  let widest = span(0);
  for (let y = 1; y < 60; y++) {
    const row = span(y);
    if (row && row.half > widest.half) widest = row;
  }
  const top = span(2);
  const a = widest.half, b = (widest.y - top.y) / Math.sqrt(1 - (top.half / a) ** 2);
  for (let y = top.y - 1; y > widest.y - b; y--) {
    const half = a * Math.sqrt(Math.max(0, 1 - ((widest.y - y) / b) ** 2));
    if (half < 0.5) break;
    const centre = top.centre;
    for (let x = Math.floor(centre - half - 1); x <= Math.ceil(centre + half + 1); x++) {
      const cover = Math.min(1, Math.max(0, half + 0.5 - Math.abs(x - centre)));
      // The colour of the dome's top row, squeezed to this row's width.
      const from = Math.round(centre + ((x - centre) * top.half) / half);
      const o = ((y + offset) * W + x) * 3, p = (top.y * PW + from) * 3;
      for (let k = 0; k < 3; k++) canvas[o + k] = canvas[o + k] * (1 - cover) + px[p + k] * cover;
    }
  }
}

/**
 * The night photo is drawn a little differently: everything is about 2 pixels to the right, and its
 * minaret leans a little more, up to 15 pixels to the right at the top. Moves it onto the day
 * photo, so the two don't show double while one fades into the other. The minaret is moved by a
 * straight slant, so that it stays straight.
 */
function alignToDay(night, day) {
  const edges = (px) => {
    const g = new Float32Array(PW * PH);
    const grey = (p) => px[p * 3] + px[p * 3 + 1] + px[p * 3 + 2];
    for (let y = 1; y < PH - 1; y++)
      for (let x = 1; x < PW - 1; x++) {
        const p = y * PW + x;
        g[p] = Math.abs(grey(p + 1) - grey(p - 1)) + Math.abs(grey(p + PW) - grey(p - PW));
      }
    return g;
  };
  const a = edges(day), b = edges(night);
  /** How far the night photo's [left, right) x [top, bottom) has moved, and how sure that is. */
  const moved = (left, right, top, bottom, reach) => {
    let best = -1, at = [0, 0];
    for (let dy = -reach; dy <= reach; dy++)
      for (let dx = -reach - 4; dx <= reach + 4; dx++) {
        let sum = 0, aa = 0, bb = 0;
        for (let y = top; y < bottom; y += 2)
          for (let x = left; x < right; x += 2) {
            const u = a[y * PW + x], v = b[(y + dy) * PW + x + dx];
            sum += u * v;
            aa += u * u;
            bb += v * v;
          }
        const score = sum / (Math.sqrt(aa * bb) + 1e-9);
        if (score > best) {
          best = score;
          at = [dx, dy];
        }
      }
    return { dx: at[0], dy: at[1], score: best };
  };
  const MINARET = [230, 430];

  // Everything else: the usual move of the buildings, fences and trees.
  const parts = [];
  for (let y = 420; y < 880; y += 60)
    for (let x = 60; x < PW - 60; x += 80) if (x < MINARET[0] - 40 || x > MINARET[1] + 40) parts.push(moved(x - 30, x + 30, y - 30, y + 30, 8));
  const middle = (list) => list.sort((p, q) => p - q)[list.length >> 1];
  const sure = parts.filter((p) => p.score > 0.5);
  const usual = [middle(sure.map((p) => p.dx)), middle(sure.map((p) => p.dy))];

  // The minaret: its move along its height, row by row, fitted with a straight line.
  // The dome sits further right again: it is moved on its own, down to the narrow neck under it.
  const DOME = 75;
  const dome = moved(MINARET[0] + 10, MINARET[1] - 10, 4, 64, 4).dx;
  const rows = [];
  for (let y = DOME + 15; y < 620; y += 20) {
    const m = moved(MINARET[0] + 10, MINARET[1] - 10, y - 10, y + 10, 4);
    if (m.score > 0.45) rows.push({ y, dx: m.dx, weight: m.score });
  }
  let sw = 0, sy = 0, sx = 0, syy = 0, sxy = 0;
  for (const { y, dx, weight } of rows) {
    sw += weight;
    sy += weight * y;
    sx += weight * dx;
    syy += weight * y * y;
    sxy += weight * y * dx;
  }
  const slope = (sw * sxy - sy * sx) / (sw * syy - sy * sy);
  const base = (sx - slope * sy) / sw;

  const out = Buffer.alloc(night.length);
  const sample = (x, y, k) => {
    const x0 = Math.max(0, Math.min(PW - 2, Math.floor(x))), y0 = Math.max(0, Math.min(PH - 2, Math.floor(y)));
    const u = Math.min(1, Math.max(0, x - x0)), v = Math.min(1, Math.max(0, y - y0));
    const at = (xx, yy) => night[(yy * PW + xx) * 3 + k];
    return (at(x0, y0) * (1 - u) + at(x0 + 1, y0) * u) * (1 - v) + (at(x0, y0 + 1) * (1 - u) + at(x0 + 1, y0 + 1) * u) * v;
  };
  for (let y = 0; y < PH; y++) {
    // Down to where the minaret meets the buildings, then the usual move.
    const neck = Math.min(1, Math.max(0, (y - (DOME - 12)) / 24));
    const lean = y < 640 ? dome + (base + slope * y - dome) * neck * neck * (3 - 2 * neck) : usual[0];
    for (let x = 0; x < PW; x++) {
      // The slant inside the minaret's columns, easing into the usual move either side of them.
      const inside = Math.min(1, Math.max(0, Math.min(x - (MINARET[0] - 50), MINARET[1] + 50 - x) / 50));
      const ease = inside * inside * (3 - 2 * inside);
      const dx = usual[0] + (lean - usual[0]) * ease;
      for (let k = 0; k < 3; k++) out[(y * PW + x) * 3 + k] = Math.round(sample(x + dx, y + usual[1], k));
    }
  }
  console.log(`night photo moved by ${usual}, its dome by ${dome}, its minaret by ${(base + slope * DOME).toFixed(1)} at the top to ${(base + slope * 620).toFixed(1)} at the bottom`);
  return out;
}

/** Paints over the photo's own crescent: the night scene's sky, smoothly, from the sky around it. */
function removeCrescent(px) {
  let x0 = PW, y0 = PH, x1 = 0, y1 = 0;
  for (let y = 30; y < 200; y++)
    for (let x = 1300; x < 1550; x++) {
      const p = (y * PW + x) * 3;
      if (px[p] + px[p + 1] + px[p + 2] > 330) {
        x0 = Math.min(x0, x);
        x1 = Math.max(x1, x);
        y0 = Math.min(y0, y);
        y1 = Math.max(y1, y);
      }
    }
  // Its glow too.
  const pad = 18;
  x0 -= pad; y0 -= pad; x1 += pad; y1 += pad;
  const at = (x, y, k) => px[(y * PW + x) * 3 + k];
  for (let y = y0 + 1; y < y1; y++)
    for (let x = x0 + 1; x < x1; x++) {
      const u = (x - x0) / (x1 - x0), v = (y - y0) / (y1 - y0);
      for (let k = 0; k < 3; k++) {
        const edges = (1 - v) * at(x, y0, k) + v * at(x, y1, k) + (1 - u) * at(x0, y, k) + u * at(x1, y, k);
        const corners = (1 - u) * (1 - v) * at(x0, y0, k) + u * (1 - v) * at(x1, y0, k) + (1 - u) * v * at(x0, y1, k) + u * v * at(x1, y1, k);
        px[(y * PW + x) * 3 + k] = Math.max(0, Math.min(255, edges - corners + (Math.random() - 0.5) * 2));
      }
    }
  return [x0, y0, x1, y1];
}

/** Stars in the sky added above a night photo, as faint and as many as the photo's own. */
function addStars(canvas, rows) {
  const above = rows - PH;
  for (let i = 0; i < above * 0.5; i++) {
    const x = Math.floor(Math.random() * W), y = Math.floor(Math.random() * above);
    const v = 0.35 + Math.random() ** 3 * 0.65;
    for (let k = 0; k < 3; k++) {
      const o = (y * W + x) * 3 + k;
      canvas[o] = canvas[o] + (235 - canvas[o]) * v;
    }
  }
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
  // Each column starts as the photo's own sky above it, and evens out higher up, so they don't streak.
  const even = [0, 1, 2].map((k) => top.filter((_, i) => i % 3 === k).reduce((a, b) => a + b, 0) / W);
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
        const t = 1 - Math.exp(-up / 160);
        for (let k = 0; k < 3; k++) out[o + k] = (top[x * 3 + k] * (1 - t) + even[k] * t) * dark + grain;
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

/** A photo as raw pixels, and where it shows open sky. */
async function load(file, isSky) {
  const px = await sharp(file).removeAlpha().resize(PW, PH).raw().toBuffer();
  const bits = findSky(px, isSky);
  const mask = await sharp(Buffer.from(bits.map((s) => s * 255)), { raw: { width: PW, height: PH, channels: 1 } })
    .blur(0.8)
    .extractChannel(0)
    .raw()
    .toBuffer();
  return { px, bits, mask };
}

/** The open sky in the frame, so the sun and moon can pass behind the minaret and buildings. */
const skyAlpha = (mask) => {
  const alpha = Buffer.alloc(W * H * 4, 255);
  for (let p = 0; p < PW * PH; p++) alpha[(p + HEAD * W) * 4 + 3] = mask[p];
  return alpha;
};

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const day = await load(DAY, daySky);
  const nightPx = alignToDay(await sharp(NIGHT).removeAlpha().resize(PW, PH).raw().toBuffer(), day.px);
  const crescent = removeCrescent(nightPx);
  const nightBits = findSky(nightPx, nightSky);
  const night = {
    px: nightPx,
    bits: nightBits,
    mask: await sharp(Buffer.from(nightBits.map((s) => s * 255)), { raw: { width: PW, height: PH, channels: 1 } })
      .blur(0.8)
      .extractChannel(0)
      .raw()
      .toBuffer(),
  };
  const rows = HEAD + MORE_SKY + PH;

  if (DEBUG) {
    const out = process.argv[process.argv.indexOf("--debug") + 1] ?? "tracker-debug.png";
    for (const [name, scene] of [["day", day], ["night", night]]) {
      const frame = extend(scene.px, topSkyColours(scene.px, scene.bits), H, scene.bits);
      roundDome(scene.px, scene.bits, frame, H);
      for (let p = 0; p < PW * PH; p++)
        if (scene.bits[p]) {
          const o = (p + HEAD * W) * 3;
          frame[o] = frame[o] * 0.4 + 255 * 0.6;
        }
      await sharp(Buffer.from(Uint8ClampedArray.from(frame, clamp)), { raw: { width: W, height: H, channels: 3 } })
        .png()
        .toFile(out.replace(/(\.png)?$/, `-${name}.png`));
    }
    console.log("debug frames written; the crescent was at", crescent);
    return;
  }

  // Day: the photo as it is, with clear sky above.
  const dayScene = extend(day.px, topSkyColours(day.px, day.bits), rows, day.bits);
  roundDome(day.px, day.bits, dayScene, rows);

  // Sunrise and evening: the day photo under warm skies, the glow low on the left (east) or the right (west).
  const warmStops = [
    [0, [18, 26, 58]],
    [0.45, [62, 66, 116]],
    [0.75, [196, 110, 96]],
    [1, [250, 178, 112]],
  ];
  const warmGrade = (r, g, b) => [r * 0.74 + 12, g * 0.6 + 4, b * 0.52 + 6];
  const warm = (glow) => {
    const scene = compose(day.px, day.mask, paintSky(rows, warmStops, glow), rows, warmGrade);
    roundDome(day.px.map((v, i) => warmGrade(...[0, 1, 2].map((k) => day.px[i - (i % 3) + k]))[i % 3]), day.bits, scene, rows);
    return scene;
  };
  const sunrise = warm({ x: 0.12, colour: [255, 150, 70], strength: 0.55 });
  const evening = warm({ x: 0.9, colour: [255, 120, 60], strength: 0.6 });

  // Night: the night photo as it is, with starry sky above.
  const nightScene = extend(night.px, topSkyColours(night.px, night.bits), rows, night.bits);
  addStars(nightScene, rows);
  roundDome(night.px, night.bits, nightScene, rows);

  await Promise.all([
    save(dayScene, rows, "day"),
    save(sunrise, rows, "sunrise"),
    save(evening, rows, "evening"),
    save(nightScene, rows, "night"),
    save(skyAlpha(day.mask), H, "sky-mask", 4),
    save(skyAlpha(night.mask), H, "sky-mask-night", 4),
    moon(),
  ]);
  console.log(`Tracker images written to ${OUT} (${W} x ${rows}; the frame is the bottom ${H} rows)`);
})();
