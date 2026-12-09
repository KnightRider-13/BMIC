"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Icon } from "./Icon";

const buttonClass =
  "mt-auto inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-1.5 text-sm font-semibold transition";

/** A card that turns over to show more when its More Info button is pressed. */
export function FlipCard({
  title,
  more,
  href,
  share,
  picture,
  className = "",
  children,
}: {
  title: string;
  /** What is on the back. Without it there is no button. */
  more: React.ReactNode;
  /** Its own page, which the whole front of the card opens. */
  href: string;
  /** A share button, beside More Info. */
  share?: React.ReactNode;
  picture: React.ReactNode;
  /** For everything under the picture. */
  className?: string;
  children: React.ReactNode;
}) {
  const [turned, setTurned] = useState(false);
  const open = useRef<HTMLButtonElement>(null);
  const back = useRef<HTMLButtonElement>(null);

  function turn(over: boolean) {
    setTurned(over);
    requestAnimationFrame(() => (over ? back : open).current?.focus({ preventScroll: true }));
  }

  return (
    <article className="group flex perspective-distant transition hover:-translate-y-1">
      <div
        className={`relative flex w-full transition-transform duration-700 transform-3d ${turned ? "rotate-y-180" : ""}`}
      >
        <div
          inert={turned}
          className="relative flex w-full flex-col overflow-hidden rounded-xl border border-cream-200 bg-white shadow-[0_10px_30px_-18px_rgb(32_73_55/0.45)] backface-hidden"
        >
          <Link href={href} aria-label={title} className="absolute inset-0 z-10" />
          {picture}
          <div className={`flex flex-1 flex-col ${className}`}>
            {children}
            {(more || share) && (
              <>
                <span className="h-[1.5svh]" />
                <div className="relative z-20 mt-auto flex gap-2">
                  {more && (
                    <button
                      ref={open}
                      type="button"
                      aria-label={`More info: ${title}`}
                      onClick={() => turn(true)}
                      className={`${buttonClass} flex-1 border-gold-500 text-forest-900 hover:bg-gold-400`}
                    >
                      More Info
                    </button>
                  )}
                  {share}
                </div>
              </>
            )}
          </div>
        </div>
        {more && (
          <div
            inert={!turned}
            className="absolute inset-0 flex rotate-y-180 flex-col rounded-xl border border-gold-500 bg-forest-900 p-4 text-center text-white backface-hidden"
          >
            <h3 className="font-display text-xl font-bold text-gold-400">{title}</h3>
            <div className="my-3 min-h-0 flex-1 overflow-y-auto border-t border-gold-500/40 pt-3 text-left text-sm leading-relaxed text-cream-100/90 [scrollbar-color:var(--color-gold-500)_transparent] [scrollbar-width:thin]">
              {more}
            </div>
            <button
              ref={back}
              type="button"
              onClick={() => turn(false)}
              className={`${buttonClass} border-gold-500 text-gold-300 hover:bg-gold-400 hover:text-forest-900`}
            >
              <Icon name="arrow" className="h-4 w-4 rotate-180" /> Back
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
