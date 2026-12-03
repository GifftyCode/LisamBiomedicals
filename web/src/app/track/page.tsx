import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/account/PageShell";
import { Loading } from "@/components/account/RequireAuth";
import { TrackPanel } from "@/components/account/Orders";

export const metadata: Metadata = { title: "Track a Shipment", robots: { index: false, follow: true } };

export default function Page() {
  return (
    <PageShell crumbs={[{ label: "Track a shipment" }]} eyebrow="Shipments" title="Track your" accent="shipment">
      <Suspense fallback={<Loading />}>
        <TrackPanel />
      </Suspense>
    </PageShell>
  );
}
