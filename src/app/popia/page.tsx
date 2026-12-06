import type { Metadata } from "next";
import { LegalContent } from "@/components/LegalContent";
import { popia } from "@/lib/legal";

export const metadata: Metadata = { title: `${popia.title} | Bosmont Masjid Islamic Centre` };

export default function PopiaPage() {
  return <LegalContent page={popia} path="/popia" />;
}
