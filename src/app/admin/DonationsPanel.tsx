"use client";

import { useState } from "react";
import type { Appeal } from "@/lib/content";
import { endAppeal, saveAppeal } from "./actions";
import { Field, formatDate, ItemForm, ItemRow, PanelTitle } from "./parts";

export function DonationsPanel({ appeal, today }: { appeal: Appeal | null; today: string }) {
  const [editing, setEditing] = useState(false);
  return (
    <>
      <PanelTitle title="Donations">
        {!appeal && (
          <button onClick={() => setEditing(true)} className="btn-red py-2!">
            Add Appeal
          </button>
        )}
      </PanelTitle>
      {appeal ? (
        <ul className="mt-2">
          <ItemRow
            title={appeal.title}
            details={`Reference: ${appeal.reference}. Showing until ${formatDate(appeal.until)}`}
            onEdit={() => setEditing(true)}
            onDelete={endAppeal}
          />
        </ul>
      ) : (
        <p className="py-10 text-center text-ink/70">No appeal running.</p>
      )}
      {editing && (
        <ItemForm name="Appeal" id={appeal ? 1 : undefined} action={saveAppeal} onClose={() => setEditing(false)}>
          <Field name="title" label="Title *" example="Building Fund" maxLength={50} value={appeal?.title} />
          <Field
            name="details"
            label="Message"
            example="Help us extend the sisters' section"
            maxLength={300}
            value={appeal?.details}
          />
          <Field
            name="reference"
            label="Payment reference *"
            example="Building"
            maxLength={20}
            value={appeal?.reference}
          />
          <Field name="until" label="Last day *" type="date" value={appeal?.until ?? today} />
        </ItemForm>
      )}
    </>
  );
}
