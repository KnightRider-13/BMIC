"use client";

import { useState } from "react";
import { fieldClass, labelClass } from "@/components/Modal";
import { Icon } from "@/components/Icon";
import { formatDates, weekDays } from "@/lib/days";
import { formatDate } from "./parts";

const DAY = 86400000;

/** A calendar for choosing one day or several. */
export function DatesField({ value, today }: { value?: string; today: string }) {
  const [dates, setDates] = useState(value ? value.split(",") : []);
  const [month, setMonth] = useState((dates.find((d) => d >= today) ?? dates.at(-1) ?? today).slice(0, 7));

  const first = Date.parse(`${month}-01`);
  const blanks = (new Date(first).getUTCDay() + 6) % 7;
  const [year, number] = month.split("-").map(Number);
  const length = new Date(Date.UTC(year, number, 0)).getUTCDate();
  const iso = (time: number) => new Date(time).toISOString().slice(0, 10);

  const toggle = (date: string) =>
    setDates(dates.includes(date) ? dates.filter((d) => d !== date) : [...dates, date].sort());

  const arrow = (step: 1 | -1) => (
    <button
      type="button"
      aria-label={step === 1 ? "Next month" : "Previous month"}
      onClick={() => setMonth(iso(Date.UTC(year, number - 1 + step, 1)).slice(0, 7))}
      className={`rounded-full p-2 text-forest-800 transition hover:bg-gold-400/30 ${step === 1 ? "" : "rotate-180"}`}
    >
      <Icon name="arrow" className="h-4 w-4" />
    </button>
  );

  return (
    <div className={labelClass}>
      Date *
      <input type="hidden" name="date" value={dates.join(",")} />
      <button type="button" popoverTarget="calendar" className={`${fieldClass} text-left`}>
        {dates.length > 1 ? (
          formatDates(dates)
        ) : dates.length ? (
          formatDate(dates[0])
        ) : (
          <span className="text-ink/60">Select one or more days</span>
        )}
      </button>
      <div
        id="calendar"
        popover="auto"
        role="dialog"
        aria-label="Calendar"
        className="m-auto w-[min(21rem,calc(100%-2rem))] rounded-2xl bg-white p-5 text-sm font-normal normal-case tracking-normal text-ink shadow-2xl ring-2 ring-gold-500 backdrop:bg-forest-950/40"
      >
        <div className="flex items-center justify-between">
          {arrow(-1)}
          <p aria-live="polite" className="font-display text-xl font-extrabold tracking-tight text-forest-900">
            {new Date(first).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" })}
          </p>
          {arrow(1)}
        </div>
        <div className="mt-2 grid grid-cols-7 gap-1 text-center">
          {weekDays.map((d) => (
            <span key={d} aria-hidden="true" className="py-1 text-xs font-semibold text-forest-800">
              {d.slice(0, 3)}
            </span>
          ))}
          {Array.from({ length }, (_, i) => {
            const date = iso(first + i * DAY);
            const chosen = dates.includes(date);
            return (
              <button
                key={date}
                type="button"
                aria-label={formatDate(date)}
                aria-pressed={chosen}
                onClick={() => toggle(date)}
                style={i ? undefined : { gridColumnStart: blanks + 1 }}
                className={`aspect-square rounded-full tabular-nums transition ${
                  chosen
                    ? "bg-forest-900 font-semibold text-gold-300"
                    : `hover:bg-gold-400/30 ${date < today ? "text-ink/50" : ""}`
                } ${date === today ? "ring-1 ring-gold-500" : ""}`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          popoverTarget="calendar"
          popoverTargetAction="hide"
          className="btn-red mt-4 w-full justify-center py-2!"
        >
          Done
        </button>
      </div>
    </div>
  );
}
