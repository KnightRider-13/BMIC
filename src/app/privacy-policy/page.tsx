import type { Metadata } from "next";
import { LegalContent } from "@/components/LegalContent";
import { privacy } from "@/lib/legal";

export const metadata: Metadata = { title: privacy.title };

export default function PrivacyPolicyPage() {
  return <LegalContent page={privacy} path="/privacy-policy" />;
}
