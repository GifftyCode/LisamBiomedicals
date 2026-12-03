import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/account/PageShell";
import { Loading } from "@/components/account/RequireAuth";
import { AdminGate } from "@/components/admin/shared";
import { AdminOrders } from "@/components/admin/Orders";

export const metadata: Metadata = { title: "Admin Orders", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <PageShell crumbs={[{ label: "Admin", href: "/admin/" }, { label: "Orders" }]} eyebrow="Staff" title="Customer" accent="orders">
      <Suspense fallback={<Loading />}>
        <AdminGate>
          <AdminOrders />
        </AdminGate>
      </Suspense>
    </PageShell>
  );
}
