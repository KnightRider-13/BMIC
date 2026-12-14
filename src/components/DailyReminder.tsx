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
        <div>
          <small>{date ? formatDate(date, { weekday: "long", day: "numeric", month: "long" }) : "Today"}</small>
          <strong>{hijri ? `${hijri.day} ${hijri.monthName}` : "…"}</strong>
          <span>{hijri ? `${hijri.year} AH` : " "}</span>
        </div>
        {inRamadaan ? (
          <div>
            <small>Ramadaan Mubarak</small>
            <strong>Day {hijri.day}</strong>
            <span>of Ramadaan</span>
          </div>
        ) : (
          <div>
            <small>Ramadaan in</small>
            <strong>
              {daysToRamadaan ?? "–"} {daysToRamadaan === 1 ? "day" : "days"}
            </strong>
            <span>
              {ramadaan
                ? `Expected ${formatDate(ramadaan.date, { day: "numeric", month: "long", year: "numeric" })}`
                : " "}
            </span>
          </div>
        )}
        {nextOccasion && (
          <div>
            <small>Next occasion</small>
            <strong>{nextOccasion.name}</strong>
            <span>{formatDate(nextOccasion.date, { weekday: "long", day: "numeric", month: "long" })}</span>
          </div>
        )}
        <Link className="btn btn-primary" href="/islamic-calendar">
          Islamic calendar ↗
        </Link>
      </aside>

      <DailyCard
        title="Verse of the day"
        failed={failed}
        content={
          daily && {
            arabic: daily.verse.arabic,
            text: daily.verse.text,
            source: daily.verse.source,
            credit: "Translation: Sahih International",
          }
        }
      />
      <DailyCard
        title="Hadith of the day"
        failed={failed}
        content={
          daily && {
            text: daily.hadith.text,
            source: daily.hadith.source,
            credit: `Narrated by ${daily.hadith.narrator}`,
          }
        }
      />
    </div>
  );
}

/** The verse and the hadith have the same card: title, text in the middle, then where it is from. */
function DailyCard({
  title,
  content,
  failed,
}: {
  title: string;
  content: { arabic?: string; text: string; source: string; credit: string } | null;
  failed: boolean;
}) {
  return (
    <article className="daily-card" aria-busy={!content && !failed}>
      <h3>{title}</h3>
      <div className="daily-card-body">
        <div>
          {content ? (
            <>
              {content.arabic && (
                <p className="daily-arabic" lang="ar" dir="rtl">
                  {content.arabic}
                </p>
              )}
              <p className="daily-text">{content.text}</p>
            </>
          ) : (
            <Placeholder failed={failed} />
          )}
        </div>
      </div>
      <footer>
        <b>{content?.source ?? " "}</b>
        <span>{content?.credit ?? " "}</span>
      </footer>
    </article>
  );
}

function Placeholder({ failed }: { failed: boolean }) {
  if (failed) return <p className="daily-text">Today&apos;s reminder couldn&apos;t be loaded. Please try again later.</p>;
  return (
    <div className="skeleton-lines" role="status" aria-label="Loading">
      <span />
      <span />
      <span />
    </div>
  );
}
