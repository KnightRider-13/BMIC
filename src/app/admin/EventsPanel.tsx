"use client";

import { useState } from "react";
import { fieldClass, labelClass, Modal } from "@/components/Modal";
import {
  eventDays,
  onDay,
  photos,
  places,
  repeatLabel,
  repeats,
  splitEvents,
  type EventItem,
  type Repeat,
} from "@/lib/content";
import { formatDates } from "@/lib/days";
import type { MasjidTimes } from "@/lib/salaah";
import { dayOffMessage, eventMessage, sharePicture } from "@/lib/share";
import { deleteEvent, saveEvent, saveEventDay } from "./actions";
import { DatesField } from "./DatesField";
import { chipClass, Field, formatDate, ItemForm, ItemRow, PanelTitle, RowButton } from "./parts";
import { Picture, PicturePicker } from "./PicturePicker";
import { PlaceField } from "./PlaceField";
import { SharePrompt } from "./SharePrompt";
import { TimeField } from "./TimeField";

const DAY = 86400000;
const iso = (time: number) => new Date(time).toISOString().slice(0, 10);

export function EventsPanel({ events, today, salaah }: { events: EventItem[]; today: string; salaah: MasjidTimes }) {
  const [editing, setEditing] = useState<EventItem | "new" | null>(null);
  const [shared, setShared] = useState<{ id: number; day?: string } | null>(null);
  const [daysOf, setDaysOf] = useState<number | null>(null);
  const { coming, past, archived } = splitEvents(events, today);
  const lists = { Upcoming: coming, Past: past, Archived: archived };
  const [filter, setFilter] = useState<keyof typeof lists>("Upcoming");
  // The lists show a repeating event on one of its days; the forms change the event itself.
  const stored = (id: number) => events.find((e) => e.id === id)!;
  const repeating = daysOf === null ? null : events.find((e) => e.id === daysOf);

  return (
    <>
      <PanelTitle title="Events">
        <button onClick={() => setEditing("new")} className="btn-red py-2!">
          Add Event
        </button>
      </PanelTitle>
      <div role="group" aria-label="Show" className="mt-3 flex flex-wrap gap-2">
        {(Object.keys(lists) as (keyof typeof lists)[]).map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === filter}
            onClick={() => setFilter(name)}
            className={chipClass(name === filter)}
          >
            {name} ({lists[name].length})
          </button>
        ))}
      </div>
      <ul className="mt-3">
        {lists[filter].map((e) => (
          <ItemRow
            key={`${e.id} ${e.day}`}
            title={e.title}
            details={`${
              e.repeat
                ? `${repeatLabel(e)}, ${e.over ? "last" : "next"} ${formatDate(e.day)}`
                : e.date.includes(",")
                  ? formatDates(e.date.split(","))
                  : formatDate(e.date)
            }, ${e.time}`}
            picture={<Picture src={e.image || photos[0]} className="h-12 w-[4.8rem] rounded-md" />}
            onEdit={() => setEditing(stored(e.id))}
            onDelete={() => deleteEvent(e.id)}
          >
            {e.repeat && (
              <RowButton aria-label={`Dates of ${e.title}`} onClick={() => setDaysOf(e.id)}>
                Dates
              </RowButton>
            )}
          </ItemRow>
        ))}
      </ul>
      {!lists[filter].length && <p className="py-10 text-center text-ink/70">No {filter.toLowerCase()} events.</p>}
      {editing && (
        <EventForm
          event={editing === "new" ? null : editing}
          today={today}
          onClose={() => setEditing(null)}
          onSaved={(id) => setShared({ id })}
        />
      )}
      {repeating && (
        <EventDays
          event={repeating}
          today={today}
          onClose={() => setDaysOf(null)}
          onSaved={(day) => setShared({ id: repeating.id, day })}
        />
      )}
      {shared && <ShareEvent {...shared} events={events} salaah={salaah} onClose={() => setShared(null)} />}
    </>
  );
}

/** Offers to share an event once it is saved, or one of its days. */
function ShareEvent({
  id,
  day,
  events,
  salaah,
  onClose,
}: {
  id: number;
  day?: string;
  events: EventItem[];
  salaah: MasjidTimes;
  onClose: () => void;
}) {
  // Only once the saved event has come back from the server.
  const stored = events.find((e) => e.id === id);
  if (!stored) return null;
  if (day && stored.changes.find((c) => c.day === day)?.skip) {
    return (
      <SharePrompt title={stored.title} message={dayOffMessage(stored, day)} path={`/events/${id}`} onClose={onClose} />
    );
  }
  const event = day ? onDay(stored, day, false) : stored.repeat ? onDay(stored, stored.day, stored.over) : stored;
  if (event.over) return null;
  return (
    <SharePrompt
      title={event.title}
      message={eventMessage(event, salaah)}
      path={day ? `/events/${id}?day=${day}` : `/events/${id}`}
      picture={sharePicture(event.image || photos[0])}
      onClose={onClose}
    />
  );
}

function EventForm({
  event,
  today,
  onClose,
  onSaved,
}: {
  event: EventItem | null;
  today: string;
  onClose: () => void;
  onSaved: (id: number) => void;
}) {
  return (
    <ItemForm
      name="Event"
      id={event?.id}
      action={saveEvent}
      onClose={onClose}
      onSaved={onSaved}
      aside={
        <div className="space-y-3.5">
          <PicturePicker kind="photo" value={event?.image || photos[0]} />
          <Field name="details" label="More info" rows={4} maxLength={600} value={event?.details} />
        </div>
      }
    >
      <Field name="title" label="Title *" value={event?.title} />
      <DatesField value={event?.date} today={today} />
      <RepeatField repeat={event?.repeat ?? ""} until={event?.until ?? ""} />
      <TimeField value={event?.time} />
      <PlaceField value={event?.venue} places={places} />
    </ItemForm>
  );
}

function RepeatField({ repeat, until }: { repeat: Repeat; until: string }) {
  const [value, setValue] = useState(repeat);
  return (
    <div className="grid grid-cols-2 gap-2">
      <label className={labelClass}>
        Repeats
        <select name="repeat" value={value} onChange={(e) => setValue(e.target.value as Repeat)} className={fieldClass}>
          {Object.entries(repeats).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </label>
      {value && <Field name="until" label="Last day" type="date" value={until} />}
    </div>
  );
}

/** The next 8 weeks of a repeating event, each of which can be changed. */
function EventDays({
  event,
  today,
  onClose,
  onSaved,
}: {
  event: EventItem;
  today: string;
  onClose: () => void;
  onSaved: (day: string) => void;
}) {
  const [day, setDay] = useState<string | null>(null);
  // With the skipped days, so they can be put back.
  const days = eventDays({ ...event, changes: [] }, today, iso(Date.parse(today) + 56 * DAY));
  const change = (d: string) => event.changes.find((c) => c.day === d);

  return (
    <Modal title={event.title} onClose={onClose}>
      <ul className="mt-4">
        {days.map((d) => {
          const c = change(d);
          const what = c?.skip
            ? "Not on"
            : c
              ? [c.title, c.time, c.details && "More info", c.image && "Picture"].filter(Boolean).join(", ")
              : "As usual";
          return (
            <li key={d} className="flex items-center gap-3 border-t border-cream-200 py-2">
              <div className="min-w-0 flex-1">
                <p className={`font-semibold ${c?.skip ? "text-ink/50 line-through" : "text-forest-900"}`}>
                  {formatDate(d)}
                </p>
                <p className={`truncate text-sm ${c ? "text-gold-600" : "text-ink/60"}`}>{what}</p>
              </div>
              <RowButton aria-label={`Change ${formatDate(d)}`} onClick={() => setDay(d)}>
                Change
              </RowButton>
            </li>
          );
        })}
      </ul>
      {!days.length && <p className="py-8 text-center text-ink/70">No more days.</p>}
      {day && <DayForm event={event} day={day} onClose={() => setDay(null)} onSaved={() => onSaved(day)} />}
    </Modal>
  );
}

/** What's different on one day. Anything left empty stays as usual. */
function DayForm({
  event,
  day,
  onClose,
  onSaved,
}: {
  event: EventItem;
  day: string;
  onClose: () => void;
  onSaved: () => void;
}) {
  const c = event.changes.find((x) => x.day === day);
  const [time, setTime] = useState(Boolean(c?.time));
  const [picture, setPicture] = useState(Boolean(c?.image));
  const check = "flex items-center gap-2.5 font-semibold text-forest-900";
  const box = "h-5 w-5 accent-gold-500";
  return (
    <ItemForm
      name="Day"
      title={formatDate(day)}
      action={saveEventDay}
      onClose={onClose}
      onSaved={onSaved}
      aside={
        <div className="space-y-3.5">
          <label className={check}>
            <input type="checkbox" checked={picture} onChange={(e) => setPicture(e.target.checked)} className={box} />
            Different picture
          </label>
          {picture && <PicturePicker kind="photo" value={c?.image || event.image || photos[0]} />}
          <Field name="details" label="More info" rows={4} maxLength={600} value={c?.details} example={event.details} />
        </div>
      }
    >
      <input type="hidden" name="event" value={event.id} />
      <input type="hidden" name="day" value={day} />
      <Field name="title" label="Title" value={c?.title} example={event.title} />
      <label className={check}>
        <input type="checkbox" checked={time} onChange={(e) => setTime(e.target.checked)} className={box} />
        Different time
      </label>
      {time && <TimeField value={c?.time || event.time} />}
      <label className={check}>
        <input type="checkbox" name="skip" defaultChecked={Boolean(c?.skip)} className={box} />
        Not on this day
      </label>
    </ItemForm>
  );
}
