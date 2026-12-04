"use client";

import type { CartCatalogItem } from "@/components/shop/CartView";
import { categories } from "@/config/categories";
import { useCatalog } from "@/lib/catalogStore";

/** The current catalogue in the form the cart and checkout need */
export function useCartCatalog() {
  const { products, ready } = useCatalog();
  const catalog: CartCatalogItem[] = products.map((p) => ({
    slug: p.slug,
    name: p.name,
    unit: p.unit,
    sku: p.sku,
    price: p.price,
    inStock: p.inStock,
    category: categories.find((c) => c.slug === p.category)?.name ?? "",
    image: p.images[0],
  }));
  return { catalog, ready };
}
