"use client";

import { products, type Product } from "@/content/products";
import { api } from "@/lib/api";
import { liveStore } from "@/lib/liveStore";
import { withMedia } from "@/lib/media";

const store = liveStore(products, async () => {
  const res = await api<{ products: Product[] }>("catalog");
  return res.ok ? res.data.products.map(withMedia) : null;
});

export const invalidateCatalog = store.invalidate;

/** The latest products */
export function useCatalog() {
  const { data, ready } = store.use();
  return { products: data, ready };
}
