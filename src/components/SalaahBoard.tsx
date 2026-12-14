"use client";

import { Amiri, Besley, Doto } from "next/font/google";
import Image from "next/image";
import type { HijriDates } from "@/lib/clock";
import { currentSalaah, formatTime, masjidSalaah, type DayTimes, type SalaahName } from "@/lib/salaah";
import { useContent } from "@/lib/useContent";

/** The board's lettering and lights. Only the board uses these fonts, so they load only where it is. */
const lettering = Besley({ variable: "--font-board", subsets: ["latin"], weight: "800" });
const led = Doto({ variable: "--font-led", subsets: ["latin"], weight: "900" });
const arabic = Amiri({ variable: "--font-board-arabic", subsets: ["arabic"], weight: "700" });

type Row = {
  name: string;
  /** A second name, after a small "&". */
  and?: string;
  /** Small, after the name. */
  note?: string;
  salaah?: SalaahName;
  /** The first column: not every row has one. */
  athaan?: string;
  /** Small, above the first column. */
  tag?: string;
  /** Between the columns. */
  to?: boolean;
  jamaat: string;
};

/** What the board shows for a time that isn't set. */
const NONE = "00:00";

/** A copy of the times board in Bosmont Masjid, with a live clock. */
export function SalaahBoard({
  clock,
  times: today,
  tomorrow,
  hijriDates,
}: {
  clock: { date: number; minutes: number } | null;
  times: DayTimes | null;
  tomorrow: DayTimes;
  hijriDates: HijriDates;
}) {
  const { content, failed } = useContent();
  // Blank until we know whether the masjid has set its own times.
  const own = content?.salaah ?? (failed ? {} : null);
  const current = clock && today && currentSalaah(today, clock.minutes);
  // Like the real one, the board moves on to the next day 10 minutes after Maghrib.
  const times = clock && today && clock.minutes >= today.maghrib + 10 ? tomorrow : today;

  const at = (minutes?: number) => (minutes === undefined ? "" : formatTime(minutes));
  const masjid = (salaah: SalaahName) => {
    const set = times && own ? masjidSalaah(times, own, salaah) : undefined;
    return { salaah, athaan: at(set?.athaan), jamaat: at(set?.jamaat) };
  };
  const set = (time?: string) => (own ? time || NONE : "");

  const rows: Row[] = [
    { name: "Fajr", ...masjid("Fajr") },
    { name: "Thuhr", ...masjid("Zuhr") },
    { name: "Asr", ...masjid("Asr") },
    { name: "Maghrib", tag: "Ifthaar", ...masjid("Maghrib") },
    { name: "Eshaa", ...masjid("Isha") },
    { name: "Jumu’ah", athaan: set(own?.JumuahLecture), jamaat: set(own?.JumuahJamaat) },
    { name: "Eid Salaah", tag: "Lecture", athaan: set(own?.EidLecture), jamaat: set(own?.EidJamaat) },
    { name: "Zawaal", to: true, athaan: at(times?.zawaal), jamaat: at(times?.zuhr) },
    { name: "Sughoor", and: "Tahajjud", note: "ends", jamaat: at(times?.fajr) },
    { name: "Sunrise", jamaat: at(times?.sunrise) },
    { name: "Ishraaq", note: "begins", jamaat: at(times?.ishraaq) },
    { name: "Sunset", jamaat: at(times?.sunset) },
  ];

  const date = (options: Intl.DateTimeFormatOptions) =>
    clock ? new Date(clock.date).toLocaleDateString("en-GB", { ...options, timeZone: "UTC" }) : "";
  const islamicDate = clock && today ? hijriDate(hijriDates, clock, today.maghrib) : undefined;
  const message = [islamicDate, "Bosmont Masjid Islamic Centre", date({ day: "numeric", month: "long", year: "numeric" })]
    .filter(Boolean)
    .join("  -  ");

  return (
    <div
      className={`board-wrap ${lettering.variable} ${led.variable} ${arabic.variable}${times ? "" : " is-loading"}`}
    >
      <div className="board">
        <div className="board-face">
          <div className="board-art" lang="ar">
            <p className="sr-only">بسم الله الرحمن الرحيم</p>
            <Image src="/images/board-muhammad.webp" alt="محمد" width={400} height={406} className="board-roundel" />
            <Image src="/images/board-bismillah.webp" alt="" width={1200} height={805} className="board-bismillah" />
            <Image src="/images/board-allah.webp" alt="الله" width={400} height={403} className="board-roundel" />
          </div>

          <div className="board-lights board-now">
            <span>{clock ? `${date({ day: "2-digit" })}-${date({ month: "short" }).slice(0, 3)}` : " "}</span>
            <span>{date({ weekday: "short" })}</span>
            {clock && <Clock minutes={clock.minutes} />}
          </div>

          <p className="board-name">Bosmont Masjid</p>

          <div className="board-table-wrap">
            <table className="board-table">
              <colgroup>
                <col />
                <col className="board-col-time" />
                <col className="board-col-gap" />
                <col className="board-col-time" />
              </colgroup>
              <thead>
                <tr>
                  <th scope="col">Salaatul</th>
                  <th scope="col">Athaan</th>
                  <td />
                  <th scope="col">Jamaat</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.name}>
                    <th scope="row" colSpan={row.athaan === undefined ? 3 : 1}>
                      <span className="board-line">
                        <span className="board-row-name">
                          {row.name}
                          {row.and && (
                            <>
                              <small> &amp; </small>
                              {row.and}
                            </>
                          )}
                          {row.note && <small> {row.note}</small>}
                          {row.salaah && row.salaah === current && <span className="sr-only"> (now)</span>}
                        </span>
                      </span>
                    </th>
                    {row.athaan !== undefined && (
                      <>
                        <td>
                          <span className="board-line">
                            {row.tag && <span className="board-tag">{row.tag}</span>}
                            <Led time={row.athaan} />
                          </span>
                        </td>
                        <td>
                          <span className="board-line">{row.to && <span className="board-to">to</span>}</span>
                        </td>
                      </>
                    )}
                    <td>
                      <span className="board-line">
                        <Led time={row.jamaat} />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="board-updates">Salaah times and Islamic calendar update at 10 mins. past Maghrib</p>

          <div className="board-lights">
            <p className="sr-only">{message}</p>
            <div aria-hidden="true" className="board-marquee">
              {[0, 1].map((i) => (
                <span key={i}>{message}</span>
              ))}
            </div>
          </div>

          <div className="board-verse">
            <p lang="ar" dir="rtl">
              إِنَّ الصَّلَوٰةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَٰبًا مَّوْقُوتًا
            </p>
            <p>Surely salaah is ordained on the believers at fixed times</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** The board counts to 12: "15:28" is "3" and "28". A time that isn't set stays "0" and "00". */
function twelve(time: string) {
  const [hours, minutes] = time.split(":");
  return [time === NONE ? "0" : String(Number(hours) % 12 || 12), minutes];
}

function Clock({ minutes }: { minutes: number }) {
  const time = formatTime(minutes);
  const [hour, minute] = twelve(time === NONE ? "12:00" : time);
  return (
    <span>
      <span className="sr-only">{time}</span>
      <span aria-hidden="true">
        {hour.padStart(2, " ")}
        <span className="led-colon" />
        {minute}
      </span>
    </span>
  );
}

/** The seven lights of a digit, in a space of 10 x 18, and which of them each digit uses. */
const SEGMENTS = {
  a: "M1.6 0H8.4L6.9 1.9H3.1Z",
  b: "M9.2.7V8.3L8.3 8.8 7.3 8V2.5Z",
  c: "M9.2 17.3V9.7L8.3 9.2 7.3 10V15.5Z",
  d: "M1.6 18H8.4L6.9 16.1H3.1Z",
  e: "M.8 17.3V9.7L1.7 9.2 2.7 10V15.5Z",
  f: "M.8.7V8.3L1.7 8.8 2.7 8V2.5Z",
  g: "M2.2 9 3.2 8.1H6.8L7.8 9 6.8 9.9H3.2Z",
};
const DIGITS = ["abcdef", "bc", "abged", "abgcd", "fgbc", "afgcd", "afgedc", "abc", "abcdefg", "abcdfg"];

/** A time in lights, in a black window set into the board. */
function Led({ time }: { time: string }) {
  if (!time) return <span className="board-led" />;
  const [hour, minute] = twelve(time);
  const digits = (hour.padStart(2, " ") + minute).split("");
  return (
    <span className="board-led">
      <span className="sr-only">{time === NONE ? "Not set" : time}</span>
      <svg viewBox="0 0 54 18" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">
        <g transform="translate(2.2) skewX(-7)">
          {digits.map(
            (digit, i) =>
              digit !== " " && (
                <path
                  key={i}
                  transform={`translate(${i * 12.6 + (i > 1 ? 3 : 0)})`}
                  d={[...DIGITS[Number(digit)]].map((s) => SEGMENTS[s as keyof typeof SEGMENTS]).join("")}
                />
              ),
          )}
          <circle cx="25.2" cy="16.8" r="1.25" />
        </g>
      </svg>
    </span>
  );
}

/**
 * The Islamic day starts at Maghrib; the board turns 10 minutes after it. On the 29th the next day depends on the
 * moon being sighted that evening, so the date then waits until midnight.
 */
function hijriDate(dates: HijriDates, clock: { date: number; minutes: number }, maghrib: number) {
  const on = (date: number): string | undefined => dates[new Date(date).toISOString().slice(0, 10)];
  const today = on(clock.date);
  if (clock.minutes < maghrib + 10 || today?.startsWith("29 ")) return today;
  return on(clock.date + 86400000);
}
