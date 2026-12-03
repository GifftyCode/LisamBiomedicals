import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/account/PageShell";
import { Loading } from "@/components/account/RequireAuth";
import { AdminGate } from "@/components/admin/shared";
import { AdminMessages } from "@/components/admin/Inbox";

export const metadata: Metadata = { title: "Admin Messages", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <PageShell crumbs={[{ label: "Admin", href: "/admin/" }, { label: "Messages" }]} eyebrow="Staff" title="Website" accent="messages">
      <Suspense fallback={<Loading />}>
        <AdminGate>
          <AdminMessages />
        </AdminGate>
      </Suspense>
    </PageShell>
  );
}
