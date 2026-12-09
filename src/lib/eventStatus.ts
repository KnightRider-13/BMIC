import { eventDays, type EventItem } from "./content";
import { masjidSalaah, timesFor, type MasjidTimes, type SalaahName } from "./salaah";
import { salaahSettings } from "./site";
import timetable from "./timetable.json";

const DAY = 86400000;
const iso = (time: number) => new Date(time).toISOString().slice(0, 10);

/** When an event is over: an hour after its time, as minutes after midnight. */
function endsAt(time: string, date: number, set: MasjidTimes) {
  const clock = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  // The last one counts, as in "08:00 – 11:00" or "Between Maghrib and Esha".
  const last = time.match(/\d\d:\d\d|Fajr|Zuhr|Asr|Maghrib|[IE]sha|Jumu'ah/g)?.at(-1);
  if (!last) return 1440;
  if (last.includes(":")) return clock(last) + 60;
  if (last === "Jumu'ah" && set.JumuahJamaat) return clock(set.JumuahJamaat) + 60;
  const name = ({ Esha: "Isha", "Jumu'ah": "Zuhr" }[last] ?? last) as SalaahName;
  return masjidSalaah(timesFor(timetable, date), set, name).jamaat + 60;
}

type Stored = Omit<EventItem, "day" | "over" | "last">;

/**
 * The event's next day, or its last one once they are all over. A repeating
 * event also has the last day that is over, for the past events.
 */
export function eventStatus(event: Stored, set: MasjidTimes): Pick<EventItem, "day" | "over" | "last"> {
  const now = Date.now() + salaahSettings.utcOffset * 3600000;
  const time = (day: string) => event.changes.find((c) => c.day === day)?.time || event.time;
  const done = (day: string) => now >= Date.parse(day) + endsAt(time(day), Date.parse(day), set) * 60000;
  if (!event.repeat) {
    const days = event.date.split(",");
    const next = days.find((d) => !done(d));
    return { day: next ?? days[days.length - 1], over: !next };
  }
  const next = eventDays(event, iso(now - DAY), iso(now + 400 * DAY)).find((d) => !done(d));
  const last = eventDays(event, iso(now - 400 * DAY), iso(now))
    .filter(done)
    .at(-1);
  return next ? { day: next, over: false, last } : { day: last ?? event.date.split(",")[0], over: true };
}
