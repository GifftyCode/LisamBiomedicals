import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/account/PageShell";
import { Loading } from "@/components/account/RequireAuth";
import { Appointments } from "@/components/account/Account";

export const metadata: Metadata = { title: "My Appointments", robots: { index: false, follow: true } };

export default function Page() {
  return (
    <PageShell crumbs={[{ label: "Account", href: "/account/" }, { label: "Appointments" }]} eyebrow="Account" title="Your" accent="appointments">
      <Suspense fallback={<Loading />}>
        <Appointments />
      </Suspense>
    </PageShell>
  );
}
