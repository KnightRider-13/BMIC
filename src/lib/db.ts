import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { D1Database } from "@cloudflare/workers-types";
import {
  masjidToday,
  type Announcement,
  type Appeal,
  type ClassItem,
  type Content,
  type DayChange,
  type EventItem,
} from "./content";
import { eventStatus } from "./eventStatus";

declare global {
  interface CloudflareEnv {
    DB: D1Database;
  }
}

export const db = () => getCloudflareContext().env.DB;

export async function loadContent(): Promise<Content> {
  const [salaah, events, changes, classes, announcements, appeal] = await db().batch([
    db().prepare("SELECT times FROM salaah_times"),
    db().prepare("SELECT * FROM events ORDER BY date, id"),
    db().prepare("SELECT * FROM event_dates ORDER BY day"),
    db().prepare("SELECT * FROM classes ORDER BY id"),
    db().prepare("SELECT * FROM announcements ORDER BY urgent DESC, until, id"),
    db().prepare("SELECT title, details, reference, until FROM appeal WHERE until >= ?").bind(masjidToday()),
  ]);
  const saved = salaah.results[0] as { times: string } | undefined;
  const times = saved ? JSON.parse(saved.times) : {};
  return {
    salaah: times,
    events: (events.results as Omit<EventItem, "changes" | "day" | "over">[]).map((row) => {
      const event = {
        ...row,
        changes: (changes.results as (DayChange & { event_id: number })[]).filter((c) => c.event_id === row.id),
      };
      return { ...event, ...eventStatus(event, times) };
    }),
    classes: classes.results as ClassItem[],
    announcements: announcements.results as Announcement[],
    appeal: (appeal.results[0] as Appeal | undefined) ?? null,
  };
}
