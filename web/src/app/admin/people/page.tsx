import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/account/PageShell";
import { Loading } from "@/components/account/RequireAuth";
import { AdminPeople } from "@/components/admin/People";
import { AdminGate } from "@/components/admin/shared";

export const metadata: Metadata = { title: "Admin People", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <PageShell crumbs={[{ label: "Admin", href: "/admin/" }, { label: "People" }]} eyebrow="Staff" title="Customers and" accent="staff">
      <Suspense fallback={<Loading />}>
        <AdminGate>
          <AdminPeople />
        </AdminGate>
      </Suspense>
    </PageShell>
  );
}
