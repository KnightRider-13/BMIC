"use client";

import { useEffect, useState } from "react";
import { getHijriToday, getIslamicEvents, getTownDays, type HijriToday, type IslamicEvent } from "./api";
import { salaahSettings } from "./site";
import { DAY, masjidDate, masjidNow } from "./time";

/** The masjid's date, updated when the day changes. Null until mounted (it's unknown on the server). */
export function useMasjidDate() {
  const [date, setDate] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => setDate(masjidDate());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 30000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);
  return date;
}

/** The masjid's time, every second. Null until mounted. */
export function useMasjidClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(masjidNow());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);
  return now;
}

type Load<T> = { data: T | null; failed: boolean };

/** Runs `load` whenever `key` changes, keeping the last result while the next one loads. */
function useLoad<T>(key: string | null, load: (key: string) => Promise<T>): Load<T> {
  const [state, setState] = useState<Load<T> & { key?: string }>({ data: null, failed: false });
  useEffect(() => {
    if (!key) return;
    let live = true;
    load(key)
      .then((data) => live && setState({ data, failed: false, key }))
      .catch(() => live && setState((s) => ({ ...s, failed: true })));
    return () => {
      live = false;
    };
    // `load` is a module-level function in every caller.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return { data: state.data, failed: state.failed };
}

/* ---------- Salaah times ---------- */

/** Today's and tomorrow's start times (tomorrow's Fajr follows tonight's Isha). */
export function useSalaahDays() {
  const date = useMasjidDate();
  return useLoad(date, (today) => {
    const tomorrow = new Date(Date.parse(today) + DAY).toISOString().slice(0, 10);
    return getTownDays(salaahSettings.townId, today, tomorrow);
  });
}

/* ---------- Daily verse and hadith ---------- */

export type Daily = {
  verse: { arabic: string; text: string; source: string };
  hadith: { narrator: string; text: string; source: string };
};

/** Today's verse and hadith from the site's own list (app/api/daily), the same for everyone that day. */
export function useDaily() {
  const date = useMasjidDate();
  return useLoad<Daily>(date, async (today) => {
    const res = await fetch(`/api/daily?date=${today}`);
    if (!res.ok) throw new Error(`${res.status} from /api/daily`);
    return res.json();
  });
}

/* ---------- Islamic calendar ---------- */

export type IslamicDay = { date: string; day: number; month: number; monthName: string; year: number };
export type Occasion = IslamicDay & { name: string; description: string };

export type Calendar = {
  /** Whole Islamic months, from last month to as far as the official calendar goes. */
  months: IslamicDay[][];
  today: HijriToday;
  /** The first day of the next Ramadaan, or of this one while it's on. */
  ramadaan: IslamicDay | undefined;
  /** Coming occasions, dated by South Africa's calendar. */
  upcoming: Occasion[];
};

const KEPT = "bmic-islamic-calendar";

/**
 * A year of Islamic dates from South Africa's moon-sighting calendar (salaahtimes.co.za),
 * with the yearly occasions from ummahapi.com placed on it. The last result is kept in the
 * browser so the calendar shows straight away next time.
 */
export function useIslamicCalendar() {
  const date = useMasjidDate();
  const [kept, setKept] = useState<Calendar | null>(null);

  useEffect(() => {
    const read = setTimeout(() => {
      try {
        const saved = JSON.parse(localStorage.getItem(KEPT) ?? "null") as Calendar | null;
        // Not once its month is over, as the sighting may have changed it.
        if (saved && Date.parse(saved.today.nextMonth.start) > Date.now()) setKept(saved);
      } catch {
        // Nothing kept.
      }
    }, 0);
    return () => clearTimeout(read);
  }, []);

  const loaded = useLoad<Calendar>(date, async (today) => {
    const iso = (offset: number) => new Date(Date.parse(today) + offset * DAY).toISOString().slice(0, 10);
    const [days, hijri, events] = await Promise.all([
      getTownDays(salaahSettings.townId, iso(-31), iso(334)),
      getHijriToday(),
      getIslamicEvents(),
    ]);
    const all: IslamicDay[] = days.map((d) => ({ ...d.hijri, date: d.date }));

    // Dates past the official calendar are rough and can skip days, so stop at the last whole month.
    const months: IslamicDay[][] = [];
    for (let i = all.findIndex((d) => d.day === 1); all[i]?.day === 1; ) {
      const end = all.findIndex((d, j) => j > i && d.month !== all[i].month);
      if (end < 0) break;
      months.push(all.slice(i, end));
      i = end;
    }

    const byDay = new Map(events.map((e) => [`${e.month}/${e.day}`, e]));
    const upcoming = months
      .flat()
      .filter((d) => d.date >= today && byDay.has(`${d.month}/${d.day}`))
      .map((d) => ({ ...d, ...byDay.get(`${d.month}/${d.day}`)!, date: d.date }));

    const ramadaan = all.find((d) => d.month === 9 && d.day === 1 && (d.date > today || hijri.hijri.month === 9));
    const calendar: Calendar = { months, today: hijri, ramadaan, upcoming };
    try {
      localStorage.setItem(KEPT, JSON.stringify(calendar));
    } catch {
      // No room, or not allowed.
    }
    return calendar;
  });

  return { calendar: loaded.data ?? kept, failed: loaded.failed && !kept, date };
}

export type { IslamicEvent };
