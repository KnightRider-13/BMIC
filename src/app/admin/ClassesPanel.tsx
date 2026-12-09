"use client";

import { useState } from "react";
import { icons, type ClassItem } from "@/lib/content";
import { classMessage, sharePicture } from "@/lib/share";
import { deleteClass, saveClass } from "./actions";
import { Field, ItemForm, ItemRow, PanelTitle } from "./parts";
import { Picture, PicturePicker } from "./PicturePicker";
import { SharePrompt } from "./SharePrompt";
import { TimeField } from "./TimeField";
import { WeekDaysField } from "./WeekDaysField";

export function ClassesPanel({ classes }: { classes: ClassItem[] }) {
  const [editing, setEditing] = useState<ClassItem | "new" | null>(null);
  const [shared, setShared] = useState<number | null>(null);
  // Once the saved class has come back from the server.
  const sharing = classes.find((c) => c.id === shared);
  return (
    <>
      <PanelTitle title="Classes">
        <button onClick={() => setEditing("new")} className="btn-red py-2!">
          Add Class
        </button>
      </PanelTitle>
      <ul className="mt-2">
        {classes.map((c) => (
          <ItemRow
            key={c.id}
            title={c.title}
            details={`${c.days}, ${c.time}`}
            picture={<Picture src={c.image} className="h-12 w-[4.8rem] rounded-md" />}
            onEdit={() => setEditing(c)}
            onDelete={() => deleteClass(c.id)}
          />
        ))}
      </ul>
      {!classes.length && <p className="py-10 text-center text-ink/70">No classes yet.</p>}
      {editing && (
        <ClassForm item={editing === "new" ? null : editing} onClose={() => setEditing(null)} onSaved={setShared} />
      )}
      {sharing && (
        <SharePrompt
          title={sharing.title}
          message={classMessage(sharing)}
          path={`/classes/${sharing.id}`}
          picture={sharePicture(sharing.image)}
          onClose={() => setShared(null)}
        />
      )}
    </>
  );
}

function ClassForm({
  item,
  onClose,
  onSaved,
}: {
  item: ClassItem | null;
  onClose: () => void;
  onSaved: (id: number) => void;
}) {
  return (
    <ItemForm
      name="Class"
      id={item?.id}
      action={saveClass}
      onClose={onClose}
      onSaved={onSaved}
      aside={
        <div className="space-y-3.5">
          <PicturePicker kind="icon" value={item?.image || icons[0]} />
          <Field name="details" label="More info" rows={4} maxLength={600} value={item?.details} />
        </div>
      }
    >
      <Field name="title" label="Title *" value={item?.title} />
      <Field name="audience" label="Who it's for" example="All Ages" value={item?.audience} />
      <WeekDaysField value={item?.days} />
      <TimeField value={item?.time} />
      <Field name="teacher" label="Teacher" value={item?.teacher} />
      <Field name="phone" label="Teacher's phone" type="tel" value={item?.phone} />
    </ItemForm>
  );
}
