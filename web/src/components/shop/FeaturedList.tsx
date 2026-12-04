"use client";

import { useCatalog } from "@/lib/catalogStore";
import { ProductCard } from "./ProductCard";

/** Products staff have marked "featured", kept current */
export function FeaturedList({ className, itemClassName = "" }: { className: string; itemClassName?: string }) {
  const featured = useCatalog().products.filter((p) => p.featured).slice(0, 8);
  return (
    <ul className={className}>
      {featured.map((p) => (
        <li key={p.slug} className={itemClassName}>
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}
