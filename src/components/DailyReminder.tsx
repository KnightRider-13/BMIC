"use client";

import Link from "next/link";
import { useDaily, useIslamicCalendar } from "@/lib/hooks";
import { DAY, formatDate } from "@/lib/time";

/** Today's Islamic date, the Ramadaan countdown, and the verse and hadith of the day. */
export function DailyReminder() {
  const { data: daily, failed } = useDaily();
  const { calendar, date } = useIslamicCalendar();
  const hijri = calendar?.today.hijri;
  const ramadaan = calendar?.ramadaan;
  const inRamadaan = hijri?.month === 9;
  const daysToRamadaan = ramadaan && date ? Math.round((Date.parse(ramadaan.date) - Date.parse(date)) / DAY) : null;
  const nextOccasion = calendar?.upcoming[0];

  return (
    <div className="daily-grid">
      <aside className="daily-today">
        <div className="kicker">Today</div>
        <p className="daily-greg">{date ? formatDate(date, { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : " "}</p>
        <p className="daily-hijri">{hijri ? `${hijri.day} ${hijri.monthName}` : "…"}</p>
        <p className="daily-hijri-year">{hijri ? `${hijri.year} AH` : " "}</p>

        <div className="daily-count">
          {inRamadaan ? (
            <>
              <small>Ramadaan Mubarak</small>
              <strong>Day {hijri.day}</strong>
              <span>of Ramadaan</span>
            </>
          ) : (
            <>
              <small>Ramadaan in</small>
              <strong>{daysToRamadaan ?? "–"}</strong>
              <span>{daysToRamadaan === 1 ? "day" : "days"}{ramadaan && ` · expected ${formatDate(ramadaan.date, { day: "numeric", month: "short", year: "numeric" })}`}</span>
            </>
          )}
        </div>

        {nextOccasion && (
          <p className="daily-next">
            <small>Next occasion</small>
            <b>{nextOccasion.name}</b>
            <span>{formatDate(nextOccasion.date, { weekday: "short", day: "numeric", month: "long" })}</span>
          </p>
        )}

        <div className="daily-links">
          <Link className="btn btn-primary" href="/islamic-calendar">
            Islamic calendar ↗
          </Link>
          <Link className="btn btn-outline" href="/zakaat">
            Zakaat calculator
          </Link>
        </div>
      </aside>

      <article className="daily-card daily-verse" aria-busy={!daily}>
        <div className="daily-card-head">
          <span className="daily-tag">Verse of the day</span>
          {daily && <span className="daily-ref">{daily.verse.source}</span>}
        </div>
        <div className="daily-card-body">
          {daily ? (
            <>
              <p className="daily-arabic" lang="ar" dir="rtl">
                {daily.verse.arabic}
              </p>
              <p className="daily-translation">“{daily.verse.text}”</p>
            </>
          ) : (
            <Placeholder failed={failed} />
          )}
        </div>
        <p className="daily-source">Translation: Sahih International</p>
      </article>

      <article className="daily-card daily-hadith" aria-busy={!daily}>
        <div className="daily-card-head">
          <span className="daily-tag">Hadith of the day</span>
          {daily && <span className="daily-ref">{daily.hadith.source}</span>}
        </div>
        <div className="daily-card-body">
          {daily ? (
            <>
              <p className="daily-narrator">Narrated by {daily.hadith.narrator}</p>
              <p className="daily-translation">{daily.hadith.text}</p>
            </>
          ) : (
            <Placeholder failed={failed} />
          )}
        </div>
      </article>
    </div>
  );
}

function Placeholder({ failed }: { failed: boolean }) {
  if (failed) return <p className="daily-translation">Today&apos;s reminder couldn&apos;t be loaded. Please try again later.</p>;
  return (
    <div className="skeleton-lines" role="status" aria-label="Loading">
      <span />
      <span />
      <span />
    </div>
  );
}
