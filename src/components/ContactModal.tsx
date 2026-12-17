"use client";

import Image from "next/image";
import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { mapLink, org } from "@/lib/site";
import { ArtIcon } from "./ArtIcon";
import { SpamCheck } from "./SpamCheck";

type Status = "idle" | "sending" | "sent" | "error" | "unchecked";

type ContactContextValue = { open: () => void; close: () => void };

const ContactContext = createContext<ContactContextValue | null>(null);

export function useContactModal() {
  const ctx = useContext(ContactContext);
  if (!ctx) throw new Error("useContactModal must be used inside <ContactProvider>");
  return ctx;
}

export function ContactProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [tries, setTries] = useState(0);
  const open = useCallback(() => {
    setStatus("idle");
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (!data["cf-turnstile-response"]) return setStatus("unchecked");
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? "sent" : res.status === 403 ? "unchecked" : "error");
    } catch {
      setStatus("error");
    }
    // Each answer to the spam check works once, so every try needs a new one.
    setTries((n) => n + 1);
  }

  return (
    <ContactContext.Provider value={{ open, close }}>
      {children}
      <div
        className={`modalback${isOpen ? " open" : ""}`}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="modal contact-modal" role="dialog" aria-modal="true" aria-labelledby="contact-title">
          <div className="contact-photo">
            {/* Tall beside the form, wide across the top of it on phones. */}
            <Image
              src="/images/contact-masjid.webp"
              alt="The minaret of Bosmont Masjid, with the flag of Palestine"
              fill
              sizes="340px"
              className="contact-photo-tall"
            />
            <Image
              src="/images/contact-masjid-wide.webp"
              alt="The minaret of Bosmont Masjid, with the flag of Palestine"
              fill
              sizes="100vw"
              className="contact-photo-wide"
            />
            <div className="contact-details">
              <p className="contact-greeting">Assalaamu alaikum</p>
              <p>We&apos;d love to hear from you.</p>
              <a href={mapLink} target="_blank" rel="noopener noreferrer">
                <ArtIcon name="pin" tone="dark" />
                68 Langeberg Ave, Bosmont
              </a>
              <a href={`mailto:${org.email}`}>
                <ArtIcon name="envelope" tone="dark" />
                {org.email}
              </a>
            </div>
          </div>
          <div className="contact-form">
          <div className="modalhead">
            <h2 id="contact-title">Contact the masjid</h2>
            <button className="close" onClick={close} aria-label="Close">
              ×
            </button>
          </div>
          {status === "sent" ? (
            <div className="contact-sent">
              <p className="contact-sent-title">JazakAllahu khairan</p>
              <p>Your message has been received. A member of the team will get back to you.</p>
              <button className="btn btn-primary" type="button" onClick={close}>
                Close
              </button>
            </div>
          ) : (
            <>
            <p style={{ color: "#718077", fontSize: 13, lineHeight: 1.6 }}>
              Send us a message and a member of the team can get back to you.
            </p>
            <form onSubmit={handleSubmit}>
              <div className="formgrid">
                <div className="formgroup">
                  <label htmlFor="c-name">Full name</label>
                  <input id="c-name" name="name" placeholder="Your name" required />
                </div>
                <div className="formgroup">
                  <label htmlFor="c-email">Email address</label>
                  <input id="c-email" name="email" type="email" placeholder="you@example.com" required />
                </div>
              </div>
              <div className="formgroup">
                <label htmlFor="c-phone">Phone number</label>
                <input id="c-phone" name="phone" placeholder="Optional" />
              </div>
              <div className="formgroup">
                <label htmlFor="c-subject">Subject</label>
                <input id="c-subject" name="subject" placeholder="How can we help?" />
              </div>
              <div className="formgroup">
                <label htmlFor="c-message">Message</label>
                <textarea id="c-message" name="message" placeholder="Write your message..." required />
              </div>
              {isOpen && <SpamCheck key={tries} />}
              {(status === "error" || status === "unchecked") && (
                <p role="alert" className="contact-error">
                  {status === "error"
                    ? "Something went wrong. Please try again."
                    : "Please wait for the security check, then try again."}
                </p>
              )}
              <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send message →"}
              </button>
              <p className="contact-privacy">
                We only use your details to reply. See our{" "}
                <Link href="/privacy-policy" onClick={close}>
                  Privacy Policy
                </Link>
                .
              </p>
            </form>
            </>
          )}
          </div>
        </div>
      </div>
    </ContactContext.Provider>
  );
}

/** A link that opens the contact modal instead of navigating. */
export function ContactLink({
  className,
  onClick,
  children,
}: {
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  const { open } = useContactModal();
  return (
    <a
      href="#"
      className={className}
      onClick={(e) => {
        e.preventDefault();
        onClick?.();
        open();
      }}
    >
      {children}
    </a>
  );
}
