"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

/** How wide a card is with its gap, and how many fit at once. */
function measureCards(list: HTMLElement) {
  const [first, second] = list.children as HTMLCollectionOf<HTMLElement>;
  const card = second ? second.offsetLeft - first.offsetLeft : list.clientWidth;
  const gap = card - first.offsetWidth;
  return { card, fit: Math.max(1, Math.floor((list.clientWidth + gap) / card + 0.05)) };
}

/**
 * A row of cards. When they don't all fit (more than four on a computer) it can
 * be swiped, or turned a page at a time with the arrows at the sides.
 */
export function Carousel({ label, children }: { label: string; children: React.ReactNode[] }) {
  const list = useRef<HTMLUListElement>(null);
  const [{ page, pages }, setPosition] = useState({ page: 0, pages: 1 });
  const count = children.length;

  useEffect(() => {
    const ul = list.current;
    if (!ul) return;
    const measure = () => {
      const { card, fit } = measureCards(ul);
      const pages = Math.ceil(count / fit);
      const atEnd = ul.scrollWidth - ul.clientWidth - ul.scrollLeft < 4;
      const page = atEnd ? pages - 1 : Math.min(pages - 1, Math.round(ul.scrollLeft / (card * fit)));
      setPosition((p) => (p.page === page && p.pages === pages ? p : { page, pages }));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(ul);
    ul.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      ul.removeEventListener("scroll", measure);
    };
  }, [count]);

  function turn(step: 1 | -1) {
    const ul = list.current;
    if (!ul) return;
    const { card, fit } = measureCards(ul);
    ul.scrollTo({ left: (page + step) * card * fit, behavior: "smooth" });
  }

  const arrow = (step: 1 | -1) => (
    <button
      type="button"
      aria-label={step === 1 ? `Next: ${label}` : `Previous: ${label}`}
      disabled={step === 1 ? page >= pages - 1 : page <= 0}
      onClick={() => turn(step)}
      className={`absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-gold-500 bg-forest-900 text-gold-300 shadow-lg transition hover:bg-gold-400 hover:text-forest-900 disabled:pointer-events-none disabled:opacity-0 ${
        step === 1 ? "-right-3 sm:-right-5.5" : "-left-3 sm:-left-5.5"
      }`}
    >
      <Icon name="arrow" className={`h-5 w-5 ${step === 1 ? "" : "rotate-180"}`} />
    </button>
  );

  return (
    <div role="group" aria-label={label}>
      <div className="relative">
        <ul
          ref={list}
          className="relative -my-4 flex snap-x snap-mandatory justify-center-safe gap-6 overflow-x-auto py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {children.map((card, i) => (
            <li
              key={i}
              className={`flex w-full shrink-0 snap-start *:w-full sm:w-[calc((100%-1.5rem)/2)] ${
                count > 3 ? "lg:w-[calc((100%-4.5rem)/4)]" : "lg:w-[calc((100%-3rem)/3)]"
              }`}
            >
              {card}
            </li>
          ))}
        </ul>
        {pages > 1 && arrow(-1)}
        {pages > 1 && arrow(1)}
      </div>
      {pages > 1 && (
        <div aria-hidden="true" className="mt-[clamp(0.75rem,3svh,1.75rem)] flex items-center justify-center gap-1.5">
          {Array.from({ length: pages }, (_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === page ? "w-6 bg-gold-500" : "w-1.5 bg-forest-900/25"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
