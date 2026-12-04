import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/account/PageShell";
import { Loading } from "@/components/account/RequireAuth";
import { AdminSettings } from "@/components/admin/Settings";
import { AdminGate } from "@/components/admin/shared";

export const metadata: Metadata = { title: "Admin Settings", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <PageShell crumbs={[{ label: "Admin", href: "/admin/" }, { label: "Settings" }]} eyebrow="Staff" title="Website" accent="settings">
      <Suspense fallback={<Loading />}>
        <AdminGate>
          <AdminSettings />
        </AdminGate>
      </Suspense>
    </PageShell>
  );
}
