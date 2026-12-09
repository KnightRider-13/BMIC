import type { Metadata } from "next";
import Link from "next/link";
import { NoParking } from "@/components/NoParking";

export const metadata: Metadata = { title: "Page Not Found" };

/** For every wrong link. The dashboard shows it too, to anyone not signed in. */
export default function NotFound() {
  return (
    <main className="tw">
      <section className="full-screen relative flex flex-col overflow-hidden bg-cream-100 text-center">
        <div className="absolute inset-x-0 top-0 h-1.5 bg-[linear-gradient(90deg,var(--color-ink)_0_33.3%,#fff_33.3%_66.6%,var(--color-flag-green)_66.6%)]" />
        <div className="relative flex flex-1 flex-col items-center justify-center px-gutter py-[3svh]">
          <p className="font-display text-[clamp(4.5rem,20svh,10rem)] font-extrabold leading-[0.85] tracking-tighter text-flag-red">
            404
          </p>
          <h1 className="mt-[1.5svh] font-display text-[clamp(2rem,6svh,3.25rem)] font-extrabold leading-tight tracking-tight text-forest-900">
            No space here!
          </h1>
          <p className="mt-1 text-lg text-ink/75">This page is as hard to find as parking at Jumu&apos;ah.</p>
          <Link href="/" className="btn-red mt-[2.5svh]">
            Back to Home
          </Link>
        </div>
        {/* The whole car park, or on a phone its end at the masjid, where the car turns round. */}
        <div className="relative flex shrink-0 justify-center pb-[clamp(1.5rem,8svh,5rem)] max-sm:justify-end">
          <NoParking className="h-auto w-full max-w-none shrink-0 max-sm:w-[300vw]" />
        </div>
      </section>
    </main>
  );
}
