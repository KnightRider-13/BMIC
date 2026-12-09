"use client";

import { useState, useTransition } from "react";
import { fieldClass, labelClass, Modal } from "@/components/Modal";
import { contentChanged } from "@/lib/useContent";

/** What an action that saves something says: a problem, or the id of what it saved. */
export type Result = string | { saved: number } | undefined | void;

/** Runs a dashboard action, and keeps its error message if there is one. */
export function useAction() {
  const [busy, start] = useTransition();
  const [error, setError] = useState("");
  const run = (action: () => Promise<Result>, onDone?: (saved?: number) => void) =>
    start(async () => {
      let result: Result;
      try {
        result = await action();
      } catch {
        result = "Something went wrong. Please try again.";
      }
      const problem = typeof result === "string" ? result : "";
      setError(problem);
      if (problem) return;
      contentChanged();
      onDone?.(result ? (result as { saved: number }).saved : undefined);
    });
  return { busy, error, run };
}

export const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

/** A button that is either chosen or not. */
export const chipClass = (chosen: boolean) =>
  `rounded-full border px-4 py-1.5 text-sm font-semibold normal-case tracking-normal transition ${
    chosen ? "border-gold-500 bg-gold-400/25 text-forest-900" : "border-cream-200 text-forest-800 hover:border-gold-500"
  }`;

/** One event, class or announcement in its list. */
export function ItemRow({
  title,
  details,
  picture,
  onEdit,
  onDelete,
  children,
}: {
  title: string;
  details: string;
  picture?: React.ReactNode;
  /** More buttons, before Edit. */
  children?: React.ReactNode;
  onEdit: () => void;
  onDelete: () => Promise<Result>;
}) {
  const { busy, error, run } = useAction();
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-cream-200 py-2.5">
      {picture}
      <div className="min-w-0 flex-1 basis-40">
        <p className="font-semibold text-forest-900">{title}</p>
        <p className="text-sm text-ink/75">{details}</p>
        <ErrorText>{error}</ErrorText>
      </div>
      <div className="flex gap-2">
        {children}
        <RowButton aria-label={`Edit ${title}`} onClick={onEdit}>
          Edit
        </RowButton>
        <RowButton
          aria-label={`Delete ${title}`}
          disabled={busy}
          onClick={() => confirm(`Delete "${title}"?`) && run(onDelete)}
        >
          Delete
        </RowButton>
      </div>
    </li>
  );
}

/** The pop-up for adding or editing one of them. */
export function ItemForm({
  name,
  id,
  action,
  onClose,
  onSaved,
  aside,
  title,
  children,
}: {
  name: string;
  id?: number;
  /** In place of "Edit Event", with a plain Save button. */
  title?: string;
  action: (form: FormData) => Promise<Result>;
  onClose: () => void;
  /** After saving, with the id of what was saved. */
  onSaved?: (id: number) => void;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  const { busy, error, run } = useAction();

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    run(
      () => action(form),
      (saved) => {
        onClose();
        if (saved) onSaved?.(saved);
      },
    );
  }

  return (
    <Modal title={title ?? `${id ? "Edit" : "Add"} ${name}`} onClose={onClose} wide={Boolean(aside)}>
      <form onSubmit={submit} className={`mt-4 grid gap-x-8 gap-y-4 ${aside ? "md:grid-cols-2" : ""}`}>
        <input type="hidden" name="id" value={id ?? ""} />
        <div className="space-y-3.5">{children}</div>
        {aside}
        <div className="col-span-full">
          <ErrorText>{error}</ErrorText>
          <button disabled={busy} className="btn-red w-full justify-center disabled:opacity-60">
            {busy ? "Saving…" : title ? "Save" : `Save ${name}`}
          </button>
        </div>
      </form>
    </Modal>
  );
}

/** A label ending in * makes the field required. */
export function Field({
  name,
  label,
  value,
  example,
  type = "text",
  maxLength = 80,
  rows,
}: {
  name: string;
  label: string;
  value?: string;
  example?: string;
  type?: string;
  maxLength?: number;
  /** Makes it a bigger box, for a few lines. */
  rows?: number;
}) {
  const props = {
    name,
    required: label.endsWith("*"),
    maxLength,
    placeholder: example,
    defaultValue: value,
    className: fieldClass,
  };
  return (
    <label className={labelClass}>
      {label}
      {rows ? <textarea {...props} rows={rows} /> : <input {...props} type={type} />}
    </label>
  );
}

export function ErrorText({ children }: { children: string }) {
  return (
    children && (
      <p role="alert" className="text-sm text-red-700">
        {children}
      </p>
    )
  );
}

export function PanelTitle({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="font-display text-2xl font-extrabold tracking-tight text-forest-900">{title}</h2>
      {children}
    </div>
  );
}

export function RowButton(props: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      {...props}
      className="rounded-md border border-cream-200 px-3 py-1.5 text-sm font-semibold text-forest-800 transition hover:border-gold-500 hover:bg-cream-100 disabled:opacity-60"
    />
  );
}
