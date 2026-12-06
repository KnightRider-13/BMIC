// The two public APIs the site reads, straight from the browser (both allow it, no keys needed).
//  - api.salaahtimes.co.za: salaah times and Islamic dates from South Africa's own moon-sighting calendar.
//  - ummahapi.com: the Islamic events list, and gold and silver prices for zakaat.
// (The verse and hadith of the day come from the site's own list: see app/api/daily.)

const SALAAH = "https://api.salaahtimes.co.za/v2";
const UMMAH = "https://ummahapi.com/api";

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`${res.status} from ${url}`);
  return res.json() as Promise<T>;
}

/* ---------- salaahtimes.co.za ---------- */

export type SalaahDayTimes = {
  sehri: string;
  fajr: string;
  sunrise: string;
  ishraaq: string;
  zawaal: string;
  zuhr: string;
  asrShafi: string;
  asrHanafi: string;
  sunset: string;
  maghrib: string;
  esha: string;
};

export type HijriDate = { year: number; month: number; monthName: string; day: number };

export type SalaahDay = { date: string; weekday: string; hijri: HijriDate; times: SalaahDayTimes };

/** Start times and Islamic dates for a town, from one ISO date to another (inclusive). */
export const getTownDays = (townId: number, from: string, to: string) =>
  getJson<{ days: SalaahDay[] }>(`${SALAAH}/towns/${townId}/prayer-times?from=${from}&to=${to}`).then((r) => r.days);

export type HijriToday = {
  date: string;
  hijri: HijriDate & { confirmed: boolean; formats: { long: string; longArabic: string } };
  month: { start: string; end: string; days: number; lengthConfirmed: boolean };
  nextMonth: { year: number; month: number; monthName: string; start: string; confirmed: boolean };
};

/** Today's Islamic date in South Africa, with when this month ends and the next begins. */
export const getHijriToday = () => getJson<HijriToday>(`${SALAAH}/hijri`);

/* ---------- ummahapi.com ---------- */

type Ummah<T> = { success: boolean; data: T };

export type IslamicEvent = { month: number; day: number; name: string; description: string };

/** The yearly Islamic occasions, by Islamic month and day. */
export const getIslamicEvents = () =>
  getJson<Ummah<{ events: IslamicEvent[] }>>(`${UMMAH}/islamic-events`).then((r) => r.data.events);

/** Today's gold and silver prices, in rand per gram. Rejects when only stale prices are available. */
export const getMetalPrices = () =>
  getJson<
    Ummah<{
      currency: string;
      gold_price_per_gram: number;
      silver_price_per_gram: number;
      is_fallback: boolean;
      as_of: string;
    }>
  >(`${UMMAH}/zakat/prices?currency=ZAR`).then(({ data }) => {
    const { gold_price_per_gram: gold, silver_price_per_gram: silver } = data;
    if (data.is_fallback || data.currency !== "ZAR" || !(gold > 0 && silver > 0)) throw new Error("No live prices");
    return { gold, silver, asOf: data.as_of };
  });
