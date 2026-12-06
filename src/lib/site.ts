// Organisation details used across the site and its legal pages.
// Replace each "to be confirmed" value once the masjid supplies it.

export const org = {
  name: "Bosmont Masjid Islamic Centre",
  npo: "[to be confirmed]",
  address: "Bosmont, Johannesburg, South Africa. [Full address to be confirmed]",
  email: "[email to be confirmed]",
};

/**
 * Where salaah times and Islamic dates come from. Bosmont Masjid isn't listed on
 * api.salaahtimes.co.za, so the site uses Johannesburg's start times (Bosmont is one of its suburbs).
 */
export const salaahSettings = {
  townId: 8, // Johannesburg on api.salaahtimes.co.za
  place: "Johannesburg",
  // Johannesburg as salaahtimes.co.za places it, for the sun's position in the Salaah Tracker.
  latitude: -26.17,
  longitude: 28.03,
  utcOffset: 2, // hours; South Africa has no daylight saving
  asr: "hanafi" as "hanafi" | "shafi",
};

/** Minutes from athaan to jamaat, unless the masjid has set a jamaat time below. */
export const jamaatDelay = { Fajr: 15, Zuhr: 15, Asr: 15, Maghrib: 0, Isha: 15 };

/**
 * The masjid's own athaan and jamaat times for the times board, as "13:15". Any left out are
 * worked out from the day's start times and `jamaatDelay`. Setting even one tells visitors
 * the board shows the masjid's own times rather than general ones.
 * Note: a fixed time drifts out of its salaah's window as the seasons change; review them monthly.
 */
export const masjidTimes: Partial<
  Record<
    | `${"Fajr" | "Zuhr" | "Asr" | "Maghrib" | "Isha" | "HolidayZuhr"}${"Athaan" | "Jamaat"}`
    | "JumuahLecture"
    | "JumuahJamaat",
    string
  >
> = {
  // FajrJamaat: "04:15",
  // JumuahLecture: "12:30",
  // JumuahJamaat: "13:00",
};

export const legalNav = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/popia", label: "POPIA" },
  { href: "/paia-manual", label: "PAIA Manual" },
];
