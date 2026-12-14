import Image from "next/image";
import Link from "next/link";
import {
  eventDays,
  isIcon,
  masjidToday,
  photos,
  repeatLabel,
  showTime,
  type ClassItem,
  type EventItem,
} from "@/lib/content";
import type { MasjidTimes } from "@/lib/salaah";
import { classMessage, eventMessage, eventWhen, sharePicture } from "@/lib/share";
import type { ArtIconName } from "@/lib/site";
import { ArtIcon } from "./ArtIcon";
import { Icon } from "./Icon";
import { PageBanner } from "./PageBanner";
import { ShareButton } from "./ShareButton";
import { Skeleton } from "./Skeleton";

type Fact = { icon: ArtIconName; label: string; value: React.ReactNode };

/** An event's own page: what its card says, and more. */
export function EventPage({ event, salaah }: { event: EventItem; salaah: MasjidTimes }) {
  const image = event.image || photos[0];
  const today = masjidToday();
  // A repeating event's next few days after this one.
  const after = new Date(Date.parse(event.day) + 86400000).toISOString().slice(0, 10);
  const until = new Date(Date.parse(today) + 90 * 86400000).toISOString().slice(0, 10);
  const nextDays = event.repeat && !event.over ? eventDays(event, after, until).slice(0, 4) : [];
  return (
    <DetailLayout
      title={event.title}
      parent={{ href: "/events", label: "Events & Classes" }}
      image={image}
      banner={isIcon(image) || image.startsWith("/api/") ? photos[0] : image}
      facts={[
        {
          icon: "calendar",
          label: event.over ? "Was on" : event.repeat ? "Next" : "Date",
          value: (
            <>
              {event.repeat && !event.over && (
                <span className="block font-semibold text-gold-600">{repeatLabel(event)}</span>
              )}
              {eventWhen(event).replace(/ \(.*\)$/, "")}
            </>
          ),
        },
        { icon: "calendar-clock", label: "Time", value: showTime(event.time, salaah) },
        ...(event.venue ? [{ icon: "pin", label: "Place", value: event.venue } as Fact] : []),
      ]}
      details={event.details}
      more={
        nextDays.length > 0 && (
          <p className="mt-[2svh] text-sm text-ink/70">
            <span className="font-semibold text-forest-900">Also on: </span>
            {nextDays
              .map((d) =>
                new Date(d).toLocaleDateString("en-GB", {
                  weekday: "short",
                  day: "numeric",
                  month: "short",
                  timeZone: "UTC",
                }),
              )
              .join(", ")}
          </p>
        )
      }
      share={
        !event.over && (
          <ShareButton
            big
            title={event.title}
            message={eventMessage(event, salaah)}
            path={`/events/${event.id}`}
            picture={sharePicture(image)}
          />
        )
      }
      back={{ href: "/events#upcoming", label: "All Events" }}
    />
  );
}

/** A class's own page. */
export function ClassPage({ item }: { item: ClassItem }) {
  return (
    <DetailLayout
      title={item.title}
      parent={{ href: "/events#classes", label: "Events & Classes" }}
      image={item.image}
      banner="/images/hero-palestine.webp"
      facts={[
        ...(item.audience ? [{ icon: "community", label: "For", value: item.audience } as Fact] : []),
        { icon: "calendar", label: "Days", value: item.days },
        { icon: "calendar-clock", label: "Time", value: item.time },
        ...(item.teacher || item.phone
          ? [
              {
                icon: "people",
                label: "Teacher",
                value: (
                  <>
                    {item.teacher && <span className="block">{item.teacher}</span>}
                    {item.phone && (
                      <a href={`tel:${item.phone.replace(/\s/g, "")}`} className="text-gold-600 hover:underline">
                        {item.phone}
                      </a>
                    )}
                  </>
                ),
              } as Fact,
            ]
          : []),
      ]}
      details={item.details}
      share={
        <ShareButton
          big
          title={item.title}
          message={classMessage(item)}
          path={`/classes/${item.id}`}
          picture={sharePicture(item.image)}
        />
      }
      back={{ href: "/events#classes", label: "All Classes" }}
    />
  );
}

function DetailLayout({
  title,
  parent,
  image,
  banner,
  facts,
  details,
  more,
  share,
  back,
}: {
  title: string;
  parent: { href: string; label: string };
  image: string;
  banner: string;
  facts: Fact[];
  details: string;
  more?: React.ReactNode;
  share: React.ReactNode;
  back: { href: string; label: string };
}) {
  const uploaded = image.startsWith("/api/");
  return (
    <section className="full-screen flex flex-col bg-cream-50">
      <PageBanner title={title} image={banner} imagePosition="center 55%" parent={parent} />
      <div className="flex flex-1 items-center">
        <div className="mx-auto grid w-full max-w-[90rem] items-center gap-10 px-gutter py-[4svh] lg:grid-cols-2 lg:gap-16">
          <div>
            <dl className="grid gap-[2svh]">
              {facts.map((f) => (
                <div key={f.label} className="flex items-center gap-4">
                  <ArtIcon name={f.icon} className="h-10 w-10 shrink-0" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-ink/55">{f.label}</dt>
                    <dd className="font-medium text-forest-900">{f.value}</dd>
                  </div>
                </div>
              ))}
            </dl>

            {details && <p className="mt-[3svh] whitespace-pre-line leading-relaxed text-ink/80">{details}</p>}
            {more}

            <div className="mt-[4svh] flex flex-wrap items-center gap-4">
              {share}
              <Link
                href={back.href}
                className="btn-line border-forest-900 text-forest-900 hover:bg-forest-900 hover:text-white"
              >
                <Icon name="arrow" className="h-4 w-4 rotate-180" /> {back.label}
              </Link>
            </div>
          </div>

          {uploaded ? (
            // A poster shows whole, its frame fitting it, and opens full size.
            <a
              href={image}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open the picture of ${title}`}
              className="mx-auto block w-fit"
            >
              <Image
                src={image}
                alt=""
                width={800}
                height={1000}
                unoptimized
                className="h-auto max-h-[70svh] w-auto max-w-full rounded-2xl shadow-xl ring-1 ring-gold-500/40 lg:max-h-[62svh]"
              />
            </a>
          ) : (
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-cream-200 shadow-xl lg:aspect-auto lg:h-[52svh]">
              <Image
                src={image}
                alt=""
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className={isIcon(image) ? "object-contain p-[12%]" : "object-cover"}
              />
              <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gold-500/40" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** An event's or class's page while it loads, laid out like the page itself. */
export function DetailSkeleton() {
  return (
    <section role="status" aria-label="Loading" className="full-screen flex flex-col bg-cream-50">
      <div className="relative flex h-[24svh] min-h-36 items-center bg-forest-950 text-white">
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-gold-500 via-gold-300 to-transparent" />
        <div className="mx-auto w-full max-w-[90rem] px-gutter">
          <Skeleton className="h-[clamp(2.4rem,7svh,3.75rem)] w-[min(28rem,70%)]" />
          <Skeleton className="mt-[1.5svh] h-4 w-48" />
        </div>
      </div>
      <div className="flex flex-1 items-center">
        <div className="mx-auto grid w-full max-w-[90rem] items-center gap-10 px-gutter py-[4svh] text-forest-900 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="grid gap-[2svh]">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex items-center gap-4">
                  <Skeleton className="h-10 w-10 shrink-0 rounded-full!" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-3 w-16" />
                    <Skeleton className="h-4 w-56 max-w-full" />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-[3svh] space-y-2.5">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-11/12" />
              <Skeleton className="h-4 w-3/5" />
            </div>
            <div className="mt-[4svh] flex gap-4">
              <Skeleton className="h-12 w-32 rounded-lg!" />
              <Skeleton className="h-12 w-40 rounded-lg!" />
            </div>
          </div>
          <Skeleton className="aspect-[4/3] w-full rounded-2xl! lg:aspect-auto lg:h-[52svh]" />
        </div>
      </div>
    </section>
  );
}
