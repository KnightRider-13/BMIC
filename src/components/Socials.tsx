import { socials } from "@/lib/site";
import { ArtIcon } from "./ArtIcon";

/** The masjid's social media badges. One without a link yet is just a picture. */
export function Socials({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex gap-3 ${className}`}>
      {socials.map((s) => (
        <li
          key={s.label}
          className="transition duration-300 hover:-translate-y-1.5 hover:scale-110 hover:drop-shadow-[0_6px_12px_rgb(255_184_28/0.55)]"
        >
          {s.href ? (
            <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="block">
              <ArtIcon name={s.icon} className="h-12 w-12" />
            </a>
          ) : (
            <ArtIcon name={s.icon} className="h-12 w-12" />
          )}
        </li>
      ))}
    </ul>
  );
}
