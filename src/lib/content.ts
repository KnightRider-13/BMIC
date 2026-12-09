import type { MasjidTimes } from "./salaah";
import { formatWeekDays } from "./days";
import { salaahSettings, type ArtIconName } from "./site";
// The site's fixed content, and the types of what the dashboard manages.

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/about", label: "About" },
  { href: "/classes", label: "Classes" },
  { href: "/salaah-times", label: "Salaah Times" },
  { href: "/islamic-calendar", label: "Calendar" },
  { href: "/zakaat", label: "Zakaat" },
];

export const quickLinks = [
  { href: "/salaah-times", icon: "🕋", label: "Salaah Times" },
  { href: "/classes", icon: "📖", label: "Islamic Classes" },
  { href: "/#daily", icon: "📜", label: "Daily Reminder" },
  { href: "/islamic-calendar", icon: "🌙", label: "Islamic Calendar" },
  { href: "/zakaat", icon: "⚖️", label: "Zakaat" },
  { href: "/#donate", icon: "🤲", label: "Donate" },
  { href: "/#announcements", icon: "📣", label: "Announcements" },
];

export type PrayerKey = "fajr" | "sunrise" | "zuhr" | "asr" | "maghrib" | "isha";

/** The times shown in the Salaah section. The times themselves come from api.salaahtimes.co.za. */
export const prayers: { key: PrayerKey; name: string; icon: string; hint: string; message: string }[] = [
  { key: "fajr", name: "Fajr", icon: "☾", hint: "Before dawn", message: "The dawn prayer is the first light of the day." },
  { key: "sunrise", name: "Sunrise", icon: "☼", hint: "Fajr ends", message: "Fajr time ends at sunrise." },
  { key: "zuhr", name: "Zuhr", icon: "☀", hint: "Midday", message: "The midday prayer." },
  { key: "asr", name: "Asr", icon: "◉", hint: "Afternoon", message: "The afternoon prayer." },
  { key: "maghrib", name: "Maghrib", icon: "◒", hint: "Sunset", message: "Prayer at sunset." },
  { key: "isha", name: "Isha", icon: "✦", hint: "Night", message: "The evening prayer." },
];

export const values: { icon: ArtIconName; title: string; text: string }[] = [
  { icon: "salaah", title: "Ibaadah", text: "A space for prayer, reflection and spiritual growth." },
  { icon: "education", title: "Knowledge", text: "Learning and guidance for every generation." },
  { icon: "community", title: "Community", text: "Care, connection and service to others." },
];

// What the dashboard manages. It is kept in the database (see migrations/).

export type EventItem = {
  id: number;
  title: string;
  /** "2026-12-04", or several days in order with commas between them. */
  date: string;
  time: string;
  venue: string;
  image: string;
  /** For the back of its card. */
  details: string;
  /** Repeats from its date(s), up to and including "until" if there is one. */
  repeat: Repeat;
  until: string;
  /** Its days that aren't as usual. */
  changes: DayChange[];
  /** Its next day, or its last one once it is over (see eventStatus). */
  day: string;
  over: boolean;
  /** A repeating event's last day that is over, while it still has more to come. */
  last?: string;
};

export type Repeat = "" | "daily" | "weekly" | "fortnightly";

export const repeats: Record<Repeat, string> = {
  "": "Doesn't repeat",
  daily: "Every day",
  weekly: "Every week",
  fortnightly: "Every 2 weeks",
};

/** One day of a repeating event that isn't as usual. An empty field keeps the usual one. */
export type DayChange = { day: string; title: string; details: string; time: string; image: string; skip: 0 | 1 };

/** Where events can be held, for the dashboard to choose from. */
export const places = ["Main Musallah", "Lecture Hall", "Masjid Grounds"];

export type ClassItem = {
  id: number;
  title: string;
  audience: string;
  image: string;
  days: string;
  time: string;
  teacher: string;
  phone: string;
  /** For the back of its card. */
  details: string;
};

/** Urgent ones (1) are shown first. */
export type Announcement = { id: number; title: string; details: string; until: string; urgent: 0 | 1 };

/** Something special to donate towards, for a while. */
export type Appeal = { title: string; details: string; reference: string; until: string };

export type Content = {
  salaah: MasjidTimes;
  events: EventItem[];
  classes: ClassItem[];
  announcements: Announcement[];
  /** Null for normal donations. */
  appeal: Appeal | null;
};

/** Ready-made photos, for an event without one of its own. */
export const photos = ["jumuah", "seerah", "community", "community-welfare", "hero-palestine"].map((name) => `/images/${name}.webp`);

/** The icons a class can have. */
export const icons = [
  "quran",
  "arabic",
  "learning",
  "education",
  "madrasah",
  "salaah",
  "masjid",
  "community",
  "volunteers",
  "feeding",
  "sadaqah",
  "announcement",
].map((name) => `/icons/${name}.webp`);

export const isIcon = (image: string) => image.startsWith("/icons/");

/** Today at the masjid, as "2026-12-04". */
export const masjidToday = () => new Date(Date.now() + salaahSettings.utcOffset * 3600000).toISOString().slice(0, 10);

/** Events older than this are archived: kept in the dashboard, but off the website. */
export const archiveBefore = (today: string) => `${Number(today.slice(0, 4)) - 1}${today.slice(4)}`;

const DAY = 86400000;
const iso = (time: number) => new Date(time).toISOString().slice(0, 10);

/** The days an event is on from `from` to `to`, without the ones it skips. */
export function eventDays(event: Pick<EventItem, "date" | "repeat" | "until" | "changes">, from: string, to: string) {
  const starts = event.date.split(",");
  const step = { "": 0, daily: 1, weekly: 7, fortnightly: 14 }[event.repeat] * DAY;
  const last = event.until && event.until < to ? event.until : to;
  const skipped = new Set(event.changes.filter((c) => c.skip).map((c) => c.day));
  const days = new Set<string>();
  for (const start of event.repeat === "daily" ? starts.slice(0, 1) : starts) {
    if (!step) {
      if (start >= from && start <= to) days.add(start);
      continue;
    }
    let time = Date.parse(start);
    // Jump straight to the first one from `from`.
    if (time < Date.parse(from)) time += Math.ceil((Date.parse(from) - time) / step) * step;
    for (; iso(time) <= last; time += step) days.add(iso(time));
  }
  return [...days].filter((d) => !skipped.has(d)).sort();
}

/** "Every day", "Every Fri" or "Every 2nd Mon & Thur". */
export function repeatLabel(event: Pick<EventItem, "date" | "repeat">) {
  if (event.repeat === "daily") return "Every day";
  const days = event.date.split(",").map((d) => (new Date(d).getUTCDay() + 6) % 7);
  return `Every ${event.repeat === "fortnightly" ? "2nd " : ""}${formatWeekDays([...new Set(days)])}`;
}

/** The event as it is on one of its days. */
export function onDay(event: EventItem, day: string, over: boolean): EventItem {
  const change = event.changes.find((c) => c.day === day);
  return {
    ...event,
    day,
    over,
    title: change?.title || event.title,
    details: change?.details || event.details,
    time: change?.time || event.time,
    image: change?.image || event.image,
  };
}

/** "At Jumu'ah" with the times on the salaah board. */
export function showTime(time: string, set: MasjidTimes) {
  if (time !== "At Jumu'ah" || !(set.JumuahLecture || set.JumuahJamaat)) return time;
  return [set.JumuahLecture && `Lecture ${set.JumuahLecture}`, set.JumuahJamaat && `Jamaat ${set.JumuahJamaat}`]
    .filter(Boolean)
    .join(" · ");
}

/**
 * Splits events into the events page's three parts, and the archive. A repeating
 * event shows its next day, and its last one under the past events.
 */
export function splitEvents(all: EventItem[], today: string) {
  const events = all.flatMap((e) =>
    !e.repeat ? [e] : [onDay(e, e.day, e.over), ...(e.last ? [onDay(e, e.last, true)] : [])],
  );
  const ahead = (months: number, days: number) => {
    const [y, m, d] = today.split("-").map(Number);
    return new Date(Date.UTC(y, m - 1 + months, d + days)).toISOString().slice(0, 10);
  };
  const sorted = [...events].sort((a, b) => a.day.localeCompare(b.day));
  const coming = sorted.filter((e) => !e.over);
  // The next two weeks, then the rest of the next three months.
  const soon = coming.filter((e) => e.day <= ahead(0, 14));
  const later = coming.slice(soon.length).filter((e) => e.day <= ahead(3, 0));
  const gone = sorted.filter((e) => e.over).reverse();
  const past = gone.filter((e) => e.day >= archiveBefore(today));
  const archived = gone.slice(past.length);
  return { coming, soon, later, past, archived };
}
