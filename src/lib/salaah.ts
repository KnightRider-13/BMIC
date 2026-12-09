import { jamaatDelay, salaahSettings } from "./site";
import { sunDay } from "./sun";

/** "MM-DD" -> that day's times, space separated, in the order of `keys`. */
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

/** Times the masjid has set itself, as "13:15". One that is missing is automatic. */
export type MasjidTimes = Partial<
  Record<`${SalaahName | "HolidayZuhr"}${"Athaan" | "Jamaat"}` | "JumuahLecture" | "JumuahJamaat", string>
>;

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

/** The masjid's athaan and jamaat: as set on the dashboard, else worked out from the day's times. */
export function masjidSalaah(t: DayTimes, set: MasjidTimes, name: SalaahName) {
  const ownAthaan = set[`${name}Athaan`];
  const ownJamaat = set[`${name}Jamaat`];
  const athaan = ownAthaan ? parseTime(ownAthaan) : salaahWindow(t, name).start;
  return { athaan, jamaat: ownJamaat ? parseTime(ownJamaat) : athaan + jamaatDelay[name] };
}

/** Setting even one time, Jumu'ah included, means the masjid is happy with the rest. */
export const hasOwnTimes = (set: MasjidTimes) => Object.values(set).some(Boolean);

/**
 * Salaah times move with the seasons, so a fixed time can end up too early or
 * too late. Finds the first day that happens in the next two months.
 */
export function firstClash(timetable: Timetable, from: number, name: SalaahName, time: string) {
  const minutes = parseTime(time);
  for (let day = 0; day < 60; day++) {
    const date = from + day * 86400000;
    const { start, end } = salaahWindow(timesFor(timetable, date), name);
    if (minutes < start) return { day, date, problem: "starts", at: start };
    if (minutes >= end) return { day, date, problem: "ends", at: end };
  }
  return null;
}

export const formatTime = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(Math.floor(minutes % 60)).padStart(2, "0")}`;
