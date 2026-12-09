"use client";

import { useState } from "react";
import type { Announcement } from "@/lib/content";
import { deleteAnnouncement, saveAnnouncement } from "./actions";
import { Field, formatDate, ItemForm, ItemRow, PanelTitle } from "./parts";

export function AnnouncementsPanel({ announcements, today }: { announcements: Announcement[]; today: string }) {
  const [editing, setEditing] = useState<Announcement | "new" | null>(null);
  const item = editing === "new" ? null : editing;
  return (
    <>
      <PanelTitle title="Announcements">
        <button onClick={() => setEditing("new")} className="btn-red py-2!">
          Add Announcement
        </button>
      </PanelTitle>
      <ul className="mt-2">
        {announcements.map((a) => (
          <ItemRow
            key={a.id}
            title={a.title}
            details={`${a.urgent ? "Urgent. " : ""}${a.until < today ? "Ended" : "Showing until"} ${formatDate(a.until)}`}
            onEdit={() => setEditing(a)}
            onDelete={() => deleteAnnouncement(a.id)}
          />
        ))}
      </ul>
      {!announcements.length && <p className="py-10 text-center text-ink/70">No announcements yet.</p>}
      {editing && (
        <ItemForm name="Announcement" id={item?.id} action={saveAnnouncement} onClose={() => setEditing(null)}>
          <Field name="title" label="Title *" example="Salaatul Janazah" value={item?.title} />
          <Field
            name="details"
            label="Details"
            example="Today after Zuhr, at the masjid"
            maxLength={160}
            value={item?.details}
          />
          <Field name="until" label="Last day to show it *" type="date" value={item?.until ?? today} />
          <label className="flex items-center gap-2.5 font-semibold text-forest-900">
            <input type="checkbox" name="urgent" defaultChecked={Boolean(item?.urgent)} className="h-5 w-5 accent-gold-500" />
            Urgent (show first)
          </label>
        </ItemForm>
      )}
    </>
  );
}
