import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/account/PageShell";
import { Loading } from "@/components/account/RequireAuth";
import { CheckoutView } from "@/components/checkout/CheckoutView";
import { cartCatalog } from "@/lib/catalog";

export const metadata: Metadata = { title: "Checkout", robots: { index: false, follow: true } };

export default function Page() {
  return (
    <PageShell crumbs={[{ label: "Cart", href: "/cart/" }, { label: "Checkout" }]} eyebrow="Checkout" title="Complete your" accent="order">
      <Suspense fallback={<Loading />}>
        <CheckoutView catalog={cartCatalog} />
      </Suspense>
    </PageShell>
  );
}
