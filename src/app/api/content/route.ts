import { archiveBefore, masjidToday } from "@/lib/content";
import { loadContent } from "@/lib/db";

export const dynamic = "force-dynamic";

/** What the public pages show. */
export async function GET() {
  const content = await loadContent();
  const today = masjidToday();
  return Response.json({
    ...content,
    events: content.events.filter((e) => e.day >= archiveBefore(today)),
    announcements: content.announcements.filter((a) => a.until >= today),
  });
}
