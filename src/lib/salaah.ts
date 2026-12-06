// Salaah windows and the masjid's athaan and jamaat times, from the KBW site's salaah logic.
import { jamaatDelay, masjidTimes, salaahSettings } from "./site";
import { sunDay } from "./sun";

/** "MM-DD" -> that day's times, space separated, in the order of `keys` (see scripts/update-timetable.mjs). */
export type Timetable = Record<string, string>;

const keys = [
  "sehri",
  "fajr",
  "sunrise",
  "ishraaq",
  "zawaal",
  "zuhr",
  "asrShafi",
  "asrHanafi",
  "sunset",
  "maghrib",
  "isha",
] as const;

/** Minutes after midnight. */
export type DayTimes = Record<(typeof keys)[number], number>;

/** Times for a date (00:00 UTC, in ms): official if we have them, else calculated. */
export function timesFor(timetable: Timetable | null, date: number): DayTimes {
  const row = timetable?.[new Date(date).toISOString().slice(5, 10)];
  if (!row) return sunDay(date).times;
  const minutes = row.split(" ").map((t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3)));
  return Object.fromEntries(keys.map((key, i) => [key, minutes[i]])) as DayTimes;
}

export const asrOf = (t: DayTimes) => (salaahSettings.asr === "hanafi" ? t.asrHanafi : t.asrShafi);

/** The salaah whose time it is now, or null between salaah times. */
export function currentSalaah(t: DayTimes, now: number) {
  if (now >= t.isha || now < t.fajr) return "Isha";
  if (now >= t.maghrib) return "Maghrib";
  if (now >= asrOf(t)) return now < t.sunset ? "Asr" : null;
  if (now >= t.zuhr) return "Zuhr";
  return now < t.sunrise ? "Fajr" : null;
}

export const salaahNames = ["Fajr", "Zuhr", "Asr", "Maghrib", "Isha"] as const;
export type SalaahName = (typeof salaahNames)[number];

export type MasjidTimes = typeof masjidTimes;

/** When a salaah's time starts and ends. Isha's end is the next morning, past 1440. */
export function salaahWindow(t: DayTimes, name: SalaahName) {
  return {
    Fajr: { start: t.fajr, end: t.sunrise },
    Zuhr: { start: t.zuhr, end: asrOf(t) },
    Asr: { start: asrOf(t), end: t.sunset },
    Maghrib: { start: t.maghrib, end: t.isha },
    Isha: { start: t.isha, end: t.fajr + 1440 },
  }[name];
}

const parseTime = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));

/** The masjid's athaan and jamaat: as set in site.ts, else worked out from the day's times. */
export function masjidSalaah(t: DayTimes, set: MasjidTimes, name: SalaahName) {
  const ownAthaan = set[`${name}Athaan`];
  const ownJamaat = set[`${name}Jamaat`];
  const athaan = ownAthaan ? parseTime(ownAthaan) : salaahWindow(t, name).start;
  return { athaan, jamaat: ownJamaat ? parseTime(ownJamaat) : athaan + jamaatDelay[name] };
}

/** Setting even one time, Jumu'ah included, means the masjid is happy with the rest. */
export const hasOwnTimes = (set: MasjidTimes) => Object.values(set).some(Boolean);

export const formatTime = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(Math.floor(minutes % 60)).padStart(2, "0")}`;
