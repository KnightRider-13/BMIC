import type { Metadata } from "next";
import { Amiri_Quran, Inter } from "next/font/google";
import "./globals.css";
import { ContactProvider } from "@/components/ContactModal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { isPreview, org, siteUrl } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// For Qur'an verses. Not preloaded: only the daily reminder uses it.
const amiri = Amiri_Quran({ variable: "--font-arabic", subsets: ["arabic"], weight: "400", preload: false });

export const metadata: Metadata = {
  // Where pictures in link previews are, wherever the page was opened.
  metadataBase: new URL(siteUrl),
  ...(isPreview && { robots: { index: false, follow: false } }),
  openGraph: {
    siteName: org.name,
    type: "website",
    images: ["/images/share/hero-palestine.jpg"],
  },
  title: {
    default: org.name,
    template: `%s | ${org.name}`,
  },
  description: "A welcoming home for worship, learning, compassion and community in Bosmont, Johannesburg.",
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
