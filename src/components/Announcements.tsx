"use client";

import { useEffect, useState } from "react";
import { useContent } from "@/lib/useContent";
import { ArtIcon } from "./ArtIcon";
import { Icon } from "./Icon";

const SECONDS_EACH = 6;

/**
 * A banner for a janazah, Eid salaah and the like, showing one at a time. Not
 * there when there is nothing to announce.
 */
export function Announcements() {
  const items = useContent().content?.announcements ?? [];
  const count = items.length;
  const [{ turn, step }, setTurn] = useState({ turn: 0, step: 0 });
  const [paused, setPaused] = useState(false);
  const at = (n: number) => ((n % count) + count) % count;

  useEffect(() => {
    if (count < 2 || paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setTurn((t) => ({ turn: t.turn + 1, step: 1 })), SECONDS_EACH * 1000);
    return () => clearTimeout(id);
  }, [turn, count, paused]);

  if (!count) return null;

  const arrow = (direction: 1 | -1) => (
    <button
      type="button"
      aria-label={direction === 1 ? "Next announcement" : "Previous announcement"}
      onClick={() => setTurn({ turn: turn + direction, step: direction })}
      className={`rounded-full p-1.5 transition hover:bg-forest-950/15 ${direction === 1 ? "" : "rotate-180"}`}
    >
      <Icon name="arrow" className="h-4 w-4" />
    </button>
  );

  return (
    <aside
      aria-label="Announcements"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative bg-gradient-to-r from-gold-400 via-gold-300 to-gold-400 text-forest-950"
    >
      <div className="mx-auto flex max-w-[90rem] items-center gap-2 px-gutter">
        {/* They share one space, so the banner stays the same height. */}
        <div className="grid min-w-0 flex-1 overflow-hidden" style={{ "--from": `${step * 100}%` } as React.CSSProperties}>
          {items.map((a, i) => (
            <div
              key={a.id}
              className={`col-start-1 row-start-1 flex items-center gap-3 py-[1svh] sm:justify-center ${
                i === at(turn) ? (step ? "animate-slide-in" : "") : step && i === at(turn - step) ? "animate-slide-out motion-reduce:invisible" : "invisible"
              }`}
            >
              <ArtIcon name="announcement" className="h-9 w-9 max-sm:hidden" />
              <p className="min-w-0 break-words leading-snug">
                <strong className="mr-2 font-display text-xl max-sm:block max-sm:leading-6">{a.title}</strong>
                <span className="text-sm font-medium max-sm:block max-sm:leading-tight">{a.details}</span>
              </p>
            </div>
          ))}
        </div>
        {count > 1 && (
          <div className="flex shrink-0 items-center text-xs font-semibold tabular-nums">
            {arrow(-1)}
            {at(turn) + 1} of {count}
            {arrow(1)}
          </div>
        )}
      </div>
    </aside>
  );
}
