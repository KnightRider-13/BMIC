import Link from "next/link";
import { legalNav, mapLink, org } from "@/lib/site";
import { ArtIcon } from "./ArtIcon";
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
            <Link href="/events">Events &amp; Classes</Link>
            <Link href="/about">About Us</Link>
            <Link href="/salaah-times">Salaah Times</Link>
            <Link href="/islamic-calendar">Islamic Calendar</Link>
            <Link href="/zakaat">Zakaat Calculator</Link>
          </div>
        </div>
        <div>
          <h4>Community</h4>
          <div className="footerlinks">
            <Link href="/#donate">Donations</Link>
            <ContactLink>Contact</ContactLink>
          </div>
        </div>
        <div>
          <h4>Contact</h4>
          <div className="footerlinks">
            <a
              href={mapLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ArtIcon name="pin" tone="dark" />
              68 Langeberg Ave, Bosmont
            </a>
            <a href={`mailto:${org.email}`}>
              <ArtIcon name="envelope" tone="dark" />
              <span>
                {org.email.split("@")[0]}@<wbr />
                {org.email.split("@")[1]}
              </span>
            </a>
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
