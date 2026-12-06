import { salaahSettings } from "./site";

export const DAY = 86400000;

/**
 * The time at the masjid, whatever the visitor's own time zone. Read it with the
 * getUTC… methods: the Date is shifted so those give Johannesburg time.
 */
export const masjidNow = () => new Date(Date.now() + salaahSettings.utcOffset * 3600000);

/** An ISO date ("2026-12-06") at the masjid, `offset` days from today. */
export const masjidDate = (offset = 0) => new Date(masjidNow().getTime() + offset * DAY).toISOString().slice(0, 10);

/** "13:15" → minutes since midnight. */
export const toMinutes = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

export const pad = (n: number) => String(n).padStart(2, "0");

/** Formats an ISO date ("2026-12-06") without the visitor's time zone shifting it. */
export const formatDate = (iso: string | number, options: Intl.DateTimeFormatOptions) =>
  new Date(iso).toLocaleDateString("en-GB", { ...options, timeZone: "UTC" });
