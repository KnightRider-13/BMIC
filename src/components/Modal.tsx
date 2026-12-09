"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Icon } from "./Icon";

export const labelClass = "block text-xs font-semibold uppercase tracking-wider text-forest-800";
export const fieldClass =
  "mt-1 w-full rounded-lg border border-cream-200 bg-white px-3.5 py-2.5 text-base font-normal normal-case tracking-normal text-ink outline-none transition placeholder:text-ink/40 hover:border-gold-400 focus:border-gold-500 focus:ring-4 focus:ring-gold-400/20 sm:text-sm";

export function Modal({
  title,
  onClose,
  wide = false,
  children,
}: {
  title: string;
  onClose: () => void;
  wide?: boolean;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return createPortal(
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        // Choosing no photo also sends a "cancel", from the file input.
        if (e.target !== e.currentTarget) return;
        e.preventDefault();
        onClose();
      }}
      className={`tw ${wide ? "max-w-3xl" : "max-w-md"} m-auto max-h-[calc(100svh-2rem)] w-[calc(100%-2rem)] overflow-y-auto rounded-2xl bg-cream-50 p-6 text-ink shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8)] ring-2 ring-gold-500 backdrop:bg-forest-950/75 backdrop:backdrop-blur-sm sm:p-8`}
    >
      <h2 className="pr-8 font-display text-3xl font-extrabold tracking-tight text-forest-900">{title}</h2>
      {children}
      {/* Last, so that the first field gets the focus. */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-3 top-3 rounded-full p-2 text-forest-800 transition duration-300 hover:rotate-90 hover:bg-gold-400"
      >
        <Icon name="close" />
      </button>
    </dialog>,
    document.body,
  );
}
