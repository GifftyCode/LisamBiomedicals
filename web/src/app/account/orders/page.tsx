import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/account/PageShell";
import { Loading } from "@/components/account/RequireAuth";
import { OrderPage } from "@/components/account/Orders";

export const metadata: Metadata = { title: "My Orders", robots: { index: false, follow: true } };

export default function Page() {
  return (
    <PageShell crumbs={[{ label: "Account", href: "/account/" }, { label: "Orders" }]} eyebrow="Account" title="Your" accent="orders">
      <Suspense fallback={<Loading />}>
        <OrderPage />
      </Suspense>
    </PageShell>
  );
}
