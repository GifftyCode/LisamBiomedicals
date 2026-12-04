"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { Loading } from "@/components/account/RequireAuth";
import { primaryButton } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { useCatalog } from "@/lib/catalogStore";
import { ShopPage } from "./ShopPage";

/** Shows the latest version of one category */
export function CategoryView({ slug, setTitle = false }: { slug: string; setTitle?: boolean }) {
  const { categories, ready } = useCatalog();
  const category = categories.find((c) => c.slug === slug);

  useEffect(() => {
    if (setTitle && category) document.title = `${category.name} | ${siteConfig.name}`;
  }, [setTitle, category]);

  if (category) return <ShopPage category={category} />;
  return (
    <main className="container-site py-24">
      {!ready ? (
        <Loading />
      ) : (
        <div className="mx-auto max-w-[520px] text-center">
          <h1 className="text-[32px] font-light text-navy-900">This category is no longer listed</h1>
          <Link href="/shop/" className={`${primaryButton} mt-7`}>Go to the shop</Link>
        </div>
      )}
    </main>
  );
}

export function SharedCategoryView() {
  return <CategoryView slug={useSearchParams().get("slug") ?? ""} setTitle />;
}
