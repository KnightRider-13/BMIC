"use client";

import { useState } from "react";
import { fieldClass, Modal } from "@/components/Modal";
import type { Admin } from "@/lib/auth";
import { addPerson, passwordCode, removePerson } from "./actions";
import type { Person } from "./page";
import { ErrorText, Field, ItemForm, PanelTitle, RowButton, useAction } from "./parts";

export function PeoplePanel({ people, me }: { people: Person[]; me: Admin }) {
  const [adding, setAdding] = useState(false);
  const [link, setLink] = useState<{ name: string; url: string } | null>(null);
  const { busy, error, run } = useAction();

  const makeLink = (person: Person) =>
    run(async () => {
      const res = await passwordCode(person.id);
      if (res.code) setLink({ name: person.name, url: `${location.origin}/#welcome=${res.code}` });
      return res.error;
    });

  return (
    <>
      <PanelTitle title="People">
        <button onClick={() => setAdding(true)} className="btn-red py-2!">
          Add Person
        </button>
      </PanelTitle>
      <ErrorText>{error}</ErrorText>
      <ul className="mt-3">
        {people.map((p) => (
          <li key={p.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-cream-200 py-2.5">
            <div className="min-w-0 flex-1 basis-40">
              <p className="font-semibold text-forest-900">
                {p.name}
                <span className="ml-2 rounded-full bg-cream-200 px-2 py-0.5 text-xs font-medium">
                  {p.role === "SUPREME" ? "Supreme" : "Manager"}
                </span>
              </p>
              <p className="break-words text-sm text-ink/75">
                {p.email}
                {!p.joined && " (hasn't chosen a password yet)"}
              </p>
            </div>
            <div className="flex gap-2">
              {(p.role === "MANAGER" || p.id === me.id) && (
                <RowButton disabled={busy} aria-label={`Password link for ${p.name}`} onClick={() => makeLink(p)}>
                  Password link
                </RowButton>
              )}
              {p.role === "MANAGER" && (
                <RowButton
                  disabled={busy}
                  aria-label={`Remove ${p.name}`}
                  onClick={() => confirm(`Remove ${p.name}?`) && run(() => removePerson(p.id))}
                >
                  Remove
                </RowButton>
              )}
            </div>
          </li>
        ))}
      </ul>
      {adding && <PersonForm onClose={() => setAdding(false)} />}
      {link && <LinkModal {...link} onClose={() => setLink(null)} />}
    </>
  );
}

function PersonForm({ onClose }: { onClose: () => void }) {
  return (
    <ItemForm name="Person" action={addPerson} onClose={onClose}>
      <Field name="name" label="Name *" />
      <Field name="email" label="Email address *" type="email" maxLength={200} />
    </ItemForm>
  );
}

function LinkModal({ name, url, onClose }: { name: string; url: string; onClose: () => void }) {
  const [copied, setCopied] = useState(false);
  return (
    <Modal title={`Link for ${name}`} onClose={onClose}>
      <p className="mb-4 mt-2 text-sm text-ink/75">Send privately. Works once, for 7 days.</p>
      <input readOnly value={url} aria-label="Private link" onFocus={(e) => e.target.select()} className={fieldClass} />
      <button
        onClick={() => navigator.clipboard.writeText(url).then(() => setCopied(true))}
        className="btn-red mt-4 w-full justify-center"
      >
        {copied ? "Copied" : "Copy Link"}
      </button>
    </Modal>
  );
}
