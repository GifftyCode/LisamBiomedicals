import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { shippingSections } from "@/content/legal";

export const metadata: Metadata = {
  title: "Shipping and Returns",
  description: "Delivery times, fees, order tracking, returns and cancellations for Lisam Biomedicals orders.",
  alternates: { canonical: "/shipping-returns/" },
};

export default function Page() {
  return <LegalPage label="Shipping and returns" title="Shipping and" accent="returns" href="/shipping-returns/" sections={shippingSections} />;
}
