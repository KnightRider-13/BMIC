/**
 * The site's icons: line drawings on a 24 by 24 grid, in the ink colour with gold
 * details. Parts with class "a" are drawn in gold, and "af" are filled with gold.
 * ArtIcon draws them in the page, and scripts/prepare-icons.mjs turns them into
 * public/icons/*.webp for the pictures events and classes can use.
 *
 * The hands in volunteers and sadaqah follow Lucide's (ISC licence).
 */
export const iconArt = {
  announcement:
    '<path d="M3 10v4a1 1 0 0 0 1 1h3l7 4.5v-15L7 9H4a1 1 0 0 0-1 1z"/><path d="M7.5 15.3 9 20h2.2l-1.2-4.4"/><path class="a" d="M17.5 9a4 4 0 0 1 0 6M20 6.5a7.5 7.5 0 0 1 0 11"/>',
  arabic:
    '<path d="M4 4.5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-9l-4 3.5v-3.5H4a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1z"/><path class="a" d="M6.5 8.3c0 2.2 1.2 3.2 3.5 3.2h4.5c2.2 0 3.2-1 3.2-2.7"/><circle class="af" cx="12" cy="14.2" r="1"/>',
  calendar:
    '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><circle class="af" cx="8" cy="14" r="1"/><circle class="af" cx="12" cy="14" r="1"/><circle class="af" cx="16" cy="14" r="1"/><circle class="af" cx="8" cy="17.5" r="1"/><circle class="af" cx="12" cy="17.5" r="1"/>',
  "calendar-clock":
    '<path d="M21 11V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6M3 10h18M8 3v4M16 3v4"/><circle class="a" cx="17" cy="17" r="4.5"/><path class="a" d="M17 15v2.2l1.4 1.3"/>',
  community:
    '<circle cx="12" cy="7" r="2.6"/><path d="M7.5 19v-1a4.5 4.5 0 0 1 9 0v1"/><circle class="a" cx="5" cy="9.5" r="2"/><circle class="a" cx="19" cy="9.5" r="2"/><path class="a" d="M2 18.5V18a3 3 0 0 1 4.6-2.5M22 18.5V18a3 3 0 0 0-4.6-2.5"/>',
  crescent:
    '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/><path class="af" d="M17 4.4 17.62 6.15 19.47 6.2 18 7.32 18.53 9.1 17 8.05 15.47 9.1 16 7.32 14.53 6.2 16.38 6.15z"/>',
  education:
    '<path d="M2 9.5 12 5l10 4.5-10 4.5z"/><path d="M6 11.3V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.7"/><path class="a" d="M22 9.5v5"/><circle class="af" cx="22" cy="16" r="1.1"/>',
  envelope: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path class="a" d="m3.5 7 8.5 6.5L20.5 7"/>',
  feeding:
    '<path d="M3 12h18c0 4.5-4 8-9 8s-9-3.5-9-8z"/><path d="M9 20.5h6"/><path class="a" d="M8 9c-1-1.5 1-2.5 0-4.5M12 9c-1-1.5 1-2.5 0-4.5M16 9c-1-1.5 1-2.5 0-4.5"/>',
  handshake:
    '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1 1 0 1 1-3-3l2.8-2.8a5.8 5.8 0 0 1 7-.9l.5.3a2 2 0 0 0 1.4.2L21 4"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path class="a" d="m21 3 1 11h-2M3 4h8"/>',
  heart:
    '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/><path class="a" d="M6 8.5A2 2 0 0 1 7.6 6.3"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path class="a" d="M2 21c0-3 1.9-5.4 5.1-6 2.4-.5 4.9-2 5.9-3"/>',
  learning:
    '<rect x="3" y="16" width="18" height="4.5" rx="1"/><rect x="5" y="11.5" width="15" height="4.5" rx="1"/><rect x="4" y="7" width="13" height="4.5" rx="1"/><path class="a" d="M7 16v4.5M16 11.5V16M8 7v4.5"/><path class="a" d="M19 3.5v3M17.5 5h3"/>',
  madrasah:
    '<rect x="3" y="4" width="18" height="12" rx="1"/><path d="m8 16-2 5M16 16l2 5M12 16v2"/><path class="af" d="M8.4 6.6a1.8 1.8 0 1 0 0 3.3 2.2 2.2 0 1 1 0-3.3z"/><path class="a" d="M11.5 8.3H17M7 12.5h10"/>',
  masjid:
    '<path d="M2.5 21h19M8 21v-7h12v7M8 14c0-3 2.5-4.6 6-6 3.5 1.4 6 3 6 6M3.5 21V9h2.5v12M3.5 9l1.25-3L6 9M3 12h3.5"/><path class="a" d="M14 8V5.8M12.5 21v-2.5a1.5 1.5 0 0 1 3 0V21M4.75 6V4.2"/><circle class="af" cx="14" cy="4.8" r=".9"/>',
  mosque:
    '<path d="M2 21h20M6 21v-6h12v6M6 15c0-3.3 2.7-5 6-6.5 3.3 1.5 6 3.2 6 6.5M2.5 21V10h2v11M2.5 10l1-2.5 1 2.5M19.5 21V10h2v11M19.5 10l1-2.5 1 2.5"/><path class="a" d="M12 8.5V6.2M10.5 21v-3a1.5 1.5 0 0 1 3 0v3"/><path class="af" d="M12.4 2.8a1.5 1.5 0 1 0 1 2.6 1.2 1.2 0 1 1-1-2.6z"/>',
  people:
    '<circle cx="9" cy="8" r="3.2"/><path d="M3 20v-1a6 6 0 0 1 12 0v1"/><path class="a" d="M16 4.8a3.2 3.2 0 0 1 0 6.2M18 14.2a6 6 0 0 1 3 5.2v.6"/>',
  pin: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle class="a" cx="12" cy="10" r="2.6"/>',
  "quran-stand":
    '<path d="M12 11c-2-1.6-5-2-8-1.5l2 5c2.4-.3 4.4.1 6 1.2 1.6-1.1 3.6-1.5 6-1.2l2-5c-3-.5-6-.1-8 1.5zM12 11v4.7"/><path class="a" d="m7.5 16.5 9 5.5M16.5 16.5l-9 5.5"/><path class="af" d="M12.4 2.8a1.6 1.6 0 1 0 1.1 2.8 1.3 1.3 0 1 1-1.1-2.8z"/>',
  quran:
    '<path d="M12 6.5C10 5 7 4.5 3 5v13c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5zM12 6.5v13"/><path class="a" d="M6 9h3.5M6 12h3.5M6 15h2.5M14.5 9H18M14.5 12H18M14.5 15H17"/>',
  sadaqah:
    '<path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17"/><path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.8-2.9l-4.2 3.9M2 16l6 6"/><circle class="a" cx="16" cy="8" r="2.9"/><circle class="a" cx="7" cy="5" r="2.6"/>',
  salaah:
    '<rect x="6" y="3" width="12" height="18" rx="1"/><path d="M7.5 21v1.5M10.5 21v1.5M13.5 21v1.5M16.5 21v1.5M7.5 1.5V3M10.5 1.5V3M13.5 1.5V3M16.5 1.5V3"/><path class="a" d="M9 18v-7.5a3 3 0 0 1 6 0V18zM9 6h6"/>',
  volunteers:
    '<path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16"/><path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.8-2.9l-4.2 3.9M2 15l6 6"/><path class="a" d="M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.7 2.7 0 0 0 16 4a2.8 2.8 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12z"/>',
} as const;

export type IconName = keyof typeof iconArt;

/** The stroke the icons are drawn with, on their 24 by 24 grid. */
export const iconStroke = 1.6;
