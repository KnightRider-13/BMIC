"use client";

import Image from "next/image";
import { useHijriDates, useMasjidTime } from "@/lib/clock";
import { asrOf, currentSalaah, formatTime, timesFor, type Timetable } from "@/lib/salaah";
import { jamaatDelay, salaahSettings } from "@/lib/site";
import { moonPhase, sunDay } from "@/lib/sun";
import { SalaahBoard } from "./SalaahBoard";

/*
 * The scene is the photos of Bosmont Masjid by day and by night (see scripts/prepare-tracker.mjs), in a frame of
 * FRAME_W x FRAME_H with more sky above it for tall screens. The sun travels an arc over the
 * masjid, rising from behind the minaret.
 */
const FRAME_W = 1675;
const FRAME_H = 1199;
/** The arc's centre and radius, in the frame's pixels. */
const CX = 860;
const CY = 860;
const R = 580;

const fade = (from: number, to: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

const mix = (a: number[], b: number[], t: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(" ")})`;

/** A point on the arc over the masjid, from 0 degrees (left end) to 180 (right end), in the frame's pixels. */
function arc(degrees: number) {
  const angle = (degrees * Math.PI) / 180;
  return { x: CX - R * Math.cos(angle), y: CY - R * Math.sin(angle) };
}

/** How far up the arc Fajr and Isha are, level with each other at its two ends. */
const ENDS = 12;

/** How far up it the sun and moon rise and set. */
const RISE = 22;

/** Where the sun or moon stands, 0 = rising to 1 = setting. */
const skyPosition = (progress: number) => arc(RISE + (180 - 2 * RISE) * progress);

export function SalaahTracker({ timetable }: { timetable: Timetable }) {
  const hijriDates = useHijriDates();
  const clock = useMasjidTime();
  const date = clock?.date ?? 0;
  const time = clock?.minutes ?? 0;
  const times = timesFor(timetable, date);
  const altitude = sunDay(date).altitude(time);
  // The sun crosses from sunrise to sunset. The moon takes over at sunset and keeps
  // moving right, through midnight, until the sun rises on the left. They fade into
  // each other during twilight.
  const dayLength = times.sunset - times.sunrise;
  const sunAt = (minutes: number) => skyPosition((minutes - times.sunrise) / dayLength);
  const moonAt = skyPosition(((time - times.sunset + 1440) % 1440) / (1440 - dayLength));
  const sunlight = fade(-6, -0.5, altitude);
  const moonlight = fade(-1, -6, altitude);
  // A dot goes faint under the sun or moon, so they show almost whole.
  const bodies = [
    ...(sunlight > 0 ? [{ ...sunAt(time), opacity: sunlight }] : []),
    ...(moonlight > 0 ? [{ ...moonAt, opacity: moonlight }] : []),
  ];
  const clear = (x: number, y: number) =>
    Math.min(1, ...bodies.map((b) => 1 - 0.65 * b.opacity * (1 - fade(32, 80, Math.hypot(b.x - x, b.y - y)))));

  // Every salaah is on the sun's path, with Fajr before it rises and Isha after it has set.
  // Fajr ends at sunrise and Asr at sunset; the others end when the next salaah comes in.
  const asr = asrOf(times);
  const tomorrow = timesFor(timetable, date + 86400000);
  const nextFajr = time < times.fajr ? times.fajr : tomorrow.fajr + 1440;
  const spots = [
    { name: "Fajr", start: times.fajr, end: times.sunrise, ...arc(ENDS) },
    { name: "Zuhr", start: times.zuhr, end: asr, ...sunAt(times.zuhr) },
    { name: "Asr", start: asr, end: times.sunset, ...sunAt(asr) },
    { name: "Maghrib", start: times.maghrib, end: times.isha, ...sunAt(times.maghrib) },
    { name: "Isha", start: times.isha, end: nextFajr, ...arc(180 - ENDS) },
  ];
  const current = currentSalaah(times, time);
  // Isha is alone through the night, from its jamaat until Fajr joins it an hour before
  // it starts. Fajr is then alone until sunrise brings the rest.
  const night = time >= times.isha + jamaatDelay.Isha || time < times.fajr - 60;
  const beforeSunrise = time < times.sunrise;
  const now = spots.find((s) => s.name === current);
  const left = now ? formatLeft((now.end - time) * 60 - (clock?.seconds ?? 0)) : null;
  const shown = spots.filter((s) => (night ? s.name === "Isha" : !beforeSunrise || s.name === "Fajr" || s.name === current));

  const layers = [
    { src: "sunrise", opacity: 1 },
    { src: "evening", opacity: time > (times.sunrise + times.sunset) / 2 ? 1 : 0 },
    { src: "day", opacity: fade(3, 16, altitude) },
    // Night comes in from sunset and is whole by the time the sun is 8 degrees down.
    { src: "night", opacity: fade(-1, -8, altitude) },
  ];

  return (
    <section className="tracker-section" aria-labelledby="tracker-title">
      <div className="tracker">
        <h1 id="tracker-title" className="sr-only">
          Salaah Tracker
        </h1>

        <div className="tracker-scene">
          <div className={`tracker-picture${clock ? " is-ready" : ""}`}>
            {/* The pictures carry more sky above the frame, for tall screens. */}
            <div className="tracker-layers">
              {layers.map((layer) => (
                <Image
                  key={layer.src}
                  src={`/images/tracker/${layer.src}.webp`}
                  alt=""
                  fill
                  loading="eager"
                  sizes="(min-width: 1024px) 80vw, 140vw"
                  style={{ opacity: layer.opacity }}
                />
              ))}
            </div>
            {sunlight > 0 && <Sun {...sunAt(time)} altitude={altitude} opacity={sunlight} />}
            {moonlight > 0 && (
              <Moon {...moonAt} phase={moonPhase(date + (time - salaahSettings.utcOffset * 60) * 60000)} opacity={moonlight} />
            )}
            {/* The path the sun and moon follow. */}
            <svg viewBox={`0 0 ${FRAME_W} ${FRAME_H}`} aria-hidden="true" className="tracker-svg">
              <path
                d={`M${arc(ENDS).x} ${arc(ENDS).y}A${R} ${R} 0 0 1 ${arc(180 - ENDS).x} ${arc(180 - ENDS).y}`}
                fill="none"
                stroke="#fff"
                strokeWidth="2.5"
                strokeOpacity="0.5"
                strokeDasharray="2 10"
                strokeLinecap="round"
              />
            </svg>
            {shown.map((s) => (
              <Spot key={s.name} {...s} left={s === now ? left : null} dot={clear(s.x, s.y)} />
            ))}
          </div>

          <p className="tracker-note">
            General start times for the {salaahSettings.place} area. Our masjid&apos;s times may differ.
          </p>

          {/* Phones have a tall sky, with room for what matters most. */}
          {clock && (
            <div className="tracker-phone">
              <p className="tracker-phone-time">{formatTime(time)}</p>
              {now && (
                <>
                  <p className="tracker-phone-salaah">{now.name}</p>
                  <p className="tracker-phone-left">ends in {left}</p>
                </>
              )}
            </div>
          )}
        </div>

        <div className="tracker-panel">
          <SalaahBoard clock={clock} times={clock && times} tomorrow={tomorrow} hijriDates={hijriDates} />
        </div>
      </div>
    </section>
  );
}

const formatLeft = (seconds: number) => `${formatTime(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

/** A salaah's place on the sun's path, with its timer. */
function Spot({
  name,
  start,
  x,
  y,
  left,
  dot,
}: {
  name: string;
  start: number;
  x: number;
  y: number;
  /** How long until its time ends, if it is now. */
  left: string | null;
  /** How much of the dot shows: faint under the sun or moon. */
  dot: number;
}) {
  return (
    <div
      className={`tracker-spot spot-${name.toLowerCase()}${left === null ? "" : " is-now"}`}
      style={{ left: `${(x / FRAME_W) * 100}%`, top: `${(y / FRAME_H) * 100}%` }}
    >
      <span className="tracker-dot" style={{ opacity: dot }} />
      <div className="tracker-label">
        {name}
        <span>{formatTime(start)}</span>
        {left !== null && <span className="tracker-left">ends in {left}</span>}
      </div>
    </div>
  );
}

/**
 * Light added onto the photo. `behind` keeps it to the sky, behind the minaret and buildings, of
 * the day photo or, for the moon, of the night photo, whose minaret stands a little to the right.
 */
function SkyLight({
  behind,
  opacity,
  children,
}: {
  behind?: "day" | "night";
  opacity: number;
  children: React.ReactNode;
}) {
  return (
    <svg
      viewBox={`0 0 ${FRAME_W} ${FRAME_H}`}
      aria-hidden="true"
      className={`tracker-svg tracker-light${behind ? ` sky-mask sky-mask-${behind}` : ""}`}
      style={{ opacity }}
    >
      {children}
    </svg>
  );
}

type Body = { x: number; y: number; opacity: number };

function Sun({ x, y, altitude, opacity }: Body & { altitude: number }) {
  // Deep orange at the horizon, through gold, to white overhead.
  const high = fade(0, 28, altitude);
  const glow = mix([255, 92, 18], [255, 238, 196], high);
  const disc = mix([255, 176, 74], [255, 253, 244], fade(0, 18, altitude));
  const radius = 36 - 8 * high;

  return (
    <>
      <SkyLight opacity={opacity}>
        <radialGradient id="sun-haze">
          <stop offset="0" stopColor={glow} stopOpacity="0.5" />
          <stop offset="0.35" stopColor={glow} stopOpacity="0.17" />
          <stop offset="1" stopColor={glow} stopOpacity="0" />
        </radialGradient>
        <circle cx={x} cy={y} r="420" fill="url(#sun-haze)" />
      </SkyLight>
      <SkyLight behind="day" opacity={opacity}>
        <radialGradient id="sun-corona">
          <stop offset="0" stopColor={disc} />
          <stop offset="0.2" stopColor={disc} stopOpacity="0.75" />
          <stop offset="0.45" stopColor={glow} stopOpacity="0.28" />
          <stop offset="1" stopColor={glow} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sun-disc">
          <stop offset="0.72" stopColor={disc} />
          <stop offset="1" stopColor={disc} stopOpacity="0" />
        </radialGradient>
        <circle cx={x} cy={y} r={radius * 4.2} fill="url(#sun-corona)" />
        <circle cx={x} cy={y} r={radius * 1.15} fill="url(#sun-disc)" />
      </SkyLight>
    </>
  );
}

/** The moon in its real phase for the date, as seen from the southern hemisphere. */
function Moon({ x, y, phase: age, opacity }: Body & { phase: number }) {
  const r = 32;
  const waxing = age < 0.5;
  const phase = waxing ? age : 1 - age; // 0 new, 0.5 full
  const edge = Math.abs(Math.cos(2 * Math.PI * phase)) * r;
  const lit = `M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${edge} ${r} 0 0 ${phase < 0.25 ? 0 : 1} 0 ${-r}Z`;
  const brightness = 0.35 + phase * 1.3;

  return (
    <SkyLight behind="night" opacity={opacity}>
      <defs>
        <radialGradient id="moon-glow">
          <stop offset="0.12" stopColor="#cfdcff" stopOpacity={0.4 * brightness} />
          <stop offset="0.4" stopColor="#9fb8f0" stopOpacity={0.12 * brightness} />
          <stop offset="1" stopColor="#9fb8f0" stopOpacity="0" />
        </radialGradient>
        <filter id="moon-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.1" />
        </filter>
        <mask id="moon-phase" x={-r - 4} y={-r - 4} width={2 * r + 8} height={2 * r + 8} maskUnits="userSpaceOnUse">
          <path d={lit} fill="#fff" filter="url(#moon-soft)" transform={waxing ? "scale(-1 1)" : undefined} />
        </mask>
      </defs>
      <g transform={`translate(${x} ${y})`}>
        <circle r="180" fill="url(#moon-glow)" />
        <image href="/images/tracker/moon.webp" x={-r} y={-r} width={2 * r} height={2 * r} opacity="0.12" />
        <image
          href="/images/tracker/moon.webp"
          x={-r}
          y={-r}
          width={2 * r}
          height={2 * r}
          mask="url(#moon-phase)"
          style={{ filter: "brightness(1.2)" }}
        />
      </g>
    </SkyLight>
  );
}
