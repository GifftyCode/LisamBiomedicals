import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/account/PageShell";
import { Loading } from "@/components/account/RequireAuth";
import { ResetPassword } from "@/components/account/Account";

export const metadata: Metadata = { title: "Reset Password", robots: { index: false, follow: true } };

export default function Page() {
  return (
    <PageShell crumbs={[{ label: "Account", href: "/account/" }, { label: "Reset password" }]} eyebrow="Account" title="Choose a new" accent="password">
      <Suspense fallback={<Loading />}>
        <ResetPassword />
      </Suspense>
    </PageShell>
  );
}
