import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/account/PageShell";
import { Loading } from "@/components/account/RequireAuth";
import { AdminGate } from "@/components/admin/shared";
import { Overview } from "@/components/admin/Overview";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <PageShell crumbs={[{ label: "Admin" }]} eyebrow="Staff" title="Admin" accent="overview">
      <Suspense fallback={<Loading />}>
        <AdminGate>
          <Overview />
        </AdminGate>
      </Suspense>
    </PageShell>
  );
}
