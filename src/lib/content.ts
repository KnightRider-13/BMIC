// Placeholder content from the V13 mockup. Replace with masjid-confirmed details.

export const navLinks = [
  { href: "/#home", label: "Home" },
  { href: "/#events", label: "Events" },
  { href: "/#about", label: "About" },
  { href: "/#classes", label: "Classes" },
  { href: "/salaah-times", label: "Salaah Times" },
  { href: "/islamic-calendar", label: "Calendar" },
  { href: "/zakaat", label: "Zakaat" },
];

export const quickLinks = [
  { href: "/salaah-times", icon: "🕋", label: "Salaah Times" },
  { href: "/#classes", icon: "📖", label: "Islamic Classes" },
  { href: "/#daily", icon: "📜", label: "Daily Reminder" },
  { href: "/islamic-calendar", icon: "🌙", label: "Islamic Calendar" },
  { href: "/zakaat", icon: "⚖️", label: "Zakaat" },
  { href: "/#donate", icon: "🤲", label: "Donate" },
  { href: "/#announcements", icon: "📣", label: "Announcements" },
];

export const events = [
  {
    visual: "jumuah",
    day: "FRI",
    date: "30",
    month: "OCT",
    title: "Jumu'ah Bayaan",
    description: "Join us for our weekly reminder and congregational gathering.",
    time: "After Jumu'ah",
    place: "Main Musallah",
  },
  {
    visual: "seerah",
    day: "SUN",
    date: "02",
    month: "NOV",
    title: "Seerah Programme",
    description: "An evening reflecting on the life and teachings of Rasulullah ﷺ.",
    time: "After Maghrib",
    place: "Lecture Hall",
  },
  {
    visual: "community",
    day: "SAT",
    date: "08",
    month: "NOV",
    title: "Community Programme",
    description: "Spend time together and take part in uplifting community activities.",
    time: "09:00 – 12:00",
    place: "Masjid Grounds",
  },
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

export const values = [
  { title: "Ibaadah", text: "A space for prayer, reflection and spiritual growth." },
  { title: "Knowledge", text: "Learning and guidance for every generation." },
  { title: "Community", text: "Care, connection and service to others." },
];

export const classes = [
  {
    icon: "📖",
    title: "Qur'an Classes",
    text: "Build confidence in recitation, memorisation and understanding.",
    schedule: "Mon – Thu · Times to be confirmed",
  },
  {
    icon: "🔤",
    title: "Arabic Classes",
    text: "Learn Arabic through a structured programme for different levels.",
    schedule: "Days & times to be confirmed",
  },
  {
    icon: "🌙",
    title: "Islamic Studies",
    text: "Essential knowledge, lessons and guidance for daily life.",
    schedule: "Days & times to be confirmed",
  },
];

export const bankDetails = [
  { label: "Account Name", value: "Bosmont Masjid Islamic Centre" },
  { label: "Bank", value: "To be supplied" },
  { label: "Account Number", value: "To be supplied" },
  { label: "Branch Code", value: "To be supplied" },
  { label: "Reference", value: "Donation / Your Name" },
];
