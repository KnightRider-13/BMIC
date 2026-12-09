import type { Metadata } from "next";
import { Classes } from "@/components/Classes";
import { Divider } from "@/components/Ornaments";
import { PageBanner } from "@/components/PageBanner";

export const metadata: Metadata = { title: "Classes" };

export default function ClassesPage() {
  return (
    <main className="tw">
      <section className="full-screen flex flex-col bg-cream-50">
        <PageBanner title="Our Classes" image="/images/seerah.webp" imagePosition="center 60%" />
        <div className="flex flex-1 items-center">
          <div className="mx-auto w-full max-w-[90rem] px-gutter py-[1.5svh]">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-500">Grow in knowledge</p>
              <h2 className="mt-1 font-display text-[clamp(1.9rem,5.5svh,3rem)] font-extrabold leading-tight tracking-tight text-forest-900">
                Learning at the masjid
              </h2>
              <Divider className="mt-[1svh] justify-center" />
              <p className="mx-auto mt-[1svh] max-w-2xl text-ink/70">
                Programmes and classes for children, youth and adults. Contact the coordinator for details and
                registration.
              </p>
            </div>

            <div className="mt-[2.5svh]">
              <Classes />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
