import type { Metadata } from "next";
import { SalaahTracker } from "@/components/SalaahTracker";
import timetable from "@/lib/timetable.json";

export const metadata: Metadata = {
  title: "Salaah Times | Bosmont Masjid Islamic Centre",
  description: "Today's salaah times, the masjid's times board and a live tracker of the sun over Bosmont Masjid.",
};

export default function SalaahTimesPage() {
  return (
    <main>
      <SalaahTracker timetable={timetable} />
    </main>
  );
}
