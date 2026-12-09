"use client";

import { useState } from "react";
import { fieldClass, labelClass } from "@/components/Modal";
import { salaahNames } from "@/lib/salaah";
import { chipClass } from "./parts";

const salaahs = [...salaahNames, "Jumu'ah"];

/**
 * Either a time, as "08:00 – 11:00", or before, after or at a salaah, as "After
 * Maghrib". "At Jumu'ah" shows the Jumu'ah times from the salaah board.
 */
export function TimeField({ value = "", label = "Time *" }: { value?: string; label?: string }) {
  const salaah = value.match(/^(Before|After|At) (.+)$/);
  const [from = "", to = ""] = value.match(/\d\d:\d\d/g) ?? [];
  const [bySalaah, setBySalaah] = useState(Boolean(salaah));
  const [when, setWhen] = useState(salaah?.[1] ?? "After");
  const [name, setName] = useState(salaah && salaahs.includes(salaah[2]) ? salaah[2] : "");
  const [start, setStart] = useState(from);
  const [end, setEnd] = useState(to);
  const time = bySalaah ? name && `${when} ${name}` : start && end ? `${start} – ${end}` : start;

  return (
    <div role="group" aria-label="Time" className={labelClass}>
      {label}
      <input type="hidden" name="time" value={time} />
      <div className="mt-1 grid grid-cols-2 gap-2">
        {[false, true].map((option) => (
          <button
            key={String(option)}
            type="button"
            aria-pressed={bySalaah === option}
            onClick={() => setBySalaah(option)}
            className={chipClass(bySalaah === option)}
          >
            {option ? "Salaah" : "Clock"}
          </button>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-2 gap-2">
        {bySalaah ? (
          <>
            <select aria-label="Before or after" value={when} onChange={(e) => setWhen(e.target.value)} className={fieldClass}>
              <option>Before</option>
              <option>After</option>
              <option>At</option>
            </select>
            <select aria-label="Salaah" required value={name} onChange={(e) => setName(e.target.value)} className={fieldClass}>
              <option value="" disabled>
                Select salaah
              </option>
              {salaahs.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </>
        ) : (
          <>
            <label className="mt-1 text-[0.7rem]">
              Start
              <input type="time" required value={start} onChange={(e) => setStart(e.target.value)} className={fieldClass} />
            </label>
            <label className="mt-1 text-[0.7rem]">
              End (optional)
              <input type="time" value={end} onChange={(e) => setEnd(e.target.value)} className={fieldClass} />
            </label>
          </>
        )}
      </div>
    </div>
  );
}
