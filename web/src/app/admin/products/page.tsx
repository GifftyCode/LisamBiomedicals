import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/account/PageShell";
import { Loading } from "@/components/account/RequireAuth";
import { AdminGate } from "@/components/admin/shared";
import { AdminProducts } from "@/components/admin/Products";

export const metadata: Metadata = { title: "Admin Products", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <PageShell crumbs={[{ label: "Admin", href: "/admin/" }, { label: "Products" }]} eyebrow="Staff" title="Shop" accent="products">
      <Suspense fallback={<Loading />}>
        <AdminGate>
          <AdminProducts />
        </AdminGate>
      </Suspense>
    </PageShell>
  );
}
