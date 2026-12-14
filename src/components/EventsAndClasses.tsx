"use client";

import Link from "next/link";
import { useState } from "react";
import { Classes } from "./Classes";
import { NextEvents } from "./Events";

const tabs = [
  {
    id: "events",
    label: "Events",
    title: "Upcoming events",
    text: "Gather with us for programmes that bring our community together, strengthen faith and create lasting connections.",
    href: "/events",
    all: "All events",
  },
  {
    id: "classes",
    label: "Classes",
    title: "Learning at the masjid",
    text: "Programmes and classes for children, youth and adults. Contact the coordinator for details and registration.",
    href: "/events#classes",
    all: "All classes",
  },
] as const;

/** The home page's events and classes, with a switch between the two. */
export function EventsAndClasses() {
  const [shown, setShown] = useState(0);
  const tab = tabs[shown];

  // The arrow keys move between tabs, as screen readers expect.
  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const next = 1 - shown;
    setShown(next);
    document.getElementById(`tab-${tabs[next].id}`)?.focus();
  }

  return (
    <>
      <div className="sectionhead">
        <div>
          <div className="kicker">Events &amp; classes</div>
          <h2>{tab.title}</h2>
        </div>
        <div className={`switch${shown ? " is-second" : ""}`} role="tablist" aria-label="Events and classes" onKeyDown={onKeyDown}>
          {tabs.map((t, i) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-controls={`panel-${t.id}`}
              aria-selected={i === shown}
              tabIndex={i === shown ? 0 : -1}
              onClick={() => setShown(i)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      {/* Both are in the same place, so the section keeps its height when they switch. */}
      <div className="switch-panels">
        {tabs.map((t, i) => (
          <div
            key={t.id}
            role="tabpanel"
            id={`panel-${t.id}`}
            aria-labelledby={`tab-${t.id}`}
            className={i === shown ? "is-shown" : ""}
            inert={i !== shown}
          >
            <p className="switch-text">{t.text}</p>
            <div className="tw">{t.id === "events" ? <NextEvents /> : <Classes />}</div>
            <div className="section-more">
              <Link className="btn btn-primary" href={t.href}>
                {t.all} ↗
              </Link>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
