import daily from "@/lib/daily.json";

/**
 * Steps through a list in a mixed order, using every item before any repeats. The KBW masjid's
 * site has the same list and order, so this one is half the list's days behind it: the two never
 * show the same verse or hadith on the same day.
 */
const pick = <T,>(list: T[], day: number) => list[((day + Math.floor(list.length / 2)) * 97) % list.length];

/**
 * The verse and hadith for a date ("?date=2026-12-06"), the same for everyone that day.
 * The browser sends the masjid's date, so the server never has to guess the time zone.
 */
export async function GET(request: Request) {
  const date = new URL(request.url).searchParams.get("date") ?? "";
  const time = /^\d{4}-\d{2}-\d{2}$/.test(date) ? Date.parse(date) : NaN;
  if (Number.isNaN(time)) return Response.json({ error: "Expected ?date=YYYY-MM-DD" }, { status: 400 });

  const day = time / 86400000;
  return Response.json(
    { verse: pick(daily.verses, day), hadith: pick(daily.hadiths, day) },
    { headers: { "Cache-Control": "public, max-age=86400, immutable" } },
  );
}
