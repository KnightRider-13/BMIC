"use client";

import Image from "next/image";
import { isIcon, type ClassItem } from "@/lib/content";
import { classMessage, sharePicture } from "@/lib/share";
import { useContent } from "@/lib/useContent";
import { ArtIcon } from "./ArtIcon";
import { Carousel } from "./Carousel";
import { FlipCard } from "./FlipCard";
import { ShareButton } from "./ShareButton";
import { CardsSkeleton } from "./Skeleton";

export function Classes() {
  const { content, failed } = useContent();
  if (!content && !failed) return <CardsSkeleton count={4} />;
  if (!content?.classes.length) {
    return (
      <p className="py-16 text-center text-ink/70">
        {content
          ? "New classes will be announced soon, in shaa Allah."
          : "The classes couldn't be loaded. Please try again in a few minutes."}
      </p>
    );
  }
  return (
    <Carousel label="classes">
      {content.classes.map((c) => (
        <ClassCard key={c.id} item={c} />
      ))}
    </Carousel>
  );
}

function ClassCard({ item: c }: { item: ClassItem }) {
  return (
    <FlipCard
      title={c.title}
      more={
        (c.details || c.teacher || c.phone) && (
          <>
            {(c.teacher || c.phone) && (
              <p className="mb-3 flex items-center gap-3">
                <ArtIcon name="people" tone="dark" className="h-7 w-7" />
                <span>
                  {c.teacher && <span className="block">{c.teacher}</span>}
                  {c.phone && (
                    <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="text-gold-300 hover:text-gold-400">
                      {c.phone}
                    </a>
                  )}
                </span>
              </p>
            )}
            <p className="whitespace-pre-line">{c.details}</p>
          </>
        )
      }
      href={`/classes/${c.id}`}
      share={
        <ShareButton
          title={c.title}
          message={classMessage(c)}
          path={`/classes/${c.id}`}
          picture={sharePicture(c.image)}
          className="flex-1"
        />
      }
      className="px-6 pb-[2svh] text-center"
      picture={
        <Image
          src={c.image}
          alt=""
          width={320}
          height={200}
          unoptimized={c.image.startsWith("/api/")}
          className={`mx-auto mt-[2svh] h-[clamp(3rem,10svh,5.5rem)] ${
            isIcon(c.image) ? "w-auto object-contain" : "aspect-[16/10] w-auto rounded-lg object-cover"
          }`}
        />
      }
    >
      <h3 className="mt-[1svh] font-display text-2xl font-bold text-forest-900">{c.title}</h3>
      <p className="text-sm text-ink/60">{c.audience}</p>
      <p className="mt-[1.5svh] flex gap-3 border-t border-cream-200 pt-[1.5svh] text-left text-sm text-ink/80">
        <ArtIcon name="calendar-clock" className="h-7 w-7" />
        <span>
          {c.days}
          <br />
          {c.time}
        </span>
      </p>
    </FlipCard>
  );
}
