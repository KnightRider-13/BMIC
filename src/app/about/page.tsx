import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArtIcon } from "@/components/ArtIcon";
import { Icon } from "@/components/Icon";
import { Divider } from "@/components/Ornaments";
import { PageBanner } from "@/components/PageBanner";
import { values } from "@/lib/content";
import { org } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <main className="tw">
      <section className="full-screen flex flex-col bg-cream-50">
        <PageBanner title="About Us" image="/images/hero-palestine.webp" imagePosition="center 45%" />
        <div className="flex flex-1 items-center">
          <div className="mx-auto grid w-full max-w-[90rem] items-center gap-12 px-gutter py-[3svh] lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-500">Who we are</p>
              <h2 className="mt-1 font-display text-[clamp(1.9rem,5.5svh,3rem)] font-extrabold leading-tight tracking-tight text-forest-900">
                More than a masjid.
                <br />A community.
              </h2>
              <Divider className="mt-[1.5svh]" />
              <p className="mt-[2svh] leading-relaxed text-ink/80">
                {org.name} has been the spiritual heart of Bosmont since {org.established}, with space for about 800
                men and 300 women. Our facilities include the main masjid, a secure Madrassah complex, a community
                hall, a library and wudhu facilities.
              </p>
              <div className="mt-[3svh] flex flex-wrap gap-3">
                <Link href="/events#classes" className="btn-red">
                  Explore our classes <Icon name="arrow" className="h-4 w-4" />
                </Link>
                <Link
                  href="/events"
                  className="btn-line border-forest-900 text-forest-900 hover:bg-forest-900 hover:text-white"
                >
                  Upcoming events
                </Link>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl lg:aspect-auto lg:h-[46svh]">
              <Image
                src="/images/hero-palestine.webp"
                alt="Bosmont Masjid's minaret, with the Palestinian flag, beside the masjid's school"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover object-[30%_center]"
              />
              <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-gold-500/40" />
            </div>
          </div>
        </div>
      </section>

      <section className="full-screen relative flex items-center overflow-hidden bg-forest-900 text-cream-100">
        <div className="absolute inset-x-0 top-0 h-1.5 bg-[linear-gradient(90deg,var(--color-ink)_0_33.3%,#fff_33.3%_66.6%,var(--color-flag-green)_66.6%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-900 to-forest-950" />
        <div className="relative mx-auto w-full max-w-[78rem] px-gutter py-[4svh] text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">Our values</p>
          <h2 className="mt-1 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            What we stand for
          </h2>
          <Divider className="mt-4 justify-center" />
          <div className="mt-[5svh] grid gap-6 md:grid-cols-3 md:gap-10">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-3xl border border-gold-500/25 bg-forest-950/40 px-8 py-[3.5svh] backdrop-blur-sm"
              >
                <ArtIcon name={v.icon} tone="dark" className="mx-auto h-[clamp(4rem,11svh,6rem)] w-[clamp(4rem,11svh,6rem)]" />
                <h3 className="mt-[2svh] font-display text-2xl font-bold text-white">{v.title}</h3>
                <p className="mt-2 text-cream-100/75">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
