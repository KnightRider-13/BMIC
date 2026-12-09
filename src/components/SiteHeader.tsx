"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { navLinks } from "@/lib/content";
import { ContactLink } from "./ContactModal";
import { HomeLink } from "./HomeLink";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="nav">
      <div className="navin">
        <HomeLink className="brand">
          <Image className="logo" src="/images/bmic-logo.png" alt="Bosmont Masjid logo" width={64} height={40} />
          <span className="brandname">
            Bosmont Masjid<small>Islamic Centre</small>
          </span>
        </HomeLink>
        <nav className="navlinks">
          {navLinks.map((l) =>
            l.href === "/" ? (
              <HomeLink key={l.href}>{l.label}</HomeLink>
            ) : (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ),
          )}
          <ContactLink className="contact">Contact Us</ContactLink>
        </nav>
        <button
          className="hamb"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Menu"
          aria-expanded={menuOpen}
        >
          ☰
        </button>
      </div>
      <div className={`mobilemenu${menuOpen ? " open" : ""}`}>
        {navLinks.map((l) =>
          l.href === "/" ? (
            <HomeLink key={l.href} onClick={closeMenu}>
              {l.label}
            </HomeLink>
          ) : (
            <Link key={l.href} href={l.href} onClick={closeMenu}>
              {l.label}
            </Link>
          ),
        )}
        <ContactLink onClick={closeMenu}>Contact Us</ContactLink>
      </div>
    </header>
  );
}
