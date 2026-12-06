"use client";

import { useRef, useState } from "react";

/** Scrolls a long text inside the screen, with a list of its sections to jump to. */
export function LegalReader({
  label,
  titles,
  children,
}: {
  label: string;
  titles: string[];
  children: React.ReactNode;
}) {
  const text = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);

  const tops = () =>
    [...text.current!.querySelectorAll("section")].map((s) => s.offsetTop - text.current!.offsetTop);

  function jump(i: number) {
    text.current!.scrollTo({ top: tops()[i] - 16 });
  }

  function follow() {
    const { scrollTop, scrollHeight, clientHeight } = text.current!;
    const atEnd = scrollTop + clientHeight >= scrollHeight - 2;
    const i = atEnd ? titles.length - 1 : Math.max(0, tops().findLastIndex((top) => top <= scrollTop + 40));
    if (i === current) return;
    setCurrent(i);
    const item = list.current!.children[i] as HTMLElement;
    list.current!.scrollTo({ top: item.offsetTop - list.current!.offsetTop - list.current!.clientHeight / 2 });
  }

  return (
    <div className="legal-body">
      <select
        className="legal-select"
        aria-label="Section"
        value={current}
        onChange={(e) => jump(Number(e.target.value))}
      >
        {titles.map((title, i) => (
          <option key={title} value={i}>
            {title}
          </option>
        ))}
      </select>
      <nav className="legal-toc" aria-label="Sections">
        <ul ref={list}>
          {titles.map((title, i) => (
            <li key={title}>
              <button type="button" onClick={() => jump(i)} aria-current={i === current || undefined}>
                {title}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div ref={text} className="legal-text" onScroll={follow} tabIndex={0} role="region" aria-label={label}>
        {children}
      </div>
    </div>
  );
}
