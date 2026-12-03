import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/account/PageShell";
import { Loading } from "@/components/account/RequireAuth";
import { AccountHome } from "@/components/account/Account";

export const metadata: Metadata = { title: "Your Account", robots: { index: false, follow: true } };

export default function Page() {
  return (
    <PageShell crumbs={[{ label: "Account" }]} eyebrow="Account" title="Your" accent="account">
      <Suspense fallback={<Loading />}>
        <AccountHome />
      </Suspense>
    </PageShell>
  );
}
