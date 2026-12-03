import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/account/PageShell";
import { Loading } from "@/components/account/RequireAuth";
import { OrderPage } from "@/components/account/Orders";

export const metadata: Metadata = { title: "Order Details", robots: { index: false, follow: true } };

export default function Page() {
  return (
    <PageShell crumbs={[{ label: "Account", href: "/account/" }, { label: "Orders", href: "/account/orders/" }, { label: "Details" }]} eyebrow="Order" title="Order" accent="details">
      <Suspense fallback={<Loading />}>
        <OrderPage />
      </Suspense>
    </PageShell>
  );
}
