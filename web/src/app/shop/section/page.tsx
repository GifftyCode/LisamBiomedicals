import type { Metadata } from "next";
import { Suspense } from "react";
import { Loading } from "@/components/account/RequireAuth";
import { SharedCategoryView } from "@/components/shop/CategoryView";

// Shared page for categories added since the last build. See categoryHref in config/categories.ts.
export const metadata: Metadata = { title: "Shop" };

export default function Page() {
  return (
    <Suspense fallback={<div className="container-site py-24"><Loading /></div>}>
      <SharedCategoryView />
    </Suspense>
  );
}
