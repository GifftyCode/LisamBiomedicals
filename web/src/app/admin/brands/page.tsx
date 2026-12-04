import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/account/PageShell";
import { Loading } from "@/components/account/RequireAuth";
import { AdminContent } from "@/components/admin/Content";
import { AdminGate } from "@/components/admin/shared";

export const metadata: Metadata = { title: "Admin Brands", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <PageShell crumbs={[{ label: "Admin", href: "/admin/" }, { label: "Brands" }]} eyebrow="Staff" title="Website" accent="brands">
      <Suspense fallback={<Loading />}>
        <AdminGate>
          <AdminContent type="brands" />
        </AdminGate>
      </Suspense>
    </PageShell>
  );
}
