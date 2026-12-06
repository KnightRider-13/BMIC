import type { Metadata } from "next";
import { IslamicCalendar } from "@/components/IslamicCalendar";

export const metadata: Metadata = {
  title: "Islamic Calendar | Bosmont Masjid Islamic Centre",
  description: "South Africa's Islamic calendar, the Ramadaan countdown and the coming Islamic occasions.",
};

export default function IslamicCalendarPage() {
  return (
    <main>
      <section className="screen tool-page">
        <div className="tool-head">
          <div className="kicker">South African moon sighting</div>
          <h1>Islamic calendar</h1>
        </div>
        <IslamicCalendar />
      </section>
    </main>
  );
}
