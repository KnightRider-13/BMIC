"use client";

import { useState } from "react";
import { useIslamicCalendar, type IslamicDay } from "@/lib/hooks";
import { DAY, formatDate } from "@/lib/time";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** A month of South Africa's Islamic calendar, the Ramadaan countdown and the coming occasions. */
export function IslamicCalendar() {
  const { calendar, failed, date: today } = useIslamicCalendar();
  const [chosen, setChosen] = useState<number | null>(null);

  if (!calendar || !today) {
    return (
      <div className="cal-layout">
        <div className="cal-side cal-empty">
          {failed ? <p>The Islamic calendar couldn&apos;t be loaded. Please try again later.</p> : <Loading />}
        </div>
        <div className="cal-month cal-empty">{!failed && <Loading />}</div>
      </div>
    );
  }

  const { months, ramadaan, upcoming, today: hijriToday } = calendar;
  const current = Math.max(0, months.findIndex((m) => m[m.length - 1].date >= today));
  const index = Math.min(chosen ?? current, months.length - 1);
  const month = months[index];
  const first = month[0];
  const last = month[month.length - 1];
  const occasionOn = new Map(upcoming.map((o) => [o.date, o]));
  const inRamadaan = hijriToday.hijri.month === 9;
  const daysToRamadaan = ramadaan ? Math.round((Date.parse(ramadaan.date) - Date.parse(today)) / DAY) : null;
  const { nextMonth } = hijriToday;
  // The moon is looked for on the evening of the 29th.
  const sighting = Date.parse(hijriToday.month.start) + 28 * DAY;

  return (
    <div className="cal-layout">
      <aside className="cal-side">
        <div className="cal-count">
          {inRamadaan ? (
            <>
              <small>Ramadaan Mubarak</small>
              <strong>Day {hijriToday.hijri.day}</strong>
              <span>of Ramadaan</span>
            </>
          ) : (
            <>
              <small>Ramadaan in</small>
              <strong>{daysToRamadaan ?? "–"}</strong>
              <span>
                {daysToRamadaan === 1 ? "day" : "days"}
                {ramadaan && ` · expected ${formatDate(ramadaan.date, { weekday: "short", day: "numeric", month: "long", year: "numeric" })}`}
              </span>
            </>
          )}
        </div>

        <h2 className="cal-side-title">Coming occasions</h2>
        <ul className="cal-events">
          {upcoming.map((o) => (
            <li key={o.date}>
              <button
                type="button"
                title={o.description}
                onClick={() => setChosen(months.findIndex((m) => m.some((d) => d.date === o.date)))}
              >
                <span>
                  <b>{o.name}</b>
                  <small>
                    {o.day} {o.monthName}
                  </small>
                </span>
                <time dateTime={o.date}>{formatDate(o.date, { day: "numeric", month: "short", year: "numeric" })}</time>
              </button>
            </li>
          ))}
        </ul>

        <p className="cal-sighting">
          {nextMonth.confirmed
            ? `${nextMonth.monthName} begins on ${formatDate(nextMonth.start, { weekday: "long", day: "numeric", month: "long" })}.`
            : `Moon sighting for ${nextMonth.monthName}: ${formatDate(sighting, { weekday: "long", day: "numeric", month: "long" })}.`}{" "}
          Dates follow South Africa&apos;s moon sighting and may move by a day.
        </p>
      </aside>

      <div className="cal-month">
        <div className="cal-month-head">
          <Turn label="Previous month" back disabled={index === 0} onClick={() => setChosen(index - 1)} />
          <div aria-live="polite">
            <h2>
              {first.monthName} {first.year}
            </h2>
            <p>
              {formatDate(first.date, { day: "numeric", month: "long" })} –{" "}
              {formatDate(last.date, { day: "numeric", month: "long", year: "numeric" })}
            </p>
          </div>
          <Turn label="Next month" disabled={index === months.length - 1} onClick={() => setChosen(index + 1)} />
        </div>

        <div className="cal-weekdays" aria-hidden="true">
          {WEEKDAYS.map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
        <ol className="cal-grid">
          {month.map((d) => (
            <Day key={d.date} day={d} today={d.date === today} occasion={occasionOn.get(d.date)?.name} />
          ))}
        </ol>
        <p className="cal-legend">
          <span className="cal-key cal-key-today" /> Today <span className="cal-key cal-key-occasion" /> Occasion
          <span className="cal-credit">Islamic dates: salaahtimes.co.za · Occasions: ummahapi.com</span>
        </p>
      </div>
    </div>
  );
}

function Day({ day, today, occasion }: { day: IslamicDay; today: boolean; occasion?: string }) {
  return (
    <li
      aria-current={today ? "date" : undefined}
      title={occasion}
      className={today ? "is-today" : occasion ? "is-occasion" : undefined}
      // The first day starts under its weekday.
      style={day.day === 1 ? { gridColumnStart: new Date(day.date).getUTCDay() + 1 } : undefined}
    >
      <b>{day.day}</b>
      <small>{formatDate(day.date, { day: "numeric", month: "short" })}</small>
      {occasion && <span className="sr-only">{occasion}</span>}
    </li>
  );
}

function Turn({ label, back = false, disabled, onClick }: { label: string; back?: boolean; disabled: boolean; onClick: () => void }) {
  return (
    <button type="button" className="cal-turn" aria-label={label} disabled={disabled} onClick={onClick}>
      {back ? "‹" : "›"}
    </button>
  );
}

function Loading() {
  return (
    <div className="skeleton-lines" role="status" aria-label="Loading the Islamic calendar">
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}
