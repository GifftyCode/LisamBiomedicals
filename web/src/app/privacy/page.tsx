import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { privacySections } from "@/content/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Lisam Biomedicals collects, uses and protects your information when you shop, book or contact us.",
  alternates: { canonical: "/privacy/" },
};

export default function Page() {
  return <LegalPage label="Privacy" title="Your" accent="privacy" href="/privacy/" sections={privacySections} />;
}
