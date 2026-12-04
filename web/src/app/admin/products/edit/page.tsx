import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/account/PageShell";
import { Loading } from "@/components/account/RequireAuth";
import { AdminGate } from "@/components/admin/shared";
import { ProductForm } from "@/components/admin/ProductForm";

export const metadata: Metadata = { title: "Edit Product", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <PageShell crumbs={[{ label: "Admin", href: "/admin/" }, { label: "Products", href: "/admin/products/" }, { label: "Product" }]} eyebrow="Staff" title="Shop" accent="products">
      <Suspense fallback={<Loading />}>
        <AdminGate>
          <ProductForm />
        </AdminGate>
      </Suspense>
    </PageShell>
  );
}
