"use client";

import { Amiri, Doto } from "next/font/google";
import Image from "next/image";
import type { HijriDates } from "@/lib/clock";
import { currentSalaah, formatTime, hasOwnTimes, masjidSalaah, type DayTimes, type SalaahName } from "@/lib/salaah";
import { salaahSettings } from "@/lib/site";
import { useContent } from "@/lib/useContent";

/** The dots of the board's lights. Only the board uses these fonts, so they load only where it is. */
const led = Doto({ variable: "--font-led", subsets: ["latin"], weight: "900" });
const arabic = Amiri({ variable: "--font-board-arabic", subsets: ["arabic"], weight: "700" });

type Time = { time: string; colour?: "green" | "red" };
type Row = { name: string; note?: string; salaah?: SalaahName; athaan?: Time; jamaat: Time };

/** A time on the board, "13:15", or blank. */
const boardTime = (minutes?: number) => (minutes === undefined ? "" : formatTime(minutes));

/** Bosmont Masjid's times board, with a live clock: the KBW board's rows in Bosmont's colours. */
export function SalaahBoard({
  clock,
  times,
  hijriDates,
}: {
  clock: { date: number; minutes: number } | null;
  times: DayTimes | null;
  hijriDates: HijriDates;
}) {
  const { content, failed } = useContent();
  // Blank until we know whether the masjid has set its own times.
  const own = content?.salaah ?? (failed ? {} : null);
  const current = clock && times && currentSalaah(times, clock.minutes);
  const masjid = (name: SalaahName) => {
    const set = times && own ? masjidSalaah(times, own, name) : undefined;
    return { athaan: { time: boardTime(set?.athaan) }, jamaat: { time: boardTime(set?.jamaat) } };
  };
  const red = (minutes?: number): Time => ({ time: boardTime(minutes), colour: "red" });

  const rows: Row[] = [
    { name: "Fajr", salaah: "Fajr", ...masjid("Fajr") },
    { name: "Zuhr", salaah: "Zuhr", ...masjid("Zuhr") },
    { name: "Asr", salaah: "Asr", ...masjid("Asr") },
    { name: "Maghrib", salaah: "Maghrib", ...masjid("Maghrib") },
    { name: "Isha", salaah: "Isha", ...masjid("Isha") },
    {
      name: "Zuhr",
      note: "Sundays & public holidays",
      athaan: { time: own?.HolidayZuhrAthaan ?? "" },
      jamaat: { time: own?.HolidayZuhrJamaat ?? "" },
    },
    {
      name: "Jumu'ah",
      note: "Lecture & jamaat",
      athaan: { time: own?.JumuahLecture ?? "" },
      jamaat: { time: own?.JumuahJamaat ?? "" },
    },
    { name: "Subh Saadiq", note: "Fajr begins", jamaat: { time: boardTime(times?.fajr) } },
    { name: "Sunrise", note: "Fajr ends", jamaat: red(times?.sunrise) },
    { name: "Ishraaq", jamaat: { time: boardTime(times?.ishraaq) } },
    { name: "Zawaal", note: "Begins & ends", athaan: red(times?.zawaal), jamaat: red(times?.zuhr) },
    { name: "Sunset", jamaat: red(times?.sunset) },
  ];

  const today = clock
    ? new Date(clock.date)
        .toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric", weekday: "long", timeZone: "UTC" })
        .replace(/(\w+) (\d+) (\w+) (\d+)/, "$2 $3 $4 $1")
    : "";
  const islamicDate = clock && times ? hijriDate(hijriDates, clock, times.maghrib) : undefined;
  const dates = [today, islamicDate].filter(Boolean).join("   ·   ").toUpperCase();

  return (
    <div className={`board-wrap ${led.variable} ${arabic.variable}${times ? "" : " is-loading"}`}>
      <div className="board">
        <div className="board-face">
          <div className="board-flag" aria-hidden="true" />
          <div className="board-head">
            <Image src="/images/bmic-logo.png" alt="" width={1325} height={621} className="board-logo" />
            <div>
              <p className="board-name">Bosmont Masjid</p>
              <p className="board-sub">Islamic Centre · Salaah Times</p>
            </div>
          </div>

          {/* The lights: the date scrolling past, and the time. */}
          <div className="board-lights">
            <p className="sr-only">{dates}</p>
            <div aria-hidden="true" className="board-marquee">
              {[0, 1].map((i) => (
                <span key={i}>{(dates || " ").padEnd(50, " ")}</span>
              ))}
            </div>
            <p className="board-clock">{clock ? <Lit time={boardTime(clock.minutes)} /> : " "}</p>
          </div>

          <p className="board-note">
            {own && !hasOwnTimes(own)
              ? `${salaahSettings.place} start times. Jamaat times to be confirmed by the masjid.`
              : "Athaan and jamaat as observed at our masjid"}
          </p>

          <div className="board-table-wrap">
            <table className="board-table">
              <thead>
                <tr>
                  <th>Salaah</th>
                  <th>Athaan</th>
                  <th>Jamaat</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.name + row.note} className={row.salaah && row.salaah === current ? "is-now" : undefined}>
                    <th scope="row">
                      <span className="board-row-name">
                        {row.name}
                        {row.salaah === current && <span className="sr-only"> (now)</span>}
                      </span>
                      {row.note && <span className="board-row-note">{row.note}</span>}
                    </th>
                    <td>{row.athaan ? <Led colour={row.athaan.colour}>{row.athaan.time}</Led> : <span className="sr-only">-</span>}</td>
                    <td>
                      <Led colour={row.jamaat.colour}>{row.jamaat.time}</Led>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="board-verse">
            <p lang="ar" dir="rtl">
              إِنَّ الصَّلَوٰةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَٰبًا مَّوْقُوتًا
            </p>
            <p>Surely salaah is ordained on the believers at prescribed times · An-Nisa 4:103</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** A time in lights, in a black window set into the board. */
function Led({ children, colour = "green" }: { children: string; colour?: "green" | "red" }) {
  return (
    <span className={`board-led${children ? ` led-${colour}` : " led-off"}`}>
      <Lit time={children || "--:--"} />
    </span>
  );
}

/** A time in the board's lights. The light font's own colon looks like a plus, so it has two round dots. */
function Lit({ time }: { time: string }) {
  const [hours, minutes] = time.split(":");
  return (
    <>
      {hours}
      <span aria-hidden="true" className="led-colon">
        <span />
        <span />
      </span>
      <span className="sr-only">:</span>
      {minutes}
    </>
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
