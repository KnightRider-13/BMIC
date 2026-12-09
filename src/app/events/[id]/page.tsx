import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { EventPage } from "@/components/DetailPage";
import { eventDays, masjidToday, onDay, showTime } from "@/lib/content";
import { loadContent } from "@/lib/db";
import { eventWhen, sharePicture, siteName } from "@/lib/share";

/**
 * The event as it is on its next day, or on the day in the link (?day=2026-12-18)
 * when one of a repeating event's days was shared.
 */
const find = cache(async (id: string, day?: string) => {
  const content = await loadContent();
  const event = content.events.find((e) => String(e.id) === id);
  if (!event) return undefined;
  const onThatDay = event.repeat && day && eventDays(event, day, day).includes(day);
  return {
    event: onThatDay
      ? onDay(event, day, day < masjidToday())
      : event.repeat
        ? onDay(event, event.day, event.over)
        : event,
    salaah: content.salaah,
  };
});

type Props = PageProps<"/events/[id]">;

const dayIn = async (searchParams: Props["searchParams"]) => {
  const { day } = await searchParams;
  return typeof day === "string" && /^\d{4}-\d\d-\d\d$/.test(day) ? day : undefined;
};

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const found = await find((await params).id, await dayIn(searchParams));
  if (!found) return {};
  const { event, salaah } = found;
  const description = [eventWhen(event), showTime(event.time, salaah), event.venue].filter(Boolean).join(" · ");
  return {
    title: event.title,
    description,
    openGraph: { siteName, type: "website", title: event.title, description, images: [sharePicture(event.image)] },
  };
}

export default async function SharedEventPage({ params, searchParams }: Props) {
  const found = await find((await params).id, await dayIn(searchParams));
  if (!found) notFound();
  return (
    <main className="tw">
      <EventPage event={found.event} salaah={found.salaah} />
    </main>
  );
}
