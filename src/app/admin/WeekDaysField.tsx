"use client";

import { useState } from "react";
import { labelClass } from "@/components/Modal";
import { formatWeekDays, parseWeekDays, weekDays } from "@/lib/days";
import { chipClass } from "./parts";

/** The days of the week a class is on. */
export function WeekDaysField({ value = "" }: { value?: string }) {
  const [days, setDays] = useState(() => parseWeekDays(value));
  return (
    <div role="group" aria-label="Days" className={labelClass}>
      Days *
      <input type="hidden" name="days" value={formatWeekDays(days)} />
      <div className="mt-1 grid grid-cols-7 gap-1">
        {weekDays.map((name, d) => (
          <button
            key={name}
            type="button"
            aria-pressed={days.includes(d)}
            onClick={() => setDays(days.includes(d) ? days.filter((x) => x !== d) : [...days, d])}
            className={`${chipClass(days.includes(d))} px-0! text-xs!`}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
