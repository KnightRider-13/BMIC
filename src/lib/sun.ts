import { salaahSettings as s } from "./site";

const rad = Math.PI / 180;
const sin = (d: number) => Math.sin(d * rad);
const cos = (d: number) => Math.cos(d * rad);
const clamp = (x: number) => Math.min(1, Math.max(-1, x));

/**
 * The sun's height through one day at the masjid, plus calculated salaah times
 * for when the official timetable can't be reached. `dayUtc` is the date at
 * 00:00 UTC in milliseconds; times are minutes after local midnight.
 */
export function sunDay(dayUtc: number) {
  // Days since J2000, taken at local midday.
  const d = dayUtc / 86400000 + (12 - s.utcOffset) / 24 - 10957.5;
  const g = 357.529 + 0.98560028 * d;
  const q = 280.459 + 0.98564736 * d;
  const l = q + 1.915 * sin(g) + 0.02 * sin(2 * g);
  const e = 23.439 - 0.00000036 * d;
  const declination = Math.asin(sin(e) * sin(l)) / rad;
  const ra = Math.atan2(cos(e) * sin(l), cos(l)) / rad;
  const eqt = ((((q - ra + 180) % 360) + 360) % 360) - 180; // degrees
  const noon = (12 + s.utcOffset - (s.longitude + eqt) / 15) * 60;

  /** Minutes between midday and the sun standing at `altitude` degrees. */
  const until = (altitude: number) =>
    (Math.acos(
      clamp((sin(altitude) - sin(s.latitude) * sin(declination)) / (cos(s.latitude) * cos(declination))),
    ) /
      rad) *
    4;
  const asr = (shadow: number) =>
    Math.ceil(
      noon + until(Math.atan(1 / (shadow + Math.tan(Math.abs(s.latitude - declination) * rad))) / rad),
    );
  const fajr = Math.ceil(noon - until(-18));
  const sunset = noon + until(-0.833);

  return {
    altitude: (minutes: number) =>
      Math.asin(
        clamp(
          sin(s.latitude) * sin(declination) +
            cos(s.latitude) * cos(declination) * cos((minutes - noon) / 4),
        ),
      ) / rad,
    times: {
      sehri: fajr - 5,
      fajr,
      sunrise: Math.floor(noon - until(-0.833)),
      ishraaq: Math.floor(noon - until(-0.833)) + 15,
      zawaal: Math.floor(noon),
      zuhr: Math.ceil(noon + 5),
      asrShafi: asr(1),
      asrHanafi: asr(2),
      sunset: Math.ceil(sunset),
      maghrib: Math.ceil(sunset + 3),
      isha: Math.ceil(noon + until(-18)),
    },
  };
}

/**
 * The moon's phase at a moment (UTC, in ms): 0 new, 0.25 first quarter, 0.5
 * full, 0.75 last quarter. Uses the main terms of Meeus' lunar theory.
 */
export function moonPhase(utc: number) {
  const c = (utc / 86400000 - 10957.5) / 36525;
  const d = 297.8501921 + 445267.1114034 * c; // mean distance from the sun
  const m = 357.5291092 + 35999.0502909 * c; // sun's anomaly
  const n = 134.9633964 + 477198.8675055 * c; // moon's anomaly
  const angle =
    d +
    6.289 * sin(n) -
    2.1 * sin(m) +
    1.274 * sin(2 * d - n) +
    0.658 * sin(2 * d) +
    0.214 * sin(2 * n) +
    0.11 * sin(d);
  return (((angle / 360) % 1) + 1) % 1;
}
