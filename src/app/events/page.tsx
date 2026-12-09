import type { Metadata } from "next";
import { MasjidEvents } from "@/components/Events";
import { PageBanner } from "@/components/PageBanner";

export const metadata: Metadata = { title: "Events" };

export default function EventsPage() {
  return (
    <main className="tw">
      <MasjidEvents banner={<PageBanner title="Events" image="/images/jumuah.webp" imagePosition="center 40%" />} />
    </main>
  );
}
