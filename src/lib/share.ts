import { photos, repeatLabel, showTime, type ClassItem, type EventItem } from "./content";
import { formatDates } from "./days";
import type { MasjidTimes } from "./salaah";
import { org } from "./site";

// What is sent when an event or class is shared, and the picture apps show with it.

export const longDate = (day: string) =>
  new Date(day).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

/** "Sunday 6 December 2026", with "(Every day)" for an event that repeats. */
export function eventWhen(event: EventItem) {
  const days = event.date.split(",");
  if (event.repeat) return `${longDate(event.day)} (${repeatLabel(event)})`;
  return days.length > 1 ? `${formatDates(days)} ${days.at(-1)!.slice(0, 4)}` : longDate(event.day);
}

export const siteName = org.name;

/** Bold is *text* in WhatsApp; other apps show the stars. */
const message = (title: string, lines: (string | false)[], details: string) =>
  [`*${title}*`, "", ...lines.filter((line) => line !== false), ...(details ? ["", details] : []), "", siteName].join(
    "\n",
  );

export const eventMessage = (event: EventItem, salaah: MasjidTimes) =>
  message(
    event.title,
    [`Date: ${eventWhen(event)}`, `Time: ${showTime(event.time, salaah)}`, !!event.venue && `Place: ${event.venue}`],
    event.details,
  );

export const classMessage = (item: ClassItem) =>
  message(
    item.title,
    [
      !!item.audience && `For: ${item.audience}`,
      `Days: ${item.days}`,
      `Time: ${item.time}`,
      !!item.teacher && `Teacher: ${item.teacher}`,
      !!item.phone && `Phone: ${item.phone}`,
    ],
    item.details,
  );

/** A JPEG of the picture at 1200 x 630, made by scripts/prepare-share-images.mjs. Uploads are JPEGs already. */
export function sharePicture(image: string) {
  if (image.startsWith("/api/images/")) return image;
  const icon = image.match(/^\/icons\/([\w-]+)\.webp$/);
  if (icon) return `/images/share/icon-${icon[1]}.jpg`;
  const photo = image.match(/^\/images\/([\w-]+)\.webp$/);
  return `/images/share/${photo && photos.includes(image) ? photo[1] : "hero-palestine"}.jpg`;
}

/** For a day a repeating event isn't on. */
export const dayOffMessage = (event: EventItem, day: string) => message(event.title, [`Not on ${longDate(day)}.`], "");

/** The times the dashboard sets, in the board's order and spelling. */
const timeNames: [keyof MasjidTimes, string][] = [
  ...(
    [
      ["Fajr", "Fajr"],
      ["Zuhr", "Zuhr"],
      ["Asr", "Asr"],
      ["Maghrib", "Maghrib"],
      ["Isha", "Isha"],
    ] as const
  ).flatMap(([key, name]) => [
    [`${key}Athaan`, `${name} athaan`] as [keyof MasjidTimes, string],
    [`${key}Jamaat`, `${name} jamaat`] as [keyof MasjidTimes, string],
  ]),
  ["HolidayZuhrAthaan", "Zuhr athaan (Sundays & public holidays)"],
  ["HolidayZuhrJamaat", "Zuhr jamaat (Sundays & public holidays)"],
  ["JumuahLecture", "Jumu'ah lecture"],
  ["JumuahJamaat", "Jumu'ah jamaat"],
];

/** "Fajr jamaat: 04:15 → 04:30" for each time that is different. */
export function salaahChanges(before: MasjidTimes, after: MasjidTimes) {
  // Without a time of its own, a daily salaah follows the local times; the others aren't shown.
  const show = (key: keyof MasjidTimes, time?: string) =>
    time || (key.startsWith("Holiday") || key.startsWith("Jumuah") ? "not set" : "local time");
  return timeNames
    .filter(([key]) => (before[key] ?? "") !== (after[key] ?? ""))
    .map(([key, name]) => `${name}: ${show(key, before[key])} → ${show(key, after[key])}`);
}

export const salaahMessage = (changes: string[], from: string) =>
  message("Salaah time changes", [...(from ? [`Starting ${longDate(from)}`, ""] : []), ...changes], "");
