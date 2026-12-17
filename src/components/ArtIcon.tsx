import type { CSSProperties } from "react";
import { iconArt, iconStroke, type IconName } from "@/lib/icons";

type Tone = "light" | "dark" | "text";

const tones: Record<Tone, CSSProperties> = {
  /** Forest green with gold, for light backgrounds. */
  light: { "--icon-ink": "#204937", "--icon-accent": "#b09051" } as CSSProperties,
  /** Cream with gold, for the dark green backgrounds. */
  dark: { "--icon-ink": "#fbf9f4", "--icon-accent": "#c9a862" } as CSSProperties,
  /** The colour of the text around it, with gold. */
  text: {},
};

/** One of the site's line icons (lib/icons.ts), drawn in the page. */
export function ArtIcon({
  name,
  tone = "light",
  className = "h-6 w-6",
}: {
  name: IconName;
  tone?: Tone;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={iconStroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={`art-icon shrink-0 ${className}`}
      style={tones[tone]}
      dangerouslySetInnerHTML={{ __html: iconArt[name] }}
    />
  );
}
