import Image from "next/image";
import type { ArtIconName } from "@/lib/site";

/** The site's gold and green icons (public/icons, made by scripts/prepare-icons.mjs). */
export function ArtIcon({
  name,
  className = "h-6 w-6",
}: {
  name: ArtIconName;
  className?: string;
}) {
  return (
    <Image
      src={`/icons/${name}.webp`}
      alt=""
      width={256}
      height={256}
      sizes="96px"
      className={`shrink-0 object-contain ${className}`}
    />
  );
}
