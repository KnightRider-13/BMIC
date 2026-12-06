"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { getTownDays } from "./api";
import { salaahSettings } from "./site";

const DAY = 86400000;

const subscribe = (onChange: () => void) => {
  const id = setInterval(onChange, 1000);
  return () => clearInterval(id);
};
const currentSecond = () => Math.floor(Date.now() / 1000);
const noSecond = () => null;

/**
 * Date (00:00 UTC, in ms), whole minutes after midnight and seconds at the
 * masjid, whatever timezone the visitor is in. Null while the page is being prerendered.
 */
export function useMasjidTime() {
  const now = useSyncExternalStore(subscribe, currentSecond, noSecond);
  if (now === null) return null;
  const local = (now + salaahSettings.utcOffset * 3600) * 1000;
  const date = Math.floor(local / DAY) * DAY;
  return { date, minutes: Math.floor((local - date) / 60000), seconds: now % 60 };
}

/** Islamic dates by ordinary date, as { "2026-12-03": "23 Jumad-ul-Aakhir 1448" }. */
export type HijriDates = Record<string, string>;

/**
 * Islamic dates around today, from South Africa's own moon-sighting calendar.
 * Refreshed hourly, as a new month is only known on the night. Empty until
 * loaded, or if the service can't be reached.
 */
export function useHijriDates() {
  const [dates, setDates] = useState<HijriDates>({});

  useEffect(() => {
    const load = async () => {
      const day = (offset: number) => new Date(Date.now() + offset * DAY).toISOString().slice(0, 10);
      try {
        const days = await getTownDays(salaahSettings.townId, day(-1), day(2));
        setDates(Object.fromEntries(days.map(({ date, hijri: h }) => [date, `${h.day} ${h.monthName} ${h.year}`])));
      } catch {
        // Offline or the service is down: keep what we have and try again later.
      }
    };
    load();
    const id = setInterval(load, 3600000);
    return () => clearInterval(id);
  }, []);

  return dates;
}
