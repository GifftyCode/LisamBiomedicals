import type { Metadata } from "next";
import { Suspense } from "react";
import { Loading } from "@/components/account/RequireAuth";
import { ItemView } from "@/components/shop/ItemView";

// Shared page for products added since the last build. See productHref in content/products.ts.
export const metadata: Metadata = { title: "Product" };

export default function Page() {
  return (
    <Suspense fallback={<div className="container-site py-24"><Loading /></div>}>
      <ItemView />
    </Suspense>
  );
}
