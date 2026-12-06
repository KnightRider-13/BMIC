"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

type ContactContextValue = { open: () => void; close: () => void };

const ContactContext = createContext<ContactContextValue | null>(null);

export function useContactModal() {
  const ctx = useContext(ContactContext);
  if (!ctx) throw new Error("useContactModal must be used inside <ContactProvider>");
  return ctx;
}

export function ContactProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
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

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    alert("Mockup only — form submission will be connected during development.");
    close();
  }

  return (
    <ContactContext.Provider value={{ open, close }}>
      {children}
      <div
        className={`modalback${isOpen ? " open" : ""}`}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="contact-title">
          <div className="modalhead">
            <h2 id="contact-title">Contact the masjid</h2>
            <button className="close" onClick={close} aria-label="Close">
              ×
            </button>
          </div>
          <p style={{ color: "#718077", fontSize: 13, lineHeight: 1.6 }}>
            Send us a message and a member of the team can get back to you.
          </p>
          <form onSubmit={handleSubmit}>
            <div className="formgrid">
              <div className="formgroup">
                <label htmlFor="c-name">Full name</label>
                <input id="c-name" placeholder="Your name" required />
              </div>
              <div className="formgroup">
                <label htmlFor="c-email">Email address</label>
                <input id="c-email" type="email" placeholder="you@example.com" required />
              </div>
            </div>
            <div className="formgroup">
              <label htmlFor="c-phone">Phone number</label>
              <input id="c-phone" placeholder="Optional" />
            </div>
            <div className="formgroup">
              <label htmlFor="c-subject">Subject</label>
              <input id="c-subject" placeholder="How can we help?" />
            </div>
            <div className="formgroup">
              <label htmlFor="c-message">Message</label>
              <textarea id="c-message" placeholder="Write your message..." required />
            </div>
            <button className="btn btn-primary" type="submit">
              Send message →
            </button>
          </form>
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
