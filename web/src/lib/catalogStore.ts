"use client";

import { categories, withPhoto, type Category } from "@/config/categories";
import { products, type Product } from "@/content/products";
import { api } from "@/lib/api";
import { liveStore } from "@/lib/liveStore";
import { withMedia } from "@/lib/media";

type Catalog = { products: Product[]; categories: Category[] };

const store = liveStore<Catalog>({ products, categories }, async () => {
  const res = await api<Catalog>("catalog");
  return res.ok ? { products: res.data.products.map(withMedia), categories: res.data.categories.map(withPhoto) } : null;
});

export const invalidateCatalog = store.invalidate;

/** The latest products and categories */
export function useCatalog() {
  const { data, ready } = store.use();
  return { ...data, ready };
}
