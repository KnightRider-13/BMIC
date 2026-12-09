import Link from "next/link";
import { AnnouncementList } from "@/components/AnnouncementList";
import { Announcements } from "@/components/Announcements";
import { Classes } from "@/components/Classes";
import { DailyReminder } from "@/components/DailyReminder";
import { Donate } from "@/components/Donate";
import { NextEvents } from "@/components/Events";
import { PrayerTimes } from "@/components/PrayerTimes";
import { Reveal } from "@/components/Reveal";
import { quickLinks, values } from "@/lib/content";

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="hero hero-v2" id="home">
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
              <a className="btn btn-primary" href="#salaah">
                View today&apos;s prayer times ↗
              </a>
              <Link className="btn btn-outline" href="/classes">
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

      {/* Events */}
      <section id="events">
        <Reveal>
          <div className="sectionhead">
            <div>
              <div className="kicker">Stay connected</div>
              <h2>Upcoming events</h2>
            </div>
            <p className="sub">
              Gather with us for programmes that bring our community together, strengthen faith and create lasting
              connections.
            </p>
          </div>
          <div className="tw">
            <NextEvents />
          </div>
          <div className="section-more">
            <Link className="btn btn-primary" href="/events">
              All events ↗
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Salaah times */}
      <section className="prayer prayer-v2" id="salaah">
        <Reveal>
          <PrayerTimes />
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
          <div className="aboutvisual">
            <div className="arch">
              <div className="archsymbol">☪</div>
            </div>
          </div>
          <div className="abouttext">
            <div className="kicker">Who we are</div>
            <h2>
              More than a masjid.
              <br />A community.
            </h2>
            <p>
              Bosmont Masjid Islamic Centre is a place for worship, learning, service and belonging. We strive to
              nurture faith, support families, welcome our neighbours and build a connected community through
              meaningful programmes and shared purpose.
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

      {/* Classes */}
      <section className="classes" id="classes">
        <Reveal>
          <div className="sectionhead">
            <div>
              <div className="kicker">Grow in knowledge</div>
              <h2>Learning at the masjid</h2>
            </div>
            <p className="sub">
              Explore our programmes and classes for children, youth and adults. Contact the relevant coordinator
              for details and registration.
            </p>
          </div>
          <div className="tw">
            <Classes />
          </div>
          <div className="section-more">
            <Link className="btn btn-primary" href="/classes">
              All classes ↗
            </Link>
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
