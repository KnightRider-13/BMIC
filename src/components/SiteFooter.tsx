import Link from "next/link";
import { legalNav } from "@/lib/site";
import { ContactLink } from "./ContactModal";
import { FooterLogo } from "./FooterLogo";
import { Socials } from "./Socials";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footerin">
        <div className="footerbrand">
          <FooterLogo />
          <p>A place for worship, knowledge, service and community.</p>
          <div className="tw [&_img]:opacity-100 [&_img]:filter-none">
            <Socials className="mt-4" />
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          <div className="footerlinks">
            <Link href="/">Home</Link>
            <Link href="/events">Events</Link>
            <Link href="/about">About Us</Link>
            <Link href="/classes">Classes</Link>
            <Link href="/salaah-times">Salaah Times</Link>
            <Link href="/islamic-calendar">Islamic Calendar</Link>
            <Link href="/zakaat">Zakaat Calculator</Link>
          </div>
        </div>
        <div>
          <h4>Community</h4>
          <div className="footerlinks">
            <Link href="/#donate">Donations</Link>
            <Link href="/#announcements">Announcements</Link>
            <ContactLink>Contact</ContactLink>
            <span>Funeral Services (future)</span>
          </div>
        </div>
        <div>
          <h4>Contact</h4>
          <div className="footerlinks">
            <span>📍 Bosmont, Johannesburg</span>
            <span>☎ Contact number to be added</span>
            <span>✉ Email to be added</span>
          </div>
        </div>
      </div>
      <div className="copyright">
        <span>© 2026 Bosmont Masjid Islamic Centre. All rights reserved.</span>
        <nav className="footer-legal" aria-label="Legal">
          {legalNav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <span>
          Designed &amp; Developed by{" "}
          <a className="footer-credit" href="https://it2digital.co.za/" target="_blank" rel="noopener noreferrer">
            IT² Digital
          </a>
        </span>
      </div>
    </footer>
  );
}
