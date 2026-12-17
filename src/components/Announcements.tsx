"use client";

import { useEffect, useState } from "react";
import { useContent } from "@/lib/useContent";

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
    // Still taking turns when motion is reduced, without the slide: there is no other way to see the rest.
    if (count < 2 || paused) return;
    const id = setTimeout(() => setTurn((t) => ({ turn: t.turn + 1, step: 1 })), SECONDS_EACH * 1000);
    return () => clearTimeout(id);
  }, [turn, count, paused]);

  if (!count) return null;

  return (
    <aside
      aria-label="Announcements"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative border-b border-gold-500/40 bg-gradient-to-r from-forest-950 via-forest-900 to-forest-950 text-cream-100"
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
              <p className="min-w-0 break-words leading-snug">
                <strong className="mr-2 font-display text-xl text-gold-300 max-sm:block max-sm:leading-6">{a.title}</strong>
                <span className="text-sm font-medium max-sm:block max-sm:leading-tight">{a.details}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
