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
  | "facebook"
  | "handshake"
  | "heart"
  | "instagram"
  | "leaf"
  | "learning"
  | "madrasah"
  | "mosque"
  | "people"
  | "pin"
  | "quran"
  | "quran-stand"
  | "sadaqah"
  | "salaah"
  | "tiktok"
  | "whatsapp";

/** TODO: the masjid's links, e.g. "https://wa.me/27...". A badge is not clickable until it has one. */
export const socials: { icon: ArtIconName; label: string; href: string }[] = [
  { icon: "facebook", label: "Facebook", href: "" },
  { icon: "instagram", label: "Instagram", href: "" },
  { icon: "tiktok", label: "TikTok", href: "" },
  { icon: "whatsapp", label: "WhatsApp", href: "" },
];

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

/** TODO: the website's address once it has one, for link previews and the sitemap. */
export const siteUrl = "https://bosmontmasjid.co.za";
