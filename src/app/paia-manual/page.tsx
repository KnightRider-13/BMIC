import type { Metadata } from "next";
import { LegalContent } from "@/components/LegalContent";
import { paia } from "@/lib/legal";

export const metadata: Metadata = { title: paia.title };

export default function PaiaManualPage() {
  return <LegalContent page={paia} path="/paia-manual" />;
}
