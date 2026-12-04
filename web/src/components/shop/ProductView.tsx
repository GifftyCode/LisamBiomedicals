"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Loading } from "@/components/account/RequireAuth";
import { primaryButton } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { useCatalog } from "@/lib/catalogStore";
import { ProductDetail } from "./ProductDetail";

/** Shows the latest version of one product */
export function ProductView({ slug, setTitle = false }: { slug: string; setTitle?: boolean }) {
  const { products, ready } = useCatalog();
  const product = products.find((p) => p.slug === slug);

  useEffect(() => {
    if (setTitle && product) document.title = `${product.name} | ${siteConfig.name}`;
  }, [setTitle, product]);

  if (product) return <ProductDetail product={product} products={products} />;
  return (
    <main className="container-site py-24">
      {!ready ? (
        <Loading />
      ) : (
        <div className="mx-auto max-w-[520px] text-center">
          <h1 className="text-[32px] font-light text-navy-900">This product is no longer listed</h1>
          <p className="mt-3 text-[16px] font-light text-ink-muted">Browse the shop, or ask us and we will help you find it.</p>
          <Link href="/shop/" className={`${primaryButton} mt-7`}>Go to the shop</Link>
        </div>
      )}
    </main>
  );
}
