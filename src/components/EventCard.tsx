import Image from "next/image";
import { isIcon, photos, repeatLabel, showTime, type EventItem } from "@/lib/content";
import { formatDates } from "@/lib/days";
import { eventMessage, sharePicture } from "@/lib/share";
import type { MasjidTimes } from "@/lib/salaah";
import { ArtIcon } from "./ArtIcon";
import { FlipCard } from "./FlipCard";
import { ShareButton } from "./ShareButton";

export function EventCard({ event, salaah }: { event: EventItem; salaah: MasjidTimes }) {
  const date = event.day;
  const days = event.date.split(",");
  const day = (options: Intl.DateTimeFormatOptions) =>
    new Date(date).toLocaleDateString("en-GB", { ...options, timeZone: "UTC" });
  const image = event.image || photos[0];
  return (
    <FlipCard
      title={event.title}
      more={event.details && <p className="whitespace-pre-line">{event.details}</p>}
      href={`/events/${event.id}`}
      share={
        !event.over && (
          <ShareButton
            title={event.title}
            message={eventMessage(event, salaah)}
            path={`/events/${event.id}`}
            picture={sharePicture(image)}
            className="flex-1"
          />
        )
      }
      className="p-4"
      picture={
        <div className="relative aspect-[16/10] overflow-hidden bg-cream-200 lg:max-h-[min(26svh,46svh_-_11rem)] lg:w-full">
          <Image
            src={image}
            unoptimized={image.startsWith("/api/")}
            alt=""
            fill
            sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
            className={`transition duration-700 group-hover:scale-105 ${isIcon(image) ? "object-contain p-[8%]" : "object-cover"}`}
          />
          <div className="absolute left-3 top-3 w-14 overflow-hidden rounded-md bg-white text-center shadow-md">
            <div className="bg-forest-900 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-white">
              {day({ weekday: "short" })}
            </div>
            <div className="font-display text-2xl font-bold leading-7 text-forest-900">{day({ day: "2-digit" })}</div>
            <div className="pb-1 text-[0.65rem] font-semibold uppercase tracking-wider text-forest-700">
              {day({ month: "short" })}
              {Number(date.slice(0, 4)) < new Date().getFullYear() && <div>{date.slice(0, 4)}</div>}
            </div>
          </div>
        </div>
      }
    >
      <h3 className="font-display text-xl font-bold text-forest-900">{event.title}</h3>
      <ul className="mt-2 space-y-1.5 text-sm text-ink/75">
        <li className="flex items-center gap-2">
          <ArtIcon name="calendar-clock" className="h-6 w-6" />
          <span>
            {event.repeat ? (
              <span className="block font-semibold text-gold-600">{repeatLabel(event)}</span>
            ) : (
              days.length > 1 && <span className="block">{formatDates(days)}</span>
            )}
            {showTime(event.time, salaah)}
          </span>
        </li>
        {event.venue && (
          <li className="flex items-center gap-2">
            <ArtIcon name="pin" className="h-6 w-6" />
            {event.venue}
          </li>
        )}
      </ul>
    </FlipCard>
  );
}
