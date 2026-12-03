import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/account/PageShell";
import { Loading } from "@/components/account/RequireAuth";
import { AdminGate } from "@/components/admin/shared";
import { AdminBookings } from "@/components/admin/Inbox";

export const metadata: Metadata = { title: "Admin Bookings", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <PageShell crumbs={[{ label: "Admin", href: "/admin/" }, { label: "Bookings" }]} eyebrow="Staff" title="Appointment" accent="requests">
      <Suspense fallback={<Loading />}>
        <AdminGate>
          <AdminBookings />
        </AdminGate>
      </Suspense>
    </PageShell>
  );
}
