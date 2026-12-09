"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

/**
 * Shares a message and its link. Phones open their own share menu, sending the
 * picture as a photo where they can; computers get a small menu with WhatsApp,
 * Facebook, copying the message and saving the picture.
 */
export function ShareButton({
  title,
  message,
  path,
  className = "",
  big = false,
  picture,
}: {
  title: string;
  message: string;
  /** Where it is on this site, such as /events/12. */
  path: string;
  className?: string;
  /** A gold button, for a page of its own. */
  big?: boolean;
  /** A JPEG to send with the message. */
  picture?: string;
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const photo = useRef<Promise<File | null> | null>(null);
  const link = () => `${location.origin}${path}`;
  const text = () => `${message}\n${link()}`;

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !menu.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  // Fetched as the button is pressed, so it is ready by the time it is let go.
  function getPhoto() {
    if (!picture || !navigator.canShare) return Promise.resolve(null);
    photo.current ??= fetch(picture)
      .then((res) => (res.ok ? res.blob() : null))
      .then(
        (blob) =>
          blob && new File([blob], `${title.replace(/[^\w ]+/g, "").trim() || "picture"}.jpg`, { type: "image/jpeg" }),
      )
      .catch(() => null);
    return photo.current;
  }

  async function share() {
    if (navigator.share && matchMedia("(pointer: coarse)").matches) {
      const file = await getPhoto();
      const withPhoto = file && navigator.canShare({ files: [file], text: text() });
      // Cancelling the phone's menu is not a problem.
      await navigator.share(withPhoto ? { files: [file], text: text() } : { text: text() }).catch(() => {});
      return;
    }
    setCopied(false);
    setOpen(!open);
  }

  async function copy() {
    await navigator.clipboard.writeText(text()).catch(() => {});
    setCopied(true);
    setTimeout(() => setOpen(false), 1200);
  }

  const item =
    "flex w-full items-center gap-2 px-4 py-2 text-left text-sm font-medium text-forest-900 hover:bg-cream-100";
  return (
    <div ref={menu} className={`relative ${className}`}>
      <button
        type="button"
        aria-label={`Share: ${title}`}
        aria-expanded={open}
        onPointerDown={getPhoto}
        onClick={share}
        className={
          big
            ? "btn-red"
            : "inline-flex w-full items-center justify-center gap-2 rounded-lg border border-forest-900/25 px-4 py-1.5 text-sm font-semibold text-forest-900 transition hover:border-forest-900 hover:bg-forest-900 hover:text-white"
        }
      >
        <Icon name="share" className={big ? "h-5 w-5" : "h-4 w-4"} /> Share
      </button>
      {open && (
        <div
          className={`absolute bottom-full ${big ? "left-0" : "right-0"} z-20 mb-2 w-44 overflow-hidden rounded-lg bg-white py-1 shadow-xl ring-1 ring-forest-900/10`}
        >
          <a
            href={`https://wa.me/?text=${encodeURIComponent(text())}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className={item}
          >
            WhatsApp
          </a>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link())}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className={item}
          >
            Facebook
          </a>
          <button type="button" onClick={copy} className={item}>
            {copied ? "Copied" : "Copy message"}
          </button>
          {picture && (
            <a href={picture} download onClick={() => setOpen(false)} className={item}>
              Save picture
            </a>
          )}
        </div>
      )}
    </div>
  );
}
