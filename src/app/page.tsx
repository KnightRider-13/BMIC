import { ContactLink } from "@/components/ContactModal";
import { CopyBankButton } from "@/components/CopyBankButton";
import { DailyReminder } from "@/components/DailyReminder";
import { PrayerTimes } from "@/components/PrayerTimes";
import { Reveal } from "@/components/Reveal";
import { bankDetails, classes, events, quickLinks, values } from "@/lib/content";

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="hero hero-v2" id="home">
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
              <a className="btn btn-outline" href="#classes">
                Explore learning
              </a>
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
          <div className="eventgrid">
            {events.map((e) => (
              <article key={e.title} className="event">
                <div className={`eventvisual eventvisual--${e.visual}`}>
                  <div className="date">
                    <span>{e.day}</span>
                    <strong>{e.date}</strong>
                    <small>{e.month}</small>
                  </div>
                </div>
                <div className="eventbody">
                  <h3>{e.title}</h3>
                  <p>{e.description}</p>
                  <div className="eventmeta">◷ &nbsp;{e.time}</div>
                  <div className="eventmeta">⌖ &nbsp;{e.place}</div>
                </div>
              </article>
            ))}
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
              <a className="btn btn-primary" href="#classes">
                Explore our classes ↗
              </a>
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
          <div className="classgrid">
            {classes.map((c) => (
              <div key={c.title} className="classcard">
                <div className="classicon">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <div className="classdetail">
                  {c.schedule}
                  <br />
                  Coordinator: To be added
                  <br />
                  Contact: To be added
                </div>
              </div>
            ))}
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
          <div className="donategrid">
            <div className="donateintro">
              <div className="kicker">Sadaqah · Community support</div>
              <h3>Every contribution matters.</h3>
              <p>
                Support the masjid and its work in serving the community. Banking details are provided for
                convenient donations.
              </p>
              <ContactLink className="btn btn-primary">Donation enquiries ↗</ContactLink>
            </div>
            <div className="bankcard">
              <h3>Banking Details</h3>
              {bankDetails.map((d) => (
                <div key={d.label} className="bankrow">
                  <span>{d.label}</span>
                  <b>{d.value}</b>
                </div>
              ))}
              <CopyBankButton />
            </div>
          </div>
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
          <div className="announcementbox">
            <div className="announcementicon">📢</div>
            <div>
              <h3>Community notices</h3>
              <p>
                Announcements, programme changes and important community updates will appear here. This is a
                sample placeholder for the mockup.
              </p>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
