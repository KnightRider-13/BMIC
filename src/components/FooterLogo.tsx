"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const LoginModal = dynamic(() => import("./LoginModal"), { ssr: false });

/**
 * The footer's logo, which is also the way into the dashboard: five taps within
 * three seconds. It also opens a private link for choosing a password.
 */
export function FooterLogo() {
  const router = useRouter();
  const taps = useRef<number[]>([]);
  const [code, setCode] = useState<string | null>(null);

  // A private link for choosing a password.
  useEffect(() => {
    const open = () => {
      const link = window.location.hash.match(/^#welcome=([\w-]+)$/);
      if (!link) return;
      window.history.replaceState(null, "", window.location.pathname);
      setCode(link[1]);
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  async function tap() {
    taps.current = [...taps.current, Date.now()].slice(-5);
    if (taps.current.length < 5 || Date.now() - taps.current[0] > 3000) return;
    taps.current = [];
    const res = await fetch("/api/admin/login").catch(() => null);
    if (res?.ok) router.push("/admin");
    else setCode("");
  }

  return (
    <>
      <Image
        src="/images/bmic-logo.png"
        alt="Bosmont Masjid logo"
        width={150}
        height={70}
        draggable={false}
        onClick={tap}
        style={{ touchAction: "manipulation", userSelect: "none" }}
      />
      {code !== null && <LoginModal code={code} onClose={() => setCode(null)} />}
    </>
  );
}
