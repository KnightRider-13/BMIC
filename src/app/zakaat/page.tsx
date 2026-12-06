import type { Metadata } from "next";
import { ZakaatCalculator } from "@/components/ZakaatCalculator";

export const metadata: Metadata = {
  title: "Zakaat Calculator | Bosmont Masjid Islamic Centre",
  description: "Work out the zakaat due on your wealth with today's gold and silver prices.",
};

export default function ZakaatPage() {
  return (
    <main>
      <section className="screen tool-page">
        <ZakaatCalculator />
      </section>
    </main>
  );
}
