"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    turnstile?: {
      render: (box: HTMLElement, options: Record<string, string>) => string;
      remove: (id: string) => void;
    };
  }
}

// Cloudflare's test key always passes, and works on localhost.
const siteKey =
  // TODO: the site key of a Turnstile widget made for this site in Cloudflare (its secret goes in TURNSTILE_SECRET).
  process.env.NODE_ENV === "development" ? "1x00000000000000000000AA" : "BMIC_TURNSTILE_SITE_KEY";

let loading: Promise<void> | undefined;

/** Loads Cloudflare's script the first time it is needed. */
const load = () =>
  (loading ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.onload = () => resolve();
    script.onerror = () => {
      loading = undefined; // try again next time
      script.remove();
      reject();
    };
    document.head.append(script);
  }));

/** Cloudflare Turnstile. Adds its answer to the form as "cf-turnstile-response". */
export function SpamCheck() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let id: string | undefined;
    let gone = false;
    load().then(
      () => {
        if (!gone && box.current) {
          id = window.turnstile?.render(box.current, { sitekey: siteKey, theme: "light", size: "flexible" });
        }
      },
      () => {}, // The form then says that the check is missing.
    );
    return () => {
      gone = true;
      if (id) window.turnstile?.remove(id);
    };
  }, []);
  return <div ref={box} className="min-h-[65px]" />;
}
