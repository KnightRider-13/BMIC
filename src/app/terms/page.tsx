import type { Metadata } from "next";
import { LegalContent } from "@/components/LegalContent";
import { terms } from "@/lib/legal";

export const metadata: Metadata = { title: `${terms.title} | Bosmont Masjid Islamic Centre` };

export default function TermsPage() {
  return <LegalContent page={terms} path="/terms" />;
}
