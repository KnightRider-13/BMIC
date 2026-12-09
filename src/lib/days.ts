export const weekDays = ["Mon", "Tue", "Wed", "Thur", "Fri", "Sat", "Sun"];

const DAY = 86400000;

/** [1, 2, 3, 5] as "Mon – Wed & Fri", using each number's label. */
function joinRuns(numbers: number[], label: (n: number) => string) {
  const parts: string[] = [];
  for (let i = 0; i < numbers.length; i++) {
    const first = i;
    while (numbers[i + 1] === numbers[i] + 1) i++;
    // Two days in a row read better as "Tue & Wed".
    if (i - first > 1) parts.push(`${label(numbers[first])} – ${label(numbers[i])}`);
    else parts.push(...numbers.slice(first, i + 1).map(label));
  }
  return parts.length > 1 ? `${parts.slice(0, -1).join(", ")} & ${parts.at(-1)}` : (parts[0] ?? "");
}

/** Days of the week (0 is Monday) as "Mon – Thur". */
export const formatWeekDays = (days: number[]) => joinRuns([...days].sort(), (d) => weekDays[d]);

/** The other way round. Copes with days that were typed in by hand. */
export function parseWeekDays(text: string) {
  const day = (name: string) => weekDays.findIndex((d) => d.slice(0, 2).toLowerCase() === name.slice(0, 2).toLowerCase());
  const days = new Set<number>();
  for (const [, from, to] of text.matchAll(/\b((?:mo|tu|we|th|fr|sa|su)[a-z]*)(?:\s*[–-]\s*((?:mo|tu|we|th|fr|sa|su)[a-z]*))?/gi)) {
    const last = day(to ?? from);
    for (let d = day(from); ; d = (d + 1) % 7) {
      days.add(d);
      if (d === last) break;
    }
  }
  return [...days];
}

/** Dates as "5 – 7 Dec" or "4, 11 & 18 Dec". */
export const formatDates = (dates: string[]) =>
  joinRuns(
    dates.map((d) => Date.parse(d) / DAY),
    (n) => new Date(n * DAY).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }),
  ).replace(/ ([A-Z][a-z]+)(?=(?: –|,| &) \d+ \1)/g, "");
