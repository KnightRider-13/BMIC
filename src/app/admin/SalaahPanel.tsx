"use client";

import { useState } from "react";
import {
  firstClash,
  formatTime,
  masjidSalaah,
  salaahNames,
  timesFor,
  type MasjidTimes,
  type SalaahName,
  type Timetable,
} from "@/lib/salaah";
import { fieldClass, labelClass } from "@/components/Modal";
import { salaahChanges, salaahMessage } from "@/lib/share";
import { saveSalaah } from "./actions";
import { ErrorText, PanelTitle, useAction } from "./parts";
import { SharePrompt } from "./SharePrompt";

export function SalaahPanel({ set, today, timetable }: { set: MasjidTimes; today: string; timetable: Timetable }) {
  const [times, setTimes] = useState(set);
  const [saved, setSaved] = useState(false);
  // What the last save changed, to share.
  const [changes, setChanges] = useState<string[]>([]);
  const { busy, error, run } = useAction();
  const date = Date.parse(today);
  const day = timesFor(timetable, date);

  function change(name: keyof MasjidTimes, time: string) {
    setTimes({ ...times, [name]: time });
    setSaved(false);
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const before = set;
    const after = Object.fromEntries(
      [...form].filter(([, time]) => /^([01]\d|2[0-3]):[0-5]\d$/.test(String(time))),
    ) as MasjidTimes;
    run(
      () => saveSalaah(form),
      () => {
        setSaved(true);
        setChanges(salaahChanges(before, after));
      },
    );
  }

  const field = (name: keyof MasjidTimes, label: string, empty: string) => (
    <div className="flex flex-col gap-x-3 sm:flex-row sm:items-center">
      <input
        type="time"
        name={name}
        aria-label={label}
        value={times[name] ?? ""}
        onChange={(e) => change(name, e.target.value)}
        className="w-full max-w-28 rounded-lg border border-cream-200 bg-cream-50 px-2 py-1.5 text-base tabular-nums outline-none hover:border-gold-400 focus:border-gold-500 focus:ring-4 focus:ring-gold-400/20 sm:text-sm"
      />
      {times[name] ? (
        <button
          type="button"
          aria-label={`Clear ${label}`}
          onClick={() => change(name, "")}
          className="text-left text-xs font-medium text-forest-700 underline hover:text-gold-600"
        >
          Clear
        </button>
      ) : (
        <span className="whitespace-nowrap text-xs text-ink/65">{empty}</span>
      )}
    </div>
  );

  return (
    <form onSubmit={submit}>
      <PanelTitle title="Masjid Salaah Times">
        <div className="flex items-center gap-3">
          {saved && <span className="text-sm font-medium text-green-800">Saved</span>}
          <button disabled={busy} className="btn-red py-2! disabled:opacity-60">
            {busy ? "Saving…" : "Save Times"}
          </button>
        </div>
      </PanelTitle>
      <p className="mt-1 text-sm text-ink/70">Update salaah times. Leave blank for local JHB time.</p>
      <ErrorText>{error}</ErrorText>

      <table className="mt-3 w-full text-left">
        <thead>
          <tr className="text-xs uppercase tracking-wider text-forest-800">
            <th>Salaah</th>
            <th>Athaan</th>
            <th>Jamaat</th>
          </tr>
        </thead>
        <tbody>
          {salaahNames.map((name) => {
            const auto = masjidSalaah(day, { ...times, [`${name}Jamaat`]: "" }, name);
            return (
              <tr key={name} className="border-t border-cream-200">
                <th scope="row" className="py-2 pr-2 font-semibold text-forest-900">
                  {name}
                  <Clash timetable={timetable} date={date} name={name} times={times} />
                </th>
                <td className="py-2 pr-1.5">
                  {field(`${name}Athaan`, `${name} athaan`, `Automatic ${formatTime(auto.athaan)}`)}
                </td>
                <td className="py-2 pr-1.5">
                  {field(`${name}Jamaat`, `${name} jamaat`, `Automatic ${formatTime(auto.jamaat)}`)}
                </td>
              </tr>
            );
          })}
          <tr className="border-t border-cream-200">
            <th scope="row" className="py-2 pr-2 font-semibold text-forest-900">
              Zuhr
              <span className="block text-xs font-normal text-ink/65">Sundays and public holidays</span>
            </th>
            <td className="py-2 pr-1.5">{field("HolidayZuhrAthaan", "Holiday Zuhr athaan", "Not set")}</td>
            <td className="py-2 pr-1.5">{field("HolidayZuhrJamaat", "Holiday Zuhr jamaat", "Not set")}</td>
          </tr>
          <tr className="border-t border-cream-200">
            <th scope="row" className="py-2 pr-2 font-semibold text-forest-900">
              Jumu&apos;ah
              <span className="block text-xs font-normal text-ink/65">Lecture and jamaat</span>
            </th>
            <td className="py-2 pr-1.5">{field("JumuahLecture", "Jumu'ah lecture", "Not set")}</td>
            <td className="py-2 pr-1.5">{field("JumuahJamaat", "Jumu'ah jamaat", "Not set")}</td>
          </tr>
        </tbody>
      </table>
      {changes.length > 0 && <ShareChanges changes={changes} today={today} onClose={() => setChanges([])} />}
    </form>
  );
}

/** Offers to share the new times, starting when the masjid says. */
function ShareChanges({ changes, today, onClose }: { changes: string[]; today: string; onClose: () => void }) {
  const [from, setFrom] = useState("");
  return (
    <SharePrompt
      title="Salaah time changes"
      message={salaahMessage(changes, from)}
      path="/salaah-times"
      onClose={onClose}
    >
      <label className={`${labelClass} mt-4`}>
        Starting from (optional)
        <input type="date" min={today} value={from} onChange={(e) => setFrom(e.target.value)} className={fieldClass} />
      </label>
    </SharePrompt>
  );
}

/** Warns when a fixed time is, or soon will be, outside the salaah's time. */
function Clash({
  timetable,
  date,
  name,
  times,
}: {
  timetable: Timetable;
  date: number;
  name: SalaahName;
  times: MasjidTimes;
}) {
  const [first] = (["Athaan", "Jamaat"] as const)
    .flatMap((kind) => {
      const time = times[`${name}${kind}`];
      const clash = time && firstClash(timetable, date, name, time);
      return clash ? [{ kind: kind.toLowerCase(), ...clash }] : [];
    })
    .sort((a, b) => a.day - b.day);
  if (!first) return null;
  const when = new Date(first.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });
  return (
    <span className={`block max-w-72 text-xs font-medium ${first.day ? "text-ink/75" : "text-red-700"}`}>
      {first.day ? `Change the ${first.kind} by ${when}` : `Check the ${first.kind}`}: {name} {first.problem} at{" "}
      {formatTime(first.at % 1440)} {first.day ? "that day" : "today"}.
    </span>
  );
}
