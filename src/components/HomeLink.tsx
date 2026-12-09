"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** A link to the home page that scrolls to the top if you are already there. */
export function HomeLink({ onClick, ...props }: Omit<React.ComponentProps<typeof Link>, "href">) {
  const isHome = usePathname() === "/";
  return (
    <Link
      {...props}
      href="/"
      onClick={(e) => {
        onClick?.(e);
        if (isHome) {
          e.preventDefault();
          window.scrollTo({ top: 0 });
        }
      }}
    />
  );
}
