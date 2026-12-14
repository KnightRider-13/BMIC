import type { Metadata } from "next";
import { Classes } from "@/components/Classes";
import { MasjidEvents, Screen } from "@/components/Events";
import { PageBanner } from "@/components/PageBanner";

export const metadata: Metadata = { title: "Events & Classes" };

export default function EventsPage() {
  return (
    <main className="tw">
      <MasjidEvents
        banner={
          <PageBanner
            title="Events & Classes"
            image="/images/jumuah.webp"
            imagePosition="center 40%"
            links={[
              { href: "#upcoming", label: "Events" },
              { href: "#classes", label: "Classes" },
            ]}
          />
        }
      >
        <Screen
          id="classes"
          title="Learning at the masjid"
          text="Programmes and classes for children, youth and adults. Contact the coordinator for details and registration."
          className="bg-cream-50"
        >
          <Classes />
        </Screen>
      </MasjidEvents>
    </main>
  );
}
