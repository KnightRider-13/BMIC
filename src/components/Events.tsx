"use client";

import { useEffect, useState } from "react";
import { masjidToday, splitEvents, type EventItem } from "@/lib/content";
import type { MasjidTimes } from "@/lib/salaah";
import { useContent } from "@/lib/useContent";
import { Carousel } from "./Carousel";
import { EventCard } from "./EventCard";
import { Divider } from "./Ornaments";
import { CardsSkeleton } from "./Skeleton";

function useEvents() {
  const { content, failed } = useContent();
  return { events: content && splitEvents(content.events, masjidToday()), salaah: content?.salaah ?? {}, failed };
}

/** The next three events, for the home page. */
export function NextEvents() {
  const { events, salaah, failed } = useEvents();
  return <EventRow label="upcoming events" items={events?.coming.slice(0, 3)} salaah={salaah} failed={failed} />;
}

/**
 * The next two weeks, the next three months, then the past year, each on its own screen.
 * The children come before the past events.
 */
export function MasjidEvents({ banner, children }: { banner?: React.ReactNode; children?: React.ReactNode }) {
  const { events, salaah, failed } = useEvents();
  const loaded = !!events;
  // The events push down what is below them when they load, so go to the link's section again.
  useEffect(() => {
    if (loaded && location.hash === "#classes") document.getElementById("classes")?.scrollIntoView();
  }, [loaded]);
  const onlyLater = events && !events.soon.length && events.later.length > 0;
  return (
    <>
      {!onlyLater && (
        <Screen id="upcoming" title="Upcoming events" className="bg-cream-50" banner={banner}>
          <EventRow label="upcoming events" items={events?.soon} salaah={salaah} failed={failed} />
        </Screen>
      )}
      {events && events.later.length > 0 && (
        <Screen
          id={onlyLater ? "upcoming" : undefined}
          title="In the coming months"
          className="bg-cream-100"
          banner={onlyLater ? banner : undefined}
        >
          <EventRow label="events in the coming months" items={events.later} salaah={salaah} />
        </Screen>
      )}
      {children}
      {events && events.past.length > 0 && (
        <Screen title="Past events" className="bg-cream-200/60">
          <EventRow label="past events" items={events.past} salaah={salaah} />
        </Screen>
      )}
    </>
  );
}

export function Screen({
  id,
  title,
  text,
  className,
  banner,
  children,
}: {
  id?: string;
  title: string;
  text?: string;
  className: string;
  /** The page's banner, on the first screen. */
  banner?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`full-screen flex flex-col ${className}`}>
      {banner}
      <div className="flex flex-1 flex-col justify-center py-[4svh]">
        <h2 className="text-center font-display text-[clamp(1.9rem,5.5svh,3rem)] font-extrabold leading-tight tracking-tight text-forest-900">
          {title}
        </h2>
        <Divider className="mt-[1.5svh] justify-center" />
        {text && <p className="mx-auto mt-[1.5svh] max-w-2xl px-gutter text-center text-ink/70">{text}</p>}
        <div className="mx-auto mt-[4svh] w-full max-w-[90rem] px-gutter">{children}</div>
      </div>
    </section>
  );
}

/** The most a carousel shows before the View More button. */
const MOST = 20;

function EventRow({
  label,
  items,
  salaah,
  failed,
}: {
  label: string;
  items?: EventItem[];
  salaah: MasjidTimes;
  failed?: boolean;
}) {
  const [all, setAll] = useState(false);
  if (!items && !failed) return <CardsSkeleton count={3} />;
  if (!items?.length) {
    return (
      <p className="py-16 text-center text-ink/70">
        {items
          ? "No events planned right now. Please check again soon, in shaa Allah."
          : "The events couldn't be loaded. Please try again in a few minutes."}
      </p>
    );
  }
  const cards = (all ? items : items.slice(0, MOST)).map((e) => (
    <EventCard key={`${e.id} ${e.day}`} event={e} salaah={salaah} />
  ));
  return (
    <>
      {all ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{cards}</div>
      ) : (
        <Carousel label={label}>{cards}</Carousel>
      )}
      {items.length > MOST && (
        <button
          type="button"
          onClick={() => setAll(!all)}
          className="btn-line mx-auto mt-[2svh] flex! border-forest-900 py-2.5! text-forest-900 hover:bg-forest-900 hover:text-white"
        >
          {all ? "View Less" : "View More"}
        </button>
      )}
    </>
  );
}
