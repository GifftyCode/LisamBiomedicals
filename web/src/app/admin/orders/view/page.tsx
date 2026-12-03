import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/account/PageShell";
import { Loading } from "@/components/account/RequireAuth";
import { AdminGate } from "@/components/admin/shared";
import { AdminOrderView } from "@/components/admin/Orders";

export const metadata: Metadata = { title: "Admin Order", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <PageShell crumbs={[{ label: "Admin", href: "/admin/" }, { label: "Orders", href: "/admin/orders/" }, { label: "Details" }]} eyebrow="Staff" title="Order" accent="details">
      <Suspense fallback={<Loading />}>
        <AdminGate>
          <AdminOrderView />
        </AdminGate>
      </Suspense>
    </PageShell>
  );
}
