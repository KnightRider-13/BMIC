// Organisation details used across the site and its legal pages, from the legal
// notice on the masjid's previous website.

export const org = {
  name: "Bosmont Masjid Islamic Centre",
  npo: "191-537",
  address: "68 Langeberg Ave, Bosmont, Johannesburg, 2093, South Africa",
  email: "enquiries@bosmontmasjid.co.za",
  established: 1966,
};

export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${org.name}, ${org.address}`)}`;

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
  asr: "shafi" as "hanafi" | "shafi",
};

/** Minutes from athaan to jamaat, unless the masjid has set a jamaat time on the dashboard. */
export const jamaatDelay = { Fajr: 15, Zuhr: 15, Asr: 15, Maghrib: 0, Isha: 15 };

export const legalNav = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/popia", label: "POPIA" },
  { href: "/paia-manual", label: "PAIA Manual" },
];

/** Icons from the site's artwork, in public/icons (see scripts/prepare-icons.mjs). */
export type ArtIconName =
  | "announcement"
  | "arabic"
  | "calendar"
  | "calendar-clock"
  | "community"
  | "education"
  | "envelope"
  | "handshake"
  | "heart"
  | "leaf"
  | "learning"
  | "madrasah"
  | "mosque"
  | "people"
  | "pin"
  | "quran"
  | "quran-stand"
  | "sadaqah"
  | "salaah";

/** The masjid's pages. Each has its logo in components/Socials.tsx. */
export const socials = [
  { icon: "facebook", label: "Facebook", href: "https://www.facebook.com/bosmont.masjid" },
  { icon: "youtube", label: "YouTube", href: "https://www.youtube.com/@BosmontMasjid" },
] as const;

/**
 * The donations section. The dashboard can change the title, details and
 * reference for a while, but never the bank account.
 */
export const donations = {
  title: "Give with sincerity",
  details:
    "Your contributions help support masjid operations, programmes, education and community initiatives. Every contribution, big or small, matters.",
  reference: "Donation / Your Name",
  // TODO: the masjid's bank details.
  bank: [
    ["Account name", "Bosmont Masjid Islamic Centre"],
    ["Bank", "To be supplied"],
    ["Account number", "To be supplied"],
    ["Branch code", "To be supplied"],
  ],
};

/**
 * The website's address, for link previews and the sitemap. This is the preview.
 * TODO: "https://bosmontmasjid.co.za" when the site moves there; search engines may list it from then on.
 */
export const siteUrl = "https://bmic.fahmay17.workers.dev";
export const isPreview = siteUrl.endsWith(".workers.dev");
