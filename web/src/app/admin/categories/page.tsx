import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/account/PageShell";
import { Loading } from "@/components/account/RequireAuth";
import { AdminCategories } from "@/components/admin/CategoryList";
import { AdminGate } from "@/components/admin/shared";

export const metadata: Metadata = { title: "Admin Categories", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <PageShell crumbs={[{ label: "Admin", href: "/admin/" }, { label: "Categories" }]} eyebrow="Staff" title="Shop" accent="categories">
      <Suspense fallback={<Loading />}>
        <AdminGate>
          <AdminCategories />
        </AdminGate>
      </Suspense>
    </PageShell>
  );
}
