import Image from "next/image";
import Link from "next/link";
import { AnnouncementList } from "@/components/AnnouncementList";
import { Announcements } from "@/components/Announcements";
import { DailyReminder } from "@/components/DailyReminder";
import { Donate } from "@/components/Donate";
import { EventsAndClasses } from "@/components/EventsAndClasses";
import { Reveal } from "@/components/Reveal";
import { neighbours, quickLinks, values } from "@/lib/content";

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="hero hero-v2" id="home">
        {/* The photo of the masjid with more sky above it, so that the whole minaret shows. */}
        <Image
          className="hero-photo"
          src="/images/masjid-sky/day.webp"
          alt=""
          width={1675}
          height={2699}
          sizes="(min-width: 1024px) 100vw, 170vw"
          preload
        />
        <div className="hero-fade" />
        <div className="tw hero-announcements">
          <Announcements />
        </div>
        <div className="hero-inner hero-inner-v2">
          <div className="hero-copy hero-copy-v2">
            <div className="eyebrow">Bosmont · Islamic Centre</div>
            <h1>
              Faith that brings us
              <br />
              <span>together.</span>
            </h1>
            <p>
              A welcoming home for worship, learning, compassion and community. Find your place, strengthen your
              connection, and grow with us.
            </p>
            <div className="cta-row">
              <Link className="btn btn-primary" href="/salaah-times">
                View today&apos;s prayer times ↗
              </Link>
              <Link className="btn btn-outline btn-on-dark" href="/events#classes">
                Explore learning
              </Link>
            </div>
            <div className="hero-trust">
              <span className="trust-mark">✦</span>
              <span>Worship · Knowledge · Community</span>
            </div>
          </div>
        </div>
        <div className="scrollhint">
          Scroll to explore <span />
        </div>
      </section>

      {/* Quick links */}
      <div className="quick">
        <div className="quickin">
          {quickLinks.map((q) => (
            <a key={q.href} href={q.href}>
              <span className="ic">{q.icon}</span>
              {q.label}
            </a>
          ))}
        </div>
      </div>

      {/* Events and classes */}
      <section id="events">
        <Reveal>
          <EventsAndClasses />
        </Reveal>
      </section>

      {/* Daily reminder: Islamic date, Ramadaan countdown, verse and hadith */}
      <section className="screen daily" id="daily">
        <Reveal className="daily-wrap">
          <div className="sectionhead">
            <div>
              <div className="kicker">Daily reminder</div>
              <h2>Today&apos;s verse &amp; hadith</h2>
            </div>
            <p className="sub">A verse of the Qur&apos;an and a hadith for each day, the same for everyone in our community.</p>
          </div>
          <DailyReminder />
        </Reveal>
      </section>

      {/* About */}
      <section className="about" id="about">
        <Reveal className="aboutgrid">
          <div className="premises">
            <div className="kicker">On our premises</div>
            {neighbours.map((n) => (
              <a key={n.href} className="premises-card" href={n.href} target="_blank" rel="noopener noreferrer">
                <span className="premises-logo">
                  <Image src={n.logo} alt="" fill sizes="120px" className="premises-logo-picture" />
                </span>
                <span>
                  <b>{n.name}</b>
                  <small>{n.text}</small>
                  <em>Visit website ↗</em>
                </span>
              </a>
            ))}
          </div>
          <div className="abouttext">
            <div className="kicker">Who we are</div>
            <h2>
              More than a masjid.
              <br />A community.
            </h2>
            <p>
              Bosmont Masjid Islamic Centre has been the spiritual heart of Bosmont since 1966, with space for about 800
              men and 300 women. Our facilities include the main masjid, a secure Madrassah complex, a community hall,
              a library and wudhu facilities.
            </p>
            <div className="values">
              {values.map((v) => (
                <div key={v.title} className="value">
                  <b>{v.title}</b>
                  <small>{v.text}</small>
                </div>
              ))}
            </div>
            <div className="cta-row">
              <Link className="btn btn-primary" href="/about">
                More about us ↗
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Donate */}
      <section className="donate" id="donate">
        <Reveal>
          <div className="sectionhead">
            <div>
              <div className="kicker">Support your masjid</div>
              <h2>Give with sincerity</h2>
            </div>
            <p className="sub">
              Your contributions help support masjid operations, programmes, education and community initiatives.
            </p>
          </div>
          <Donate />
        </Reveal>
      </section>

      {/* Announcements */}
      <section className="announcement" id="announcements">
        <Reveal>
          <div className="sectionhead">
            <div>
              <div className="kicker">What&apos;s new</div>
              <h2>Announcements</h2>
            </div>
            <p className="sub">Important updates and notices from your masjid, in one place.</p>
          </div>
          <AnnouncementList />
        </Reveal>
      </section>
    </main>
  );
}
