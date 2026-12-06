// Saves a year of official start times from api.salaahtimes.co.za (free, no key) in
// src/lib/timetable.json, for the Salaah Tracker and the times board. A town's times
// for a date are the same every year, so one leap year covers every date.
// Run from the project root, and again only if the town changes: node scripts/update-timetable.mjs
import fs from "node:fs";

const townId = Number(fs.readFileSync("src/lib/site.ts", "utf8").match(/townId: (\d+)/)[1]);
const res = await fetch(`https://api.salaahtimes.co.za/v2/towns/${townId}/prayer-times?from=2028-01-01&to=2028-12-31`);
if (!res.ok) throw new Error(`Salaah times service answered ${res.status}`);

const timetable = {};
for (const { date, times: t } of (await res.json()).days) {
  // The order of `keys` in src/lib/salaah.ts.
  const row = [t.sehri, t.fajr, t.sunrise, t.ishraaq, t.zawaal, t.zuhr, t.asrShafi, t.asrHanafi, t.sunset, t.maghrib, t.esha];
  if (!row.every((time) => /^\d\d:\d\d$/.test(time))) throw new Error(`Unusable times for ${date}`);
  timetable[date.slice(5)] = row.join(" ");
}
if (Object.keys(timetable).length !== 366) throw new Error("Expected 366 days");
fs.writeFileSync("src/lib/timetable.json", JSON.stringify(timetable, null, 1) + "\n");
console.log(`366 days for town ${townId} written to src/lib/timetable.json`);
