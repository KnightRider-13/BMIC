import type { Metadata } from "next";
import { Amiri_Quran, Inter } from "next/font/google";
import "./globals.css";
import "./site.css";
import "@/components/legal.css";
import "@/components/features.css";
import "@/components/tracker.css";
import { ContactProvider } from "@/components/ContactModal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// For Qur'an verses. Not preloaded: only the daily reminder uses it.
const amiri = Amiri_Quran({ variable: "--font-arabic", subsets: ["arabic"], weight: "400", preload: false });

export const metadata: Metadata = {
  title: "Bosmont Masjid Islamic Centre",
  description:
    "A welcoming home for worship, learning, compassion and community in Bosmont, Johannesburg.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${amiri.variable}`}>
      <body>
        <ContactProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </ContactProvider>
      </body>
    </html>
  );
}
