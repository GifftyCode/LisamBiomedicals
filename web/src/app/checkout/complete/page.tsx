import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/account/PageShell";
import { Loading } from "@/components/account/RequireAuth";
import { CompleteView } from "@/components/checkout/CompleteView";

export const metadata: Metadata = { title: "Payment", robots: { index: false, follow: true } };

export default function Page() {
  return (
    <PageShell crumbs={[{ label: "Checkout", href: "/checkout/" }, { label: "Payment" }]} eyebrow="Checkout" title="Your" accent="payment">
      <Suspense fallback={<Loading />}>
        <CompleteView />
      </Suspense>
    </PageShell>
  );
}
