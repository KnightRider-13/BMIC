"use client";

import { useState } from "react";
import { ArtIcon } from "@/components/ArtIcon";
import type { Admin } from "@/lib/auth";
import type { Content } from "@/lib/content";
import type { Timetable } from "@/lib/salaah";
import type { ArtIconName } from "@/lib/site";
import { signOut } from "./actions";
import { AnnouncementsPanel } from "./AnnouncementsPanel";
import { ClassesPanel } from "./ClassesPanel";
import { DonationsPanel } from "./DonationsPanel";
import { EventsPanel } from "./EventsPanel";
import type { Person } from "./page";
import { PeoplePanel } from "./PeoplePanel";
import { SalaahPanel } from "./SalaahPanel";

const tabs: { name: string; icon: ArtIconName }[] = [
  { name: "Salaah Times", icon: "salaah" },
  { name: "Events", icon: "calendar" },
  { name: "Classes", icon: "quran" },
  { name: "Announcements", icon: "announcement" },
  { name: "Donations", icon: "sadaqah" },
  { name: "People", icon: "people" },
];

export function Dashboard({
  admin,
  content,
  people,
  today,
  timetable,
}: {
  admin: Admin;
  content: Content;
  /** Only for supremes. */
  people: Person[] | null;
  today: string;
  timetable: Timetable;
}) {
  const [tab, setTab] = useState(tabs[0].name);

  return (
    <section
      data-no-reveal
      className="full-screen relative flex flex-col bg-cream-100 lg:h-[calc(100svh-var(--header-h))]"
    >
      <div className="relative flex min-h-0 w-full flex-1 flex-col gap-[2svh] px-gutter py-[2.5svh] lg:flex-row lg:gap-6">
        <aside className="flex shrink-0 flex-col rounded-2xl bg-forest-900 p-4 text-white shadow-[0_10px_30px_-18px_rgb(32_73_55/0.6)] lg:w-64 lg:p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-gold-300">Assalaamu alaykum</p>
          <h1 className="font-display text-2xl font-extrabold tracking-tight leading-tight">{admin.name}</h1>

          <nav
            aria-label="Dashboard"
            className="mt-4 grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:mt-6 lg:flex lg:flex-col"
          >
            {tabs
              .filter((t) => people || t.name !== "People")
              .map((t) => (
                <button
                  key={t.name}
                  onClick={() => setTab(t.name)}
                  aria-current={t.name === tab ? "page" : undefined}
                  className={`flex min-w-0 items-center gap-2 rounded-lg px-2 py-2 text-left lg:gap-3 lg:px-3 text-sm font-semibold transition ${
                    t.name === tab ? "bg-white text-forest-900" : "text-white/85 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <ArtIcon name={t.icon} tone={t.name === tab ? "light" : "dark"} className="h-6 w-6 shrink-0 lg:h-7 lg:w-7" />
                  {t.name}
                </button>
              ))}
          </nav>

          <form action={signOut} className="mt-4 lg:mt-auto lg:border-t lg:border-white/15 lg:pt-4">
            <button className="text-sm font-semibold text-gold-300 underline hover:text-white">Sign out</button>
          </form>
        </aside>

        <div className="min-h-0 flex-1 overflow-y-auto rounded-2xl border border-cream-200 bg-white p-5 shadow-[0_10px_30px_-18px_rgb(32_73_55/0.45)] sm:px-7">
          {tab === "Salaah Times" && <SalaahPanel set={content.salaah} today={today} timetable={timetable} />}
          {tab === "Events" && <EventsPanel events={content.events} today={today} salaah={content.salaah} />}
          {tab === "Classes" && <ClassesPanel classes={content.classes} />}
          {tab === "Announcements" && <AnnouncementsPanel announcements={content.announcements} today={today} />}
          {tab === "Donations" && <DonationsPanel appeal={content.appeal} today={today} />}
          {tab === "People" && people && <PeoplePanel people={people} me={admin} />}
        </div>
      </div>
    </section>
  );
}
