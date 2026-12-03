import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { termsSections } from "@/content/legal";

export const metadata: Metadata = {
  title: "Terms of Use and Sale",
  description: "The terms that apply when you use the Lisam Biomedicals website, place an order or book a service.",
  alternates: { canonical: "/terms/" },
};

export default function Page() {
  return <LegalPage label="Terms" title="Terms of" accent="use and sale" href="/terms/" sections={termsSections} />;
}
